# Samara — Instituto Samaritano de Ensino

Assistente de atendimento da escola. Ela conversa com pais interessados e pais de alunos, tira dúvidas, capta matrículas e encaminha para a secretaria o que não pode resolver sozinha.

## Como funciona

| Peça | Onde | O que faz |
|---|---|---|
| Página do chat | `public/index.html` | Tela de login (nome + senha de teste), conversa e avaliação 👍/👎 |
| Cérebro | `src/index.js` (Cloudflare Worker) | Recebe a mensagem, chama a API do Claude e grava tudo no Supabase |
| Personalidade | `bia/instrucoes-bia.md` | Tom de voz, regras e quando encaminhar |
| Base de conhecimento | `conhecimento/*.md` | Informações da escola |
| Banco de dados | `supabase/tabelas.sql` | Conversas, mensagens, avaliações e registros |

Para mudar o que a Samara sabe ou como ela fala, basta editar os arquivos `.md`.

## Continuar em outro computador

1. Instale o **Git** e o **Node.js** (versão 20 ou mais nova).
2. Baixe o projeto (o login do GitHub abre no navegador na primeira vez):
   ```
   git clone https://github.com/davimamederodrigues/Chat-Samaritano.git
   cd Chat-Samaritano
   npm install
   ```
3. Configure seu nome no Git, se for um computador novo:
   ```
   git config --global user.name "Davi"
   git config --global user.email "seu-email"
   ```
4. Só se for rodar o site localmente: copie `.dev.vars.exemplo` para `.dev.vars` e preencha as chaves.
5. Para publicar no Cloudflare pelo terminal: `npx wrangler login` (uma vez) e `npm run deploy`.

O chat de teste no Claude, o Supabase e os secrets do Cloudflare ficam online e não precisam ser copiados. O histórico de decisões está em `PROJETO-BIA.md`.

Antes de começar a trabalhar, rode `git pull`. No fim, rode `git add -A`, `git commit -m "o que mudou"` e `git push`, para os dois computadores ficarem iguais.

## Rodar no computador

1. Copie `.dev.vars.exemplo` para `.dev.vars` e preencha as chaves.
2. `npm install`
3. `npm run dev` e abra http://localhost:8787

## Publicar

`npm run deploy`. Antes da primeira vez, cadastre as chaves secretas no Cloudflare:

```
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_KEY
npx wrangler secret put SENHA_TESTE
```

## Revisar os testes

No Supabase, abra **Table Editor** e veja a visão `revisao_avaliacoes`: cada 👍/👎 aparece com a pergunta, a resposta da Samara e o comentário de quem testou.

## Configurações (`wrangler.jsonc`)

- `MODELO`: modelo do Claude. O padrão é `claude-opus-5-5`. Para respostas mais rápidas e baratas, `claude-sonnet-5-5` ou `claude-haiku-5-5`.
- `ESFORCO`: quanto a Samara pensa antes de responder (`low`, `medium`, `high`). O padrão é `low`, que funciona bem para conversa.
