// Teste do modo conflitos "um por vez" (opção 1 do rascunho, 11/12/2026,
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 5) e das correções
// que vieram do teste do Gabriel com uma grade dele:
// - uma matéria que bate com outras duas: o site diz que só tirar ELA resolve
//   (antes: "tire uma das três", e tirar uma das pontas não resolvia);
// - o grupo não troca de lugar quando perde uma matéria (antes ele pulava para
//   o outro lado e parecia um conflito novo) e avisa "Um dos choques foi resolvido";
// - "Deixar X para depois" tira a matéria do plano; o modo vai para o próximo;
// - a célula do choque traz as duas do mesmo tamanho; o resto da grade fica apagado;
// - a troca prefere obrigatórias e pula as que o aluno recusou;
// - as optativas do Planejar conferem a grade (naoCabeNaGrade).
// Engenharia Mecânica 2025.1, aluno e turmas INVENTADOS.
// Uso: NODE_PATH=<jsdom> node scripts/teste_conflito_um_por_vez.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const raiz = path.join(__dirname, "..");
let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// ===== Lógica =====
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "um-por-vez-"));
fs.writeFileSync(
  path.join(tmp, "entrada.js"),
  `export * from ${JSON.stringify(path.join(raiz, "src", "trocarMateria.js"))};
export { analisarConflitos } from ${JSON.stringify(path.join(raiz, "src", "conflitos.js"))};
export { materiaParaMotor, baseDaGrade, naoCabeNaGrade, textoNaoCabe } from ${JSON.stringify(path.join(raiz, "src", "motorSugestao.js"))};
export { situacaoDasOptativas } from ${JSON.stringify(path.join(raiz, "src", "planoOptativas.js"))};
export { fraseDoConflito } from ${JSON.stringify(path.join(raiz, "src", "ConflitosGrade.js"))};`
);
const saida = path.join(tmp, "l.cjs");
execFileSync("npx", ["esbuild", path.join(tmp, "entrada.js"), "--bundle", "--format=cjs", "--platform=node", "--loader:.js=jsx", "--jsx=automatic", "--loader:.css=empty", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const L = require(saida);

const cel = (dia, slot, n = 2) => {
  const SL = ["0730", "0820", "0910", "1010", "1100", "1330", "1420", "1510", "1620", "1710", "1830", "1920", "2020", "2110"];
  const i = SL.indexOf(slot);
  return SL.slice(i, i + n).map((s) => `${dia}-${s}`);
};
const mat = (codigo, ...horarios) => ({ codigo, total: 1, grupos: horarios.map((celulas) => ({ celulas, horarios: [], turmas: [{ id: "A" }], ativas: [{ id: "A" }] })) });
const HUB = mat("EMC5417", [...cel(2, "1010"), ...cel(4, "1010")]);
const PONTA1 = mat("EMC5505", [...cel(2, "1010"), ...cel(5, "0820")]);
const PONTA2 = mat("EMC5507", [...cel(4, "1010"), ...cel(6, "0820")]);
const ordem = ["EMC5505", "EMC5417", "EMC5507"];
const an = L.analisarConflitos([PONTA1, HUB, PONTA2], ordem);
const g = an && an.grupos[0];
ok(g && g.membros.join() === "EMC5505,EMC5417,EMC5507" && g.pares.length === 2, "uma bate com duas: um grupo, dois choques");
ok(L.fraseDoConflito(g) === "A EMC5417 bate com a EMC5505 (seg 10:10) e com a EMC5507 (qua 10:10).", `frase: ${L.fraseDoConflito(g)}`);
let r = L.textoRecomendacao({ grupo: g, saem: ["EMC5417"], importancia: () => 2 });
ok(r.frase === "Para caber, a EMC5417 vai ter que ficar para o próximo semestre." && r.porque === "Tirando só ela, os dois choques somem. Tirar outra resolveria só um deles.",
  `recomendação do centro: "${r.frase} ${r.porque}"`);
r = L.textoRecomendacao({ grupo: g, saem: ["EMC5505", "EMC5507"], importancia: (c) => (c === "EMC5417" ? 9 : 2) });
ok(r.frase === "Para caber, a EMC5505 e a EMC5507 vão ter que ficar para o próximo semestre." && r.porque === "A EMC5417 pesa mais no seu curso do que as outras juntas.",
  `opção C (saem as duas pontas): "${r.frase} ${r.porque}"`);
const par = L.analisarConflitos([PONTA1, HUB], ["EMC5505", "EMC5417"]).grupos[0];
ok(L.fraseDoConflito(par) === "A EMC5505 e a EMC5417 batem (seg 10:10).", `frase do par: ${L.fraseDoConflito(par)}`);
ok(L.textoRecomendacao({ grupo: par, saem: ["EMC5417"], importancia: (c) => (c === "EMC5417" ? 1 : 3) }).porque === "Das duas, é a que menos atrasa o seu curso.", "par: a menos importante");
ok(L.textoRecomendacao({ grupo: par, saem: ["EMC5417"], importancia: () => 2 }).porque === "As duas pesam igual no seu curso: sugerimos a que está mais abaixo na sua lista.", "par: empate, a de baixo");
const J = (c) => mat(c, cel(3, "1330"), cel(3, "1510"));
const jun = L.analisarConflitos([J("EMC5336"), J("EMC5509"), J("EMC5003")], ["EMC5336", "EMC5509", "EMC5003"]).grupos[0];
ok(jun.tipo === "juntas" && L.fraseDoConflito(jun) === `A EMC5336, a EMC5509 e a EMC5003 não cabem as três juntas (${jun.onde}).`, `frase das juntas: ${L.fraseDoConflito(jun)}`);
ok(L.textoRecomendacao({ grupo: jun, saem: ["EMC5003"], importancia: (c) => (c === "EMC5003" ? 0 : 2) }).porque === "Duas a duas elas cabem, mas não as três juntas. Das três, é a que menos atrasa o seu curso.",
  "juntas: o porquê");
const comp = { ...mat("Estágio", cel(2, "1010")), compromisso: true };
const gc = L.analisarConflitos([comp, PONTA1], ["EMC5505", "Estágio"]).grupos[0];
const ehComp = (c) => c === "Estágio";
ok(L.fraseDoConflito(gc, ehComp) === "A EMC5505 bate com o compromisso “Estágio” (seg 10:10).", `frase com compromisso: ${L.fraseDoConflito(gc, ehComp)}`);

// Troca: obrigatórias primeiro e "Mostrar outra opção" (pularDe)
const livre = (codigo) => mat(codigo, cel(5, "1330"));
const materias = { OPT1: livre("OPT1"), OBR1: livre("OBR1"), OBR2: livre("OBR2") };
const todas = { EMC5505: PONTA1, EMC5417: HUB, EMC5507: PONTA2 };
const params = (opcao, maxOpcoes = 6) => ({
  analise: an, todas, saidas: [null], importancia: () => 1, ordem,
  ranqueadas: [{ id: "OPT1", cred: 4, fase: 0, score: 9 }, { id: "OBR1", cred: 4, fase: 6, score: 5 }, { id: "OBR2", cred: 4, fase: 7, score: 4 }],
  materiaDe: (c) => materias[c] || null, credAtual: 12, credDe: () => 4, maxCred: 31, maxOpcoes, opcaoDe: () => opcao,
});
let tr = L.montarTrocas(params(0, 1))[0];
ok(tr && tr.saem.map((x) => x.codigo).join() === "EMC5417" && tr.entram.map((e) => e.id).join() === "OBR1" && tr.opcoes === 1,
  `troca: sai o centro e entra a obrigatória antes da optativa de pontuação maior (${tr && tr.entram.map((e) => e.id)})`);
tr = L.montarTrocas(params(0))[0];
ok(tr.opcoes === 3 && tr.opcao === 0 && tr.entram[0].id === "OBR1", `"Opção 1 de 3": as obrigatórias primeiro (${tr.opcoes} opções)`);
tr = L.montarTrocas(params(1))[0];
ok(tr.opcao === 1 && tr.entram[0].id === "OBR2", "Opção 2: a outra obrigatória");
tr = L.montarTrocas(params(2))[0];
ok(tr.opcao === 2 && tr.entram[0].id === "OPT1", "Opção 3: a optativa");
tr = L.montarTrocas(params(9))[0];
ok(tr.opcao === 2, "índice além do fim fica na última");

// Núcleos que se cruzam (o caso do Gabriel com a EPS0123): A, B e C só têm os
// horários X ou Y (não cabem as três); D só tem X. Tirar uma de A, B, C não
// basta, porque D forma outro núcleo com as que ficam.
const X = cel(3, "1330"), Y = cel(5, "1510");
const XY = (c) => mat(c, X, Y);
const D = mat("DDD0000", X);
const anX = L.analisarConflitos([XY("AAA0000"), XY("BBB0000"), XY("CCC0000"), D], ["AAA0000", "BBB0000", "CCC0000", "DDD0000"]);
const gX = anX && anX.grupos[0];
ok(anX && anX.grupos.length === 1 && gX.membros.join() === "AAA0000,BBB0000,CCC0000,DDD0000" && anX.fora.length === 0,
  `a matéria que forma outro núcleo entra no mesmo grupo (${gX && gX.membros})`);
const imp = (c) => (c === "DDD0000" ? 0 : 2);
const qs = L.quemSai({ membros: gX.membros, todas: { AAA0000: XY("AAA0000"), BBB0000: XY("BBB0000"), CCC0000: XY("CCC0000"), DDD0000: D }, fora: anX.fora, importancia: imp, ordem: gX.membros });
ok(qs && qs.saem.includes("DDD0000") && qs.saem.length === 2, `quem sai inclui a menos importante (a "optativa" D): ${qs && qs.saem}`);
ok(L.fraseDoConflito(gX) === `A AAA0000, a BBB0000, a CCC0000 e a DDD0000 não cabem todas juntas (${gX.onde}).`, `frase com quatro: ${L.fraseDoConflito(gX)}`);

// Optativas do Planejar: conferem a grade
const turmasPorCodigo = {
  OPTA: [{ id: "A", celulas: cel(2, "1010"), vagasTotal: 40, matriculados: 0, vagasLivres: 40 }],
  OPTB: [{ id: "A", celulas: cel(5, "1330"), vagasTotal: 40, matriculados: 0, vagasLivres: 40 }],
  OBR: [{ id: "A", celulas: cel(2, "1010"), vagasTotal: 40, matriculados: 0, vagasLivres: 40 }],
};
const materiaDe = (c) => (turmasPorCodigo[c] ? L.materiaParaMotor(c, turmasPorCodigo[c], {}) : null);
const { base } = L.baseDaGrade({ plano: ["OBR"], prefs: {}, materiaDe });
const nc = L.naoCabeNaGrade(materiaDe("OPTA"), base);
ok(nc && L.textoNaoCabe(nc) === "Não cabe na sua grade: conflito com a OBR (seg 10:10)", `optativa que bate com o plano: "${L.textoNaoCabe(nc)}"`);
ok(L.naoCabeNaGrade(materiaDe("OPTB"), base) === null, "a que cabe passa");
const comps = { compromissos: [{ id: "c1", nome: "Estágio", dias: [5], diaTodo: true }] };
const b2 = L.baseDaGrade({ plano: [], prefs: comps, materiaDe });
ok(L.textoNaoCabe(L.naoCabeNaGrade(materiaDe("OPTB"), b2.base), (c) => b2.nomesComp.has(c)).startsWith("Não cabe na sua grade: conflito com o compromisso “Estágio”"),
  "com compromisso: \"conflito com o compromisso “Estágio”\"");
const sit = L.situacaoDasOptativas({
  escolhas: [{ id: "OPTA", nome: "a", cred: 3 }, { id: "OPTB", nome: "b", cred: 3 }], cumpridas: new Set(), plano: ["OBR"],
  porQue: () => ({ motivo: null }), turmas: new Map([["OPTA", 1], ["OPTB", 1]]), sugeridas: null,
  naoCabe: (id) => L.textoNaoCabe(L.naoCabeNaGrade(materiaDe(id), base)),
});
ok(sit.podem.map((m) => m.id).join() === "OPTB" && sit.naoCabem.map((m) => m.id).join() === "OPTA" && sit.naoCabem[0].motivo.includes("conflito com a OBR"),
  "situação: a que não cabe sai de \"Dá para cursar\", com o motivo");

// ===== Tela =====
const { JSDOM } = require("jsdom");
const bundle = fs.readFileSync(path.join(raiz, "preview", "bundle.js"), "utf8");
const CURSO = "mec_novo";
const turma = (id, horarios) => [id, 72, 40, 28, 0, 12, 0, horarios, ["Profa. Inventada"]];
const DISC = [
  ["EMC5505", "Mecanismos", [turma("A", ["2.1010-2 / S1", "5.0820-2 / S1"])]],
  ["EMC5417", "Transmissão de Calor", [turma("A", ["2.1010-2 / S2", "4.1010-2 / S2"])]],
  ["EMC5507", "Elementos de Máquinas", [turma("A", ["4.1010-2 / S3", "6.0820-2 / S3"])]],
  ["EMC5336", "Controle de Sistemas Dinâmicos", [turma("A", ["3.1330-2 / S4"]), turma("B", ["3.1510-2 / S4"])]],
  ["EMC5509", "Conformação de Metais", [turma("A", ["3.1330-2 / S5"]), turma("B", ["3.1510-2 / S5"])]],
  ["EMC5003", "Tecnologia e Desenvolvimento", [turma("A", ["3.1330-2 / S6"]), turma("B", ["3.1510-2 / S6"])]],
];
// Na lista, uma PONTA vem antes do grupo das três (o caso em que o grupo pulava de lado)
const PLANO = ["EMC5505", "EMC5336", "EMC5417", "EMC5507", "EMC5509", "EMC5003"];

function makeDom(mobile, plano = PLANO, extra = []) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = (q) => ({ matches: q.includes("max-width") ? mobile : q.includes("coarse") ? mobile : q.includes("min-width") ? !mobile : false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  w.fetch = (url) => Promise.resolve({ ok: true, json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271"] } : { campus: "FLO", cursos: [], data_extracao: "11/12/26 - 10:00", disciplinas: [...DISC, ...extra] }) });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(["EMC5807"]));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(plano));
  w.localStorage.setItem("plangrad_debug_eventos", "1");
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raizEl, txt) => [...raizEl.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const plano = (w) => JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_plan`));

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const w = makeDom(mobile).window, doc = w.document;
    const eventos = [];
    w.console.info = (...a) => { if (a[0] === "[PlanGrad evento]") eventos.push(a.slice(1)); };
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(180);
    // Celular (12/12/2026): o aviso fica fixo no rodapé, com "Resolver"
    const barra = doc.querySelector(mobile ? "[data-rodape-conflito]" : "[data-barra-conflitos]");
    const resolver = mobile ? "Resolver" : "Resolver os conflitos";
    ok(barra && barra.textContent.includes(mobile ? "2 conflitos de horário" : "2 conflitos de horário entre 6 matérias.") &&
      (!mobile || barra.textContent.includes("entre 6 matérias")) && botao(barra, resolver),
      `${lado}: a barra conta 2 conflitos, como o modo (uma que bate com duas é um conflito só)`);
    clique(w, botao(barra, resolver));
    await espera(100);
    const modo = () => doc.querySelector("[data-modo-conflitos]");
    const grupo = () => doc.querySelector("[data-grupo-conflito]");
    ok(modo() && modo().textContent.includes("Conflito 1 de 2"), `${lado}: "Conflito 1 de 2"`);
    const aoLado = doc.querySelector("[data-conflito-ao-lado]");
    if (mobile) ok(!aoLado, "celular: o conflito fica em cima da grade (sem lado a lado)");
    else ok(aoLado && aoLado.querySelector("[data-modo-conflitos]") && aoLado.querySelector("[data-grade-semana]"), "PC: o conflito fica AO LADO da grade");
    ok(grupo() && grupo().getAttribute("data-grupo-conflito") === "EMC5505+EMC5417+EMC5507", `${lado}: primeiro o grupo da EMC5417 (${grupo() && grupo().getAttribute("data-grupo-conflito")})`);
    ok(modo().textContent.includes("A EMC5417 bate com a EMC5505 (seg 10:10) e com a EMC5507 (qua 10:10)."), `${lado}: "A EMC5417 bate com a EMC5505 (seg 10:10) e com a EMC5507 (qua 10:10)."`);
    const rec = doc.querySelector("[data-recomenda]");
    const sai = rec && rec.getAttribute("data-recomenda");
    ok(sai === "EMC5417" || sai === "EMC5505+EMC5507", `${lado}: recomenda o centro ou as duas pontas, nunca "uma das três" (${sai})`);
    if (sai === "EMC5417") ok(rec.textContent.includes("Tirando só ela, os dois choques somem."), `${lado}: e explica por quê`);
    ok(!modo().textContent.includes("uma das três"), `${lado}: sem "tire uma das três"`);
    const celulas = [...doc.querySelectorAll("td[data-conflito]")];
    ok(celulas.length > 0 && celulas.every((td) => td.querySelectorAll("span").length === 2 && !td.textContent.includes("×")), `${lado}: células do choque com as duas, sem "×"`);
    ok(doc.querySelector("td[data-celula='EMC5336'][data-apagada], td[data-celula='EMC5509'][data-apagada], td[data-celula='EMC5003'][data-apagada], td[data-conflito][data-apagada]"),
      `${lado}: o outro conflito fica apagado na grade`);

    // Tirar uma PONTA pelo ×: o grupo continua no mesmo lugar, com o aviso
    // No celular o × fica na folha das turmas ("Tirar da grade e do plano"), e o modo diz isso
    if (mobile) {
      ok(modo().textContent.includes("Prefere deixar outra para depois? Toque nela e em “Tirar da grade”."), `${lado}: o modo ensina a tirar pela folha`);
      clique(w, doc.querySelector('[data-linha-materia="EMC5505"]').querySelector("button"));
      await espera(40);
    } else ok(modo().textContent.includes("Prefere deixar outra para depois? Use o × dela."), `${lado}: o modo ensina a tirar pelo ×`);
    const x = mobile
      ? botao(doc.querySelector('[data-folha-turmas="EMC5505"]'), "Tirar da grade")
      : [...doc.querySelector('[data-linha-materia="EMC5505"]').querySelectorAll("button")].find((b) => b.textContent.trim() === "×");
    clique(w, x);
    if (mobile) {
      await espera(30);
      clique(w, botao(doc.querySelector("[data-confirmar-tirar]"), "Sim, tirar"));
    }
    await espera(120);
    ok(!plano(w).includes("EMC5505"), `${lado}: o × tira a EMC5505`);
    ok(modo() && modo().textContent.includes("Conflito 1 de 2") && grupo().getAttribute("data-grupo-conflito") === "EMC5417+EMC5507",
      `${lado}: o grupo NÃO troca de lugar ao perder uma matéria (continua o 1 de 2: ${grupo() && grupo().getAttribute("data-grupo-conflito")})`);
    const parcial = doc.querySelector("[data-aviso-modo='parcial']");
    ok(parcial && parcial.textContent.includes("Um dos choques foi resolvido. Ainda falta este:"), `${lado}: "Um dos choques foi resolvido. Ainda falta este:"`);

    // Próximo e Anterior
    clique(w, botao(modo(), "Próximo conflito"));
    await espera(60);
    ok(grupo().getAttribute("data-grupo-conflito") === "EMC5336+EMC5509+EMC5003" && modo().textContent.includes("Conflito 2 de 2") && !doc.querySelector("[data-aviso-modo]"),
      `${lado}: "Próximo conflito" vai para as três juntas (e o aviso sai)`);
    clique(w, botao(modo(), "‹ Anterior"));
    await espera(60);
    ok(grupo().getAttribute("data-grupo-conflito") === "EMC5417+EMC5507", `${lado}: "Anterior" volta`);

    // Deixar a recomendada para depois: resolvido, vai para o próximo
    const rec2 = doc.querySelector("[data-recomenda]");
    const sai2 = rec2.getAttribute("data-recomenda").split("+");
    clique(w, botao(rec2, "Deixar a"));
    await espera(120);
    ok(sai2.every((c) => !plano(w).includes(c)) && plano(w).length === 5 - sai2.length, `${lado}: "Deixar … para depois" tira ${sai2.join(" e ")} do plano`);
    const resolvido = doc.querySelector("[data-aviso-modo='resolvido']");
    ok(resolvido && resolvido.textContent.includes("Conflito resolvido. Falta 1."), `${lado}: "Conflito resolvido. Falta 1."`);
    ok(grupo() && grupo().getAttribute("data-grupo-conflito") === "EMC5336+EMC5509+EMC5003" && modo().textContent.includes("1 conflito de horário"), `${lado}: e mostra o que falta`);
    ok(eventos.some((e) => e[0] === "conflito_deixada" && e[1].materias === sai2.length && !JSON.stringify(e[1]).includes("EMC")), `${lado}: evento conflito_deixada só com a contagem`);

    // Último: deixar a recomendada → fim
    clique(w, botao(doc.querySelector("[data-recomenda]"), "Deixar a"));
    await espera(120);
    ok(!modo() && doc.querySelector("[data-conflito-resolvido]"), `${lado}: sem conflito, volta para a lista com "Conflitos resolvidos"`);
    ok(!doc.querySelector("[data-conflito-ao-lado]") && doc.querySelector("[data-linha-materia]"), `${lado}: e a lista volta para cima da grade`);
    ok(!doc.querySelector("td[data-apagada]"), `${lado}: nada apagado na grade`);
  }
  // Acima do máximo do curso (Mecânica 2025.1: 29 por semestre)
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const extra = [
      ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("A", ["2.1330-2 / S7"])]],
      ["EMC5407", "Mecânica dos Fluidos I", [turma("A", ["4.1330-2 / S8"])]],
      ["EMC5110", "Laboratório em Propriedades Mecânicas", [turma("A", ["6.1330-2 / S9"])]],
    ];
    const dom = makeDom(mobile, [...PLANO, "EMC5361", "EMC5407", "EMC5110"], extra); // 22 + 11 = 33 créditos
    const w = dom.window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "2. Planejar"));
    await espera(60);
    const avP = doc.querySelector("[data-acima-maximo]");
    ok(avP && avP.textContent === "Acima do máximo do seu curso (29 por semestre)", `${lado}: Planejar avisa acima do máximo (${avP && avP.getAttribute("data-acima-maximo")})`);
    clique(w, botao(doc, "3. Grade"));
    await espera(180);
    const avG = doc.querySelector("[data-acima-maximo]");
    ok(avG && avG.getAttribute("data-acima-maximo") === avP.getAttribute("data-acima-maximo"), `${lado}: a Grade também`);
  }

  // Matéria de fora do currículo posta pela Grade aparece no Planejar (12/12/2026)
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const extra = [["ABC1234", "Matéria Inventada de Outro Curso", [turma("A", ["2.1330-2 / S9"])]]];
    const w = makeDom(mobile, ["EMC5336", "ABC1234"], extra).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(180);
    clique(w, botao(doc, "2. Planejar"));
    await espera(80);
    const extras = JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_plano_extras`) || "[]");
    ok(extras.some((e) => e.id === "ABC1234" && e.cred === 4 && e.nome === "Matéria Inventada de Outro Curso"), `${lado}: a Grade guarda nome e créditos da de fora (${JSON.stringify(extras)})`);
    ok(doc.body.textContent.includes("8 créditos"), `${lado}: "Selecionado" soma a de fora (4 + 4 = 8 créditos)`);
    clique(w, doc.querySelector("[data-abrir-optativas]"));
    await espera(80);
    const np = doc.querySelector("[data-no-plano]");
    ok(np && np.textContent.includes("ABC1234") && np.textContent.includes("de outro curso"), `${lado}: e ela aparece em "No seu plano", "de outro curso"`);
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHAS`);
  process.exit(falhas === 0 ? 0 : 1);
})();
