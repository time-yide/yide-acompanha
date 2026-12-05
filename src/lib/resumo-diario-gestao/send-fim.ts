import "server-only";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { getTodayDate, getDayBoundariesIso } from "@/lib/datetime/timezone";
import { listEventosSemCaptura } from "@/lib/audiovisual/queries";
import { isTarefaAtrasadaParaCargo, ROLES_ENTREGA_OPERACIONAL } from "@/lib/tarefas/overdue-rules";
import { destinatarioResumo, enviarResumo, diaBR, TASK_STATUS_FINAIS, type ResultadoEnvio } from "./send";
import { formatResumoFimDia, MODELO_RESUMO_FIM_DIA, variaveisModeloFimDia, type ResumoFimDados } from "./format-fim";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SB = any;

function contar(nomes: Array<string | null | undefined>): Array<{ nome: string; qtd: number }> {
  const m = new Map<string, number>();
  for (const n of nomes) {
    const nome = n?.trim() || "Sem responsável";
    m.set(nome, (m.get(nome) ?? 0) + 1);
  }
  return [...m.entries()].map(([nome, qtd]) => ({ nome, qtd }));
}

export async function montarDadosFimDia(): Promise<ResumoFimDados> {
  const sb = createServiceRoleClient() as SB;
  const hoje = getTodayDate();
  const { fromIso, toIso } = getDayBoundariesIso(hoje);
  const agora = new Date().toISOString();

  const [gravRes, capRes, conclRes, venciamRes, semCaptura] = await Promise.all([
    // Gravações de hoje que já começaram (feitas) + canceladas.
    sb
      .from("calendar_events")
      .select("videomaker_status")
      .eq("sub_calendar", "videomakers")
      .gte("inicio", fromIso)
      .lt("inicio", toIso)
      .lte("inicio", agora),
    sb
      .from("audiovisual_capturas")
      .select("videomaker:profiles!audiovisual_capturas_videomaker_id_fkey(nome)")
      .gte("created_at", fromIso)
      .lt("created_at", toIso),
    // Entregas do dia vêm do histórico (audit_log), não de tasks.completed_at:
    // completed_at é re-carimbado quando alguém POSTA a tarefa (ex.: assessor
    // posta 9 artes de uma vez) e some quando a tarefa vai pra Aprovação —
    // contava trabalho de outros dias e perdia o de hoje.
    sb
      .from("audit_log")
      .select("entidade_id, acao, dados_depois")
      .eq("entidade", "tasks")
      .in("acao", ["complete", "update"])
      .gte("created_at", fromIso)
      .lt("created_at", toIso)
      .limit(5000),
    sb
      .from("tasks")
      .select("atribuido_a, status")
      .eq("due_date", hoje)
      .not("atribuido_a", "is", null)
      .not("status", "in", TASK_STATUS_FINAIS)
      .is("deleted_at", null)
      .limit(2000),
    listEventosSemCaptura(),
  ]);

  const grav = (gravRes.data ?? []) as Array<{ videomaker_status: string | null }>;
  const capt = (capRes.data ?? []) as Array<{ videomaker: { nome: string } | null }>;
  const logs = (conclRes.data ?? []) as Array<{
    entidade_id: string;
    acao: string;
    dados_depois: { status?: string } | null;
  }>;
  const venc = (venciamRes.data ?? []) as Array<{ atribuido_a: string; status: string }>;

  // Tarefa que entrou em "Concluído operacional" hoje (acao=complete) ou foi
  // postada hoje. Qual das duas conta depende do cargo do dono (abaixo).
  const concluidasHoje = new Set<string>();
  const postadasHoje = new Set<string>();
  for (const l of logs) {
    if (l.acao === "complete") concluidasHoje.add(l.entidade_id);
    else if (l.dados_depois?.status === "postada") postadasHoje.add(l.entidade_id);
  }
  const idsLog = [...new Set([...concluidasHoje, ...postadasHoje])];
  let tarefasLog: Array<{ id: string; atribuido_a: string }> = [];
  if (idsLog.length > 0) {
    const { data } = await sb
      .from("tasks")
      .select("id, atribuido_a")
      .in("id", idsLog)
      .not("atribuido_a", "is", null)
      .is("deleted_at", null);
    tarefasLog = (data ?? []) as Array<{ id: string; atribuido_a: string }>;
  }

  const ids = new Set<string>([...tarefasLog, ...venc].map((t) => t.atribuido_a));
  const nomes = new Map<string, string>();
  const roles = new Map<string, string>();
  if (ids.size > 0) {
    const { data } = await sb.from("profiles").select("id, nome, role").in("id", [...ids]).eq("ativo", true);
    for (const p of (data ?? []) as Array<{ id: string; nome: string; role: string }>) {
      nomes.set(p.id, p.nome);
      roles.set(p.id, p.role);
    }
  }
  const operacional = (userId: string) =>
    (ROLES_ENTREGA_OPERACIONAL as readonly string[]).includes(roles.get(userId) ?? "");
  // Mesma régua do "atrasada": operacional entrega no Concluído operacional;
  // os outros cargos entregam quando a tarefa é postada.
  const concl = tarefasLog.filter((t) =>
    operacional(t.atribuido_a) ? concluidasHoje.has(t.id) : postadasHoje.has(t.id),
  );
  const porPessoa = (ts: Array<{ atribuido_a: string }>) =>
    contar(ts.filter((t) => nomes.has(t.atribuido_a)).map((t) => nomes.get(t.atribuido_a)));

  const deHoje = (iso: string) => iso >= fromIso && iso < toIso;

  return {
    hojeBR: diaBR(hoje),
    gravacoes: {
      realizadas: grav.filter((g) => g.videomaker_status !== "cancelled").length,
      canceladas: grav.filter((g) => g.videomaker_status === "cancelled").length,
    },
    captacoesSubidas: contar(capt.map((c) => c.videomaker?.nome)),
    faltamSubir: contar(semCaptura.filter((r) => deHoje(r.inicio)).map((r) => r.videomaker_nome)),
    tarefasConcluidas: porPessoa(concl),
    venciamHoje: porPessoa(venc.filter((t) => isTarefaAtrasadaParaCargo(t.status, roles.get(t.atribuido_a)))),
    captacoesAtrasadas: contar(semCaptura.filter((r) => r.isOverdue).map((r) => r.videomaker_nome)),
  };
}

export async function sendResumoFimDiaGestao(): Promise<ResultadoEnvio | { enviado: false; motivo: string }> {
  const dest = await destinatarioResumo();
  if (!dest) return { enviado: false, motivo: "sem destinatário (telefone)" };
  const dados = await montarDadosFimDia();
  const nome = dest.nome?.split(" ")[0] ?? "";
  return enviarResumo(dest, MODELO_RESUMO_FIM_DIA, variaveisModeloFimDia(nome, dados), formatResumoFimDia(nome, dados));
}
