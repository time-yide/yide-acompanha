import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { env } from "@/lib/env";
import { INDEXNOW_ARQUIVO } from "@/lib/blog/indexnow";
import { destinoCanonico, apexAtivo } from "@/lib/site/dominio";

const PUBLIC_PATHS = ["/login", "/recuperar-senha", "/definir-senha", "/auth/callback", "/monitoring", "/aprovacao-design", "/aprovacao-post", "/cliente/login", "/apresenta-yide-pdf"];

// Paths do portal cliente - middleware deixa passar pra page-level
// `requireClientPortalAuth()` validar (que checa também `client_portal_users.ativo`).
// Aqui só garantimos que tenha sessão Supabase válida.
// IMPORTANTE: tem que ser match exato OU prefixo `/cliente/` (com barra) pra
// não pegar `/clientes` (sistema interno) - `startsWith("/cliente")` pegaria
// `/clientes` também e causaria redirect indevido.
function isClientPortalPath(pathname: string): boolean {
  return pathname === "/cliente" || pathname.startsWith("/cliente/");
}

const LEGACY_HOST = "yide-acompanha.vercel.app";
const CANONICAL_HOST = "sistemaacompanha.yidedigital.com.br";

// Site institucional público (marketing). NÃO exige login e é indexável.
const MARKETING_APEX = "yidedigital.com.br";
const MARKETING_WWW = "www.yidedigital.com.br";
const BLOG_HOST = "blog.yidedigital.com.br";
const PUBLIC_MARKETING_PREFIXES = ["/site", "/servicos", "/cases", "/lyide", "/videos/", "/blog", "/sobre", "/diagnostico", "/politica-de-privacidade", "/perguntas-frequentes", "/guias", "/llms-full.txt", "/sitemap", "/robots", "/llms.txt", INDEXNOW_ARQUIVO];

function isMarketingPath(pathname: string): boolean {
  return PUBLIC_MARKETING_PREFIXES.some((p) => pathname === p || pathname.startsWith(p));
}

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";

  if (host === LEGACY_HOST) {
    const url = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      `https://${CANONICAL_HOST}`,
    );
    return NextResponse.redirect(url, { status: 308 });
  }

  const { pathname } = request.nextUrl;

  // Conteúdo público (blog., /site, /blog do host do sistema) vai para o domínio principal.
  const destino = destinoCanonico(host, pathname, request.nextUrl.search, apexAtivo());
  if (destino) return NextResponse.redirect(destino, { status: 308 });

  if (host === BLOG_HOST && pathname === "/") {
    return NextResponse.redirect(new URL("/blog", `https://${BLOG_HOST}`), { status: 308 });
  }

  // Domínio institucional (yidedigital.com.br): serve o site público.
  if (host === MARKETING_WWW) {
    // www -> apex (canônico sem www)
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${MARKETING_APEX}`);
    return NextResponse.redirect(url, { status: 308 });
  }
  if (host === MARKETING_APEX && pathname === "/") {
    // Home do domínio = /site (reescrita interna, sem mudar a URL exibida).
    const url = request.nextUrl.clone();
    url.pathname = "/site";
    return NextResponse.rewrite(url);
  }

  // Páginas públicas de marketing liberam sem auth em qualquer host
  // (senão o Google/visitante deslogado cai no /login e nada é indexado).
  if (isMarketingPath(pathname)) {
    return NextResponse.next();
  }

  const isPublic = PUBLIC_PATHS.some(p => pathname.startsWith(p));

  // Expõe o pathname pra server components do (authed) layout poderem
  // condicionar UI (ex: esconder gate de pendência quando já está em /audiovisual).
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);

  let response = NextResponse.next({ request: { headers: requestHeaders } });

  const supabase = createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request: { headers: requestHeaders } });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const { data: { user } } = await supabase.auth.getUser();
  const inClientPortal = isClientPortalPath(pathname);

  // `kind` foi setado no auth.user_metadata em createUser (action de criar
  // acesso ao portal). Permite o middleware diferenciar portal cliente x
  // colaborador interno SEM um round-trip pro DB toda request.
  const userKind = user?.user_metadata?.kind as string | undefined;
  const isClientPortalUser = userKind === "client_portal";

  if (!user && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = inClientPortal ? "/cliente/login" : "/login";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  // Cliente portal logado tentando rota interna → manda pro painel cliente.
  // Evita loop infinito de /login ↔ / quando cliente portal user (sem
  // profile) cai no requireAuth interno.
  if (user && isClientPortalUser && !inClientPortal) {
    return NextResponse.redirect(new URL("/cliente", request.url));
  }

  // Colaborador interno tentando portal cliente → manda pro dashboard interno.
  if (user && !isClientPortalUser && inClientPortal && pathname !== "/cliente/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (user && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (user && pathname === "/cliente/login") {
    return NextResponse.redirect(new URL("/cliente", request.url));
  }

  return response;
}

export const config = {
  // Exclui assets estáticos da PWA pra middleware não interceptar e
  // corromper o Content-Type (manifest e service worker precisam ser
  // servidos limpos, sem cookies de auth/redirect).
  //
  // Também exclui `api/cron/*`, `api/webhooks/*` e `api/ligacoes/twilio/voice`
  // - esses endpoints são chamados sem cookies de usuário (Vercel Cron,
  // integrações externas, a própria Twilio buscando o TwiML da chamada), então
  // não faz sentido rodar `auth.getUser()` (~1 round-trip HTTP) neles. Eles
  // validam autenticação pelo próprio header (CRON_SECRET, X-Twilio-Signature,
  // etc). Sem essa exclusão, o POST da Twilio na rota de voz leva 307 pro
  // /login e a chamada toca "an application error has occurred".
  //
  // A imagem de compartilhamento (opengraph-image) também é rota next/og e
  // precisa ser pública: WhatsApp e LinkedIn buscam sem cookie.
  //
  // E os ícones do app (apple-icon, icon0/1/2) são rotas dinâmicas geradas
  // por next/og — NÃO terminam em .png, então precisam ser excluídos
  // explicitamente, senão o auth redireciona pro /login e o ícone não
  // carrega (manifest é público mas apontaria pra ícone gated).
  matcher: [
    "/((?!_next/static|_next/image|favicon|public|manifest\\.webmanifest|sw\\.js|api/cron|api/webhooks|api/ligacoes/twilio/voice|api/voz-ia/twiml|api/voz-ia/status|api/voz-ia/media-stream|api/power-dialer|apple-icon|icon0|icon1|icon2|opengraph-image|.*\\.svg|.*\\.png).*)",
  ],
};
