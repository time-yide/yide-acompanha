import { describe, it, expect } from "vitest";
import { casesDoServico } from "@/lib/site/cases-por-servico";
import { SEED_SERVICOS } from "@/lib/seo/config";

describe("casesDoServico", () => {
  it("só devolve cases que existem, com resultado", () => {
    for (const s of SEED_SERVICOS) {
      for (const c of casesDoServico(s.slug)) {
        expect(c.resultados.length, `${s.slug}/${c.slug}`).toBeGreaterThan(0);
      }
    }
  });
  it("delivery mostra Nazca e Kai; serviço sem case não mostra nada", () => {
    expect(casesDoServico("delivery-ifood").map((c) => c.slug)).toEqual(["nazca-sushi-delivery", "kai-poke-delivery"]);
    expect(casesDoServico("seo-google")).toEqual([]);
  });
  it("todos os slugs mapeados existem", () => {
    const total = ["gestao-de-trafego", "crm-ia-dados", "redes-sociais", "audiovisual", "ecommerce", "assessoria-de-marketing", "delivery-ifood"]
      .reduce((n, s) => n + casesDoServico(s).length, 0);
    expect(total).toBe(21);
  });
});
