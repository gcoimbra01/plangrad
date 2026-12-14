// celulaCodigo.js — como o código aparece em cada célula da semana no celular
// (14/12/2026, regra do Gabriel; lógica pura, sem import).
//
// A coluna de um dia é estreita demais para "EMC5202" (em 360 px vira
// "EMC5…"), e só o número ("5202") não diz de que departamento é. Então, num
// bloco de aulas seguidas da mesma matéria no mesmo dia:
//   1 aula  → "EMC" e "5202" em duas linhas na mesma célula ("duas");
//   2 aulas → "EMC", "5202";
//   3 aulas → "EMC", "5202", vazio;
//   4 aulas → vazio, "EMC", "5202", vazio;
//   5 ou mais → o mesmo: o código uma vez só, no meio do bloco (no ímpar,
//   uma linha acima do meio), e o resto vazio.
// (Até 14/12, 01h: 3 = letras/vazio/número e 4 = pares; o Gabriel testou no
// celular e não gostou.)
// "Seguidas" = linhas vizinhas da tabela (11:00 e 13:30 ficam lado a lado na
// tela, então contam como um bloco: é o que o olho vê). Código fora do padrão
// de 3 letras + 4 números aparece inteiro.

export const PADRAO_CODIGO = /^[A-Z]{3}\d{4}$/;

// Os rótulos de um bloco de n aulas, de cima para baixo
export function rotulosDoBloco(n) {
  if (n <= 0) return [];
  if (n === 1) return ["duas"];
  const r = Array(n).fill("vazio");
  const inicio = Math.floor((n - 2) / 2);
  r[inicio] = "letras";
  r[inicio + 1] = "numero";
  return r;
}

// codigos: o código de cada linha da coluna (ou null: vazia, conflito,
// compromisso). Devolve o rótulo de cada linha (null onde não há matéria).
export function rotulosDaColuna(codigos) {
  const out = codigos.map(() => null);
  let i = 0;
  while (i < codigos.length) {
    const c = codigos[i];
    if (!c) {
      i++;
      continue;
    }
    let j = i;
    while (j < codigos.length && codigos[j] === c) j++;
    if (PADRAO_CODIGO.test(c)) {
      rotulosDoBloco(j - i).forEach((r, k) => {
        out[i + k] = r;
      });
    } else {
      for (let k = i; k < j; k++) out[k] = "inteiro";
    }
    i = j;
  }
  return out;
}

export const letrasDe = (codigo) => codigo.slice(0, 3);
export const numeroDe = (codigo) => codigo.slice(3);
