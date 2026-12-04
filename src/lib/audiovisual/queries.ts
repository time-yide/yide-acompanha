// SERVER ONLY
import { unstable_cache } from "next/cache";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { getAppTimezoneOffsetMs } from "@/lib/datetime/timezone";

const DEADLINE_HOUR_LOCAL = 9; // 09h no fuso da app (Cuiabá)

export const AUDIOVISUAL_PENDENTE_TAG = "audiovisual-pendente";
export const AUDIOVISUAL_CAPTURAS_TAG = "audiovisual-capturas";

// Re-export pra clientes que importavam daqui antes
export type { CapturaRow } from "./captura-utils";
export { avgRating } from "./captura-utils";
import type { CapturaRow } from "./captura-utils";

/** Resposta do assessor no agendamento (pré-preenche a captação). */
export interface UrgenciaEvento {
  edicao_urgente?: boolean | null;
  edicao_urgente_data?: string | null;
  edicao_urgente_qtd?: number | null;
}

/**
 * Busca a edição urgente marcada no agendamento. Query à parte e tolerante:
 * se a migration 20261124000000 ainda não foi aplicada, volta vazio em vez de
 * derrubar a lista de pendentes (que trava o videomaker no lock gate).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function fetchUrgenciaEventos(sb: any, eventIds: string[]): Promise<Map<string, UrgenciaEvento>> {
  const map = new Map<string, UrgenciaEvento>();
  if (eventIds.length === 0) return map;
  const { data, error } = await sb
    .from("calendar_events")
    .select("id, edicao_urgente, edicao_urgente_data, edicao_urgente_qtd")
    .in("id", eventIds);
  if (error || !data) return map;
  for (const r of data as Array<UrgenciaEvento & { id: string }>) {
    map.set(r.id, {
      edicao_urgente: r.edicao_urgente ?? null,
      edicao_urgente_data: r.edicao_urgente_data ?? null,
      edicao_urgente_qtd: r.edicao_urgente_qtd ?? null,
    });
  }
  return map;
}

export interface PendenteEvento extends UrgenciaEvento {
  event_id: string;
  titulo: string;
  inicio: string;
  client_id: string | null;
  client_nome: string | null;
  videomaker_id: string;
  isOverdue: boolean; // passou das 09h do dia D+1
}

/**
 * Calcula prazo limite: dia seguinte ao evento, 09h no fuso da app (Cuiabá).
 * Usa offset dinâmico - Cuiabá é UTC-4 sempre, mas o helper funciona pra
 * qualquer timezone configurado.
 */
function getDeadline(eventInicioIso: string): Date {
  const inicio = new Date(eventInicioIso);
  const deadline = new Date(inicio);
  // Próximo dia, 09h no fuso da app. Em Cuiabá UTC-4: 09h local = 13h UTC.
  deadline.setUTCDate(deadline.getUTCDate() + 1);
  const offsetHours = getAppTimezoneOffsetMs() / (60 * 60 * 1000);
  deadline.setUTCHours(DEADLINE_HOUR_LOCAL + offsetHours, 0, 0, 0);
  return deadline;
}

/**
 * Lista eventos de gravação passados onde `userId` é videomaker e ainda não há
 * captura entregue. Marca quais já passaram do prazo (D+1 09h BRT).
 *
 * Inclui eventos sem client_id também (mas no form o videomaker terá que escolher).
 */
/**
 * Cacheado pra evitar 2 queries por navegação no layout authed.
 * Filtro explícito por userId (participantes_ids contains) preserva
 * segurança mesmo usando service-role dentro do cache. TTL 30s é
 * razoável (lock visual; pequena defasagem ok). Mutações em
 * audiovisual_capturas devem revalidar AUDIOVISUAL_PENDENTE_TAG.
 */
export async function listPendenteParaVideomaker(
  userId: string,
  opts: { onlyAssigned?: boolean } = {},
): Promise<PendenteEvento[]> {
  const cached = unstable_cache(
    async (uid: string, onlyAssigned: boolean) => _listPendenteParaVideomakerImpl(uid, onlyAssigned),
    // v3: shape ganhou edicao_urgente* (pré-preenche a captação)
    ["audiovisual-pendente-videomaker-v3"],
    { revalidate: 30, tags: [AUDIOVISUAL_PENDENTE_TAG] },
  );
  return cached(userId, opts.onlyAssigned ?? false);
}

