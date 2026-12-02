// Busca tolerante: lógica pura, sem React. TODA busca do site passa por aqui
// (optativas no Planejar, "adicionar matéria" na Grade).
//
// - Ignora acento, maiúscula e espaços sobrando: "gestao" acha "Gestão".
// - No código, ignora espaço, hífen e ponto: "eps 0523" acha EPS0523.
// - No nome, cada palavra pode estar em qualquer lugar e em qualquer ordem
//   ("programacao introducao" acha "Introdução à Programação"), e o fim de
//   gênero e número não importa ("logistica" acha "Logísticos",
//   "material" acha "Materiais").

// Minúsculas, sem acento (o "ç" vira "c") e com um espaço só entre palavras.
export function normalizarBusca(texto) {
  return String(texto == null ? "" : texto)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

// Código sem nada além de letras e números: "EPS 0523", "eps-0523" → "eps0523".
const soLetrasENumeros = (texto) => normalizarBusca(texto).replace(/[^a-z0-9]/g, "");

// Abaixo disso a palavra fica como está, para "de", "e", "a", "ii"... não
// virarem pedaços que casam com qualquer coisa.
const TAMANHO_MIN_RAIZ = 4;

// Forma de comparação de uma palavra já normalizada: plurais comuns viram
// singular e cai a vogal final de gênero. "logisticos" e "logistica" →
// "logistic"; "materiais" e "material" → "material"; "gestoes" → "gesta".
export function raizPalavra(palavra) {
  let p = palavra
    .replace(/(oes|aes|aos)$/, "ao")
    .replace(/ais$/, "al")
    .replace(/eis$/, "el");
  if (p.length > TAMANHO_MIN_RAIZ && p.endsWith("s")) p = p.slice(0, -1);
  const semVogal = p.replace(/[aeo]$/, "");
  return semVogal.length >= TAMANHO_MIN_RAIZ ? semVogal : p;
}

const palavrasDe = (texto) => normalizarBusca(texto).split(/[^a-z0-9]+/).filter(Boolean);

// Prepara o item uma vez (normalizar a cada tecla custaria à toa na Grade,
// que tem milhares de disciplinas).
function preparar(codigo, nome) {
  const nomeNorm = normalizarBusca(nome);
  return {
    codigo: soLetrasENumeros(codigo),
    nome: nomeNorm,
    raizes: palavrasDe(nomeNorm).map(raizPalavra),
  };
}

function casaPreparado(item, consultaNorm) {
  if (!consultaNorm) return true;
  // O texto todo pode ser um código digitado com espaço: "eps 0523".
  const consultaCodigo = soLetrasENumeros(consultaNorm);
  if (consultaCodigo && item.codigo.includes(consultaCodigo)) return true;
  // Senão, cada palavra precisa aparecer no nome ou no código.
  return palavrasDe(consultaNorm).every((palavra) => {
    if (item.nome.includes(palavra) || item.codigo.includes(palavra)) return true;
    const r = raizPalavra(palavra);
    return item.raizes.some((rn) => rn.startsWith(r));
  });
}

// true se o item (código + nome) aparece para essa busca. Busca vazia aparece tudo.
export function casaBusca(consulta, codigo, nome) {
  return casaPreparado(preparar(codigo, nome), normalizarBusca(consulta));
}

// Quanto menor, mais para cima: código que começa com o texto, depois nome
// que começa com a primeira palavra, depois uma palavra do nome que começa
// com ela, depois o resto. Assim "FSC5002" ou "calculo" não somem atrás dos
// 12 primeiros resultados da Grade.
function relevancia(item, consultaNorm) {
  const consultaCodigo = soLetrasENumeros(consultaNorm);
  if (consultaCodigo && item.codigo.startsWith(consultaCodigo)) return 0;
  const primeira = palavrasDe(consultaNorm)[0] || "";
  if (primeira && item.nome.startsWith(primeira)) return 1;
  const r = raizPalavra(primeira);
  if (primeira && item.raizes.some((rn) => rn.startsWith(r))) return 2;
  return 3;
}

// Filtra e ordena uma lista. `campos(item)` devolve [codigo, nome].
// `prioridade(item)` (opcional) sobe itens inteiros: menor = mais para cima,
// logo depois do código digitado (usada para pôr o currículo do aluno no topo).
// Busca vazia devolve a lista na ordem original.
// Empate pelo nome: primeiro o nome com menos palavras (o mais próximo do que
// foi digitado), depois a ordem alfabética com número como número. Assim
// "calculo" traz Cálculo 1, 2, 3, 4 e "fisica" traz Física I, II, III, IV
// antes dos nomes compridos. Sem isso a Grade, que mostra 12, escondia o
// Cálculo 2 de 2027.1. Empate pelo código fica na ordem original.
const desempateNome = (a, b) =>
  a.raizes.length - b.raizes.length ||
  a.nome.localeCompare(b.nome, "pt-BR", { numeric: true });
export function filtrarBusca(lista, consulta, campos, prioridade = () => 0) {
  const consultaNorm = normalizarBusca(consulta);
  if (!consultaNorm) return lista;
  return lista
    .map((original, i) => {
      const [codigo, nome] = campos(original);
      return { original, i, item: preparar(codigo, nome) };
    })
    .filter(({ item }) => casaPreparado(item, consultaNorm))
    .map((x) => ({ ...x, rel: relevancia(x.item, consultaNorm), prio: prioridade(x.original) }))
    .sort(
      (a, b) =>
        (a.rel === 0 ? 0 : 1) - (b.rel === 0 ? 0 : 1) ||
        a.prio - b.prio ||
        a.rel - b.rel ||
        (a.rel > 0 ? desempateNome(a.item, b.item) : 0) ||
        a.i - b.i
    )
    .map((x) => x.original);
}

// Relação de cada código com o currículo do aluno, para a busca da Grade
// separar matérias de mesmo nome: "Gestão Ambiental" existe em Produção,
// Sanitária e Administração, com cargas diferentes, e só uma conta para o
// aluno. Não são equivalentes, então nada é juntado; só marcado.
// Índice código → { tipo: "curriculo", fase, cred }
//              | { tipo: "equivalente", vale: { id, nome }, junto: [códigos] }
// "equivalente" vem do campo `equivalentes` do currículo: o código, sozinho
// ou junto com os de `junto`, vale pela matéria `vale`.
export function indiceDoCurriculo(db) {
  const indice = {};
  (db || []).forEach((m) => {
    (m.equivalentes || []).forEach((grupo) => {
      grupo.forEach((codigo) => {
        const junto = grupo.filter((c) => c !== codigo);
        const atual = indice[codigo];
        // Se o código aparece em mais de uma equivalência, vale a mais simples
        if (!atual || (atual.junto.length > 0 && junto.length === 0))
          indice[codigo] = { tipo: "equivalente", vale: { id: m.id, nome: m.nome }, junto };
      });
    });
  });
  // Ser do currículo ganha de ser equivalente
  (db || []).forEach((m) => {
    indice[m.id] = { tipo: "curriculo", fase: m.fase, cred: m.cred };
  });
  return indice;
}

const ORDEM_RELACAO = { curriculo: 0, equivalente: 1 };
// Prioridade para `filtrarBusca`: do currículo, depois equivalente, depois o resto.
export const prioridadeNoCurriculo = (relacao) =>
  relacao ? ORDEM_RELACAO[relacao.tipo] : 2;
