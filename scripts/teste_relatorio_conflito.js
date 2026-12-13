// Teste jsdom do Relatório com a grade em conflito (07/12/2026, opção B do
// Gabriel), contra preview/bundle.js, no celular e no PC. Aluno e turmas
// INVENTADOS de Engenharia Mecânica 2025.1 (fez as fases 1 a 4): no plano,
// EMC5361, EMC5407, EMC5110 e EMC5506; EMC5110 × EMC5506 (sex 08:20).
// - A aba abre, mas o resumo fica bloqueado: aviso laranja com o conflito,
//   "Resolver na Grade", "Gerar mesmo assim"; o "O que falta" continua; sem PDF
// - "Resolver na Grade" abre a Grade já no modo "só os conflitos"
// - "Gerar mesmo assim": resumo com as duas matérias, choque em laranja na
//   mini-grade, aviso no topo da grade, PDF e .txt com o conflito; a escolha
//   vale enquanto o conflito for o mesmo (conflito novo bloqueia de novo)
// - Resolvido na Grade (×): o Relatório volta ao normal, sem aviso
// - Grade salva antes de 07/12 (com `parcial`): bloqueia sem "Gerar mesmo assim"
// - Eventos só com contagens
// Uso: node scripts/teste_relatorio_conflito.js (jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSO = "mec_novo";
const SNAP = `ufsc_${CURSO}_grade_snapshot`;

