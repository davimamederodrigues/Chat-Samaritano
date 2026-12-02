# Projeto Bia — Agente de atendimento escolar

Escola com todos os segmentos: Educação Infantil (desde o 1º pré), Ensino Fundamental I e II e Ensino Médio (até o 3º ano).
Sem N8N: a Bia será código próprio usando a API do Claude.

## Roteiro
1. [x] Fundação: canal, público e funções
2. [x] Personalidade: tom de voz, regras e limites
3. [x] Base de conhecimento: documentos da escola (versão 1, com lacunas)
3.5 [x] Chat de teste no Claude: https://claude.ai/artifact/LDF9EApTcpAf9Q8qNeTJYu
     - Instruções da Bia: `bia/instrucoes-bia.md` (as mesmas serão usadas na etapa 4)
     - Página: `bia/chat-bia.html`. Ela lê as instruções e a pasta `conhecimento/`. Depois de editar algum desses arquivos, é preciso republicar a página.
4. [~] Cérebro + ambiente de teste para o cliente (Cloudflare Worker + Supabase + GitHub)
     - Código pronto: `src/`, `public/`, `supabase/tabelas.sql`. Ver README.md.
     - Acesso: senha única de teste + nome do testador. Cada resposta tem 👍/👎 + comentário.
     - Modelo: claude-opus-5-5, esforço "low" (configurável em wrangler.jsonc).
     - O repositório no GitHub deve ser PRIVADO, porque a base tem dados internos, como a senha padrão do portal.: código do agente (API do Claude)
5. [ ] Ferramentas: registrar interessado, agendar visita, passar para humano
6. [ ] Testes: conversas simuladas
7. [ ] Canal: colocar no ar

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
