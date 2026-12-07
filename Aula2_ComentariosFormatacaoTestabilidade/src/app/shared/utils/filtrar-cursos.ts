// filtrar-cursos.ts - FUNÇÃO PURA da busca (Semana 8): mesma entrada, mesma saída.
import { Curso } from '../models/curso';

// TODO S9.1 (COMENTÁRIOS) - faxina em 3 passos:
//   a) Ctrl+Shift+F, ligue o botão .* (regex) e busque:  TODO \d \(
//      São tarefas da Semana 8 que JÁ foram feitas: apague esses comentários.
//   b) apague comentários que só repetem o código;
//   c) escreva acima de filtrarCursos um comentário /** ... */ que explique o PORQUÊ
//      de ignorar acentos e maiúsculas.
export function filtrarCursos(cursos: Curso[], termo: string): Curso[] {
  const busca = normalizar(termo);
  if (!busca) {
    return cursos;
  }
  return cursos.filter((curso) => normalizar(`${curso.nome} ${curso.area}`).includes(busca));
}

// "  Análise " -> "analise"
function normalizar(texto: string): string {
  return texto
    .normalize('NFD') // separa a letra do acento
    .replace(/\p{Diacritic}/gu, '') // remove o acento
    .trim()
    .toLowerCase();
}
