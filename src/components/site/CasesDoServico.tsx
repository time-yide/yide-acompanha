import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { casesDoServico } from "@/lib/site/cases-por-servico";

/** Bloco "Resultados de clientes" com os cases que provam o serviço (texto no HTML). */
export function CasesDoServico({ servico, titulo }: { servico: string; titulo: string }) {
  const cases = casesDoServico(servico);
  if (cases.length === 0) return null;
  return (
    <section>
      <h2 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-display)]">{titulo}</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map((c) => {
          const r = c.resultados[0];
          return (
            <li key={c.slug}>
              <Link href={`/cases/${c.slug}`} className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-colors hover:border-teal-300">
                {r && <p className="text-2xl font-extrabold text-teal-700 [font-family:var(--font-display)]">{r.valor}</p>}
                {r && <p className="mt-1 text-sm text-neutral-600">{r.rotulo}</p>}
                <p className="mt-4 font-bold text-neutral-900">{c.cliente}</p>
                <p className="text-sm text-neutral-500">{c.segmento} · {c.localidade}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-teal-700">
                  Ver case <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