/**
 * `onlyAssigned`: pra quem NÃO é videomaker de cargo mas às vezes grava (ex.:
 * Assistente). Conta só as gravações em que a pessoa é a videomaker designada
 * (`videomaker_assigned_id`), e não as que ela só acompanhou como participante —
 * senão o Assistente que vai junto numa gravação seria cobrado/travado por ela.
 */
async function _listPendenteParaVideomakerImpl(userId: string, onlyAssigned = false): Promise<PendenteEvento[]> {
  const supabase = createServiceRoleClient();
  const now = new Date();

  // Eventos passados onde é participante (sub_calendar='videomakers', exclui cancelados)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sb = supabase as any;
  let evQ = sb
    .from("calendar_events")
    .select("id, titulo, inicio, client_id, cliente:clients(id, nome)")
    .eq("sub_calendar", "videomakers")
    .neq("videomaker_status", "cancelled");
  evQ = onlyAssigned
    ? evQ.eq("videomaker_assigned_id", userId)
    : evQ.contains("participantes_ids", [userId]);
  const { data: events, error } = await evQ
    .lt("inicio", now.toISOString())
    .order("inicio", { ascending: false })
    .limit(60);
  if (error || !events) return [];
  if (events.length === 0) return [];

  const eventIds = (events as Array<{ id: string }>).map((e) => e.id);
  const { data: capturas } = await sb
    .from("audiovisual_capturas")
    .select("event_id")
    .in("event_id", eventIds);
  const captured = new Set(((capturas ?? []) as Array<{ event_id: string | null }>).map((c) => c.event_id));
  const urgencia = await fetchUrgenciaEventos(sb, eventIds);

  return (events as Array<{
    id: string;
    titulo: string;
    inicio: string;
    client_id: string | null;
    cliente: { id: string; nome: string } | null;
  }>)
    .filter((e) => !captured.has(e.id))
    .map((e) => ({
      event_id: e.id,
      titulo: e.titulo,
      inicio: e.inicio,
      client_id: e.client_id,
      client_nome: e.cliente?.nome ?? null,
      videomaker_id: userId,
      isOverdue: now > getDeadline(e.inicio),
      ...urgencia.get(e.id),
    }));
}

/** Quantas pendências expiradas o videomaker tem agora (gera bloqueio se > 0). */
export async function countOverdueParaVideomaker(userId: string): Promise<number> {
  const pendentes = await listPendenteParaVideomaker(userId);
  return pendentes.filter((p) => p.isOverdue).length;
}

export interface EventoSemCapturaRow extends UrgenciaEvento {
  event_id: string;
  titulo: string;
  inicio: string;
  client_id: string | null;
  client_nome: string | null;
  videomaker_id: string;
  videomaker_nome: string | null;
  isOverdue: boolean;
}

/**
 * Lista eventos de gravação passados onde nenhuma captura foi entregue.
 * Quando `videomakerId` é passado, restringe pras gravações dele;
 * sem filtro, retorna de todos os videomakers ativos.
 *
 * Usado nas abas /audiovisual?tab=pendente_entrega.
 */
export async function listEventosSemCaptura(options: { videomakerId?: string } = {}): Promise<EventoSemCapturaRow[]> {
  const cached = unstable_cache(
    async (videomakerId: string | undefined) => _listEventosSemCapturaImpl({ videomakerId }),
    // v3: shape ganhou edicao_urgente*
    ["audiovisual-eventos-sem-captura-v3"],
    { revalidate: 30, tags: [AUDIOVISUAL_PENDENTE_TAG, AUDIOVISUAL_CAPTURAS_TAG] },
  );
  return cached(options.videomakerId);
}

