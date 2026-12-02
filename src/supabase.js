// Gravação no Supabase pela API REST, usando a chave secreta (só no servidor, nunca no navegador).

export function supabaseConfigurado(env) {
  return Boolean(env.SUPABASE_URL && env.SUPABASE_KEY);
}

export async function inserir(env, tabela, linhas, { conflito, mesclar = false, ignorar = false } = {}) {
  if (!supabaseConfigurado(env)) return;

  const prefer = ["return=minimal"];
  if (mesclar) prefer.push("resolution=merge-duplicates");
  if (ignorar) prefer.push("resolution=ignore-duplicates");

  const headers = {
    "content-type": "application/json",
    apikey: env.SUPABASE_KEY,
    prefer: prefer.join(","),
  };
  // Chaves antigas (JWT "service_role") também precisam ir no Authorization.
  if (!env.SUPABASE_KEY.startsWith("sb_")) headers.authorization = `Bearer ${env.SUPABASE_KEY}`;

  const url = new URL(`/rest/v1/${tabela}`, env.SUPABASE_URL);
  if (conflito) url.searchParams.set("on_conflict", conflito);

  const resposta = await fetch(url, { method: "POST", headers, body: JSON.stringify(linhas) });
  if (!resposta.ok) {
    throw new Error(`Supabase (${tabela}) respondeu ${resposta.status}: ${await resposta.text()}`);
  }
}
