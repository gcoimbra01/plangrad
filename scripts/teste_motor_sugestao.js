// Teste do motor único da sugestão (src/motorSugestao.js), usado pelo Planejar
// e pela Grade desde 06/12/2026.
//
// 1) Caracterização: em centenas de cenários sorteados (currículo real de
//    Produção, turmas INVENTADAS, todas com vaga, sem compromisso), o motor
//    novo sugere EXATAMENTE o que o Planejar sugeria antes (sugestao.js →
//    turmasPelasEquivalentes + selecionarSugestoes) sempre que a sugestão antiga
//    cabia junta na grade. Quando não cabia (três que cabem duas a duas mas não
//    juntas), o novo é diferente de propósito e a sugestão dele cabe.
// 2) O que muda de propósito: grade inteira, vagas, turmas desmarcadas,
//    compromissos, base com conflito, equivalente, textos.
// 3) Tempo num caso pesado.
// Uso: node scripts/teste_motor_sugestao.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "motor-"));
fs.writeFileSync(
  path.join(tmp, "entrada.js"),
  `export * from ${JSON.stringify(path.join(raiz, "src", "motorSugestao.js"))};
export * as S from ${JSON.stringify(path.join(raiz, "src", "sugestao.js"))};
export { cabemJuntas } from ${JSON.stringify(path.join(raiz, "src", "conflitos.js"))};
export { compromissoComoMateria } from ${JSON.stringify(path.join(raiz, "src", "compromissos.js"))};`
);
const saida = path.join(tmp, "motor.cjs");
execFileSync("npx", ["esbuild", path.join(tmp, "entrada.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const M = require(saida);
const S = M.S;

const CURSOS = (() => {
  const c = fs.readFileSync(path.join(raiz, "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();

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

// --- turmas inventadas ---------------------------------------------------------
const SLOTS = ["0730", "0820", "0910", "1010", "1100", "1330", "1420", "1510", "1620", "1710", "1830", "1920", "2020", "2110"];
const cel = (dia, slot, n = 2) => {
  const i = SLOTS.indexOf(slot);
  return SLOTS.slice(i, i + n).map((s) => `${dia}-${s}`);
};
// turma(id, [[dia, "0820"], [dia, "1010", 3]], { livres, total, matriculados })
const turma = (id, blocos, v = {}) => ({
  id,
  celulas: blocos.flatMap(([d, s, n]) => cel(d, s, n || 2)),
  vagasTotal: v.total ?? 40,
  vagasLivres: v.livres ?? v.total ?? 40,
  matriculados: v.matriculados ?? 0,
});

// Gerador determinístico (mulberry32)
function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ============================================================================
// 1) Caracterização contra o Planejar antigo
// ============================================================================
console.log("\n1) Caracterização: o motor novo = o Planejar antigo quando a sugestão antiga cabia junta");
{
  const curso = CURSOS.prod_plena;
  const db = curso.disciplinas.filter((m) => m.fase >= 1);
  const tree = {};
  db.forEach((m) => new Set(m.req.flat()).forEach((r) => (tree[r] = tree[r] || []).push(m.id)));
  let iguais = 0;
  let diferentes = 0;
  let problemas = 0;
  let comEquivalente = 0;
  let acima = 0;
  for (let k = 0; k < 400; k++) {
    const r = sorteio(1000 + k);
    const pega = (arr) => arr[Math.floor(r() * arr.length)];
    const codigos = [...db].sort(() => r() - 0.5).slice(0, 22).map((m) => m.id);
    const turmasPorCodigo = {};
    let n = 0;
    for (const c of codigos) {
      if (r() < 0.12) continue; // sem turma no semestre
      const qt = 1 + Math.floor(r() * 3);
      turmasPorCodigo[c] = [];
      for (let i = 0; i < qt; i++) {
        const blocos = [[2 + Math.floor(r() * 5), pega(SLOTS.slice(0, 10))]];
        if (r() < 0.7) blocos.push([2 + Math.floor(r() * 5), pega(SLOTS.slice(0, 10))]);
        turmasPorCodigo[c].push(turma(`T${++n}`, blocos));
      }
    }
    // Equivalentes inventadas: matéria sem turma vale por uma de fora com turma
    const alternativas = {};
    codigos.forEach((c, i) => {
      if (!turmasPorCodigo[c] && r() < 0.6) {
        const fora = `EQV${k}${i}`;
        turmasPorCodigo[fora] = [turma(`T${++n}`, [[2 + Math.floor(r() * 5), pega(SLOTS.slice(0, 10))]])];
        alternativas[c] = [[fora]];
      }
    });
    const alternativasDe = (id) => alternativas[id] || [];
    // Plano que cabe junto (2 a 4 matérias com turma)
    const comTurma = codigos.filter((c) => turmasPorCodigo[c]);
    const materiaDe = (c) => (turmasPorCodigo[c] ? M.materiaParaMotor(c, turmasPorCodigo[c], {}) : null);
    let plan = comTurma.slice(0, 2 + Math.floor(r() * 3));
    while (plan.length > 0 && !M.cabemJuntas(plan.map(materiaDe))) plan = plan.slice(0, -1);
    const disponiveis = codigos.filter((c) => !plan.includes(c));
    const ranqueadas = S.ranquearDisponiveis(db, tree, new Set(), disponiveis, 1 + Math.floor(r() * 4));
    const credPlan = plan.reduce((s, c) => s + db.find((m) => m.id === c).cred, 0);
    const espCred = 18 + Math.floor(r() * 10);

    // Antes (Planejar até 06/12): pares + turmasPelasEquivalentes
    const { turmas: tce, pela } = S.turmasPelasEquivalentes(turmasPorCodigo, disponiveis, alternativasDe);
    const antigo = S.selecionarSugestoes({ ranqueadas, credPlan, espCred, planIds: plan, turmasPorCodigo: tce });
    // Agora
    const novo = M.montarSugestao({ ranqueadas, credAtual: credPlan, espCred, base: plan.map(materiaDe), materiaDe, alternativasDe });

    // A sugestão antiga cabe junta com o plano?
    const materiaAntiga = (s) => (pela[s.id] ? M.materiaDoGrupo(s.id, pela[s.id].map(materiaDe)) : materiaDe(s.id));
    const antigaCabe = M.cabemJuntas([...plan.map(materiaDe), ...antigo.sugeridas.map(materiaAntiga)]);
    const ids = (l) => l.map((x) => x.id || x);
    if (credPlan >= espCred) {
      // Mudança pedida pelo Gabriel (06/12): plano já no normal ainda sugere, até +8 cr
      acima++;
      // Para quando passa de +8: antes da última, ainda estava abaixo
      const ultima = novo.sugeridas.length > 0 ? novo.sugeridas[novo.sugeridas.length - 1].cred : 0;
      if (!antigo.jaCompleto || !novo.acimaDoNormal || novo.credSugeridos - ultima >= 8) {
        problemas++;
        console.log("   plano cheio fora da regra no cenário", k);
      }
    } else if (antigaCabe) {
      const mesmo =
        JSON.stringify(ids(novo.sugeridas)) === JSON.stringify(ids(antigo.sugeridas)) &&
        JSON.stringify(ids(novo.cortadas)) === JSON.stringify(ids(antigo.cortadas)) &&
        JSON.stringify(novo.semTurmas) === JSON.stringify(antigo.semTurmas) &&
        JSON.stringify(novo.sugeridas.map((s) => s.pela)) === JSON.stringify(antigo.sugeridas.map((s) => pela[s.id] || null)) &&
        novo.credSugeridos === antigo.credSugeridos &&
        novo.jaCompleto === antigo.jaCompleto;
      if (mesmo) iguais++;
      else {
        problemas++;
        if (problemas <= 3) console.log("   diferença inesperada no cenário", k, ids(antigo.sugeridas), ids(novo.sugeridas));
      }
      if (novo.sugeridas.some((s) => s.pela)) comEquivalente++;
    } else {
      diferentes++;
      const novaCabe = M.cabemJuntas([...plan.map(materiaDe), ...novo.sugeridas.map((s) => s.materia)]);
      if (!novaCabe) {
        problemas++;
        console.log("   a sugestão nova não cabe no cenário", k);
      }
    }
  }
  ok(problemas === 0, `400 cenários sem diferença inesperada (${iguais} iguais ao antigo, ${diferentes} em que o antigo sugeria o que não cabia junto, ${acima} com o plano já no normal, em que o antigo não sugeria nada e o novo sugere até +8 cr)`);
  ok(iguais >= 200, `a maioria dos cenários é igual ao antigo (${iguais})`);
  ok(diferentes >= 5, `há cenários em que o antigo errava, e o novo corrige (${diferentes})`);
  ok(comEquivalente >= 20, `cenários com sugestão pela equivalente iguais ao antigo (${comEquivalente})`);
}

// ============================================================================
// 2) O que muda de propósito
// ============================================================================
console.log("\n2) Grade inteira, vagas, turmas desmarcadas, compromissos");
const cand = (id, cred = 4, score = 10) => ({ id, cred, fase: 5, score, destravaDiretos: 0, destravaIndiretos: 0, atraso: 0 });
{
  // Três que cabem duas a duas mas não juntas: as três só têm turma na
  // segunda ou na terça, 08:20 (dois horários para três matérias)
  const T = {
    AAA0001: [turma("A1", [[2, "0820"]]), turma("A2", [[3, "0820"]])],
    BBB0001: [turma("B1", [[2, "0820"]]), turma("B2", [[3, "0820"]])],
    CCC0001: [turma("C1", [[2, "0820"]]), turma("C2", [[3, "0820"]])],
    DDD0001: [turma("D1", [[5, "1330"]])],
  };
  const materiaDe = (c) => (T[c] ? M.materiaParaMotor(c, T[c], {}) : null);
  const ranq = ["AAA0001", "BBB0001", "CCC0001", "DDD0001"].map((c) => cand(c));
  const res = M.montarSugestao({ ranqueadas: ranq, credAtual: 0, espCred: 16, materiaDe });
  igual(res.sugeridas.map((s) => s.id), ["AAA0001", "BBB0001", "DDD0001"], "três que só não cabem juntas: a terceira fica de fora");
  igual(res.cortadas.map((c) => c.id), ["CCC0001"], "e aparece como cortada");
  igual(res.cortadas[0].conflitaCom, ["AAA0001", "BBB0001"], "impedida pelas duas juntas (nenhuma bate sozinha com ela)");
  ok(M.textoImpede(res.cortadas[0].conflitaCom) === "AAA0001 e BBB0001 juntas", "texto: “AAA0001 e BBB0001 juntas”");
  // O antigo deixava passar
  const tp = Object.fromEntries(Object.entries(T).map(([c, ts]) => [c, ts.map((t) => ({ id: t.id, celulas: t.celulas }))]));
  const antigo = S.selecionarSugestoes({ ranqueadas: ranq, credPlan: 0, espCred: 16, planIds: [], turmasPorCodigo: tp });
  igual(antigo.sugeridas.map((s) => s.id).slice(0, 3), ["AAA0001", "BBB0001", "CCC0001"], "(o Planejar antigo sugeria as três)");
}
{
  // Choque simples: diz com quem e onde
  const T = {
    AAA0001: [turma("A1", [[3, "1010"], [5, "1010"]])],
    BBB0001: [turma("B1", [[3, "1010"]])],
  };
  const materiaDe = (c) => M.materiaParaMotor(c, T[c], {});
  const res = M.montarSugestao({ ranqueadas: [cand("BBB0001")], credAtual: 4, espCred: 20, base: [materiaDe("AAA0001")], materiaDe });
  igual(res.cortadas.map((c) => [c.id, c.conflitaCom, c.onde]), [["BBB0001", ["AAA0001"], "ter 10:10"]], "choque com uma só: com quem e o horário");
  ok(M.textoImpede(["AAA0001"]) === "AAA0001", "texto com uma só: o código");
}
{
  // Vagas: lotada e sem vagas oferecidas não contam; forçada conta; desmarcada não
  const T = {
    LOT0001: [turma("L1", [[2, "0820"]], { total: 40, livres: 0, matriculados: 40 })],
    ZER0001: [turma("Z1", [[2, "1010"]], { total: 0, livres: 0 })],
    MIX0001: [turma("X1", [[3, "0820"]], { total: 40, livres: 0, matriculados: 40 }), turma("X2", [[4, "0820"]], { total: 40, livres: 3, matriculados: 37 })],
    DES0001: [turma("D1", [[5, "0820"]])],
  };
  const prefs = { turmasDesmarcadas: ["DES0001|D1"], turmasForcadas: [] };
  const materiaDe = (c) => M.materiaParaMotor(c, T[c], prefs);
  const ranq = ["LOT0001", "ZER0001", "MIX0001", "DES0001"].map((c) => cand(c));
  const res = M.montarSugestao({ ranqueadas: ranq, credAtual: 0, espCred: 30, materiaDe });
  igual(res.sugeridas.map((s) => s.id), ["MIX0001"], "só entra a que tem turma com vaga");
  igual(res.sugeridas[0].materia.grupos.map((g) => g.ativas.map((t) => t.id)), [["X2"]], "e só pela turma com vaga");
  igual(res.semVaga, ["LOT0001", "ZER0001", "DES0001"], "lotada, sem vagas oferecidas e desmarcada: sem vaga (não somem em silêncio)");
  const forcada = M.montarSugestao({
    ranqueadas: ranq, credAtual: 0, espCred: 30,
    materiaDe: (c) => M.materiaParaMotor(c, T[c], { turmasForcadas: ["LOT0001|L1"], turmasDesmarcadas: [] }),
  });
  ok(forcada.sugeridas.some((s) => s.id === "LOT0001") && forcada.sugeridas.some((s) => s.id === "DES0001"), "lotada marcada mesmo assim conta; sem desmarcar, conta");
}
{
  // Compromisso fixo na base: a turma que bate fica de fora
  const est = M.compromissoComoMateria({ id: "c1", nome: "Estágio", dias: [2, 4, 6], inicio: "1330", fim: "1800", diaTodo: false }, "Estágio");
  const T = {
    EPS5229: [turma("E1", [[2, "1330"]])],
    EMC5202: [turma("M1", [[2, "0820"], [4, "0820"]]), turma("M2", [[4, "1330"]])],
  };
  const materiaDe = (c) => M.materiaParaMotor(c, T[c], {});
  const res = M.montarSugestao({ ranqueadas: [cand("EPS5229", 3), cand("EMC5202")], credAtual: 0, espCred: 22, base: [est], materiaDe });
  igual(res.cortadas.map((c) => [c.id, c.conflitaCom, c.onde]), [["EPS5229", ["Estágio"], "seg 13:30"]], "compromisso: “EPS5229” não cabe por causa do Estágio (seg 13:30)");
  igual(res.sugeridas.map((s) => s.id), ["EMC5202"], "a outra entra pela turma que não bate (M1)");
  ok(M.cabemJuntas([est, res.sugeridas[0].materia]), "e cabe com o compromisso");
}
{
  // Base já com conflito: parte do que cabe, na ordem dada (a de baixo sai)
  const T = {
    AAA0001: [turma("A1", [[2, "0820"]])],
    BBB0001: [turma("B1", [[2, "0820"]])],
    CCC0001: [turma("C1", [[3, "0820"]])],
    DDD0001: [turma("D1", [[2, "0820"]]), turma("D2", [[5, "0820"]])],
  };
  const materiaDe = (c) => M.materiaParaMotor(c, T[c], {});
  const res = M.montarSugestao({
    ranqueadas: [cand("CCC0001"), cand("DDD0001")], credAtual: 8, espCred: 20,
    base: [materiaDe("AAA0001"), materiaDe("BBB0001")], ordemBase: ["AAA0001", "BBB0001"], materiaDe,
  });
  igual(res.foraDaBase, ["BBB0001"], "base com conflito: a de baixo fica de fora da conta");
  igual(res.sugeridas.map((s) => s.id), ["CCC0001", "DDD0001"], "e a sugestão cabe com o resto");
}
{
  // Equivalente: só se a equivalente tem vaga; não sugere se já está na grade
  const T = {
    EQV0001: [turma("Q1", [[2, "0820"]], { total: 30, livres: 0, matriculados: 30 })],
    EQV0002: [turma("Q2", [[3, "0820"]])],
  };
  const materiaDe = (c) => (T[c] ? M.materiaParaMotor(c, T[c], {}) : null);
  const alternativasDe = () => [["EQV0001"], ["EQV0002"]];
  const res = M.montarSugestao({ ranqueadas: [cand("SEM0001")], credAtual: 0, espCred: 4, materiaDe, alternativasDe });
  igual(res.sugeridas.map((s) => s.pela), [["EQV0002"]], "sem turma: vai pela equivalente que tem vaga (pula a lotada)");
  const ja = M.montarSugestao({ ranqueadas: [cand("SEM0001")], credAtual: 0, espCred: 4, materiaDe, alternativasDe, jaNaGrade: new Set(["EQV0002"]) });
  igual(ja.sugeridas.length, 0, "equivalente lotada e a outra já na grade: não sugere");
  igual(ja.semTurmas, ["SEM0001"], "e diz que está sem turma");
  const naGrade = M.montarSugestao({ ranqueadas: [cand("EQV0002"), cand("OUT0001")], credAtual: 0, espCred: 4, materiaDe: (c) => materiaDe(c) || M.materiaParaMotor(c, [turma("O1", [[6, "0820"]])], {}), jaNaGrade: new Set(["EQV0002"]) });
  igual(naGrade.sugeridas.map((s) => s.id), ["OUT0001"], "matéria que já está na grade não é sugerida de novo");
  // Duas juntas (INE5412 + INE5424 valem por uma)
  const T2 = { P1: [turma("P1a", [[2, "0820"]]), turma("P1b", [[3, "0820"]])], P2: [turma("P2a", [[2, "0820"]])] };
  const duas = M.montarSugestao({
    ranqueadas: [cand("SEM0002")], credAtual: 0, espCred: 4,
    materiaDe: (c) => (T2[c] ? M.materiaParaMotor(c, T2[c], {}) : null), alternativasDe: () => [["P1", "P2"]],
  });
  igual(duas.sugeridas[0].materia.grupos.map((g) => g.partes.map((p) => p.grupo.ativas[0].id)), [["P1b", "P2a"]], "duas juntas: só a combinação sem choque");
}
{
  // Sem dados de turma (MatrUFSC fora do ar): só pela pontuação
  const res = M.montarSugestao({ ranqueadas: [cand("AAA0001"), cand("BBB0001"), cand("CCC0001")], credAtual: 10, espCred: 18 });
  igual([res.checagem, res.sugeridas.map((s) => s.id)], [false, ["AAA0001", "BBB0001"]], "sem turmas: sugere pela pontuação até o Esp");
  // Plano já no normal do curso: ainda sugere, umas duas a mais (+8 cr), com aviso leve (Gabriel, 06/12)
  const cheio = M.montarSugestao({ ranqueadas: ["AAA0001", "BBB0001", "CCC0001", "DDD0001"].map((c) => cand(c)), credAtual: 22, espCred: 22 });
  igual([cheio.acimaDoNormal, cheio.sugeridas.map((s) => s.id)], [true, ["AAA0001", "BBB0001"]], "plano já no normal: sugere mais umas duas (até +8 cr)");
  // Aviso de sobrecarga (texto do Gabriel), com os créditos de agora
  ok(M.textoSobrecarga(26, 24) === "No momento, sua grade possui 2 créditos a mais que o esperado, cuidado para não se sobrecarregar!", "aviso: “possui 2 créditos a mais que o esperado”");
  ok(M.textoSobrecarga(25, 24).includes("possui 1 crédito a mais") && M.textoSobrecarga(24, 24).includes("já possui os créditos esperados") && M.textoSobrecarga(20, 24) === "",
    "aviso: singular, exatamente no normal, e nada abaixo dele");
  const abaixo = M.montarSugestao({ ranqueadas: [cand("AAA0001")], credAtual: 10, espCred: 22 });
  ok(abaixo.acimaDoNormal === false && M.linhasDaNota({ r: abaixo, credAtual: 10, espCred: 22, nomeDe: (c) => c }).length === 0, "abaixo do normal: sem aviso");
  // Nunca passa do máximo do curso (31): a que estouraria fica de fora e tenta uma menor
  const teto = M.montarSugestao({ ranqueadas: [cand("AAA0001", 4), cand("BBB0001", 4), cand("CCC0001", 1)], credAtual: 26, espCred: 24 });
  igual([teto.sugeridas.map((s) => s.id), 26 + teto.credSugeridos], [["AAA0001", "CCC0001"], 31], "26 créditos: sugere até 31, pulando a que passaria (4 + 1, não 4 + 4)");
  const abaixoTeto = M.montarSugestao({ ranqueadas: [cand("AAA0001", 6), cand("BBB0001", 4)], credAtual: 27, espCred: 28 });
  igual(abaixoTeto.sugeridas.map((s) => s.id), ["BBB0001"], "abaixo do normal também: a de 6 passaria de 31, entra a de 4");
  const noMax = M.montarSugestao({ ranqueadas: [cand("AAA0001", 2)], credAtual: 31, espCred: 24 });
  igual([noMax.noMaximo, noMax.sugeridas.length], [true, 0], "já no máximo: não sugere");
  ok(M.linhasDaNota({ r: noMax, credAtual: 31, espCred: 24, maxCred: 31, nomeDe: (c) => c })[0] === "Sua grade já está no máximo de créditos do seu curso (31 por semestre). Não sugeri nada.", "e diz por quê");
  // O máximo é de cada currículo (Mecânica 2025.1: 29; Arquitetura: 33), não 31 para todos
  const mec = M.montarSugestao({ ranqueadas: [cand("AAA0001", 4), cand("BBB0001", 2)], credAtual: 26, espCred: 24, maxCred: 29 });
  igual(mec.sugeridas.map((s) => s.id), ["BBB0001"], "máximo de 29: com 26, a de 4 passaria (30); entra a de 2 (28)");
  const arq = M.montarSugestao({ ranqueadas: [cand("AAA0001", 4), cand("BBB0001", 2)], credAtual: 26, espCred: 24, maxCred: 33 });
  igual(arq.sugeridas.map((s) => s.id), ["AAA0001", "BBB0001"], "máximo de 33: com 26, entram as duas (32)");
  const acima = M.montarSugestao({ ranqueadas: [cand("AAA0001", 2)], credAtual: 31, espCred: 24, maxCred: 29 });
  ok(acima.noMaximo && M.linhasDaNota({ r: acima, credAtual: 31, espCred: 24, maxCred: 29, nomeDe: (c) => c })[0] === "Sua grade tem 31 créditos, acima do máximo do seu curso (29 por semestre). Não sugeri nada.",
    "acima do máximo do curso: diz que passou");
}

// ============================================================================
// 3) Tempo num caso pesado
// ============================================================================
console.log("\n3) Tempo");
{
  const r = sorteio(77);
  const T = {};
  const ids = [];
  for (let i = 0; i < 60; i++) {
    const c = `PES${String(i).padStart(4, "0")}`;
    ids.push(c);
    T[c] = [];
    for (let j = 0; j < 8; j++) T[c].push(turma(`${c}-${j}`, [[2 + Math.floor(r() * 5), SLOTS[Math.floor(r() * 9)]], [2 + Math.floor(r() * 5), SLOTS[Math.floor(r() * 9)]]]));
  }
  const materiaDe = (c) => M.materiaParaMotor(c, T[c], {});
  const base = ids.slice(0, 7).map(materiaDe).filter((m, i, arr) => M.cabemJuntas(arr.slice(0, i + 1)));
  const inicio = Date.now();
  const res = M.montarSugestao({ ranqueadas: ids.slice(7).map((c) => cand(c, 2)), credAtual: 0, espCred: 40, base, materiaDe });
  const ms = Date.now() - inicio;
  ok(ms < 800, `53 candidatas de 8 turmas cada, ${base.length} na base: ${ms} ms (${res.sugeridas.length} sugeridas, ${res.cortadas.length} cortadas)`);
}

console.log(falhas === 0 ? `\nTODOS OS TESTES PASSARAM (${total})` : `\n${falhas} FALHAS de ${total}`);
process.exit(falhas === 0 ? 0 : 1);
