# Projeto Samara — Agente de atendimento escolar

Escola com todos os segmentos: Educação Infantil (desde o 1º pré), Ensino Fundamental I e II e Ensino Médio (até o 3º ano).
Sem N8N: a Samara será código próprio usando a API do Claude.

## Onde está cada coisa

| O quê | Onde | Observação |
|---|---|---|
| Código e documentos | GitHub **privado**: https://github.com/davimamederodrigues/Chat-Samaritano | Fonte da verdade. Precisa ser privado, porque a base tem dados internos (ex.: senha padrão do portal) |
| Chat de teste no Claude (em uso agora) | https://claude.ai/artifact/LDF9EApTcpAf9Q8qNeTJYu | Fica na conta Claude do Davi. Abre de qualquer computador |
| Site de teste (Cloudflare Worker) | Painel do Cloudflare > Workers & Pages | Criado pelo Davi no painel. Precisa dos secrets abaixo |
| Banco de dados | Supabase (projeto do Davi) | Tabelas criadas com `supabase/tabelas.sql` |
| Chaves (secrets) | Cloudflare > Settings > Variables and Secrets; `.dev.vars` só para rodar localmente | **Nunca** vão para o GitHub |

## Situação atual (09/12/2026)

- **Nome:** a assistente agora se chama **Samara** (antes, Bia). Os nomes de arquivos e pastas (`bia/`, `instrucoes-bia.md`, `PROJETO-BIA.md`) e o repositório continuam iguais, para não quebrar links.
- **Segunda chamada de prova:** a Samara já atende o pedido (ver Etapa 5). A planilha real da coordenação ainda não existe. ⏰ **Lembrete para o Davi:** criar a planilha online (ex.: Google Planilhas) para ligarmos a Samara a ela. Por enquanto há a planilha de demonstração no chat de teste e o modelo `planilhas/segunda-chamada-exemplo.csv`.
- **Em uso:** o chat de teste no Claude (opção sem custo de API). Tem seletor de modelo (Haiku padrão, Sonnet, Opus), 👍/👎 com comentário, salvamento automático das conversas avaliadas (coleção `testes` do artifact) e o botão "Copiar relatório".
  - Para os testadores salvarem, eles precisam ser convidados por e-mail como **Editor** no Share. Senão, usam o "Copiar relatório".
- **Pausado:** o site no Cloudflare (opção B). O código está pronto e o site foi criado no painel. Para funcionar, faltam os secrets `SENHA_TESTE` e `ANTHROPIC_API_KEY` (pago por uso). `SUPABASE_URL` e `SUPABASE_KEY` são opcionais: sem eles, nada é gravado.
- **Decisão pendente:** usar a API paga (sugestão: Haiku + limite de US$ 5 no console) quando o cliente for testar pelo site.

## Roteiro
1. [x] Fundação: canal, público e funções
2. [x] Personalidade: tom de voz, regras e limites
3. [x] Base de conhecimento: documentos da escola (versão 1, com lacunas)
3.5 [x] Chat de teste no Claude: https://claude.ai/artifact/LDF9EApTcpAf9Q8qNeTJYu
     - Instruções da Samara: `bia/instrucoes-bia.md` (as mesmas usadas pelo site)
     - Página: `bia/chat-bia.html`. Ela lê as instruções e a pasta `conhecimento/` publicadas junto com ela. Depois de editar algum desses arquivos, é preciso republicar a página com os arquivos.
4. [~] Cérebro + site de teste para o cliente (Cloudflare Worker + Supabase + GitHub)
     - Código pronto: `src/`, `public/`, `supabase/tabelas.sql`. Ver README.md.
     - Acesso: senha única de teste (`SENHA_TESTE`) + nome do testador. Cada resposta tem 👍/👎 + comentário.
     - Modelo: `claude-opus-5-5`, esforço `low` (mudar em `wrangler.jsonc`, ex.: `claude-haiku-5-5` para teste barato).
5. [~] Ferramentas: registrar interessado, passar para humano, segunda chamada
6. [ ] Testes: conversas simuladas
7. [ ] Canal: colocar no ar (WhatsApp ou site)

## Ajustes de tom já feitos a partir dos testes
- Cumprimenta só uma vez. Depois, conversa contínua: usa o nome no meio da frase e não repete perguntas.
- Turma de 2027: se a criança já estuda, é a série seguinte. Data de corte (31/03) só para quem ainda não estuda ou está na Educação Infantil.
- Valores: tom transparente. Nunca "o que posso adiantar". Ausência de taxa de matrícula e 12 parcelas como boa notícia.
- Visita: convite caloroso, sem perguntar o dia. Pede nome e telefone de forma leve.
- Linguagem clara: nada de expressões vagas como "já é da família". Pergunta direto "Seu filho já estuda no Samaritano?", e só quando isso muda a resposta. Pedido simples (telefone, horário) = responde e oferece ajuda.
- Segunda chamada: diz o valor uma vez só, já com o total ("Como é só a prova de História, o valor fica R$ 35,00"), junto com o Pix e o pedido de comprovante.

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
- **Mensalidades:** a Samara não informa valores. Convida a família para uma visita, onde a escola apresenta a proposta.
- **Passa direto para um humano em casos de:**
  - Reclamações e conflitos
  - Saúde e segurança (acidentes, alergias, bullying, risco)
  - Dívida de quem já é aluno (atraso, parcelamento, renegociação)
