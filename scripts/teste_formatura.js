// Teste de "quem sai pela formatura" (regra do Gabriel, 12/12/2026, opção 3):
// - a conta de src/formatura.js (créditos ÷ Esp, cadeia de pré-requisitos em
//   DNF, plano contando como feito, optativas, estágio de caminhos, ciclo);
// - quemSai olhando a formatura antes da importância (e caindo nela no empate);
// - os textos do porquê (opção B: só a diferença, nunca o número solto);
// - o App com o database real: a conta de semestresAteFormar com Produção.
// Currículo e matérias INVENTADOS (AAA…, KKK…), exceto o último bloco.
// Uso: node scripts/teste_formatura.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "formatura-"));
fs.writeFileSync(
  path.join(tmp, "entrada.js"),
  `export * from ${JSON.stringify(path.join(raiz, "src", "formatura.js"))};
export { quemSai, textoRecomendacao } from ${JSON.stringify(path.join(raiz, "src", "trocarMateria.js"))};
export { analisarConflitos } from ${JSON.stringify(path.join(raiz, "src", "conflitos.js"))};
export { analisarCurriculo, avaliarFeitas } from ${JSON.stringify(path.join(raiz, "src", "equivalencias.js"))};
export { CURSOS as DATABASE } from ${JSON.stringify(path.join(raiz, "src", "database.js"))};`
);
const saida = path.join(tmp, "f.cjs");
execFileSync("npx", ["esbuild", path.join(tmp, "entrada.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const F = require(saida);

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

// --- A conta ------------------------------------------------------------------
console.log("\n# semestresAteFormar");
const ob = (id, fase, req = [], cred = 4) => ({ id, fase, req, cred, tipo: "obrigatoria" });
// Cadeia A1 → A2 → A3 → A4 (4 semestres) e B1 solta; uma optativa
const CUR = [ob("AAA0001", 1), ob("AAA0002", 2, [["AAA0001"]]), ob("AAA0003", 3, [["AAA0002"]]), ob("AAA0004", 4, [["AAA0003"]]), ob("BBB0001", 1),
  { id: "OPT0001", fase: 0, req: [], cred: 4, tipo: "optativa" }];
const conta = (over = {}) => {
  const ok2 = over.ok || new Set();
  return F.semestresAteFormar({ contagem: CUR, ok: ok2, codigoOk: (c) => ok2.has(c), plano: [], espCred: 20, optFaltaHoras: 0, ...over });
};
igual(conta(), { semestres: 4, creditos: 20, cadeia: 4 }, "nada feito: a cadeia de 4 manda (20 cr cabem em 1)");
igual(conta({ plano: ["AAA0001"] }).semestres, 3, "A1 no plano conta como feita: a cadeia cai para 3");
igual(conta({ plano: ["BBB0001"] }).semestres, 4, "B1 no plano não encurta a cadeia");
igual(conta({ espCred: 4 }).semestres, 5, "ritmo de 4 cr: 20 cr ÷ 4 = 5, mais que a cadeia");
igual(conta({ espCred: 4, optFaltaHoras: 36 }).creditos, 22, "36h de optativas que faltam = +2 créditos");
igual(conta({ ok: new Set(["AAA0001", "AAA0002"]) }).cadeia, 2, "feitas não entram na cadeia");
igual(conta({ espCred: 0 }).semestres, 4, "Esp 0 cai no 18 de reserva (não divide por zero)");
{
  // DNF: (X e Y) ou Z; o grupo mais curto vale
  const cur = [ob("XXX0001", 1), ob("XXX0002", 2, [["XXX0001"]]), ob("YYY0001", 1), ob("ZZZ0001", 1), ob("WWW0001", 3, [["XXX0002", "YYY0001"], ["ZZZ0001"]])];
  igual(F.semestresAteFormar({ contagem: cur, espCred: 30 }).cadeia, 2, "DNF: vale o grupo mais curto (ZZZ → WWW)");
  igual(F.semestresAteFormar({ contagem: cur, espCred: 30, plano: ["ZZZ0001"] }).cadeia, 2, "com a ZZZ no plano, ainda há XXX → XXX2");
  const okZ = new Set(["ZZZ0001"]);
  igual(F.semestresAteFormar({ contagem: cur, espCred: 30, ok: okZ, codigoOk: (c) => okZ.has(c), plano: ["XXX0001"] }).cadeia, 1, "pré-requisito cumprido (codigoOk) zera o elo");
  // Pré-requisito de fora do currículo que falta: conta 1
  igual(F.semestresAteFormar({ contagem: [ob("QQQ0001", 2, [["FORA9999"]])], espCred: 30 }).cadeia, 2, "pré-requisito de fora que falta conta um semestre");
  // Ciclo no PDF não trava
  const ciclo = [ob("PPP0001", 1, [["PPP0002"]]), ob("PPP0002", 1, [["PPP0001"]])];
  ok(F.semestresAteFormar({ contagem: ciclo, espCred: 30 }).cadeia >= 1, "ciclo no PDF não trava");
  // Estágio de caminhos: um item com ids; no plano por qualquer caminho
  const est = [{ id: "__estagio", fase: 9, req: [], cred: 20, tipo: "obrigatoria", ids: ["EST0001", "EST0002"] }];
  igual(F.semestresAteFormar({ contagem: est, espCred: 20 }).creditos, 20, "estágio de caminhos que falta: 20 cr");
  igual(F.semestresAteFormar({ contagem: est, espCred: 20, plano: ["EST0002"] }).creditos, 0, "um caminho no plano: o estágio conta como feito");
}
igual([F.textoSemestres(1), F.textoSemestres(2)], ["1 semestre", "2 semestres"], "textoSemestres");

// --- quemSai pela formatura ----------------------------------------------------
console.log("\n# quemSai: a formatura vem antes da importância");
const SL = ["0730", "0820", "0910", "1010", "1100", "1330", "1420", "1510", "1620", "1710", "1830", "1920", "2020", "2110"];
const cel = (dia, slot, n = 2) => SL.slice(SL.indexOf(slot), SL.indexOf(slot) + n).map((s) => `${dia}-${s}`);
const mat = (codigo, ...horarios) => ({ codigo, total: 1, grupos: horarios.map((celulas) => ({ celulas, horarios: [], turmas: [{ id: "A" }], ativas: [{ id: "A" }] })) });
{
  // KKK0001 (início de uma cadeia longa) bate com KKK0002 (solta); a KKK0001 pesa MENOS
  const todas = { KKK0001: mat("KKK0001", cel(2, "1010")), KKK0002: mat("KKK0002", cel(2, "1010")) };
  const ordem = ["KKK0001", "KKK0002"];
  const an = F.analisarConflitos(Object.values(todas), ordem);
  const g = an.grupos[0];
  const imp = (c) => (c === "KKK0001" ? 1 : 5);
  const semSaida = { "": 4, KKK0001: 5, KKK0002: 4 };
  const semestres = (saem) => semSaida[[...saem].sort().join("+")];
  const r = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: imp, ordem, semestres });
  igual(r.saem, ["KKK0002"], "sai a que não atrasa a formatura, mesmo pesando mais");
  igual([r.base, r.semestres, r.alternativas.length], [4, 4, 2], "base, semestres da escolhida e as duas alternativas");
  const semFormatura = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: imp, ordem });
  igual(semFormatura.saem, ["KKK0001"], "sem a conta da formatura: a menos importante (como antes)");
  ok(semFormatura.base === null, "sem a conta, base null (o texto antigo vale)");
  const empate = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: imp, ordem, semestres: () => 4 });
  igual(empate.saem, ["KKK0001"], "formatura empatada: cai na importância");
  const empateOrdem = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: () => 2, ordem, semestres: () => 4 });
  igual(empateOrdem.saem, ["KKK0002"], "tudo empatado: a mais de baixo na lista");

  // Textos
  console.log("\n# textoRecomendacao com a formatura (opção B)");
  igual(F.textoRecomendacao({ grupo: g, saem: r.saem, importancia: imp, decisao: r }).porque,
    "Tirando a KKK0002, sua formatura não atrasa. Tirar a KKK0001 atrasaria 1 semestre.", "par: uma atrasa, a outra não");
  const d2 = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: imp, ordem, semestres: (saem) => ({ "": 4, KKK0001: 7, KKK0002: 5 })[[...saem].sort().join("+")] });
  igual(F.textoRecomendacao({ grupo: g, saem: d2.saem, importancia: imp, decisao: d2 }).porque,
    "Tirando a KKK0002, sua formatura atrasa menos. Tirar a KKK0001 atrasaria 2 semestres a mais.", "as duas atrasam: a diferença, sem número solto");
  igual(F.textoRecomendacao({ grupo: g, saem: empate.saem, importancia: imp, decisao: empate }).porque,
    "Tirar qualquer uma das duas não atrasa a sua formatura. Das duas, é a que pesa menos no seu curso.", "empate na formatura: diz e desempata pelo peso");
  igual(F.textoRecomendacao({ grupo: g, saem: empateOrdem.saem, importancia: () => 2, decisao: empateOrdem }).porque,
    "Tirar qualquer uma das duas não atrasa a sua formatura. As duas pesam igual: sugerimos a que está mais abaixo na sua lista.", "tudo empatado: a ordem da lista");
  const empAtrasa = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: () => 2, ordem, semestres: (saem) => (saem.length ? 5 : 4) });
  igual(F.textoRecomendacao({ grupo: g, saem: empAtrasa.saem, importancia: () => 2, decisao: empAtrasa }).porque,
    "Para a sua formatura, tirar qualquer uma das duas dá no mesmo. As duas pesam igual: sugerimos a que está mais abaixo na sua lista.",
    "todas atrasam igual: sem \"atrasa N semestres\" (arredondamento)");
  ok(!/\d+ semestres?/.test(F.textoRecomendacao({ grupo: g, saem: empAtrasa.saem, decisao: empAtrasa }).porque), "nenhum número solto de semestres na tela");
}
{
  // Uma bate com duas (o centro e as pontas)
  const HUB = mat("HHH0001", [...cel(2, "1010"), ...cel(4, "1010")]);
  const P1 = mat("HHH0002", [...cel(2, "1010"), ...cel(5, "0820")]);
  const P2 = mat("HHH0003", [...cel(4, "1010"), ...cel(6, "0820")]);
  const todas = { HHH0001: HUB, HHH0002: P1, HHH0003: P2 };
  const ordem = ["HHH0002", "HHH0001", "HHH0003"];
  const an = F.analisarConflitos([P1, HUB, P2], ordem);
  const g = an.grupos[0];
  // O centro pesa mais que as pontas juntas (antes: saíam as duas pontas), mas
  // tirar as duas pontas atrasa a formatura
  const imp = (c) => (c === "HHH0001" ? 9 : 2);
  const sem = (saem) => (saem.length === 2 ? 5 : 4);
  const r = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: imp, ordem, semestres: sem });
  igual(r.saem, ["HHH0001"], "uma bate com duas: sai o centro, porque tirar as pontas atrasaria");
  igual(F.textoRecomendacao({ grupo: g, saem: r.saem, importancia: imp, decisao: r }).porque,
    "Tirando a HHH0001, sua formatura não atrasa. Tirar a HHH0002 e a HHH0003 atrasaria 1 semestre.", "texto: o centro e as pontas");
  const emp = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: () => 2, ordem, semestres: () => 4 });
  igual(F.textoRecomendacao({ grupo: g, saem: emp.saem, importancia: () => 2, decisao: emp }).porque,
    "Nenhuma das saídas atrasa a sua formatura. Tirando só ela, os dois choques somem.", "empate: o centro resolve os dois choques");
}
{
  // Três que só não cabem juntas
  const X = cel(3, "1330"), Y = cel(5, "1510");
  const J = (c) => mat(c, X, Y);
  const todas = { JJJ0001: J("JJJ0001"), JJJ0002: J("JJJ0002"), JJJ0003: J("JJJ0003") };
  const ordem = Object.keys(todas);
  const an = F.analisarConflitos(Object.values(todas), ordem);
  const g = an.grupos[0];
  ok(g && g.tipo === "juntas", "grupo de juntas");
  const imp = (c) => ({ JJJ0001: 3, JJJ0002: 1, JJJ0003: 5 })[c];
  const emp = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: imp, ordem, semestres: () => 4 });
  igual(F.textoRecomendacao({ grupo: g, saem: emp.saem, importancia: imp, decisao: emp }).porque,
    "Duas a duas elas cabem, mas não as três juntas. Nenhuma das saídas atrasa a sua formatura. Das três, é a que pesa menos no seu curso.", "juntas, empate");
  const r = F.quemSai({ membros: g.membros, todas, fora: an.fora, importancia: imp, ordem, semestres: (saem) => (saem.includes("JJJ0002") ? 5 : 4) });
  igual(r.saem, ["JJJ0001"], "juntas: a que pesa menos (JJJ0002) atrasaria; das outras, sai a que pesa menos");
  igual(F.textoRecomendacao({ grupo: g, saem: r.saem, importancia: imp, decisao: r }).porque,
    "Duas a duas elas cabem, mas não as três juntas. Tirando a JJJ0001, sua formatura não atrasa. Tirar a JJJ0002 atrasaria 1 semestre.", "juntas: uma atrasaria");
  // Compromisso: sem porquê (a tela já manda editar o compromisso)
  igual(F.textoRecomendacao({ grupo: { ...g, membros: ["JJJ0001", "Estágio"] }, saem: ["JJJ0001"], ehCompromisso: (c) => c === "Estágio", decisao: r }).porque, "", "com compromisso: sem porquê");
}

