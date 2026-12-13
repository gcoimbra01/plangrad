// Teste jsdom da revisão do celular, etapa 4 (13/12/2026; rascunho
// https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr), contra preview/bundle.js:
// instrução recolhida com "Como funciona?" (aberta só na 1ª visita de cada
// aba), botão de seguir na barra fixa de cada aba e "Recomeçar do zero" no
// Início. Aluno e turmas INVENTADOS (Mecânica 2025.1).
// Uso: node scripts/teste_abas_celular.js  (requer jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSO = "mec_novo";
const PREFS = `ufsc_${CURSO}_grade_20271_FLO`;

const turma = (id, horarios) => [id, 72, 40, 28, 0, 12, 0, horarios, ["Profa. Inventada"]];
const DISCIPLINAS = [
  ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("05215A", ["3.1010-2 / S1", "5.1010-2 / S1"])]],
  ["EMC5407", "Mecânica dos Fluidos I", [turma("05215", ["3.1010-2 / S2", "6.1010-2 / S2"])]],
  ["EMC5110", "Laboratório em Propriedades Mecânicas", [turma("05215", ["6.0820-2 / L1"])]],
  ["EMC5202", "Usinagem dos Materiais", [turma("05215", ["2.0820-2 / S3", "4.0820-2 / S3"])]],
  ["EEL5113", "Eletrotécnica Geral", [turma("05215", ["5.1330-2 / S4"])]],
];
const SEM_CONFLITO = ["EMC5110", "EMC5202", "EEL5113"];
const COM_CONFLITO = ["EMC5361", "EMC5407", "EMC5110"];

function makeDom({ mobile, feitas = ["EMC5807"], plan = [], extra = {} }) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.scrollBy = () => {};
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = (q) => ({
    matches: q.includes("max-width") ? mobile : q.includes("coarse") ? mobile : false,
    media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  });
  w.fetch = (url) =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve(
          String(url).includes("index.json")
            ? { semesters: ["20271"] }
            : { campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26", disciplinas: DISCIPLINAS }
        ),
    });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(feitas));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(plan));
  for (const [k, v] of Object.entries(extra)) w.localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const aba = (doc, n) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(n));
const ir = async (w, doc, n) => {
  clique(w, aba(doc, n));
  await espera(80);
};
const instrucao = (doc, a) => doc.querySelector(`[data-instrucao="${a}"]`);
const aberta = (doc, a) => instrucao(doc, a) && instrucao(doc, a).getAttribute("data-aberta") === "sim";
const ls = (w, k) => w.localStorage.getItem(k);