- **Desconto e bolsa para famílias novas (09/12/2026, a partir do documento "PERGUNTAS"):** a Samara responde sozinha. Desconto: não há convênios, só com a Igreja Presbiteriana; convida para a visita, onde a escola conversa sobre os valores (sem percentual, sem a palavra "negociação"). Bolsa Social: explica o edital (ainda não aberto, divulgado no site, análise da assistente social pela renda per capita) e convida para a visita.
- **Reunião com a coordenação (atualizado em 14/12/2026):** só para quem já é aluno; família nova é convidada para a visita. Do 3º ao 8º ano, a família agenda direto com a Daiane. Nas demais séries, a Samara pergunta dia e horário e encaminha para a secretaria. ⏰ **Lembrete para o Davi:** no futuro, integrar com a agenda da coordenação para ela marcar direto.
- Também entraram na base: funcionamento das 7h às 17h sem fechar no almoço; primeira parcela em 10 de janeiro; WhatsApp da coordenadora Daiane (16) 99205-0488; site institutosamaritano.com.br.
- **Notas e desempenho:** a Samara não tem acesso a esses dados. Ela explica isso com gentileza e indica a secretaria ou o portal do aluno. *(proposta, falta confirmar)*

### Etapa 5 — Segunda chamada de prova (09/12/2026)
- Fluxo da escola: nome do aluno e série → matérias perdidas → se tem atestado.
  - **Sem atestado:** R$ 35,00 por prova, pago por Pix (chave CNPJ 47984828000276, Associação Assistencial Presbiteriana Bom Samaritano). A família manda o comprovante pelo chat.
  - **Com atestado:** sem cobrança. A família manda o atestado pelo chat.
- A Samara não confere o Pix: quem confere é a coordenação. Ela registra `[SEGUNDA CHAMADA: aluno | série | matérias | situação | valor]`.
- Essa é a única exceção à regra de não falar valores.
- **Planilha:** no chat de teste há a "Planilha da coordenação" (demonstração, com "Conferido" e "Copiar planilha"). Modelo de colunas em `planilhas/segunda-chamada-exemplo.csv`. Falta a planilha online real.
- **Falta da escola:** data/horário das provas de segunda chamada e prazo para pedir.
- Supabase: para o site gravar esse tipo de registro, rodar `supabase/02-segunda-chamada.sql` uma vez.

### Etapa 3 — Base de conhecimento (pasta `conhecimento/`)
- Escola: **Instituto Samaritano de Ensino**, em Franca-SP. A Educação Infantil usa G1 a G5, com data de corte em 31/03.
- **Preços:** a Samara continua sem informar valores (a tabela 2027 fica fora da base).
- **Senha padrão do portal:** a Samara pode informar (Samaritano@2026). Redefinição de senha esquecida vai para um humano.
- **Material incluso ou à parte:** aguardando confirmação da escola. Até lá, a Samara não afirma nada.
- **Visitas:** sem agendamento. A Samara só coleta os dados para avisar a secretaria.

**Recebido em 09/12/2026:** telefones da secretaria (16) 99648-6082 e do financeiro (16) 99196-4713; turmas, quantidade de salas e turno de cada série (Infantil só à tarde; Fundamental I manhã e tarde; Fundamental II e Médio só de manhã).

**Faltam da escola:**
- Apresentação completa do Ensino Médio (horário exato, coordenação, proposta). Já se sabe que é só de manhã.
- Data de volta às aulas em agosto (o calendário diz 03/08, mas a contagem de dias letivos inclui 02/08)
- Datas de reunião de pais das Etapas 1 e 2
- Grade por turma: dia da Educação Física, horários do GAPE e dos plantões de dúvidas
- Horário de saída do 4º/5º ano da tarde na segunda-feira
- Material didático: incluso ou à parte
- Segunda chamada: data/horário das provas e prazo para pedir

**Recebido em 14/12/2026:** calendário escolar 2027, férias de julho (30/06 a 29/07), reunião pedagógica em 30/07 e reuniões de pais da Etapa 3. Está em `conhecimento/11-calendario-2027.md`. A tabela de feriados do documento original tem erros (Carnaval como 16 a 18/02 e 15/11 como sexta-feira); valeram a grade e o texto (08 a 10/02; 15/11 é segunda).

**Etapa 3 (14/12/2026):** divisão de coordenação do 9º ano à 3ª série do Ensino Médio.

**Coordenações (14/12/2026):** Etapa 1 (G1 ao 2º ano): Kelly. Etapa 2 (3º ao 8º ano): Daiane, com contato direto. Etapa 3 (9º ano ao Ensino Médio): Márcio e Kaka. Kelly, Márcio e Kaka são atendidos por meio da secretaria.

