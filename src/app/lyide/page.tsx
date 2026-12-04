import type { Metadata } from "next";
import { ArrowUpRight, Check, X } from "lucide-react";
import Link from "next/link";
import { WHATSAPP_SITE } from "@/lib/site/contato";
import { SITE_URL } from "@/lib/blog/config";
import { FaqAberto } from "@/components/site/FaqAberto";

export const metadata: Metadata = {
  title: "Lyide: CRM com IA para WhatsApp | Atendimento e Vendas · Yide",
  description: "Conheça o Lyide, o CRM com inteligência artificial da Yide: todas as conversas num lugar só, IA respondendo em segundos, funil, follow-up automático e de qual anúncio veio cada venda.",
  alternates: { canonical: "/lyide" },
  openGraph: { title: "Lyide: CRM com IA da Yide Digital", type: "website", images: ["/videos/lyide-apresentacao.jpg"] },
};

const RECURSOS = [
  { titulo: "Todas as conversas num lugar só", texto: "Todos os vendedores no mesmo número, e cada contato chega marcado com o anúncio que trouxe." },
  { titulo: "IA que responde em segundos", texto: "Atende até de madrugada, pergunta o que o cliente precisa, tira dúvidas e passa o lead já qualificado." },
  { titulo: "Funil com cada cliente", texto: "Cada cliente vira um card: você vê quem está negociando, quem sumiu e quem fechou." },
  { titulo: "Follow-up automático", texto: "O cliente leu e sumiu? A mensagem de retorno sai sozinha, no dia certo." },
  { titulo: "De onde veio cada venda", texto: "No laboratório você vê qual anúncio trouxe a venda, quanto custou e quanto voltou." },
  { titulo: "Time e comissão", texto: "Tempo de resposta de cada vendedor, quem vende mais e a comissão de cada um." },
];

const CASES = [
  { href: "/cases/porto-motos", nome: "Porto Motos", texto: "Todas as lojas no mesmo WhatsApp, cada conversa acompanhada." },
  { href: "/cases/pantanal-auto-parts", nome: "Pantanal Auto Parts", texto: "Tempo de resposta de cada vendedor, de menos de 1 minuto a 44." },
  { href: "/cases/recanto-country", nome: "Recanto Country", texto: "Duas lojas e todos os vendedores atendendo no mesmo lugar." },
  { href: "/cases/centra-mt", nome: "Centra MT", texto: "Loja de móveis: em média R$ 19 mil a mais por mês, com cada canal medido no Lyide." },
];


const COMPARATIVO: { item: string; lyide: boolean; chatbot: boolean; solto: boolean }[] = [
  { item: "Responde em segundos, a qualquer hora", lyide: true, chatbot: true, solto: false },
  { item: "Entende a pergunta escrita do jeito do cliente", lyide: true, chatbot: false, solto: true },
  { item: "Passa para um vendedor com o contato já qualificado", lyide: true, chatbot: false, solto: false },
  { item: "Todos os vendedores no mesmo número", lyide: true, chatbot: false, solto: false },
  { item: "Funil com a etapa de cada negociação", lyide: true, chatbot: false, solto: false },
  { item: "Follow-up automático de quem sumiu", lyide: true, chatbot: false, solto: false },
  { item: "Mostra qual anúncio trouxe cada venda", lyide: true, chatbot: false, solto: false },
  { item: "Conversas ficam com a empresa quando o vendedor sai", lyide: true, chatbot: false, solto: false },
];

const PARA_QUEM = [
  "Lojas com mais de um vendedor no WhatsApp",
  "Restaurantes e delivery com pedido direto",
  "Clínicas e consultórios que agendam pelo WhatsApp",
  "Revendas, concessionárias e o agro, com negociação longa",
  "Prestadores de serviço que fazem orçamento",
  "Empresas que anunciam e querem saber o retorno de cada real",
];

