// Teste jsdom dos conflitos e das turmas que não cabem na Grade (06/12/2026,
// rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln), contra
// preview/bundle.js, no celular e no PC. Engenharia Mecânica 2025.1 com aluno e
// turmas INVENTADOS (o exemplo do rascunho):
// - EMC5361 só na turma A (a B e a C desmarcadas) bate com a EMC5407 (ter 10:10)
// - EMC5110 bate com a EMC5506 (sex 08:20); a 05215C da EMC5506 caberia, mas está lotada
// - "Resolver os conflitos" (um por vez desde 11/12/2026), "Usar a turma 05215B",
//   "Deixar … para depois" e o "✓ Conflitos resolvidos"
// - O snapshot do Relatório leva o conflito e as 6 matérias (07/12/2026)
// - Painel de turmas: as que cabem primeiro, cinza no fim, lotada fora das combinações
// - Antes da matrícula: "40 vagas" e "sem vagas oferecidas"; três que só não cabem juntas
// Uso: node scripts/teste_grade_conflitos.js (jsdom no NODE_PATH)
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
const turmaNoPainel = (doc, id) => doc.querySelector(`[data-painel-turmas] tr[data-turma="${id}"], [data-folha-turmas] label[data-turma="${id}"]`);
const barraDe = (doc) => doc.querySelector("[data-barra-conflitos], [data-rodape-conflito]");
const RESOLVER = (mobile) => (mobile ? "Resolver" : "Resolver os conflitos");
const painelDe = (doc, c) => doc.querySelector(`[data-painel-turmas="${c}"], [data-folha-turmas="${c}"]`);
const abrir = (w, doc, c, mobile) => clique(w, mobile ? linha(doc, c).querySelector("button") : linha(doc, c));

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

