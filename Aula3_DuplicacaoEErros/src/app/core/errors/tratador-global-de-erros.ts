// tratador-global-de-erros.ts - a ÚLTIMA rede de segurança.
// Todo erro que ninguém tratou cai aqui.
// TODO S9.6 (TRATADOR GLOBAL):
//   a) registre o detalhe para quem programa:  console.error(erro);
//   b) avise a pessoa com AvisoService.informar(MENSAGEM_ERRO_INESPERADO)
//   c) em app.config.ts:  { provide: ErrorHandler, useClass: TratadorGlobalDeErros },
import { ErrorHandler, Service } from '@angular/core';

export const MENSAGEM_ERRO_INESPERADO = 'Algo deu errado. Atualize a página e tente novamente.';

@Service({ autoProvided: false })
export class TratadorGlobalDeErros implements ErrorHandler {
  handleError(erro: unknown): void {
    // escreva aqui
  }
}
