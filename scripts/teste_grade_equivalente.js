// Teste jsdom da Grade com a equivalente (opção A do rascunho, seção 3), contra
// preview/bundle.js, no celular e no PC. Computação 2027.1 com turmas INVENTADAS:
// - INE5820 sem turma; a INE5421 (equivalente) tem 2 → "Trocar para a INE5421"
// - INE5822 sem turma; INE5412 + INE5424, juntas, são equivalentes → "Trocar para as duas"
// - INE5821 sem turma; a equivalente INE5451 também não tem → só o aviso
// Usar põe a equivalente na grade "no lugar da" matéria do plano, que continua
// no plano; Desfazer volta; o × tira a do plano; o Relatório diz onde se matricular.
// Uso: node scripts/teste_grade_equivalente.js (jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSO = "cco_2027";
const PREFS = `ufsc_${CURSO}_grade_20271_FLO`;
const turma = (id, horario) => [id, 72, 40, 20, 0, 20, 0, [horario], ["Fulano de Tal"]];
const MATRUFSC = {
  campus: "FLO",
  cursos: [],
  data_extracao: "01/12/26 - 10:00",
  disciplinas: [
    ["INE5813", "Sistemas Digitais", [turma("03208A", "2.0820-2 / CTC-CTC105")]],
    ["INE5421", "Linguagens Formais e Compiladores", [turma("05208A", "3.1010-2 / CTC-CTC105"), turma("05208B", "5.1010-2 / CTC-CTC105")]],
    ["INE5412", "Sistemas Operacionais I", [turma("04208A", "4.1330-2 / CTC-CTC106")]],
    ["INE5424", "Sistemas Operacionais II", [turma("06208A", "6.1330-2 / CTC-CTC107")]],
    ["INE5451", "Tópicos Especiais em Algoritmos I", [["07208", 72, 40, 0, 0, 40, 0, ["2.1330-2 / X"], ["Y"], null, "Cancelada"]]],
  ],
};

function makeDom({ mobile, plan }) {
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
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271"] } : MATRUFSC),
    });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(["INE5801"]));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(plan));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const ls = (w, k) => JSON.parse(w.localStorage.getItem(k) || "null");
