const { JSDOM } = require("jsdom");
const fs = require("fs");
const bundle = fs.readFileSync(__dirname + "/../preview/bundle.js", "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

function makeDom({ mobile, touch, seed }) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  // jsPDF (aba Relatório) precisa de TextEncoder/TextDecoder, que o jsdom não expõe
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  // A navegação guiada (irParaAba) chama window.scrollTo, que o jsdom não implementa
  w.scrollTo = () => {};
  w.matchMedia = (q) => ({
    matches: q.includes("max-width") ? mobile : q.includes("coarse") ? touch : false,
    media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  });
  w.fetch = (url) => {
    if (String(url).includes("index.json"))
      return Promise.resolve({ ok: true, json: () => Promise.resolve({ semesters: ["20262"] }) });
    return Promise.resolve({ ok: true, json: () => Promise.resolve({ data_extracao: "06/07/2026", disciplinas: [
      ["EPS5222", 0, "Pesquisa Operacional I", [
        ["01208A", 72, 30, 10, 0, 20, 0, ["3.1010-2 / SALA1"], ["Prof A"]],
        ["01208B", 72, 30, 30, 0, 0, 0, ["5.1330-2 / SALA2"], ["Prof B"]],
      ]],
      // Mesmo nome em três cursos (como em 2027.1): só a EPS7060 é de Produção
      ["CAD8008", 0, "Gestão Ambiental", [["08208A", 72, 40, 10, 0, 30, 0, ["3.0820-2 / SALA3"], ["Prof C"]]]],
      ["ENS7043", 0, "Gestão Ambiental", [["09208A", 54, 40, 10, 0, 30, 0, ["6.0820-3 / SALA4"], ["Prof D"]]]],
      ["EPS7060", 0, "Gestão Ambiental", [["07208A", 36, 40, 10, 0, 30, 0, ["5.0820-2 / SALA5"], ["Prof E"]]]],
      // Todas as turmas canceladas: a matéria fica, sem turmas
      ["XYZ9999", 0, "Matéria Toda Cancelada", [["99208A", 72, 0, 0, 0, 0, 0, ["2.0820-2 / SALA6"], ["Prof F"], null, "Cancelada"]]],
    ] }) });
  };
  // seed opcional: injeta localStorage ANTES do app montar (ex.: plano pré-existente)
  if (seed) seed(w);
  // Desde a página inicial nova, o site não abre com curso padrão: estes testes
  // partem de quem já escolheu Produção Plena (o que o site lembra ao voltar).
  if (!w.localStorage.getItem("plangrad_curso"))
    w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: "prod_plena", situacao: "ok", faixa: null }));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botaoPorTexto = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.includes(txt));
// Detecta o verde da matéria "disponível" (fundo #dcfce7 / borda #22c55e), seja
// qual for a serialização de cor do jsdom (hex ou rgb)
const temVerde = (doc) =>
  [...doc.querySelectorAll("div")].some((d) => {
    const s = d.getAttribute("style") || "";
    return s.includes("dcfce7") || s.includes("220, 252, 231") ||
      s.includes("22c55e") || s.includes("34, 197, 94");
  });
