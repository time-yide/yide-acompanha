// SERVER ONLY
import "server-only";

/**
 * Manda um MODELO aprovado pelo número da API da agência no Lyide
 * (POST /api/external/whatsapp/enviar-modelo). Mesmo env do espelho de
 * conversas: LYIDE_API_URL + LYIDE_API_SECRET.
 */
export async function enviarModeloLyide(params: {
  to: string;
  templateName: string;
  variables: string[];
  language?: string;
  /** Texto completo: o Lyide manda ele no lugar do modelo se a janela de 24h estiver aberta. */
  texto?: string;
}): Promise<{ ok: true; via: "texto" | "modelo" } | { ok: false; erro: string }> {
  const url = process.env.LYIDE_API_URL?.trim().replace(/\/+$/, "");
  const secret = process.env.LYIDE_API_SECRET?.trim();
  if (!url || !secret) return { ok: false, erro: "Lyide não configurado" };
  try {
    const r = await fetch(`${url}/api/external/whatsapp/enviar-modelo`, {
      method: "POST",
      headers: { authorization: `Bearer ${secret}`, "content-type": "application/json" },
      body: JSON.stringify({ language: "pt_BR", ...params }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    if (!r.ok) {
      const body = await r.text().catch(() => "");
      console.error(`[lyide/enviar-modelo] ${r.status}`, body.slice(0, 300));
      return { ok: false, erro: `HTTP ${r.status}` };
    }
    const j = (await r.json().catch(() => ({}))) as { via?: string };
    return { ok: true, via: j.via === "texto" ? "texto" : "modelo" };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("[lyide/enviar-modelo] falhou:", msg);
    return { ok: false, erro: msg };
  }
}
