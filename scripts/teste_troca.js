// Teste da lógica do "Trocar de matéria" (src/trocarMateria.js), 07/12/2026.
// Turmas INVENTADAS de Engenharia Mecânica 2025.1 (as do rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln) e matérias inventadas
// (XXX/YYY/ZZZ…) para os casos de borda.
// - Quem sai: a menos importante; empate, a mais de baixo; compromisso nunca;
//   uma bate com duas (opção C do Gabriel: compara X com Y + Z; empate, sai o
//   lado com menos matérias); três que só não cabem juntas.
// - Quem entra: a mais bem pontuada que cabe sem a que saiu, repondo os
//   créditos, sem passar do máximo; ninguém cabe → entram vazio; grupo com
//   outra turma → sem troca; dois grupos → matérias diferentes que cabem juntas;
//   pela equivalente.
// - Textos da caixa e da janela.
// Uso: node scripts/teste_troca.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "troca-"));
fs.writeFileSync(
  path.join(tmp, "entrada.js"),
  `export * from ${JSON.stringify(path.join(raiz, "src", "trocarMateria.js"))};
export { analisarConflitos, outraTurmaResolve, turmaAtiva, cabemJuntas } from ${JSON.stringify(path.join(raiz, "src", "conflitos.js"))};
export { materiaParaMotor, materiaDoGrupo } from ${JSON.stringify(path.join(raiz, "src", "motorSugestao.js"))};
export { compromissoComoMateria } from ${JSON.stringify(path.join(raiz, "src", "compromissos.js"))};`
);
const saida = path.join(tmp, "troca.cjs");
execFileSync("npx", ["esbuild", path.join(tmp, "entrada.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const T = require(saida);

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

// --- montagem igual à do Grade.js ---------------------------------------------
const SLOTS = ["0730", "0820", "0910", "1010", "1100", "1330", "1420", "1510", "1620", "1710", "1830", "1920", "2020", "2110"];
function celulasDe(h) {
  const m = /^(\d)\.(\d{4})-(\d+)/.exec(h);
  const i = SLOTS.indexOf(m[2]);
  return SLOTS.slice(i, i + Number(m[3])).map((s) => `${m[1]}-${s}`);
}
const t = (id, horarios, vagas = {}) => ({
  id,
  horarios: horarios.map((h) => ({ dia: Number(h[0]), slots: celulasDe(h).map((c) => c.slice(2)) })),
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
  const todos = Object.values(por).map((g) => ({ ...g, ativas: g.turmas.filter((x) => T.turmaAtiva(codigo, x, prefs)) }));
  return { codigo, grupos: todos.filter((g) => g.ativas.length > 0), gruposTodos: todos };
}
const LOTADA = { vagasTotal: 40, matriculados: 40, vagasLivres: 0 };
const TURMAS = {
  EMC5361: [t("05215A", ["3.1010-2", "5.1010-2"]), t("05215B", ["2.1330-2", "4.1330-2"])],
  EMC5407: [t("05215", ["3.1010-2", "6.1010-2"])],
  EMC5110: [t("05215", ["6.0820-2"])],
  EMC5202: [t("05215", ["2.0820-2", "4.0820-2"])],
  EEL5113: [t("05215", ["5.1330-2"])],
  EMC5506: [t("05215A", ["6.0820-2"]), t("05215B", ["6.0820-2"]), t("05215C", ["4.1510-2"], LOTADA)],
  // Candidatas para entrar
  EPS5229: [t("05215", ["3.1330-2"], { vagasTotal: 30, matriculados: 0, vagasLivres: 30 })],
  EMC5420: [t("05215", ["6.0820-2"])], // bate com a EMC5110: nunca cabe
  EMC5425: [t("05215", ["5.0820-2"]), t("05216", ["2.1510-2"])], // duas turmas que cabem
  EMC5430: [t("05215", ["2.1830-4"])], // 4 cr
  EMC5435: [t("05215", ["4.1830-2"])],
  // Uma bate com duas (XXX × YYY e XXX × ZZZ; YYY e ZZZ cabem juntas)
  XXX0001: [t("A", ["2.0730-4"])],
  YYY0001: [t("A", ["2.0730-2"])],
  ZZZ0001: [t("A", ["2.0910-2"])],
  // Três que só não cabem juntas: as mesmas duas opções de horário para as três
  // (duas a duas cabem; as três não)
  JJJ0001: [t("A", ["3.0730-2"]), t("B", ["3.0910-2"])],
  JJJ0002: [t("A", ["3.0730-2"]), t("B", ["3.0910-2"])],
  JJJ0003: [t("A", ["3.0730-2"]), t("B", ["3.0910-2"])],
};
const CRED = { EMC5361: 4, EMC5407: 4, EMC5110: 3, EMC5202: 4, EEL5113: 3, EMC5506: 3, EPS5229: 3, EMC5420: 3, EMC5425: 3, EMC5430: 4, EMC5435: 2, XXX0001: 4, YYY0001: 2, ZZZ0001: 2, JJJ0001: 2, JJJ0002: 2, JJJ0003: 2 };
const PREFS = { turmasDesmarcadas: ["EMC5361|05215B"], turmasForcadas: [] };
const montar = (codigos, prefs = PREFS, extras = []) => {
  const todas = Object.fromEntries(codigos.map((c) => [c, materia(c, TURMAS[c], prefs)]));
  extras.forEach((m) => (todas[m.codigo] = m));
  const ativas = [...extras, ...codigos.map((c) => todas[c])].filter((m) => m.grupos.length > 0);
  return { todas, ativas };
};
const imp = (mapa) => (c) => mapa[c] || 0;
const materiaDe = (prefs = PREFS) => (c) => (TURMAS[c] ? T.materiaParaMotor(c, TURMAS[c], prefs) : null);
const cand = (id, score, fase = 5) => ({ id, cred: CRED[id], fase, score });

console.log("\n# Quem sai: um par (EMC5110 × EMC5506, sex 08:20)");
{
  const ordem = ["EMC5202", "EEL5113", "EMC5110", "EMC5506"];
  const s = montar(ordem);
  const a = T.analisarConflitos(s.ativas, ordem);
  igual(a.grupos.map((g) => g.membros), [["EMC5110", "EMC5506"]], "um grupo só");
  const sai = (mapa, ord = ordem) => T.quemSai({ membros: a.grupos[0].membros, todas: s.todas, fora: a.fora, importancia: imp(mapa), ordem: ord }).saem;
  igual(sai({ EMC5110: 5, EMC5506: 2 }), ["EMC5506"], "sai a menos importante (EMC5506)");
  igual(sai({ EMC5110: 2, EMC5506: 5 }), ["EMC5110"], "invertendo a importância, sai a EMC5110");
  igual(sai({ EMC5110: 2, EMC5506: 2 }), ["EMC5506"], "empate: sai a mais de baixo na lista");
  igual(sai({ EMC5110: 2, EMC5506: 2 }, ["EMC5506", "EMC5110"]), ["EMC5110"], "empate com a ordem invertida: sai a EMC5110");
  igual(sai({}), ["EMC5506"], "sem importância (fora do currículo = 0): vale a ordem");
}

console.log("\n# Quem sai: uma bate com duas (opção C)");
{
  const ordem = ["XXX0001", "YYY0001", "ZZZ0001"];
  const s = montar(ordem);
  const a = T.analisarConflitos(s.ativas, ordem);
  igual(a.grupos.map((g) => g.membros), [["XXX0001", "YYY0001", "ZZZ0001"]], "as três num grupo (XXX bate com as duas)");
  const sai = (mapa) => T.quemSai({ membros: a.grupos[0].membros, todas: s.todas, fora: a.fora, importancia: imp(mapa), ordem });
  igual(sai({ XXX0001: 6, YYY0001: 2, ZZZ0001: 2 }).saem, ["YYY0001", "ZZZ0001"], "X = 6 > Y + Z = 4: saem as duas");
  igual(sai({ XXX0001: 3, YYY0001: 2, ZZZ0001: 2 }).saem, ["XXX0001"], "X = 3 < Y + Z = 4: sai a X");
  igual(sai({ XXX0001: 4, YYY0001: 2, ZZZ0001: 2 }).saem, ["XXX0001"], "empate (4 = 2 + 2): sai o lado com menos matérias");
  igual(sai({ XXX0001: 6, YYY0001: 2, ZZZ0001: 2 }).soma, 4, "soma de quem sai");
  igual(sai({ XXX0001: 0, YYY0001: 0, ZZZ0001: 0 }).saem, ["XXX0001"], "tudo zero: uma sai, não duas");
}

console.log("\n# Quem sai: compromisso nunca sai");
{
  const comp = T.compromissoComoMateria({ id: 1, nome: "Estágio", dias: [3], inicio: "1330", fim: "1510", diaTodo: false }, "Estágio");
  const ordem = ["EMC5202", "EPS5229"];
  const s = montar(ordem, PREFS, [comp]);
  const a = T.analisarConflitos(s.ativas, ["EMC5202", "EPS5229", "Estágio"]);
  ok(a && a.grupos[0].membros.includes("Estágio"), "o compromisso está no grupo");
  const r = T.quemSai({
    membros: a.grupos[0].membros, todas: s.todas, fora: a.fora, importancia: imp({ EPS5229: 99 }), ordem,
    ehCompromisso: (c) => c === "Estágio",
  });
  igual(r.saem, ["EPS5229"], "sai a matéria, mesmo muito importante");
}

console.log("\n# Quem sai: três que só não cabem juntas");
{
  const ordem = ["JJJ0001", "JJJ0002", "JJJ0003"];
  const s = montar(ordem);
  const a = T.analisarConflitos(s.ativas, ordem);
  igual(a.grupos.map((g) => g.tipo), ["juntas"], "grupo de juntas");
  const sai = (mapa) => T.quemSai({ membros: a.grupos[0].membros, todas: s.todas, fora: a.fora, importancia: imp(mapa), ordem }).saem;
  igual(sai({ JJJ0001: 3, JJJ0002: 1, JJJ0003: 5 }), ["JJJ0002"], "sai a menos importante das três");
  igual(sai({}), ["JJJ0003"], "empate: a mais de baixo");
}

// --- Quem entra -----------------------------------------------------------------
const ORDEM = ["EMC5202", "EEL5113", "EMC5110", "EMC5506"];
const cenario = (extra = {}) => {
  const s = montar(ORDEM);
  const analise = T.analisarConflitos(s.ativas, ORDEM);
  const saidas = analise.grupos.map((g) => T.outraTurmaResolve(g, s.todas, analise.fora, PREFS, ORDEM));
  return {
    s,
    analise,
    trocas: T.montarTrocas({
      analise,
      todas: s.todas,
      saidas,
      importancia: imp({ EMC5110: 5, EMC5506: 2, EMC5202: 4, EEL5113: 4 }),
      ordem: ORDEM,
      ranqueadas: [cand("EMC5420", 9), cand("EPS5229", 6), cand("EMC5425", 5), cand("EMC5430", 4)],
      materiaDe: materiaDe(),
      jaNaGrade: new Set(ORDEM),
      credAtual: 13,
      credDe: (c) => CRED[c],
      maxCred: 29,
      ...extra,
    }),
  };
};

console.log("\n# Quem entra");
{
  const { trocas } = cenario();
  igual(trocas.length, 1, "uma troca para o grupo");
  const tr = trocas[0];
  igual(tr.saem, [{ codigo: "EMC5506", cred: 3 }], "sai a EMC5506 (3 cr)");
  igual(tr.entram.map((e) => e.id), ["EPS5229"], "entra a EPS5229: a EMC5420 é mais importante, mas bate na sex 08:20");
  igual([tr.credAntes, tr.credDepois], [13, 13], "o semestre continua com 13 créditos");
  igual(T.textoTurmasEntrada(tr.entram[0]), "Turma 05215 · ter 13:30 · 30 vagas", "turma de quem entra (antes da matrícula: 30 vagas)");
  ok(!("EMC5506" in Object.fromEntries(tr.entram.map((e) => [e.id, 1]))), "quem sai não volta como entrada");
}
{
  const { trocas } = cenario({ ranqueadas: [cand("EMC5425", 6)] });
  igual(T.textoTurmasEntrada(trocas[0].entram[0]), "2 turmas cabem na sua grade (qui 08:20 e seg 15:10).", "duas turmas que cabem");
}
{
  const { trocas } = cenario({ credAtual: 29, ranqueadas: [cand("EMC5430", 9), cand("EPS5229", 6)] });
  igual(trocas[0].entram.map((e) => e.id), ["EPS5229"], "no máximo (29): a de 4 cr passaria (26 + 4 = 30), entra a de 3 cr");
}
{
  const { trocas } = cenario({ ranqueadas: [cand("EMC5420", 9)] });
  igual(trocas[0].entram, [], "ninguém cabe: entram vazio (a tela fica no ×)");
  igual(trocas[0].saem.map((x) => x.codigo), ["EMC5506"], "mas quem sairia continua decidido");
}
{
  const { trocas } = cenario({ ranqueadas: [cand("EMC5435", 9), cand("EMC5425", 6)], credAtual: 13 });
  igual(trocas[0].entram.map((e) => e.id), ["EMC5435"], "uma sai, uma entra: a de 2 cr não repõe os 3 cr, mas não entra outra");
  igual(trocas[0].credDepois, 12, "13 − 3 + 2 = 12");
  igual(T.textoCreditosTroca(trocas[0]), "O semestre passa de 13 para 12 créditos.", "texto dos créditos quando muda");
}

console.log("\n# Saem duas, entram até duas");
{
  const ordem = ["XXX0001", "YYY0001", "ZZZ0001"];
  const s = montar(ordem);
  const analise = T.analisarConflitos(s.ativas, ordem);
  const base = { analise, todas: s.todas, saidas: [{}], ordem, materiaDe: materiaDe(), jaNaGrade: new Set(ordem), credDe: (c) => CRED[c], maxCred: 29 };
  const [tr] = T.montarTrocas({
    ...base, importancia: imp({ XXX0001: 6, YYY0001: 2, ZZZ0001: 2 }), credAtual: 8,
    ranqueadas: [cand("EMC5435", 9), cand("EMC5425", 6), cand("EPS5229", 5)],
  });
  igual(tr.saem.map((x) => x.codigo), ["YYY0001", "ZZZ0001"], "saem a Y e a Z (somam 4 < 6)");
  igual(tr.entram.map((e) => e.id), ["EMC5435", "EMC5425"], "entram duas para repor os 4 cr");
  igual([tr.credAntes, tr.credDepois], [8, 9], "8 − 4 + 2 + 3 = 9");
  const [tr2] = T.montarTrocas({
    ...base, importancia: imp({ XXX0001: 6, YYY0001: 2, ZZZ0001: 2 }), credAtual: 8,
    ranqueadas: [cand("EMC5430", 9), cand("EMC5425", 6)],
  });
  igual(tr2.entram.map((e) => e.id), ["EMC5430"], "uma de 4 cr já repõe: entra só ela");
}

console.log("\n# Grupo que outra turma resolve: sem troca");
{
  const ordem = ["EMC5361", "EMC5407", "EMC5110", "EMC5506"];
  const s = montar(ordem);
  const analise = T.analisarConflitos(s.ativas, ordem);
  const saidas = analise.grupos.map((g) => T.outraTurmaResolve(g, s.todas, analise.fora, PREFS, ordem));
  igual(saidas.map((x) => Boolean(x.solucao)), [true, false], "EMC5361 × EMC5407 tem outra turma; EMC5110 × EMC5506 não");
  const trocas = T.montarTrocas({
    analise, todas: s.todas, saidas, importancia: imp({}), ordem,
    ranqueadas: [cand("EPS5229", 6), cand("EMC5425", 5)], materiaDe: materiaDe(), jaNaGrade: new Set(ordem),
    credAtual: 14, credDe: (c) => CRED[c], maxCred: 29,
  });
  ok(trocas[0] === null, "grupo com outra turma: null");
  ok(trocas[1] && trocas[1].entram.length === 1, "o outro grupo ganha a troca");
  // A que entra não pode bater com a turma que resolve o primeiro grupo (EMC5361 B: seg e qua 13:30)
  ok(T.cabemJuntas([s.todas.EMC5407, { ...s.todas.EMC5361, grupos: s.todas.EMC5361.gruposTodos }, trocas[1].entram[0].materia]), "a que entra cabe com o primeiro grupo resolvido pela outra turma");
}

console.log("\n# Dois grupos com troca: matérias diferentes, que cabem juntas");
{
  const ordem = ["EMC5361", "EMC5407", "EMC5110", "EMC5506"];
  const prefs = { turmasDesmarcadas: [], turmasForcadas: [] };
  const turmasSemB = { ...TURMAS, EMC5361: [TURMAS.EMC5361[0]] }; // sem a turma B, nada resolve
  const todas = Object.fromEntries(ordem.map((c) => [c, materia(c, turmasSemB[c], prefs)]));
  const ativas = ordem.map((c) => todas[c]);
  const analise = T.analisarConflitos(ativas, ordem);
  const saidas = analise.grupos.map((g) => T.outraTurmaResolve(g, todas, analise.fora, prefs, ordem));
  const trocas = T.montarTrocas({
    analise, todas, saidas, importancia: imp({ EMC5361: 1, EMC5407: 5, EMC5110: 5, EMC5506: 1 }), ordem,
    ranqueadas: [cand("EPS5229", 6), cand("EMC5425", 5), cand("EMC5435", 4), cand("EMC5430", 3)],
    materiaDe: materiaDe(prefs), jaNaGrade: new Set(ordem), credAtual: 14, credDe: (c) => CRED[c], maxCred: 29,
  });
  igual(trocas.map((x) => x.saem.map((y) => y.codigo)), [["EMC5361"], ["EMC5506"]], "cada grupo tira a sua menos importante");
  const e1 = trocas[0].entram.map((e) => e.id);
  const e2 = trocas[1].entram.map((e) => e.id);
  ok(e1.length > 0 && e2.length > 0 && !e1.some((c) => e2.includes(c)), `nenhuma matéria proposta duas vezes (${e1} / ${e2})`);
  const resto = [todas.EMC5407, todas.EMC5110, ...trocas[0].entram.map((e) => e.materia), ...trocas[1].entram.map((e) => e.materia)];
  ok(T.cabemJuntas(resto), "aplicando as duas trocas, a grade cabe");
}

console.log("\n# Pela equivalente");
{
  const TURMAS_EQ = { INE5421: [t("A", ["3.1330-2"])] };
  const md = (c) => (TURMAS_EQ[c] ? T.materiaParaMotor(c, TURMAS_EQ[c], PREFS) : c === "INE5820" ? { codigo: c, grupos: [], total: 0 } : materiaDe()(c));
  const { trocas } = cenario({
    ranqueadas: [{ id: "INE5820", cred: 3, fase: 6, score: 9 }],
    materiaDe: md,
    alternativasDe: (id) => (id === "INE5820" ? [["INE5421"]] : []),
  });
  igual(trocas[0].entram.map((e) => [e.id, e.pela]), [["INE5820", ["INE5421"]]], "sem turma: entra pela equivalente");
  igual(T.textoTurmasEntrada(trocas[0].entram[0]), "Pela equivalente INE5421, que tem turma.", "texto da equivalente");
}

console.log("\n# Textos");
{
  const nomes = { EMC5506: "Laboratório em Ciências Térmicas", EPS5229: "Organização Industrial", YYY0001: "Ípsilon", ZZZ0001: "Zeta", EMC5425: "Vibrações", EMC5435: "Ruído" };
  const nomeDe = (c) => nomes[c] || c;
  const um = T.textoCaixaTroca({ saem: [{ codigo: "EMC5506", cred: 3 }], entram: [{ id: "EPS5229", cred: 3, fase: 5 }] }, nomeDe);
  igual(um, { sai: "a EMC5506 · Laboratório em Ciências Térmicas", entra: "a EPS5229 · Organização Industrial", detalhe: "3 cr, da sua 5ª fase", cabe: "que cabe na grade" }, "uma por uma");
  const varias = T.textoCaixaTroca(
    { saem: [{ codigo: "YYY0001", cred: 2 }, { codigo: "ZZZ0001", cred: 2 }], entram: [{ id: "EMC5435", cred: 2, fase: 7 }, { id: "EMC5425", cred: 3, fase: 0 }] },
    nomeDe
  );
  igual(varias.sai, "a YYY0001 · Ípsilon e a ZZZ0001 · Zeta", "duas saem");
  igual([varias.entra, varias.detalhe, varias.cabe], ["a EMC5435 · Ruído e a EMC5425 · Vibrações", "5 cr", "que cabem na grade"], "duas entram");
  igual(T.textoFase({ fase: 0 }), "optativa", "optativa");
  igual(T.textoCreditosTroca({ credAntes: 20, credDepois: 20 }), "O semestre continua com 20 créditos.", "créditos iguais");
}

console.log(`\n${total - falhas}/${total} asserções ok`);
process.exit(falhas ? 1 : 0);
