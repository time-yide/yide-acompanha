// SERVER ONLY
import { createClient } from "@/lib/supabase/server";

export interface ClienteEquipe {
  assessor_id: string | null;
  coordenador_id: string | null;
  designer_id: string | null;
}

/** Puxa os 3 papéis-chave do cliente pra preencher equipe na criação de tarefa. */
export async function getClienteEquipe(clientId: string): Promise<ClienteEquipe | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("clients")
    .select("assessor_id, coordenador_id, designer_id")
    .eq("id", clientId)
    .single();
  return (data as ClienteEquipe | null) ?? null;
}

/**
 * Retorna IDs de todos os coordenadores audiovisuais ativos. Usado pra
 * auto-incluir o coordenador como participante quando assessor cria/delega
 * uma demanda de vídeo - pra ele acompanhar a entrega independente de quem
 * vai executar.
 */
export async function getCoordenadoresAudiovisualIds(
  opts: { incluirSocio?: boolean } = {},
): Promise<string[]> {
  // Sócio NÃO entra como participante automático de tarefa: a Yasmin virava
  // participante de toda tarefa de vídeo/edição (centenas por mês). Só quem
  // precisa avisar aprovador (bloqueio de agenda) pede incluirSocio.
  const roles = opts.incluirSocio
    ? (["audiovisual_chefe", "socio"] as const)
    : (["audiovisual_chefe"] as const);
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("id")
    .in("role", roles)
    .eq("ativo", true);
  return (data ?? []).map((p) => p.id as string);
}
