// Teste jsdom do Histórico no celular, uma fase por vez (revisão do celular,
// etapa 3, 13/12/2026), contra preview/bundle.js. Aluno INVENTADO de Produção:
// fases 1 e 2 inteiras e uma matéria da 3ª.
// Uso: node scripts/teste_historico_celular.js  (requer jsdom no NODE_PATH)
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
const daFase = (f) => db.filter((m) => m.fase === f).map((m) => m.id);
const fases = [...new Set(db.filter((m) => m.fase > 0).map((m) => m.fase))].sort((a, b) => a - b);
const [f1, f2, f3, f4, f5] = [1, 2, 3, 4, 5].map(daFase);

function makeDom({ mobile, feitas = [] }) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.scrollBy = () => {};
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
const botao = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const feitas = (w) => JSON.parse(w.localStorage.getItem("ufsc_prod_plena_done") || "[]");
const secoes = (doc) => [...doc.querySelectorAll("[data-fase-hist]")];
const faseNaTela = (doc) => (secoes(doc)[0] ? Number(secoes(doc)[0].getAttribute("data-fase-hist")) : null);
const chip = (doc, f) => doc.querySelector(`[data-chip-fase-hist="${f}"]`);
const chipFeitas = (doc) => doc.querySelector("[data-chip-feitas-hist]");
const nav = (doc, qual) => doc.querySelector(`[data-nav-fase="${qual}"]`);
const cartao = (doc, id) => doc.querySelector(`[data-materia="${id}"]`);
const deslizar = async (w, doc, x0, y0, x1, y1) => {
  const alvo = secoes(doc)[0];
  const ev = (tipo, x, y) => {
    const e = new w.Event(tipo, { bubbles: true, cancelable: true });
    const toque = [{ clientX: x, clientY: y, identifier: 0, target: alvo }];
    Object.defineProperty(e, "touches", { value: tipo === "touchend" ? [] : toque });
    Object.defineProperty(e, "changedTouches", { value: toque });
    return e;
  };
  alvo.dispatchEvent(ev("touchstart", x0, y0));
  alvo.dispatchEvent(ev("touchend", x1, y1));
  await espera(30);
};

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  // ---- Celular ----
  {
    const w = makeDom({ mobile: true, feitas: [...f1, ...f2, f3[0]] }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);

    ok(doc.querySelector("[data-historico-celular]"), "celular: Histórico com a fileira de fases (sem sanfona)");
    ok(secoes(doc).length === 1 && faseNaTela(doc) === 3, `celular: uma fase por vez, abrindo na primeira com algo a marcar (${faseNaTela(doc)})`);
    ok(chipFeitas(doc) && chipFeitas(doc).textContent.trim() === "1ª–2ª ✓", `celular: as fases todas marcadas ficam no botão "1ª–2ª ✓"`);
    ok(!chip(doc, 1) && !chip(doc, 2), "celular: a 1ª e a 2ª não têm botão próprio enquanto escondidas");
    ok(chip(doc, 3) && chip(doc, 3).getAttribute("aria-current") === "true" && chip(doc, 3).textContent.includes(`1/${f3.length}`),
      `celular: o botão da 3ª está ativo e diz "1/${f3.length}"`);
    ok(chip(doc, 4) && chip(doc, 4).textContent.includes(`0/${f4.length}`), `celular: o botão da 4ª diz "0/${f4.length}"`);
    ok(chip(doc, 3).getAttribute("aria-label") === `3ª fase, 1 de ${f3.length} marcadas`, "celular: o botão de fase se explica para o leitor de tela");
    ok(cartao(doc, f3[1]) && !cartao(doc, f4[0]) && !cartao(doc, f1[0]), "celular: só os cartões da fase na tela");
    ok(secoes(doc)[0].textContent.includes(`1 de ${f3.length} marcadas`), "celular: o título da fase conta as marcadas");
    ok(!nav(doc, "anterior") && nav(doc, "proxima") && nav(doc, "proxima").textContent.trim() === "4ª fase ›",
      `celular: no fim da fase, "4ª fase ›" (sem "‹" porque a 1ª e a 2ª estão escondidas)`);

    // Marcar uma matéria pelo cartão
    clique(w, cartao(doc, f3[1]));
    await espera(40);
    ok(feitas(w).includes(f3[1]) && chip(doc, 3).textContent.includes(`2/${f3.length}`), "celular: tocar no cartão marca e o botão da fase acompanha");

    // Marcar a fase inteira: continua na 3ª (não pula sozinha)
    clique(w, botao(doc, "✓ Marcar a fase inteira"));
    await espera(40);
    ok(f3.every((id) => feitas(w).includes(id)), "celular: \"Marcar a fase inteira\" marca a fase da tela");
    ok(faseNaTela(doc) === 3 && secoes(doc)[0].textContent.includes("todas marcadas ✓"), "celular: a fase fica na tela, com \"todas marcadas ✓\"");
    ok(chip(doc, 3) && chip(doc, 3).textContent.includes("✓"), "celular: o botão da fase da tela continua, agora com ✓");
    ok(chipFeitas(doc).textContent.trim() === "1ª–3ª ✓", "celular: o botão das fases feitas passa a \"1ª–3ª ✓\"");
    ok(nav(doc, "proxima") && nav(doc, "proxima").className.split(" ").length > 1, "celular: com a fase completa, o \"4ª fase ›\" fica em destaque");

    clique(w, nav(doc, "proxima"));
    await espera(40);
    ok(faseNaTela(doc) === 4, "celular: \"4ª fase ›\" leva à 4ª");
    ok(!chip(doc, 3), "celular: a 3ª, completa, vai para o botão das feitas");
    ok(!nav(doc, "anterior") && nav(doc, "proxima").textContent.trim() === "5ª fase ›", "celular: na 4ª, só \"5ª fase ›\"");

    // Mostrar as feitas
    clique(w, chipFeitas(doc));
    await espera(30);
    ok(chipFeitas(doc).getAttribute("aria-pressed") === "true" && chip(doc, 1) && chip(doc, 2) && chip(doc, 3), "celular: tocar em \"1ª–3ª ✓\" mostra os botões da 1ª, 2ª e 3ª");
    ok(chip(doc, 1).textContent.includes("✓") && !chip(doc, 1).textContent.includes("/"), "celular: fase completa aparece com ✓, sem a conta");
    ok(nav(doc, "anterior") && nav(doc, "anterior").textContent.trim() === "‹ 3ª fase", "celular: com as feitas à mostra, aparece \"‹ 3ª fase\"");
    clique(w, chip(doc, 1));
    await espera(30);
    ok(faseNaTela(doc) === 1 && cartao(doc, f1[0]), "celular: dá para abrir uma fase já marcada e conferir");
    clique(w, cartao(doc, f1[0]));
    await espera(30);
    ok(!feitas(w).includes(f1[0]) && chip(doc, 1).textContent.includes(`${f1.length - 1}/${f1.length}`), "celular: desmarcar numa fase feita atualiza a conta");
    clique(w, chipFeitas(doc));
    await espera(30);
    ok(chip(doc, 1) && !chip(doc, 2), "celular: esconder as feitas deixa a 1ª (agora incompleta) e esconde a 2ª");
    clique(w, cartao(doc, f1[0]));
    await espera(30);
    clique(w, chip(doc, 4));
    await espera(30);
    ok(faseNaTela(doc) === 4, "celular: o botão da fase leva direto a ela");

    // Deslizar
    await deslizar(w, doc, 300, 400, 180, 410);
    ok(faseNaTela(doc) === 5, "celular: deslizar para a esquerda vai para a 5ª");
    await deslizar(w, doc, 180, 400, 300, 395);
    ok(faseNaTela(doc) === 4, "celular: deslizar para a direita volta para a 4ª");
    await deslizar(w, doc, 10, 400, 200, 400);
    ok(faseNaTela(doc) === 4, "celular: deslizar a partir da borda da tela não troca de fase (é o voltar do navegador)");
    await deslizar(w, doc, 300, 400, 220, 470);
    ok(faseNaTela(doc) === 4, "celular: gesto na diagonal (rolando) não troca de fase");
    await deslizar(w, doc, 300, 400, 270, 402);
    ok(faseNaTela(doc) === 4, "celular: gesto curto não troca de fase");
    await deslizar(w, doc, 180, 400, 300, 400);
    ok(faseNaTela(doc) === 4, "celular: na primeira fase da fileira, deslizar para trás não faz nada");

    // Sair e voltar: abre de novo na primeira com algo a marcar
    clique(w, chip(doc, 5));
    await espera(30);
    clique(w, botao(doc, "2. Planejar"));
    await espera(40);
    ok(!doc.querySelector("[data-historico-celular]"), "celular: a fileira do Histórico não aparece no Planejar");
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);
    ok(faseNaTela(doc) === 4, "celular: ao voltar à aba, abre na primeira fase com algo a marcar");
    ok(!doc.querySelector("[data-fase-hist] [data-selo-horas]"), "celular: sem selo de horas no Histórico");
  }

  // Sem nada marcado: abre na 1ª, sem o botão das feitas
  {
    const w = makeDom({ mobile: true, feitas: [] }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);
    ok(faseNaTela(doc) === 1 && !chipFeitas(doc), "celular, calouro: abre na 1ª e não há botão de fases feitas");
    ok(doc.querySelectorAll("[data-chip-fase-hist]").length === fases.length, `celular, calouro: um botão por fase (${fases.length})`);
  }

  // Tudo marcado: mostra a última fase, sem quebrar
  {
    const todas = db.filter((m) => m.fase > 0).map((m) => m.id);
    const w = makeDom({ mobile: true, feitas: todas }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);
    ok(faseNaTela(doc) === fases[fases.length - 1] && secoes(doc)[0].textContent.includes("todas marcadas ✓"),
      "celular, tudo marcado: mostra a última fase, com \"todas marcadas ✓\"");
    ok(chipFeitas(doc) && chipFeitas(doc).textContent.includes("✓"), "celular, tudo marcado: as outras ficam no botão das feitas");
  }

  // ---- PC: sem mudança ----
  {
    const w = makeDom({ mobile: false, feitas: [...f1, ...f2, f3[0]] }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);
    ok(!doc.querySelector("[data-historico-celular]") && !chipFeitas(doc), "PC: continua com as colunas por fase");
    ok(cartao(doc, f1[0]) && cartao(doc, f5[0]), "PC: todas as fases na tela");
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
  process.exit(falhas === 0 ? 0 : 1);
})().catch((e) => {
  console.error("ERRO:", e);
  process.exit(2);
});
