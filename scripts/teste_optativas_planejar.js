// Optativas no Planejar (opção A, 06/12): lógica pura de src/planoOptativas.js e,
// em jsdom no celular e no PC, o quadro do topo do Planejar, a gaveta com "Pôr
// no plano", as que dá para cursar primeiro, as trancadas acinzentadas com o
// motivo, matéria de outro curso no plano e as horas contando o plano.
// Aluno INVENTADO de Engenharia de Alimentos; turmas INVENTADAS (gancho
// window.__plangradTurmasTeste no lugar do MatrUFSC).
// Uso: NODE_PATH=<jsdom> node scripts/teste_optativas_planejar.js
const { JSDOM } = require("jsdom");
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "plangrad-plano-opt-"));
const saida = path.join(tmp, "planoOptativas.cjs");
execFileSync("npx", ["esbuild", path.join(raiz, "src", "planoOptativas.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const P = require(saida);
const saidaOpt = path.join(tmp, "optativas.cjs");
execFileSync("npx", ["esbuild", path.join(raiz, "src", "optativas.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saidaOpt}`], { cwd: raiz });
const O = require(saidaOpt);
const CURSOS = (() => {
  const c = fs.readFileSync(path.join(raiz, "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();
const curso = CURSOS.alimentos;
const db = curso.disciplinas;
const classif = O.classificarOptativas(db);
const regra = O.regraOptativas(curso);

// ===== Lógica pura =====
ok(P.formatarSemestre("20271") === "2027.1" && P.formatarSemestre("x") === "x", "semestre: 20271 → 2027.1");
ok(P.textoMotivo({ motivo: "horas", horas: { falta: 546 }, faltam: [] }) === "Faltam 546h de curso", "motivo: horas");
ok(P.textoMotivo({ motivo: "materias", horas: null, faltam: [{ id: "EQA5318" }] }) === "Falta fazer antes a EQA5318", "motivo: uma matéria");
ok(P.textoMotivo({ motivo: "materias", horas: null, faltam: [{ id: "A1" }, { id: "B2" }, { id: "C3" }] }) === "Falta fazer antes as A1, B2 e C3", "motivo: várias matérias");
ok(P.textoMotivo({ motivo: "ambos", horas: { falta: 10 }, faltam: [{ id: "A1" }] }) === "Faltam 10h de curso e falta a A1", "motivo: horas e matéria");
ok(P.textoMotivo({ motivo: null }) === "", "motivo: nenhum quando pode cursar");

const escolhas = [
  { id: "A1", nome: "A", cred: 3 }, { id: "B2", nome: "B", cred: 3 }, { id: "C3", nome: "C", cred: 4 },
  { id: "D4", nome: "D", cred: 3 }, { id: "E5", nome: "E", cred: 2 }, { id: "F6", nome: "F", cred: 3 },
  { id: "G7", nome: "Intercâmbio", cred: 0 },
];
const porQue = (id) => (id === "D4" ? { motivo: "horas", horas: { falta: 100 }, faltam: [] } : { motivo: null });
let sit = P.situacaoDasOptativas({
  escolhas, cumpridas: new Set(["F6"]), plano: ["E5"], porQue,
  turmas: new Map([["A1", 1], ["B2", 3], ["D4", 2], ["G7", 2]]), sugeridas: new Set(["B2"]),
});
ok(sit.noPlano.map((m) => m.id).join() === "E5", "situação: a do plano vai para \"No seu plano\"");
ok(sit.podem.map((m) => m.id).join() === "B2,A1", "situação: pode cursar, a sugerida primeiro e o resto na ordem do currículo");
ok(![...sit.podem, ...sit.semTurma, ...sit.trancadas].some((m) => m.id === "G7"), "situação: sem horas (intercâmbio, 0 créditos) fica de fora");
ok(sit.semTurma.map((m) => m.id).join() === "C3", "situação: sem turma no semestre à parte");
ok(sit.trancadas.length === 1 && sit.trancadas[0].id === "D4" && sit.trancadas[0].motivo === "Faltam 100h de curso", "situação: trancada com o motivo (mesmo tendo turma)");
ok(![...sit.noPlano, ...sit.podem, ...sit.semTurma, ...sit.trancadas].some((m) => m.id === "F6"), "situação: a já feita não aparece");
sit = P.situacaoDasOptativas({ escolhas, cumpridas: new Set(), plano: [], porQue, turmas: null, sugeridas: null });
ok(sit.semTurma.length === 0 && sit.podem.length === 5 && sit.podem.every((m) => m.turmas === null), "situação: sem turmas carregadas, ninguém vira \"sem turma\"");

const c1 = P.contagemComPlano({ classif, cumpridas: new Set(["EQA5230"]), plano: ["EQA5226"], livres: [], planoExtras: [], carga: 108, regra });
ok(c1.total === 108 && c1.falta === 0, "horas com o plano: 54h feitas + 54h da lista no plano = 108h, fecha");
const c2 = P.contagemComPlano({
  classif, cumpridas: new Set(), plano: ["XYZ1", "XYZ2"], livres: [],
  planoExtras: [{ id: "XYZ1", cred: 3 }, { id: "XYZ2", cred: 3 }, { id: "FORA", cred: 4 }], carga: 108, regra,
});
ok(c2.livre === 108 && c2.livreConta === 54 && c2.total === 54, "horas com o plano: de outros cursos só contam 54h (regra de Alimentos), e só as do plano");
const cat = P.catalogoDoSemestre(
  [{ id: "EQA5226", nome: "do curso", cred: 3, turmas: 2 }, { id: "XYZ1", nome: "x", cred: 3, turmas: 1 }, { id: "XYZ2", nome: "y", cred: 3, turmas: 0 }, { id: "XYZ3", nome: "z", cred: 0, turmas: 1 }, { id: "XYZ1", nome: "x", cred: 3, turmas: 1 }],
  new Set(db.map((m) => m.id))
);
ok(cat.map((m) => m.id).join() === "XYZ1", "catálogo do semestre: só de fora do currículo, com turma e com créditos, sem repetir");

// ===== Tela =====
const idsDb = new Set(db.map((d) => d.id));
const gemeas = new Set();
for (const d of db) for (const g of d.equivalentes || []) if (g.length === 1 && idsDb.has(g[0])) { gemeas.add(d.id); gemeas.add(g[0]); }
const feitas = [];
let cred = 0;
for (const m of db.filter((d) => d.tipo === "obrigatoria" && d.fase >= 1 && d.fase <= 6 && !gemeas.has(d.id))) {
  if (cred + m.cred > 111) continue;
  feitas.push(m.id);
  cred += m.cred;
}
feitas.push("EQA5230"); // optativa inventada já feita (54h)
const nomeDe = (id) => db.find((m) => m.id === id).nome;
const TURMAS = {
  semestre: "20271",
  campus: "FLO",
  lista: [
    ["EQA5226", 2], ["EQA5323", 1], ["EQA5561", 3], ["EQA5220", 1], ["EQA5510", 2],
  ].map(([id, turmas]) => ({ id, nome: nomeDe(id), cred: db.find((m) => m.id === id).cred, turmas }))
    .concat([{ id: "XYZ1234", nome: "Matéria inventada de outro curso", cred: 3, turmas: 1 }]),
};

const bundle = fs.readFileSync(path.join(raiz, "preview", "bundle.js"), "utf8");
function makeDom({ mobile, eventos, turmas = TURMAS, gradePrefs = null }) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = (q) => ({
    matches: q.includes("max-width") ? mobile : q.includes("coarse") ? mobile : false,
    media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  });
  w.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({ semesters: ["20271"], disciplinas: [] }) });
  w.__plangradMatrufscTeste = [];
  w.__plangradTurmasTeste = turmas;
  if (gradePrefs) w.localStorage.setItem("ufsc_alimentos_grade_20271_FLO", JSON.stringify(gradePrefs));
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: "alimentos", situacao: "ok", faixa: null }));
  w.localStorage.setItem("ufsc_alimentos_done", JSON.stringify(feitas));
  w.localStorage.setItem("plangrad_debug_eventos", "1");
  w.console.info = (...a) => { if (a[0] === "[PlanGrad evento]") eventos.push(a.slice(1)); };
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const digitar = (w, el, valor) => {
  const set = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set;
  set.call(el, valor);
  el.dispatchEvent(new w.Event("input", { bubbles: true }));
};
const plano = (w) => JSON.parse(w.localStorage.getItem("ufsc_alimentos_plan") || "[]");
const linhas = (el) => [...el.querySelectorAll("[data-optativa-planejar]")];

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const eventos = [];
    const w = makeDom({ mobile, eventos }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "2. Planejar"));
    await espera(50);

    ok(!doc.body.textContent.includes("Optativas Extras") && !doc.body.textContent.includes("Versão inicial (V0)"), `${lado}: a lista antiga "Optativas Extras" saiu do Planejar`);
    const quadro = doc.querySelector("[data-abrir-optativas]");
    ok(quadro && quadro.textContent.includes("54h de 108h") && quadro.textContent.includes("Escolher optativas para o semestre"),
      `${lado}: quadro do topo "Optativas · 54h de 108h · Escolher optativas para o semestre"`);
    ok(doc.body.textContent.includes(mobile ? "no quadro Optativas, logo abaixo" : "no quadro Optativas, aqui ao lado"), `${lado}: a instrução aponta o quadro`);
    if (!mobile) ok(!!doc.querySelector("[data-topo-planejar]"), "PC: instrução e quadro lado a lado");

    clique(w, quadro);
    await espera(60);
    const gav = doc.querySelector("[data-gaveta-optativas]");
    ok(gav && gav.getAttribute("aria-label") === "Optativas para o semestre" && !!gav.querySelector("[data-cartao-optativas-planejar]"), `${lado}: o quadro abre a gaveta do Planejar`);
    ok(eventos.some((e) => e[0] === "optativas_abertas" && e[1].origem === "planejar"), `${lado}: evento optativas_abertas com origem "planejar"`);
    const cartao = gav.querySelector("[data-cartao-optativas-planejar]");
    ok(cartao.textContent.includes("54h feitas") && cartao.textContent.includes("de 108h") && cartao.textContent.includes("Faltam 54h."), `${lado}: placar com as horas feitas e o que falta`);

    const dar = cartao.querySelector("[data-da-para-cursar]");
    ok(dar.textContent.includes("Dá para cursar em 2027.1"), `${lado}: "Dá para cursar em 2027.1"`);
    const ordem = linhas(dar).map((el) => el.getAttribute("data-optativa-planejar"));
    const naOrdem = classif.escolhas.map((m) => m.id).filter((id) => ordem.includes(id));
    ok(ordem.length >= 3 && ordem.join() === naOrdem.join(), `${lado}: na ordem do currículo (${ordem.join(",")})`);
    ok(!ordem.includes("EQA5510") && !ordem.includes("EQA5230"), `${lado}: nem a trancada (EQA5510, pede 2400h) nem a já feita aparecem ali`);
    ok(linhas(dar).every((el) => !el.hasAttribute("data-apagada") && el.querySelector("button") && el.querySelector("button").textContent === "Pôr no plano" && /\d turmas? em 2027\.1/.test(el.textContent)),
      `${lado}: cada uma com o nº de turmas e "Pôr no plano"`);

    // Lista toda: as que dá para cursar primeiro, depois as apagadas com o motivo
    clique(w, cartao.querySelector("[data-lista-toda-plano]"));
    await espera(30);
    const toda = linhas(cartao.querySelector("[data-lista-toda-plano]").parentElement);
    const primeiraApagada = toda.findIndex((el) => el.hasAttribute("data-apagada"));
    ok(primeiraApagada > 0 && toda.slice(primeiraApagada).every((el) => el.hasAttribute("data-apagada")), `${lado}: na lista toda, as que dá para cursar vêm antes das acinzentadas`);
    const e5510 = toda.find((el) => el.getAttribute("data-optativa-planejar") === "EQA5510");
    ok(e5510 && e5510.hasAttribute("data-apagada") && /Faltam \d+h de curso/.test(e5510.textContent) && !e5510.querySelector("button"), `${lado}: EQA5510 acinzentada, "Faltam Nh de curso", sem botão`);
    const semTurma = toda.find((el) => el.textContent.includes("Sem turma em 2027.1"));
    ok(semTurma && semTurma.hasAttribute("data-apagada"), `${lado}: optativa sem turma no semestre acinzentada, "Sem turma em 2027.1"`);
    ok(toda.filter((el) => el.hasAttribute("data-apagada")).every((el) => el.textContent.match(/Faltam|Falta fazer|Sem turma|falta a/)), `${lado}: toda acinzentada diz o motivo`);

    // Pôr no plano
    clique(w, linhas(dar).find((el) => el.getAttribute("data-optativa-planejar") === "EQA5226").querySelector("button"));
    await espera(40);
    ok(plano(w).includes("EQA5226"), `${lado}: "Pôr no plano" põe a EQA5226 no plano`);
    ok(eventos.some((e) => e[0] === "optativa_planejada" && e[1].origem === "lista"), `${lado}: evento optativa_planejada (lista)`);
    const noPlano = cartao.querySelector("[data-no-plano]");
    ok(noPlano && noPlano.textContent.includes("EQA5226") && botao(noPlano, "Tirar"), `${lado}: aparece em "No seu plano", com "Tirar"`);
    ok(cartao.textContent.includes("54h no plano") && cartao.textContent.includes("Com as do plano, as optativas fecham ✓"), `${lado}: placar soma o plano e diz que fecha`);
    ok(!linhas(cartao.querySelector("[data-da-para-cursar]")).some((el) => el.getAttribute("data-optativa-planejar") === "EQA5226"), `${lado}: sai de "Dá para cursar"`);

    // Outro curso pela busca
    const campo = cartao.querySelector("[data-busca-optativa-plano]");
    ok(campo.parentElement.textContent.includes("Vale também matéria de outro curso: contam até 54h."), `${lado}: dica conforme a regra de Alimentos`);
    digitar(w, campo, "inventada");
    await espera(40);
    const fora = cartao.querySelector("[data-achado-outro-plano]");
    ok(fora && fora.textContent.includes("XYZ1234") && campo.parentElement.textContent.includes("com turma em 2027.1"), `${lado}: a busca acha matéria de outro curso com turma no semestre`);
    if (fora) clique(w, fora.querySelector("button"));
    await espera(40);
    ok(plano(w).includes("XYZ1234") && JSON.parse(w.localStorage.getItem("ufsc_alimentos_plano_extras") || "[]").some((e) => e.id === "XYZ1234" && e.cred === 3),
      `${lado}: a de outro curso entra no plano, com nome e créditos guardados`);
    ok(cartao.querySelector("[data-no-plano]").textContent.includes("de outro curso"), `${lado}: em "No seu plano" com "de outro curso"`);
    ok(eventos.some((e) => e[0] === "optativa_planejada" && e[1].origem === "outro_curso"), `${lado}: evento optativa_planejada (outro_curso)`);
    ok(doc.body.textContent.includes("6 créditos"), `${lado}: "Selecionado" conta as duas (3 + 3 créditos)`);

    // Tirar
    clique(w, botao(cartao.querySelector("[data-no-plano]"), "Tirar"));
    await espera(40);
    ok(!plano(w).includes("EQA5226") && plano(w).includes("XYZ1234"), `${lado}: "Tirar" tira só aquela do plano`);

    // Esc fecha; o quadro mostra o plano
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(40);
    ok(!doc.querySelector("[data-gaveta-optativas]"), `${lado}: Esc fecha a gaveta`);
    ok(doc.querySelector("[data-abrir-optativas]").textContent.includes("+54h no plano"), `${lado}: o quadro mostra "+54h no plano"`);

    // Trocar de aba fecha a gaveta
    clique(w, doc.querySelector("[data-abrir-optativas]"));
    await espera(40);
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);
    ok(!doc.querySelector("[data-cartao-optativas-planejar]"), `${lado}: trocar de aba fecha a gaveta do Planejar`);
  }

  // "Dá para cursar" confere a grade (11/12/2026): com um compromisso na
  // segunda o dia todo, a optativa só com turma na segunda não cabe
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const cels = (dia) => ["0820", "0910"].map((h) => `${dia}-${h}`);
    const comTurmas = {
      ...TURMAS,
      porCodigo: {
        EQA5226: [{ id: "A", celulas: cels(2), vagasTotal: 30, matriculados: 0, vagasLivres: 30 }],
        EQA5323: [{ id: "A", celulas: cels(3), vagasTotal: 30, matriculados: 0, vagasLivres: 30 }],
        EQA5561: [{ id: "A", celulas: cels(4), vagasTotal: 30, matriculados: 0, vagasLivres: 30 }],
        EQA5220: [{ id: "A", celulas: cels(5), vagasTotal: 30, matriculados: 0, vagasLivres: 30 }],
      },
    };
    const gradePrefs = { compromissos: [{ id: "c1", nome: "Estágio", dias: [2], diaTodo: true }] };
    const w = makeDom({ mobile, eventos: [], turmas: comTurmas, gradePrefs }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "2. Planejar"));
    await espera(50);
    clique(w, doc.querySelector("[data-abrir-optativas]"));
    await espera(80);
    const cartao = doc.querySelector("[data-cartao-optativas-planejar]");
    const dar = cartao.querySelector("[data-da-para-cursar]");
    const ids = linhas(dar).map((el) => el.getAttribute("data-optativa-planejar"));
    ok(!ids.includes("EQA5226") && ids.includes("EQA5323"), `${lado}: a EQA5226 (só na segunda) sai de "Dá para cursar" (${ids.join(",")})`);
    ok(dar.querySelector("[data-nao-cabem]") && dar.querySelector("[data-nao-cabem]").textContent.includes("1 optativa tem turma, mas não cabe na sua grade"),
      `${lado}: "1 optativa tem turma, mas não cabe na sua grade: veja na lista toda."`);
    clique(w, cartao.querySelector("[data-lista-toda-plano]"));
    await espera(30);
    const toda = linhas(cartao.querySelector("[data-lista-toda-plano]").parentElement);
    const e5226 = toda.find((el) => el.getAttribute("data-optativa-planejar") === "EQA5226");
    ok(e5226 && e5226.hasAttribute("data-apagada") && e5226.textContent.includes("Não cabe na sua grade: conflito com o compromisso “Estágio”") && !e5226.querySelector("button"),
      `${lado}: na lista toda, acinzentada com o motivo ("conflito com o compromisso “Estágio”")`);
  }

  console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTODOS OS TESTES PASSARAM");
  process.exit(falhas ? 1 : 0);
})();