const linha = (doc, c) => doc.querySelector(`[data-linha-materia="${c}"]`);
const caixa = (doc, c) => linha(doc, c) && linha(doc, c).querySelector("[data-equivalente-com-turma]");

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const w = makeDom({ mobile, plan: ["INE5813", "INE5820", "INE5822", "INE5821"] }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(120);

    // Perguntas na linha
    ok(caixa(doc, "INE5820") && caixa(doc, "INE5820").textContent.includes("A INE5421 · Linguagens Formais e Compiladores é equivalente. Gostaria de trocar para ela?"),
      `${lado}: INE5820 sem turma pergunta pela INE5421 ("${caixa(doc, "INE5820") && caixa(doc, "INE5820").textContent.slice(0, 70)}")`);
    ok(caixa(doc, "INE5822") && caixa(doc, "INE5822").textContent.includes("A INE5412 · Sistemas Operacionais I (1 turma) e a INE5424 · Sistemas Operacionais II (1 turma), juntas, são equivalentes. Gostaria de trocar para elas?"),
      `${lado}: INE5822, duas juntas`);
    ok(linha(doc, "INE5821") && !caixa(doc, "INE5821") && linha(doc, "INE5821").textContent.includes("A equivalente (INE5451) também não tem turma."),
      `${lado}: INE5821 sem caixa, com o aviso de que a equivalente também não tem turma`);
    ok(!caixa(doc, "INE5813"), `${lado}: matéria com turma não pergunta nada`);
    ok(!linha(doc, "INE5813").textContent.includes("sem turmas"), `${lado}: e não diz "sem turmas"`);
    // Sem turma: a matéria (código e nome) fica apagada; o motivo, o × e as setas não.
    // A classe "apagada" sai minificada no preview: é a que o código da INE5820
    // tem a mais que o da INE5813 (com turma).
    const l20 = linha(doc, "INE5820");
    const codigoDe = (l, c) => [...l.querySelectorAll("strong")].find((e) => e.textContent === c);
    const codigo20 = codigoDe(l20, "INE5820");
    const codigo13 = codigoDe(linha(doc, "INE5813"), "INE5813");
    const classeApagada = codigo20 && codigo13 && [...codigo20.classList].find((c) => !codigo13.classList.contains(c));
    const apagado = (el) => {
      for (let e = el; e && e !== l20; e = e.parentElement) if (classeApagada && e.classList.contains(classeApagada)) return true;
      return false;
    };
    // Celular (12/12/2026): linha enxuta, com o motivo embaixo do nome e o × dentro da folha
    const motivo = mobile
      ? [...l20.querySelectorAll("span")].find((e) => e.textContent === "Sem turmas neste semestre/campus")
      : [...l20.querySelectorAll("em")].find((e) => e.textContent.includes("sem turmas neste semestre/campus"));
    const nome20 = mobile ? [...l20.querySelectorAll("span")].find((e) => e.previousElementSibling === codigo20) : motivo && motivo.previousElementSibling;
    ok(classeApagada && apagado(codigo20) && nome20 && apagado(nome20), `${lado}: código e nome da matéria sem turma ficam apagados`);
    ok(motivo && !apagado(motivo), `${lado}: "sem turmas neste semestre/campus" não fica apagado`);
    if (!mobile) {
      const x20 = [...l20.querySelectorAll("button")].find((b) => b.textContent.trim() === "×");
      ok(x20 && !apagado(x20), `${lado}: o × também não`);
    }
    ok(!botao(caixa(doc, "INE5820"), "Usar"), `${lado}: o botão não diz mais "Usar"`);

    // Trocar para a INE5421
    clique(w, botao(caixa(doc, "INE5820"), "Trocar para a INE5421"));
    await espera(60);
    ok(JSON.stringify(ls(w, PREFS).trocas) === '{"INE5820":["INE5421"]}', `${lado}: troca guardada nas preferências da Grade do semestre`);
    ok(!linha(doc, "INE5820") && linha(doc, "INE5421"), `${lado}: a linha da INE5820 vira a da INE5421`);
    const tag = linha(doc, "INE5421").querySelector("[data-no-lugar-de]");
    ok(tag && tag.textContent.includes("no lugar da INE5820") && botao(tag, "Desfazer"), `${lado}: "↔ no lugar da INE5820 · Desfazer"`);
    ok(ls(w, `ufsc_${CURSO}_plan`).includes("INE5820") && !ls(w, `ufsc_${CURSO}_plan`).includes("INE5421"), `${lado}: o plano continua com a INE5820 (a vaga do currículo)`);
    const snap = ls(w, `ufsc_${CURSO}_grade_snapshot`);
    ok(snap && snap.materias.some((m) => m.codigo === "INE5421" && m.noLugarDe === "INE5820"), `${lado}: a grade montada leva a INE5421, no lugar da INE5820`);

    // Trocar para as duas
    clique(w, botao(caixa(doc, "INE5822"), "Trocar para as duas"));
    await espera(60);
    ok(linha(doc, "INE5412") && linha(doc, "INE5424") && !linha(doc, "INE5822"), `${lado}: INE5412 e INE5424 entram no lugar da INE5822`);
    ok(linha(doc, "INE5412").textContent.includes("com a INE5424, no lugar da INE5822"), `${lado}: "com a INE5424, no lugar da INE5822"`);

    // Relatório
    clique(w, botao(doc, "4. Relatório"));
    await espera(60);
    const rel = doc.body.textContent;
    ok(rel.includes("matrícula na INE5421 (equivalente)"), `${lado}: Relatório diz em qual se matricular (INE5421)`);
    ok(rel.includes("matrícula na INE5412 + INE5424 (equivalentes)"), `${lado}: e as duas da INE5822`);
    ok(rel.includes("no lugar da INE5820"), `${lado}: a tabela de turmas diz "no lugar da INE5820"`);

    // Desfazer e tirar
    clique(w, botao(doc, "3. Grade"));
    await espera(80);
    clique(w, botao(linha(doc, "INE5421"), "Desfazer"));
    await espera(60);
    ok(linha(doc, "INE5820") && !linha(doc, "INE5421") && caixa(doc, "INE5820"), `${lado}: Desfazer volta a INE5820, com a pergunta`);
    ok(!("INE5820" in ls(w, PREFS).trocas), `${lado}: e esquece a troca`);
    // Celular (12/12/2026): o × foi para dentro da folha das turmas ("Tirar da grade e do plano")
    let x;
    if (mobile) {
      clique(w, linha(doc, "INE5412").querySelector("button"));
      await espera(40);
      x = botao(doc.querySelector('[data-folha-turmas="INE5412"]'), "Tirar da grade");
      ok(x && x.textContent.includes("e do plano"), `${lado}: na folha, a equivalente avisa que tira do plano`);
      clique(w, x);
      await espera(30);
      x = botao(doc.querySelector("[data-confirmar-tirar]"), "Sim, tirar");
    } else {
      x = [...linha(doc, "INE5412").querySelectorAll("button")].find((b) => b.textContent.trim() === "×");
      ok(x && x.getAttribute("aria-label").includes("do planejamento"), `${lado}: o × da equivalente avisa que tira do planejamento`);
    }
    clique(w, x);
    await espera(60);
    ok(!ls(w, `ufsc_${CURSO}_plan`).includes("INE5822") && !linha(doc, "INE5412") && !linha(doc, "INE5424"), `${lado}: × tira a INE5822 do plano e as duas da grade`);
    if (mobile) ok(!doc.querySelector("[data-folha-turmas]"), `${lado}: e a folha fecha`);
    ok(!("INE5822" in ls(w, PREFS).trocas), `${lado}: e a troca some`);

    // Equivalente já na grade
    const w2 = makeDom({ mobile, plan: ["INE5820", "INE5421"] }).window, doc2 = w2.document;
    await espera(60);
    clique(w2, botao(doc2, "3. Grade"));
    await espera(120);
    ok(!caixa(doc2, "INE5820") && linha(doc2, "INE5820").textContent.includes("A equivalente (INE5421) já está na sua grade."),
      `${lado}: equivalente que já está na grade não vira pergunta, só o aviso`);
  }
  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
  process.exit(falhas === 0 ? 0 : 1);
})();
