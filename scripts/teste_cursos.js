// Teste do catálogo da página inicial (src/cursos.js): faixas de entrada de
// cada curso contra o database real, escolha salva e e-mail de currículo.
// Uso: node scripts/teste_cursos.js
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
const { CURSOS } = carregar("database.js", ["CURSOS"]);
const C = carregar("cursos.js", [
  "CATALOGO", "LIMITE_ENTRADA", "CHAVE_LOCAL", "formatarCurriculo", "itemDoCatalogo",
  "itemDaChave", "faixasDoCurso", "mailtoCurriculo", "lerEscolhaSalva", "salvarEscolha", "escolhaDoHistorico",
]);

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};
const faixas = (id) => C.faixasDoCurso(C.itemDoCatalogo(id), CURSOS);
const rotulos = (id) => faixas(id).map((f) => f.rotulo).join(" | ");

// --- catálogo x database ---
const chavesCatalogo = C.CATALOGO.flatMap((c) => c.versoes);
ok(chavesCatalogo.every((k) => CURSOS[k]), "toda chave do catálogo existe no database");
ok(Object.keys(CURSOS).every((k) => chavesCatalogo.filter((x) => x === k).length === 1), "todo curso do database aparece uma vez no catálogo");
ok(new Set(C.CATALOGO.map((c) => c.id)).size === C.CATALOGO.length, "ids do catálogo sem repetição");
ok(C.CATALOGO.map((c) => c.nome).join() === [...C.CATALOGO.map((c) => c.nome)].sort((a, b) => a.localeCompare(b, "pt-BR")).join(), "cursos em ordem alfabética");
ok(C.itemDaChave("mec_antigo").id === "mec" && C.itemDaChave("cco_2027").id === "cco", "itemDaChave acha o curso pela versão");
ok(C.formatarCurriculo("20071") === "2007.1" && C.formatarCurriculo(20262) === "2026.2", "formatarCurriculo");

// --- faixas: casos do rascunho aprovado ---
ok(rotulos("arq") === "Antes de 2026.1 | Em 2026.1 ou depois", `Arquitetura: ${rotulos("arq")}`);
ok(faixas("arq")[0].tipo === "falta" && faixas("arq")[0].key === "arq", "Arquitetura antes de 2026.1: falta, usa o 2026.1");
ok(rotulos("cco") === "Até 2026.2 | Em 2027.1 ou depois", `Computação: ${rotulos("cco")}`);
ok(faixas("cco")[0].key === "cco" && faixas("cco")[1].key === "cco_2027", "Computação: 2007.1 até 2026.2, 2027.1 depois");
ok(rotulos("civil") === "Antes de 2020.1 | De 2020.1 a 2026.2 | Em 2027.1 ou depois", `Civil: ${rotulos("civil")}`);
ok(faixas("civil").map((f) => f.tipo).join() === "falta,ok,ok", "Civil: antes de 2020.1 o site não tem");
ok(rotulos("mec") === "Até 2024.2 | Em 2025.1 ou depois", `Mecânica: ${rotulos("mec")}`);
ok(faixas("mec")[0].key === "mec_antigo" && faixas("mec")[1].key === "mec_novo", "Mecânica: antigo e novo");
ok(rotulos("sin") === "Até 2026.2 | Em 2027.1 ou depois", `SIN: ${rotulos("sin")}`);
ok(rotulos("automacao") === "Até 2023.2 | Em 2024.1 ou depois", `Automação: ${rotulos("automacao")}`);
ok(faixas("automacao")[0].key === "automacao_antigo" && faixas("automacao")[0].tipo === "ok" && faixas("automacao")[1].key === "automacao", "Automação: 1991.1 até 2023.2, 2024.1 depois (14/12)");
ok(C.escolhaDoHistorico("220", "19911", CURSOS).key === "automacao_antigo" && C.escolhaDoHistorico("220", "19911", CURSOS).situacao === "ok", "histórico de Automação 1991.1: currículo certo");

const prod = faixas("prod");
ok(prod.length === 2 && prod[0].tipo === "outros_cursos" && prod[0].cursos.join() === "prod_civil,prod_eletrica,prod_mecanica",
  "Produção antes de 2023.1: oferece Civil, Elétrica e Mecânica");
ok(prod[1].key === "prod_plena" && prod[1].tipo === "ok", "Produção em 2023.1 ou depois: Produção Plena");

const ele = faixas("eletrica");
ok(rotulos("eletrica") === "Até 2026.2 | Em 2027.1 ou depois", `Elétrica: ${rotulos("eletrica")}`);
ok(ele[1].tipo === "incompleto" && ele[1].key === "eletrica" && ele[1].curriculoNovo === "20271",
  "Elétrica 2027.1: incompleto, usa o 2005.1 por enquanto");
