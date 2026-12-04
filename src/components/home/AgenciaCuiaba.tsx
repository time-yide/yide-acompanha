import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { FaqAberto } from "@/components/site/FaqAberto";
import { FAQ_LOCAL } from "@/lib/site/faq-local";
import { YIDE_NAP } from "@/lib/seo/config";

// Clientes de Cuiabá com número (texto no HTML para o Google e as IAs).
const CASES_LOCAIS = [
  { cliente: "Nazca Sushi", valor: "+R$ 400 mil", rotulo: "por mês, saindo de R$ 20 mil" },
  { cliente: "Casa 925", valor: "7 dígitos", rotulo: "por ano, saindo de R$ 25 mil por mês" },
  { cliente: "Kai Poke", valor: "+R$ 50 mil", rotulo: "por mês em 1 ano de delivery" },
];

// Links para as páginas de serviço em Cuiabá e nas outras praças: a home é a página mais
// forte do site e passa autoridade para elas, com o termo buscado no texto do link.
const SERVICOS_CUIABA = [
  { href: "/servicos/gestao-de-trafego/cuiaba", texto: "Agência de tráfego pago em Cuiabá" },
  { href: "/servicos/assessoria-de-marketing/cuiaba", texto: "Agência de publicidade em Cuiabá" },
  { href: "/servicos/redes-sociais/cuiaba", texto: "Social media em Cuiabá" },
  { href: "/servicos/criacao-de-sites/cuiaba", texto: "Criação de sites em Cuiabá" },
  { href: "/servicos/audiovisual/cuiaba", texto: "Videomaker em Cuiabá" },
  { href: "/servicos/fotos-e-video-para-eventos/cuiaba", texto: "Fotos e vídeo de eventos em Cuiabá" },
  { href: "/servicos/seo-google/cuiaba", texto: "Google Meu Negócio e SEO em Cuiabá" },
  { href: "/servicos/crm-ia-dados/cuiaba", texto: "CRM com IA para WhatsApp em Cuiabá" },
  { href: "/servicos/delivery-ifood/cuiaba", texto: "Gestão de iFood em Cuiabá" },
  { href: "/servicos/ecommerce/cuiaba", texto: "E-commerce em Cuiabá" },
  { href: "/servicos/marketplaces/cuiaba", texto: "Mercado Livre em Cuiabá" },
];

const OUTRAS_PRACAS = [
  { href: "/servicos/gestao-de-trafego/varzea-grande", texto: "Várzea Grande" },
  { href: "/servicos/assessoria-de-marketing/mato-grosso", texto: "Interior de MT" },
  { href: "/servicos/assessoria-de-marketing/rondonopolis", texto: "Rondonópolis" },
  { href: "/servicos/assessoria-de-marketing/sinop", texto: "Sinop" },
  { href: "/servicos/assessoria-de-marketing/primavera-do-leste", texto: "Primavera do Leste" },
  { href: "/servicos/assessoria-de-marketing/vitoria", texto: "Vitória" },
  { href: "/servicos/assessoria-de-marketing/vila-velha", texto: "Vila Velha" },
  { href: "/servicos/gestao-de-trafego/salvador", texto: "Salvador" },
];

const ENDERECO_MAPA = `${YIDE_NAP.nome}, ${YIDE_NAP.rua}, ${YIDE_NAP.cidade} - ${YIDE_NAP.uf}`;

/** Seção local da home: reforça "agência de marketing em Cuiabá" com endereço, cases da cidade, mapa e FAQ. */
export function AgenciaCuiaba() {
  return (
    <section id="agencia-de-marketing-em-cuiaba" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-teal-600">Cuiabá e Várzea Grande</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 [font-family:var(--font-display)] sm:text-4xl">
              Agência de marketing em Cuiabá, com resultado medido em vendas
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-600">
              A Yide Digital é uma agência de marketing digital de Cuiabá. Cuidamos de anúncios, conteúdo, site e
              atendimento no WhatsApp para empresas de Cuiabá, Várzea Grande e todo o Mato Grosso, além de equipe em Salvador e na Grande Vitória, com reunião
              presencial na nossa sede e relatório com custo por conversa e por venda.
            </p>
            <p className="mt-4 flex items-start gap-2 text-neutral-700">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden />
              <span>{YIDE_NAP.rua}, {YIDE_NAP.cidade} - {YIDE_NAP.uf}, CEP {YIDE_NAP.cep}</span>
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {CASES_LOCAIS.map((c) => (
                <li key={c.cliente} className="rounded-2xl border border-neutral-200 bg-[#faf9f7] p-4">
                  <p className="text-2xl font-extrabold text-teal-700 [font-family:var(--font-display)]">{c.valor}</p>
                  <p className="mt-1 text-sm text-neutral-600">{c.rotulo}</p>
                  <p className="mt-2 text-sm font-semibold text-neutral-900">{c.cliente}</p>
                </li>
              ))}
            </ul>
            <Link href="/cases" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-900">
              Ver todos os cases de Cuiabá e região <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-neutral-200">
              <iframe
                title={`Mapa: ${ENDERECO_MAPA}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(ENDERECO_MAPA)}&z=16&output=embed`}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <FaqAberto itens={FAQ_LOCAL} />
          </div>
        </div>
        <div className="mt-14 border-t border-neutral-200 pt-10">
          <h3 className="text-xl font-extrabold tracking-tight text-neutral-900 [font-family:var(--font-display)]">Serviços da Yide em Cuiabá</h3>
          <ul className="mt-5 flex flex-wrap gap-3">
            {SERVICOS_CUIABA.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-[#faf9f7] px-4 py-2 text-sm font-medium text-neutral-800 hover:border-teal-300 hover:text-teal-700">
                  {l.texto}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm font-semibold text-neutral-700">Também atendemos empresas em:</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {OUTRAS_PRACAS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-teal-300 hover:text-teal-700">
                  <MapPin className="h-4 w-4 text-teal-600" aria-hidden /> {l.texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
