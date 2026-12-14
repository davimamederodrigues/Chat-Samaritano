// Cérebro da Samara (Cloudflare Worker).
// Rotas:
//   POST /api/entrar   confere a senha de teste
//   POST /api/chat     conversa com a Samara (resposta em streaming)
//   POST /api/avaliar  salva 👍/👎 e comentário de uma resposta
// Qualquer outro caminho serve a página do chat (pasta public).
import Anthropic from "@anthropic-ai/sdk";
import { PROMPT_FIXO } from "./prompt.js";
import { inserir } from "./supabase.js";

const MODELO_PADRAO = "claude-opus-5-5";
// Modelos que aceitam o "plano B" automático do servidor quando um pedido é recusado
const ACEITA_FALLBACK = new Set(["claude-opus-5-5", "claude-sonnet-5-5", "claude-fable-5-2", "claude-fable-5-1"]);
const MARCA_ERRO = "\u0000ERRO";
const MAX_TURNOS = 40;
const MAX_CARACTERES = 4000;
const REGISTRO_RE = /^\s*`?\[(INTERESSADO|ENCAMINHADO|SEGUNDA\s+CHAMADA):\s*([^\]]*)\]`?\s*$/gim;
const TIPO_REGISTRO = { "INTERESSADO": "interessado", "ENCAMINHADO": "encaminhamento", "SEGUNDA CHAMADA": "segunda_chamada" };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (request.method !== "POST") return json({ erro: "Método não permitido." }, 405);

    const corpo = await request.json().catch(() => null);
    if (!corpo || typeof corpo !== "object") return json({ erro: "Requisição inválida." }, 400);
    if (!env.SENHA_TESTE || corpo.senha !== env.SENHA_TESTE) return json({ erro: "Senha incorreta." }, 401);

    const testador = texto(corpo.testador, 80);
    if (!testador) return json({ erro: "Informe seu nome." }, 400);

    try {
      switch (url.pathname) {
        case "/api/entrar":
          return json({ ok: true });
        case "/api/chat":
          return await conversar(corpo, testador, env, ctx);
        case "/api/avaliar":
          return await avaliar(corpo, testador, env);
        default:
          return json({ erro: "Rota não encontrada." }, 404);
      }
    } catch (erro) {
      console.error(erro);
      return json({ erro: "Algo deu errado no servidor." }, 500);
    }
  },
};

async function conversar(corpo, testador, env, ctx) {
  const conversaId = UUID_RE.test(corpo.conversaId ?? "") ? corpo.conversaId : null;
  const turnos = validarTurnos(corpo.mensagens);
  if (!conversaId || !turnos) return json({ erro: "Conversa inválida." }, 400);

  const modelo = env.MODELO || MODELO_PADRAO;
  const inicio = new Date();
  const hoje = new Intl.DateTimeFormat("pt-BR", { dateStyle: "full", timeZone: "America/Sao_Paulo" }).format(inicio);
  const mensagemId = crypto.randomUUID();

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const pedido = {
    model: modelo,
    max_tokens: 8000,
    output_config: { effort: env.ESFORCO || "low" },
    system: [
      // Bloco fixo e grande: vai para o cache
      { type: "text", text: PROMPT_FIXO, cache_control: { type: "ephemeral" } },
      // Bloco que muda todo dia: fica depois do cache para não invalidá-lo
      { type: "text", text: `Data de hoje: ${hoje}.` },
    ],
    messages: turnos,
  };
  if (ACEITA_FALLBACK.has(modelo)) {
    pedido.betas = ["server-side-fallback-2026-07-01"];
    pedido.fallbacks = "default";
  }
  const stream = client.beta.messages.stream(pedido);

  const codificador = new TextEncoder();
  const { readable, writable } = new TransformStream();
  const saida = writable.getWriter();

  const tarefa = (async () => {
    let resposta = "";
    try {
      stream.on("text", (parte) => {
        resposta += parte;
        saida.write(codificador.encode(parte));
      });
      const final = await stream.finalMessage();

      if (final.stop_reason === "refusal" || !resposta.trim()) {
        await saida.write(codificador.encode(MARCA_ERRO));
        await saida.close();
        return;
      }

      // Grava antes de fechar, para a avaliação nunca chegar antes da mensagem existir
      await registrar(env, {
        conversaId, testador, mensagemId, inicio, resposta, modelo: final.model ?? modelo,
        pergunta: turnos[turnos.length - 1].content, uso: final.usage,
      }).catch((erro) => console.error("Falha ao gravar no Supabase:", erro));

      await saida.close();
    } catch (erro) {
      console.error("Falha na chamada ao Claude:", erro);
      try {
        await saida.write(codificador.encode(MARCA_ERRO));
        await saida.close();
      } catch {}
    }
  })();
  ctx.waitUntil(tarefa);

  return new Response(readable, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-mensagem-id": mensagemId,
    },
  });
}

