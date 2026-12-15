// Teste jsdom do horário livre (15/12/2026, feedback dos amigos do Gabriel;
// rascunho https://claude.ai/artifact/95PoSoRNtoAaFMF9NQACga), contra
// preview/bundle.js, no celular e no PC. Aluno e turmas INVENTADOS de
// Engenharia Mecânica 2025.1.
// - Grade: linhas de intervalo (11:50 e 18:00); compromisso no almoço, que
//   encosta numa aula, antes das 07:30; horário a evitar; tocar edita.
// - Formulário: seletor de rolagem (arrastar, tocar num número, setas, teclado,
//   ✓ e ×), linha "Bloqueia N aulas", Esc fecha só o seletor.
// Uso: node scripts/teste_horario_livre.js (jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSO = "mec_novo";
const PREFS = `ufsc_${CURSO}_grade_20271_FLO`;

const turma = (id, horarios) => [id, 72, 40, 0, 0, 40, 0, horarios, ["Profa. Inventada"]];
const MATRUFSC = {
  campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26",
  disciplinas: [
    ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("A", ["3.0820-2 / S1", "5.0820-2 / S1"])]],
    ["EMC5202", "Usinagem dos Materiais", [turma("05215", ["2.0820-2 / S2", "4.0820-2 / S2"])]],
    ["EEL5113", "Eletrotécnica Geral", [turma("05215", ["4.1100-1 / S3"])]],
  ],
};
const COMPROMISSOS = [
  { id: "c1", nome: "Reunião de Área", dias: [2], inicio: "1200", fim: "1300", diaTodo: false },
  { id: "c2", nome: "Academia", dias: [3], inicio: "0600", fim: "0700", diaTodo: false },
];

