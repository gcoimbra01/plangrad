// Teste jsdom das equivalências na tela, contra preview/bundle.js, no celular e no PC:
// - Automação: a DAS5332 some; a EAS5332 mostra "Equivalente (DAS5332)", em
//   negrito quando foi cumprida por ela; clicar desmarca o código que cumpria.
// - Elétrica: a 9ª fase junta os estágios em "Estágio: 1 longo ou 2 curtos";
//   "Marcar a fase inteira" não escolhe o caminho; a faixa "Falta" acompanha.
// - Eletrônica: pré-requisito nos dois sentidos (EEL7013 destrava a EEL7093) e
//   o estágio, que está na seção de optativas, marcado na gaveta.
// - Gaveta: matéria de fora que vale por uma obrigatória (EEL7521 → EEL7522).
// Alunos INVENTADOS. Uso: node scripts/teste_equivalencias_tela.js (jsdom no NODE_PATH)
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

function makeDom({ mobile, curso, feitas = [] }) {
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
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: curso, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${curso}_done`, JSON.stringify(feitas));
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
const salvas = (w, curso) => JSON.parse(w.localStorage.getItem(`ufsc_${curso}_done`) || "[]");
const cartao = (doc, id) => doc.querySelector(`[data-materia="${id}"]`);
const faixa = (doc) => (doc.querySelector("[data-faixa-falta]") || { textContent: "" }).textContent;
// Celular, Histórico (13/12): uma fase por vez, escolhida na fileira de fases
// (as fases já todas marcadas ficam no botão "1ª–4ª ✓"). No Planejar do
// celular todas as fases aparecem, então não há o que abrir.
const abrirFase = async (w, doc, mobile, f) => {
  if (!mobile || !doc.querySelector("[data-historico-celular]")) return;
  let chip = doc.querySelector(`[data-chip-fase-hist="${f}"]`);
  const feitas = doc.querySelector("[data-chip-feitas-hist]");
  if (!chip && feitas && feitas.getAttribute("aria-pressed") !== "true") {
    clique(w, feitas);
    await espera(20);
    chip = doc.querySelector(`[data-chip-fase-hist="${f}"]`);
  }
  if (chip && chip.getAttribute("aria-current") !== "true") clique(w, chip);
  await espera(30);
};
const obrigatorias = (k) => CURSOS[k].disciplinas.filter((m) => m.tipo === "obrigatoria" && m.fase > 0).length;

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";

    // ===== Automação: gêmeas =====
    {
      const w = makeDom({ mobile, curso: "automacao", feitas: ["DAS5332", "EEL5105"] }).window, doc = w.document;
      await espera(60);
      clique(w, botao(doc, "1. Histórico"));
      await espera(40);
      await abrirFase(w, doc, mobile, 3);
      ok(!cartao(doc, "DAS5332"), `Automação (${lado}): o cartão da DAS5332 não aparece`);
      const eas = () => cartao(doc, "EAS5332");
      ok(eas() && eas().querySelector('[data-equivalente="usada"]') && eas().textContent.includes("Equivalente (DAS5332)"),
        `Automação (${lado}): a EAS5332 mostra "Equivalente (DAS5332)" em negrito`);
      ok(eas() && /229, 231, 235|#e5e7eb/i.test(eas().style.background), `Automação (${lado}): e fica cinza (cumprida)`);
      const cinzaClaro = (el) => el && /107, 114, 128|#6b7280/i.test(el.style.color);
      const codigoEas = () => eas() && eas().querySelector("[data-pela-equivalente]");
      ok(cinzaClaro(codigoEas()) && cinzaClaro(codigoEas().nextElementSibling),
        `Automação (${lado}): código e nome da EAS5332 em cinza mais claro, para o "Equivalente (DAS5332)" se destacar`);
      // Faixa: obrigatórias contadas uma vez só (DAS5332/EAS5332 e DAS5142/EAS5142 são uma vaga cada)
      const esperado = obrigatorias("automacao") - 2 - 2; // menos as 2 gêmeas e as 2 cumpridas (EEL5105, EAS5332)
      ok(faixa(doc).includes(`${esperado} obrigatórias`), `Automação (${lado}): a faixa conta ${esperado} obrigatórias (achei "${faixa(doc).slice(0, 60)}")`);

      clique(w, eas());
      await espera(30);
      ok(!salvas(w, "automacao").includes("DAS5332") && !salvas(w, "automacao").includes("EAS5332"), `Automação (${lado}): clicar desmarca a DAS5332, que a cumpria`);
      ok(eas().querySelector('[data-equivalente="gemea"]') && eas().textContent.includes("Equivalente (DAS5332)"),
        `Automação (${lado}): desmarcada, a etiqueta continua, sem negrito`);
      ok(!codigoEas(), `Automação (${lado}): e o código e o nome voltam à cor normal`);
      clique(w, eas());
      await espera(30);
      ok(salvas(w, "automacao").includes("EAS5332") && eas().querySelector('[data-equivalente="gemea"]'),
        `Automação (${lado}): marcar de novo salva a EAS5332 (etiqueta normal)`);
      ok(!codigoEas(), `Automação (${lado}): cumprida por ela mesma, sem o cinza claro`);
    }

    // ===== Elétrica: estágio 1 longo ou 2 curtos =====
    {
      const w = makeDom({ mobile, curso: "eletrica", feitas: [] }).window, doc = w.document;
      await espera(60);
      clique(w, botao(doc, "1. Histórico"));
      await espera(40);
      await abrirFase(w, doc, mobile, 9);
      const grupo = () => doc.querySelector("[data-grupo-estagio]");
      const situacao = () => (doc.querySelector("[data-situacao-estagio]") || { textContent: "" }).textContent;
      ok(grupo() && grupo().textContent.includes("Estágio: 1 longo ou 2 curtos"), `Elétrica (${lado}): caixa "Estágio: 1 longo ou 2 curtos" na 9ª fase`);
      ok(["EEL7830", "EEL7871", "EEL7872"].every((id) => grupo() && grupo().contains(cartao(doc, id))), `Elétrica (${lado}): os três estágios dentro da caixa`);
      ok(situacao() === "Falta: 1 longo ou 2 curtos", `Elétrica (${lado}): "${situacao()}"`);
      ok(/estágio/.test(faixa(doc)), `Elétrica (${lado}): a faixa fala de estágio`);

      clique(w, cartao(doc, "EEL7830"));
      await espera(30);
      ok(situacao() === "Falta: Curto II (ou o Longo)", `Elétrica (${lado}): depois do Curto I, "${situacao()}"`);
      clique(w, cartao(doc, "EEL7830"));
      await espera(30);

      clique(w, cartao(doc, "EEL7872"));
      await espera(30);
      ok(situacao() === "✓ Estágio cumprido", `Elétrica (${lado}): fez o Longo, "${situacao()}"`);
      ok(["EEL7830", "EEL7871"].every((id) => cartao(doc, id).querySelector("[data-nao-precisa]") && cartao(doc, id).textContent.includes("Não precisa: fez o Longo")),
        `Elétrica (${lado}): os curtos dizem "Não precisa: fez o Longo"`);
      ok(!/estágio/.test(faixa(doc)), `Elétrica (${lado}): a faixa não fala mais de estágio`);
      clique(w, cartao(doc, "EEL7872"));
      await espera(30);

      // Marcar a fase inteira não escolhe o caminho do estágio
      const marcar9 = mobile
        ? [...doc.querySelectorAll("button")].filter((b) => b.textContent.includes("Marcar a fase inteira")).pop()
        : grupo().parentElement.querySelector("button");
      clique(w, marcar9);
      await espera(30);
      ok(salvas(w, "eletrica").includes("EEL7889") && !["EEL7830", "EEL7871", "EEL7872"].some((id) => salvas(w, "eletrica").includes(id)),
        `Elétrica (${lado}): "Marcar a fase inteira" marca a 9ª fase sem os estágios`);
      ok(situacao() === "Falta: 1 longo ou 2 curtos", `Elétrica (${lado}): o estágio continua pedindo a escolha`);
    }

    // ===== Eletrônica: pré-requisito nos dois sentidos + estágio na gaveta =====
    {
      const w = makeDom({ mobile, curso: "eletronica", feitas: ["EEL7013", "FSC5113", "MTM3131"] }).window, doc = w.document;
      await espera(60);
      clique(w, botao(doc, "1. Histórico"));
      await espera(40);
      await abrirFase(w, doc, mobile, 1);
      ok(!cartao(doc, "EEL7013") && cartao(doc, "EEL7091") && cartao(doc, "EEL7091").textContent.includes("Equivalente (EEL7013)"),
        `Eletrônica (${lado}): a EEL7091 aparece cumprida pela EEL7013`);
      clique(w, botao(doc, "2. Planejar"));
      await espera(40);
      const fase93 = CURSOS.eletronica.disciplinas.find((m) => m.id === "EEL7093").fase;
      await abrirFase(w, doc, mobile, fase93);
      const eel7093 = cartao(doc, "EEL7093");
      ok(eel7093 && /2px solid/.test(eel7093.style.border), `Eletrônica (${lado}): a EEL7093 fica liberada (verde) no Planejar`);

      clique(w, botao(doc, "1. Histórico"));
      await espera(40);
      clique(w, doc.querySelector("[data-abrir-optativas]"));
      await espera(40);
      const gaveta = () => doc.querySelector("[data-gaveta-optativas]");
      const reqBotao = [...gaveta().querySelectorAll("button")].find((b) => b.textContent.includes("Outros requisitos"));
      clique(w, reqBotao);
      await espera(30);
      const grupo = gaveta().querySelector("[data-grupo-estagio]");
      ok(grupo && grupo.textContent.includes("Estágio: 1 longo ou 2 curtos"), `Eletrônica (${lado}): o estágio aparece na gaveta, com os caminhos`);
      ok(![...gaveta().querySelectorAll("h3")].some((h) => h.textContent.includes("Estágio (outras formas)")), `Eletrônica (${lado}): e não como "Estágio (outras formas)"`);
      const longo = [...grupo.querySelectorAll("[data-atividade]")].find((b) => b.textContent.includes("EEL7903"));
      clique(w, longo);
      await espera(30);
      ok(salvas(w, "eletronica").includes("EEL7903"), `Eletrônica (${lado}): marcar o Longo na gaveta salva a EEL7903`);
      ok(gaveta().querySelector("[data-situacao-estagio]").textContent === "✓ Estágio cumprido", `Eletrônica (${lado}): "✓ Estágio cumprido"`);
    }

    // ===== Gaveta: matéria de fora que vale por uma obrigatória =====
    {
      const w = makeDom({ mobile, curso: "eletrica", feitas: [] }).window, doc = w.document;
      await espera(60);
      clique(w, botao(doc, "1. Histórico"));
      await espera(40);
      clique(w, doc.querySelector("[data-abrir-optativas]"));
      await espera(40);
      digitar(w, doc.querySelector("[data-busca-optativa]"), "EEL7521");
      await espera(60);
      const achado = [...doc.querySelectorAll("[data-achado-lista]")].find((a) => a.textContent.includes("EEL7521"));
      ok(achado && achado.textContent.includes("Vale pela EEL7522") && achado.textContent.includes("obrigatória da 6ª fase"),
        `gaveta (${lado}): a EEL7521 aparece "vale pela EEL7522, obrigatória da 6ª fase"`);
      clique(w, [...achado.querySelectorAll("button")].find((b) => b.textContent.includes("Já fiz")));
      await espera(40);
      ok(salvas(w, "eletrica").join() === "EEL7521", `gaveta (${lado}): salva a EEL7521`);
      ok(doc.querySelector("[data-abrir-optativas]").textContent.includes("0h"), `gaveta (${lado}): não conta como horas de optativa`);
      clique(w, [...doc.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === "Fechar as optativas"));
      await espera(30);
      await abrirFase(w, doc, mobile, 6);
      const eel7522 = cartao(doc, "EEL7522");
      ok(eel7522 && eel7522.querySelector('[data-equivalente="usada"]') && eel7522.textContent.includes("Equivalente (EEL7521)"),
        `gaveta (${lado}): a EEL7522 fica cumprida, "Equivalente (EEL7521)" em negrito`);
    }
  }
  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
  process.exit(falhas === 0 ? 0 : 1);
})();
