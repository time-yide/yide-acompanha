import { describe, expect, it } from "vitest";
import { formatResumoGestao, temAlgoNoResumo, type ResumoGestaoDados } from "./format";

const vazio: ResumoGestaoDados = {
  hojeBR: "04/12/2026",
  gravacoesHoje: [],
  semVideomaker: 0,
  captacoesAtrasadas: [],
  aguardandoEditor: { qtd: 0, maisAntigaDias: 0 },
  edicaoParada: [],
  edicaoParadaDias: 5,
  tarefasAtrasadas: [],
};

describe("formatResumoGestao", () => {
  it("dia tranquilo: diz que está tudo em dia", () => {
    const txt = formatResumoGestao("Yasmin", vazio);
    expect(txt).toContain("Bom dia, Yasmin");
    expect(txt).toContain("Nenhuma gravação hoje");
    expect(txt).toContain("Time em dia");
    expect(temAlgoNoResumo(vazio)).toBe(false);
  });

  it("lista gravações e pontos de atenção por pessoa, maior primeiro", () => {
    const d: ResumoGestaoDados = {
      ...vazio,
      gravacoesHoje: [
        { hora: "08:30", titulo: "CCR", videomaker: "Locatelli" },
        { hora: "10:00", titulo: "Kumon", videomaker: null },
      ],
      semVideomaker: 1,
      captacoesAtrasadas: [{ nome: "Icaro", qtd: 1 }, { nome: "Ryan", qtd: 3 }],
      aguardandoEditor: { qtd: 4, maisAntigaDias: 2 },
      edicaoParada: [{ nome: "Editor A", qtd: 2 }],
      tarefasAtrasadas: [{ nome: "Julia", qtd: 5 }],
    };
    const txt = formatResumoGestao("Yasmin", d);
    expect(txt).toContain("Gravações de hoje (2)");
    expect(txt).toContain("10:00 — Kumon — ⚠️ sem videomaker");
    expect(txt).toContain("Captações atrasadas (4)");
    expect(txt.indexOf("Ryan: 3")).toBeLessThan(txt.indexOf("Icaro: 1"));
    expect(txt).toContain("4 captação(ões) esperando editor* (a mais antiga há 2 dias)");
    expect(txt).toContain("Em edição há +5 dias (2)");
    expect(txt).toContain("Tarefas atrasadas (5)");
    expect(txt).not.toContain("Time em dia");
    expect(temAlgoNoResumo(d)).toBe(true);
  });

  it("corta listas longas", () => {
    const muitos = Array.from({ length: 11 }, (_, i) => ({ nome: `P${i}`, qtd: 1 }));
    const txt = formatResumoGestao("Y", { ...vazio, tarefasAtrasadas: muitos });
    expect(txt).toContain("… e mais 3 pessoa(s)");
  });
});
