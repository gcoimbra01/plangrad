// Teste jsdom da página inicial (curso primeiro + ano do currículo) contra
// preview/bundle.js. Cobre os estados do rascunho aprovado em 02/12/2026.
// Uso: node scripts/teste_inicio.js  (requer jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

function makeDom(seed) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://www.plangrad.com.br/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.matchMedia = (q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  w.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({ semesters: ["20271"], disciplinas: [] }) });
  if (seed) seed(w.localStorage);
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const texto = (doc) => doc.body.textContent;
const titulo = (doc) => (doc.querySelector("h1") || {}).textContent || "";
async function escolherCurso(w, id) {
  const sel = w.document.querySelector("#inicio-curso");
  Object.getOwnPropertyDescriptor(w.HTMLSelectElement.prototype, "value").set.call(sel, id);
  sel.dispatchEvent(new w.Event("change", { bubbles: true }));
  await espera(30);
}
const salvo = (w) => JSON.parse(w.localStorage.getItem("plangrad_curso") || "null");

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  // ===== 1ª VISITA =====
  {
    const w = makeDom().window, doc = w.document;
    await espera(60);
    ok(titulo(doc).trim() === "PlanGrad", "1ª visita: título é PlanGrad (nenhum curso pré-escolhido)");
    const abas = ["1. Histórico", "2. Planejar", "3. Grade", "4. Relatório"].map((t) => botao(doc, t));
    ok(abas.every((b) => b && b.disabled), "1ª visita: abas 1 a 4 travadas");
    ok(doc.querySelector("#inicio-curso").value === "", "1ª visita: seletor de curso vazio");
    ok(botao(doc, "Começar").disabled, "1ª visita: Começar travado até escolher");
    ok(!texto(doc).includes("Quando você entrou"), "1ª visita: sem pergunta antes de escolher o curso");
    ok(!texto(doc).includes("ainda estou aprendendo a programar") && !texto(doc).includes("Versão de testes"),
      "avisos antigos saíram da página");
    ok(!texto(doc).includes("Selecione o Centro"), "passo 'Centro' saiu");

    // curso com um currículo só, antigo: nenhuma pergunta
    await escolherCurso(w, "eletronica");
    ok(!texto(doc).includes("Quando você entrou"), "Eletrônica: sem pergunta de entrada");
    ok(texto(doc).includes("Seu currículo: Engenharia Eletrônica · 2009.2") && !botao(doc, "Começar").disabled,
      "Eletrônica: currículo 2009.2 e Começar liberado");

    // curso com dois currículos
    await escolherCurso(w, "cco");
    ok(botao(doc, "Até 2026.2") && botao(doc, "Em 2027.1 ou depois"), "Computação: duas faixas de entrada");
    ok(botao(doc, "Começar").disabled, "Computação: Começar travado até escolher a faixa");
    ok(texto(doc).includes("Currículo do Curso") && doc.querySelector('a[href="https://cagr.sistemas.ufsc.br/modules/aluno/"]'),
      "ajuda: onde conferir no CAGR");
    clique(w, botao(doc, "Em 2027.1 ou depois"));
    await espera(30);
    ok(botao(doc, "Em 2027.1 ou depois").getAttribute("aria-pressed") === "true", "faixa marcada (aria-pressed)");
    ok(texto(doc).includes("Seu currículo: Ciências da Computação · 2027.1"), "Computação 2027.1+: currículo 2027.1");
    clique(w, botao(doc, "Começar"));
    await espera(80);
    ok(titulo(doc).includes("Ciências da Computação") && titulo(doc).includes("currículo 2027.1"),
      `depois de começar: cabeçalho com curso e currículo ("${titulo(doc).trim()}")`);
    ok(botao(doc, "1. Histórico").getAttribute("aria-current") === "page", "depois de começar: abre no Histórico");
    const icone = doc.querySelector("h1").previousElementSibling;
    ok(icone && icone.tagName.toLowerCase() === "svg" && icone.getAttribute("aria-hidden") === "true" && icone.querySelectorAll("rect").length === 13,
      "cabeçalho: o ícone do site (P de grade, 13 quadrados) antes do nome do curso, escondido do leitor de tela");
    const aba = botao(doc, "2. Planejar");
    ok(aba.textContent === "2. Planejar" && aba.children.length === 3 && aba.children[0].textContent === "2" && aba.children[2].textContent === "Planejar",
      "cabeçalho: cada aba continua \"N. Nome\" para quem lê, com número e nome separados (no celular, um em cima do outro)");
    ok(texto(doc).includes("INE5801"), "Histórico mostra as matérias do currículo 2027.1");
    const s = salvo(w);
    ok(s && s.key === "cco_2027" && s.situacao === "ok" && s.faixa === "em 2027.1 ou depois", "escolha salva no navegador");

    // ===== VOLTA AO SITE =====
    const w2 = makeDom((ls) => ls.setItem("plangrad_curso", w.localStorage.getItem("plangrad_curso"))).window, doc2 = w2.document;
    await espera(60);
    ok(titulo(doc2).includes("Ciências da Computação"), "volta ao site: lembra o curso");
    ok(texto(doc2).includes("Continuar de onde parou") && texto(doc2).includes("Currículo 2027.1"), "volta ao site: cartão Continuar");
    ok(!botao(doc2, "2. Planejar").disabled, "volta ao site: abas liberadas");
    clique(w2, botao(doc2, "Trocar de curso"));
    await espera(30);
    ok(doc2.querySelector("#inicio-curso").value === "cco", "trocar de curso: seletor já no curso atual");
    clique(w2, botao(doc2, "Cancelar"));
    await espera(30);
    ok(texto(doc2).includes("Continuar de onde parou"), "trocar de curso: cancelar volta ao cartão");
    clique(w2, botao(doc2, "Continuar"));
    await espera(60);
    ok(botao(doc2, "1. Histórico").getAttribute("aria-current") === "page", "Continuar sem histórico marcado: vai ao Histórico");
  }

  // ===== CURRÍCULO QUE O SITE NÃO TEM =====
  {
    const w = makeDom().window, doc = w.document;
    await espera(60);
    await escolherCurso(w, "arq");
    ok(botao(doc, "Antes de 2026.1") && botao(doc, "Em 2026.1 ou depois"), "Arquitetura: antes / depois de 2026.1");
    clique(w, botao(doc, "Antes de 2026.1"));
    await espera(30);
    ok(texto(doc).includes("Infelizmente, ainda não temos o currículo de quem entrou antes de 2026.1"), "Arquitetura antes: aviso");
    ok(texto(doc).includes("Mas não se preocupe: dá para usar o 2026.1"), "Arquitetura antes: dá para usar o 2026.1");
    ok(texto(doc).includes("não é o seu histórico"), "pedido: deixa claro que é o PDF do curso, não o histórico");
    const mail = [...doc.querySelectorAll('a[href^="mailto:"]')].find((a) => a.textContent.trim() === "ogabriel.coimbra@gmail.com");
    ok(!!mail, "pedido: e-mail escrito por extenso (dá para copiar sem programa de e-mail)");
    const corpo = decodeURIComponent(mail.getAttribute("href"));
    ok(corpo.startsWith("mailto:ogabriel.coimbra@gmail.com") && corpo.includes("Arquitetura e Urbanismo") && corpo.includes("antes de 2026.1") && corpo.includes("Anexe o PDF"),
      "e-mail de pedido com curso, faixa e lembrete de anexar o PDF");
    ok(botao(doc, "Usar o 2026.1 mesmo"), "Arquitetura antes: botão 'Usar o 2026.1 mesmo'");
    clique(w, botao(doc, "Usar o 2026.1 mesmo"));
    await espera(60);
    ok(salvo(w).key === "arq" && salvo(w).situacao === "falta", "usar mesmo assim: salvo com situação 'falta'");
    clique(w, botao(doc, "0. Início"));
    await espera(30);
    ok(texto(doc).includes("o seu currículo ainda não está no site") && doc.querySelector('a[href^="mailto:"]'),
      "cartão Continuar lembra que o currículo dele falta, com o e-mail");
  }

  // ===== PRODUÇÃO ANTES DE 2023.1 =====
  {
    const w = makeDom().window, doc = w.document;
    await espera(60);
    await escolherCurso(w, "prod");
    clique(w, botao(doc, "Antes de 2023.1"));
    await espera(30);
    ok(texto(doc).includes("era 3 cursos") && botao(doc, "Engenharia de Produção Mecânica"), "Produção antes de 2023.1: oferece os três cursos");
    ok(botao(doc, "Começar").disabled, "Produção antes de 2023.1: não começa sem escolher um deles");
    clique(w, botao(doc, "Engenharia de Produção Mecânica"));
    await espera(30);
    ok(doc.querySelector("#inicio-curso").value === "prod_mecanica", "escolher a alternativa troca o curso");
    ok(texto(doc).includes("Seu currículo: Engenharia de Produção Mecânica · 2007.1") && !botao(doc, "Começar").disabled,
      "Produção Mecânica: currículo 2007.1, pronto para começar");
  }

  // ===== CURRÍCULO NOVO INCOMPLETO NO CAGR =====
  {
    const w = makeDom().window, doc = w.document;
    await espera(60);
    await escolherCurso(w, "eletrica");
    clique(w, botao(doc, "Em 2027.1 ou depois"));
    await espera(30);
    ok(texto(doc).includes("O currículo 2027.1 ainda está incompleto no CAGR") && botao(doc, "Usar o 2005.1 mesmo"),
      "Elétrica 2027.1+: aviso de incompleto e 'Usar o 2005.1 mesmo'");
  }

  // ===== QUEM JÁ USAVA O SITE =====
  {
    const w = makeDom((ls) => ls.setItem("ufsc_mec_novo_done", JSON.stringify(["EMC5001"]))).window, doc = w.document;
    await espera(60);
    ok(titulo(doc).includes("Engenharia Mecânica") && titulo(doc).includes("2025.1"),
      "dados antigos em um curso só: abre nele (Mecânica 2025.1)");
    ok(texto(doc).includes("1 matéria feita"), "cartão Continuar mostra o que já foi marcado");
    clique(w, botao(doc, "Continuar"));
    await espera(60);
    ok(botao(doc, "2. Planejar").getAttribute("aria-current") === "page", "Continuar com histórico: vai ao Planejar");
  }
  {
    const w = makeDom((ls) => {
      ls.setItem("ufsc_cco_done", JSON.stringify(["INE5401"]));
      ls.setItem("ufsc_sin_done", JSON.stringify(["INE5601"]));
    }).window;
    await espera(60);
    ok(titulo(w.document).trim() === "PlanGrad", "dados em dois cursos: pergunta de novo");
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
  process.exit(falhas === 0 ? 0 : 1);
})();
