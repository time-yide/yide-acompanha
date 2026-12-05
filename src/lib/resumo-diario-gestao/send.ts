import "server-only";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { sendWhatsAppMessage } from "@/lib/weekly-reports/evolution-api";
import { formatDateBR, formatTimeBR, getTodayDate, getDayBoundariesIso } from "@/lib/datetime/timezone";
import {
  listEventosSemCaptura,
  listCapturasSemDelegacao,
  listCapturasEmEdicao,
} from "@/lib/audiovisual/queries";
import { listPendingDelegations } from "@/lib/audiovisual/coord-queries";
import { isTarefaAtrasadaParaCargo } from "@/lib/tarefas/overdue-rules";
import { enviarModeloLyide } from "@/lib/lyide/enviar-modelo";
import {
  formatResumoGestao,
  MODELO_RESUMO_GESTAO,
  variaveisModeloResumo,
  type ResumoGestaoDados,
  type TarefaAtrasada,
} from "./format";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SB = any;

/**
 * Quem recebe: SÓ a Yasmin (decisão dela). Por padrão, o perfil ADM ativo cujo
 * nome começa com "Yasmin", usando o telefone do perfil. Pra trocar o número
 * sem mexer no código: env RESUMO_GESTAO_TELEFONE (aí ignora o perfil).
 */
const DESTINATARIO_NOME = "Yasmin";
/** Vídeo com editor há mais que isso (desde a captação) = "parado". */
const DIAS_EDICAO_PARADA = 5;
/**
 * Status que já tiram a tarefa da lista pra QUALQUER cargo. `em_aprovacao`
 * (Aprovação) vem depois do Concluído Operacional — ficava de fora e a tarefa
 * de designer/editor voltava como "atrasada". O corte fino por cargo vem
 * depois, com isTarefaAtrasadaParaCargo (mesma regra do lembrete de tarefas).
 */
export const TASK_STATUS_FINAIS = '("concluida","em_aprovacao","aprovada","postada","agendado")';

/**
 * "YYYY-MM-DD" -> "DD/MM/YYYY" direto da string. formatDateBR("2026-12-05")
 * lê como meia-noite UTC e, no fuso de Cuiabá, vira 04/12 (um dia antes).
 */
export function diaBR(isoDate: string): string {
  return `${isoDate.slice(8, 10)}/${isoDate.slice(5, 7)}/${isoDate.slice(0, 4)}`;
}

function diasDesde(isoDate: string, hoje: string): number {
  const ms = new Date(`${hoje}T12:00:00Z`).getTime() - new Date(`${isoDate.slice(0, 10)}T12:00:00Z`).getTime();
  return Math.max(0, Math.round(ms / 86_400_000));
}

function contarPorNome(nomes: Array<string | null | undefined>): Array<{ nome: string; qtd: number }> {
  const m = new Map<string, number>();
  for (const n of nomes) {
    const nome = n?.trim() || "Sem responsável";
    m.set(nome, (m.get(nome) ?? 0) + 1);
  }
  return [...m.entries()].map(([nome, qtd]) => ({ nome, qtd }));
}

/** Tarefas atrasadas agrupadas por pessoa, a mais antiga primeiro. */
function tarefasPorPessoa(
  tarefas: Array<{ atribuido_a: string; titulo: string; due_date: string; cliente: { nome: string } | null }>,
  nomes: Map<string, string>,
): ResumoGestaoDados["tarefasAtrasadas"] {
  const m = new Map<string, TarefaAtrasada[]>();
  for (const t of tarefas) {
    const nome = nomes.get(t.atribuido_a) ?? "Sem responsável";
    const lista = m.get(nome) ?? [];
    lista.push({
      titulo: t.titulo,
      cliente: t.cliente?.nome ?? null,
      // due_date é só data: formatar como Date voltaria 1 dia (UTC -> Cuiabá).
      venceu: `${t.due_date.slice(8, 10)}/${t.due_date.slice(5, 7)}`,
    });
    m.set(nome, lista);
  }
  return [...m.entries()].map(([nome, itens]) => ({ nome, qtd: itens.length, itens }));
}

