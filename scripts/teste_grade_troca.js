// Teste jsdom do "Trocar de matéria" no modo "só os conflitos" da Grade
// (07/12/2026, rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln:
// "Ver a troca" e "Trocar de matéria?"), contra preview/bundle.js, no celular e
// no PC. Aluno e turmas INVENTADOS de Engenharia Mecânica 2025.1: fez as fases
// 1 a 4; no plano, EMC5361, EMC5407, EMC5110 e EMC5506 (14 cr).
// - EMC5110 × EMC5506 (sex 08:20), as duas com a mesma importância: sai a mais
//   de baixo (EMC5506). A 05215C da EMC5506 caberia, mas está lotada.
// - Entra a EMC5509 (3 cr, 6ª fase, ter 13:30): as mais importantes batem
//   (EEL5113 na sex 08:20, EMC5202 na ter 10:10, EMC5417 na seg 13:30) e a
//   EMC5336 está lotada.
// - Janela: Esc, Cancelar e tocar fora não mudam nada; "Trocar" troca, a nova
//   fica no lugar da antiga na lista, o conflito acaba e a tela volta sozinha.
// - EMC5506 acima da EMC5407 na lista e batendo com ela: sai a EMC5506 mesmo
//   assim, porque a EMC5407 destrava muito mais (importância antes da ordem).
// - Ninguém cabe: sem caixa de troca, fica a recomendação "Deixar … para depois".
// - "Mostrar outra opção" (11/12/2026): sem outra que caiba, "Voltar à primeira opção".
// - Outra turma resolve: sem caixa de troca.
// Uso: node scripts/teste_grade_troca.js (jsdom no NODE_PATH)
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
const base = (emc5506) => [
  ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("05215A", ["2.1330-2 / S1", "4.1330-2 / S1"])]],
  ["EMC5407", "Mecânica dos Fluidos I", [turma("05215", ["3.1010-2 / S2", "5.1010-2 / S2"])]],
  ["EMC5110", "Laboratório em Propriedades Mecânicas", [turma("05215", ["6.0820-2 / L1"])]],
  ["EMC5506", "Laboratório em Ciências Térmicas", emc5506],
  // Candidatas: as mais importantes não cabem
  ["EEL5113", "Eletrotécnica Geral", [turma("05215", ["6.0820-2 / S5"])]],
  ["EMC5202", "Usinagem dos Materiais", [turma("05215", ["3.1010-2 / S3"])]],
  ["EMC5417", "Transmissão de Calor", [turma("06215", ["2.1330-2 / S6"])]],
  ["EMC5336", "Controle de Sistemas Dinâmicos", [turma("06215", ["6.1330-2 / S8"], 40, 0)]],
];
const EMC5509 = ["EMC5509", "Conformação de Metais", [turma("06215", ["3.1330-2 / S9"])]];
const EMC5506_SEX = [turma("05215A", ["6.0820-2 / L2"]), turma("05215C", ["4.1510-2 / L2"], 40, 0)];
const EMC5506_TER = [turma("05215A", ["3.1010-2 / L2"])];

