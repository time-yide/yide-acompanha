import { describe, expect, it } from "vitest";
import { formatResumoFimDia, variaveisModeloFimDia, type ResumoFimDados } from "./format-fim";

const base: ResumoFimDados = {
  hojeBR: "04/12/2026",
  gravacoes: { realizadas: 0, canceladas: 0 },
  captacoesSubidas: [],
  faltamSubir: [],
  tarefasConcluidas: [],
  venciamHoje: [],
  captacoesAtrasadas: [],
};

describe("resumo fim do dia", () => {
  it("dia vazio", () => {
    expect(variaveisModeloFimDia("Yasmin", base)).toEqual(["Yasmin", "04/12/2026", "nenhuma", "0", "0", "0", "0", "0"]);
  });

  it("dia com movimento", () => {
    const d: ResumoFimDados = {
      ...base,
      gravacoes: { realizadas: 7, canceladas: 1 },
      captacoesSubidas: [{ nome: "Icaro Pinheiro", qtd: 3 }, { nome: "Locatelli", qtd: 2 }],
      faltamSubir: [{ nome: "Ryan Arantes", qtd: 2 }],
      tarefasConcluidas: [{ nome: "Julia", qtd: 4 }],
      venciamHoje: [{ nome: "Julia", qtd: 1 }],
    };
    const v = variaveisModeloFimDia("Yasmin", d);
    expect(v[2]).toBe("7 feita(s), 1 cancelada(s)");
    expect(v[3]).toBe("5 (Icaro 3, Locatelli 2)");
    expect(v[4]).toBe("2 (Ryan 2)");
    for (const s of v) expect(s).not.toMatch(/\n/);
    const txt = formatResumoFimDia("Yasmin", d);
    expect(txt).toContain("Boa noite, Yasmin");
    expect(txt).toContain("• Ryan Arantes: 2");
    expect(txt).not.toContain("Captações atrasadas");
  });
});