// --- Com o database real ----------------------------------------------------------
console.log("\n# Database real (Produção, aluno inventado)");
{
  const curso = F.DATABASE.prod_plena;
  const db = curso && curso.disciplinas;
  const lista = Array.isArray(db) ? db : null;
  ok(lista && lista.length > 20, "currículo de Produção carregado");
  if (lista) {
    const analise = F.analisarCurriculo(lista, curso.regras);
    const fase1 = analise.contagem.filter((m) => m.tipo === "obrigatoria" && m.fase === 1).map((m) => m.id);
    const cump = F.avaliarFeitas(analise, fase1);
    const base = { contagem: analise.contagem, ok: cump.ok, codigoOk: cump.codigoOk, espCred: 24, optFaltaHoras: 0 };
    const nada = F.semestresAteFormar(base);
    ok(nada.semestres >= 6 && nada.semestres <= 12, `aluno com a 1ª fase feita: ${nada.semestres} semestres (cadeia ${nada.cadeia}, ${nada.creditos} cr)`);
    // A matéria da 2ª fase que abre a cadeia mais longa: tirá-la do plano não pode adiantar
    const fase2 = analise.contagem.filter((m) => m.tipo === "obrigatoria" && m.fase === 2).map((m) => m.id);
    const comPlano = F.semestresAteFormar({ ...base, plano: fase2 }).semestres;
    ok(comPlano <= nada.semestres, `a 2ª fase no plano não atrasa (${comPlano})`);
    const piores = fase2.map((id) => F.semestresAteFormar({ ...base, plano: fase2.filter((x) => x !== id) }).semestres);
    ok(piores.every((s) => s >= comPlano), "tirar uma matéria do plano nunca adianta a formatura");
  }
}

console.log(`\n${total - falhas}/${total} asserções ok`);
if (falhas > 0) process.exit(1);