const CURSOS = (() => {
  const c = fs.readFileSync(path.join(__dirname, "..", "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();
const FEITAS = CURSOS[CURSO].disciplinas.filter((m) => m.tipo === "obrigatoria" && m.fase <= 4).map((m) => m.id);

const turma = (id, horarios, total = 40, livres = 40) => [id, 72, total, total - livres, 0, livres, 0, horarios, ["Profa. Inventada"]];
const MATRUFSC = {
  campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26",
  disciplinas: [
    ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("05215A", ["2.1330-2 / S1", "4.1330-2 / S1"])]],
    ["EMC5407", "Mecânica dos Fluidos I", [turma("05215", ["3.1010-2 / S2", "5.1010-2 / S2"])]],
    ["EMC5110", "Laboratório em Propriedades Mecânicas", [turma("05215", ["6.0820-2 / L1"])]],
    ["EMC5506", "Laboratório em Ciências Térmicas", [turma("05215A", ["6.0820-2 / L2"])]],
  ],
};
const PLANO = ["EMC5361", "EMC5407", "EMC5110", "EMC5506"];

function makeDom(mobile, extra = () => {}) {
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
  w.blobs = [];
  w.URL.createObjectURL = (b) => { w.blobs.push(b); return "blob:teste-" + w.blobs.length; };
  w.URL.revokeObjectURL = () => {};
  w.confirm = () => true;
  w.alert = () => {};
  w.fetch = (url) => Promise.resolve({ ok: true, json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271"] } : MATRUFSC) });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(FEITAS));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(PLANO));
  w.localStorage.setItem("plangrad_debug_eventos", "1");
  extra(w);
  w.eventos = [];
  const logOriginal = w.console.info;
  w.console.info = (...a) => (a[0] === "[PlanGrad evento]" ? w.eventos.push(a) : logOriginal(...a));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => raiz && [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const aba = async (w, nome) => {
  clique(w, botao(w.document, nome));
  await espera(150);
};
const lerBlob = (w, b) => new Promise((res) => { const r = new w.FileReader(); r.onload = () => res(r.result); r.readAsText(b); });
const evento = (w, nome) => w.eventos.filter((e) => e[1] === nome);

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const w = makeDom(mobile).window, doc = w.document;
    await espera(60);
    await aba(w, "3. Grade"); // a Grade grava o snapshot com o conflito
    await aba(w, "4. Relatório");

    // --- Bloqueado --------------------------------------------------------------
    let bloq = doc.querySelector("[data-relatorio-bloqueado]");
    ok(bloq && bloq.textContent.includes("Sua grade tem 1 conflito de horário") && bloq.textContent.includes("EMC5110 × EMC5506 (sex 08:20)"),
      `${lado}: a aba abre com o aviso "Sua grade tem 1 conflito de horário: EMC5110 × EMC5506 (sex 08:20)"`);
    ok(bloq && bloq.textContent.includes("Resolva na Grade para gerar o resumo da matrícula."), `${lado}: diz o que fazer`);
    ok(botao(bloq, "Resolver na Grade") && botao(bloq, "Gerar mesmo assim"), `${lado}: botões "Resolver na Grade" e "Gerar mesmo assim"`);
    ok(!botao(doc, "📄 Baixar PDF") && !botao(doc, "Baixar .txt"), `${lado}: sem PDF nem .txt enquanto está bloqueado`);
    ok(!doc.body.textContent.includes("Disciplinas selecionadas"), `${lado}: o resumo não aparece`);
    ok(doc.querySelector("[data-secao-falta]"), `${lado}: "O que falta para se formar" continua`);
    const evB = evento(w, "relatorio_bloqueado");
    ok(evB.length === 1 && evB[0][2].conflitos === 1, `${lado}: evento relatorio_bloqueado com a contagem`);

    // --- "Resolver na Grade" ------------------------------------------------------
    clique(w, botao(bloq, "Resolver na Grade"));
    await espera(200);
    ok(doc.querySelector("[data-modo-conflitos]") && doc.querySelector('[data-grupo-conflito="EMC5110+EMC5506"]'),
      `${lado}: "Resolver na Grade" abre a Grade já no modo "só os conflitos"`);
    const evM = evento(w, "conflitos_mostrados");
    ok(evM.length === 1 && evM[0][2].origem === "relatorio", `${lado}: evento conflitos_mostrados com origem relatorio`);

    // --- "Gerar mesmo assim" ------------------------------------------------------
    await aba(w, "4. Relatório");
    bloq = doc.querySelector("[data-relatorio-bloqueado]");
    ok(bloq, `${lado}: de volta ao Relatório, continua bloqueado`);
    clique(w, botao(bloq, "Gerar mesmo assim"));
    await espera(80);
    ok(!doc.querySelector("[data-relatorio-bloqueado]") && doc.body.textContent.includes("Disciplinas selecionadas"), `${lado}: "Gerar mesmo assim" mostra o resumo`);
    const aviso = doc.querySelector("[data-aviso-conflito-relatorio]");
    ok(aviso && aviso.textContent.includes("Esta grade tem 1 conflito de horário: EMC5110 × EMC5506 (sex 08:20)") && botao(aviso, "Resolver na Grade"),
      `${lado}: aviso no topo da grade, com "Resolver na Grade"`);
    const choques = [...doc.querySelectorAll("td[data-conflito]")].map((td) => td.getAttribute("data-conflito"));
    ok(choques.length === 2 && choques.every((c) => c === "EMC5110 × EMC5506"), `${lado}: a mini-grade mostra o choque em laranja (${choques.join(", ")})`);
    ok([...doc.querySelectorAll("tbody td")].some((td) => td.textContent === "EMC5506"), `${lado}: as duas matérias estão no resumo (ninguém sai)`);
    ok(evento(w, "relatorio_mesmo_assim").length === 1, `${lado}: evento relatorio_mesmo_assim`);

    clique(w, botao(doc, "Baixar .txt"));
    await espera(30);
    const txt = await lerBlob(w, w.blobs[w.blobs.length - 1]);
    ok(txt.includes("ATENÇÃO: esta grade tem 1 conflito de horário — EMC5110 × EMC5506 (sex 08:20).") && txt.includes("[EMC5506]"),
      `${lado}: o .txt avisa o conflito e traz as duas matérias`);
    clique(w, botao(doc, "📄 Baixar PDF"));
    await espera(60);
    const pdf = await lerBlob(w, w.blobs[w.blobs.length - 1]);
    ok(pdf.startsWith("%PDF") && pdf.includes("conflito de hor") && pdf.includes("EMC5506"), `${lado}: o PDF sai com o aviso do conflito e as duas matérias`);
    const evPdf = evento(w, "pdf_baixado");
    ok(evPdf.length === 1 && evPdf[0][2].com_conflito === true, `${lado}: pdf_baixado diz que tinha conflito`);

    // A escolha vale enquanto o conflito for o mesmo
    await aba(w, "3. Grade");
    await aba(w, "4. Relatório");
    ok(!doc.querySelector("[data-relatorio-bloqueado]") && doc.querySelector("[data-aviso-conflito-relatorio]"), `${lado}: saiu e voltou: continua gerado (mesmo conflito)`);
    const s = JSON.parse(w.localStorage.getItem(SNAP));
    s.conflito = { total: 2, resumo: ["EMC5110 × EMC5506 (sex 08:20)", "EMC5361 × EMC5407 (ter 10:10)"], assinatura: "outro" };
    w.localStorage.setItem(SNAP, JSON.stringify(s));
    await aba(w, "2. Planejar");
    await aba(w, "4. Relatório");
    bloq = doc.querySelector("[data-relatorio-bloqueado]");
    ok(bloq && bloq.textContent.includes("Sua grade tem 2 conflitos de horário"), `${lado}: conflito diferente bloqueia de novo ("2 conflitos de horário")`);

    // --- Resolvido na Grade --------------------------------------------------------
    await aba(w, "3. Grade");
    // Celular (12/12/2026): o × fica na folha das turmas ("Tirar da grade")
    if (mobile) {
      clique(w, doc.querySelector('[data-linha-materia="EMC5506"] button'));
      await espera(40);
    }
    const rem = mobile
      ? [...doc.querySelectorAll('[data-folha-turmas="EMC5506"] button')].find((b) => b.textContent.startsWith("Tirar da grade"))
      : doc.querySelector('button[aria-label^="Remover EMC5506"]');
    clique(w, rem);
    if (mobile) {
      await espera(30);
      clique(w, [...doc.querySelectorAll("[data-confirmar-tirar] button")].find((b) => b.textContent === "Sim, tirar"));
    }
    await espera(150);
    await aba(w, "4. Relatório");
    ok(!doc.querySelector("[data-relatorio-bloqueado]") && !doc.querySelector("[data-aviso-conflito-relatorio]") && botao(doc, "📄 Baixar PDF"),
      `${lado}: sem conflito, o Relatório volta ao normal, sem aviso`);
    ok(!doc.querySelector("td[data-conflito]"), `${lado}: e sem choque na mini-grade`);

    // --- Grade salva antes de 07/12 -----------------------------------------------------
    {
      const legado = {
        semestre: "20271", campus: "Florianópolis", combinacao: 1, totalCombinacoes: 0, parcial: "EMC5506", foraDaGrade: ["EMC5506"], compromissos: [],
        materias: [{ codigo: "EMC5110", noLugarDe: null, nome: "Laboratório em Propriedades Mecânicas", cred: 3, turmas: [{ id: "05215", professores: [], vagasLivres: 40 }], horarios: [{ dia: 6, slots: ["0820", "0910"], sala: "L1" }] }],
      };
      const w2 = makeDom(mobile, (x) => x.localStorage.setItem(SNAP, JSON.stringify(legado))).window;
      await espera(60);
      await aba(w2, "4. Relatório");
      const b2 = w2.document.querySelector("[data-relatorio-bloqueado]");
      ok(b2 && b2.textContent.includes("Sua grade tem conflito de horário") && botao(b2, "Resolver na Grade") && !botao(b2, "Gerar mesmo assim"),
        `${lado}: grade salva antes de 07/12 bloqueia, só com "Resolver na Grade"`);
    }
  }
  console.log(falhas === 0 ? "\nTodos os testes passaram." : `\n${falhas} falha(s).`);
  process.exit(falhas ? 1 : 0);
})();