async function _listEventosSemCapturaImpl(options: { videomakerId?: string }): Promise<EventoSemCapturaRow[]> {
  const supabase = createServiceRoleClient();
  const now = new Date();

  // Eventos passados na agenda dos videomakers (exclui cancelados)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sb = supabase as any;
  let q = sb
    .from("calendar_events")
    .select("id, titulo, inicio, client_id, participantes_ids, videomaker_assigned_id, cliente:clients(id, nome)")
    .eq("sub_calendar", "videomakers")
    .neq("videomaker_status", "cancelled")
    .lt("inicio", now.toISOString())
    .order("inicio", { ascending: false })
    .limit(200);

  if (options.videomakerId) {
    q = q.contains("participantes_ids", [options.videomakerId]);
  }
  const { data: events, error } = await q;
  if (error || !events) return [];
  if (events.length === 0) return [];

  const eventIds = (events as Array<{ id: string }>).map((e) => e.id);
  const { data: capturas } = await sb
    .from("audiovisual_capturas")
    .select("event_id")
    .in("event_id", eventIds);
  const captured = new Set(((capturas ?? []) as Array<{ event_id: string | null }>).map((c) => c.event_id));

  // Pra montar nome dos videomakers em modo "todos", lookup batch nos participantes
  // Filtra só videomakers - calendar_events.participantes_ids pode incluir
  // não-videomakers (ex.: coord que acompanhou a gravação), e a aba deve
  // listar apenas quem efetivamente devia entregar captura.
  const urgencia = await fetchUrgenciaEventos(sb, eventIds);

  const profileIds = new Set<string>();
  for (const e of events as Array<{ participantes_ids: string[] | null }>) {
    for (const pid of e.participantes_ids ?? []) profileIds.add(pid);
  }
  // profilesMap = videomakers de cargo; allNames = qualquer ativo (pra quem não
  // é videomaker mas foi DESIGNADO pra gravar, ex.: Assistente que grava).
  const profilesMap = new Map<string, string>();
  const allNames = new Map<string, string>();
  if (profileIds.size > 0) {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("id, nome, role")
      .in("id", Array.from(profileIds))
      .eq("ativo", true);
    for (const p of (profiles ?? []) as Array<{ id: string; nome: string; role: string }>) {
      allNames.set(p.id, p.nome);
      if (p.role === "videomaker" || p.role === "fast_midia") profilesMap.set(p.id, p.nome);
    }
  }

  const rows: EventoSemCapturaRow[] = [];
  for (const e of events as Array<{
    id: string;
    titulo: string;
    inicio: string;
    client_id: string | null;
    participantes_ids: string[] | null;
    videomaker_assigned_id: string | null;
    cliente: { id: string; nome: string } | null;
  }>) {
    if (captured.has(e.id)) continue;
    // dedupe: participantes_ids pode ter o mesmo videomaker repetido (bug de
    // dados / múltiplas delegações), o que gerava a MESMA gravação duplicada
    // idêntica na aba "Pendente de entrega". new Set garante 1 linha por
    // (evento, videomaker). Quando há videomakers DIFERENTES, cada um vira uma
    // linha (cada um precisa entregar sua captura). Se options.videomakerId, filtra.
    const partIds = [...new Set(e.participantes_ids ?? [])];
    for (const pid of partIds) {
      if (options.videomakerId && pid !== options.videomakerId) continue;
      // Skip pids que não são de videomakers ativos (poderiam vir de coord/assessor
      // tagueados no evento). profilesMap só contém videomakers ativos.
      // Exceção: quem foi DESIGNADO como videomaker do evento entra mesmo sem
      // ser videomaker de cargo (Assistente que grava às vezes).
      const designado = pid === e.videomaker_assigned_id && allNames.has(pid);
      if (!profilesMap.has(pid) && !designado) continue;
      rows.push({
        event_id: e.id,
        titulo: e.titulo,
        inicio: e.inicio,
        client_id: e.client_id,
        client_nome: e.cliente?.nome ?? null,
        videomaker_id: pid,
        videomaker_nome: profilesMap.get(pid) ?? allNames.get(pid) ?? null,
        isOverdue: now > getDeadline(e.inicio),
        ...urgencia.get(e.id),
      });
    }
  }
  return rows;
}

