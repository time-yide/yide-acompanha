import { describe, expect, it } from "vitest";
import { formatResumoGestao, temAlgoNoResumo, variaveisModeloResumo, type ResumoGestaoDados } from "./format";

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
    expect(txt).toContain("Time em dia.");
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
    expect(txt).toContain("10:00 | Kumon | SEM VIDEOMAKER");
    expect(txt).toContain("Captações atrasadas (4)");
    expect(txt.indexOf("Ryan: 3")).toBeLessThan(txt.indexOf("Icaro: 1"));
    expect(txt).toContain("Esperando editor:* 4 captação(ões) (a mais antiga há 2 dias)");
    expect(txt).toContain("Em edição há mais de 5 dias (2)");
    expect(txt).toContain("Tarefas atrasadas (5)");
    expect(txt).not.toContain("Time em dia.");
    expect(temAlgoNoResumo(d)).toBe(true);
  });

  it("corta listas longas", () => {
    const muitos = Array.from({ length: 11 }, (_, i) => ({ nome: `P${i}`, qtd: 1 }));
    const txt = formatResumoGestao("Y", { ...vazio, captacoesAtrasadas: muitos });
    expect(txt).toContain("- e mais 3 pessoa(s)");
  });
});

describe("variaveisModeloResumo", () => {
  it("gera 8 variáveis de uma linha, com nomes resumidos", () => {
    const v = variaveisModeloResumo("Yasmin", {
      ...vazio,
      gravacoesHoje: [
        { hora: "08:30", titulo: "A", videomaker: "Icaro Pinheiro" },
        { hora: "09:00", titulo: "B", videomaker: "Icaro Pinheiro" },
        { hora: "10:00", titulo: "C", videomaker: null },
      ],
      semVideomaker: 2,
      captacoesAtrasadas: [
        { nome: "Ryan Arantes", qtd: 3 },
        { nome: "Icaro", qtd: 1 },
        { nome: "Locatelli", qtd: 1 },
        { nome: "Julia", qtd: 1 },
      ],
      aguardandoEditor: { qtd: 4, maisAntigaDias: 2 },
    });
    expect(v).toHaveLength(8);
    expect(v[0]).toBe("Yasmin");
    expect(v[2]).toBe("3 (Icaro 2)");
    expect(v[3]).toBe("2 (1 hoje)");
    expect(v[4]).toBe("6 (Ryan 3, Icaro 1, Julia 1 +1)");
    expect(v[5]).toBe("4 (mais antiga há 2d)");
    expect(v[6]).toBe("0");
    expect(v[7]).toBe("0");
    for (const s of v) expect(s).not.toMatch(/\n/);
  });

  it("dia vazio", () => {
    expect(variaveisModeloResumo("Y", vazio)).toEqual(["Y", "04/12/2026", "nenhuma", "0", "0", "0", "0", "0"]);
  });
});

describe("formatResumoGestao: detalhe", () => {
  it("lista as tarefas atrasadas de cada pessoa, com cliente e vencimento", () => {
    const txt = formatResumoGestao("Yasmin", {
      ...vazio,
      tarefasAtrasadas: [
        { nome: "Icaro Pinheiro", qtd: 1, itens: [{ titulo: "Editar reels", cliente: null, venceu: "01/12" }] },
        {
          nome: "Julia Piacentini",
          qtd: 2,
          itens: [
            { titulo: "Roteiro dezembro", cliente: "Recanto Country", venceu: "28/11" },
            { titulo: "Capa destaques", cliente: "Pet Market", venceu: "02/12" },
          ],
        },
      ],
    });
    expect(txt).toContain("Tarefas atrasadas (3)");
    expect(txt).toContain("Julia Piacentini (2):");
    expect(txt).toContain("- Roteiro dezembro | Recanto Country | venceu 28/11");
    expect(txt).toContain("- Editar reels | venceu 01/12");
    expect(txt.indexOf("Julia Piacentini (2)")).toBeLessThan(txt.indexOf("Icaro Pinheiro (1)"));
  });

  it("corta tarefas longas por pessoa", () => {
    const itens = Array.from({ length: 11 }, (_, i) => ({ titulo: `T${i}`, cliente: null, venceu: "01/12" }));
    const txt = formatResumoGestao("Y", { ...vazio, tarefasAtrasadas: [{ nome: "Julia", qtd: 11, itens }] });
    expect(txt).toContain("- T7 | venceu 01/12");
    expect(txt).not.toContain("- T8 |");
    expect(txt).toContain("- e mais 3");
  });

  it("lista quais gravações estão sem videomaker", () => {
    const txt = formatResumoGestao("Y", {
      ...vazio,
      semVideomaker: 2,
      semVideomakerLista: [
        { quando: "05/12 09:00", titulo: "KUMON | GRAVAÇÃO" },
        { quando: "08/12 14:00", titulo: "CCR | CRONO" },
      ],
    });
    expect(txt).toContain("Sem videomaker (2)* - esperando delegação:");
    expect(txt).toContain("- 05/12 09:00 | KUMON | GRAVAÇÃO");
  });

  it("sem emoji no texto", () => {
    const txt = formatResumoGestao("Y", {
      ...vazio,
      gravacoesHoje: [{ hora: "08:30", titulo: "CCR", videomaker: "Locatelli" }],
      semVideomaker: 1,
      semVideomakerLista: [{ quando: "05/12 09:00", titulo: "X" }],
      tarefasAtrasadas: [{ nome: "Julia", qtd: 1, itens: [{ titulo: "T", cliente: null, venceu: "01/12" }] }],
    });
    expect(txt).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});
