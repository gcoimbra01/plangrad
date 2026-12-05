// Teste da sugestão inteligente de matérias (src/sugestao.js).
// Lógica pura: roda direto no node, sem jsdom/React. O módulo é ESM (export),
// então carregamos o fonte num contexto vm trocando `export` por declaração
// normal — sem build e sem depender do bundle.
// Uso: node scripts/teste_sugestao.js [caminho/para/sugestao.js]
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const arquivo =
  process.argv[2] || path.join(__dirname, "..", "src", "sugestao.js");
const codigo = fs
  .readFileSync(arquivo, "utf8")
  .replace(/^export const /gm, "const ")
  .replace(/^export function /gm, "function ");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  codigo +
    "\n;__exports = { PESO_DESTRAVA_DIRETO, PESO_DESTRAVA_INDIRETO, PESO_ATRASO_FASE, PESO_OBRIGATORIA," +
    " espCredDoCurso, parseHorarioCelulas, lerDisciplinaMatrufsc, formatoMatrufscValido," +
    " extrairTurmas, turmasCompativeis, faseEstimada, pontuar," +
    " ranquearDisponiveis, selecionarSugestoes, montarMotivo, inferirSemestreCampus, turmasPelasEquivalentes };",
  ctx
);
const S = ctx.__exports;

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};

// --- FIXTURE: mini-currículo (mesmo formato do database.js) ---
// Cadeia A1 -> B1 -> C1; A1 -> OPT1 (optativa); A2/B2 soltas nas fases 1/2.
const db = [
  { id: "AAA1001", nome: "A1", cred: 4, req: [], fase: 1, tipo: "obrigatoria" },
  { id: "AAA1002", nome: "A2", cred: 6, req: [], fase: 1, tipo: "obrigatoria" },
  { id: "BBB2001", nome: "B1", cred: 4, req: [["AAA1001"]], fase: 2, tipo: "obrigatoria" },
  { id: "BBB2002", nome: "B2", cred: 6, req: [], fase: 2, tipo: "obrigatoria" },
  { id: "CCC3001", nome: "C1", cred: 4, req: [["BBB2001"]], fase: 3, tipo: "obrigatoria" },
  { id: "OPT0001", nome: "Opt", cred: 4, req: [["AAA1001"]], fase: 0, tipo: "optativa" },
];
// Grafo igual ao memo `grafo` do App.js: tree[r] = quem cita r no req
const tree = {};
db.forEach((m) =>
  new Set(m.req.flat()).forEach((r) => (tree[r] = [...(tree[r] || []), m.id]))
);
const byId = Object.fromEntries(db.map((m) => [m.id, m]));

// --- 1) faseEstimada ---
ok(S.faseEstimada(db, new Set()) === 1, "faseEstimada: sem histórico = 1 (calouro)");
// Fase 2 tem B1 e B2: só B1 feita = 50%, que NÃO é maioria (>50% é estrito)
ok(
  S.faseEstimada(db, new Set(["AAA1001", "AAA1002", "BBB2001"])) === 1,
  "faseEstimada: 50% da fase 2 não é maioria — continua 1"
);
ok(
  S.faseEstimada(db, new Set(["AAA1001", "AAA1002", "BBB2001", "BBB2002"])) === 2,
  "faseEstimada: fases 1 e 2 com maioria concluída = 2"
);

