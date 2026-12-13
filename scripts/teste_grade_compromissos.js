// Teste jsdom dos compromissos fixos na Grade (06/12/2026, rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 4), contra
// preview/bundle.js, no celular e no PC. Aluno e turmas INVENTADOS de
// Engenharia Mecânica 2025.1: um estágio seg, qua e sex à tarde bate com a
// EPS5229 (seg 13:30) e com a turma B da EMC5361.
// Uso: node scripts/teste_grade_compromissos.js (jsdom no NODE_PATH)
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
    ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("A", ["3.0820-2 / S1", "5.0820-2 / S1"]), turma("B", ["2.1330-2 / S1", "4.1330-2 / S1"])]],
    ["EMC5202", "Usinagem dos Materiais", [turma("05215", ["2.0820-2 / S2", "4.0820-2 / S2"])]],
    ["EEL5113", "Eletrotécnica Geral", [turma("05215", ["5.1330-2 / S3"])]],
    ["EPS5229", "Organização Industrial", [turma("05215", ["2.1330-3 / S4"])]],
  ],
};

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
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(["EMC5361", "EMC5202", "EEL5113", "EPS5229"]));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const digitar = (w, el, valor) => {
  Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set.call(el, valor);
  el.dispatchEvent(new w.Event("input", { bubbles: true }));
};
const prefs = (w) => JSON.parse(w.localStorage.getItem(PREFS) || "{}");
const form = (doc) => doc.querySelector("[data-form-compromisso]");
// Celular (12/12/2026): "+ Compromisso" fica embaixo da lista, o conflito fixo no
// rodapé ("Resolver") e as turmas numa folha
const ondeNovo = (doc, mobile) => doc.querySelector(mobile ? "[data-acoes-grade]" : "[data-barra-compromissos]");
const barraDe = (doc) => doc.querySelector("[data-barra-conflitos], [data-rodape-conflito]");

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const w = makeDom(mobile).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);

    // --- Sem compromisso: só o botão ---------------------------------------
    const barra = ondeNovo(doc, mobile);
    ok(barra && botao(barra, "+ Compromisso"), `${lado}: botão "+ Compromisso" ${mobile ? "embaixo da lista" : "acima da grade"}`);
    if (mobile) ok(!doc.querySelector("[data-barra-compromissos]"), `${lado}: sem compromisso, nada em cima da grade`);
    ok(!barraDe(doc), `${lado}: sem compromisso, sem conflito`);

    // --- Criar -------------------------------------------------------------
    clique(w, botao(barra, "+ Compromisso"));
    await espera(40);
    let f = form(doc);
    ok(f && f.textContent.includes("Novo compromisso"), `${lado}: abre "Novo compromisso"`);
    ok(f && doc.activeElement === f.querySelector("input[type=text]"), `${lado}: o foco vai para o nome`);
    clique(w, botao(f, "Adicionar"));
    await espera(30);
    ok(f.querySelector("[role=alert]") && f.textContent.includes("Escolha pelo menos um dia."), `${lado}: sem dia, avisa e não salva`);
    ok(!(prefs(w).compromissos || []).length, `${lado}: nada salvo ainda`);
    digitar(w, f.querySelector("input[type=text]"), "Estágio");
    // Pausa entre os toques, como uma pessoa: o React atualiza a tela entre um e outro
    for (const d of ["Seg", "Qua", "Sex"]) {
      clique(w, botao(f, d));
      await espera(5);
    }
    await espera(30);
    ok(["Seg", "Qua", "Sex"].every((d) => botao(f, d).getAttribute("aria-pressed") === "true") && botao(f, "Ter").getAttribute("aria-pressed") === "false",
      `${lado}: dias marcados (aria-pressed)`);
    ok(f.textContent.includes("“Conflito com Estágio”"), `${lado}: a dica já usa o nome digitado`);
    clique(w, botao(f, "Adicionar"));
    await espera(80);
    ok(!form(doc), `${lado}: "Adicionar" fecha o formulário`);
    const salvos = prefs(w).compromissos || [];
    ok(salvos.length === 1 && salvos[0].nome === "Estágio" && JSON.stringify(salvos[0].dias) === "[2,4,6]" && salvos[0].inicio === "1330" && salvos[0].fim === "1800",
      `${lado}: guardado nas preferências deste semestre (${JSON.stringify(salvos)})`);

    // --- Na tela --------------------------------------------------------------
    const etiqueta = doc.querySelector("[data-barra-compromissos] [data-compromisso]");
    ok(etiqueta && etiqueta.textContent.includes("Estágio") && etiqueta.textContent.includes("seg, qua e sex, 13:30–18:00"), `${lado}: etiqueta "Estágio · seg, qua e sex, 13:30–18:00"`);
    ok(doc.querySelectorAll("td[data-compromisso='Estágio']").length >= 10, `${lado}: a grade mostra o estágio listrado`);
    ok(doc.querySelector("td[data-conflito='EPS5229×Estágio']"), `${lado}: o choque aparece como "EPS5229 × Estágio"`);
    ok(doc.body.textContent.includes("Listrado = seu compromisso."), `${lado}: legenda do listrado`);
    const bc = barraDe(doc);
    ok(bc && bc.textContent.includes("1 conflito de horário"), `${lado}: barra de conflito`);
    if (mobile) ok(bc && bc.hasAttribute("data-rodape-conflito") && bc.textContent.includes("EPS5229 × Estágio (seg 13:30)"), `${lado}: no rodapé, "EPS5229 × Estágio (seg 13:30)"`);
    else ok(bc && bc.textContent.includes("EPS5229 × Estágio (seg 13:30)"), `${lado}: "EPS5229 × Estágio (seg 13:30)"`);
    const linhaEps = doc.querySelector('[data-linha-materia="EPS5229"]');
    ok(linhaEps && linhaEps.textContent.includes("Conflito com Estágio (seg 13:30)"), `${lado}: a EPS5229 diz "Conflito com Estágio (seg 13:30)"`);
    if (!doc.querySelector('[data-painel-turmas="EMC5361"]')) {
      const l = doc.querySelector('[data-linha-materia="EMC5361"]');
      clique(w, mobile ? l.querySelector("button") : l);
      await espera(50);
    }
    const tb = doc.querySelector('[data-painel-turmas="EMC5361"] tr[data-turma="B"], [data-folha-turmas="EMC5361"] label[data-turma="B"]');
    ok(tb && tb.getAttribute("data-secao") === "naoCabe" && tb.textContent.includes("Conflito com Estágio (seg e qua 13:30)"),
      `${lado}: turma B da EMC5361 cinza, "Conflito com Estágio (seg e qua 13:30)"`);

    // --- Modo "só os conflitos" ----------------------------------------------
    if (mobile) {
      clique(w, botao(doc.querySelector("[data-folha-turmas]"), "Pronto"));
      await espera(30);
    }
    clique(w, botao(bc, mobile ? "Resolver" : "Resolver os conflitos"));
    await espera(60);
    const g = doc.querySelector('[data-grupo-conflito="EPS5229+Estágio"]');
    ok(g && g.querySelector('[data-linha-materia="EPS5229"]') && g.querySelector('[data-linha-compromisso="Estágio"]'), `${lado}: o grupo tem a matéria e o compromisso`);
    ok(g && g.textContent.includes("A EPS5229 bate com o compromisso “Estágio”"), `${lado}: "A EPS5229 bate com o compromisso “Estágio” (…)"`);
    ok(g && g.querySelector("[data-recomenda='EPS5229']") && g.textContent.includes("Para caber, a EPS5229 vai ter que ficar para o próximo semestre."),
      `${lado}: quem fica para depois é a matéria, nunca o compromisso`);
    ok(g && g.textContent.includes("Se o compromisso “Estágio” puder mudar, toque em Editar na linha dele."), `${lado}: e diz que dá para editar o compromisso`);

    // Editar pelo grupo: tirar a segunda resolve o conflito
    clique(w, botao(g, "Editar"));
    await espera(40);
    f = form(doc);
    ok(f && f.querySelector("h2").textContent === "Estágio" && botao(f, "Remover"), `${lado}: "Editar" abre o formulário com o nome e "Remover"`);
    clique(w, botao(f, "Seg"));
    await espera(5);
    clique(w, botao(f, "Salvar"));
    await espera(100);
    ok(JSON.stringify(prefs(w).compromissos[0].dias) === "[4,6]", `${lado}: só quarta e sexta agora`);
    ok(!doc.querySelector("[data-modo-conflitos]") && doc.querySelector("[data-conflito-resolvido]"), `${lado}: sem conflito, volta sozinho com "Conflito resolvido"`);
    ok(!barraDe(doc), `${lado}: e sem barra de conflito`);

    // Esc e "Cancelar" fecham sem mudar nada
    clique(w, botao(ondeNovo(doc, mobile), "+ Compromisso"));
    await espera(30);
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(30);
    ok(!form(doc) && prefs(w).compromissos.length === 1, `${lado}: Esc fecha sem criar`);

    // --- Relatório -------------------------------------------------------------
    const snap = JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_grade_snapshot`) || "null");
    ok(snap && snap.compromissos && snap.compromissos[0].nome === "Estágio" && !snap.materias.some((m) => m.codigo === "Estágio"),
      `${lado}: o Relatório recebe o compromisso à parte das matérias`);
    clique(w, botao(doc, "4. Relatório"));
    await espera(80);
    ok(doc.querySelectorAll("td[data-compromisso='Estágio']").length > 0, `${lado}: e mostra o estágio na grade do Relatório`);
    clique(w, botao(doc, "3. Grade"));
    await espera(120);

    // --- Remover ---------------------------------------------------------------
    clique(w, doc.querySelector("[data-barra-compromissos] [data-compromisso]"));
    await espera(30);
    clique(w, botao(form(doc), "Remover"));
    await espera(80);
    ok((prefs(w).compromissos || []).length === 0 && !doc.querySelector("td[data-compromisso]") && !doc.querySelector("[data-barra-compromissos] [data-compromisso]"),
      `${lado}: "Remover" tira o compromisso da grade e das preferências`);
  }
  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHAS`);
  process.exit(falhas === 0 ? 0 : 1);
})();