async function registrar(env, d) {
  await inserir(env, "conversas", [{ id: d.conversaId, testador: d.testador }], { ignorar: true });
  await inserir(env, "mensagens", [
    { conversa_id: d.conversaId, papel: "usuario", conteudo: d.pergunta, criada_em: d.inicio.toISOString() },
    {
      id: d.mensagemId, conversa_id: d.conversaId, papel: "bia", conteudo: d.resposta, modelo: d.modelo,
      tokens_entrada: d.uso?.input_tokens ?? null,
      tokens_saida: d.uso?.output_tokens ?? null,
      tokens_cache: d.uso?.cache_read_input_tokens ?? null,
      criada_em: new Date().toISOString(),
    },
  ]);

  const registros = [...d.resposta.matchAll(REGISTRO_RE)].filter(([, tipo, conteudo]) => {
    // Interessado só vale com nome e telefone
    if (tipo.toUpperCase() !== "INTERESSADO") return true;
    const [nome, fone] = conteudo.split("|").map((c) => c.trim().toLowerCase());
    return nome && nome !== "a definir" && (fone || "").replace(/\D/g, "").length >= 8;
  }).map(([, tipo, conteudo]) => ({
    conversa_id: d.conversaId,
    mensagem_id: d.mensagemId,
    tipo: TIPO_REGISTRO[tipo.toUpperCase().replace(/\s+/g, " ")],
    conteudo: conteudo.trim(),
  }));
  if (registros.length) await inserir(env, "registros", registros);
}

async function avaliar(corpo, testador, env) {
  const mensagemId = UUID_RE.test(corpo.mensagemId ?? "") ? corpo.mensagemId : null;
  const nota = corpo.nota === 1 || corpo.nota === -1 ? corpo.nota : null;
  if (!mensagemId || !nota) return json({ erro: "Avaliação inválida." }, 400);

  await inserir(
    env,
    "avaliacoes",
    [{ mensagem_id: mensagemId, testador, nota, comentario: texto(corpo.comentario, 2000) || null }],
    { conflito: "mensagem_id,testador", mesclar: true },
  );
  return json({ ok: true });
}

function validarTurnos(mensagens) {
  if (!Array.isArray(mensagens) || mensagens.length === 0) return null;
  const turnos = mensagens.slice(-MAX_TURNOS).map((m) => ({
    role: m?.role === "assistant" ? "assistant" : "user",
    content: texto(m?.content, MAX_CARACTERES),
  }));
  while (turnos.length && turnos[0].role !== "user") turnos.shift();
  if (!turnos.length || turnos.some((t) => !t.content) || turnos[turnos.length - 1].role !== "user") return null;
  return turnos;
}

function texto(valor, max) {
  return typeof valor === "string" ? valor.trim().slice(0, max) : "";
}

function json(dados, status = 200) {
  return new Response(JSON.stringify(dados), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
