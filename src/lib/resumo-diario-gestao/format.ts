/**
 * Monta o texto do resumo diário da gestão (WhatsApp). Função pura — sem
 * banco — pra dar pra testar o formato.
 */

export interface ResumoGestaoDados {
  /** Data de hoje já formatada (dd/mm/aaaa). */
  hojeBR: string;
  /** Gravações de hoje: hora (HH:mm), título e quem grava (null = sem videomaker). */
  gravacoesHoje: Array<{ hora: string; titulo: string; videomaker: string | null }>;
  /** Gravações de hoje ou futuras ainda sem videomaker designado. */
  semVideomaker: number;
  /** Captações atrasadas (gravou e não subiu no prazo), por pessoa. */
  captacoesAtrasadas: Array<{ nome: string; qtd: number }>;
  /** Captações entregues esperando alguém delegar pra um editor. */
  aguardandoEditor: { qtd: number; maisAntigaDias: number };
  /** Vídeos com editor há muitos dias, por editor. */
  edicaoParada: Array<{ nome: string; qtd: number }>;
  edicaoParadaDias: number;
  /** Tarefas vencidas e não concluídas, por pessoa. */
  tarefasAtrasadas: Array<{ nome: string; qtd: number }>;
}

const MAX_LINHAS = 8;

function listaPorPessoa(itens: Array<{ nome: string; qtd: number }>): string[] {
  const ordenado = [...itens].sort((a, b) => b.qtd - a.qtd || a.nome.localeCompare(b.nome));
  const linhas = ordenado.slice(0, MAX_LINHAS).map((i) => `• ${i.nome}: ${i.qtd}`);
  if (ordenado.length > MAX_LINHAS) linhas.push(`• … e mais ${ordenado.length - MAX_LINHAS} pessoa(s)`);
  return linhas;
}

function soma(itens: Array<{ qtd: number }>): number {
  return itens.reduce((acc, i) => acc + i.qtd, 0);
}

export function temAlgoNoResumo(d: ResumoGestaoDados): boolean {
  return (
    d.gravacoesHoje.length > 0 ||
    d.semVideomaker > 0 ||
    d.captacoesAtrasadas.length > 0 ||
    d.aguardandoEditor.qtd > 0 ||
    d.edicaoParada.length > 0 ||
    d.tarefasAtrasadas.length > 0
  );
}

export function formatResumoGestao(primeiroNome: string, d: ResumoGestaoDados): string {
  const l: string[] = [
    `☀️ *Bom dia, ${primeiroNome}!*`,
    `📊 Resumo do time — *${d.hojeBR}*`,
    ``,
  ];

  // 1. Gravações de hoje
  if (d.gravacoesHoje.length > 0) {
    l.push(`🎬 *Gravações de hoje (${d.gravacoesHoje.length}):*`);
    for (const g of d.gravacoesHoje.slice(0, 15)) {
      l.push(`• ${g.hora} — ${g.titulo} — ${g.videomaker ?? "⚠️ sem videomaker"}`);
    }
    if (d.gravacoesHoje.length > 15) l.push(`• … e mais ${d.gravacoesHoje.length - 15}`);
    l.push(``);
  } else {
    l.push(`🎬 Nenhuma gravação hoje.`, ``);
  }

  // Pontos de atenção
  const atencao: string[] = [];

  if (d.semVideomaker > 0) {
    atencao.push(`❓ *${d.semVideomaker} gravação(ões) sem videomaker* esperando delegação`);
  }
  if (d.captacoesAtrasadas.length > 0) {
    atencao.push(`⏰ *Captações atrasadas (${soma(d.captacoesAtrasadas)})* — gravou e não subiu:`);
    atencao.push(...listaPorPessoa(d.captacoesAtrasadas));
  }
  if (d.aguardandoEditor.qtd > 0) {
    const dias = d.aguardandoEditor.maisAntigaDias;
    atencao.push(
      `✂️ *${d.aguardandoEditor.qtd} captação(ões) esperando editor*` +
        (dias > 0 ? ` (a mais antiga há ${dias} dia${dias === 1 ? "" : "s"})` : ""),
    );
  }
  if (d.edicaoParada.length > 0) {
    atencao.push(`🐢 *Em edição há +${d.edicaoParadaDias} dias (${soma(d.edicaoParada)}):*`);
    atencao.push(...listaPorPessoa(d.edicaoParada));
  }
  if (d.tarefasAtrasadas.length > 0) {
    atencao.push(`📋 *Tarefas atrasadas (${soma(d.tarefasAtrasadas)}):*`);
    atencao.push(...listaPorPessoa(d.tarefasAtrasadas));
  }

  if (atencao.length > 0) {
    l.push(`🔎 *Pontos de atenção*`, ...atencao, ``);
  } else {
    l.push(`✅ Nada atrasado. Time em dia!`, ``);
  }

  l.push(`Detalhes no sistema: Audiovisual e Tarefas.`);
  return l.join("\n");
}

