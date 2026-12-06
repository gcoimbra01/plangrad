// Teste de integração dos eventos do PostHog (#25): monta o app no jsdom com
// um PostHog falso e percorre o funil inteiro, conferindo cada evento e que
// nenhum dado pessoal (código de matéria) sai.
//
// O preview/bundle.js não serve aqui: sem a chave, o PostHog não é ligado.
// Este teste gera um bundle próprio (esbuild, as mesmas flags do preview) com
// uma entrada temporária que liga o cliente falso ANTES do app montar.
// Uso: node scripts/teste_eventos.js  (requer jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "plangrad-eventos-"));
const src = (f) => JSON.stringify(path.join(raiz, "src", f));
fs.writeFileSync(
  path.join(tmp, "cliente_falso.js"),
  `import { rastreio } from ${src("rastreio.js")};
window.__eventos = [];
window.__super = {};
rastreio.conectar({
  capture: (evento, props) => window.__eventos.push({ evento, props, super: { ...window.__super } }),
  register: (p) => Object.assign(window.__super, p),
  unregister: (k) => delete window.__super[k],
}, { hostname: window.location.hostname, search: window.location.search });
window.__rastreio = rastreio;
`
);
// A ordem dos imports garante que o cliente falso liga antes do index.js
fs.writeFileSync(path.join(tmp, "entrada.js"), `import "./cliente_falso.js";\nimport ${src("index.js")};\n`);
const bundlePath = path.join(tmp, "bundle.js");
execFileSync(
  "npx",
  [
    "esbuild", path.join(tmp, "entrada.js"), "--bundle", "--loader:.js=jsx", "--jsx=automatic",
    "--define:process.env.NODE_ENV=\"production\"",
    "--define:process.env.REACT_APP_PUBLIC_POSTHOG_KEY=\"\"",
    "--define:process.env.REACT_APP_PUBLIC_POSTHOG_HOST=\"\"",
    "--log-level=error", `--outfile=${bundlePath}`,
  ],
  { cwd: raiz, stdio: "inherit" }
);
const bundle = fs.readFileSync(bundlePath, "utf8");

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const MATRUFSC = { data_extracao: "06/07/2026", disciplinas: [
  ["EPS5222", "Pesquisa Operacional I", [
    ["01208A", 72, 30, 10, 0, 20, 0, ["3.1010-2 / SALA1"], ["Prof A"], null, "Normal"],
    // Com vaga: desde 06/12/2026 a turma lotada fica fora das combinações
    ["01208B", 72, 30, 25, 0, 5, 0, ["5.1330-2 / SALA2"], ["Prof B"], null, "Normal"],
  ]],
] };

