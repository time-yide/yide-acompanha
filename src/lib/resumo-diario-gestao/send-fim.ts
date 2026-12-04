import "server-only";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { formatDateBR, getTodayDate, getDayBoundariesIso } from "@/lib/datetime/timezone";
import { listEventosSemCaptura } from "@/lib/audiovisual/queries";
import { destinatarioResumo, enviarResumo, type ResultadoEnvio } from "./send";
import { formatResumoFimDia, MODELO_RESUMO_FIM_DIA, variaveisModeloFimDia, type ResumoFimDados } from "./format-fim";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SB = any;

const TASK_STATUS_FINAIS = '("concluida","aprovada","postada","agendado")';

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
    sb
      .from("tasks")
      .select("atribuido_a")
      .gte("completed_at", fromIso)
      .lt("completed_at", toIso)
      .not("atribuido_a", "is", null)
      .is("deleted_at", null)
      .limit(2000),
    sb
      .from("tasks")
      .select("atribuido_a")
      .eq("due_date", hoje)
      .not("atribuido_a", "is", null)
      .not("status", "in", TASK_STATUS_FINAIS)
      .is("deleted_at", null)
      .limit(2000),
    listEventosSemCaptura(),
  ]);

  const grav = (gravRes.data ?? []) as Array<{ videomaker_status: string | null }>;
  const capt = (capRes.data ?? []) as Array<{ videomaker: { nome: string } | null }>;
  const concl = (conclRes.data ?? []) as Array<{ atribuido_a: string }>;
  const venc = (venciamRes.data ?? []) as Array<{ atribuido_a: string }>;

  const ids = new Set<string>([...concl, ...venc].map((t) => t.atribuido_a));
  const nomes = new Map<string, string>();
  if (ids.size > 0) {
    const { data } = await sb.from("profiles").select("id, nome").in("id", [...ids]).eq("ativo", true);
    for (const p of (data ?? []) as Array<{ id: string; nome: string }>) nomes.set(p.id, p.nome);
  }
  const porPessoa = (ts: Array<{ atribuido_a: string }>) =>
    contar(ts.filter((t) => nomes.has(t.atribuido_a)).map((t) => nomes.get(t.atribuido_a)));

  const deHoje = (iso: string) => iso >= fromIso && iso < toIso;

  return {
    hojeBR: formatDateBR(hoje),
    gravacoes: {
      realizadas: grav.filter((g) => g.videomaker_status !== "cancelled").length,
      canceladas: grav.filter((g) => g.videomaker_status === "cancelled").length,
    },
    captacoesSubidas: contar(capt.map((c) => c.videomaker?.nome)),
    faltamSubir: contar(semCaptura.filter((r) => deHoje(r.inicio)).map((r) => r.videomaker_nome)),
    tarefasConcluidas: porPessoa(concl),
    venciamHoje: porPessoa(venc),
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
