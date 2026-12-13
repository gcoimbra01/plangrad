// Teste jsdom do botão "Marcar a fase inteira" da aba Histórico, contra
// preview/bundle.js, no celular e no PC.
// Uso: node scripts/teste_marcar_fase.js  (requer jsdom no NODE_PATH)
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
const fase1 = db.filter((m) => m.fase === 1).map((m) => m.id);
const umaDaFase2 = db.find((m) => m.fase === 2).id;

function makeDom({ mobile, feitas = [] }) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.matchMedia = (q) => ({
    matches: q.includes("max-width") ? mobile : q.includes("coarse") ? mobile : false,
    media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  });
  w.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({ semesters: ["20271"], disciplinas: [] }) });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: "prod_plena", situacao: "ok", faixa: null }));
  w.localStorage.setItem("ufsc_prod_plena_done", JSON.stringify(feitas));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botoes = (doc, txt) => [...doc.querySelectorAll("button")].filter((b) => b.textContent.trim().startsWith(txt));
const feitas = (w) => JSON.parse(w.localStorage.getItem("ufsc_prod_plena_done") || "[]");
const mesmas = (a, b) => [...a].sort().join() === [...b].sort().join();

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    // Uma matéria da 1ª fase e uma da 2ª já marcadas à mão
    const w = makeDom({ mobile, feitas: [fase1[0], umaDaFase2] }).window, doc = w.document;
    await espera(60);
    clique(w, botoes(doc, "1. Histórico")[0]);
    await espera(40);
    const marcar = botoes(doc, "✓ Marcar a fase inteira");
    ok(marcar.length >= 1, `${lado}: botão "Marcar a fase inteira" no Histórico (${marcar.length})`);
    if (!mobile) ok(marcar.length >= 9, `${lado}: um botão por fase, nas colunas`);
    if (mobile) ok(doc.body.textContent.includes("1 de 7 marcadas"), `${lado}: 1ª fase começa com 1 de 7`);

    clique(w, marcar[0]);
    await espera(40);
    ok(fase1.every((id) => feitas(w).includes(id)) && feitas(w).includes(umaDaFase2) && feitas(w).length === fase1.length + 1,
      `${lado}: marcou as ${fase1.length} da 1ª fase, sem mexer na da 2ª`);
    if (mobile) ok(doc.body.textContent.includes("todas marcadas ✓"), `${lado}: 1ª fase com 7 de 7`);
    const desmarcar = botoes(doc, "Desmarcar a fase");
    ok(desmarcar.length === 1, `${lado}: com a fase toda marcada, o botão vira "Desmarcar a fase"`);

    clique(w, desmarcar[0]);
    await espera(40);
    ok(mesmas(feitas(w), [umaDaFase2]), `${lado}: desmarcar a fase tira só as da 1ª fase (a da 2ª continua)`);
    ok(botoes(doc, "Desmarcar a fase").length === 0, `${lado}: o botão volta a ser "Marcar a fase inteira"`);

    // No Planejar não aparece (lá o clique planeja, não marca o histórico)
    clique(w, botoes(doc, "2. Planejar")[0]);
    await espera(40);
    ok(botoes(doc, "✓ Marcar a fase inteira").length === 0 && botoes(doc, "Desmarcar a fase").length === 0,
      `${lado}: o botão não aparece no Planejar`);
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
  process.exit(falhas === 0 ? 0 : 1);
})().catch((e) => {
  console.error("ERRO:", e);
  process.exit(2);
});
