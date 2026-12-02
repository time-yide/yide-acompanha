import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { GUIAS } from "@/lib/site/guias";

export const metadata: Metadata = {
  title: "Guias de marketing e vendas para empresas | Yide Digital",
  description: "Guias completos sobre Google Meu Negócio, tráfego pago, CRM, iFood, Mercado Livre, e-commerce e dropshipping, escritos pela equipe da Yide.",
  alternates: { canonical: "/guias" },
};

export default function GuiasPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <header>
        <h1 className="text-4xl font-extrabold tracking-tight [font-family:var(--font-display)] sm:text-5xl">Guias</h1>
        <p className="mt-4 text-lg text-neutral-700">
          Respostas completas para as dúvidas mais buscadas por donos de empresa, com o que a Yide vê no dia a dia dos clientes.
        </p>
      </header>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {GUIAS.map((g) => (
          <li key={g.slug}>
            <Link href={`/guias/${g.slug}`} className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-teal-300">
              <span className="text-base font-bold leading-snug text-neutral-900 group-hover:text-teal-700">{g.titulo}</span>
              <span className="mt-2 line-clamp-3 text-sm text-neutral-600">{g.metaDescricao}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-teal-700">
                Ler o guia <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
