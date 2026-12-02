# Projeto Bia — Agente de atendimento escolar

Escola com todos os segmentos: Educação Infantil (desde o 1º pré), Ensino Fundamental I e II e Ensino Médio (até o 3º ano).
Sem N8N: a Bia será código próprio usando a API do Claude.

## Onde está cada coisa

| O quê | Onde | Observação |
|---|---|---|
| Código e documentos | GitHub **privado**: https://github.com/davimamederodrigues/Chat-Samaritano | Fonte da verdade. Precisa ser privado, porque a base tem dados internos (ex.: senha padrão do portal) |
| Chat de teste no Claude (em uso agora) | https://claude.ai/artifact/LDF9EApTcpAf9Q8qNeTJYu | Fica na conta Claude do Davi. Abre de qualquer computador |
| Site de teste (Cloudflare Worker) | Painel do Cloudflare > Workers & Pages | Criado pelo Davi no painel. Precisa dos secrets abaixo |
| Banco de dados | Supabase (projeto do Davi) | Tabelas criadas com `supabase/tabelas.sql` |
| Chaves (secrets) | Cloudflare > Settings > Variables and Secrets; `.dev.vars` só para rodar localmente | **Nunca** vão para o GitHub |

## Situação atual (01/12/2026)

- **Em uso:** o chat de teste no Claude (opção sem custo de API). Tem seletor de modelo (Haiku padrão, Sonnet, Opus), 👍/👎 com comentário, salvamento automático das conversas avaliadas (coleção `testes` do artifact) e o botão "Copiar relatório".
  - Para os testadores salvarem, eles precisam ser convidados por e-mail como **Editor** no Share. Senão, usam o "Copiar relatório".
- **Pausado:** o site no Cloudflare (opção B). O código está pronto e o site foi criado no painel. Para funcionar, faltam os secrets `SENHA_TESTE` e `ANTHROPIC_API_KEY` (pago por uso). `SUPABASE_URL` e `SUPABASE_KEY` são opcionais: sem eles, nada é gravado.
- **Decisão pendente:** usar a API paga (sugestão: Haiku + limite de US$ 5 no console) quando o cliente for testar pelo site.

## Roteiro
1. [x] Fundação: canal, público e funções
2. [x] Personalidade: tom de voz, regras e limites
3. [x] Base de conhecimento: documentos da escola (versão 1, com lacunas)
3.5 [x] Chat de teste no Claude: https://claude.ai/artifact/LDF9EApTcpAf9Q8qNeTJYu
     - Instruções da Bia: `bia/instrucoes-bia.md` (as mesmas usadas pelo site)
     - Página: `bia/chat-bia.html`. Ela lê as instruções e a pasta `conhecimento/` publicadas junto com ela. Depois de editar algum desses arquivos, é preciso republicar a página com os arquivos.
4. [~] Cérebro + site de teste para o cliente (Cloudflare Worker + Supabase + GitHub)
     - Código pronto: `src/`, `public/`, `supabase/tabelas.sql`. Ver README.md.
     - Acesso: senha única de teste (`SENHA_TESTE`) + nome do testador. Cada resposta tem 👍/👎 + comentário.
     - Modelo: `claude-opus-5-5`, esforço `low` (mudar em `wrangler.jsonc`, ex.: `claude-haiku-5-5` para teste barato).
5. [ ] Ferramentas: registrar interessado, agendar visita, passar para humano
6. [ ] Testes: conversas simuladas
7. [ ] Canal: colocar no ar (WhatsApp ou site)

## Ajustes de tom já feitos a partir dos testes
- Cumprimenta só uma vez. Depois, conversa contínua: usa o nome no meio da frase e não repete perguntas.
- Turma de 2027: se a criança já estuda, é a série seguinte. Data de corte (31/03) só para quem ainda não estuda ou está na Educação Infantil.
- Valores: tom transparente. Nunca "o que posso adiantar". Ausência de taxa de matrícula e 12 parcelas como boa notícia.
- Visita: convite caloroso, sem perguntar o dia. Pede nome e telefone de forma leve.

## Decisões tomadas

### Etapa 1 — Fundação
- **Canal:** por enquanto, só testes no computador. O canal definitivo fica para depois.
- **Público:** pais interessados (captação) e pais já matriculados.
- **Funções da primeira versão:**
  - Tirar dúvidas (segmentos, horários, estrutura, calendário)
  - Captar matrículas (coletar dados e agendar visita)
  - Financeiro (mensalidades, boletos, descontos)
  - Passar para humano (secretaria)
- **Conteúdo:** a escola já tem documentos, que serão enviados e organizados na etapa 3.

### Etapa 2 — Personalidade
- **Tom:** acolhedora e próxima. Usa "você" e, de vez em quando, um emoji.
- **Mensalidades:** a Bia não informa valores. Convida a família para uma visita, onde a escola apresenta a proposta.
- **Passa direto para um humano em casos de:**
  - Reclamações e conflitos
  - Saúde e segurança (acidentes, alergias, bullying, risco)
  - Negociação de dívida (desconto, parcelamento, atraso)
- **Notas e desempenho:** a Bia não tem acesso a esses dados. Ela explica isso com gentileza e indica a secretaria ou o portal do aluno. *(proposta, falta confirmar)*

### Etapa 3 — Base de conhecimento (pasta `conhecimento/`)
- Escola: **Instituto Samaritano de Ensino**, em Franca-SP. A Educação Infantil usa G1 a G5, com data de corte em 31/03.
- **Preços:** a Bia continua sem informar valores (a tabela 2027 fica fora da base).
- **Senha padrão do portal:** a Bia pode informar (Samaritano@2026). Redefinição de senha esquecida vai para um humano.
- **Material incluso ou à parte:** aguardando confirmação da escola. Até lá, a Bia não afirma nada.
- **Visitas:** sem agendamento. A Bia só coleta os dados para avisar a secretaria.

**Faltam da escola:**
- Telefone/WhatsApp da secretaria e do financeiro
- Apresentação completa do Ensino Médio (horários, coordenação, proposta)
- Coordenação da Educação Infantil, e se há turma de manhã
- Calendário escolar 2027 (férias, recessos, eventos)
- Grade por turma: dia da Educação Física, horários do GAPE e dos plantões de dúvidas
- Horário de saída do 4º/5º ano da tarde na segunda-feira