const IMPLANTACAO = [
  { titulo: "Diagnóstico", texto: "Entendemos como sua equipe atende hoje, quantos vendedores, quais canais e onde a venda se perde." },
  { titulo: "Conexão e funil", texto: "Conectamos seu WhatsApp, cadastramos a equipe e montamos as etapas do funil do seu jeito." },
  { titulo: "Treino da IA", texto: "Ensinamos a IA com seus produtos, preços, horários e tom de voz, e definimos quando ela passa para uma pessoa." },
  { titulo: "Acompanhamento", texto: "Nas primeiras semanas revisamos as conversas, ajustamos a IA e ligamos anúncios e site ao Lyide." },
];

const FAQ_LYIDE = [
  { pergunta: "O que é o Lyide?", resposta: "É o CRM com inteligência artificial da Yide Digital. Ele junta o WhatsApp da empresa num lugar só, responde o cliente em segundos com IA, organiza o funil de vendas e mostra de qual anúncio veio cada venda." },
  { pergunta: "O Lyide é um chatbot?", resposta: "Não é um chatbot de menu. A IA do Lyide entende a mensagem escrita do jeito do cliente, responde com as informações da sua empresa e passa para um vendedor quando a conversa pede. Tudo fica registrado no funil." },
  { pergunta: "Funciona com o número de WhatsApp que eu já uso?", resposta: "Na maioria dos casos, sim. Na demonstração verificamos o seu número e o melhor jeito de conectar." },
  { pergunta: "Quanto custa o Lyide?", resposta: "O Lyide começa a partir de R$ 350 por mês, mais a implantação. O valor final depende do tamanho da equipe e do volume de conversas, e sai na demonstração gratuita." },
  { pergunta: "Em quanto tempo fica pronto?", resposta: "A conexão e o funil ficam prontos em poucos dias. O treino da IA e os ajustes acontecem nas primeiras semanas de uso." },
  { pergunta: "A IA pode responder algo errado?", resposta: "Ela responde com base no que foi ensinado e pode ser ajustada a qualquer momento. Nas primeiras semanas a Yide revisa as conversas com você." },
  { pergunta: "Vocês atendem fora de Cuiabá?", resposta: "Sim. A implantação é feita por vídeo para empresas de todo o Brasil, com equipe presencial em Cuiabá, Salvador e na Grande Vitória." },
  { pergunta: "Qual a diferença entre o Lyide e outros CRMs?", resposta: "O Lyide nasceu dentro de uma agência de marketing: além de organizar o atendimento, ele liga cada conversa ao anúncio que a trouxe. Assim dá para saber quanto custou e quanto voltou cada cliente." },
];

