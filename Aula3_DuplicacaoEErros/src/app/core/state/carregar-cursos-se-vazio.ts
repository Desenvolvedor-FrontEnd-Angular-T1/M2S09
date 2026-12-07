// carregar-cursos-se-vazio.ts - a Store funciona como cache: só busca se ainda não tem nada.
// TODO S9.2 (DUPLICAÇÃO ENTRE PÁGINAS): o mesmo "if" está em lista-cursos e painel-admin.
//   a) mova a regra para cá (leia cursosFeature.selectLista e, se vazia, despache carregar)
//   b) nas duas páginas, o ngOnInit passa a ter só: carregarCursosSeVazio(this.store);
import { Store } from '@ngrx/store';

export function carregarCursosSeVazio(store: Store): void {
  // escreva aqui
}
