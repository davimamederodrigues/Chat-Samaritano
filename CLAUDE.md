# Projeto Samara (Instituto Samaritano de Ensino)

Agente de atendimento escolar construído com o Davi, etapa por etapa. Antes de qualquer coisa, leia `PROJETO-BIA.md`: lá estão as decisões, a situação atual e o que falta.

## Como trabalhar neste projeto
- Construir junto, por etapas. A cada decisão ou dificuldade, parar e perguntar ao Davi antes de seguir.
- Responder em português do Brasil, de forma simples. O Davi não é programador.
- Sem N8N: tudo é código próprio (Cloudflare Worker + API do Claude + Supabase).
- Nunca pedir nem colar chaves no chat. Secrets ficam no Cloudflare (Variables and Secrets) e no `.dev.vars` local, que não vai para o Git.
- O repositório no GitHub é privado e deve continuar privado.

## Onde mexer
- Comportamento da Samara: `bia/instrucoes-bia.md`
- Informações da escola: `conhecimento/*.md` (`[PENDENTE]` marca o que a escola ainda não enviou)
- Chat de teste no Claude: `bia/chat-bia.html`, publicado em https://claude.ai/artifact/LDF9EApTcpAf9Q8qNeTJYu. Depois de mudar instruções ou base, republicar esse artifact enviando `instrucoes-bia.md` e `conhecimento/*.md` como arquivos, nos mesmos caminhos.
- Site: `public/index.html` (tela) e `src/index.js` (cérebro). Configuração em `wrangler.jsonc`.
- Banco: `supabase/tabelas.sql`

## Ao terminar uma mudança
Registrar a decisão em `PROJETO-BIA.md`, fazer commit em português e `git push`.
