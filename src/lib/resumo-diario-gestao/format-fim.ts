/**
 * Resumo do FIM do dia (18h): como o dia correu. Função pura pra testar.
 */

export interface ResumoFimDados {
  hojeBR: string;
  gravacoes: { realizadas: number; canceladas: number };
  /** Captações subidas hoje, por videomaker. */
  captacoesSubidas: Array<{ nome: string; qtd: number }>;
  /** Gravações de hoje que ainda não subiram (prazo: amanhã 09h), por videomaker. */
  faltamSubir: Array<{ nome: string; qtd: number }>;
  /** Tarefas concluídas hoje, por pessoa. */
  tarefasConcluidas: Array<{ nome: string; qtd: number }>;
  /** Tarefas que venciam hoje e não foram concluídas, por pessoa. */
  venciamHoje: Array<{ nome: string; qtd: number }>;
  /** Captações atrasadas (prazo já passou), por videomaker. */
  captacoesAtrasadas: Array<{ nome: string; qtd: number }>;
}

export const MODELO_RESUMO_FIM_DIA = "resumo_fim_dia_time";

function soma(itens: Array<{ qtd: number }>): number {
  return itens.reduce((a, i) => a + i.qtd, 0);
}

function ordenar(itens: Array<{ nome: string; qtd: number }>) {
  return [...itens].sort((a, b) => b.qtd - a.qtd || a.nome.localeCompare(b.nome));
}

/** "6 (Ryan 3, Icaro 2, Julia 1 +1)" — uma linha só. */
export function resumoPessoasCurto(itens: Array<{ nome: string; qtd: number }>, max = 3): string {
  const total = soma(itens);
  if (total === 0) return "0";
  const o = ordenar(itens);
  const partes = o.slice(0, max).map((i) => `${i.nome.split(" ")[0]} ${i.qtd}`);
  return `${total} (${partes.join(", ")}${o.length > max ? ` +${o.length - max}` : ""})`;
}

function gravacoesTexto(g: ResumoFimDados["gravacoes"]): string {
  if (g.realizadas === 0 && g.canceladas === 0) return "nenhuma";
  return `${g.realizadas} feita(s)` + (g.canceladas > 0 ? `, ${g.canceladas} cancelada(s)` : "");
}

/**
 * Variáveis {{1}}..{{8}} do modelo `resumo_fim_dia_time`. Corpo do modelo:
 *
 *   Boa noite, {{1}}! Como foi o dia {{2}}:
 *
 *   🎬 Gravações: {{3}}
 *   📤 Captações subidas hoje: {{4}}
 *   ⏳ Faltam subir (de hoje): {{5}}
 *   ✅ Tarefas concluídas: {{6}}
 *   ⚠️ Venciam hoje e ficaram: {{7}}
 *   ⏰ Captações atrasadas: {{8}}
 *
 *   Detalhes no sistema de acompanhamento.
 */
export function variaveisModeloFimDia(primeiroNome: string, d: ResumoFimDados): string[] {
  return [
    primeiroNome || "time",
    d.hojeBR,
    gravacoesTexto(d.gravacoes),
    resumoPessoasCurto(d.captacoesSubidas),
    resumoPessoasCurto(d.faltamSubir),
    resumoPessoasCurto(d.tarefasConcluidas),
    resumoPessoasCurto(d.venciamHoje),
    resumoPessoasCurto(d.captacoesAtrasadas),
  ];
}

function bloco(titulo: string, itens: Array<{ nome: string; qtd: number }>, max = 8): string[] {
  if (soma(itens) === 0) return [];
  const o = ordenar(itens);
  const l = [`${titulo} (${soma(itens)}):`, ...o.slice(0, max).map((i) => `• ${i.nome}: ${i.qtd}`)];
  if (o.length > max) l.push(`• … e mais ${o.length - max} pessoa(s)`);
  return l;
}

/** Texto completo (reserva, quando o modelo ainda não foi aprovado). */
export function formatResumoFimDia(primeiroNome: string, d: ResumoFimDados): string {
  const l: string[] = [`🌙 *Boa noite, ${primeiroNome}!*`, `📊 Como foi o dia — *${d.hojeBR}*`, ``];
  l.push(`🎬 *Gravações:* ${gravacoesTexto(d.gravacoes)}`, ``);
  for (const b of [
    bloco("📤 *Captações subidas hoje*", d.captacoesSubidas),
    bloco("⏳ *Faltam subir (de hoje, prazo amanhã 09h)*", d.faltamSubir),
    bloco("✅ *Tarefas concluídas*", d.tarefasConcluidas),
    bloco("⚠️ *Venciam hoje e ficaram*", d.venciamHoje),
    bloco("⏰ *Captações atrasadas*", d.captacoesAtrasadas),
  ]) {
    if (b.length > 0) l.push(...b, ``);
  }
  l.push(`Detalhes no sistema: Audiovisual e Tarefas.`);
  return l.join("\n");
}
