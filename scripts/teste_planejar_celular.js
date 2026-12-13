// Teste jsdom do Planejar no celular (revisão do celular, etapa 2, 13/12/2026;
// rascunho https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr), contra
// preview/bundle.js. Aluno INVENTADO de Mecânica 2025.1 que fez as fases 1 a 4
// e tem EEL5113, EMC5110 e EMC5202 no plano (o exemplo do rascunho):
// - topo numa linha ("N créditos · mín 13 · máx 29" + "✨ Sugerir")
// - fileira de fases: "1ª–4ª ✓" esconde/mostra as fases feitas; as outras pulam
// - cartão diz "✓ no plano" e "trancada"; sem azul, sem legenda de cores
// - tocar numa liberada abre a folha: "Ela destrava" (fase, "também pede X
//   (feita)", "essas 2 atrasam junto"), "Precisa antes", "Pôr no plano"
// - tocar numa do plano: "Tirar do plano"; na trancada, a explicação de sempre
// - rodapé "Seu plano: N matérias" (abre a lista, "Tirar") + "Grade →"
// - no PC nada muda
// Uso: node scripts/teste_planejar_celular.js (jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const { TextEncoder, TextDecoder } = require("util");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSO = "mec_novo";

const CURSOS = (() => {
  const c = fs.readFileSync(path.join(__dirname, "..", "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();
const DB = CURSOS[CURSO].disciplinas;
const FEITAS = DB.filter((m) => m.fase >= 1 && m.fase <= 4).map((m) => m.id);
const PLANO = ["EEL5113", "EMC5110", "EMC5202"];

function makeDom(mobile) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.__pulou = [];
  w.HTMLElement.prototype.scrollIntoView = function () {
    w.__pulou.push(this.id);
  };
  w.matchMedia = (q) => ({
    matches: q.includes("max-width") ? mobile : q.includes("coarse") ? mobile : false,
    media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  });
  w.fetch = () => Promise.reject(new Error("sem rede no teste"));
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(FEITAS));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(PLANO));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => raiz && [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const ls = (w, k) => JSON.parse(w.localStorage.getItem(k) || "null");
const card = (doc, id) => doc.querySelector(`[data-materia="${id}"]`);
const esc = (w) => w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));

let falhas = 0;
let total = 0;
const ok = (cond, msg) => {
  total++;
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};

(async () => {
  // ===== Celular =====
  {
    const w = makeDom(true).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "2. Planejar"));
    await espera(120);

    // --- Topo numa linha --------------------------------------------------------
    const topo = doc.querySelector("[data-topo-planejar-celular]");
    ok(topo && /\d+ créditos · mín 13 · máx 29/.test(topo.textContent.replace(/\s+/g, " ")) && botao(topo, "✨ Sugerir"),
      `topo numa linha: créditos, mín 13, máx 29 e "✨ Sugerir" ("${topo && topo.textContent}")`);
    ok(!doc.body.textContent.includes("Selecionado") && !doc.body.textContent.includes("Mín:"), "sem o quadro grande de antes (Selecionado / Limites)");

    // --- Fileira de fases -------------------------------------------------------
    const chips = [...doc.querySelectorAll("[data-fileira-fases] button")].map((b) => b.textContent.trim());
    ok(chips[0] === "1ª–4ª ✓" && chips.slice(1).join() === "5ª,6ª,7ª,8ª,9ª,10ª", `fileira: "1ª–4ª ✓" e depois 5ª a 10ª (${chips})`);
    ok(!doc.querySelector('[data-fase-planejar="1"]') && doc.querySelector('[data-fase-planejar="5"]'), "as fases 1 a 4 (todas feitas) ficam escondidas");
    ok(![...doc.querySelectorAll("button")].some((b) => /^\dª Fase/.test(b.textContent.trim())), "sem sanfona (nenhum botão “5ª Fase … ▼”)");
    const t5 = doc.querySelector('[data-fase-planejar="5"] h3').textContent;
    ok(t5.includes("5ª fase") && t5.includes("3 no plano") && /\d+ liberadas?/.test(t5), `título da fase com o resumo ("${t5}")`);
    clique(w, botao(doc.querySelector("[data-fileira-fases]"), "7ª"));
    ok(w.__pulou.includes("fase-planejar-7"), "tocar em 7ª pula para a 7ª fase");
    clique(w, doc.querySelector("[data-chip-feitas]"));
    await espera(40);
    ok(doc.querySelector('[data-fase-planejar="1"]') && doc.querySelector("[data-chip-feitas]").getAttribute("aria-pressed") === "true",
      "tocar em “1ª–4ª ✓” mostra as fases feitas");
    clique(w, doc.querySelector("[data-chip-feitas]"));
    await espera(40);
    ok(!doc.querySelector('[data-fase-planejar="1"]'), "e de novo esconde");

    // --- Cartões e legenda ------------------------------------------------------
    ok(card(doc, "EEL5113").textContent.includes("✓ no plano"), "a do plano diz “✓ no plano”");
    ok(card(doc, "EMC5404").textContent.includes("trancada") && card(doc, "EMC5404").hasAttribute("data-trancada"), "a trancada diz “trancada”");
    ok(!doc.body.textContent.includes("CONFIRMADO (Rosa)") && !doc.body.textContent.includes("Simular"), "sem a legenda de cores e sem o azul");

    // --- Folha da matéria liberada ---------------------------------------------
    clique(w, card(doc, "EMC5361"));
    await espera(50);
    let f = doc.querySelector('[data-folha-materia="EMC5361"]');
    ok(f && f.getAttribute("role") === "dialog" && f.parentElement === doc.body, "tocar numa liberada abre a folha (diálogo no <body>)");
    ok(f && f.textContent.includes("EMC5361 · 5ª fase · 4 créditos") && f.querySelector("h2").textContent === "Dinâmica de Corpos Rígidos" && f.textContent.includes("Liberada para você"),
      "título: código, fase, créditos, nome e “Liberada para você”");
    const destrava = f ? f.querySelector("[data-ela-destrava]").textContent : "";
    ok(destrava.includes("EMC5505") && destrava.includes("Mecanismos") && destrava.includes("6ª fase"), "“Ela destrava”: EMC5505, 6ª fase");
    ok(destrava.includes("EMC5600") && destrava.includes("também pede EMC5807 (feita)"), "e a EMC5600, que também pede a EMC5807 (feita)");
    ok(/Se ela ficar para depois, essas \d+ atrasam junto/.test(destrava), `“Se ela ficar para depois, essas N atrasam junto” ("${destrava.slice(-80)}")`);
    const precisa = f ? f.querySelector("[data-precisa-antes]").textContent : "";
    ok(precisa.includes("✓ FSC5101") && precisa.includes("✓ MTM3120"), "“Precisa antes”: ✓ FSC5101 e ✓ MTM3120");
    ok(card(doc, "EMC5361").style.background !== "rgb(59, 130, 246)" && !ls(w, `ufsc_${CURSO}_plan`).includes("EMC5361"), "tocar não põe no plano nem pinta de azul");
    clique(w, botao(f, "Pôr no plano"));
    await espera(60);
    ok(ls(w, `ufsc_${CURSO}_plan`).includes("EMC5361") && !doc.querySelector("[data-folha-materia]"), "“Pôr no plano” põe e fecha a folha");
    ok(card(doc, "EMC5361").textContent.includes("✓ no plano"), "e o cartão passa a dizer “✓ no plano”");

    // Do plano: "Tirar do plano"
    clique(w, card(doc, "EMC5361"));
    await espera(50);
    f = doc.querySelector('[data-folha-materia="EMC5361"]');
    ok(f && f.textContent.includes("✓ No seu plano") && botao(f, "Tirar do plano"), "tocar numa do plano: “✓ No seu plano” e “Tirar do plano”");
    clique(w, botao(f, "Tirar do plano"));
    await espera(60);
    ok(!ls(w, `ufsc_${CURSO}_plan`).includes("EMC5361") && !doc.querySelector("[data-folha-materia]"), "“Tirar do plano” tira e fecha");

    // "Agora não" e Esc
    clique(w, card(doc, "EMC5407"));
    await espera(40);
    clique(w, botao(doc.querySelector("[data-folha-materia]"), "Agora não"));
    await espera(40);
    ok(!doc.querySelector("[data-folha-materia]") && !ls(w, `ufsc_${CURSO}_plan`).includes("EMC5407"), "“Agora não” fecha sem pôr");
    clique(w, card(doc, "EMC5407"));
    await espera(40);
    esc(w);
    await espera(40);
    ok(!doc.querySelector("[data-folha-materia]"), "Esc fecha");

    // Sem pré-requisito
    clique(w, card(doc, "EPS5229"));
    await espera(40);
    f = doc.querySelector('[data-folha-materia="EPS5229"]');
    if (f) {
      ok(f.querySelector("[data-precisa-antes]").textContent.includes("1500h de curso"), "pré-requisito de horas aparece em “Precisa antes”");
      esc(w);
      await espera(30);
    } else ok(doc.querySelector("[data-explica-trancada]"), "EPS5229 trancada por horas abre a explicação de sempre");
    if (doc.querySelector("[data-explica-trancada]")) {
      esc(w);
      await espera(30);
    }

    // Trancada: a explicação de sempre (escolha do Gabriel)
    clique(w, card(doc, "EMC5404"));
    await espera(50);
    ok(doc.querySelector("[data-explica-trancada]") && !doc.querySelector("[data-folha-materia]"), "tocar numa trancada abre a explicação de sempre, não a folha nova");
    esc(w);
    await espera(40);

    // --- Rodapé "Seu plano" ------------------------------------------------------
    const rod = doc.querySelector("[data-rodape-plano]");
    ok(rod && rod.textContent.includes("Seu plano: 3 matérias") && rod.textContent.includes("EEL5113, EMC5110, EMC5202") && botao(rod, "Grade →"),
      `rodapé fixo: "Seu plano: 3 matérias", os códigos e "Grade →" ("${rod && rod.textContent}")`);
    const css = fs.readFileSync(path.join(__dirname, "..", "src", "PlanejarCelular.module.css"), "utf8");
    ok(/\.rodape\s*\{[^}]*position:\s*fixed[^}]*bottom:\s*0/.test(css), "rodapé: position fixed embaixo (no CSS)");
    ok(!botao(doc, "Montar a Grade de Horários"), "sem o botão grande “Montar a Grade de Horários →” no fim (o rodapé faz isso)");
    clique(w, rod.querySelector("button"));
    await espera(50);
    const fp = doc.querySelector("[data-folha-plano]");
    ok(fp && fp.querySelectorAll("[data-item-plano]").length === 3, "tocar abre a lista do plano (3 matérias)");
    clique(w, botao(fp.querySelector('[data-item-plano="EMC5202"]'), "Tirar"));
    await espera(50);
    ok(!ls(w, `ufsc_${CURSO}_plan`).includes("EMC5202") && doc.querySelectorAll("[data-folha-plano] [data-item-plano]").length === 2, "“Tirar” na lista tira do plano");
    ok(doc.querySelector("[data-rodape-plano]").textContent.includes("Seu plano: 2 matérias"), "e o rodapé conta 2");
    clique(w, botao(doc.querySelector("[data-folha-plano]"), "Montar a grade"));
    await espera(120);
    ok(!doc.querySelector("[data-folha-plano]") && !doc.querySelector("[data-rodape-plano]") && doc.body.textContent.includes("Grade"), "“Montar a grade →” vai para a Grade");
  }

  // ===== PC: nada muda =====
  {
    const w = makeDom(false).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "2. Planejar"));
    await espera(120);
    ok(doc.body.textContent.includes("Selecionado") && doc.body.textContent.includes("Mín: 13") && !doc.querySelector("[data-topo-planejar-celular]"), "PC: o quadro do topo de sempre");
    ok(doc.body.textContent.includes("CONFIRMADO (Rosa)") && !doc.querySelector("[data-rodape-plano]") && !doc.querySelector("[data-fileira-fases]"), "PC: legenda de cores, sem rodapé “Seu plano” nem fileira de fases");
    clique(w, card(doc, "EMC5361"));
    await espera(50);
    ok(ls(w, `ufsc_${CURSO}_plan`).includes("EMC5361") && !doc.querySelector("[data-folha-materia]"), "PC: clicar põe no plano direto, sem folha");
    ok(!card(doc, "EMC5361").textContent.includes("✓ no plano"), "PC: o cartão não ganha o texto do celular");
  }

  console.log(falhas === 0 ? `\nTODOS OS TESTES PASSARAM (${total})` : `\n${falhas} FALHAS de ${total}`);
  process.exit(falhas === 0 ? 0 : 1);
})();
