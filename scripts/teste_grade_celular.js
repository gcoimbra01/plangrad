// Teste jsdom da Grade no celular (revisão do celular, 12/12/2026, rascunho
// https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr), contra preview/bundle.js.
// Engenharia Mecânica 2025.1 com aluno e turmas INVENTADOS (os mesmos do
// teste_grade_conflitos.js):
// - linha enxuta (a turma da grade embaixo do nome; sem caixinha, setas e ×)
// - tocar abre as turmas numa folha: seções, conflito na turma, ordem, usar nas
//   combinações, tirar da grade, marcar/desmarcar todas, Pronto, Esc, tocar fora
// - semana de segunda a sábado, os 14 horários, só o número na célula
// - "+ Matéria" (busca e "Sugerir matérias" numa folha), "+ Compromisso", "Horários"
// - conflito fixo no rodapé com "Resolver"
// - no PC nada muda
// Uso: node scripts/teste_grade_celular.js (jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSO = "mec_novo";
const PREFS = `ufsc_${CURSO}_grade_20271_FLO`;

// [id, horasAula, vagasTotal, matriculados, _, vagasLivres, _, horários, professores]
const turma = (id, horarios, vagas = [40, 28, 12]) => [id, 72, vagas[0], vagas[1], 0, vagas[2], 0, horarios, ["Profa. Inventada"]];
const LOTADA = [40, 40, 0];
const DISCIPLINAS = [
  ["EMC5361", "Dinâmica de Corpos Rígidos", [
    turma("05215A", ["3.1010-2 / S1", "5.1010-2 / S1"]),
    turma("05215B", ["2.1330-2 / S1", "4.1330-2 / S1"]),
    turma("05215C", ["2.0820-2 / S1", "4.0820-2 / S1"]),
    turma("05215D", ["3.1510-2 / S1", "5.1510-2 / S1"], LOTADA),
  ]],
  ["EMC5407", "Mecânica dos Fluidos I", [turma("05215", ["3.1010-2 / S2", "6.1010-2 / S2"])]],
  ["EMC5110", "Laboratório em Propriedades Mecânicas", [turma("05215", ["6.0820-2 / L1"])]],
  ["EMC5202", "Usinagem dos Materiais", [turma("05215", ["2.0820-2 / S3", "4.0820-2 / S3"])]],
  ["EEL5113", "Eletrotécnica Geral", [turma("05215", ["5.1330-2 / S4"])]],
  ["EMC5506", "Laboratório em Ciências Térmicas", [
    turma("05215A", ["6.0820-2 / L2"]),
    turma("05215B", ["6.0820-2 / L3"]),
    turma("05215C", ["4.1510-2 / L2"], LOTADA),
  ]],
  ["EMC5505", "Mecanismos", [turma("A", ["2.0820-2 / S5"]), turma("B", ["3.0820-2 / S5"])]],
  ["EMC5507", "Elementos de Máquinas", [turma("A", ["2.0820-2 / S6"]), turma("B", ["3.0820-2 / S6"])]],
  ["EMC5509", "Conformação de Metais", [turma("A", ["2.0820-2 / S7"]), turma("B", ["3.0820-2 / S7"])]],
  ["EMC5003", "Tecnologia e Desenvolvimento", [turma("A", [], [0, 0, 0])]],
];
const matrufsc = (antesDaMatricula) => ({
  campus: "FLO",
  cursos: [],
  data_extracao: "05/12/26 - 15:26",
  disciplinas: antesDaMatricula
    ? DISCIPLINAS.map(([c, n, ts]) => [c, n, ts.map((t) => (t[2] > 0 && t[5] > 0 ? [t[0], t[1], t[2], 0, 0, t[2], 0, t[7], t[8]] : t))])
    : DISCIPLINAS,
});

function makeDom({ mobile, plan, prefs, antesDaMatricula = false }) {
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
      json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271"] } : matrufsc(antesDaMatricula)),
    });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(["EMC5807"]));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(plan));
  if (prefs) w.localStorage.setItem(PREFS, JSON.stringify(prefs));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const ls = (w, k) => JSON.parse(w.localStorage.getItem(k) || "null");