let falhas = 0;
let total = 0;
const ok = (cond, msg) => { total++; console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  // ---------- Celular: instrução recolhida ----------
  {
    const w = makeDom({ mobile: true, plan: SEM_CONFLITO }).window, doc = w.document;
    await espera(80);
    await ir(w, doc, "1. Histórico");
    ok(aberta(doc, "historico"), "celular: na 1ª visita, a instrução do Histórico vem aberta");
    ok(instrucao(doc, "historico").textContent.includes("Marque tudo que você já passou"), "celular: o texto longo de sempre está lá");
    ok(JSON.parse(ls(w, "plangrad_instrucoes_vistas")).includes("historico"), "celular: a visita fica guardada");
    clique(w, botao(instrucao(doc, "historico"), "Recolher"));
    await espera(30);
    ok(!aberta(doc, "historico") && instrucao(doc, "historico").textContent.includes("Toque nas matérias que você já passou"),
      "celular: \"Recolher\" deixa só a linha curta");
    const comoFunciona = botao(instrucao(doc, "historico"), "Como funciona?");
    ok(comoFunciona && comoFunciona.getAttribute("aria-expanded") === "false", "celular: a linha tem \"Como funciona?\" (fechado para o leitor de tela)");
    clique(w, comoFunciona);
    await espera(30);
    ok(aberta(doc, "historico"), "celular: \"Como funciona?\" abre o texto longo");

    await ir(w, doc, "2. Planejar");
    ok(aberta(doc, "planejar") && doc.querySelector("[data-cores-planejar]"), "celular: 1ª visita ao Planejar, aberta e com as cores");
    const cores = doc.querySelector("[data-cores-planejar]").textContent;
    ok(["Liberada", "No seu plano", "Trancada", "Já feita"].every((c) => cores.includes(c)), "celular: as quatro cores explicadas");

    await ir(w, doc, "1. Histórico");
    ok(instrucao(doc, "historico") && !aberta(doc, "historico"), "celular: voltando ao Histórico, a instrução vem recolhida");
    await ir(w, doc, "2. Planejar");
    ok(!aberta(doc, "planejar") && !doc.querySelector("[data-cores-planejar]"), "celular: voltando ao Planejar, recolhida (cores escondidas)");
    clique(w, botao(instrucao(doc, "planejar"), "Como funciona?"));
    await espera(30);
    ok(doc.querySelector("[data-cores-planejar]"), "celular: \"Como funciona?\" do Planejar mostra as cores");

    await ir(w, doc, "3. Grade");
    await espera(150);
    ok(aberta(doc, "grade") && instrucao(doc, "grade").textContent.includes("logo abaixo"), "celular: 1ª visita à Grade, aberta (\"logo abaixo\", não \"acima\")");
    await ir(w, doc, "4. Relatório");
    ok(aberta(doc, "relatorio"), "celular: 1ª visita ao Relatório, aberta");
    await ir(w, doc, "3. Grade");
    await espera(150);
    ok(!aberta(doc, "grade"), "celular: voltando à Grade, recolhida");
    await ir(w, doc, "4. Relatório");
    ok(!aberta(doc, "relatorio") && instrucao(doc, "relatorio").textContent.includes("baixe em PDF"), "celular: voltando ao Relatório, recolhida");
  }

  // Já vistas em outra visita ao site (e vale para outro curso também)
  {
    const w = makeDom({ mobile: true, extra: { plangrad_instrucoes_vistas: ["historico"] } }).window, doc = w.document;
    await espera(80);
    await ir(w, doc, "1. Histórico");
    ok(!aberta(doc, "historico"), "celular: instrução já vista numa visita anterior vem recolhida");
  }

  // ---------- Celular: botão de seguir na barra fixa ----------
  {
    const w = makeDom({ mobile: true, feitas: ["EMC5807", "EMC5101"] }).window, doc = w.document;
    await espera(80);
    await ir(w, doc, "1. Histórico");
    const rod = doc.querySelector("[data-rodape-historico]");
    ok(rod && rod.textContent.includes("2 matérias marcadas"), "celular: Histórico com a barra \"2 matérias marcadas\"");
    ok(botao(rod, "Planejar →"), "celular: a barra do Histórico tem \"Planejar →\"");
    ok(!doc.body.textContent.includes("Não cursada") && !botao(doc, "Ir para o Planejamento →"), "celular: sem a legenda e sem o botão do fim");
    const opt = botao(rod, "Optativas:");
    ok(opt && /Optativas: \d+h de \d+h/.test(opt.textContent), "celular: a barra mostra as horas de optativas");
    clique(w, opt);
    await espera(60);
    ok(doc.querySelector("[data-gaveta-optativas], [role=dialog]"), "celular: tocar nas optativas da barra abre a gaveta");
    w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(40);
    clique(w, botao(doc.querySelector("[data-rodape-historico]"), "Planejar →"));
    await espera(60);
    ok(doc.querySelector("[data-rodape-plano]") && !doc.querySelector("[data-rodape-historico]"), "celular: \"Planejar →\" leva ao Planejar (com o \"Seu plano\")");
    clique(w, botao(doc.querySelector("[data-rodape-plano]"), "Grade →"));
    await espera(150);
    ok(!doc.querySelector("[data-rodape-grade]") && !doc.querySelector("[data-rodape-conflito]"), "celular: Grade sem matérias não tem barra");
  }
  {
    const w = makeDom({ mobile: true, plan: SEM_CONFLITO }).window, doc = w.document;
    await espera(80);
    await ir(w, doc, "3. Grade");
    await espera(200);
    const rod = doc.querySelector("[data-rodape-grade]");
    ok(rod && rod.textContent.includes("3 matérias na grade") && rod.textContent.includes("Sem conflito"), "celular: Grade sem conflito, barra \"3 matérias na grade · Sem conflito\"");
    ok(!doc.querySelector("[data-rodape-conflito]"), "celular: sem conflito, sem o aviso laranja");
    ok(!botao(doc, "Ver o Relatório →"), "celular: o botão do fim saiu (está na barra)");
    clique(w, botao(rod, "Relatório →"));
    await espera(80);
    ok(doc.body.textContent.includes("Resumo para Matrícula"), "celular: \"Relatório →\" leva ao Relatório");
  }
  {
    const w = makeDom({ mobile: true, plan: COM_CONFLITO }).window, doc = w.document;
    await espera(80);
    await ir(w, doc, "3. Grade");
    await espera(200);
    const rod = doc.querySelector("[data-rodape-conflito]");
    ok(rod && botao(rod, "Resolver") && !botao(rod, "Relatório"), "celular: com conflito, a barra mostra só \"Resolver\" (escolha do Gabriel)");
    ok(!doc.querySelector("[data-rodape-grade]"), "celular: com conflito, uma barra só");
  }

  // ---------- Celular: Recomeçar do zero ----------
  {
    const extra = {
      [`ufsc_${CURSO}_livres`]: [{ id: "XYZ1234", nome: "Optativa Inventada", cred: 2 }],
      [`ufsc_${CURSO}_plano_extras`]: [{ id: "XYZ9999", nome: "Outra Inventada", cred: 4 }],
      [PREFS]: { extras: [], excluidas: [], turmasDesmarcadas: ["EMC5361|05215A"], turmasForcadas: [], ordem: [], trocas: {},
        compromissos: [{ id: "c1", nome: "Estágio", dias: [2, 4], inicio: "1330", fim: "1800" }], favoritas: ["a", "b"], combEscolhida: "" },
      [`ufsc_${CURSO}_grade_snapshot`]: { qualquer: 1 },
      [`ufsc_${CURSO}_planejar_sem_hist`]: "sim",
      ufsc_sin_done: ["INE5401"],
      plangrad_pref_horario: { cedo: true },
      plangrad_instrucoes_vistas: ["historico"],
    };
    const w = makeDom({ mobile: true, feitas: ["EMC5807", "EMC5101", "EMC5102"], plan: [...SEM_CONFLITO, "XYZ9999"], extra }).window, doc = w.document;
    await espera(80);
    const rec = botao(doc, "Recomeçar do zero");
    ok(rec && botao(doc, "Trocar de curso"), "celular: o cartão \"Continuar\" tem \"Recomeçar do zero\" ao lado de \"Trocar de curso\"");
    clique(w, rec);
    await espera(40);
    const f = doc.querySelector("[data-folha-recomecar]");
    ok(f && f.getAttribute("role") === "dialog", "celular: abre a folha de confirmação");
    const itens = f ? [...f.querySelectorAll("li")].map((li) => li.textContent) : [];
    ok(itens.includes("4 matérias marcadas no Histórico"), `celular: lista as matérias marcadas, com a optativa de outro curso (${itens.join(" | ")})`);
    ok(itens.includes("o plano com 4 matérias"), "celular: lista o plano, com a optativa de outro curso");
    ok(itens.includes("a grade e as turmas escolhidas"), "celular: lista a grade");
    ok(itens.includes("o compromisso fixo da Grade") && itens.includes("as 2 combinações favoritas"), "celular: lista compromissos e favoritas");
    ok(f.textContent.includes("preferências de horário continuam") && f.textContent.includes("Não dá para desfazer"), "celular: avisa que as preferências ficam e que não dá para desfazer");
    ok(f.textContent.includes("Engenharia Mecânica"), "celular: diz de qual curso");

    clique(w, botao(f, "Cancelar"));
    await espera(40);
    ok(!doc.querySelector("[data-folha-recomecar]") && JSON.parse(ls(w, `ufsc_${CURSO}_done`)).length === 3, "celular: \"Cancelar\" fecha sem apagar");

    clique(w, botao(doc, "Recomeçar do zero"));
    await espera(40);
    clique(w, botao(doc.querySelector("[data-folha-recomecar]"), "Apagar tudo"));
    await espera(120);
    const restantes = Object.keys(w.localStorage).filter((k) => k.startsWith(`ufsc_${CURSO}_`));
    const vazias = restantes.every((k) => ["[]", "null"].includes(ls(w, k)));
    ok(vazias && !ls(w, PREFS) && !ls(w, `ufsc_${CURSO}_plano_extras`) && !ls(w, `ufsc_${CURSO}_grade_snapshot`) && !ls(w, `ufsc_${CURSO}_planejar_sem_hist`),
      `celular: "Apagar tudo" apaga o curso inteiro (sobrou: ${restantes.map((k) => k + "=" + ls(w, k)).join(", ") || "nada"})`);
    ok(ls(w, "ufsc_sin_done") && ls(w, "plangrad_pref_horario") && ls(w, "plangrad_curso") && ls(w, "plangrad_instrucoes_vistas"),
      "celular: ficam os outros cursos, as preferências de horário, a escolha do curso e as instruções já vistas");
    ok(!doc.querySelector("[data-folha-recomecar]") && botao(doc, "Continuar →") && !doc.body.textContent.includes("matérias feitas"),
      "celular: volta ao Início, sem as contagens de antes");
    clique(w, botao(doc, "Continuar →"));
    await espera(60);
    ok(doc.querySelector("[data-rodape-historico]") && doc.querySelector("[data-rodape-historico]").textContent.includes("0 matérias marcadas"),
      "celular: \"Continuar\" leva ao Histórico zerado");
  }
  // Curso sem nada salvo: a folha não inventa itens
  {
    const w = makeDom({ mobile: true, feitas: [] }).window, doc = w.document;
    await espera(80);
    clique(w, botao(doc, "Recomeçar do zero"));
    await espera(40);
    const f = doc.querySelector("[data-folha-recomecar]");
    ok(f && f.querySelectorAll("li").length === 0 && f.textContent.includes("Engenharia Mecânica."), "celular: sem nada salvo, a folha não lista itens");
  }

  // ---------- PC: fica como está ----------
  {
    const w = makeDom({ mobile: false, plan: SEM_CONFLITO }).window, doc = w.document;
    await espera(80);
    ok(!botao(doc, "Recomeçar do zero") && botao(doc, "Trocar de curso"), "PC: sem \"Recomeçar do zero\" no Início");
    await ir(w, doc, "1. Histórico");
    ok(!doc.querySelector("[data-instrucao]") && doc.body.textContent.includes("Marque tudo que você já passou"), "PC: Histórico com a instrução inteira de sempre");
    ok(doc.body.textContent.includes("Não cursada") && botao(doc, "Ir para o Planejamento →") && !doc.querySelector("[data-rodape-historico]"), "PC: legenda e botão do fim, sem a barra nova");
    await ir(w, doc, "2. Planejar");
    ok(!doc.querySelector("[data-instrucao]") && doc.body.textContent.includes("Passe o mouse numa matéria"), "PC: Planejar com a instrução de sempre");
    await ir(w, doc, "3. Grade");
    await espera(200);
    ok(!doc.querySelector("[data-instrucao]") && botao(doc, "Ver o Relatório →") && !doc.querySelector("[data-rodape-grade]"), "PC: Grade com a instrução e o botão do fim de sempre");
    await ir(w, doc, "4. Relatório");
    ok(!doc.querySelector("[data-instrucao]") && doc.body.textContent.includes("Seu plano, pronto para a matrícula"), "PC: Relatório com a instrução de sempre");
    ok(!ls(w, "plangrad_instrucoes_vistas"), "PC: nada de instrução vista guardado");
  }

  // ---------- Relatório: "Limpar dados" usa a mesma limpeza ----------
  {
    const extra = { [`ufsc_${CURSO}_plano_extras`]: [{ id: "XYZ9999", nome: "Outra Inventada", cred: 4 }] };
    const w = makeDom({ mobile: false, plan: [...SEM_CONFLITO, "XYZ9999"], extra }).window, doc = w.document;
    w.confirm = () => true;
    w.alert = () => {};
    await espera(80);
    ok(ls(w, `ufsc_${CURSO}_plano_extras`), "Relatório: (antes) a optativa de outro curso está no plano");
    await ir(w, doc, "4. Relatório");
    const limpar = [...doc.querySelectorAll("button")].find((b) => b.textContent.includes("Limpar dados"));
    ok(limpar, "Relatório: tem o \"Limpar dados\"");
    clique(w, limpar);
    await espera(80);
    ok(!ls(w, `ufsc_${CURSO}_plano_extras`) && JSON.parse(ls(w, `ufsc_${CURSO}_plan`)).length === 0,
      "Relatório: \"Limpar dados\" agora apaga também as optativas de outros cursos postas no plano");
  }

  console.log(falhas === 0 ? `\nTODOS OS TESTES PASSARAM (${total})` : `\n${falhas} FALHAS de ${total}`);
  process.exit(falhas === 0 ? 0 : 1);
})();