export interface CapturaSemDelegacaoRow {
  id: string;
  data_captacao: string;
  drive_url: string;
  qtd_videos: number;
  qtd_fotos: number;
  client_id: string;
  cliente_nome: string | null;
  videomaker_id: string;
  videomaker_nome: string | null;
}

/**
 * Lista capturas entregues que ainda não foram delegadas pra editor
 * (task_id IS NULL) e não foram marcadas como concluídas manualmente.
 *
 * Usado em /audiovisual?tab=pendente_delegacao (visível só pra coord+).
 */
export async function listCapturasSemDelegacao(): Promise<CapturaSemDelegacaoRow[]> {
  const cached = unstable_cache(
    async () => _listCapturasSemDelegacaoImpl(),
    ["audiovisual-sem-delegacao-v1"],
    { revalidate: 30, tags: [AUDIOVISUAL_CAPTURAS_TAG] },
  );
  return cached();
}

async function _listCapturasSemDelegacaoImpl(): Promise<CapturaSemDelegacaoRow[]> {
  const supabase = createServiceRoleClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sb = supabase as any;
  const { data, error } = await sb
    .from("audiovisual_capturas")
    .select(`
      id, data_captacao, drive_url, qtd_videos, qtd_fotos, client_id, videomaker_id,
      cliente:clients(nome),
      videomaker:profiles!audiovisual_capturas_videomaker_id_fkey(nome)
    `)
    .is("task_id", null)
    .is("concluida_em", null)
    .order("data_captacao", { ascending: false })
    .limit(200);

  if (error || !data) return [];

  return (data as Array<{
    id: string;
    data_captacao: string;
    drive_url: string;
    qtd_videos: number | null;
    qtd_fotos: number | null;
    client_id: string;
    videomaker_id: string;
    cliente: { nome: string } | null;
    videomaker: { nome: string } | null;
  }>).map((c) => ({
    id: c.id,
    data_captacao: c.data_captacao,
    drive_url: c.drive_url,
    qtd_videos: c.qtd_videos ?? 0,
    qtd_fotos: c.qtd_fotos ?? 0,
    client_id: c.client_id,
    cliente_nome: c.cliente?.nome ?? null,
    videomaker_id: c.videomaker_id,
    videomaker_nome: c.videomaker?.nome ?? null,
  }));
}

export interface CapturaEmEdicaoRow {
  id: string;
  data_captacao: string;
  drive_url: string;
  qtd_videos: number;
  qtd_fotos: number;
  client_id: string;
  cliente_nome: string | null;
  videomaker_id: string;
  videomaker_nome: string | null;
  task_id: string;
  task_status: string;
  editor_id: string;
  editor_nome: string | null;
}

// "agendado" também sai: o vídeo já foi editado, só falta postar.
const TASK_STATUS_TERMINAL = ["concluida", "aprovada", "agendado", "postada"];

export async function listCapturasEmEdicao(): Promise<CapturaEmEdicaoRow[]> {
  const cached = unstable_cache(
    async () => _listCapturasEmEdicaoImpl(),
    ["audiovisual-em-edicao-v1"],
    { revalidate: 30, tags: [AUDIOVISUAL_CAPTURAS_TAG] },
  );
  return cached();
}