const linha = (doc, c) => doc.querySelector(`[data-linha-materia="${c}"]`);
const linhasNaTela = (doc) => [...doc.querySelectorAll("[data-linha-materia]")].map((l) => l.getAttribute("data-linha-materia"));
// Celular (12/12/2026): o conflito fica fixo no rodapé, com "Resolver", e as
// turmas abrem numa folha ao tocar na matéria
const _turmaNoPainel = (doc, id) => doc.querySelector(`[data-painel-turmas] tr[data-turma="${id}"], [data-folha-turmas] label[data-turma="${id}"]`);
const barraDe = (doc) => doc.querySelector("[data-barra-conflitos], [data-rodape-conflito]");
const RESOLVER = (mobile) => (mobile ? "Resolver" : "Resolver os conflitos");
const painelDe = (doc, c) => doc.querySelector(`[data-painel-turmas="${c}"], [data-folha-turmas="${c}"]`);
const abrir = (w, doc, c, mobile) => clique(w, mobile ? linha(doc, c).querySelector("button") : linha(doc, c));

const PLANO1 = ["EMC5361", "EMC5407", "EMC5110", "EMC5202", "EEL5113", "EMC5506"];
const PREFS1 = { extras: [], excluidas: [], turmasDesmarcadas: ["EMC5361|05215B", "EMC5361|05215C"], turmasForcadas: [], ordem: [], trocas: {} };

let falhas = 0;
let total = 0;
const ok = (cond, msg) => { total++; console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };
const esc = (w) => w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
const folha = (doc) => doc.querySelector("[data-folha-turmas]");