function makeDom({ mobile, plano, disciplinas, prefs = null }) {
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
  const json = { campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26", disciplinas };
  w.fetch = (url) => Promise.resolve({ ok: true, json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271"] } : json) });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(FEITAS));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(plano));
  if (prefs) w.localStorage.setItem(PREFS, JSON.stringify(prefs));
  w.localStorage.setItem("plangrad_debug_eventos", "1");
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => raiz && [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const plano = (w) => JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_plan`) || "[]");
const linhasNaTela = (doc) => [...doc.querySelectorAll("[data-linha-materia]")].map((l) => l.getAttribute("data-linha-materia"));
const mesmas = (a, b) => JSON.stringify(a) === JSON.stringify(b);

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

async function abrirModo(w, doc) {
  await espera(60);
  clique(w, botao(doc, "3. Grade"));
  await espera(150);
  clique(w, botao(doc.querySelector("[data-barra-conflitos]"), "Resolver os conflitos"));
  await espera(120);
}
// Um conflito por vez (11/12/2026): vai com "Próximo conflito" até o grupo pedido
async function irAoGrupo(w, doc, chave) {
  for (let k = 0; k < 5 && !doc.querySelector(`[data-grupo-conflito="${chave}"]`); k++) {
    const b = botao(doc.querySelector("[data-modo-conflitos]"), "Próximo conflito");
    if (!b || b.disabled) break;
    clique(w, b);
    await espera(60);
  }
  return doc.querySelector(`[data-grupo-conflito="${chave}"]`);
}

(async () => {
  const PLANO = ["EMC5361", "EMC5407", "EMC5110", "EMC5506"];
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";

    // --- Cenário principal ----------------------------------------------------
    const dom = makeDom({ mobile, plano: PLANO, disciplinas: [...base(EMC5506_SEX), EMC5509] });
    const w = dom.window, doc = w.document;
    const eventos = [];
    const logOriginal = w.console.info;
    w.console.info = (...a) => {
      if (a[0] === "[PlanGrad evento]") eventos.push(a);
      else logOriginal(...a);
    };
    await abrirModo(w, doc);
    const grupo = doc.querySelector('[data-grupo-conflito="EMC5110+EMC5506"]');
    ok(grupo, `${lado}: modo "só os conflitos" com o grupo EMC5110 × EMC5506`);
    ok(grupo && grupo.querySelector("[data-lotada-caberia]").textContent.includes("A turma 05215C da EMC5506 (qua 15:10) caberia, mas está lotada."),
      `${lado}: a lotada que caberia`);
    const rec = grupo && grupo.querySelector("[data-recomenda]");
    ok(rec && rec.getAttribute("data-recomenda") === "EMC5506" && rec.textContent.includes("Para caber, a EMC5506 vai ter que ficar para o próximo semestre."),
      `${lado}: recomenda deixar a EMC5506 para depois (a mesma que a troca tira)`);
    const caixa = grupo && grupo.querySelector("[data-troca]");
    ok(caixa && caixa.getAttribute("data-troca") === "EMC5506>EMC5509", `${lado}: a troca tira a EMC5506 (empate de importância: a mais de baixo) e põe a EMC5509 (${caixa && caixa.getAttribute("data-troca")})`);
    ok(caixa && caixa.textContent.includes("Ou troque a EMC5506 · Laboratório em Ciências Térmicas pela EMC5509 · Conformação de Metais (3 cr, da sua 6ª fase), que cabe na sua grade."),
      `${lado}: texto da caixa ("Ou troque a … pela …") (${caixa && caixa.textContent})`);
    ok(botao(caixa, "Ver a troca") && botao(caixa, "Mostrar outra opção"), `${lado}: botões "Ver a troca" e "Mostrar outra opção"`);
    ok(grupo && grupo.textContent.includes("Prefere deixar outra para depois? Use o × dela."), `${lado}: e "Prefere deixar outra para depois?"`);

    // "Mostrar outra opção": só a EMC5509 cabe → avisa e deixa voltar
    clique(w, botao(caixa, "Mostrar outra opção"));
    await espera(80);
    const semOutra = doc.querySelector("[data-sem-outra-opcao]");
    ok(semOutra && semOutra.textContent.includes("Não há outra matéria que caiba no lugar.") && !doc.querySelector("[data-troca]"),
      `${lado}: sem outra que caiba: "Não há outra matéria que caiba no lugar."`);
    ok(doc.querySelector("[data-recomenda='EMC5506']"), `${lado}: a recomendação continua`);
    clique(w, botao(semOutra, "Voltar à primeira opção"));
    await espera(80);
    ok(doc.querySelector("[data-troca='EMC5506>EMC5509']"), `${lado}: "Voltar à primeira opção" traz a EMC5509 de volta`);

    // Abrir a janela
    const abrir = async () => {
      clique(w, botao(doc.querySelector('[data-grupo-conflito="EMC5110+EMC5506"] [data-troca]'), "Ver a troca"));
      await espera(60);
      return doc.querySelector("[data-confirmar-troca]");
    };
    let janela = await abrir();
    ok(janela && janela.getAttribute("data-confirmar-troca") === (mobile ? "folha" : "janela"), `${lado}: "Ver a troca" abre a ${mobile ? "folha que sobe" : "janela"}`);
    ok(janela && janela.getAttribute("role") === "dialog" && janela.textContent.includes("Trocar de matéria?"), `${lado}: título "Trocar de matéria?"`);
    const sai = janela && janela.querySelector("[data-troca-sai]");
    ok(sai && sai.textContent.includes("Sai do seu plano") && sai.textContent.includes("EMC5506 · Laboratório em Ciências Térmicas · 3 cr") && sai.textContent.includes("Fica para outro semestre."),
      `${lado}: "Sai do seu plano: EMC5506 · … · 3 cr · Fica para outro semestre."`);
    const entra = janela && janela.querySelector("[data-troca-entra]");
    ok(entra && entra.textContent.includes("Entra no plano") && entra.textContent.includes("EMC5509 · Conformação de Metais · 3 cr") && entra.textContent.includes("Turma 06215 · ter 13:30 · 40 vagas"),
      `${lado}: "Entra no plano: EMC5509 · … · Turma 06215 · ter 13:30 · 40 vagas"`);
    ok(janela && janela.querySelector("[data-troca-creditos]").textContent === "O semestre continua com 14 créditos.", `${lado}: "O semestre continua com 14 créditos."`);
    ok(doc.activeElement === janela, `${lado}: o foco vai para a janela`);
    ok(mesmas(plano(w), PLANO), `${lado}: abrir a janela não muda nada`);

    // Esc, Cancelar e tocar fora fecham sem mudar nada
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(40);
    ok(!doc.querySelector("[data-confirmar-troca]") && mesmas(plano(w), PLANO), `${lado}: Esc fecha sem trocar`);
    janela = await abrir();
    clique(w, botao(janela, "Cancelar"));
    await espera(40);
    ok(!doc.querySelector("[data-confirmar-troca]") && mesmas(plano(w), PLANO), `${lado}: Cancelar fecha sem trocar`);
    janela = await abrir();
    const fundo = janela.parentElement;
    fundo.dispatchEvent(new w.MouseEvent("mousedown", { bubbles: true }));
    await espera(40);
    ok(!doc.querySelector("[data-confirmar-troca]") && mesmas(plano(w), PLANO), `${lado}: tocar fora fecha sem trocar`);

    // Trocar
    janela = await abrir();
    clique(w, botao(janela, "Trocar"));
    await espera(150);
    ok(!doc.querySelector("[data-confirmar-troca]"), `${lado}: "Trocar" fecha a janela`);
    ok(mesmas(plano(w), ["EMC5361", "EMC5407", "EMC5110", "EMC5509"]), `${lado}: no plano, a EMC5509 no lugar da EMC5506 (${plano(w)})`);
    ok(!doc.querySelector("[data-modo-conflitos]") && doc.querySelector("[data-conflito-resolvido]"), `${lado}: sem conflito, a tela volta sozinha e diz "Conflitos resolvidos"`);
    ok(mesmas(linhasNaTela(doc), ["EMC5361", "EMC5407", "EMC5110", "EMC5509"]), `${lado}: na lista, a nova fica no lugar da antiga (${linhasNaTela(doc)})`);
    ok(doc.querySelector("td[data-celula='EMC5509']"), `${lado}: a EMC5509 aparece na grade`);
    const ev = eventos.find((e) => e[1] === "materia_trocada");
    ok(ev && ev[2].saem === 1 && ev[2].entram === 1 && ev[2].creditos_antes === 14 && ev[2].creditos_depois === 14 && !JSON.stringify(ev[2]).includes("EMC"),
      `${lado}: evento materia_trocada só com contagens (${ev && JSON.stringify(ev[2])})`);
    const snap = JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_grade_snapshot`));
    ok(snap && !snap.parcial && snap.materias.some((m) => m.codigo === "EMC5509") && !snap.materias.some((m) => m.codigo === "EMC5506"),
      `${lado}: o Relatório recebe a grade nova, sem conflito`);

    // --- Importância antes da ordem --------------------------------------------
    {
      const w2 = makeDom({ mobile, plano: ["EMC5506", "EMC5407", "EMC5361"], disciplinas: [...base(EMC5506_TER), EMC5509] }).window;
      await abrirModo(w2, w2.document);
      const c2 = w2.document.querySelector('[data-grupo-conflito] [data-troca]');
      ok(c2 && c2.getAttribute("data-troca").startsWith("EMC5506>"),
        `${lado}: EMC5506 em cima da EMC5407 na lista: sai a EMC5506 mesmo assim (a EMC5407 destrava 5 matérias) (${c2 && c2.getAttribute("data-troca")})`);
    }

    // --- Ninguém cabe -----------------------------------------------------------
    {
      const w3 = makeDom({ mobile, plano: PLANO, disciplinas: base(EMC5506_SEX) }).window;
      const d3 = w3.document;
      await abrirModo(w3, d3);
      const g = d3.querySelector('[data-grupo-conflito="EMC5110+EMC5506"]');
      ok(g && !g.querySelector("[data-troca]"), `${lado}: sem matéria que caiba, não aparece a troca`);
      ok(g && g.querySelector("[data-recomenda='EMC5506']") && botao(g, "Deixar a EMC5506 para depois"), `${lado}: fica a recomendação, "Deixar a EMC5506 para depois"`);
      clique(w3, botao(g, "Deixar a EMC5506 para depois"));
      await espera(100);
      ok(!JSON.parse(w3.localStorage.getItem(`ufsc_${CURSO}_plan`)).includes("EMC5506") && d3.querySelector("[data-conflito-resolvido]"),
        `${lado}: "Deixar … para depois" tira a EMC5506 do plano e resolve`);
    }

    // --- Outra turma resolve: sem troca ---------------------------------------------
    {
      const emc5361 = ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("05215A", ["3.1010-2 / S1"]), turma("05215B", ["2.1330-2 / S1"])]];
      const disc = [emc5361, ...base(EMC5506_SEX).slice(1), EMC5509];
      const prefs = { extras: [], excluidas: [], turmasDesmarcadas: ["EMC5361|05215B"], turmasForcadas: [], ordem: [], trocas: {} };
      const w4 = makeDom({ mobile, plano: PLANO, disciplinas: disc, prefs }).window;
      const d4 = w4.document;
      await abrirModo(w4, d4);
      const g1 = d4.querySelector('[data-grupo-conflito="EMC5361+EMC5407"]');
      ok(g1 && d4.querySelector("[data-modo-conflitos]").textContent.includes("Conflito 1 de 2"), `${lado}: dois conflitos, um por vez`);
      const g1Saida = g1 && Boolean(g1.querySelector("[data-saida-turma]")), g1Troca = g1 && Boolean(g1.querySelector("[data-troca]"));
      const g2 = await irAoGrupo(w4, d4, "EMC5110+EMC5506");
      ok(g1Saida && !g1Troca, `${lado}: grupo com outra turma: só "Usar a turma", sem troca`);
      ok(g2 && g2.querySelector("[data-troca]"), `${lado}: o outro grupo continua com a troca`);
    }
  }
  console.log(falhas === 0 ? "\nTodos os testes passaram." : `\n${falhas} falha(s).`);
  process.exit(falhas ? 1 : 0);
})();
