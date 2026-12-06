// Teste jsdom: matéria que passa a contar como feita sai do plano (achado do
// Gabriel em 06/12/2026). Antes, marcar no Histórico só tirava do plano ao
// DESMARCAR: o Planejar escondia (o cinza ganha do rosa), mas a Grade e o
// Relatório continuavam com a matéria. Contra preview/bundle.js, no celular e
// no PC, com um aluno INVENTADO de Produção (plena).
// Uso: node scripts/teste_plano_cumpridas.js  (requer jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSOS = (() => {
  const c = fs.readFileSync(path.join(__dirname, "..", "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();
const db = CURSOS.prod_plena.disciplinas;
const fase = (n) => db.filter((m) => m.fase === n && (!m.req || m.req.length === 0)).map((m) => m.id);
const [A, B] = fase(1); // duas da 1ª fase, sem pré-requisito
const C = db.filter((m) => m.fase === 1).map((m) => m.id).find((id) => id !== A && id !== B);

const MATRUFSC = {
  campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26",
  disciplinas: [A, B, C].map((id, i) => [id, "Matéria inventada", [[`0${i}201`, 72, 40, 0, 0, 40, 0, [`${2 + i}.0820-2 / S1`], ["Profa. Inventada"], null, "Normal"]]]),
};

function makeDom({ mobile, plan, feitas = [] }) {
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
  w.fetch = (url) =>
    Promise.resolve({ ok: true, json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271"] } : MATRUFSC) });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: "prod_plena", situacao: "ok", faixa: null }));
  w.localStorage.setItem("ufsc_prod_plena_done", JSON.stringify(feitas));
  w.localStorage.setItem("ufsc_prod_plena_plan", JSON.stringify(plan));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const plano = (w) => JSON.parse(w.localStorage.getItem("ufsc_prod_plena_plan") || "[]");
const naGrade = (doc, id) => !!doc.querySelector(`[data-linha-materia="${id}"]`);

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  ok(A && B && C, `três matérias da 1ª fase de Produção (${A}, ${B}, ${C})`);
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";

    // 1. Clique no Histórico numa matéria que está no plano
    const w = makeDom({ mobile, plan: [A, B] }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(120);
    ok(naGrade(doc, A) && naGrade(doc, B), `${lado}: as duas do plano estão na Grade`);
    clique(w, botao(doc, "1. Histórico"));
    await espera(60);
    const cartao = doc.querySelector(`[data-materia="${A}"]`);
    ok(cartao, `${lado}: cartão da ${A} no Histórico`);
    clique(w, cartao);
    await espera(60);
    ok(JSON.parse(w.localStorage.getItem("ufsc_prod_plena_done")).includes(A), `${lado}: ${A} marcada como feita`);
    ok(!plano(w).includes(A) && plano(w).includes(B), `${lado}: e sai do plano (a ${B} continua)`);
    clique(w, botao(doc, "3. Grade"));
    await espera(120);
    ok(!naGrade(doc, A) && naGrade(doc, B), `${lado}: a ${A} sai da Grade`);
    clique(w, botao(doc, "4. Relatório"));
    await espera(60);
    const snap = JSON.parse(w.localStorage.getItem("ufsc_prod_plena_grade_snapshot") || "null");
    ok(snap && !snap.materias.some((m) => m.codigo === A), `${lado}: e da grade montada do Relatório`);

    // 2. "Marcar a fase inteira" com matérias no plano
    clique(w, botao(doc, "1. Histórico"));
    await espera(60);
    const marcar = [...doc.querySelectorAll("button")].filter((b) => b.textContent.trim().startsWith("✓ Marcar a fase inteira"));
    clique(w, marcar[0]);
    await espera(60);
    ok(plano(w).length === 0, `${lado}: "Marcar a fase inteira" tira do plano as da fase`);

    // 3. Dados antigos: plano salvo com uma matéria que já estava feita
    const w2 = makeDom({ mobile, plan: [B, C], feitas: [B] }).window, doc2 = w2.document;
    await espera(80);
    ok(!plano(w2).includes(B) && plano(w2).includes(C), `${lado}: ao abrir, matéria já feita sai do plano salvo`);
    clique(w2, botao(doc2, "3. Grade"));
    await espera(120);
    ok(!naGrade(doc2, B) && naGrade(doc2, C), `${lado}: e não aparece na Grade`);

    // 4. Desmarcar de novo no Histórico não devolve ao plano (o aluno planeja outra vez)
    clique(w2, botao(doc2, "1. Histórico"));
    await espera(60);
    clique(w2, doc2.querySelector(`[data-materia="${B}"]`));
    await espera(60);
    ok(!JSON.parse(w2.localStorage.getItem("ufsc_prod_plena_done")).includes(B) && !plano(w2).includes(B), `${lado}: desmarcar não põe de volta no plano`);
  }
  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHAS`);
  process.exit(falhas === 0 ? 0 : 1);
})();
