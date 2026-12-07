// Teste da lógica dos conflitos e das turmas que não cabem (src/conflitos.js).
// Lógica pura, com turmas INVENTADAS de Engenharia Mecânica 2025.1 (o mesmo
// exemplo do rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln).
// O módulo é ESM (export): carregamos o fonte num contexto vm trocando `export`
// por declaração normal, como no teste_sugestao.js.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const fonte = fs
  .readFileSync(path.join(__dirname, "..", "src", "conflitos.js"), "utf8")
  .replace(/^export const /gm, "const ")
  .replace(/^export function /gm, "function ");
const NOMES = ["DIA_CURTO", "juntarE", "textoCelulas", "situacaoVaga", "textoVagas", "turmaAtiva", "gerarCombinacoes",
  "cabemJuntas", "sobrepoe", "compativeis", "combinacaoParcial", "analisarConflitos", "outraTurmaResolve",
  "assinatura", "situacaoDosHorarios"];
const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${fonte}\n;__exports = { ${NOMES.join(", ")} };`, ctx);
const C = ctx.__exports;

let falhas = 0;
let total = 0;
const ok = (cond, msg) => {
  total++;
  if (cond) console.log("  ok  " + msg);
  else {
    falhas++;
    console.log("FALHA " + msg);
  }
};
const igual = (a, b, msg) => ok(JSON.stringify(a) === JSON.stringify(b), `${msg} (${JSON.stringify(a)})`);

// --- montagem igual à do Grade.js --------------------------------------------
const SLOTS = ["0730", "0820", "0910", "1010", "1100", "1330", "1420", "1510", "1620", "1710", "1830", "1920", "2020", "2110"];
function celulasDe(h) {
  const m = /^(\d)\.(\d{4})-(\d+)/.exec(h);
  const i = SLOTS.indexOf(m[2]);
  return SLOTS.slice(i, i + Number(m[3])).map((s) => `${m[1]}-${s}`);
}
const t = (id, horarios, vagas = {}) => ({
  id,
  horarios,
  celulas: horarios.flatMap(celulasDe),
  vagasTotal: 40,
  matriculados: 28,
  vagasLivres: 12,
  ...vagas,
});
function materia(codigo, turmas, prefs) {
  const por = {};
  for (const x of turmas) {
    const sig = [...x.celulas].sort().join(",");
    (por[sig] = por[sig] || { celulas: x.celulas, horarios: x.horarios, turmas: [] }).turmas.push(x);
  }
  const todos = Object.values(por).map((g) => ({ ...g, ativas: g.turmas.filter((x) => C.turmaAtiva(codigo, x, prefs)) }));
  return { codigo, grupos: todos.filter((g) => g.ativas.length > 0), gruposTodos: todos };
}

const LOTADA = { vagasTotal: 40, matriculados: 40, vagasLivres: 0 };
const TURMAS = {
  EMC5361: [
    t("05215A", ["3.1010-2", "5.1010-2"]),
    t("05215B", ["2.1330-2", "4.1330-2"]),
    t("05215C", ["2.0820-2", "4.0820-2"]),
    t("05215D", ["3.1510-2", "5.1510-2"], LOTADA),
  ],
  EMC5407: [t("05215", ["3.1010-2", "6.1010-2"])],
  EMC5110: [t("05215", ["6.0820-2"])],
  EMC5202: [t("05215", ["2.0820-2", "4.0820-2"])],
  EEL5113: [t("05215", ["5.1330-2"])],
  EMC5506: [t("05215A", ["6.0820-2"]), t("05215B", ["6.0820-2"]), t("05215C", ["4.1510-2"], LOTADA)],
  EPS5229: [t("05215", ["3.1330-2"])],
};
const ORDEM1 = ["EMC5361", "EMC5407", "EMC5110", "EMC5202", "EEL5113", "EMC5506"];
const montar = (codigos, prefs) => {
  const todas = Object.fromEntries(codigos.map((c) => [c, materia(c, TURMAS[c], prefs)]));
  return { todas, ativas: codigos.map((c) => todas[c]).filter((m) => m.grupos.length > 0) };
};

console.log("\n# Horários em texto");
igual(C.textoCelulas(["3-1010", "3-1100"]), "ter 10:10", "um bloco");
igual(C.textoCelulas(["2-0820", "2-0910", "4-0820", "4-0910"]), "seg e qua 08:20", "mesmo horário em dois dias");
igual(C.textoCelulas(["3-1010", "5-1330", "5-1420"]), "ter 10:10 e qui 13:30", "horários diferentes");
igual(C.textoCelulas(["2-0820", "2-1010"]), "seg 08:20 e seg 10:10", "dois blocos no mesmo dia");
igual(C.textoCelulas([]), "", "nada");
igual(C.juntarE(["a", "b", "c"]), "a, b e c", "juntarE com três");

console.log("\n# Vagas");
igual(C.textoVagas({ vagasTotal: 40, matriculados: 0, vagasLivres: 40 }), { texto: "40 vagas", tipo: "ok" }, "antes da matrícula: vagas oferecidas");
igual(C.textoVagas({ vagasTotal: 40, matriculados: 28, vagasLivres: 12 }), { texto: "12 livres", tipo: "ok" }, "durante: vagas livres");
igual(C.textoVagas({ vagasTotal: 40, matriculados: 39, vagasLivres: 1 }), { texto: "1 livre", tipo: "ok" }, "uma livre, no singular");
igual(C.textoVagas(LOTADA), { texto: "Lotada", tipo: "lotada" }, "lotada");
igual(C.textoVagas({ vagasTotal: 0, matriculados: 0, vagasLivres: 0 }), { texto: "0 vagas", tipo: "semVagas" }, "sem vagas oferecidas");
ok(C.turmaAtiva("X", t("A", []), { turmasDesmarcadas: [] }), "turma com vaga conta");
ok(!C.turmaAtiva("X", t("A", []), { turmasDesmarcadas: ["X|A"] }), "turma desmarcada não conta");
ok(!C.turmaAtiva("X", t("A", [], LOTADA), { turmasDesmarcadas: [] }), "lotada fica fora sozinha");
ok(C.turmaAtiva("X", t("A", [], LOTADA), { turmasDesmarcadas: [], turmasForcadas: ["X|A"] }), "lotada marcada mesmo assim conta");
ok(!C.turmaAtiva("X", t("A", [], { vagasTotal: 0, vagasLivres: 0 }), { turmasDesmarcadas: [] }), "sem vagas oferecidas fica fora");

console.log("\n# Dois conflitos (EMC5361 só na turma A; a B desmarcada)");
const prefs1 = { turmasDesmarcadas: ["EMC5361|05215B", "EMC5361|05215C"], turmasForcadas: [] };
const s1 = montar(ORDEM1, prefs1);
const a1 = C.analisarConflitos(s1.ativas, ORDEM1);
ok(a1 && a1.total === 2, "dois conflitos");
igual(a1.grupos.map((g) => [g.tipo, g.membros]), [["pares", ["EMC5361", "EMC5407"]], ["pares", ["EMC5110", "EMC5506"]]], "grupos na ordem da lista");
igual(a1.porMateria.EMC5361, "EMC5407 (ter 10:10)", "EMC5361: conflito com a EMC5407 na terça");
igual(a1.porMateria.EMC5407, "EMC5361 (ter 10:10)", "EMC5407: conflito com a EMC5361 (os dois lados)");
igual(a1.porMateria.EMC5506, "EMC5110 (sex 08:20)", "EMC5506: conflito com a EMC5110 na sexta");
igual(a1.grupos[0].titulo, "EMC5361 e EMC5407 (ter 10:10)", "título do grupo");
igual(a1.resumo, ["EMC5361 × EMC5407 (ter 10:10)", "EMC5110 × EMC5506 (sex 08:20)"], "resumo da barra");
igual(a1.fora, ["EMC5202", "EEL5113"], "fora do conflito");
ok(a1.combFora.length === 2 && a1.atribuicao.length === 4, "a grade tem as de fora e um horário para cada uma em conflito");
ok(C.analisarConflitos(montar(["EMC5361", "EMC5202", "EEL5113"], { turmasDesmarcadas: [] }).ativas, ORDEM1) === null, "sem conflito: null");

console.log("\n# Saída por outra turma");
const r1 = C.outraTurmaResolve(a1.grupos[0], s1.todas, a1.fora, prefs1, ORDEM1);
igual(r1.solucao, { codigo: "EMC5361", turma: "05215B", onde: "seg e qua 13:30" }, "a turma B (desmarcada) resolve; a C batia com a EMC5202");
const r2 = C.outraTurmaResolve(a1.grupos[1], s1.todas, a1.fora, prefs1, ORDEM1);
ok(r2.solucao === null, "EMC5110 × EMC5506: nenhuma turma desmarcada resolve");
igual(r2.lotada, { codigo: "EMC5506", turma: "05215C", onde: "qua 15:10", tipo: "lotada" }, "a 05215C caberia, mas está lotada");

console.log("\n# Três que só não cabem juntas");
const T3 = {
  EMC5505: [t("A", ["2.0820-2"]), t("B", ["3.0820-2"])],
  EMC5507: [t("A", ["2.0820-2"]), t("B", ["3.0820-2"])],
  EMC5509: [t("A", ["2.0820-2"]), t("B", ["3.0820-2"])],
  EMC5550: [t("A", ["5.1330-2"])],
};
const p0 = { turmasDesmarcadas: [] };
const tres = ["EMC5505", "EMC5507", "EMC5509", "EMC5550"].map((c) => materia(c, T3[c], p0));
ok(C.compativeis(tres[0], tres[1]) && C.compativeis(tres[1], tres[2]), "duas a duas cabem");
const a3 = C.analisarConflitos(tres, ["EMC5505", "EMC5507", "EMC5509", "EMC5550"]);
igual(a3.grupos.map((g) => [g.tipo, g.membros]), [["juntas", ["EMC5505", "EMC5507", "EMC5509"]]], "um grupo só com as três");
igual(a3.porMateria.EMC5509, "as outras duas (seg e ter 08:20)", "texto: conflito com as outras duas");
igual(a3.grupos[0].titulo, "EMC5505, EMC5507 e EMC5509 não cabem as três juntas (seg e ter 08:20)", "título do grupo de três");
igual(a3.fora, ["EMC5550"], "a quarta fica fora do conflito");
ok(a3.total === 1, "conta como um conflito");

console.log("\n# Turmas que não cabem (sem conflito na grade)");
const prefs2 = { turmasDesmarcadas: ["EMC5361|05215A", "EMC5361|05215C"], turmasForcadas: [] };
const ORDEM2 = ["EMC5361", "EMC5407", "EMC5110", "EMC5202", "EEL5113", "EPS5229"];
const s2 = montar(ORDEM2, prefs2);
ok(C.analisarConflitos(s2.ativas, ORDEM2) === null, "a grade cabe");
const comb2 = C.gerarCombinacoes(s2.ativas, 1)[0];
const h2 = C.situacaoDosHorarios(s2.todas.EMC5361, s2.ativas, false, comb2);
const sig = (c, i) => C.assinatura(s2.todas[c].gruposTodos[i]);
igual(h2[sig("EMC5361", 1)], { cabe: true, com: "" }, "turma B (seg e qua 13:30) cabe");
igual(h2[sig("EMC5361", 0)], { cabe: false, com: "EMC5407 (ter 10:10)" }, "turma A: conflito com a EMC5407 (ter 10:10)");
igual(h2[sig("EMC5361", 2)], { cabe: false, com: "EMC5202 (seg e qua 08:20)" }, "turma C: conflito com a EMC5202 (seg e qua 08:20)");
igual(h2[sig("EMC5361", 3)], { cabe: true, com: "" }, "turma D (lotada) teria lugar: o motivo dela é a vaga");

console.log("\n# Turmas que não cabem (com conflito: compara matéria por matéria)");
const h1 = C.situacaoDosHorarios(s1.todas.EMC5361, s1.ativas, true, []);
igual(h1[C.assinatura(s1.todas.EMC5361.gruposTodos[0])], { cabe: false, com: "EMC5407 (ter 10:10)" }, "turma A bate com a EMC5407");
igual(h1[C.assinatura(s1.todas.EMC5361.gruposTodos[1])], { cabe: true, com: "" }, "turma B cabe (não fica tudo cinza)");

console.log("\n# Não cabe com as outras juntas (nenhuma sozinha bloqueia)");
const J = {
  Y: [t("A", ["2.0820-2"]), t("B", ["3.0820-2"])],
  Z: [t("A", ["2.0820-2"]), t("B", ["3.0820-2"])],
  X: [t("A", ["2.0820-2"]), t("B", ["5.0820-2"])],
};
const mj = ["Y", "Z", "X"].map((c) => materia(c, J[c], p0));
const combJ = C.gerarCombinacoes(mj, 1)[0];
const hj = C.situacaoDosHorarios(mj[2], mj, false, combJ);
ok(hj[C.assinatura(mj[2].gruposTodos[0])].cabe === false, "X na segunda não cabe com Y e Z juntas");
ok(/^[YZ] \(seg 08:20\)$/.test(hj[C.assinatura(mj[2].gruposTodos[0])].com), "diz com quem bate na grade da tela");
ok(hj[C.assinatura(mj[2].gruposTodos[1])].cabe === true, "X na quinta cabe");

console.log("\n# Relatório: quem fica de fora (a mais de baixo sai)");
igual(C.combinacaoParcial(s1.ativas, ORDEM1).fora, ["EMC5407", "EMC5506"], "saem a EMC5407 e a EMC5506");
const ORDEM_INV = ["EMC5407", "EMC5361", "EMC5506", "EMC5110", "EMC5202", "EEL5113"];
igual(C.combinacaoParcial(s1.ativas, ORDEM_INV).fora, ["EMC5361", "EMC5110"], "trocando a ordem, saem as outras");

console.log("\n# A grade com conflito deixa lugar para as que estão em conflito (07/12/2026)");
{
  // EMC5440 está fora do conflito e tem duas turmas: a A bate com a EMC5509, a B não.
  // A grade deve usar a B (antes usava a primeira combinação, a A, e pintava um
  // choque EMC5440 × EMC5509 que não é conflito).
  const TT = {
    EMC5440: [t("A", ["2.0730-2", "4.0730-2"]), t("B", ["3.1620-2", "5.1620-2"])],
    EMC5509: [t("06203", ["2.0730-3"])],
    EMC5110: [t("05203", ["2.0820-2"])],
  };
  const ordem = ["EMC5440", "EMC5509", "EMC5110"];
  const prefs = { turmasDesmarcadas: [], turmasForcadas: [] };
  const ativas = ordem.map((c) => materia(c, TT[c], prefs));
  const a = C.analisarConflitos(ativas, ordem);
  igual(a.resumo, ["EMC5509 × EMC5110 (seg 08:20)"], "o conflito é só EMC5509 × EMC5110");
  igual(a.combFora.map((x) => x.grupo.turmas[0].id), ["B"], "a de fora usa a turma que não bate (B)");
  const ocup = {};
  [...a.combFora, ...a.atribuicao].forEach(({ codigo, grupo }) => grupo.celulas.forEach((c) => (ocup[c] = [...(ocup[c] || []), codigo])));
  ok(!Object.values(ocup).some((l) => l.includes("EMC5440") && l.length > 1), "nenhuma célula com a EMC5440 batendo");
}

console.log(`\n${total - falhas}/${total} asserções ok`);
process.exit(falhas ? 1 : 0);
