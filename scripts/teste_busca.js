// Teste da busca tolerante (src/busca.js), lógica pura.
// Uso: node scripts/teste_busca.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const carregar = (arquivo, nomes) => {
  const codigo = fs
    .readFileSync(path.join(__dirname, "..", "src", arquivo), "utf8")
    .replace(/^export const /gm, "const ")
    .replace(/^export function /gm, "function ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(`${codigo}\n;__x = { ${nomes.join(", ")} };`, ctx);
  return ctx.__x;
};
const B = carregar("busca.js", ["normalizarBusca", "raizPalavra", "casaBusca", "filtrarBusca"]);
const { CURSOS } = carregar("database.js", ["CURSOS"]);

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};
const acha = (q, codigo, nome) => ok(B.casaBusca(q, codigo, nome), `"${q}" acha ${codigo} ${nome}`);
const naoAcha = (q, codigo, nome) => ok(!B.casaBusca(q, codigo, nome), `"${q}" NÃO acha ${codigo} ${nome}`);

// --- normalização ---
ok(B.normalizarBusca("  Gestão   da  PRODUÇÃO ") === "gestao da producao", "normaliza acento, ç, maiúscula e espaços");
ok(B.normalizarBusca(null) === "" && B.normalizarBusca(undefined) === "", "normaliza vazio sem quebrar");
ok(B.raizPalavra("logisticos") === B.raizPalavra("logistica"), "raiz: logísticos = logística");
ok(B.raizPalavra("materiais") === B.raizPalavra("material"), "raiz: materiais = material");
ok(B.raizPalavra("gestoes") === B.raizPalavra("gestao"), "raiz: gestões = gestão");
ok(B.raizPalavra("de") === "de" && B.raizPalavra("ii") === "ii", "raiz: palavra curta fica igual");

// --- casos da rodada de 02/12 (optativas de Produção) ---
acha("gestao", "EPS0623", "Gestão da Cadeia de Suprimentos");
acha("logistica", "EPS0523", "Planejamento de Sistemas Logísticos (Ext 18h-a)");
acha("EPS 0523", "EPS0523", "Planejamento de Sistemas Logísticos (Ext 18h-a)");
acha("GESTÃO", "EPS0623", "Gestão da Cadeia de Suprimentos");

// --- código ---
acha("eps0523", "EPS0523", "x");
acha("eps-0523", "EPS0523", "x");
acha("  fsc 5002 ", "FSC5002", "Física I");
acha("5002", "FSC5002", "Física I");
acha("eps", "EPS0523", "x");
naoAcha("eps 0524", "EPS0523", "Planejamento de Sistemas Logísticos");

// --- nome ---
acha("calculo", "MTM3101", "Cálculo 1");
acha("calc", "MTM3101", "Cálculo 1");
acha("programacao introducao", "INE5401", "Introdução à Programação");
acha("material", "EMC5001", "Ciência dos Materiais");
acha("funcoes", "MTM0001", "Função de uma Variável");
acha("metria", "MTM3103", "Geometria Analítica");
acha("eps planejamento", "EPS0523", "Planejamento de Sistemas Logísticos");
naoAcha("calculo vetorial", "MTM3101", "Cálculo 1");
naoAcha("quimica", "EPS0623", "Gestão da Cadeia de Suprimentos");
naoAcha("logistica", "EPS0623", "Gestão da Cadeia de Suprimentos");
acha("", "EPS0623", "Gestão da Cadeia de Suprimentos");
acha("   ", "EPS0623", "Gestão da Cadeia de Suprimentos");

// --- filtrarBusca: vazio devolve tudo na ordem; com texto, ordena por relevância ---
const lista = [
  { id: "ECV1", nome: "Topografia" },
  { id: "MTM2", nome: "Introdução ao Cálculo" },
  { id: "MTM1", nome: "Cálculo 1" },
  { id: "CAL9", nome: "Estruturas" },
];
const campos = (m) => [m.id, m.nome];
ok(B.filtrarBusca(lista, "", campos) === lista, "busca vazia devolve a mesma lista");
ok(B.filtrarBusca(lista, "zzz", campos).length === 0, "busca sem resultado devolve lista vazia");
ok(
  B.filtrarBusca(lista, "cal", campos).map((m) => m.id).join() === "CAL9,MTM1,MTM2",
  `relevância: código > nome que começa > palavra do nome (${B.filtrarBusca(lista, "cal", campos).map((m) => m.id).join()})`
);

// Empate pelo nome: menos palavras primeiro, depois alfabética com número
// como número (casos reais da Grade de 2027.1, que mostra só 12: "calculo"
// escondia o Cálculo 2; só alfabética punha "Física Computacional", "das
// Construções", "do Solo"... antes de Física I)
const calculos = [
  { id: "DAS5103", nome: "Cálculo Numérico para Controle e Automação" },
  { id: "EMC5000", nome: "Cálculo 1 Aplicado à Engenharia Mecânica" },
  { id: "EMC5510", nome: "Cálculo 2 Aplicado à Engenharia Mecânica" },
  { id: "MTM3101", nome: "Cálculo 1" },
  { id: "MTM3102", nome: "Cálculo 2" },
];
const ordemCalculo = B.filtrarBusca(calculos, "calculo", campos).map((m) => m.id).join();
ok(ordemCalculo === "MTM3101,MTM3102,EMC5000,EMC5510,DAS5103", `empate pelo nome: 'calculo' traz Cálculo 1 e 2 antes dos nomes compridos (${ordemCalculo})`);
const fisicas = ["Física do Solo", "Física IV", "Física II", "Física I", "Física das Construções", "Física III", "Física 10", "Física 2"].map((nome, i) => ({ id: "FSC" + i, nome }));
const ordemFisica = B.filtrarBusca(fisicas, "fisica", campos).map((m) => m.nome).join(", ");
ok(ordemFisica === "Física 2, Física 10, Física I, Física II, Física III, Física IV, Física das Construções, Física do Solo", `empate pelo nome: menos palavras, depois número como número (${ordemFisica})`);
const eps = [{ id: "EPS7001", nome: "Um nome bem comprido" }, { id: "EPS5001", nome: "Curto" }];
ok(B.filtrarBusca(eps, "eps", campos).map((m) => m.id).join() === "EPS7001,EPS5001", "empate pelo código: mantém a ordem original");

// --- contra o database real ---
const optativas = (k) => CURSOS[k].disciplinas.filter((m) => m.fase === 0);
const ids = (k, q) => B.filtrarBusca(optativas(k), q, (m) => [m.id, m.nome]).map((m) => m.id);
ok(ids("prod_plena", "gestao").includes("EPS0623"), "Produção: 'gestao' acha EPS0623");
ok(["EPS0523", "EPS0723"].every((c) => ids("prod_plena", "logistica").includes(c)), "Produção: 'logistica' acha EPS0523 e EPS0723");
ok(ids("prod_plena", "EPS 0523")[0] === "EPS0523", "Produção: 'EPS 0523' traz EPS0523 primeiro");
const todos = Object.values(CURSOS).flatMap((c) => c.disciplinas);
ok(todos.every((m) => B.casaBusca(m.id, m.id, m.nome)), "toda matéria do database se acha pelo próprio código");
ok(todos.every((m) => B.casaBusca(m.nome, m.id, m.nome)), "toda matéria do database se acha pelo próprio nome");
ok(todos.every((m) => B.casaBusca(m.id.slice(0, 3) + " " + m.id.slice(3), m.id, m.nome)), "toda matéria se acha pelo código com espaço no meio");

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
process.exit(falhas === 0 ? 0 : 1);
