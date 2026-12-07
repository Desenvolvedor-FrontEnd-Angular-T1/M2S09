// aviso-service.ts - o ÚNICO lugar do projeto que sabe como mostrar um aviso na tela.
// TODO S9.3 (UM LUGAR SÓ PARA AVISAR):
//   a) injete o MatSnackBar:  private snackBar = inject(MatSnackBar);
//   b) informar -> botão 'OK',     duração DURACAO_AVISO_MS.CURTO
//      confirmar -> botão 'Fechar', duração DURACAO_AVISO_MS.LONGO
//   c) Ctrl+Shift+F por "snackBar.open" e troque as 5 chamadas pelo AvisoService
import { Service } from '@angular/core';

@Service()
export class AvisoService {
  /** Aviso rápido: algo aconteceu ou precisa de atenção. */
  informar(mensagem: string): void {}

  /** Aviso mais demorado: uma ação importante foi concluída. */
  confirmar(mensagem: string): void {}
}