async function _listCapturasEmEdicaoImpl(): Promise<CapturaEmEdicaoRow[]> {
  const supabase = createServiceRoleClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sb = supabase as any;
  const { data, error } = await sb
    .from("audiovisual_capturas")
    .select(`
      id, data_captacao, drive_url, qtd_videos, qtd_fotos, client_id, videomaker_id, task_id,
      cliente:clients(nome),
      videomaker:profiles!audiovisual_capturas_videomaker_id_fkey(nome),
      task:tasks!task_id(id, status, atribuido_a, editor:profiles!atribuido_a(id, nome))
    `)
    .not("task_id", "is", null)
    .is("concluida_em", null)
    .order("data_captacao", { ascending: false })
    .limit(200);

  if (error || !data) return [];

  return (data as Array<{
    id: string;
    data_captacao: string;
    drive_url: string;
    qtd_videos: number | null;
    qtd_fotos: number | null;
    client_id: string;
    videomaker_id: string;
    task_id: string;
    cliente: { nome: string } | null;
    videomaker: { nome: string } | null;
    task: { id: string; status: string; atribuido_a: string; editor: { id: string; nome: string } | null } | null;
  }>)
    .filter((c) => c.task && !TASK_STATUS_TERMINAL.includes(c.task.status))
    .map((c) => ({
      id: c.id,
      data_captacao: c.data_captacao,
      drive_url: c.drive_url,
      qtd_videos: c.qtd_videos ?? 0,
      qtd_fotos: c.qtd_fotos ?? 0,
      client_id: c.client_id,
      cliente_nome: c.cliente?.nome ?? null,
      videomaker_id: c.videomaker_id,
      videomaker_nome: c.videomaker?.nome ?? null,
      task_id: c.task_id,
      task_status: c.task!.status,
      editor_id: c.task!.atribuido_a,
      editor_nome: c.task!.editor?.nome ?? null,
    }));
}

/**
 * Lista capturas entregues. Filtros opcionais. Cacheado 30s + tag
 * pra invalidar quando alguma captação muda (criar, delegar, concluir).
 */
export async function listCapturas(filters: {
  videomakerId?: string;
  clientId?: string;
  /** Restringe a um conjunto de clientes (caso do assessor - vê só os dele). */
  clientIds?: string[];
  limit?: number;
} = {}): Promise<CapturaRow[]> {
  const cached = unstable_cache(
    async (filtersJson: string) => {
      const f = JSON.parse(filtersJson) as {
        videomakerId?: string;
        clientId?: string;
        clientIds?: string[];
        limit?: number;
      };
      return _listCapturasImpl(f);
    },
    // v2: shape mudou (adicionado clientIds)
    ["audiovisual-capturas-v2"],
    { revalidate: 30, tags: [AUDIOVISUAL_CAPTURAS_TAG] },
  );
  return cached(JSON.stringify(filters));
}

async function _listCapturasImpl(filters: {
  videomakerId?: string;
  clientId?: string;
  clientIds?: string[];
  limit?: number;
}): Promise<CapturaRow[]> {
  // Service-role pra rodar dentro de unstable_cache (sem context de cookie).
  const supabase = createServiceRoleClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sb = supabase as any;
  let query = sb
    .from("audiovisual_capturas")
    .select(`
      id, event_id, client_id, videomaker_id, data_captacao, drive_url,
      qtd_videos, qtd_fotos, observacoes,
      rating_organizacao, rating_facilidade, rating_execucao_roteiro,
      rating_atrasos, rating_comunicacao, rating_retrabalho, rating_colaboracao,
      pontos_positivos, pontos_dificuldade, sugestoes, created_at, task_id, concluida_em,
      cliente:clients(id, nome),
      videomaker:profiles!audiovisual_capturas_videomaker_id_fkey(id, nome),
      task:tasks!task_id(id, titulo, status, atribuido_a, editor:profiles!atribuido_a(nome))
    `)
    .order("data_captacao", { ascending: false })
    .limit(filters.limit ?? 100);
  if (filters.videomakerId) query = query.eq("videomaker_id", filters.videomakerId);
  if (filters.clientId) query = query.eq("client_id", filters.clientId);
  if (filters.clientIds && filters.clientIds.length > 0) query = query.in("client_id", filters.clientIds);

  const { data, error } = await query;
  if (error) throw error;

  // Flatten task.editor.nome → task.editor_nome pro consumo na UI
  type RawTaskShape = {
    id: string;
    titulo: string;
    status: string;
    atribuido_a: string;
    editor: { nome: string } | null;
  };
  type RawRow = Omit<CapturaRow, "task"> & { task: RawTaskShape | null };
  return ((data ?? []) as unknown as RawRow[]).map((c) => ({
    ...c,
    task: c.task
      ? {
          id: c.task.id,
          titulo: c.task.titulo,
          status: c.task.status,
          atribuido_a: c.task.atribuido_a,
          editor_nome: c.task.editor?.nome ?? null,
        }
      : null,
  }));
}

// avgRating exportado de ./captura-utils (reexport no topo)