const PLANO1 = ["EMC5361", "EMC5407", "EMC5110", "EMC5202", "EEL5113", "EMC5506"];
const PREFS1 = { extras: [], excluidas: [], turmasDesmarcadas: ["EMC5361|05215B", "EMC5361|05215C"], turmasForcadas: [], ordem: [], trocas: {} };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const w = makeDom({ mobile, plan: PLANO1, prefs: PREFS1 }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);

    // --- Lista normal: a barra e as linhas ---------------------------------
    const barra = barraDe(doc);
    ok(barra && barra.textContent.includes("2 conflitos de horário"), `${lado}: barra "2 conflitos de horário"`);
    if (mobile) ok(barra && barra.textContent.includes("entre 4 matérias"), `${lado}: no celular, a barra resume ("entre 4 matérias")`);
    else ok(barra && barra.textContent.includes("EMC5361 × EMC5407 (ter 10:10) e EMC5110 × EMC5506 (sex 08:20)"), `${lado}: no PC, a barra diz quem bate com quem`);
    ok(botao(barra, RESOLVER(mobile)), `${lado}: botão "${RESOLVER(mobile)}" na barra`);
    if (mobile) ok(barra && barra.hasAttribute("data-rodape-conflito") && !doc.querySelector("[data-barra-conflitos]"), `${lado}: no celular, o aviso fica fixo no rodapé (e não em cima da lista)`);
    ok(JSON.stringify(linhasNaTela(doc)) === JSON.stringify(PLANO1), `${lado}: a ordem da lista não muda`);
    ok(linha(doc, "EMC5361").getAttribute("data-conflito") === "EMC5407 (ter 10:10)" &&
      linha(doc, "EMC5361").textContent.includes("Conflito com EMC5407 (ter 10:10)"), `${lado}: EMC5361 "Conflito com EMC5407 (ter 10:10)"`);
    ok(linha(doc, "EMC5407").textContent.includes("Conflito com EMC5361 (ter 10:10)"), `${lado}: os dois lados do conflito`);
    ok(linha(doc, "EMC5506").textContent.includes("Conflito com EMC5110 (sex 08:20)"), `${lado}: EMC5506 "Conflito com EMC5110 (sex 08:20)"`);
    ok(!linha(doc, "EMC5202").hasAttribute("data-conflito") && !linha(doc, "EMC5202").textContent.includes("Conflito"), `${lado}: quem não está em conflito fica normal`);
    ok(!doc.body.textContent.includes("em conflito ⚠") && !doc.body.textContent.includes("Conflito múltiplo"), `${lado}: os avisos antigos saíram`);
    const choques = [...doc.querySelectorAll("td[data-conflito]")].map((td) => td.getAttribute("data-conflito"));
    ok(choques.includes("EMC5361×EMC5407") && choques.includes("EMC5110×EMC5506"), `${lado}: a grade mostra os dois choques (${[...new Set(choques)].join(", ")})`);
    ok(doc.querySelector("td[data-celula='EMC5202']"), `${lado}: e as matérias sem conflito`);
    ok(doc.body.textContent.includes("os choques aparecem em laranja"), `${lado}: legenda dos choques`);

    // Relatório: recebe o conflito e a grade da tela, com as duas que batem
    // (desde 07/12/2026 ninguém sai sozinho; o Relatório bloqueia o resumo)
    const snap = ls(w, `ufsc_${CURSO}_grade_snapshot`);
    ok(snap && snap.conflito && snap.conflito.total === 2 &&
      JSON.stringify(snap.conflito.resumo) === '["EMC5361 × EMC5407 (ter 10:10)","EMC5110 × EMC5506 (sex 08:20)"]',
      `${lado}: Relatório recebe os dois conflitos (${snap && snap.conflito && snap.conflito.resumo})`);
    ok(snap && snap.materias.length === 6 && !("parcial" in snap), `${lado}: e a grade com as 6 matérias, sem "ficou de fora"`);

    // --- Modo conflitos, um por vez (opção 1, 11/12/2026) -------------------
    clique(w, botao(barra, RESOLVER(mobile)));
    await espera(80);
    const modo = () => doc.querySelector("[data-modo-conflitos]");
    const grupoNaTela = () => {
      const g = doc.querySelector("[data-grupo-conflito]");
      return g ? g.getAttribute("data-grupo-conflito") : null;
    };
    ok(modo(), `${lado}: entra no modo conflitos`);
    ok(doc.querySelectorAll("[data-grupo-conflito]").length === 1 && grupoNaTela() === "EMC5361+EMC5407", `${lado}: um conflito por vez, o 1º da lista (${grupoNaTela()})`);
    ok(modo().textContent.includes("Conflito 1 de 2"), `${lado}: "Conflito 1 de 2"`);
    ok(modo().textContent.includes("A EMC5361 e a EMC5407 batem (ter 10:10)."), `${lado}: título em uma frase ("A EMC5361 e a EMC5407 batem (ter 10:10).")`);
    ok(!linha(doc, "EMC5202") && !linha(doc, "EEL5113") && !linha(doc, "EMC5110"), `${lado}: a lista mostra só as matérias deste conflito`);
    ok(doc.querySelector("td[data-celula='EMC5202'][data-apagada]"), `${lado}: na grade, quem não é do conflito fica apagado`);
    const cel = doc.querySelector("td[data-conflito='EMC5361×EMC5407']");
    ok(cel && !cel.hasAttribute("data-apagada") && cel.querySelectorAll("span").length === 2 && !cel.textContent.includes("×"),
      `${lado}: a célula do choque traz as duas, do mesmo tamanho, sem o "×" (${cel && cel.textContent})`);
    ok(!barraDe(doc), `${lado}: a barra some dentro do modo`);
    const saida = doc.querySelector('[data-saida-turma="EMC5361|05215B"]');
    ok(saida && saida.textContent.includes("a turma 05215B da EMC5361 (seg e qua 13:30) cabe. Você tinha desmarcado ela.") && botao(saida, "Usar a turma 05215B"),
      `${lado}: "Outra turma resolve: a turma 05215B da EMC5361 (seg e qua 13:30)"`);
    ok(!doc.body.textContent.includes("tire uma das") && !doc.body.textContent.includes("continua disponível"), `${lado}: os textos antigos saíram`);

    // Próximo: o 2º conflito, com a lotada que caberia e a recomendação
    clique(w, botao(modo(), "Próximo conflito"));
    await espera(60);
    ok(grupoNaTela() === "EMC5110+EMC5506" && modo().textContent.includes("Conflito 2 de 2"), `${lado}: "Próximo conflito" vai para o 2º`);
    ok(modo().textContent.includes("Este é o último"), `${lado}: "Este é o último"`);
    const lot = doc.querySelector("[data-lotada-caberia]");
    ok(lot && lot.textContent.includes("A turma 05215C da EMC5506 (qua 15:10) caberia, mas está lotada."), `${lado}: a lotada que caberia`);
    const rec = doc.querySelector("[data-recomenda]");
    const sai2 = rec ? rec.getAttribute("data-recomenda") : "";
    ok(rec && ["EMC5110", "EMC5506"].includes(sai2) && rec.textContent.includes(`Para caber, a ${sai2} vai ter que ficar para o próximo semestre.`),
      `${lado}: recomenda qual deixar para depois (${sai2})`);
    ok(rec && botao(rec, `Deixar a ${sai2} para depois`), `${lado}: botão "Deixar a ${sai2} para depois"`);
    clique(w, botao(modo(), "‹ Anterior"));
    await espera(60);
    ok(grupoNaTela() === "EMC5361+EMC5407", `${lado}: "Anterior" volta ao 1º`);

    // Usar a turma B: o 1º conflito acaba, o modo vai para o que sobrou com o aviso
    clique(w, botao(doc.querySelector('[data-saida-turma="EMC5361|05215B"]'), "Usar a turma 05215B"));
    await espera(100);
    ok(!ls(w, PREFS).turmasDesmarcadas.includes("EMC5361|05215B"), `${lado}: a turma 05215B volta a valer`);
    ok(modo() && grupoNaTela() === "EMC5110+EMC5506" && modo().textContent.includes("1 conflito de horário") && !modo().textContent.includes("de 1"), `${lado}: continua no modo, no conflito que sobrou ("1 conflito de horário")`);
    const avisoM = doc.querySelector("[data-aviso-modo='resolvido']");
    ok(avisoM && avisoM.textContent.includes("Conflito resolvido. Falta 1."), `${lado}: "✓ Conflito resolvido. Falta 1."`);
    ok(!doc.querySelector("[data-conflito-resolvido]"), `${lado}: ainda sem o aviso final`);

    // "Deixar … para depois": acabou o conflito, a tela volta sozinha
    clique(w, botao(doc.querySelector("[data-recomenda]"), "Deixar a"));
    await espera(100);
    ok(!ls(w, `ufsc_${CURSO}_plan`).includes(sai2) && ls(w, `ufsc_${CURSO}_plan`).length === 5, `${lado}: "Deixar … para depois" tira só a ${sai2} do plano`);
    ok(!modo() && linhasNaTela(doc).length === 5, `${lado}: sem conflito, volta sozinho para a lista toda`);
    const resolvido = doc.querySelector("[data-conflito-resolvido]");
    ok(resolvido && resolvido.textContent.includes("Conflitos resolvidos. Sua grade cabe inteira."), `${lado}: "✓ Conflitos resolvidos"`);
    ok(!barraDe(doc) && !doc.querySelector("td[data-conflito]") && !doc.querySelector("td[data-apagada]"), `${lado}: sem barra, sem choque e nada apagado na grade`);
    ok(doc.body.textContent.includes("combinações"), `${lado}: e as combinações voltam`);
    if (sai2 === "EMC5110") {
      // A EMC5506 continua; o painel abaixo usa a EMC5361, sem mudança
    }

    // --- Painel de turmas da EMC5361 (sem conflito) ------------------------
    abrir(w, doc, "EMC5361", mobile);
    await espera(60);
    if (!painelDe(doc, "EMC5361")) {
      abrir(w, doc, "EMC5361", mobile);
      await espera(60);
    }
    const painel = painelDe(doc, "EMC5361");
    if (mobile) ok(painel && painel.getAttribute("role") === "dialog" && painel.parentElement === doc.body, `${lado}: tocar na matéria abre as turmas numa folha`);
    ok(painel, `${lado}: painel de turmas da EMC5361`);
    const ordem = painel ? [...painel.querySelectorAll("tr[data-turma], label[data-turma]")].map((tr) => `${tr.getAttribute("data-turma")}:${tr.getAttribute("data-secao")}`) : [];
    ok(JSON.stringify(ordem) === '["05215B:cabe","05215A:naoCabe","05215C:naoCabe","05215D:vaga"]', `${lado}: as que cabem primeiro, depois as que não cabem, a lotada no fim (${ordem.join(" ")})`);
    ok(turmaNoPainel(doc, "05215A").textContent.includes("Conflito com EMC5407 (ter 10:10)"), `${lado}: turma A: "Conflito com EMC5407 (ter 10:10)"`);
    ok(turmaNoPainel(doc, "05215C").textContent.includes("Conflito com EMC5202 (seg e qua 08:20)"), `${lado}: turma C: "Conflito com EMC5202 (seg e qua 08:20)"`);
    ok(painel && painel.textContent.includes(mobile ? "Bate com outra matéria" : "Não cabem com as suas outras matérias") && painel.textContent.includes("Lotadas"), `${lado}: divisórias das seções`);
    if (mobile) ok(painel && painel.textContent.includes("Cabe na sua grade"), `${lado}: e "Cabe na sua grade" em cima`);
    const caixaA = turmaNoPainel(doc, "05215A").querySelector("input[type=checkbox]");
    ok(caixaA && caixaA.checked && !caixaA.disabled, `${lado}: turma que não cabe continua marcada e clicável`);
    ok(turmaNoPainel(doc, "05215B").querySelector("[data-vagas]").textContent === "12 livres", `${lado}: vagas "12 livres"`);
    const d = turmaNoPainel(doc, "05215D");
    ok(d.querySelector("[data-vagas]").textContent === "Lotada" && d.textContent.includes("Lotada: fora das combinações. Marque se quiser tentar mesmo assim."),
      `${lado}: lotada fora das combinações, com o motivo`);
    const caixaD = d.querySelector("input[type=checkbox]");
    ok(caixaD && !caixaD.checked, `${lado}: a lotada vem desmarcada`);
    ok(painel && painel.textContent.includes("Vagas de 05/12/26, 15:26 (MatrUFSC)"), `${lado}: rodapé com a data das vagas`);
    clique(w, caixaD);
    await espera(60);
    ok(ls(w, PREFS).turmasForcadas.includes("EMC5361|05215D"), `${lado}: marcar a lotada guarda "mesmo assim"`);
    ok(turmaNoPainel(doc, "05215D").textContent.includes("Lotada: você marcou para tentar mesmo assim.") &&
      turmaNoPainel(doc, "05215D").querySelector("input[type=checkbox]").checked, `${lado}: e ela passa a valer`);
    clique(w, botao(painelDe(doc, "EMC5361"), mobile ? "Desmarcar todas" : "✕ limpar turmas"));
    await espera(60);
    ok(!ls(w, PREFS).turmasForcadas.includes("EMC5361|05215D"), `${lado}: "limpar turmas" esquece a lotada marcada`);
    ok(linha(doc, "EMC5361").textContent.includes("nenhuma turma marcada"), `${lado}: e a linha diz "nenhuma turma marcada"`);

    // --- Antes da matrícula: vagas oferecidas e "sem vagas oferecidas" ------
    const w2 = makeDom({ mobile, plan: ["EMC5361", "EMC5003"], antesDaMatricula: true }).window, doc2 = w2.document;
    await espera(60);
    clique(w2, botao(doc2, "3. Grade"));
    await espera(150);
    if (!painelDe(doc2, "EMC5361")) {
      abrir(w2, doc2, "EMC5361", mobile);
      await espera(60);
    }
    ok(turmaNoPainel(doc2, "05215A") && turmaNoPainel(doc2, "05215A").querySelector("[data-vagas]").textContent === "40 vagas", `${lado}: antes da matrícula, "40 vagas"`);
    ok(linha(doc2, "EMC5003").textContent.includes("sem vagas oferecidas"), `${lado}: matéria só com turma de 0 vagas: "sem vagas oferecidas"`);
    ok(!barraDe(doc2), `${lado}: e não conta como conflito`);

    // --- Três que só não cabem juntas --------------------------------------
    const w3 = makeDom({ mobile, plan: ["EMC5505", "EMC5507", "EMC5509", "EEL5113"] }).window, doc3 = w3.document;
    await espera(60);
    clique(w3, botao(doc3, "3. Grade"));
    await espera(150);
    const barra3 = barraDe(doc3);
    ok(barra3 && barra3.textContent.includes("1 conflito de horário"), `${lado}: três juntas contam como 1 conflito`);
    ok(linha(doc3, "EMC5509").textContent.includes("Conflito com as outras duas (seg e ter 08:20)"), `${lado}: "Conflito com as outras duas (seg e ter 08:20)"`);
    ok(!linha(doc3, "EEL5113").hasAttribute("data-conflito"), `${lado}: a quarta matéria não entra no conflito`);
    clique(w3, botao(barra3, RESOLVER(mobile)));
    await espera(80);
    const g3 = doc3.querySelector('[data-grupo-conflito="EMC5505+EMC5507+EMC5509"]');
    ok(g3 && g3.textContent.includes("A EMC5505, a EMC5507 e a EMC5509 não cabem as três juntas (seg e ter 08:20).") && g3.textContent.includes("Duas a duas elas cabem, mas não as três juntas."),
      `${lado}: um grupo só com as três`);
    const rec3 = g3 && g3.querySelector("[data-recomenda]");
    ok(rec3 && rec3.textContent.includes("vai ter que ficar para o próximo semestre") && botao(rec3, "Deixar a"), `${lado}: e diz qual das três deixar para depois (${rec3 && rec3.getAttribute("data-recomenda")})`);
    ok(doc3.querySelector("[data-modo-conflitos]").textContent.includes("1 conflito de horário") && !doc3.querySelector("[data-modo-conflitos]").textContent.includes("Próximo conflito"), `${lado}: um conflito só: "1 conflito de horário", sem Anterior/Próximo`);
    clique(w3, botao(doc3, "← Voltar para a lista toda"));
    await espera(60);
    ok(!doc3.querySelector("[data-modo-conflitos]") && barraDe(doc3) && !doc3.querySelector("[data-conflito-resolvido]"),
      `${lado}: "Voltar para a lista toda" sai do modo sem dizer que resolveu`);
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHAS`);
  process.exit(falhas === 0 ? 0 : 1);
})();
