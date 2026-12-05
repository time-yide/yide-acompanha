import Link from "next/link";
import { Suspense } from "react";
import { requireAuth } from "@/lib/auth/session";
import {
  listTasks,
  listActiveProfilesForFilter,
  listActiveClientsForFilter,
  type TaskFilters as TaskFiltersData,
} from "@/lib/tarefas/queries";
import { getCurrentMonthYM } from "@/lib/datetime/timezone";
import { getClientIdsForActiveUnit } from "@/lib/units/filter-helpers";
import { TasksBoard } from "@/components/tarefas/TasksBoard";
import { TasksGroupedList, type GroupBy } from "@/components/tarefas/TasksGroupedList";
import { TasksGraph } from "@/components/tarefas/TasksGraph";
import { TaskFilters } from "@/components/tarefas/TaskFilters";
import { ViewToggle } from "@/components/tarefas/ViewToggle";
import { GroupBySelector } from "@/components/tarefas/GroupBySelector";
import { TaskToastFlash } from "@/components/tarefas/TaskToastFlash";
import { TasksRealtimeWatcher } from "@/components/tarefas/TasksRealtimeWatcher";
import { buttonVariants } from "@/components/ui/button";
import { Plus, BarChart3 } from "lucide-react";

type Aba = "minhas" | "acompanho" | "criadas" | "todas";
type View = "board" | "list" | "grafico";

const VALID_GROUP_BY: GroupBy[] = ["prazo", "cliente", "responsavel", "prioridade"];

interface SearchParams {
  aba?: string;
  view?: string;
  groupBy?: string;
  prioridade?: string;
  client?: string;
  atribuido?: string;
  q?: string;
  mes?: string;
  toast?: string;
}