function makeDom({ url = "https://www.plangrad.com.br/", seed } = {}) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url, runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.matchMedia = (q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  w.URL.createObjectURL = () => "blob:teste";
  w.URL.revokeObjectURL = () => {};
  w.confirm = () => true;
  w.alert = () => {};
  w.fetch = (u) =>
    Promise.resolve({ ok: true, json: () => Promise.resolve(String(u).includes("index.json") ? { semesters: ["20262"] } : MATRUFSC) });
  if (seed) seed(w);
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.includes(txt));
const cards = (doc) => [...doc.querySelectorAll("div")].filter((d) => d.style && d.style.borderRadius === "6px" && /\d+ cr$/.test(d.textContent.trim()));
const esconderAba = (w) => {
  Object.defineProperty(w.document, "visibilityState", { value: "hidden", configurable: true });
  w.document.dispatchEvent(new w.Event("visibilitychange"));
  Object.defineProperty(w.document, "visibilityState", { value: "visible", configurable: true });
};
const eventos = (w, nome) => w.__eventos.filter((e) => e.evento === nome);
const ultimo = (w, nome) => eventos(w, nome).slice(-1)[0];

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  // ===== FUNIL COMPLETO =====
  {
    const dom = makeDom();
    const w = dom.window, doc = w.document;
    await espera(80);
    ok(w.__super.ambiente === "producao" && !w.__super.curso, "1ª visita: ambiente registrado, nenhum curso ainda");
    ok(w.__eventos.length === 0, "início: abrir o site não gera evento próprio");

    // Curso: escolher no seletor e na faixa de entrada não gera evento; confirmar gera
    const sel = doc.querySelector("#inicio-curso");
    Object.getOwnPropertyDescriptor(w.HTMLSelectElement.prototype, "value").set.call(sel, "sin");
    sel.dispatchEvent(new w.Event("change", { bubbles: true }));
    await espera(30);
    clique(w, botao(doc, "Até 2026.2"));
    await espera(30);
    ok(eventos(w, "curso_escolhido").length === 0, "curso_escolhido: escolher sem confirmar não conta");
    clique(w, botao(doc, "Começar pelo histórico"));
    await espera(80);
    const ce = ultimo(w, "curso_escolhido");
    ok(ce && ce.props.curso === "sin" && ce.props.curriculo === "20111" && ce.props.situacao === "ok",
      `curso_escolhido: {curso: sin, curriculo: 20111, situacao: ok} (veio ${ce && JSON.stringify(ce.props)})`);
    ok(w.__super.curso === "sin", "curso_escolhido: os próximos eventos levam curso = sin");
    ok(ultimo(w, "aba_aberta") && ultimo(w, "aba_aberta").props.aba === "historico", "aba_aberta: confirmar o curso abre o Histórico e conta");
    const c = cards(doc);
    for (const card of c.slice(0, 3)) { clique(w, card); await espera(20); }
    ok(eventos(w, "historico_marcado").length === 0, "historico_marcado: não sai a cada clique");
    ok(w.__rastreio.agendados().includes("historico_marcado"), "historico_marcado: agendado para quando parar");
    esconderAba(w);
    const h = ultimo(w, "historico_marcado");
    ok(h && h.props.quantidade === 3 && h.props.creditos > 0, `historico_marcado: sai ao esconder a aba do navegador, {quantidade: 3, creditos: ${h && h.props.creditos}}`);

    // Planejar + sugestão
    clique(w, botao(doc, "2. Planejar"));
    await espera(50);
    ok(ultimo(w, "aba_aberta").props.aba === "planejar", "aba_aberta: nome do site ('planejar'), não o interno");
    clique(w, botao(doc, "Sugerir matérias"));
    await espera(200);
    const s = ultimo(w, "sugestao_usada");
    ok(s && typeof s.props.sugeridas === "number" && "cortadas" in s.props && "sem_turmas" in s.props, "sugestao_usada: sai com o resumo da sugestão");
    const verde = cards(doc).find((d) => /dcfce7|220, 252, 231/.test(d.getAttribute("style") || ""));
    if (verde) { clique(w, verde); await espera(30); }
    ok(w.__rastreio.agendados().includes("plano_confirmado"), "plano_confirmado: agendado depois de confirmar uma matéria");
    w.__rastreio.descarregar();
    const p = ultimo(w, "plano_confirmado");
    ok(p && p.props.quantidade === 1, "plano_confirmado: {quantidade: 1}");

    // Grade: adiciona EPS5222 pela busca
    clique(w, botao(doc, "3. Grade"));
    await espera(150);
    const inp = [...doc.querySelectorAll("input[type=text]")].find((i) => i.placeholder.includes("Buscar matéria"));
    Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set.call(inp, "EPS5222");
    inp.dispatchEvent(new w.Event("input", { bubbles: true }));
    await espera(60);
    const res = [...doc.querySelectorAll("button")].find((b) => b.textContent.includes("EPS5222") && b.textContent.includes("turma"));
    clique(w, res);
    await espera(100);
    w.__rastreio.descarregar();
    const g = ultimo(w, "grade_montada");
    ok(g && g.props.materias === 1 && g.props.com_conflito === false && g.props.combinacoes === 2,
      `grade_montada: {materias: 1, com_conflito: false, combinacoes: 2} (veio ${g && JSON.stringify(g.props)})`);
    ok(g && g.props.semestre === "20262" && g.props.campus === "FLO", "grade_montada: leva semestre e campus");
    ok(eventos(w, "plano_confirmado").length >= 2, "plano_confirmado: adicionar na Grade também mexe no plano");

    // Relatório
    clique(w, botao(doc, "4. Relatório"));
    await espera(80);
    clique(w, botao(doc, "Baixar PDF"));
    await espera(80);
    const pdf = ultimo(w, "pdf_baixado");
    ok(pdf && pdf.props.materias === 2 && pdf.props.com_grade === true, `pdf_baixado: {materias: 2, com_grade: true} (veio ${pdf && JSON.stringify(pdf.props)})`);
    clique(w, botao(doc, "Baixar .txt"));
    await espera(30);
    ok(!!ultimo(w, "txt_baixado"), "txt_baixado: sai no download do .txt");

    // Privacidade
    const tudo = JSON.stringify(w.__eventos.map((e) => e.props));
    ok(!/[A-Z]{3}\d{4}/.test(tudo), "privacidade: nenhum código de matéria nos eventos");
    ok(w.__eventos.every((e) => e.super.ambiente === "producao" && e.super.curso), "todo evento leva ambiente e curso");
  }

  // ===== DADOS JÁ SALVOS NÃO CONTAM COMO AÇÃO =====
  {
    const dom = makeDom({ seed: (w) => {
      w.localStorage.setItem("ufsc_prod_plena_done", JSON.stringify(["EPS5222"]));
      w.localStorage.setItem("ufsc_prod_plena_plan", JSON.stringify(["EPS5222"]));
    } });
    const w = dom.window;
    await espera(80);
    esconderAba(w);
    ok(eventos(w, "historico_marcado").length === 0 && eventos(w, "plano_confirmado").length === 0,
      "volta ao site: histórico e plano salvos no navegador não geram evento");
  }

  // ===== DESMARCAR TUDO CANCELA =====
  {
    const dom = makeDom({ seed: (w) => w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: "prod_plena", situacao: "ok" })) });
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botao(doc, "1. Histórico"));
    await espera(50);
    const card = cards(doc)[0];
    clique(w, card); await espera(20);
    clique(w, card); await espera(20);
    esconderAba(w);
    ok(eventos(w, "historico_marcado").length === 0, "historico_marcado: marcar e desmarcar a mesma matéria não gera evento");
  }

  // ===== MEXER NO HISTÓRICO NÃO É MEXER NO PLANO =====
  {
    const dom = makeDom({ seed: (w) => {
      w.localStorage.setItem("ufsc_prod_plena_plan", JSON.stringify(["EPS5222"]));
    } });
    const w = dom.window, doc = w.document;
    await espera(80);
    clique(w, botao(doc, "1. Histórico"));
    await espera(50);
    const card = cards(doc).find((d) => !d.textContent.includes("EPS5222"));
    clique(w, card); await espera(20); // marca
    clique(w, card); await espera(20); // desmarca (o App recria a lista do plano)
    clique(w, card); await espera(20); // marca de novo
    esconderAba(w);
    ok(eventos(w, "historico_marcado").length === 1, "historico_marcado: um evento depois de mexer no histórico");
    ok(eventos(w, "plano_confirmado").length === 0, "plano_confirmado: desmarcar no Histórico sem mudar o plano não gera evento");
  }

  // ===== PEDIDO DE CURRÍCULO QUE FALTA =====
  {
    const dom = makeDom();
    const w = dom.window, doc = w.document;
    await espera(60);
    const sel = doc.querySelector("#inicio-curso");
    Object.getOwnPropertyDescriptor(w.HTMLSelectElement.prototype, "value").set.call(sel, "arq");
    sel.dispatchEvent(new w.Event("change", { bubbles: true }));
    await espera(30);
    clique(w, botao(doc, "Antes de 2026.1"));
    await espera(30);
    const link = [...doc.querySelectorAll('a[href^="mailto:"]')].find((a) => a.textContent.includes("ogabriel.coimbra@gmail.com"));
    link.addEventListener("click", (e) => e.preventDefault()); // jsdom não navega para mailto
    clique(w, link);
    const p = ultimo(w, "curriculo_pedido");
    ok(p && p.props.curso === "arq" && p.props.faixa === "antes de 2026.1", "curriculo_pedido: {curso: arq, faixa: antes de 2026.1}");
    clique(w, botao(doc, "Usar o 2026.1 mesmo"));
    await espera(60);
    const ce = ultimo(w, "curso_escolhido");
    ok(ce && ce.props.curso === "arq" && ce.props.situacao === "falta", "curso_escolhido: usar mesmo assim registra situacao = falta");
  }

  // ===== TRÁFEGO INTERNO E LINK DE TESTE =====
  {
    const w1 = makeDom({ url: "https://www.plangrad.com.br/?interno=1" }).window;
    await espera(50);
    ok(w1.__super.interno === true, "?interno=1: marca o navegador como interno");
    const w2 = makeDom({ url: "https://plangrad-git-feat-25-gabriel-coimbra.vercel.app/" }).window;
    await espera(50);
    ok(w2.__super.ambiente === "teste", "link de teste da Vercel: ambiente = teste");
  }

  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
  process.exit(falhas === 0 ? 0 : 1);
})();
