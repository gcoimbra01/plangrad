// Teste jsdom dos cartões de optativas e de "Outros requisitos" da aba
// Histórico, contra preview/bundle.js, no celular e no PC.
// Alunos INVENTADOS; matérias de outros cursos do MatrUFSC entram pelo gancho
// window.__plangradMatrufscTeste.
// Uso: node scripts/teste_cartoes_historico.js  (requer jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const UFSC_INVENTADA = [{ id: "ZZZ1234", nome: "Empreendedorismo Inventado", cred: 4 }];

function makeDom({ mobile, curso, feitas = [], livres = null }) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.matchMedia = (q) => ({
    matches: q.includes("max-width") ? mobile : q.includes("coarse") ? mobile : false,
    media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  });
  w.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({ semesters: ["20271"], disciplinas: [] }) });
  w.__plangradMatrufscTeste = UFSC_INVENTADA;
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: curso, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${curso}_done`, JSON.stringify(feitas));
  if (livres) w.localStorage.setItem(`ufsc_${curso}_livres`, JSON.stringify(livres));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botoes = (raiz, txt) => [...raiz.querySelectorAll("button")].filter((b) => b.textContent.trim().startsWith(txt));
const digitar = (w, el, valor) => {
  const set = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set;
  set.call(el, valor);
  el.dispatchEvent(new w.Event("input", { bubbles: true }));
};
const ls = (w, k) => JSON.parse(w.localStorage.getItem(k) || "null");
// Optativas ficam numa gaveta aberta pelo quadro do topo (opção C, 04/12):
// abrir antes de mexer nos cartões
const abrirGaveta = async (w, doc) => {
  const quadro = doc.querySelector("[data-abrir-optativas]");
  if (quadro) clique(w, quadro);
  await espera(30);
};

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";

    // --- SIN: 2 optativas da lista feitas (144h de 288h) ---
    let w = makeDom({ mobile, curso: "sin", feitas: ["INE5413", "PSI7002"] }).window, doc = w.document;
    await espera(60);
    clique(w, botoes(doc, "1. Histórico")[0]);
    await espera(40);
    // Gaveta fechada: o quadro "Optativas" no topo, com as horas
    let quadro = doc.querySelector("[data-abrir-optativas]");
    ok(!!quadro && !doc.querySelector("[data-cartao-optativas]"), `${lado}: fechada, só o quadro "Optativas" (sem o cartão na página)`);
    ok(quadro.textContent.includes("144h de 288h") && quadro.textContent.includes("Marcar as que já fiz")
      && quadro.getAttribute("aria-label") === "Optativas: 144 de 288 horas. Marcar as que já fiz",
      `${lado}: o quadro mostra as horas ("144h de 288h") e "Marcar as que já fiz"`);
    const topo = doc.querySelector("[data-topo-historico]");
    const instrucao = [...doc.querySelectorAll("div")].find((d) => d.textContent.startsWith("Marque tudo que você já passou"));
    ok(mobile
      ? !topo && instrucao && (instrucao.compareDocumentPosition(quadro) & w.Node.DOCUMENT_POSITION_FOLLOWING)
      : !!topo && topo.contains(quadro) && topo.contains(instrucao) && topo.textContent.includes("Já fez algum semestre?"),
      `${lado}: ${mobile ? "o quadro vem logo depois da instrução" : "o quadro fica no topo, ao lado da instrução e da importação"}`);
    ok(instrucao.textContent.includes(mobile ? "no quadro Optativas, logo abaixo" : "no quadro Optativas, aqui ao lado"), `${lado}: a instrução diz onde está o quadro`);
    ok(!doc.body.textContent.includes("Optativas Extras"), `${lado}: a lista antiga "Optativas Extras" sumiu do Histórico`);
    // Abrir e fechar pelo ×
    await abrirGaveta(w, doc);
    let gaveta = doc.querySelector("[data-gaveta-optativas]");
    ok(gaveta && gaveta.parentElement === doc.body && gaveta.getAttribute("role") === "dialog" && gaveta.getAttribute("aria-modal") === "true",
      `${lado}: o quadro abre a gaveta (janela no <body>, acima do cabeçalho e da legenda)`);
    ok(gaveta.querySelector("[data-cartao-optativas]") && gaveta.querySelector("[data-cartao-requisitos]"),
      `${lado}: dentro da gaveta, optativas e outros requisitos`);
    ok(doc.activeElement === gaveta, `${lado}: ao abrir, o foco vai para a gaveta`);
    clique(w, gaveta.querySelector('button[aria-label="Fechar as optativas"]'));
    await espera(30);
    quadro = doc.querySelector("[data-abrir-optativas]");
    ok(!doc.querySelector("[data-gaveta-optativas]") && !!quadro && doc.activeElement === quadro, `${lado}: o × fecha e o foco volta para o quadro`);
    // Fechar pelo Esc
    await abrirGaveta(w, doc);
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(30);
    ok(!doc.querySelector("[data-gaveta-optativas]"), `${lado}: Esc fecha a gaveta`);
    await abrirGaveta(w, doc);
    let cartao = doc.querySelector("[data-cartao-optativas]");
    ok(!!cartao, `${lado}: o cartão de optativas aparece na gaveta`);
    ok(cartao.textContent.includes("144h de 288h"), `${lado}: placar 144h de 288h`);
    ok(!cartao.textContent.includes("mínimo 216h"), `${lado}: sem matéria de outro curso, a legenda das duas cores não aparece`);
    const dicaSin = cartao.querySelector("[data-dica-busca]");
    ok(dicaSin && dicaSin.textContent === "Vale até matéria de outro curso, desde que você já tenha feito. Contam até 72h."
      && cartao.querySelector("[data-busca-optativa]").getAttribute("aria-describedby") === dicaSin.id,
      `${lado}: SIN: texto apagadinho embaixo do título da busca ("outro curso... até 72h"), ligado ao campo`);
    const ordem = [...cartao.querySelectorAll("[data-busca-optativa], h3, [data-lista-curriculo]")].map((el) => el.matches("[data-busca-optativa]") ? "busca" : el.matches("[data-lista-curriculo]") ? "lista" : el.textContent);
    ok(ordem.join(",") === "busca,Já fiz,lista", `${lado}: ordem da gaveta: busca, "Já fiz", lista do currículo (achei ${ordem.join(",")})`);
    ok(!cartao.querySelector("button[aria-pressed]") && cartao.querySelector("[data-lista-curriculo]").getAttribute("aria-expanded") === "false",
      `${lado}: a lista do currículo começa fechada`);
    let reqSin = doc.querySelector("[data-cartao-requisitos]");
    ok(reqSin && reqSin.querySelector("button[aria-expanded]").getAttribute("aria-expanded") === "false" && !reqSin.querySelector("[data-atividade]"),
      `${lado}: "Outros requisitos" começa fechado, só com o título e o resumo`);
    ok(doc.querySelector("[data-falta-optativas]").textContent.startsWith("Faltam 144h"), `${lado}: "Faltam 144h"`);
    ok(cartao.textContent.includes("Grafos") && cartao.textContent.includes("Psicologia Organizacional"), `${lado}: "Já fiz" lista as duas`);

    // Busca: optativa da lista
    const campo = cartao.querySelector("[data-busca-optativa]");
    digitar(w, campo, "testes de soft");
    await espera(40);
    let achado = cartao.querySelector("[data-achado-lista]");
    ok(achado && achado.textContent.includes("INE5455"), `${lado}: busca acha "Testes de Software" na lista do curso`);
    ok(cartao.textContent.includes("Da lista do seu curso") && cartao.textContent.includes("De outros cursos"), `${lado}: os dois blocos da busca aparecem`);
    clique(w, botoes(achado, "Já fiz")[0]);
    await espera(40);
    ok(ls(w, "ufsc_sin_done").includes("INE5455"), `${lado}: "Já fiz" marca a optativa no histórico`);
    cartao = doc.querySelector("[data-cartao-optativas]");
    ok(cartao.textContent.includes("216h de 288h") && campo.value === "", `${lado}: placar sobe para 216h e a busca limpa`);

    // Busca: outro curso (do database e do MatrUFSC)
    digitar(w, campo, "empreend");
    await espera(60);
    const outros = [...cartao.querySelectorAll("[data-achado-outro]")];
    ok(outros.some((el) => el.textContent.includes("EPS7013")), `${lado}: acha Empreendedorismo (EPS7013) de outro curso do CTC`);
    ok(outros.some((el) => el.textContent.includes("ZZZ1234")), `${lado}: acha matéria da UFSC vinda do MatrUFSC`);
    ok(cartao.textContent.includes("contam até 72h"), `${lado}: o bloco de outros cursos diz o limite`);
    clique(w, botoes(outros.find((el) => el.textContent.includes("ZZZ1234")), "Já fiz")[0]);
    await espera(40);
    ok((ls(w, "ufsc_sin_livres") || []).some((m) => m.id === "ZZZ1234" && m.cred === 4), `${lado}: guarda a matéria de outro curso à parte`);
    ok(!ls(w, "ufsc_sin_done").includes("ZZZ1234"), `${lado}: e não mistura com o histórico do currículo`);
    cartao = doc.querySelector("[data-cartao-optativas]");
    ok(cartao.textContent.includes("288h de 288h") && cartao.textContent.includes("de outro curso"), `${lado}: 216h + 72h = 288h, com a etiqueta "de outro curso"`);
    ok(cartao.textContent.includes("mínimo 216h") && cartao.textContent.includes("até 72h"), `${lado}: com matéria de outro curso, a legenda mostra o mínimo da lista e o limite de outros cursos`);
    ok(doc.querySelector("[data-falta-optativas]").textContent.includes("completas"), `${lado}: "Optativas completas"`);

    // À mão
    digitar(w, campo, "nao existe nada assim");
    await espera(40);
    clique(w, botoes(cartao, "Não achou? Informar nome e horas")[0]);
    await espera(30);
    const form = cartao.querySelector("[data-form-manual]");
    ok(!!form && form.querySelector("input").value === "nao existe nada assim", `${lado}: o formulário à mão vem com o nome digitado`);
    form.dispatchEvent(new w.Event("submit", { bubbles: true, cancelable: true }));
    await espera(40);
    const livres = ls(w, "ufsc_sin_livres");
    ok(livres.length === 2 && livres.some((m) => m.manual && m.cred === 3), `${lado}: adiciona a matéria à mão (54h = 3 créditos)`);
    cartao = doc.querySelector("[data-cartao-optativas]");
    ok(cartao.textContent.includes("Sem código") && cartao.textContent.includes("Só 72h de outros cursos contam"), `${lado}: aparece "Sem código" e o aviso de que passou de 72h`);

    // Tirar a de outro curso
    const linhaZ = [...cartao.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === "Desmarcar Empreendedorismo Inventado");
    clique(w, linhaZ);
    await espera(40);
    ok(!ls(w, "ufsc_sin_livres").some((m) => m.id === "ZZZ1234"), `${lado}: "Tirar" remove a matéria de outro curso`);

    // Lista do currículo: um bloco só, com as áreas dentro
    cartao = doc.querySelector("[data-cartao-optativas]");
    clique(w, cartao.querySelector("[data-lista-curriculo]"));
    await espera(30);
    ok(cartao.querySelector("[data-lista-curriculo]").getAttribute("aria-expanded") === "true" && cartao.querySelectorAll("h4").length >= 1,
      `${lado}: "Ver a lista do seu currículo" abre um bloco só, com as áreas separadas por título`);
    const itemCad = [...cartao.querySelectorAll("button[aria-pressed]")].find((b) => b.textContent.includes("CAD5106"));
    ok(!!itemCad && itemCad.getAttribute("aria-pressed") === "false", `${lado}: a lista mostra as optativas do currículo`);
    clique(w, itemCad);
    await espera(30);
    ok(ls(w, "ufsc_sin_done").includes("CAD5106"), `${lado}: tocar no item da lista marca a optativa`);

    // Planejar: a lista antiga "Optativas Extras" saiu; o quadro abre a gaveta do Planejar (06/12)
    clique(w, botoes(doc, "2. Planejar")[0]);
    await espera(40);
    ok(!doc.querySelector("[data-cartao-optativas]") && !doc.body.textContent.includes("Optativas Extras"), `${lado}: no Planejar não há o cartão do Histórico nem a lista antiga`);
    ok(!doc.querySelector("[data-gaveta-optativas]") && !!doc.querySelector("[data-abrir-optativas]") && doc.querySelector("[data-abrir-optativas]").textContent.includes("Escolher optativas para o semestre"),
      `${lado}: sair do Histórico fecha a gaveta; no Planejar o quadro é "Escolher optativas para o semestre"`);

    // --- Produção: contador de pós, atividades e estágio/TCC ---
    w = makeDom({ mobile, curso: "prod_plena", feitas: ["EPS2391"] }).window;
    doc = w.document;
    await espera(60);
    clique(w, botoes(doc, "1. Histórico")[0]);
    await espera(40);
    await abrirGaveta(w, doc);
    cartao = doc.querySelector("[data-cartao-optativas]");
    ok(!cartao.querySelector("[data-contador-pos]"), `${lado}: Produção: a pós-graduação fica dentro da lista fechada`);
    clique(w, cartao.querySelector("[data-lista-curriculo]"));
    await espera(30);
    const mais = cartao.querySelector('[data-contador-pos] button[aria-label="Uma a mais"]');
    clique(w, mais);
    await espera(30);
    ok(ls(w, "ufsc_prod_plena_done").includes("EPS3023"), `${lado}: Produção: "+" na pós-graduação marca uma vaga`);
    ok(doc.querySelector("[data-cartao-optativas]").textContent.includes("54h de 378h"), `${lado}: Produção: uma vaga de pós = 54h de 378h`);
    const req = doc.querySelector("[data-cartao-requisitos]");
    ok(req.textContent.includes("Estágio, TCC, atividades complementares e extensão"), `${lado}: Produção: o título fechado resume o que tem dentro`);
    clique(w, req.querySelector("button[aria-expanded]"));
    await espera(30);
    ok(!!req && req.textContent.includes("EPS2310") && req.textContent.includes("Projeto Final Curso II"), `${lado}: Produção: requisitos com estágio e TCC`);
    const linhaTcc2 = [...req.querySelectorAll("div")].find((d) => d.textContent.startsWith("EPS2391"));
    const linhaTcc1 = [...req.querySelectorAll("div")].find((d) => d.textContent.startsWith("EPS2384"));
    ok(linhaTcc2 && linhaTcc2.textContent.includes("feito ✓") && linhaTcc1 && linhaTcc1.textContent.includes("ainda não"),
      `${lado}: Produção: o TCC II marcado na fase aparece como feito; o TCC I, não`);
    const aacc = [...req.querySelectorAll("[data-atividade]")].find((b) => b.textContent.includes("EPS2300"));
    clique(w, aacc);
    await espera(30);
    ok(ls(w, "ufsc_prod_plena_done").includes("EPS2300") && doc.querySelector("[data-cartao-optativas]").textContent.includes("54h de 378h"),
      `${lado}: Produção: marcar AACC no cartão de requisitos não mexe nas horas de optativa`);
    const campoP = doc.querySelector("[data-busca-optativa]");
    digitar(w, campoP, "inventado");
    await espera(60);
    ok(doc.querySelector("[data-cartao-optativas]").textContent.includes("Não está claro se as 108h"), `${lado}: Produção: aviso para confirmar as 108h livres`);

    // --- Mecânica 2025.1: matéria de outro curso não conta ---
    w = makeDom({ mobile, curso: "mec_novo" }).window;
    doc = w.document;
    await espera(60);
    clique(w, botoes(doc, "1. Histórico")[0]);
    await espera(40);
    await abrirGaveta(w, doc);
    digitar(w, doc.querySelector("[data-busca-optativa]"), "empreend");
    await espera(40);
    cartao = doc.querySelector("[data-cartao-optativas]");
    ok(!cartao.textContent.includes("De outros cursos") && cartao.textContent.includes("não conta como optativa"),
      `${lado}: Mecânica 2025.1: sem bloco de outros cursos, com a explicação`);
    ok(cartao.querySelector("[data-dica-busca]").textContent === "No seu currículo, só contam as optativas da lista do curso.",
      `${lado}: Mecânica 2025.1: o texto da busca diz que só valem as da lista`);

    // --- Arquitetura: o currículo não diz ---
    w = makeDom({ mobile, curso: "arq" }).window;
    doc = w.document;
    await espera(60);
    clique(w, botoes(doc, "1. Histórico")[0]);
    await espera(40);
    await abrirGaveta(w, doc);
    digitar(w, doc.querySelector("[data-busca-optativa]"), "empreend");
    await espera(60);
    cartao = doc.querySelector("[data-cartao-optativas]");
    ok(cartao.textContent.includes("o seu currículo não diz se contam") && cartao.textContent.includes("Confirme com a coordenação"),
      `${lado}: Arquitetura: mostra outros cursos com o aviso de confirmar`);
    ok(cartao.querySelector("[data-dica-busca]").textContent === "Vale até matéria de outro curso, desde que você já tenha feito. Confirme com a coordenação se ela conta.",
      `${lado}: Arquitetura: o texto da busca pede para confirmar com a coordenação`);
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
  process.exit(falhas === 0 ? 0 : 1);
})();