// Digita no campo de busca cujo placeholder contém `parte`
// (Celular, 12/12/2026: a busca da Grade fica na folha do "+ Matéria", aberta se preciso)
async function digitar(w, doc, parte, texto) {
  const achar = () => [...doc.querySelectorAll("input[type=text]")].find((i) => i.placeholder.includes(parte) || (i.getAttribute("aria-label") || "").includes(parte));
  if (!achar() && doc.querySelector("[data-mais-materia]")) {
    clique(w, doc.querySelector("[data-mais-materia]"));
    await espera(40);
  }
  const inp = achar();
  const setter = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set;
  setter.call(inp, texto);
  inp.dispatchEvent(new w.Event("input", { bubbles: true }));
  await espera(60);
  return inp;
}
let marcaEquivalente = null;
async function addMateria(w, doc, texto = "EPS5222") {
  await digitar(w, doc, "Buscar matéria", texto);
  const linha = [...doc.querySelectorAll("button")].find((b) => b.textContent.includes("EPS5222") && b.textContent.includes("turma"));
  marcaEquivalente = linha ? linha.textContent : null;
  const res = [...doc.querySelectorAll("button")].find((b) => b.textContent.includes("EPS5222") && b.textContent.includes("turma"));
  clique(w, res);
  await espera(100);
}
let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  // ===== DESKTOP =====
  {
    const dom = makeDom({ mobile: false, touch: false });
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botaoPorTexto(doc, "1. Histórico"));
    await espera(50);
    // Histórico: introdução guiada presente e SEM matérias verdes (Mudança 1)
    ok(doc.body.textContent.includes("Marque tudo que você já passou"), "historico: texto de introdução (IntroAba) presente");
    ok(!temVerde(doc), "historico: nenhuma matéria verde antes de marcar");
    const antes = w.localStorage.getItem("ufsc_prod_plena_done") || "[]";
    const card = [...doc.querySelectorAll("div")].find((d) => d.style && d.style.borderRadius === "6px" && /\d+ cr$/.test(d.textContent.trim()));
    if (card) { clique(w, card); await espera(30); }
    const depois = w.localStorage.getItem("ufsc_prod_plena_done");
    ok(card && antes !== depois && depois.length > 4, "desktop: clique no card marca no histórico");
    ok(!temVerde(doc), "historico: continua sem verde depois de marcar (só cinza/branco)");
    clique(w, botaoPorTexto(doc, "3. Grade"));
    await espera(150);
    ok(doc.body.textContent.includes("Encaixe seus horários"), "grade: texto de introdução (IntroAba) presente");
    await addMateria(w, doc);
    ok(doc.body.textContent.includes("Segunda"), "desktop: dias por extenso");
    ok(doc.body.textContent.includes("⋮⋮"), "desktop: arraste ⋮⋮ presente");
    ok(!doc.querySelector("button[title='Mover para cima']"), "desktop: sem botões ↑↓");
    const linhas = [...doc.querySelectorAll("tr")].filter((tr) => tr.textContent.includes("Prof"));
    ok(linhas.length >= 2, "desktop: linhas de turma (achou " + linhas.length + ")");
  }
  // ===== MOBILE =====
  {
    const dom = makeDom({ mobile: true, touch: true });
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botaoPorTexto(doc, "3. Grade"));
    await espera(150);
    await addMateria(w, doc);
    // debug: mostrar o que renderizou
    const temTabela = !!doc.querySelector("table");
    console.log("DEBUG tem tabela:", temTabela, "| body contem 'Nenhuma matéria':", doc.body.textContent.includes("Nenhuma matéria"));
    ok(doc.body.textContent.includes("Seg") && !doc.body.textContent.includes("Segunda"), "mobile: dias abreviados");
    // Desde 12/12/2026 (revisão do celular): a linha é enxuta e tocar nela abre as
    // turmas numa folha, com ↑↓ dentro; tocar numa turma marca/desmarca (sem pré-visualização)
    ok(!doc.querySelector("button[title='Mover para cima']") && !doc.querySelector("[data-painel-turmas]"), "mobile: sem ↑↓ na linha e sem painel de turmas embaixo da grade");
    clique(w, doc.querySelector('[data-linha-materia="EPS5222"] button'));
    await espera(50);
    const folha = doc.querySelector('[data-folha-turmas="EPS5222"]');
    ok(folha && folha.querySelector("button[aria-label='Mover para cima na lista']"), "mobile: a folha tem os botões ↑↓");
    const linhas = folha ? [...folha.querySelectorAll("label[data-turma]")].filter((l) => l.textContent.includes("Prof")) : [];
    ok(linhas.length >= 2, "mobile: linhas de turma (achou " + linhas.length + ")");
    if (linhas.length >= 2) {
      const caixa = () => doc.querySelector(`[data-folha-turmas] label[data-turma="${linhas[1].getAttribute("data-turma")}"] input`);
      const antes = caixa().checked;
      clique(w, caixa()); await espera(50);
      ok(caixa().checked !== antes && !doc.querySelector("td[data-preview]"), "mobile: tocar na turma marca/desmarca, sem pré-visualização");
      clique(w, caixa()); await espera(50);
      ok(caixa().checked === antes, "mobile: 2º toque volta");
      // O jsdom ignora o CSS: confere a coluna de horas na tela e o sticky no CSS Module
      const cssGrade = require("fs").readFileSync(require("path").join(__dirname, "..", "src", "GradeSemana.module.css"), "utf8");
      ok(doc.querySelectorAll("td[data-hora]").length > 0 && /\.hora\s*\{[^}]*position:\s*sticky/.test(cssGrade), "grade: coluna de horas sticky");
    } else {
      console.log("DEBUG html do card de materias:\n", (doc.querySelector("table") ? doc.querySelector("table").parentElement.innerHTML : "sem tabela").slice(0, 1500));
    }
  }
  // ===== GATE DO PLANEJAR (Mudança 2) =====
  {
    const dom = makeDom({ mobile: false, touch: false });
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botaoPorTexto(doc, "2. Planejar"));
    await espera(60);
    ok(doc.body.textContent.includes("Antes de planejar, preencha o seu Histórico"), "gate: card de bloqueio aparece com histórico vazio");
    const cardsAntes = [...doc.querySelectorAll("div")].filter((d) => d.style && d.style.borderRadius === "6px" && /\d+ cr$/.test(d.textContent.trim()));
    ok(cardsAntes.length === 0, "gate: grid de matérias oculto enquanto bloqueado (achou " + cardsAntes.length + ")");
    clique(w, botaoPorTexto(doc, "continuar"));
    await espera(60);
    ok(!doc.body.textContent.includes("Antes de planejar, preencha o seu Histórico"), "gate: override 'continuar' libera o Planejar");
    ok(doc.body.textContent.includes("Monte o próximo semestre"), "planejar: texto de introdução (IntroAba) presente após liberar");
    ok(temVerde(doc), "planejar: matérias verdes voltam a aparecer no Planejar liberado");
  }
  // ===== AUTO-EXPAND DA GRADE (Mudança 3) =====
  {
    const dom = makeDom({ mobile: false, touch: false, seed: (w) => {
      w.localStorage.setItem("ufsc_prod_plena_plan", JSON.stringify(["EPS5222"]));
    }});
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botaoPorTexto(doc, "3. Grade"));
    await espera(220);
    // Sem clicar em nenhuma matéria: a 1ª (EPS5222, vinda do plano) abre sozinha
    const linhasProf = [...doc.querySelectorAll("tr")].filter((tr) => tr.textContent.includes("Prof"));
    ok(linhasProf.length >= 2, "grade: 1ª matéria do plano auto-expandida sem clique (painel de turmas aberto)");
    ok(doc.body.textContent.includes("Ver o Relatório"), "grade: botão 'Ver o Relatório' presente quando há matérias");
  }
  // ===== RÓTULO/HOVER DE PRÉ-REQUISITO DE HORAS =====
  {
    const dom = makeDom({ mobile: false, touch: false });
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botaoPorTexto(doc, "2. Planejar"));
    await espera(60);
    clique(w, botaoPorTexto(doc, "continuar"));
    await espera(80);
    // Matérias com reqHoras (estágio/TCC) mostram o selo "Faltam Nh de curso" com barrinha (06/12)
    const selos = [...doc.querySelectorAll("[data-selo-horas]")];
    ok(selos.length > 0 && selos.every((el) => /^Faltam \d+h de curso$/.test(el.textContent.trim())),
      "horas: card de matéria com reqHoras mostra o selo \"Faltam Nh de curso\"");
    ok(selos.length > 0 && selos.every((el) => el.children.length === 2),
      "horas: o selo tem o texto e a barrinha");
    const cardHoras = selos[0] && selos[0].closest("[data-materia]");
    // Hover na matéria com reqHoras leva a conta para a legenda do rodapé
    if (cardHoras) {
      cardHoras.dispatchEvent(new w.MouseEvent("mouseover", { bubbles: true, cancelable: true }));
      await espera(50);
    }
    ok(/pede \d+h de curso\. Você tem \d+h: faltam \d+h\./.test(doc.body.textContent),
      "horas: hover mostra quanto falta na legenda do rodapé");
  }
  // ===== SUGESTÃO INTELIGENTE DE MATÉRIAS (botão da aba Planejar) =====
  {
    const dom = makeDom({ mobile: false, touch: false });
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botaoPorTexto(doc, "2. Planejar"));
    await espera(60);
    clique(w, botaoPorTexto(doc, "continuar"));
    await espera(60);
    const btnSug = botaoPorTexto(doc, "Sugerir matérias");
    ok(!!btnSug, "sugestao: botão 'Sugerir matérias' presente no Planejar");
    if (btnSug) { clique(w, btnSug); await espera(300); }
    ok(!!botaoPorTexto(doc, "Limpar sugestões"), "sugestao: após rodar, o botão vira 'Limpar sugestões'");
    // Com o mock do MatrUFSC (só EPS5222 tem turmas), as disponíveis da fase 1
    // caem todas em "sem turmas neste semestre" — a transparência aparece nos cards
    ok(doc.body.textContent.includes("sem turmas neste semestre"), "sugestao: transparência — card sem oferta mostra o motivo");
  }
  // ===== BUSCAS TOLERANTES (acento, maiúscula, espaço no código) =====
  for (const mobile of [false, true]) {
    const lado = mobile ? "celular" : "PC";
    const dom = makeDom({ mobile, touch: mobile });
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botaoPorTexto(doc, "2. Planejar"));
    await espera(60);
    clique(w, botaoPorTexto(doc, "continuar"));
    await espera(60);
    // Optativas no Planejar: a busca fica na gaveta aberta pelo quadro do topo (06/12)
    clique(w, doc.querySelector("[data-abrir-optativas]"));
    await espera(60);
    // O bloco da busca (rótulo, campo e resultados), sem a lista "Dá para cursar"
    const texto = () => {
      const campo = doc.querySelector("[data-busca-optativa-plano]");
      return campo ? campo.parentElement.textContent : "";
    };
    await digitar(w, doc, "Digite o nome ou o código", "gestao");
    ok(texto().includes("Gestão da Cadeia de Suprimentos") && !texto().includes("Modelagem de Sistemas Logísticos"), `busca (${lado}): 'gestao' acha Gestão e esconde o resto`);
    await digitar(w, doc, "Digite o nome ou o código", "logistica");
    ok(texto().includes("Planejamento de Sistemas Logísticos") && texto().includes("Modelagem de Sistemas Logísticos") && !texto().includes("Gestão da Cadeia"), `busca (${lado}): 'logistica' acha os dois Logísticos`);
    await digitar(w, doc, "Digite o nome ou o código", "EPS 0523");
    ok(texto().includes("Planejamento de Sistemas Logísticos") && !texto().includes("Modelagem de Sistemas Logísticos"), `busca (${lado}): 'EPS 0523' com espaço acha EPS0523`);
    await digitar(w, doc, "Digite o nome ou o código", "zzqq");
    ok(texto().includes("Nenhuma da lista com “zzqq”"), `busca (${lado}): optativa sem resultado avisa`);
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(30);
    const texto2 = () => doc.body.textContent;
    clique(w, botaoPorTexto(doc, "3. Grade"));
    await espera(150);
    await addMateria(w, doc, "eps 5222");
    ok(marcaEquivalente && marcaEquivalente.includes("Vale pela EPS2330"), `busca (${lado}): EPS5222 marcada 'Vale pela EPS2330' (equivalência do currículo)`);
    ok(mobile ? !!doc.querySelector('[data-linha-materia="EPS5222"]') && !doc.querySelector("[data-folha-busca]")
      : [...doc.querySelectorAll("tr")].some((tr) => tr.textContent.includes("Prof")), `busca (${lado}): Grade adiciona pela busca 'eps 5222'${mobile ? " (e a folha fecha)" : ""}`);
    await digitar(w, doc, "Buscar matéria", "PESQUISA operacional");
    ok(texto2().includes("Já está na sua grade: EPS5222"), `busca (${lado}): matéria que já está na grade avisa em vez de sumir`);
    await digitar(w, doc, "Buscar matéria", "zzqq");
    ok(texto2().includes("Nenhuma matéria encontrada para “zzqq” neste semestre"), `busca (${lado}): Grade sem resultado avisa`);
    // Mesmo nome em cursos diferentes: o do currículo vem primeiro e marcado
    await digitar(w, doc, "Buscar matéria", "gestao ambiental");
    const linhas = [...doc.querySelectorAll("button")].filter((b) => b.textContent.includes("Gestão Ambiental"));
    ok(linhas.map((b) => b.textContent.slice(0, 7)).join() === "EPS7060,CAD8008,ENS7043", `busca (${lado}): Gestão Ambiental de Produção primeiro (${linhas.map((b) => b.textContent.slice(0, 7)).join()})`);
    ok(linhas[0] && linhas[0].textContent.includes("Do seu currículo · 5ª fase") && linhas[0].textContent.includes("2 cr"), `busca (${lado}): EPS7060 marcada 'Do seu currículo · 5ª fase', 2 cr`);
    ok(linhas.length === 3 && !linhas[1].textContent.includes("currículo") && linhas[1].textContent.includes("4 cr · 1 turma") && linhas[2].textContent.includes("3 cr"), `busca (${lado}): as de outros cursos sem marca, com os créditos de cada uma`);
    await digitar(w, doc, "Buscar matéria", "toda cancelada");
    const cancelada = [...doc.querySelectorAll("button")].find((b) => b.textContent.includes("XYZ9999"));
    ok(cancelada && cancelada.textContent.includes("sem turmas neste semestre") && !cancelada.textContent.includes("0 turmas"), `busca (${lado}): matéria sem turmas diz 'sem turmas neste semestre', não '0 turmas'`);
  }
  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
  process.exit(falhas === 0 ? 0 : 1);
})().catch((e) => { console.error("ERRO:", e); process.exit(2); });
