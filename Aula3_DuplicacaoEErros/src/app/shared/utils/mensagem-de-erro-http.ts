// mensagem-de-erro-http.ts - transforma o status HTTP em uma frase que a pessoa entende.
// TODO S9.4 (ERROS COM SIGNIFICADO):
//   a) status 0                -> SEM_CONEXAO
//   b) status 500 ou mais      -> padrao + ' O servidor falhou: tente novamente em instantes.'
//   c) qualquer outro caso     -> padrao
//   d) use em core/state/cursos.effects.ts (catchError) e em features/auth/login/login.ts
export const SEM_CONEXAO = 'Sem conexão. Verifique sua internet e tente novamente.';

export function mensagemDeErroHttp(status: number | undefined, padrao: string): string {
  return ''; // troque esta linha
}
