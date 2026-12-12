// Teste jsdom do "Sugerir matérias" na Grade (06/12/2026, rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 3: opção C para o
// botão, opção A para as sugeridas tracejadas na grade), contra
// preview/bundle.js, no celular e no PC. Confere também que o Planejar usa o
// mesmo motor. Aluno e turmas INVENTADOS de Engenharia Mecânica 2025.1: fez
// as fases 1 a 4; no plano, EMC5361 e EMC5407 (8 cr); o normal do curso é 24.
// - EMC5202, EMC5110, EEL5113 e EMC5417 cabem
// - EMC5506 só tem turma na terça 10:10, junto com a EMC5407
// - EMC5336 tem turma, mas lotada
// - (grade cheia) EMC5509, EMC5550 e EMC5507, da 6ª fase, também cabem
// Uso: node scripts/teste_grade_sugerir.js (jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSO = "mec_novo";
const PREFS = `ufsc_${CURSO}_grade_20271_FLO`;

const CURSOS = (() => {
  const c = fs.readFileSync(path.join(__dirname, "..", "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();
const FEITAS = CURSOS[CURSO].disciplinas.filter((m) => m.tipo === "obrigatoria" && m.fase <= 4).map((m) => m.id);

// [id, horasAula, vagasTotal, matriculados, _, vagasLivres, _, horários, profs]
const turma = (id, horarios, total = 40, livres = 40) => [id, 72, total, total - livres, 0, livres, 0, horarios, ["Profa. Inventada"]];
const MATRUFSC = {
  campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26",
  disciplinas: [
    ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("05215A", ["2.1330-2 / S1", "4.1330-2 / S1"])]],
    ["EMC5407", "Mecânica dos Fluidos I", [turma("05215", ["3.1010-2 / S2", "5.1010-2 / S2"])]],
    ["EMC5202", "Usinagem dos Materiais", [turma("05215", ["2.0820-2 / S3", "4.0820-2 / S3"])]],
    ["EMC5110", "Laboratório em Propriedades Mecânicas", [turma("05215", ["6.0820-2 / S4"])]],
    ["EEL5113", "Eletrotécnica Geral", [turma("05215", ["5.1330-2 / S5"])]],
    ["EMC5417", "Transmissão de Calor", [turma("06215", ["3.1330-2 / S6"])]],
    ["EMC5506", "Laboratório em Ciências Térmicas", [turma("05215", ["3.1010-2 / S7"])]],
    ["EMC5336", "Controle de Sistemas Dinâmicos", [turma("06215", ["6.1330-2 / S8"], 40, 0)]],
  ],
};
// Só no cenário da grade cheia: mais três da 6ª fase com turma que cabe
const EXTRAS = [
  ["EMC5509", "Conformação de Metais", [turma("06215", ["6.1330-2 / S9"])]],
  ["EMC5550", "Projeto de Máquinas", [turma("06215", ["2.1010-2 / S10"])]],
  ["EMC5507", "Máquinas Térmicas", [turma("06215", ["4.1010-2 / S11"])]],
];
const SUGERIDAS = ["EMC5202", "EMC5110", "EEL5113", "EMC5417"];

function makeDom(mobile, plano = ["EMC5361", "EMC5407"], prefs = null, extras = false) {
  const dadosTurmas = extras ? { ...MATRUFSC, disciplinas: [...MATRUFSC.disciplinas, ...EXTRAS] } : MATRUFSC;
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
    Promise.resolve({ ok: true, json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271", "20262"] } : dadosTurmas) });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(FEITAS));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(plano));
  if (prefs) w.localStorage.setItem(PREFS, JSON.stringify(prefs));
  w.localStorage.setItem("plangrad_debug_eventos", "1");
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const plano = (w) => JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_plan`) || "[]");
const sugeridas = (doc) => [...doc.querySelectorAll("[data-linha-sugerida]")].map((l) => l.getAttribute("data-linha-sugerida"));
// Celular (12/12/2026): o "Sugerir matérias" discreto fica na folha do "+ Matéria",
// e o "+ Compromisso" embaixo da lista
const abrirMais = async (w, doc, mobile) => {
  if (mobile && !doc.querySelector("[data-folha-busca]")) {
    clique(w, doc.querySelector("[data-mais-materia]"));
    await espera(30);
  }
};
const fecharMais = async (w, doc) => {
  if (!doc.querySelector("[data-folha-busca]")) return;
  doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await espera(30);
};
// Quantos "Sugerir matérias" há fora do cartão (no celular, abrindo o "+ Matéria")
const discretos = async (w, doc, mobile) => {
  await abrirMais(w, doc, mobile);
  const n = [...doc.querySelectorAll("[data-sugerir-materias]")].filter((b) => !b.closest("[data-cartao-grade-leve]")).length;
  await fecharMais(w, doc);
  return n;
};
const sugerirDiscreto = async (w, doc, mobile) => {
  await abrirMais(w, doc, mobile);
  clique(w, [...doc.querySelectorAll("[data-sugerir-materias]")].find((b) => !b.closest("[data-cartao-grade-leve]")));
};
const mesmas = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const dom = makeDom(mobile);
    const w = dom.window, doc = w.document;
    const eventos = [];
    const logOriginal = w.console.info;
    w.console.info = (...a) => {
      if (a[0] === "[PlanGrad evento]") eventos.push(a);
      else logOriginal(...a);
    };
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);

    // --- Grade leve: o cartão -------------------------------------------------
    let cartao = doc.querySelector("[data-cartao-grade-leve]");
    ok(cartao && cartao.textContent.includes("Sua grade tem 8 créditos") && cartao.textContent.includes("o normal é uns 24 por semestre"),
      `${lado}: grade leve mostra o cartão "Sua grade tem 8 créditos … uns 24"`);
    ok(doc.querySelectorAll("[data-sugerir-materias]").length === 1, `${lado}: com o cartão, só um botão "Sugerir matérias" (o discreto some)`);
    clique(w, cartao.querySelector("[data-sugerir-materias]"));
    await espera(120);

    // --- As sugeridas ---------------------------------------------------------
    ok(mesmas(sugeridas(doc), SUGERIDAS), `${lado}: sugere as quatro que cabem (${sugeridas(doc)})`);
    ok(mesmas(plano(w), ["EMC5361", "EMC5407"]), `${lado}: nada entra no plano sem "Manter"`);
    const barra = doc.querySelector("[data-barra-sugeridas]");
    ok(barra && barra.textContent.includes("4 sugeridas (13 cr)") && barra.textContent.includes("todas cabem na sua grade"),
      `${lado}: barra "4 sugeridas (13 cr), todas cabem na sua grade"`);
    ok(doc.body.textContent.includes("+ 13 sugeridos"), `${lado}: créditos "8 + 13 sugeridos"`);
    ok(!doc.querySelector("[data-cartao-grade-leve]") && (await discretos(w, doc, mobile)) === 1,
      `${lado}: com sugeridas esperando, o cartão sai e volta o botão discreto`);
    const linha5202 = doc.querySelector('[data-linha-sugerida="EMC5202"]');
    ok(linha5202 && linha5202.textContent.includes("Usinagem dos Materiais") && linha5202.textContent.includes("Obrigatória da 5ª fase") && botao(linha5202, "Manter"),
      `${lado}: a linha diz o nome, "Obrigatória da 5ª fase" e tem "Manter"`);
    ok(doc.querySelectorAll("td[data-sugerida]").length >= 8 && doc.querySelector('td[data-sugerida][data-celula="EMC5202"]'),
      `${lado}: as sugeridas aparecem tracejadas na grade da semana`);
    ok(!doc.querySelector("td[data-conflito]") && !doc.querySelector("[data-barra-conflitos]"), `${lado}: e nenhum conflito`);
    const nota = doc.querySelector("[data-nota-sugestao]");
    ok(nota && nota.textContent.includes("Ficou de fora: EMC5506 · Laboratório em Ciências Térmicas, em conflito com a EMC5407 (ter 10:10)."),
      `${lado}: "Ficou de fora: EMC5506 …, em conflito com a EMC5407 (ter 10:10)."`);
    ok(nota && nota.textContent.includes("Sem turma com vaga neste semestre: EMC5336."), `${lado}: "Sem turma com vaga neste semestre: EMC5336."`);
    const ev = eventos.find((e) => e[1] === "sugestao_usada");
    ok(ev && ev[2].origem === "grade" && ev[2].sugeridas === 4 && ev[2].cortadas === 1 && ev[2].sem_vaga === 1 && !JSON.stringify(ev[2]).includes("EMC"),
      `${lado}: evento sugestao_usada com origem "grade", só contagens`);

    // O Relatório não leva as sugeridas
    const snap = JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_grade_snapshot`) || "null");
    ok(snap && mesmas(snap.materias.map((m) => m.codigo), ["EMC5361", "EMC5407"]), `${lado}: a grade do Relatório não leva as sugeridas`);

    // --- Manter e × -----------------------------------------------------------
    clique(w, botao(doc.querySelector('[data-linha-sugerida="EMC5202"]'), "Manter"));
    await espera(80);
    ok(plano(w).includes("EMC5202"), `${lado}: "Manter" põe a EMC5202 no plano`);
    ok(doc.querySelector('[data-linha-materia="EMC5202"]') && !doc.querySelector('[data-linha-sugerida="EMC5202"]'), `${lado}: e ela vira uma linha normal`);
    ok(eventos.some((e) => e[1] === "sugestao_mantida" && e[2].origem === "grade"), `${lado}: evento sugestao_mantida`);
    clique(w, doc.querySelector('[data-linha-sugerida="EMC5110"] button[aria-label="Tirar a sugestão EMC5110"]'));
    await espera(60);
    ok(mesmas(sugeridas(doc), ["EEL5113", "EMC5417"]) && !plano(w).includes("EMC5110"), `${lado}: o × tira a sugestão sem tocar no plano`);
    ok(doc.querySelector("[data-barra-sugeridas]").textContent.includes("2 sugeridas (6 cr)"), `${lado}: a barra conta as que sobraram`);

    // --- Troca de aba: as sugeridas continuam ----------------------------------
    clique(w, botao(doc, "2. Planejar"));
    await espera(80);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);
    ok(mesmas(sugeridas(doc), ["EEL5113", "EMC5417"]), `${lado}: ao voltar para a Grade, as sugeridas continuam`);

    // --- A grade muda depois: a sugerida que não cabe mais fica cinza ----------
    clique(w, botao(doc.querySelector(mobile ? "[data-acoes-grade]" : "[data-barra-compromissos]"), "+ Compromisso"));
    await espera(40);
    const f = doc.querySelector("[data-form-compromisso]");
    clique(w, botao(f, "Ter"));
    await espera(10);
    clique(w, botao(f, "Adicionar"));
    await espera(100);
    const l5417 = doc.querySelector('[data-linha-sugerida="EMC5417"]');
    ok(l5417 && l5417.getAttribute("data-invalida") === "true" && /[Nn]ão cabe mais na sua grade/.test(l5417.textContent) && !botao(l5417, "Manter"),
      `${lado}: compromisso na terça à tarde: a EMC5417 fica cinza, "não cabe mais", sem "Manter"`);
    ok(!doc.querySelector('td[data-sugerida][data-celula="EMC5417"]') && doc.querySelector('td[data-sugerida][data-celula="EEL5113"]'),
      `${lado}: e sai da grade da semana; a EEL5113 continua tracejada`);

    // --- "Tirar as sugestões" ---------------------------------------------------
    clique(w, botao(doc.querySelector("[data-barra-sugeridas]"), "Tirar as sugestões"));
    await espera(60);
    ok(sugeridas(doc).length === 0 && !doc.querySelector("[data-barra-sugeridas]") && !doc.querySelector("[data-nota-sugestao]"),
      `${lado}: "Tirar as sugestões" limpa tudo`);
    ok(!doc.querySelector("[data-cartao-grade-leve]") && (await discretos(w, doc, mobile)) === 1,
      `${lado}: o cartão não volta (ele já viu a sugestão e escolheu menos créditos); fica o botão discreto`);
    ok(JSON.parse(w.localStorage.getItem(PREFS)).cartaoLeveVisto === true, `${lado}: guardado nas preferências do semestre`);

    // --- Trocar de semestre limpa -------------------------------------------------
    await sugerirDiscreto(w, doc, mobile);
    await espera(120);
    ok(sugeridas(doc).length > 0, `${lado}: sugeriu de novo`);
    const selSem = [...doc.querySelectorAll("select")].find((s) => [...s.options].some((o) => o.value === "20262"));
    selSem.value = "20262";
    selSem.dispatchEvent(new w.Event("change", { bubbles: true }));
    await espera(150);
    ok(sugeridas(doc).length === 0, `${lado}: trocar de semestre tira as sugeridas`);

    // --- O Planejar usa o mesmo motor ---------------------------------------------
    clique(w, botao(doc, "2. Planejar"));
    await espera(80);
    clique(w, botao(doc, "✨ Sugerir matérias"));
    await espera(200);
    if (mobile) {
      // No celular as fases são um acordeão: abre a 6ª
      const f6 = [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith("6ª Fase"));
      if (f6) clique(w, f6);
      await espera(60);
    }
    const card = (id) => doc.querySelector(`[data-materia="${id}"]`);
    ok(card("EMC5506") && card("EMC5506").textContent.includes("incompatível com EMC5407"), `${lado}: no Planejar, a EMC5506 também diz "incompatível com EMC5407"`);
    ok(card("EMC5336") && card("EMC5336").textContent.includes("sem turma com vaga neste semestre"), `${lado}: e a lotada diz "sem turma com vaga neste semestre"`);
    ok(card("EMC5417") && card("EMC5417").textContent.includes("incompatível com o compromisso “Compromisso”"),
      `${lado}: e respeita o compromisso da Grade (a EMC5417 bate com ele)`);
    const evp = eventos.filter((e) => e[1] === "sugestao_usada").pop();
    ok(evp && evp[2].origem === "planejar", `${lado}: evento sugestao_usada com origem "planejar"`);
    w.console.info = logOriginal;
  }
  // --- Cartão: dispensar, 80% e grade cheia (Gabriel, 06/12) ---------------------
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    // Dispensar: "Estou ciente" no PC, × no celular
    let w = makeDom(mobile).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);
    const cartao = doc.querySelector("[data-cartao-grade-leve]");
    const fechar = mobile ? cartao.querySelector('button[aria-label="Fechar o aviso de poucos créditos"]') : botao(cartao, "Estou ciente");
    ok(fechar && (mobile ? !botao(cartao, "Estou ciente") : !cartao.querySelector('button[aria-label^="Fechar"]')),
      `${lado}: o cartão tem ${mobile ? "só o ×" : "“Estou ciente”"}`);
    clique(w, fechar);
    await espera(60);
    ok(!doc.querySelector("[data-cartao-grade-leve]") && (await discretos(w, doc, mobile)) === 1 && sugeridas(doc).length === 0,
      `${lado}: dispensado, o cartão some, volta o botão discreto e nada é sugerido`);
    const prefs = JSON.parse(w.localStorage.getItem(PREFS));
    w = makeDom(mobile, ["EMC5361", "EMC5407"], prefs).window;
    doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);
    ok(!doc.querySelector("[data-cartao-grade-leve]"), `${lado}: e não volta ao abrir o site de novo`);

    // 80%: 21 de 24 créditos já é uma boa quantidade
    w = makeDom(mobile, ["EMC5361", "EMC5407", "EMC5202", "EMC5110", "EEL5113", "EMC5417"]).window;
    doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);
    ok(!doc.querySelector("[data-cartao-grade-leve]") && (await discretos(w, doc, mobile)) === 1, `${lado}: com 21 de 24 créditos (mais de 80%), sem cartão`);

    // Grade cheia (24 de 24): o botão ainda sugere, com aviso leve
    w = makeDom(mobile, ["EMC5361", "EMC5407", "EMC5202", "EMC5110", "EEL5113", "EMC5417", "EMC5509"], null, true).window;
    doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);
    ok(doc.body.textContent.includes("Créditos: 24"), `${lado}: grade com 24 créditos, o normal do curso`);
    await sugerirDiscreto(w, doc, mobile);
    await espera(120);
    ok(mesmas(sugeridas(doc), ["EMC5507"]), `${lado}: o botão funciona e sugere a mais (${sugeridas(doc)})`);
    ok(doc.body.textContent.includes("+ 4 sugeridos"), `${lado}: até o máximo da Mecânica 2025.1 (29): a EMC5507 entra (28), a EMC5550 passaria (31)`);
    let nota = doc.querySelector("[data-nota-sugestao]");
    ok(nota && nota.textContent.includes("No momento, sua grade já possui os créditos esperados, cuidado para não se sobrecarregar!"),
      `${lado}: com o aviso leve de sobrecarga (24 de 24)`);
    clique(w, botao(doc.querySelector('[data-linha-sugerida="EMC5507"]'), "Manter"));
    await espera(80);
    ok(plano(w).includes("EMC5507"), `${lado}: e dá para manter (28 créditos)`);
    nota = doc.querySelector("[data-nota-sugestao]");
    ok(nota && nota.textContent.includes("No momento, sua grade possui 4 créditos a mais que o esperado, cuidado para não se sobrecarregar!"),
      `${lado}: o aviso acompanha os créditos de agora ("possui 4 créditos a mais")`);

    // No máximo do curso (31): não sugere nada e diz por quê
    w = makeDom(mobile, ["EMC5361", "EMC5407", "EMC5202", "EMC5110", "EEL5113", "EMC5417", "EMC5509", "EMC5550", "EMC5507"], null, true).window;
    doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);
    await sugerirDiscreto(w, doc, mobile);
    await espera(120);
    nota = doc.querySelector("[data-nota-sugestao]");
    ok(sugeridas(doc).length === 0 && nota && nota.textContent.includes("Sua grade tem 31 créditos, acima do máximo do seu curso (29 por semestre). Não sugeri nada."),
      `${lado}: com 31 créditos (o máximo do curso é 29), nada sugerido, e diz por quê`);
    // O Planejar mostra o Mín e o Máx do currículo, não 14 e 31 fixos
    clique(w, botao(doc, "2. Planejar"));
    await espera(80);
    ok(doc.body.textContent.includes("Mín: 13") && doc.body.textContent.includes("Máx: 29"), `${lado}: o Planejar mostra "Mín: 13" e "Máx: 29" (Mecânica 2025.1)`);
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHAS`);
  process.exit(falhas === 0 ? 0 : 1);
})();