export default function LyidePage() {
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Lyide",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: metadata.description,
        url: `${SITE_URL}/lyide`,
        publisher: { "@type": "Organization", name: "Yide Digital", url: SITE_URL },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_LYIDE.map((f) => ({ "@type": "Question", name: f.pergunta, acceptedAnswer: { "@type": "Answer", text: f.resposta } })),
      },
      {
        "@type": "VideoObject",
        name: "Apresentação do Lyide, o CRM com IA da Yide",
        description: "Em 1 minuto: como o Lyide faz a empresa vender mais pelo WhatsApp.",
        thumbnailUrl: `${SITE_URL}/videos/lyide-apresentacao.jpg`,
        contentUrl: `${SITE_URL}/videos/lyide-apresentacao.mp4`,
        uploadDate: "2026-11-15",
        duration: "PT1M18S",
      },
    ],
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld).replace(/</g, "\\u003c") }} />

      <header className="relative overflow-hidden rounded-[2rem] border border-neutral-800 bg-neutral-950 px-7 py-14 text-white sm:px-14 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-teal-500/20 blur-[120px]" />
          <div className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" />
        </div>
        <div className="relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-400">CRM com inteligência artificial</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight [font-family:var(--font-display)] sm:text-6xl">
              Lyide: do anúncio à venda fechada
            </h1>
            <p className="mt-5 text-lg text-white/65">
              O CRM da Yide que organiza o WhatsApp da sua empresa, responde o cliente em segundos com IA e mostra de onde veio cada venda.
            </p>
            <a href={WHATSAPP_SITE} target="_blank" rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-teal-500 px-7 py-3 text-base font-semibold text-neutral-950 shadow-[0_8px_30px_rgba(45,230,230,0.25)] transition-all hover:bg-cyan-400">
              Quero uma demonstração
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="mx-auto w-full max-w-xs shrink-0 overflow-hidden md:mx-0 rounded-[1.75rem] border border-white/10 bg-black shadow-[0_20px_60px_-20px_rgba(45,230,230,0.35)]">
            <video
              src="/videos/lyide-apresentacao.mp4"
              poster="/videos/lyide-apresentacao.jpg"
              controls
              playsInline
              preload="metadata"
              className="aspect-[9/16] w-full"
            >
              Seu navegador não toca vídeo.
            </video>
          </div>
        </div>
      </header>

      <section>
        <h2 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-display)]">O que o Lyide faz pela sua empresa</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RECURSOS.map((r, i) => (
            <li key={r.titulo} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <span className="text-sm font-semibold text-teal-600">{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold">{r.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{r.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-display)]">Quem já usa</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {CASES.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="block h-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-colors hover:border-teal-300">
                <p className="font-bold text-neutral-900">{c.nome}</p>
                <p className="mt-2 text-sm text-neutral-600">{c.texto}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-teal-700">Ver case →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-display)]">Lyide, chatbot comum ou WhatsApp solto?</h2>
        <p className="mt-3 max-w-2xl text-neutral-600">O que muda no dia a dia de quem vende pelo WhatsApp.</p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-neutral-50 text-neutral-700">
              <tr>
                <th className="p-4 font-semibold"> </th>
                <th className="p-4 font-semibold text-teal-700">Lyide</th>
                <th className="p-4 font-semibold">Chatbot de menu</th>
                <th className="p-4 font-semibold">WhatsApp de cada vendedor</th>
              </tr>
            </thead>
            <tbody>
              {COMPARATIVO.map((c) => (
                <tr key={c.item} className="border-t border-neutral-100">
                  <td className="p-4 text-neutral-800">{c.item}</td>
                  {[c.lyide, c.chatbot, c.solto].map((v, i) => (
                    <td key={i} className="p-4">
                      {v ? <Check className="h-5 w-5 text-teal-600" aria-label="sim" /> : <X className="h-5 w-5 text-neutral-300" aria-label="não" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-neutral-200 sm:p-12">
        <h2 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-display)]">Para quem é o Lyide</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {PARA_QUEM.map((p) => (
            <li key={p} className="rounded-full bg-teal-50 px-4 py-2 text-sm font-medium text-teal-800">{p}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-display)]">Como é a implantação</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPLANTACAO.map((e, i) => (
            <li key={e.titulo} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <span className="text-sm font-semibold text-teal-600">Etapa {i + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-neutral-900">{e.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{e.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-neutral-600">
          Implantação por vídeo para todo o Brasil e presencial em Cuiabá, Salvador e na Grande Vitória.{" "}
          <Link href="/servicos/crm-ia-dados" className="font-semibold text-teal-700 hover:underline">Ver o serviço de CRM com IA</Link> ·{" "}
          <Link href="/guias/automacao-whatsapp" className="font-semibold text-teal-700 hover:underline">Guia de automação de WhatsApp</Link>
        </p>
      </section>

      <section className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-display)]">Perguntas frequentes sobre o Lyide</h2>
        <div className="mt-6"><FaqAberto itens={FAQ_LYIDE} /></div>
      </section>

      <section className="relative overflow-hidden rounded-[2rem] bg-neutral-950 px-7 py-14 text-center text-white sm:px-14 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-teal-500/20 blur-[110px]" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-display)] sm:text-4xl">Quer ver o Lyide na sua empresa?</h2>
          <p className="mt-4 text-white/65">Em 30 minutos a gente mostra o Lyide funcionando com o seu WhatsApp, sem compromisso.</p>
          <a href={WHATSAPP_SITE} target="_blank" rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-500 px-8 py-3.5 text-base font-semibold text-neutral-950 transition-all hover:bg-cyan-400">
            Pedir demonstração no WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