// --- 2) score (pesos exatos) ---
{
  // A1 destrava B1 (direto, +3), C1 e OPT... OPT0001 é filho direto de A1 (+3),
  // C1 é indireto (+1); obrigatória (+2); sem atraso com faseEst 1.
  const p = S.pontuar(byId.AAA1001, tree, new Set(), 1);
  ok(
    p.score === 2 * S.PESO_DESTRAVA_DIRETO + 1 * S.PESO_DESTRAVA_INDIRETO + S.PESO_OBRIGATORIA &&
      p.destravaDiretos === 2 &&
      p.destravaIndiretos === 1,
    `score: A1 = 2 diretos (B1, OPT) + 1 indireto (C1) + obrigatória = ${p.score}`
  );
}
{
  // Atraso de fase: faseEstimada 3, A1 é da fase 1 -> +2*(3-1)=4
  const semAtraso = S.pontuar(byId.AAA1001, tree, new Set(), 1).score;
  const comAtraso = S.pontuar(byId.AAA1001, tree, new Set(), 3).score;
  ok(
    comAtraso - semAtraso === 2 * S.PESO_ATRASO_FASE,
    "score: atraso de fase soma PESO_ATRASO_FASE por fase de diferença"
  );
}
{
  // Filho já concluído não conta; optativa (fase 0) não ganha atraso nem bônus
  const p = S.pontuar(byId.AAA1001, tree, new Set(["BBB2001", "CCC3001"]), 1);
  ok(
    p.destravaDiretos === 1 && p.destravaIndiretos === 0,
    "score: matérias já concluídas não contam como destravadas"
  );
  const opt = S.pontuar(byId.OPT0001, tree, new Set(), 5);
  ok(
    opt.score === 0 && opt.atraso === 0,
    "score: optativa folha = 0 (sem bônus de obrigatória, fase 0 sem atraso)"
  );
}

// --- 3) incompatibilidade de horário ---
const T = (cel) => ({ id: "x", celulas: cel });
{
  const a = [T(["2-0730", "2-0820"])];
  const b = [T(["2-0820"])];
  ok(!S.turmasCompativeis(a, b), "horário: única turma de cada, com choque = 100% incompatíveis");
  const b2 = [T(["2-0820"]), T(["3-0730"])];
  ok(S.turmasCompativeis(a, b2), "horário: basta UM par de turmas livre para serem compatíveis");
  ok(S.turmasCompativeis(a, [T([])]), "horário: turma sem horário (EAD) é compatível com tudo");
}
ok(
  JSON.stringify(S.parseHorarioCelulas("3.1010-2 / EF1-101")) ===
    JSON.stringify(["3-1010", "3-1100"]),
  "horário: parse '3.1010-2 / SALA' -> células 3-1010, 3-1100"
);

// --- 4) greedy com limite de créditos ---
{
  const ranq = [
    { id: "X", cred: 6, score: 10, destravaDiretos: 2, destravaIndiretos: 0, atraso: 0, fase: 1 },
    { id: "Y", cred: 6, score: 8, destravaDiretos: 1, destravaIndiretos: 0, atraso: 0, fase: 1 },
    { id: "Z", cred: 6, score: 6, destravaDiretos: 0, destravaIndiretos: 0, atraso: 0, fase: 2 },
  ];
  const r = S.selecionarSugestoes({ ranqueadas: ranq, credPlan: 8, espCred: 18, planIds: [] });
  ok(
    r.sugeridas.map((s) => s.id).join(",") === "X,Y" && r.credSugeridos === 12,
    "greedy: complementa credPlan=8 até >= 18 e para na primeira que atinge (X,Y; Z fora)"
  );
  const cheio = S.selecionarSugestoes({ ranqueadas: ranq, credPlan: 18, espCred: 18, planIds: [] });
  ok(
    cheio.sugeridas.length === 0 && cheio.jaCompleto,
    "greedy: plano já nos créditos esperados = nenhuma sugestão (jaCompleto)"
  );
}

