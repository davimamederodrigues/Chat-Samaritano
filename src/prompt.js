// Monta as instruções fixas da Samara: personalidade + base de conhecimento.
// Para mudar o comportamento, edite os arquivos .md. Este arquivo não precisa mudar.
import instrucoes from "../bia/instrucoes-bia.md";
import escolaGeral from "../conhecimento/01-escola-geral.md";
import educacaoInfantil from "../conhecimento/02-educacao-infantil.md";
import fundamental1 from "../conhecimento/03-fundamental-1.md";
import fundamental2 from "../conhecimento/04-fundamental-2.md";
import ensinoMedio from "../conhecimento/05-ensino-medio.md";
import contraturno from "../conhecimento/06-contraturno-integral.md";
import matricula from "../conhecimento/07-matricula-e-visitas.md";
import financeiro from "../conhecimento/08-financeiro-e-portal.md";
import perguntas from "../conhecimento/09-perguntas-frequentes.md";
import segundaChamada from "../conhecimento/10-segunda-chamada.md";
import calendario from "../conhecimento/11-calendario-2027.md";

const base = [
  escolaGeral, educacaoInfantil, fundamental1, fundamental2, ensinoMedio,
  contraturno, matricula, financeiro, perguntas, segundaChamada, calendario,
].join("\n\n---\n\n");

// Texto estável: fica em cache na API do Claude, o que deixa cada mensagem mais barata e rápida.
export const PROMPT_FIXO = `${instrucoes}\n\n# BASE DE CONHECIMENTO\n\n${base}`;
