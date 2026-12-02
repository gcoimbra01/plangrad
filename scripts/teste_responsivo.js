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
async function addMateria(w, doc) {
  const inp = [...doc.querySelectorAll("input[type=text]")].find((i) => i.placeholder.includes("Buscar matéria"));
  const setter = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set;
  setter.call(inp, "EPS5222");
  inp.dispatchEvent(new w.Event("input", { bubbles: true }));
  await espera(60);
  const res = [...doc.querySelectorAll("div")].find((d) => d.textContent.includes("turmas)") && d.textContent.includes("EPS5222") && !d.querySelector("div"));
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
    ok(!!doc.querySelector("button[title='Mover para cima']"), "mobile: botões ↑↓ presentes");
    const linhas = [...doc.querySelectorAll("tr")].filter((tr) => tr.textContent.includes("Prof"));
    ok(linhas.length >= 2, "mobile: linhas de turma (achou " + linhas.length + ")");
    if (linhas.length >= 2) {
      clique(w, linhas[1]); await espera(50);
      ok([...doc.querySelectorAll("td")].some((td) => (td.getAttribute("style") || "").includes("dashed")), "mobile: toque = preview tracejada");
      clique(w, linhas[1]); await espera(50);
      ok(![...doc.querySelectorAll("td")].some((td) => (td.getAttribute("style") || "").includes("dashed")), "mobile: 2º toque desliga preview");
      const cima = doc.querySelectorAll("button[title='Mover para cima']");
      if (!doc.body.textContent.includes("sticky")) {}
      ok([...doc.querySelectorAll("td")].some((td) => (td.getAttribute("style") || "").includes("sticky")), "grade: coluna de horas sticky");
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
    // Matérias com reqHoras (estágio/TCC) exibem o selo discreto "⏱ Nh" no card
    const cardHoras = [...doc.querySelectorAll("div")].find(
      (d) => d.style && d.style.borderRadius === "6px" && /⏱\s*\d+h/.test(d.textContent)
    );
    ok(!!cardHoras, "horas: card de matéria com reqHoras mostra o selo ⏱ Nh");
    // O selo é um elemento próprio, pequeno e com cor sutil (stone #78716c)
    const selo = [...doc.querySelectorAll("div")].find(
      (d) => /^⏱\s*\d+h$/.test(d.textContent.trim()) &&
        ((d.getAttribute("style") || "").includes("78716c") ||
          (d.getAttribute("style") || "").includes("120, 113, 108"))
    );
    ok(!!selo, "horas: selo é elemento discreto com cor sutil (stone), sem nova cor de estado");
    // Hover na matéria com reqHoras leva a exigência para a legenda do rodapé
    if (cardHoras) {
      cardHoras.dispatchEvent(new w.MouseEvent("mouseover", { bubbles: true, cancelable: true }));
      await espera(50);
    }
    ok(
      doc.body.textContent.includes("requer") &&
        doc.body.textContent.includes("de curso — você tem"),
      "horas: hover mostra a exigência de horas na legenda do rodapé"
    );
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
  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
  process.exit(falhas === 0 ? 0 : 1);
})().catch((e) => { console.error("ERRO:", e); process.exit(2); });