export async function montarDadosResumoGestao(): Promise<ResumoGestaoDados> {
  const sb = createServiceRoleClient() as SB;
  const hoje = getTodayDate();
  const { fromIso, toIso } = getDayBoundariesIso(hoje);

  const [gravRes, semCaptura, semDelegacao, emEdicao, pendDeleg, tarefasRes] = await Promise.all([
    sb
      .from("calendar_events")
      .select("titulo, inicio, videomaker_assigned_id")
      .eq("sub_calendar", "videomakers")
      .neq("videomaker_status", "cancelled")
      .gte("inicio", fromIso)
      .lt("inicio", toIso)
      .order("inicio"),
    listEventosSemCaptura(),
    listCapturasSemDelegacao(),
    listCapturasEmEdicao(),
    listPendingDelegations(null),
    sb
      .from("tasks")
      .select("atribuido_a, titulo, status, due_date, cliente:clients(nome)")
      .lt("due_date", hoje)
      .not("due_date", "is", null)
      .not("atribuido_a", "is", null)
      .not("status", "in", TASK_STATUS_FINAIS)
      .is("deleted_at", null)
      .order("due_date", { ascending: true })
      .limit(2000),
  ]);

  const gravacoes = (gravRes.data ?? []) as Array<{ titulo: string; inicio: string; videomaker_assigned_id: string | null }>;
  const tarefas = (tarefasRes.data ?? []) as Array<{
    atribuido_a: string;
    titulo: string;
    status: string;
    due_date: string;
    cliente: { nome: string } | null;
  }>;

  // Nomes de quem grava hoje + donos de tarefa atrasada (só ativos contam).
  const ids = new Set<string>();
  for (const g of gravacoes) if (g.videomaker_assigned_id) ids.add(g.videomaker_assigned_id);
  for (const t of tarefas) ids.add(t.atribuido_a);
  const nomes = new Map<string, string>();
  const roles = new Map<string, string>();
  if (ids.size > 0) {
    const { data: perfis } = await sb.from("profiles").select("id, nome, role").in("id", [...ids]).eq("ativo", true);
    for (const p of (perfis ?? []) as Array<{ id: string; nome: string; role: string }>) {
      nomes.set(p.id, p.nome);
      roles.set(p.id, p.role);
    }
  }

  const maisAntiga = semDelegacao.reduce((max, c) => Math.max(max, diasDesde(c.data_captacao, hoje)), 0);

  return {
    hojeBR: diaBR(hoje),
    gravacoesHoje: gravacoes.map((g) => ({
      hora: formatTimeBR(g.inicio),
      titulo: g.titulo,
      videomaker: g.videomaker_assigned_id ? nomes.get(g.videomaker_assigned_id) ?? null : null,
    })),
    // Só de hoje em diante: gravação que já passou sem videomaker não é mais
    // ação pra delegar (era lixo antigo inflando o número).
    semVideomaker: pendDeleg.filter((p) => p.inicio >= fromIso).length,
    semVideomakerLista: pendDeleg
      .filter((p) => p.inicio >= fromIso)
      .map((p) => ({ quando: `${formatDateBR(p.inicio).slice(0, 5)} ${formatTimeBR(p.inicio)}`, titulo: p.titulo })),
    captacoesAtrasadas: contarPorNome(semCaptura.filter((r) => r.isOverdue).map((r) => r.videomaker_nome)),
    aguardandoEditor: { qtd: semDelegacao.length, maisAntigaDias: maisAntiga },
    edicaoParada: contarPorNome(
      emEdicao.filter((c) => diasDesde(c.data_captacao, hoje) > DIAS_EDICAO_PARADA).map((c) => c.editor_nome),
    ),
    edicaoParadaDias: DIAS_EDICAO_PARADA,
    // Tarefa de quem saiu do time (perfil inativo) não entra.
    tarefasAtrasadas: tarefasPorPessoa(
      tarefas.filter(
        (t) => nomes.has(t.atribuido_a) && isTarefaAtrasadaParaCargo(t.status, roles.get(t.atribuido_a)),
      ),
      nomes,
    ),
  };
}

type Destinatario = { nome: string | null; telefone: string };

/** Destinatário dos resumos: só a Yasmin (env RESUMO_GESTAO_TELEFONE ou perfil). */
export async function destinatarioResumo(): Promise<Destinatario | null> {
  const telefoneEnv = process.env.RESUMO_GESTAO_TELEFONE?.trim();
  if (telefoneEnv) return { nome: DESTINATARIO_NOME, telefone: telefoneEnv };
  const sb = createServiceRoleClient() as SB;
  const { data } = await sb
    .from("profiles")
    .select("nome, telefone")
    .eq("role", "adm")
    .eq("ativo", true)
    .ilike("nome", `${DESTINATARIO_NOME}%`)
    .not("telefone", "is", null)
    .limit(1);
  const p = (data ?? [])[0] as { nome: string | null; telefone: string | null } | undefined;
  return p?.telefone ? { nome: p.nome, telefone: p.telefone } : null;
}

export type ResultadoEnvio = {
  enviado: boolean;
  via: "api_oficial" | "api_oficial_texto" | "reserva" | null;
  erro?: string;
};

/**
 * Manda pelo número da API Oficial (Lyide, modelo aprovado). Se falhar (modelo
 * ainda não aprovado / Lyide fora), manda o texto completo pela Evolution pra
 * não ficar sem o resumo.
 */
export async function enviarResumo(
  dest: Destinatario,
  modelo: string,
  variaveis: string[],
  textoReserva: string,
): Promise<ResultadoEnvio> {
  // Texto completo vai junto: se a Yasmin falou com o número nas últimas 24h,
  // o Lyide manda ele (sem modelo); senão manda o modelo.
  const viaLyide = await enviarModeloLyide({
    to: dest.telefone,
    templateName: modelo,
    variables: variaveis,
    texto: textoReserva,
  });
  if (viaLyide.ok) return { enviado: true, via: viaLyide.via === "texto" ? "api_oficial_texto" : "api_oficial" };
  console.warn(`[resumo-gestao] ${modelo}: API Oficial falhou, usando reserva:`, viaLyide.erro);
  const r = await sendWhatsAppMessage(dest.telefone, textoReserva);
  return r.success
    ? { enviado: true, via: "reserva", erro: viaLyide.erro }
    : { enviado: false, via: null, erro: `${viaLyide.erro} / ${r.error ?? "reserva falhou"}` };
}

export async function sendResumoDiarioGestao(): Promise<ResultadoEnvio | { enviado: false; motivo: string }> {
  const dest = await destinatarioResumo();
  if (!dest) return { enviado: false, motivo: "sem destinatário (telefone)" };
  const dados = await montarDadosResumoGestao();
  const nome = dest.nome?.split(" ")[0] ?? "";
  return enviarResumo(dest, MODELO_RESUMO_GESTAO, variaveisModeloResumo(nome, dados), formatResumoGestao(nome, dados));
}