function makeDom(mobile) {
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
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(["EMC5807"]));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(["EMC5361", "EMC5202", "EEL5113"]));
  w.localStorage.setItem(PREFS, JSON.stringify({ compromissos: COMPROMISSOS }));
  w.localStorage.setItem("plangrad_pref_horario", JSON.stringify({ evitar: [{ id: "e1", nome: "Almoço em casa", dias: [6], inicio: "1150", fim: "1330", diaTodo: false }] }));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const tecla = (w, el, key) => el.dispatchEvent(new w.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
const ponteiro = (w, el, tipo, y) => el.dispatchEvent(new w.MouseEvent(tipo, { bubbles: true, cancelable: true, clientY: y }));
const prefs = (w) => JSON.parse(w.localStorage.getItem(PREFS) || "{}");
const form = (doc) => doc.querySelector("[data-form-compromisso]");
const pedaco = (doc, k, tipo) => doc.querySelector(`[data-grade-semana] [data-celula-k="${k}"]`) || [...doc.querySelectorAll(`[data-grade-semana] [data-pedaco="${tipo}"]`)].find((b) => b.closest("td") === celulaDe(doc, k));
// A célula "dia-linha" da grade: linha pela hora da 1ª coluna, coluna pelo dia (seg = 2)
function celulaDe(doc, k) {
  const [dia, linha] = k.split("-");
  const hora = `${linha.slice(0, 2)}:${linha.slice(2)}`;
  const tr = [...doc.querySelectorAll("[data-grade-semana] tbody tr")].find((r) => r.querySelector("td[data-hora]").textContent === hora);
  return tr && tr.children[Number(dia) - 1];
}
const pct = (el, prop) => parseFloat(el.style[prop]);

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const w = makeDom(mobile).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);

    // --- A grade -------------------------------------------------------------
    const intervalos = [...doc.querySelectorAll("[data-grade-semana] [data-linha-intervalo]")].map((r) => r.getAttribute("data-linha-intervalo"));
    ok(intervalos.join() === "1150,1800", `${lado}: linhas de intervalo 11:50 e 18:00 (${intervalos})`);
    let p = pedaco(doc, "2-1150", "compromisso");
    ok(p && Math.abs(pct(p, "top") - 10) < 0.01 && Math.abs(pct(p, "height") - 60) < 0.01 && p.textContent.includes("Reunião de Área"),
      `${lado}: Reunião de Área seg 12:00–13:00 no almoço, de 10% a 70% (${p && p.style.top}, ${p && p.style.height})`);
    ok(!doc.querySelector("[data-barra-conflitos], [data-rodape-conflito]"), `${lado}: no almoço, não bate com nada`);
    p = pedaco(doc, "3-0730", "compromisso");
    ok(p && p.textContent.includes("↑ 06:00"), `${lado}: Academia 06:00–07:00 aparece no topo com "↑ 06:00" (${p && p.textContent})`);
    p = pedaco(doc, "6-1150", "evitar");
    ok(p && pct(p, "top") === 0 && pct(p, "height") === 100, `${lado}: "Almoço em casa" (sex 11:50–13:30) tracejado no intervalo inteiro`);

    // --- Tocar no compromisso da grade edita ----------------------------------
    clique(w, pedaco(doc, "2-1150", "compromisso"));
    await espera(40);
    let f = form(doc);
    ok(f && f.querySelector("input[type=text]").value === "Reunião de Área", `${lado}: tocar no compromisso da grade abre a edição dele`);
    ok(f.querySelector('[data-campo-hora="inicio"]').textContent.includes("12:00") && f.querySelector('[data-campo-hora="fim"]').textContent.includes("13:00"), `${lado}: campos 12:00 e 13:00`);
    ok(f.querySelector("[data-aulas-pegas]").textContent === "Não bate com nenhuma aula da UFSC: só aparece na grade.", `${lado}: "Não bate com nenhuma aula da UFSC"`);

    // --- O seletor de rolagem ------------------------------------------------
    clique(w, f.querySelector('[data-campo-hora="inicio"]'));
    await espera(40);
    let sel = f.querySelector("[data-seletor-hora]");
    let [ch, cm] = f.querySelectorAll("[data-coluna-hora]");
    ok(sel && ch.getAttribute("aria-valuenow") === "12" && cm.getAttribute("aria-valuenow") === "0", `${lado}: o seletor abre em 12:00`);
    ok(doc.activeElement === ch, `${lado}: o foco vai para a coluna da hora`);
    // Arrastar para cima dois números (80 px), devagar: 12 → 14
    ponteiro(w, ch, "pointerdown", 200);
    await espera(10);
    ponteiro(w, ch, "pointermove", 160);
    await espera(10);
    ponteiro(w, ch, "pointermove", 120);
    await espera(120);
    ponteiro(w, ch, "pointerup", 120);
    await espera(60);
    ok(ch.getAttribute("aria-valuenow") === "14", `${lado}: arrastar dois números para cima: 12 → 14 (${ch.getAttribute("aria-valuenow")})`);
    // Tocar no número logo abaixo do meio: 14 → 15
    ponteiro(w, ch, "pointerdown", 180);
    ponteiro(w, ch, "pointerup", 180);
    await espera(60);
    ok(ch.getAttribute("aria-valuenow") === "15", `${lado}: tocar no número de baixo: 14 → 15 (${ch.getAttribute("aria-valuenow")})`);
    // Setas e teclado
    clique(w, f.querySelector('[aria-label="Hora: anterior"]'));
    await espera(40);
    tecla(w, ch, "ArrowUp");
    await espera(40);
    ok(ch.getAttribute("aria-valuenow") === "13", `${lado}: ▲ e ↑ voltam: 15 → 13`);
    tecla(w, cm, "ArrowUp");
    tecla(w, cm, "ArrowUp");
    await espera(40);
    ok(cm.getAttribute("aria-valuenow") === "50", `${lado}: minutos de 5 em 5, girando: 00 → 50`);
    // Esc fecha só o seletor
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(40);
    ok(form(doc) && !form(doc).querySelector("[data-seletor-hora]") && form(doc).querySelector('[data-campo-hora="inicio"]').textContent.includes("12:00"),
      `${lado}: Esc fecha só o seletor, sem mudar o horário`);
    // De novo, agora confirmando 11:30
    f = form(doc);
    clique(w, f.querySelector('[data-campo-hora="inicio"]'));
    await espera(40);
    [ch, cm] = f.querySelectorAll("[data-coluna-hora]");
    tecla(w, ch, "ArrowUp");
    for (let i = 0; i < 6; i++) tecla(w, cm, "ArrowDown");
    await espera(40);
    clique(w, f.querySelector("[data-confirmar-hora]"));
    await espera(40);
    ok(!f.querySelector("[data-seletor-hora]") && f.querySelector('[data-campo-hora="inicio"]').textContent.includes("11:30"), `${lado}: ✓ confirma 11:30`);
    ok(f.querySelector("[data-aulas-pegas]").textContent === "Bloqueia 1 aula da UFSC (das 11:00 às 11:50).", `${lado}: "Bloqueia 1 aula da UFSC (das 11:00 às 11:50)."`);
    // × cancela
    clique(w, f.querySelector('[data-campo-hora="fim"]'));
    await espera(40);
    [ch] = f.querySelectorAll("[data-coluna-hora]");
    tecla(w, ch, "ArrowDown");
    await espera(30);
    clique(w, f.querySelector("[data-cancelar-hora]"));
    await espera(30);
    ok(f.querySelector('[data-campo-hora="fim"]').textContent.includes("13:00"), `${lado}: × cancela sem mudar`);
    clique(w, botao(f, "Salvar"));
    await espera(80);
    const c1 = (prefs(w).compromissos || []).find((c) => c.id === "c1");
    ok(c1 && c1.inicio === "1130" && c1.fim === "1300", `${lado}: guardado 11:30–13:00 (${JSON.stringify(c1)})`);

    // --- Agora encosta na aula das 11:00 de quarta? Não: é segunda. Move para quarta
    clique(w, pedaco(doc, "2-1100", "compromisso") || pedaco(doc, "2-1150", "compromisso"));
    await espera(40);
    f = form(doc);
    clique(w, botao(f, "Seg"));
    clique(w, botao(f, "Qua"));
    await espera(20);
    clique(w, botao(f, "Salvar"));
    await espera(100);
    const bc = doc.querySelector("[data-barra-conflitos], [data-rodape-conflito]");
    ok(bc && bc.textContent.includes("EEL5113 × Reunião de Área (qua 11:00)"), `${lado}: encostar 20 min na aula das 11:00 da EEL5113 dá conflito (${bc && bc.textContent})`);
    ok(doc.querySelector("td[data-conflito='EEL5113×Reunião de Área']"), `${lado}: o choque fica laranja na grade`);
    p = pedaco(doc, "4-1150", "compromisso");
    ok(p && pct(p, "top") === 0 && Math.abs(pct(p, "height") - 70) < 0.01, `${lado}: e a parte do almoço continua desenhada (11:50–13:00: 0% a 70%)`);

    // --- Horário a evitar pela grade --------------------------------------------
    clique(w, pedaco(doc, "6-1150", "evitar"));
    await espera(40);
    const fe = doc.querySelector("[data-form-evitar]");
    ok(fe && fe.querySelector("input[type=text]").value === "Almoço em casa", `${lado}: tocar no tracejado abre o horário a evitar`);
    ok(fe && fe.querySelector("[data-aulas-pegas]").textContent === "Não pega nenhuma aula da UFSC: só aparece na grade.", `${lado}: "Não pega nenhuma aula da UFSC"`);
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(40);
    ok(!doc.querySelector("[data-form-evitar]"), `${lado}: Esc fecha (sem seletor aberto)`);
  }
  console.log(falhas ? `\n${falhas} FALHAS` : "\nTODOS OS TESTES PASSARAM");
  process.exit(falhas ? 1 : 0);
})();
