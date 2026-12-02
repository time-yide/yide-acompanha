import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { GUIAS, guiaPorSlug } from "@/lib/site/guias";
import { Markdown } from "@/components/blog/Markdown";
import { Faq } from "@/components/seo/Faq";
import { SITE_URL } from "@/lib/blog/config";
import { SEED_SERVICOS, YIDE_NAP } from "@/lib/seo/config";
import { WHATSAPP_SITE } from "@/lib/site/contato";

export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = guiaPorSlug(slug);
  if (!g) return { title: "Guia não encontrado · Yide Digital" };
  return {
    title: g.metaTitulo,
    description: g.metaDescricao,
    alternates: { canonical: `/guias/${g.slug}` },
    openGraph: { title: g.metaTitulo, description: g.metaDescricao, type: "article", modifiedTime: g.atualizadoEm },
  };
}

function fmtData(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

export default async function GuiaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = guiaPorSlug(slug);
  if (!g) notFound();

  const url = `${SITE_URL}/guias/${g.slug}`;
  const servicoNome = SEED_SERVICOS.find((s) => s.slug === g.servico)?.nome ?? "nossos serviços";
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: g.titulo,
        description: g.metaDescricao,
        dateModified: g.atualizadoEm,
        datePublished: g.atualizadoEm,
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: YIDE_NAP.nome, url: YIDE_NAP.site },
        publisher: { "@type": "Organization", name: YIDE_NAP.nome, url: YIDE_NAP.site },
      },
      {
        "@type": "FAQPage",
        mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.pergunta, acceptedAnswer: { "@type": "Answer", text: f.resposta } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${YIDE_NAP.site}/` },
          { "@type": "ListItem", position: 2, name: "Guias", item: `${YIDE_NAP.site}/guias` },
          { "@type": "ListItem", position: 3, name: g.titulo, item: url },
        ],
      },
    ],
  }).replace(/</g, "\\u003c");

  return (
    <article className="mx-auto max-w-2xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <Link href="/guias" className="inline-flex items-center gap-1 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900">
        <ArrowLeft className="h-4 w-4" /> Guias
      </Link>

      <header className="mt-6">
        <span className="inline-flex items-center rounded-full bg-teal-600/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-teal-700">
          Guia completo
        </span>
        <h1 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight [font-family:var(--font-display)] sm:text-[2.6rem]">{g.titulo}</h1>
        <p className="mt-4 text-sm text-neutral-500">Atualizado em {fmtData(g.atualizadoEm)} · Equipe Yide Digital</p>
      </header>

      <p className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-base leading-relaxed text-neutral-800">{g.resumo}</p>

      <div className="mt-8">
        <Markdown light>{g.conteudo}</Markdown>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold tracking-tight [font-family:var(--font-display)]">Perguntas frequentes</h2>
        <Faq itens={g.faq} />
      </section>

      <div className="mt-12 rounded-2xl bg-neutral-950 p-7 text-center text-white">
        <p className="text-lg font-semibold [font-family:var(--font-display)]">Quer ajuda com isso na sua empresa?</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-white/70">
          A Yide cuida de {servicoNome.toLowerCase()} com equipe em Cuiabá, Salvador e na Grande Vitória, e atende todo o Brasil online.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href={`/servicos/${g.servico}`} className="rounded-full bg-teal-500 px-6 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-cyan-400">
            Conhecer o serviço
          </Link>
          <a href={WHATSAPP_SITE} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white">
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