ok(faixas("quimica")[1].tipo === "incompleto", "Química 2027.1: incompleto");

// cursos com um currículo só, antigo: nenhuma pergunta
for (const id of ["alimentos", "materiais", "eletronica", "sanitaria", "prod_civil", "prod_eletrica", "prod_mecanica"]) {
  const f = faixas(id);
  ok(f.length === 1 && f[0].tipo === "ok", `${id}: uma faixa só, sem pergunta (${f.map((x) => x.rotulo).join()})`);
}
// toda faixa "ok"/"falta"/"incompleto" aponta para um curso que existe
ok(C.CATALOGO.every((c) => faixas(c.id).every((f) => f.tipo === "outros_cursos" || CURSOS[f.key])), "toda faixa aponta para um currículo do database");

// --- e-mail ---
const m = C.mailtoCurriculo(C.itemDoCatalogo("arq"), faixas("arq")[0]);
ok(m.startsWith("mailto:ogabriel.coimbra@gmail.com?subject="), "e-mail: destinatário certo");
ok(decodeURIComponent(m).includes("Curso: Arquitetura e Urbanismo") && decodeURIComponent(m).includes("Entrei: antes de 2026.1"),
  "e-mail: já vai com o curso e a faixa de entrada");

// --- escolha salva ---
const storage = (inicial = {}) => {
  const d = { ...inicial };
  return { getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, removeItem: (k) => { delete d[k]; }, d };
};
ok(C.lerEscolhaSalva(storage(), CURSOS) === null, "primeira visita: nenhum curso");
const s1 = storage();
C.salvarEscolha(s1, { key: "cco", situacao: "ok", faixa: "até 2026.2" });
ok(C.lerEscolhaSalva(s1, CURSOS).key === "cco", "volta ao site: lembra o curso");
ok(C.lerEscolhaSalva(storage({ plangrad_curso: '{"key":"nao_existe"}' }), CURSOS) === null, "escolha salva de curso que não existe: ignora");
ok(C.lerEscolhaSalva(storage({ plangrad_curso: "{quebrado" }), CURSOS) === null, "escolha salva corrompida: ignora sem erro");
const antigo = C.lerEscolhaSalva(storage({ ufsc_sin_done: '["X"]' }), CURSOS);
ok(antigo && antigo.key === "sin" && antigo.deduzido, "quem usava o site antes: um curso com dados vira o curso lembrado");
ok(C.lerEscolhaSalva(storage({ ufsc_sin_done: '["X"]', ufsc_cco_plan: '["Y"]' }), CURSOS) === null, "dados em dois cursos: pergunta de novo");
ok(C.lerEscolhaSalva(storage({ ufsc_sin_done: "[]" }), CURSOS) === null, "histórico vazio não conta");
const s2 = storage({ plangrad_curso: '{"key":"cco"}' });
C.salvarEscolha(s2, null);
ok(!("plangrad_curso" in s2.d), "salvarEscolha(null) apaga");
let erro = null;
try { C.salvarEscolha({ setItem() { throw new Error("bloqueado"); } }, { key: "cco" }); } catch (e) { erro = e; }
ok(erro === null, "localStorage bloqueado: não quebra");

// --- escolha a partir do Histórico Síntese (curso e currículo do cabeçalho) ---
const doHist = (c, cur) => C.escolhaDoHistorico(c, cur, CURSOS);
const e1 = doHist("237", "20231");
ok(e1 && e1.key === "prod_plena" && e1.situacao === "ok" && e1.faixa === "em 2023.1 ou depois" && e1.item.id === "prod", "histórico 237/2023.1: Produção, ok, faixa da página inicial");
const e2 = doHist("212", "20071");
ok(e2 && e2.key === "prod_civil" && e2.situacao === "ok" && e2.faixa === null, "histórico 212/2007.1: Produção Civil, curso de uma faixa só");
const e3 = doHist("201", "20061");
ok(e3 && e3.key === "civil" && e3.situacao === "falta" && e3.faixa === "com o currículo 2006.1", "histórico de Civil 2006.1: falta, usa o mais antigo que há");
const e4 = doHist("202", "20271");
ok(e4 && e4.key === "eletrica" && e4.situacao === "incompleto", "histórico de Elétrica 2027.1: incompleto, usa o atual");
const e5 = doHist("203", "20101");
ok(e5 && e5.key === "mec_antigo" && e5.situacao === "falta", "histórico de Mecânica 2010.1 (versão que o site não tem): usa a mais nova anterior");
ok(doHist("203", "20251").key === "mec_novo" && doHist("201", "20271").key === "civil_2027", "versões novas: Mecânica 2025.1 e Civil 2027.1");
ok(doHist("999", "20231") === null && doHist(null, null) === null, "curso fora do site: null");

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
process.exit(falhas === 0 ? 0 : 1);