// --- 5) corte por incompatibilidade (com aviso) e fallback sem turmas ---
{
  const ranq = [
    { id: "X", cred: 6, score: 10, destravaDiretos: 0, destravaIndiretos: 0, atraso: 0, fase: 1 },
    { id: "Y", cred: 6, score: 8, destravaDiretos: 0, destravaIndiretos: 0, atraso: 0, fase: 1 },
    { id: "W", cred: 6, score: 7, destravaDiretos: 0, destravaIndiretos: 0, atraso: 0, fase: 1 },
  ];
  const turmas = {
    PLAN1: [T(["2-0730"])],
    X: [T(["2-0730"])], // choca com TODAS as turmas do plano -> cortada
    Y: [T(["3-0730"])], // livre -> sugerida
    // W: sem turmas neste semestre -> avisada, não sugerida
  };
  const r = S.selecionarSugestoes({
    ranqueadas: ranq,
    credPlan: 0,
    espCred: 12,
    planIds: ["PLAN1"],
    turmasPorCodigo: turmas,
  });
  ok(
    r.cortadas.length === 1 && r.cortadas[0].id === "X" && r.cortadas[0].conflitaCom === "PLAN1",
    "corte: 100% incompatível com o plano sai da lista COM o motivo (conflitaCom)"
  );
  ok(
    r.semTurmas.includes("W") && !r.sugeridas.some((s) => s.id === "W"),
    "corte: matéria sem turmas no semestre não é sugerida e fica marcada"
  );
  ok(
    r.sugeridas.some((s) => s.id === "Y"),
    "corte: a próxima compatível entra no lugar da cortada"
  );
  // Fallback: fetch falhou (turmasPorCodigo null) -> sugere só pelo score
  const off = S.selecionarSugestoes({
    ranqueadas: ranq,
    credPlan: 0,
    espCred: 18,
    planIds: ["PLAN1"],
    turmasPorCodigo: null,
  });
  ok(
    off.sugeridas.map((s) => s.id).join(",") === "X,Y,W" &&
      off.cortadas.length === 0 &&
      off.semTurmas.length === 0,
    "fallback: sem dados de turmas, sugere só pelo score (nada é cortado)"
  );
}

// --- 6) ranqueamento integrado + extrairTurmas + motivo ---
{
  const ranq = S.ranquearDisponiveis(db, tree, new Set(), ["AAA1001", "AAA1002", "BBB2002"], 1);
  ok(
    ranq[0].id === "AAA1001",
    "ranking: A1 (destrava cadeia) vence A2/B2 soltas"
  );
  const json = {
    disciplinas: [
      ["AAA1001", 0, "A1", [["T1", 72, 30, 0, 0, 30, 0, ["2.0730-2 / S1"], ["P"]]]],
      ["ZZZ9999", 0, "Fora", [["T9", 72, 30, 0, 0, 30, 0, ["2.0730-2"], ["P"]]]],
    ],
  };
  const t = S.extrairTurmas(json, new Set(["AAA1001"]));
  ok(
    t.AAA1001 && t.AAA1001.length === 1 &&
      t.AAA1001[0].celulas.join(",") === "2-0730,2-0820" &&
      !t.ZZZ9999,
    "extrairTurmas: filtra pelos códigos de interesse e converte horários em células"
  );
  ok(
    S.montarMotivo({ destravaDiretos: 5, destravaIndiretos: 3, atraso: 1, fase: 2 }) ===
      "destrava 8 · fase 2" &&
      S.montarMotivo({ destravaDiretos: 0, destravaIndiretos: 0, atraso: 0, fase: 1 }) ===
        "completa os créditos",
    "motivo: 'destrava 8 · fase 2' e fallback 'completa os créditos'"
  );
}