(async () => {
  // ===== Celular =====
  {
    const w = makeDom({ mobile: true, plan: PLANO1, prefs: PREFS1 }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);

    // --- Linha enxuta ---------------------------------------------------------
    const l5202 = linha(doc, "EMC5202");
    ok(l5202 && l5202.textContent.includes("Usinagem dos Materiais") && l5202.textContent.includes("Turma 05215 · seg e qua 08:20"),
      `linha enxuta: código, nome e a turma da grade embaixo ("${l5202 && l5202.textContent}")`);
    ok(l5202 && !l5202.querySelector("input[type=checkbox]") && ![...l5202.querySelectorAll("button")].some((b) => ["×", "▲", "▼"].includes(b.textContent.trim())),
      "linha enxuta: sem caixinha, setas ou × (foram para a folha)");
    ok(l5202 && l5202.querySelector("button").getAttribute("aria-label") === "Ver as turmas da EMC5202 · Usinagem dos Materiais", "a linha é um botão com nome para leitor de tela");
    ok(linha(doc, "EMC5361").textContent.includes("Conflito com EMC5407 (ter 10:10)"), "em conflito, a linha diz com quem e quando");
    ok(!doc.querySelector("[data-painel-turmas]"), "sem o painel de turmas embaixo da grade");

    // --- Semana inteira -------------------------------------------------------
    const ths = [...doc.querySelectorAll("[data-grade-semana] thead th")].map((th) => th.textContent).filter(Boolean);
    ok(JSON.stringify(ths) === '["Seg","Ter","Qua","Qui","Sex","Sáb"]', `semana de segunda a sábado (${ths})`);
    ok(doc.querySelectorAll("[data-grade-semana] td[data-hora]").length === 16 && doc.querySelectorAll("[data-grade-semana] [data-linha-intervalo]").length === 2,
      "os 14 horários (escolha do Gabriel) e as 2 linhas de intervalo (15/12)");
    // Desde 14/12 (regra do Gabriel): letras na 1ª aula do bloco, número na 2ª
    // (o resto em scripts/teste_celula_codigo.js)
    const c5202 = [...doc.querySelectorAll("td[data-celula='EMC5202']")].map((td) => td.textContent);
    ok(c5202.length > 0 && c5202.filter((x) => x === "EMC").length === c5202.length / 2 && c5202.filter((x) => x === "5202").length === c5202.length / 2 && doc.querySelector("td[data-celula='EMC5202']").getAttribute("title").startsWith("EMC5202"),
      `na célula, "EMC" na 1ª aula e "5202" na 2ª; o código inteiro no title (${c5202})`);
    const choque = doc.querySelector("td[data-conflito='EMC5361×EMC5407']");
    ok(choque && [...choque.querySelectorAll("span")].map((s) => s.textContent).join() === "5361,5407", "o choque com os dois números, um em cima do outro");

    // --- Botões embaixo da lista ---------------------------------------------
    const acoes = doc.querySelector("[data-acoes-grade]");
    ok(acoes && ["+ Matéria", "+ Compromisso", "Horários"].every((t) => botao(acoes, t)), "embaixo da lista: + Matéria, + Compromisso e Horários");
    ok(!doc.querySelector("input[placeholder^='Buscar matéria']") && !doc.querySelector("[data-barra-compromissos]"), "sem a busca no topo e sem a barra de compromissos vazia");
    ok(botao(doc, "Desmarcar as turmas de todas as matérias"), "o “limpar tudo” virou um link embaixo");

    // --- Conflito fixo no rodapé ----------------------------------------------
    const rodape = doc.querySelector("[data-rodape-conflito]");
    ok(rodape && rodape.textContent.includes("2 conflitos de horário") && rodape.textContent.includes("entre 4 matérias") && botao(rodape, "Resolver"),
      `rodapé fixo: "2 conflitos de horário · entre 4 matérias" e "Resolver"`);
    ok(!doc.querySelector("[data-barra-conflitos]"), "a barra laranja de cima não aparece no celular");
    const cssFolha = fs.readFileSync(path.join(__dirname, "..", "src", "FolhaGrade.module.css"), "utf8");
    ok(/\.rodapeConflito\s*\{[^}]*position:\s*fixed[^}]*bottom:\s*0/.test(cssFolha), "rodapé: position fixed embaixo (no CSS)");

    // --- Folha das turmas -----------------------------------------------------
    clique(w, linha(doc, "EMC5361").querySelector("button"));
    await espera(50);
    let f = folha(doc);
    ok(f && f.getAttribute("role") === "dialog" && f.getAttribute("aria-modal") === "true" && f.parentElement === doc.body, "tocar na matéria abre a folha (diálogo no <body>)");
    ok(f && doc.activeElement === f, "o foco vai para a folha");
    ok(f && f.querySelector("h2").textContent === "Dinâmica de Corpos Rígidos" && f.textContent.includes("EMC5361 · 4 créditos"), "título: nome, código e créditos");
    const secoes = f ? [...f.querySelectorAll("[data-secao-turmas]")].map((s) => s.getAttribute("data-secao-turmas")) : [];
    ok(JSON.stringify(secoes) === '["cabe","naoCabe","vaga"]', `seções: cabe, bate, lotadas (${secoes})`);
    ok(f && f.textContent.includes("Cabe na sua grade") && f.textContent.includes("Bate com outra matéria") && f.textContent.includes("Lotadas"), "títulos das seções do rascunho");
    const tA = f && f.querySelector("label[data-turma='05215A']");
    ok(tA && tA.textContent.includes("Turma 05215A · ter e qui 10:10") && tA.textContent.includes("Conflito com EMC5407 (ter 10:10)") && tA.querySelector("input").checked,
      "a turma que bate diz com quem e quando, e continua marcada");
    ok(f && f.querySelector("label[data-turma='05215B'] [data-vagas]").textContent === "12 livres", "vagas na turma");
    ok(f && !botao(f, "Só esta") && !f.textContent.includes("Só esta"), "sem o “Só esta” do PC");
    ok(document_has_no_preview(doc), "sem pré-visualização tracejada na grade");
    ok(f && f.textContent.includes("1ª de 6 na lista") && botao(f, "▲").disabled && !botao(f, "▼").disabled, "ordem na lista: 1ª de 6, ▲ desligado");
    ok(f && f.querySelector("input[aria-label='Incluir EMC5361 na grade']").checked, "“Usar nas combinações” marcado");
    ok(f && botao(f, "Tirar da grade e do plano"), "“Tirar da grade e do plano”");

    // Marcar uma turma pela folha
    clique(w, f.querySelector("label[data-turma='05215B'] input"));
    await espera(80);
    ok(!ls(w, PREFS).turmasDesmarcadas.includes("EMC5361|05215B"), "marcar a 05215B pela folha guarda nas preferências");
    ok(!doc.querySelector("[data-rodape-conflito]") || !doc.querySelector("[data-rodape-conflito]").textContent.includes("EMC5361"), "o conflito da EMC5361 some");
    ok(folha(doc), "a folha continua aberta (o aluno fecha com Pronto)");

    // ▼: desce na lista
    clique(w, botao(folha(doc), "▼"));
    await espera(50);
    ok(linhasNaTela(doc)[1] === "EMC5361" && folha(doc).textContent.includes("2ª de 6 na lista"), "▼ desce a matéria (agora 2ª de 6)");

    // Desmarcar todas / Marcar todas
    clique(w, botao(folha(doc), "Desmarcar todas"));
    await espera(60);
    ok(["05215A", "05215B", "05215C"].every((t) => ls(w, PREFS).turmasDesmarcadas.includes(`EMC5361|${t}`)), "“Desmarcar todas”");
    ok(linha(doc, "EMC5361").textContent.includes("nenhuma turma marcada"), "e a linha diz “nenhuma turma marcada”");
    clique(w, botao(folha(doc), "Marcar todas"));
    await espera(60);
    ok(!ls(w, PREFS).turmasDesmarcadas.some((k) => k.startsWith("EMC5361|")), "“Marcar todas”");

    // Usar nas combinações
    clique(w, folha(doc).querySelector("input[aria-label='Incluir EMC5361 na grade']"));
    await espera(60);
    ok(ls(w, PREFS).excluidas.includes("EMC5361") && linha(doc, "EMC5361").textContent.includes("Fora das combinações"), "desmarcar “Usar nas combinações”: a linha diz “Fora das combinações”");
    ok(folha(doc).textContent.includes("Esta matéria está fora das combinações"), "e a folha avisa");
    clique(w, folha(doc).querySelector("input[aria-label='Incluir EMC5361 na grade']"));
    await espera(60);

    // Fechar: Pronto, Esc e tocar fora
    clique(w, botao(folha(doc), "Pronto"));
    await espera(40);
    ok(!folha(doc), "“Pronto” fecha");
    // Já conferida: a linha fica cinza bem claro (pedido do Gabriel, 12/12); em conflito, o laranja vale mais
    ok(linha(doc, "EMC5361").hasAttribute("data-vista"), "a matéria aberta fica marcada como conferida");
    const cssLinha = fs.readFileSync(path.join(__dirname, "..", "src", "LinhaMateria.module.css"), "utf8");
    ok(/\.vista\s*\{\s*background:\s*#f3f4f6;?\s*\}/.test(cssLinha), "conferida = fundo cinza bem claro (no CSS)");
    ok(!linha(doc, "EMC5202").hasAttribute("data-vista"), "a que ainda não foi aberta não");
    clique(w, linha(doc, "EMC5202").querySelector("button"));
    await espera(40);
    esc(w);
    await espera(40);
    ok(!folha(doc), "Esc fecha");
    clique(w, linha(doc, "EMC5202").querySelector("button"));
    await espera(40);
    clique(w, folha(doc).previousElementSibling);
    await espera(40);
    ok(!folha(doc), "tocar fora fecha");

    // Tirar da grade e do plano
    clique(w, linha(doc, "EMC5110").querySelector("button"));
    await espera(40);
    clique(w, botao(folha(doc), "Tirar da grade e do plano"));
    await espera(40);
    const conf = folha(doc).querySelector("[data-confirmar-tirar]");
    ok(conf && conf.textContent.includes("Tirar a EMC5110 da grade e do plano?") && ls(w, `ufsc_${CURSO}_plan`).includes("EMC5110"),
      "o 1º toque só pergunta (teste do Gabriel: era fácil demais tirar sem querer)");
    clique(w, botao(conf, "Cancelar"));
    await espera(40);
    ok(!folha(doc).querySelector("[data-confirmar-tirar]") && botao(folha(doc), "Tirar da grade e do plano") && ls(w, `ufsc_${CURSO}_plan`).includes("EMC5110"), "“Cancelar” não tira nada");
    clique(w, botao(folha(doc), "Tirar da grade e do plano"));
    await espera(40);
    clique(w, botao(folha(doc), "Sim, tirar"));
    await espera(80);
    ok(!ls(w, `ufsc_${CURSO}_plan`).includes("EMC5110") && !linha(doc, "EMC5110") && !folha(doc), "“Sim, tirar” tira da grade e do plano e fecha a folha");
    ok(!doc.querySelector("[data-rodape-conflito]"), "sem a EMC5110, nenhum conflito: o rodapé some");

    // --- "+ Matéria" ------------------------------------------------------------
    clique(w, doc.querySelector("[data-mais-materia]"));
    await espera(40);
    const fb = doc.querySelector("[data-folha-busca]");
    const campo = fb && fb.querySelector("input[type=text]");
    ok(fb && campo && doc.activeElement === campo, "“+ Matéria” abre a busca numa folha, com o foco no campo");
    ok(fb && fb.querySelector("[data-sugerir-materias]"), "com “Sugerir matérias” dentro");
    Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set.call(campo, "emc 5505");
    campo.dispatchEvent(new w.Event("input", { bubbles: true }));
    await espera(60);
    ok(!doc.querySelector("[data-folha-busca] [data-sugerir-materias]"), "digitando, o “Sugerir” dá lugar aos resultados");
    const res = [...doc.querySelectorAll("[data-folha-busca] button")].find((b) => b.textContent.includes("EMC5505"));
    ok(res, "a busca acha a EMC5505");
    clique(w, res);
    await espera(80);
    ok(ls(w, `ufsc_${CURSO}_plan`).includes("EMC5505") && linha(doc, "EMC5505") && !doc.querySelector("[data-folha-busca]"), "escolher põe no plano e fecha a busca");
    ok(!folha(doc), "e não abre a folha das turmas sozinha");
    clique(w, doc.querySelector("[data-mais-materia]"));
    await espera(40);
    ok(doc.querySelector("[data-folha-busca] input").value === "", "a busca reabre vazia");
    esc(w);
    await espera(40);
    ok(!doc.querySelector("[data-folha-busca]"), "Esc fecha a busca");

    // --- Modo conflitos -------------------------------------------------------
    const w2 = makeDom({ mobile: true, plan: PLANO1, prefs: PREFS1 }).window, doc2 = w2.document;
    await espera(60);
    clique(w2, botao(doc2, "3. Grade"));
    await espera(150);
    clique(w2, botao(doc2.querySelector("[data-rodape-conflito]"), "Resolver"));
    await espera(80);
    ok(doc2.querySelector("[data-modo-conflitos]") && !doc2.querySelector("[data-rodape-conflito]") && !doc2.querySelector("[data-acoes-grade]"),
      "“Resolver” abre o modo conflitos; o rodapé e os botões saem");
    // O 1º conflito sai por outra turma; o 2º (EMC5110 × EMC5506) recomenda quem deixar para depois
    clique(w2, botao(doc2.querySelector("[data-modo-conflitos]"), "Próximo conflito"));
    await espera(60);
    ok(doc2.querySelector("[data-modo-conflitos]").textContent.includes("Prefere deixar outra para depois? Toque nela e em “Tirar da grade”."), "o modo ensina a tirar pela folha (no PC: “Use o × dela”)");
    clique(w2, doc2.querySelector("[data-modo-conflitos] [data-linha-materia] button"));
    await espera(40);
    ok(folha(doc2), "no modo, tocar numa matéria também abre a folha");
  }

  // ===== PC: nada muda =====
  {
    const w = makeDom({ mobile: false, plan: PLANO1, prefs: PREFS1 }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);
    const l = linha(doc, "EMC5202");
    ok(l && l.querySelector("input[type=checkbox]") && [...l.querySelectorAll("button")].some((b) => b.textContent.trim() === "×"), "PC: a linha continua com a caixinha e o ×");
    ok(doc.querySelector("[data-barra-conflitos]") && !doc.querySelector("[data-rodape-conflito]") && !doc.querySelector("[data-acoes-grade]"), "PC: barra laranja em cima, sem rodapé e sem os três botões");
    ok(doc.querySelector("input[placeholder^='Buscar matéria']"), "PC: a busca continua no topo");
    clique(w, l);
    await espera(50);
    ok(doc.querySelector('[data-painel-turmas="EMC5202"]') && !folha(doc), "PC: clicar abre o painel ao lado da grade, sem folha");
    ok(doc.querySelector("td[data-celula='EMC5202']").textContent === "EMC5202", "PC: o código inteiro na célula");
    ok([...doc.querySelectorAll("[data-grade-semana] thead th")].some((th) => th.textContent === "Segunda"), "PC: dias por extenso");
  }

  console.log(falhas === 0 ? `\nTODOS OS TESTES PASSARAM (${total})` : `\n${falhas} FALHAS de ${total}`);
  process.exit(falhas === 0 ? 0 : 1);
})();

function document_has_no_preview(doc) {
  return !doc.querySelector("td[data-preview]");
}
