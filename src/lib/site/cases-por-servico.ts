// Quais cases provam cada serviço. Aparecem nas páginas de serviço e de cidade como prova
// com número (é o que o Google e as IAs usam para recomendar). Só cases reais do site.
import { CASES_ESTATICOS, type CaseEstatico } from "./cases-estaticos";

const MAPA: Record<string, string[]> = {
  "gestao-de-trafego": ["casa-925-joalheria", "ccr-montagens-industriais", "energia-feminina-store", "atena-rh"],
  "crm-ia-dados": ["recanto-country", "porto-motos", "pantanal-auto-parts", "ccr-montagens-industriais"],
  "redes-sociais": ["energia-feminina-store", "nazca-sushi-delivery", "atena-rh"],
  "audiovisual": ["nazca-sushi-delivery", "energia-feminina-store", "kai-poke-delivery"],
  "ecommerce": ["energia-feminina-store", "casa-925-joalheria"],
  "assessoria-de-marketing": ["centra-mt", "casa-925-joalheria", "nazca-sushi-delivery"],
  "delivery-ifood": ["nazca-sushi-delivery", "kai-poke-delivery"],
};

export function casesDoServico(servico: string): CaseEstatico[] {
  return (MAPA[servico] ?? [])
    .map((slug) => CASES_ESTATICOS.find((c) => c.slug === slug))
    .filter((c): c is CaseEstatico => Boolean(c));
}