// --- 6b) formato atual do MatrUFSC (dez/2026): [codigo, nome, turmas] ---
// Fixture copiada do JSON real (data/2027/20271-FLO.json): turma com 11
// posições, a última é o status ("Cancelada" ou null).
{
  const atual = {
    disciplinas: [
      ["ACL5134", "Atenção à Saúde IV", [
        ["08102A", 54, 12, 0, 0, 12, 0, ["2.1330-3 / CCS-J006"], ["Jussara"], 102, null],
        ["08102Q", 54, 0, 0, 0, 0, 0, [], [], 102, "Cancelada"],
      ]],
      ["ZZZ9999", "Fora", [["T9", 72, 30, 0, 0, 30, 0, ["2.0730-2"], ["P"], 1, null]]],
    ],
  };
  const lida = S.lerDisciplinaMatrufsc(atual.disciplinas[0]);
  ok(
    lida.codigo === "ACL5134" && lida.nome === "Atenção à Saúde IV" &&
      lida.turmas.length === 1 && lida.turmas[0][0] === "08102A",
    "formato atual: lê código, nome e turmas, e descarta a turma cancelada"
  );
  const antigo = S.lerDisciplinaMatrufsc(["AAA1001", 0, "A1", [["T1", 72, 30, 0, 0, 30, 0, ["2.0730-2"], ["P"]]]]);
  ok(
    antigo.codigo === "AAA1001" && antigo.nome === "A1" && antigo.turmas.length === 1,
    "formato antigo continua sendo lido"
  );
  const t = S.extrairTurmas(atual, new Set(["ACL5134"]));
  ok(
    t.ACL5134 && t.ACL5134.length === 1 &&
      t.ACL5134[0].celulas.join(",") === "2-1330,2-1420,2-1510" && !t.ZZZ9999,
    "extrairTurmas no formato atual: só a turma ativa, horário convertido em células"
  );
  ok(
    S.formatoMatrufscValido(atual) === true &&
      S.formatoMatrufscValido({ disciplinas: [["X", 1, 2, 3, 4, 5]] }) === false &&
      S.formatoMatrufscValido({ disciplinas: [] }) === false &&
      S.formatoMatrufscValido(null) === false,
    "alarme de formato: reconhece o atual e acusa formato desconhecido/vazio"
  );
  ok(S.lerDisciplinaMatrufsc(null) === null && S.lerDisciplinaMatrufsc([1, 2]) === null,
    "lerDisciplinaMatrufsc ignora entradas inválidas");
}

// --- 7) inferirSemestreCampus (localStorage injetado) ---
{
  const mock = (obj) => ({
    length: Object.keys(obj).length,
    key: (i) => Object.keys(obj)[i],
    getItem: (k) => (k in obj ? obj[k] : null),
  });
  const prefs = mock({
    ufsc_prod_plena_grade_20261_FLO: "{}",
    ufsc_prod_plena_grade_20252_JOI: "{}",
  });
  const r1 = S.inferirSemestreCampus("prod_plena", prefs);
  ok(
    r1.semestre === "20261" && r1.campus === "FLO",
    "prefs da Grade: usa a chave de semestre mais novo (20261/FLO)"
  );
  const snap = mock({
    ufsc_prod_plena_grade_snapshot: JSON.stringify({ semestre: "20252", campus: "Joinville" }),
  });
  const r2 = S.inferirSemestreCampus("prod_plena", snap);
  ok(
    r2.semestre === "20252" && r2.campus === "JOI",
    "snapshot da Grade: campus por extenso vira sigla (Joinville -> JOI)"
  );
  const vazio = S.inferirSemestreCampus("prod_plena", mock({}));
  ok(
    vazio.semestre === null && vazio.campus === null,
    "sem pista nenhuma: null/null (App usa o default da Grade)"
  );
}