export default async function TarefasPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const user = await requireAuth();

  const aba: Aba =
    params.aba === "minhas"
      ? "minhas"
      : params.aba === "acompanho"
        ? "acompanho"
        : params.aba === "criadas"
          ? "criadas"
          : "todas";
  const view: View =
    params.view === "list" ? "list" : params.view === "grafico" ? "grafico" : "board";
  const groupBy: GroupBy = VALID_GROUP_BY.includes(params.groupBy as GroupBy)
    ? (params.groupBy as GroupBy)
    : "prazo";

  const filters: TaskFiltersData = {};
  if (params.prioridade && params.prioridade !== "qualquer") {
    filters.prioridade = [params.prioridade as "alta" | "media" | "baixa"];
  }
  if (params.client && params.client !== "qualquer") filters.clientId = params.client;
  if (params.q && params.q.trim()) filters.q = params.q.trim();
  // Filtro de mês (criação): default é o mês atual em Cuiabá. Usuário pode
  // escolher "qualquer" pra desativar, ou outro mês. "qualquer" no URL =
  // sem filtro de mês.
  const mesAtual = getCurrentMonthYM();
  const mesEscolhido =
    params.mes === "qualquer"
      ? null
      : params.mes && /^\d{4}-\d{2}$/.test(params.mes)
        ? params.mes
        : mesAtual;
  if (mesEscolhido) filters.mes = mesEscolhido;

  // Sem filtro de status - Quadro mostra todas as colunas; Lista agrupa concluídas em seção própria
  // "Atribuídas a mim" = só o que EU executo. Antes incluía também onde sou
  // participante (coordenador do cliente / sócio entram automático em quase
  // toda tarefa) e a aba enchia de trabalho dos outros. Isso vai pra "Acompanho".
  // Nas abas pessoais o filtro de mês não esconde tarefa ABERTA criada em
  // outro mês (ex.: pedida em novembro, vencida, ainda por fazer em dezembro).
  if (filters.mes && aba !== "todas") filters.mesIncluiAbertas = true;
  if (aba === "minhas") filters.responsavel = user.id;
  else if (aba === "acompanho") filters.participante = user.id;
  else if (aba === "criadas") filters.criadoPor = user.id;
  else if (aba === "todas" && params.atribuido && params.atribuido !== "qualquer") {
    filters.atribuidoA = params.atribuido;
  }

  // Paraleliza tudo. profiles/clientes (dropdowns de filtro) NÃO dependem da
  // unidade, então rodam junto — antes o `await getClientIdsForActiveUnit()`
  // serializava e travava as duas sem precisar. Agora ele roda dentro do
  // Promise.all, encadeado só com listTasks (que é quem usa o filtro de unidade).
  const [tasks, profiles, clientes] = await Promise.all([
    getClientIdsForActiveUnit().then((unitClientIds) =>
      listTasks({ ...filters, unitClientIds }),
    ),
    listActiveProfilesForFilter(),
    listActiveClientsForFilter(),
  ]);

  function tabHref(slug: Aba) {
    const sp = new URLSearchParams();
    if (slug !== "todas") sp.set("aba", slug);
    if (view !== "board") sp.set("view", view);
    const qs = sp.toString();
    return qs ? `/tarefas?${qs}` : `/tarefas`;
  }

  function tabLink(slug: Aba, label: string) {
    const active = aba === slug;
    return (
      <Link
        key={slug}
        href={tabHref(slug)}
        className={active ? "font-semibold text-primary" : "text-muted-foreground hover:text-foreground"}
      >
        {label}
      </Link>
    );
  }

  return (
    <div className="space-y-5">
      <Suspense fallback={null}><TaskToastFlash /></Suspense>
      {/* Re-renderiza a lista quando qualquer task muda (status, atribuição,
          criação, conclusão) - quem tá com /tarefas aberto vê ao vivo. */}
      <TasksRealtimeWatcher />
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tarefas</h1>
          <p className="text-sm text-muted-foreground">{tasks.length} resultado(s)</p>
        </div>
        {/* <a> em vez de <Link> intencional: o intercepting route @modal/(.)[id]
            captura navegação client-side pra QUALQUER segmento-filho de
            /tarefas - inclusive o literal "nova". O UUID guard no modal
            retorna null, mas em alguns casos o roteamento paralelo do Next
            confunde os slots e a navegação não atualiza children pra
            mostrar /tarefas/nova/page.tsx. Hard navigation via <a> contorna
            o problema forçando full page load, escapando da intercepção.
            Mesma técnica usada no botão "Editar / Ver página completa"
            dentro do modal. */}
        <div className="flex items-center gap-2">
          {/* Hard nav (mesma razão do "Nova tarefa"): escapa da rota
              interceptadora @modal/(.)[id] que captura segmentos-filho de /tarefas. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/tarefas/metricas" className={buttonVariants({ variant: "outline" })}>
            <BarChart3 className="mr-2 h-4 w-4" />Métricas
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/tarefas/nova" className={buttonVariants()}>
            <Plus className="mr-2 h-4 w-4" />Nova tarefa
          </a>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        {tabLink("todas", "Todas")}
        <span className="text-muted-foreground">·</span>
        {tabLink("minhas", "Atribuídas a mim")}
        <span className="text-muted-foreground">·</span>
        {tabLink("acompanho", "Acompanho")}
        <span className="text-muted-foreground">·</span>
        {tabLink("criadas", "Criadas por mim")}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 rounded-lg border bg-card p-3">
        <div className="flex flex-wrap items-end gap-3">
          <ViewToggle current={view} />
          {view === "list" && <GroupBySelector current={groupBy} />}
        </div>
        <TaskFilters
          profiles={(profiles ?? []) as { id: string; nome: string }[]}
          clientes={(clientes ?? []) as { id: string; nome: string }[]}
          showAtribuido={aba === "todas"}
        />
      </div>

      {view === "board" ? (
        <TasksBoard tasks={tasks} userRole={user.role} />
      ) : view === "grafico" ? (
        <TasksGraph
          tasks={tasks}
          profiles={(profiles ?? []) as { id: string; nome: string }[]}
          clientes={(clientes ?? []) as { id: string; nome: string }[]}
        />
      ) : (
        <TasksGroupedList tasks={tasks} groupBy={groupBy} userRole={user.role} />
      )}
    </div>
  );
}
