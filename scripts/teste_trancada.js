// Pré-requisito de horas e "por que está trancada" no Planejar (06/12):
// lógica pura de src/porQueTrancada.js com o database real, e, em jsdom no
// celular e no PC, o selo "Faltam Nh de curso" com barrinha, a folha (celular)
// e a janelinha (PC) ao tocar/clicar numa trancada, e as optativas de outros
// cursos somando nas horas. Aluno INVENTADO de Engenharia de Alimentos.
// Uso: NODE_PATH=<jsdom> node scripts/teste_trancada.js
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const CURSOS = (() => {
  const c = fs.readFileSync(path.join(__dirname, "..", "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();

// A lógica pura, carregada sem bundler (ESM → função)
const L = (() => {
  const src = fs.readFileSync(path.join(__dirname, "..", "src", "porQueTrancada.js"), "utf8")
    .replace(/^export (const|function) /gm, "$1 ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src + ";__x = { HORAS_POR_CREDITO, horasDeCurso, faltaDeHoras, textoSelo, porQueTrancada, textoRodapeHoras };", ctx);
  return ctx.__x;
})();

const db = CURSOS.alimentos.disciplinas;
const porId = Object.fromEntries(db.map((m) => [m.id, m]));
const EPS5211 = porId.EPS5211; // 7ª fase, pede 2000h, sem pré-requisito de matéria
const EQA5417 = porId.EQA5417; // pede EQA5342 e EQA5416 (6ª fase)

// ===== Lógica pura =====
ok(EPS5211 && EPS5211.reqHoras === 2000 && EPS5211.req.length === 0, "database: EPS5211 (Alimentos) pede 2000h e nenhuma matéria");
ok(L.horasDeCurso(103) === 1854 && L.horasDeCurso(100, 54) === 1854, "horas: créditos × 18 + horas de outros cursos que contam");
ok(L.faltaDeHoras(EPS5211, 1854) === 146 && L.faltaDeHoras(EPS5211, 2000) === 0, "horas: faltam 146h com 1854h; nada com 2000h");
ok(L.textoSelo(146) === "Faltam 146h de curso", "selo: \"Faltam 146h de curso\"");
ok(L.textoRodapeHoras(EPS5211, 1854) === "EPS5211 pede 2000h de curso. Você tem 1854h: faltam 146h." && L.textoRodapeHoras(EPS5211, 2100) === "",
  "rodapé do PC: a conta inteira; vazio quando não falta");

const nada = () => false;
let r = L.porQueTrancada({ materia: EPS5211, horasFeitas: 1854, horasPlano: 198, codigoOk: nada, porId });
ok(r.motivo === "horas" && r.horas.falta === 146 && r.horas.liberaComPlano === true && r.faltam.length === 0,
  "por quê: EPS5211 só por horas; com o plano (198h) libera no semestre seguinte");
r = L.porQueTrancada({ materia: EPS5211, horasFeitas: 1854, horasPlano: 72, codigoOk: nada, porId });
ok(r.horas.liberaComPlano === false, "por quê: com um plano de 72h, não diz que libera");
r = L.porQueTrancada({ materia: EPS5211, horasFeitas: 1854, horasPlano: 0, codigoOk: nada, porId });
ok(r.horas.liberaComPlano === false, "por quê: sem plano, não diz que libera");

r = L.porQueTrancada({ materia: EQA5417, horasFeitas: 1854, codigoOk: nada, porId, plano: ["EQA5342", "EQA5416"] });
ok(r.motivo === "materias" && r.horas === null && r.faltam.map((m) => m.id).join() === "EQA5342,EQA5416" &&
  r.faltam.every((m) => m.noPlano && m.fase === 6 && m.nome), "por quê: EQA5417 → faltam EQA5342 e EQA5416 (6ª fase), as duas no plano");
r = L.porQueTrancada({ materia: EQA5417, horasFeitas: 1854, codigoOk: (c) => c === "EQA5342", porId, plano: [] });
ok(r.faltam.map((m) => m.id).join() === "EQA5416" && !r.faltam[0].noPlano, "por quê: só lista o que ainda falta");

// Grupos "ou": mostra o caminho com menos matérias faltando
const EQA5341 = porId.EQA5341; // (EQA5318 e MTM3102) ou (EQA5318 e MTM3120)
r = L.porQueTrancada({ materia: EQA5341, horasFeitas: 0, codigoOk: (c) => c === "EQA5318", porId });
ok(r.faltam.map((m) => m.id).join() === "MTM3102" && r.outrosCaminhos === 1, "por quê: de dois caminhos, o primeiro mais curto (MTM3102) e avisa que há outro");
r = L.porQueTrancada({ materia: EQA5341, horasFeitas: 0, codigoOk: (c) => c === "EQA5318" || c === "MTM3120", porId });
ok(r.motivo === null && r.faltam.length === 0, "por quê: um caminho inteiro cumprido = nada falta");

// Horas e matérias juntas (procura no database uma que peça as duas coisas)
let ambos = null;
for (const k of Object.keys(CURSOS)) {
  const m = CURSOS[k].disciplinas.find((d) => d.reqHoras > 0 && d.req.length > 0);
  if (m) { ambos = { k, m }; break; }
}
if (ambos) {
  const pid = Object.fromEntries(CURSOS[ambos.k].disciplinas.map((d) => [d.id, d]));
  r = L.porQueTrancada({ materia: ambos.m, horasFeitas: 0, codigoOk: nada, porId: pid });
  ok(r.motivo === "ambos" && r.horas && r.faltam.length > 0, `por quê: ${ambos.m.id} (${ambos.k}) pede horas e matérias → motivo "ambos"`);
}

// ===== Tela =====
// Aluno inventado: obrigatórias das fases 1 a 6, na ordem, até 109–111 créditos
// (1962h a 1998h): a EPS5211 (2000h) fica trancada só por horas, e uma optativa
// de outro curso (54h, Alimentos aceita até 54h) já libera.
// Fora as gêmeas (a mesma vaga listada duas vezes conta uma vez só; em Alimentos, a GMT5617)
const idsDb = new Set(db.map((d) => d.id));
const gemeas = new Set();
for (const d of db)
  for (const g of d.equivalentes || [])
    if (g.length === 1 && idsDb.has(g[0])) { gemeas.add(d.id); gemeas.add(g[0]); }
const feitas = [];
let cred = 0;
for (const m of db.filter((d) => d.tipo === "obrigatoria" && d.fase >= 1 && d.fase <= 6 && !gemeas.has(d.id) && !["EQA5342", "EQA5416"].includes(d.id))) {
  if (cred + m.cred > 111) continue;
  feitas.push(m.id);
  cred += m.cred;
}
const horas = cred * 18;
ok(cred >= 109 && cred <= 111, `aluno inventado: ${feitas.length} matérias, ${cred} créditos (${horas}h)`);
const faltaEPS = 2000 - horas;

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
function makeDom({ mobile, done = feitas, plan = [], livres = null, eventos = null }) {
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
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: "alimentos", situacao: "ok", faixa: null }));
  w.localStorage.setItem("ufsc_alimentos_done", JSON.stringify(done));
  w.localStorage.setItem("ufsc_alimentos_plan", JSON.stringify(plan));
  if (livres) w.localStorage.setItem("ufsc_alimentos_livres", JSON.stringify(livres));
  if (eventos) {
    w.localStorage.setItem("plangrad_debug_eventos", "1");
    w.console.info = (...a) => { if (a[0] === "[PlanGrad evento]") eventos.push(a.slice(1)); };
  }
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const cartao = (doc, id) => doc.querySelector(`[data-materia="${id}"]`);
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
const explica = (doc) => doc.querySelector("[data-explica-trancada]");

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const eventos = [];
    const w = makeDom({ mobile, plan: ["EQA5342", "EQA5416"], eventos }).window, doc = w.document;
    await espera(60);

    // Histórico: sem selo (lá o aluno só marca o que fez)
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);
    await abrirFase(w, doc, mobile, 7);
    ok(cartao(doc, "EPS5211") && !cartao(doc, "EPS5211").querySelector("[data-selo-horas]"), `${lado}: no Histórico a EPS5211 não tem selo de horas`);

    clique(w, botao(doc, "2. Planejar"));
    await espera(40);
    await abrirFase(w, doc, mobile, 7);
    const eps = cartao(doc, "EPS5211");
    const selo = eps && eps.querySelector("[data-selo-horas]");
    ok(selo && selo.textContent.trim() === `Faltam ${faltaEPS}h de curso`, `${lado}: selo "Faltam ${faltaEPS}h de curso" na EPS5211`);
    ok(selo && selo.children.length === 2 && selo.children[1].firstChild && /width: ?\d/.test(selo.children[1].firstChild.getAttribute("style") || ""),
      `${lado}: o selo tem a barrinha`);
    ok(eps && eps.hasAttribute("data-trancada") && !(eps.getAttribute("style") || "").includes("opacity"),
      `${lado}: trancada sem transparência (texto cinza)`);

    // Tocar/clicar na trancada por horas explica
    clique(w, eps);
    await espera(40);
    let ex = explica(doc);
    ok(!!ex, `${lado}: tocar na EPS5211 abre a explicação`);
    if (ex) {
      const t = ex.textContent;
      ok(t.includes("Ainda não dá para cursar") && t.includes("Ela pede 2000h de curso") && t.includes(`Você tem ${horas}h`) && t.includes(`faltam ${faltaEPS}h`),
        `${lado}: a explicação diz quanto pede, quanto tem e quanto falta`);
      ok(t.includes("Com as matérias do seu plano (144h), ela libera no semestre seguinte"),
        `${lado}: com o plano (EQA5342 + EQA5416 = 144h) diz que libera no semestre seguinte`);
      ok(mobile ? ex.className.length > 0 && !!botao(doc, "Entendi") : !botao(doc, "Entendi"),
        `${lado}: ${mobile ? "folha com o botão \"Entendi\"" : "janelinha sem o \"Entendi\""}`);
      if (!mobile) ok(/left: ?-?\d/.test(ex.getAttribute("style") || ""), `${lado}: a janelinha é posicionada ao lado do cartão`);
      ok(ex.getAttribute("role") === "dialog" && w.document.activeElement === ex, `${lado}: é um diálogo e recebe o foco`);
    }
    ok(eventos.some((e) => e[0] === "trancada_explicada" && e[1].motivo === "horas"), `${lado}: evento trancada_explicada com motivo "horas"`);
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(30);
    ok(!explica(doc), `${lado}: Esc fecha`);

    // Trancada por matérias: as duas que faltam estão no plano
    const eqa = cartao(doc, "EQA5417");
    ok(eqa && !eqa.querySelector("[data-selo-horas]"), `${lado}: EQA5417 (sem pré-requisito de horas) não tem selo`);
    if (eqa) clique(w, eqa);
    await espera(40);
    ex = explica(doc);
    ok(ex && ex.textContent.includes("Falta fazer antes") && ex.textContent.includes("EQA5342") && ex.textContent.includes("EQA5416") &&
      ex.textContent.includes("As duas estão no seu plano"), `${lado}: EQA5417 → falta fazer EQA5342 e EQA5416, as duas no plano`);
    ok(eventos.some((e) => e[0] === "trancada_explicada" && e[1].motivo === "materias"), `${lado}: evento com motivo "materias"`);
    if (mobile) {
      clique(w, botao(doc, "Entendi"));
    } else {
      await espera(10);
      doc.body.dispatchEvent(new w.MouseEvent("mousedown", { bubbles: true }));
    }
    await espera(30);
    ok(!explica(doc), `${lado}: ${mobile ? "\"Entendi\"" : "clicar fora"} fecha`);

    // Disponível continua planejando no clique (nada de explicação)
    const disp = [...doc.querySelectorAll("[data-materia]")].find((el) => !el.hasAttribute("data-trancada") && (el.getAttribute("style") || "").includes("34, 197, 94"));
    if (disp) {
      clique(w, disp);
      await espera(30);
      ok(!explica(doc), `${lado}: tocar numa disponível não abre explicação`);
    }

    // Optativa de outro curso (54h, conta: Alimentos aceita até 54h) entra nas horas
    const w2 = makeDom({ mobile, livres: [{ id: "XYZ1234", nome: "Matéria inventada de outro curso", cred: 3 }] }).window, d2 = w2.document;
    await espera(60);
    clique(w2, botao(d2, "2. Planejar"));
    await espera(40);
    await abrirFase(w2, d2, mobile, 7);
    const eps2 = cartao(d2, "EPS5211");
    ok(eps2 && !eps2.hasAttribute("data-trancada") && !eps2.querySelector("[data-selo-horas]"),
      `${lado}: com 54h de optativa de outro curso (${horas + 54}h), a EPS5211 libera`);
  }

  console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTODOS OS TESTES PASSARAM");
  process.exit(falhas ? 1 : 0);
})();
