import { describe, it, expect } from "vitest";
import { GUIAS, guiaPorSlug } from "@/lib/site/guias";
import { SEED_SERVICOS } from "@/lib/seo/config";

describe("guias", () => {
  it("slugs únicos", () => {
    const slugs = GUIAS.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it("limites de meta, sem travessão e com FAQ", () => {
    for (const g of GUIAS) {
      expect(g.metaTitulo.length, g.metaTitulo).toBeLessThanOrEqual(65);
      expect(g.metaDescricao.length, g.metaDescricao).toBeLessThanOrEqual(160);
      expect(g.faq.length, g.slug).toBeGreaterThanOrEqual(3);
    }
    expect(JSON.stringify(GUIAS)).not.toMatch(/[—–]/);
  });
  it("cada guia aponta para um serviço que existe", () => {
    const servicos = new Set(SEED_SERVICOS.map((s) => s.slug));
    for (const g of GUIAS) expect(servicos.has(g.servico), g.slug).toBe(true);
  });
  it("busca por slug", () => {
    expect(guiaPorSlug("dropshipping")?.servico).toBe("ecommerce");
    expect(guiaPorSlug("nao-existe")).toBeNull();
  });
});
