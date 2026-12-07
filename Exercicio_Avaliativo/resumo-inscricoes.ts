// resumo-inscricoes.ts - código que "funciona", entregue por alguém com pressa.
// Exercício avaliativo da Semana 9: deixe este arquivo limpo, testado e legível.
// NÃO mude o texto que aparece na tela.

// função do resumo
export function res(l: any[], d: Date) {
  // total
  let x = 0;
  for (let i = 0; i < l.length; i++) {
    x = x + l[i].cargaHoraria; // soma
  }
  // verifica
  if (l.length > 0) {
    var s = '';
    if (x >= 200) {
      s = 'Trilha avançada';
    } else {
      if (x >= 100) {
        s = 'Trilha intermediária';
      } else {
        s = 'Trilha inicial';
      }
    }
    let w = Math.ceil(x / 9); // semanas
    var p = new Date(d.getTime() + w * 7 * 24 * 60 * 60 * 1000);
    // console.log(p);
    return l.length + (l.length == 1 ? ' curso' : ' cursos') + ' · ' + x + ' h · ' + s + ' · previsão: ' + p.toLocaleDateString('pt-BR');
  } else {
    return '';
  }
}