/** Nome do modelo na Meta (criar na conexão "WhatsApp Yasmin Api", categoria Utilidade, pt_BR). */
export const MODELO_RESUMO_GESTAO = "resumo_diario_time";

function resumoPessoas(itens: Array<{ nome: string; qtd: number }>, max = 3): string {
  const total = soma(itens);
  if (total === 0) return "0";
  const ordenado = [...itens].sort((a, b) => b.qtd - a.qtd || a.nome.localeCompare(b.nome));
  const partes = ordenado.slice(0, max).map((i) => `${i.nome.split(" ")[0]} ${i.qtd}`);
  const resto = ordenado.length > max ? ` +${ordenado.length - max}` : "";
  return `${total} (${partes.join(", ")}${resto})`;
}

/**
 * Variáveis {{1}}..{{8}} do modelo `resumo_diario_time`. Cada uma numa linha só
 * (a Meta não aceita quebra de linha em variável). Corpo do modelo:
 *
 *   Bom dia, {{1}}! Resumo do time de {{2}}:
 *
 *   🎬 Gravações hoje: {{3}}
 *   ❓ Sem videomaker: {{4}}
 *   ⏰ Captações atrasadas: {{5}}
 *   ✂️ Esperando editor: {{6}}
 *   🐢 Edição parada: {{7}}
 *   📋 Tarefas atrasadas: {{8}}
 *
 *   Detalhes no sistema de acompanhamento.
 */
export function variaveisModeloResumo(primeiroNome: string, d: ResumoGestaoDados): string[] {
  const semVmHoje = d.gravacoesHoje.filter((g) => !g.videomaker).length;
  // Total de hoje + quem grava (as sem videomaker já aparecem em {{4}}).
  const comVm = contar(d.gravacoesHoje.flatMap((g) => (g.videomaker ? [g.videomaker] : [])));
  const gravacoes =
    d.gravacoesHoje.length === 0
      ? "nenhuma"
      : comVm.length === 0
        ? `${d.gravacoesHoje.length}`
        : `${d.gravacoesHoje.length} (${resumoPessoas(comVm).replace(/^\d+ \((.*)\)$/, "$1")})`;
  const editor =
    d.aguardandoEditor.qtd === 0
      ? "0"
      : `${d.aguardandoEditor.qtd}` +
        (d.aguardandoEditor.maisAntigaDias > 0 ? ` (mais antiga há ${d.aguardandoEditor.maisAntigaDias}d)` : "");
  return [
    primeiroNome || "time",
    d.hojeBR,
    gravacoes,
    `${d.semVideomaker}` + (semVmHoje > 0 ? ` (${semVmHoje} hoje)` : ""),
    resumoPessoas(d.captacoesAtrasadas),
    editor,
    d.edicaoParada.length === 0 ? "0" : `${resumoPessoas(d.edicaoParada)} há +${d.edicaoParadaDias}d`,
    resumoPessoas(d.tarefasAtrasadas),
  ];
}

function contar(nomes: string[]): Array<{ nome: string; qtd: number }> {
  const m = new Map<string, number>();
  for (const n of nomes) m.set(n, (m.get(n) ?? 0) + 1);
  return [...m.entries()].map(([nome, qtd]) => ({ nome, qtd }));
}
