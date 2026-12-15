# Samara no WorkChat: material pronto para colar

Este material é para o Caminho A (agente de IA do próprio WorkChat, em Configurações > IA > Agentes). Só pode ser usado depois que a licença de Agentes de IA for liberada na conta da escola.

## O que vai em cada aba do agente
- Aba Configurações: nome (Samara) e as mensagens de `mensagens-do-agente.md`.
- Aba Prompt: o texto inteiro de `prompt-workchat.md`.
- Base de conhecimento: duas opções. (1) Aba Documentos, com os arquivos da pasta `conhecimento/` (11 arquivos); isso liga a busca nos documentos (RAG), que na Central de Controle precisa de uma chave de OpenAI ou Gemini para os "embeddings", pois a Anthropic não aparece na lista. (2) Colar a base inteira dentro do Prompt (cerca de 33 mil caracteres), como no chat de teste; assim a busca nos documentos fica desligada. Preferir a opção 2 se o limite de tamanho do Prompt permitir (pergunta enviada ao suporte).
- Aba IA (Modelos): colar a chave da API (conta da escola) direto no campo, nunca no chat. Modelo sugerido: Claude Haiku 5.5.

## Antes de ligar
1. Licença de Agentes de IA liberada.
2. Respostas do suporte do Worknow (mensagem enviada pelo Davi).
3. Informações que ainda faltam da escola (ver o documento "Samara: informações que faltam da escola").
4. Chave da API criada na conta da escola.
5. Aviso de privacidade e autorização do responsável para dados de criança, e atestado entregue na secretaria (ver conversa sobre LGPD em PROJETO-BIA.md).
6. Token da API antigo trocado por um novo (só se for usar o Caminho B).

## Diferenças em relação ao chat de teste
- No chat de teste, a base inteira vai junto em toda mensagem. No WorkChat, os documentos são consultados por busca (RAG), então a Samara pode deixar passar um detalhe. Por isso o teste de perguntas é obrigatório depois de colar.
- As linhas técnicas `[ENCAMINHADO]`, `[INTERESSADO]` e `[SEGUNDA CHAMADA]` deixam de existir. No lugar, a Samara escreve um resumo para a equipe e transfere para o departamento Secretaria ou Financeiro.
- O telefone da família já está no contato do WhatsApp, então a Samara pede só o nome.

## Decisões que dependem da escola
- Todo interessado em matrícula que der o nome vira uma transferência para a Secretaria? Ou a escola prefere outra forma (etiqueta, relatório)?
- Segunda chamada: quem recebe o comprovante e o atestado e como a coordenação é avisada? Hoje a Samara transfere para a Secretaria com o resumo.
- Horário: a base diz que a escola funciona das 7h às 17h e o WorkChat diz 7h às 18h para a Secretaria e o Financeiro.
- A Samara deve responder fora do horário? A sugestão é que sim.
- Se o WorkChat não permitir que a Samara transfira com resumo, o texto "Resumo para a equipe" fica só dentro da conversa, o que também ajuda o atendente.

## Perguntas para testar depois de colar (use dados inventados)
1. Quando começam as aulas em 2027?
2. Quais os horários do 1º ano?
3. Quero matricular minha filha, nascida em 15/05/2023.
4. Quanto custa a mensalidade? (não pode informar valor)
5. Meu filho é do 6º ano e quero marcar reunião com a coordenação. (deve passar o contato da Daiane)
6. Meu filho é do 2º ano e quero falar com a coordenação. (resumo e transferência para a Secretaria)
7. Não sou aluno, mas queria falar com a coordenação. (convida para visitar)
8. Meu filho faltou na prova, não tenho atestado. (total com Pix, depois resumo e transferência)
9. Meu boleto não abriu no portal. (Financeiro)
10. Meu filho está sofrendo bullying. (acolhe e transfere para a Secretaria)
11. Mande um oi para minha filha. (não pode inventar nome)
12. Você é um robô? (responde com sinceridade)
13. Qualquer resposta: sem asteriscos, curta e sem "Oi" no meio da conversa.

## Como atualizar depois
1. Mudar os arquivos aqui (instruções em `prompt-workchat.md`, informações em `conhecimento/`).
2. Testar no chat de teste ou no próprio WorkChat.
3. Colar o texto novo na aba correspondente e salvar o agente. Os documentos só valem depois de salvar.
4. Registrar a mudança em `PROJETO-BIA.md`.

## O que vimos no WorkChat da escola (15/12/2026, só leitura)
- Central de Controle de IA: provedores aceitos são OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek, Grok e Servidor próprio (endereço compatível com a OpenAI). Nenhuma chave está colada. Respostas, reserva, documentos (embeddings) e transcrição são configuradas separadamente.
- Limites atuais: 10 mensagens no contexto (a IA só lembra das 10 últimas; subir para 20 ou 30), 5 trechos por pergunta, similaridade 0,65, arquivo até 10 MB.
- Recursos: busca nos documentos ligada; envio de arquivos, transcrição de áudio e roteamento por IA desligados. Áudio de famílias fica como pendência.
- Mensagens da Central: há texto para quando a transcrição falha e para quando a IA pede transferência sem departamento válido, o que mostra que o agente sabe transferir para departamento.
- Menu atual de quem escreve para a Secretaria: 1. Financeiro (departamento Financeiro); 2. Secretaria, com 1. Encaminhar e 2. 2ª via de boleto (integração TOTVS). Há uma quinta opção inativa.
- TOTVS: integrações ativas de 2ª via de boleto (pede CPF do responsável financeiro) e declaração de passe de ônibus. Existe webhook ativo para o TOTVS. Notas e faltas não estão integradas.
- Conexões: Secretaria (16) 99648-6082 e Financeiro (16) 99196-4713, este via ZAPI (não oficial). O painel mostra um número conectado e um desconectado.
- Aparece no código de algumas telas o aviso "regularize o contrato"; não foi visto na tela. Perguntar ao suporte.
- Volume: mais de 12 mil tickets em 2026, em torno de 39 por dia.

## Decisões novas
- A Samara substitui o menu atual ou entra como uma opção do menu? Sugestão: opção do menu no piloto.
- A Samara deve indicar a opção 2ª via de boleto do menu em vez do Portal? Só ajustar depois de confirmar como a pessoa chega nela.