// --- 8) espCredDoCurso: Esp data-driven por curso (valores reais do database) ---
{
  // Carrega o database.js real do mesmo jeito que o sugestao.js (ESM -> vm),
  // sem build. Assim os valores esperados são conferidos contra o currículo real.
  const dbArquivo = path.join(__dirname, "..", "src", "database.js");
  const dbCodigo = fs
    .readFileSync(dbArquivo, "utf8")
    .replace(/^export const /gm, "const ");
  const dctx = {};
  vm.createContext(dctx);
  vm.runInContext(dbCodigo + "\n;__db = { CURSOS };", dctx);
  const CURSOS = dctx.__db.CURSOS;
  const espDe = (k) =>
    S.espCredDoCurso(CURSOS[k].disciplinas || [], CURSOS[k].limites || {});

  // prod_mecanica: 234 cr obrig + ceil(126/18)=7 opt = 241 / 10 fases = 24,1 -> 25 (126h do texto do PDF, 04/12)
  ok(espDe("prod_mecanica") === 25, "Esp: prod_mecanica = 25 (234 obrig + 7 opt / 10 fases)");
  // Cargas corrigidas em 04/12 (texto do PDF no lugar do padrão 288):
  // materiais: 206 + ceil(474/18)=27 = 233 / 10 = 23,3 -> 24 (era 23)
  ok(espDe("materiais") === 24, "Esp: materiais = 24 com 474h de optativas (era 23 com o padrão 288)");
  // prod_civil: 235 + ceil(108/18)=6 = 241 / 10 = 24,1 -> 25 (era 26)
  ok(espDe("prod_civil") === 25, "Esp: prod_civil = 25 com 108h de optativas (era 26 com o padrão 288)");
  // cco: 176 cr obrig + ceil(432/18)=24 opt = 200 / 8 fases = 25,0 -> 25
  ok(espDe("cco") === 25, "Esp: cco = 25 (176 obrig + 24 opt / 8 fases)");
  // mec_novo: 220 cr obrig + ceil(288/18)=16 opt = 236 / 10 fases = 23,6 -> 24
  ok(espDe("mec_novo") === 24, "Esp: mec_novo = 24 (220 obrig + 16 opt / 10 fases)");
  // fallback: db vazio
  ok(S.espCredDoCurso([], {}) === 18, "Esp: db vazio cai no fallback 18");
  ok(S.espCredDoCurso(null, {}) === 18, "Esp: db nulo cai no fallback 18");
  // fallback: sem obrigatórias -> nFases 0
  ok(
    S.espCredDoCurso([{ id: "X", cred: 4, fase: 3, tipo: "optativa" }], { cargaOptativas: 100 }) === 18,
    "Esp: sem obrigatórias (nFases 0) cai no fallback 18"
  );
  // sem optativas: só obrigatórias contam (8 cr / 2 fases = 4)
  ok(
    S.espCredDoCurso(
      [
        { id: "A", cred: 4, fase: 1, tipo: "obrigatoria" },
        { id: "B", cred: 4, fase: 2, tipo: "obrigatoria" },
      ],
      {}
    ) === 4,
    "Esp: sem cargaOptativas usa só obrigatórias (8 cr / 2 fases = 4)"
  );
}

// ---------- Sem turma, mas a equivalente tem (05/12/2026) ----------
{
  const turmas = {
    B: [{ id: "b1", celulas: ["2-0820"] }, { id: "b2", celulas: ["3-0820"] }],
    C: [{ id: "c1", celulas: ["2-0820"] }],
    D: [{ id: "d1", celulas: ["2-0820"] }, { id: "d2", celulas: ["4-1010"] }],
  };
  const alt = { A: [["B"]], E: [["C", "D"]], F: [["X"]] };
  const r = S.turmasPelasEquivalentes(turmas, ["A", "E", "F", "B"], (id) => alt[id] || []);
  ok(r.turmas.A.map((x) => x.id).join() === "b1,b2" && r.pela.A.join() === "B", "A sem turma usa as turmas da B ('pela B')");
  ok(r.turmas.E.length === 1 && r.turmas.E[0].id === "c1+d2" && r.pela.E.join() === "C,D", "duas juntas: só as combinações sem choque entre elas (c1+d2)");
  ok(!r.turmas.F && !r.pela.F, "equivalente também sem turma: continua sem turma");
  ok(!r.pela.B, "quem tem turma não muda");
  ok(S.turmasPelasEquivalentes(null, ["A"], () => [["B"]]).turmas === null, "MatrUFSC fora do ar: nada muda (sugere pela pontuação)");
  const sel = S.selecionarSugestoes({
    ranqueadas: [{ id: "A", cred: 4, score: 5 }, { id: "F", cred: 4, score: 4 }],
    credPlan: 0, espCred: 20, planIds: [], turmasPorCodigo: r.turmas,
  });
  ok(sel.sugeridas.some((x) => x.id === "A") && sel.semTurmas.includes("F"), "A entra na sugestão pela B; F continua 'sem turmas'");
}

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
process.exit(falhas === 0 ? 0 : 1);