**Ajustes após testes em lote (14/12/2026):** respostas sem asteriscos; interessado só é registrado com nome e telefone; procedimentos que não estão na base não são sugeridos, só encaminhados.

**Recesso de fim de ano (15/12/2026):** a Samara não fala de recesso nem de planejamento da equipe em janeiro; a secretaria atende normalmente nesse período. Retirado de `conhecimento/11-calendario-2027.md`.

**Integração com o WorkChat (15/12/2026):** a escola usa o WorkChat (Worknow) no WhatsApp. Duas opções estudadas:
- **Caminho A (preferido):** agente de IA do próprio WorkChat (Configurações > IA > Agentes). Instruções vão na aba Prompt e a base na aba Documentos. Hoje a conta da escola está **sem licença** para esse recurso; falta pedir a liberação ao suporte do Worknow (e o custo). A chave da API do Claude deve ser criada na conta da escola e colada direto no WorkChat, nunca no chat.
- **Caminho B (reserva):** a Samara por fora, via API de parceiros (Swagger em institutosamaritano-api.worknow.chat/api-docs). Tem webhooks, envio de mensagem, "mensagem com redirecionamento" para departamento, campos personalizados e tags de contato, fechamento de ticket. Permitiria planilha e agenda dos coordenadores. Ainda não testado: formato do webhook e como a transferência aparece para a secretaria.
- Teste de leitura feito: o token de teste funcionou (código 200). **Esse token apareceu no chat e deve ser trocado por um novo.** Nenhum token é guardado neste arquivo.
- Departamentos no WorkChat: Secretaria, (16) 99648-6082, e Financeiro, (16) 99196-4713, ambos de segunda a sexta, 7h às 18h. Não há departamento de coordenação. As datas de voz e alerta de espera estão desligadas.
- **Pendências:** horário da escola (base diz 7h às 17h; WorkChat diz 7h às 18h); licença de IA; acesso à API; ligar alerta de espera; se a escola usa TOTVS Educacional (notas e faltas).
- **Venda do serviço:** a escola paga a API e o WorkChat direto; o serviço do Davi é cobrado à parte (implantação + mensalidade). Preço só depois das informações que faltam e da licença.

**Material para o WorkChat (15/12/2026):** pasta `workchat/` com o texto da aba Prompt (`prompt-workchat.md`), as mensagens do agente (`mensagens-do-agente.md`) e o roteiro de uso e testes (`LEIA-ME.md`). Versão da Samara para WhatsApp: sem as linhas técnicas, com resumo e transferência para Secretaria ou Financeiro. Só será usado depois da licença de IA. A base continua em `conhecimento/`. O restante depende das respostas da escola e do suporte do Worknow.

**WorkChat por dentro (15/12/2026, só leitura):** Central de Controle de IA aceita chave da Anthropic e também "Servidor próprio" (endereço compatível com a OpenAI), mas os agentes seguem sem licença. A busca nos documentos usa embeddings de OpenAI ou Gemini, então a sugestão é colocar a base inteira no Prompt (pergunta de tamanho máximo enviada ao suporte). Limite de contexto está em 10 mensagens (subir para 20 ou 30). Áudio e envio de arquivos estão desligados. A escola usa o TOTVS no WhatsApp (2ª via de boleto e passe de ônibus) e tem um menu antes do atendimento (Financeiro; Secretaria com Encaminhar e 2ª via de boleto). Número do Financeiro está em ZAPI (não oficial) e um número aparece desconectado. Decisão pendente: Samara substitui o menu ou entra como opção do menu (sugestão: opção no piloto). Detalhes em `workchat/LEIA-ME.md`. Mensagem atualizada para o suporte do Worknow preparada pelo Davi.

**Novas informações da escola (15/12/2026):** a escola enviou exemplos de respostas dos atendentes. Entraram na base: desconto de 3% para irmãos (a Samara pode falar; o Davi autorizou só esse desconto), uniforme novo (a partir de jan/2027, obrigatório, parte de baixo azul-marinho, 2027 de adaptação), chegada às 6h30 (inspetores às 6h45), cancelamento do ensino regular (responsável financeiro assina na secretaria), vacina atrasada na matrícula, edital de matrícula só para renovação, e-mail do RH, outras unidades. Passam para atendente: recado de atraso, valor do ano passado, rematrícula e contrato, contato de funcionários e áudios. Decisão do Davi: manter o envio da senha padrão do portal. O desconto por pontualidade não foi incluído (o Davi autorizou só o de irmãos). Pendente da escola: telefones das outras unidades, listas de materiais 2027, lista de alunos que renovaram (cuidar da LGPD), cancelamento de atividades extras (ballet).

**Desconto de irmãos (15/12/2026):** o Davi pediu que a Samara diga que a família "pode falar direto com a secretaria" (e não "o melhor é falar com a secretaria").

**Quando não souber (15/12/2026):** o Davi pediu que a Samara nunca diga que não tem a informação; ela diz só que vai passar para a equipe responsável.

**Desconto de irmãos (ajuste, 15/12/2026):** a Samara só fala dos 3% quando perguntam especificamente de irmãos; em perguntas gerais sobre desconto, não menciona.
