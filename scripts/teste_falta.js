// Teste do "o que falta para se formar": a conta (src/falta.js) e a tela
// (faixa em todas as abas, painel e seção do Relatório) contra
// preview/bundle.js, no celular e no PC. Aluno INVENTADO de Produção 2023.1:
// fases 1 a 4 completas, 3 matérias da 5ª e uma optativa geral.
// Uso: node scripts/teste_falta.js  (requer jsdom no NODE_PATH)
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const { JSDOM } = require("jsdom");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "plangrad-falta-"));
const saida = path.join(tmp, "falta.cjs");
fs.writeFileSync(path.join(tmp, "entrada.js"), `export * from ${JSON.stringify(path.join(raiz, "src", "falta.js"))};\nexport * from ${JSON.stringify(path.join(raiz, "src", "optativas.js"))};\n`);
execFileSync("npx", ["esbuild", path.join(tmp, "entrada.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const F = require(saida);
const CURSOS = (() => {
  const c = fs.readFileSync(path.join(raiz, "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();
const bundle = fs.readFileSync(path.join(raiz, "preview", "bundle.js"), "utf8");

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const curso = CURSOS.prod_plena;
const db = curso.disciplinas;
const obrig = db.filter((m) => m.tipo === "obrigatoria" && m.fase > 0);
const FEITAS = [...obrig.filter((m) => m.fase <= 4).map((m) => m.id), ...obrig.filter((m) => m.fase === 5).slice(0, 3).map((m) => m.id), "ANT7001"];
const conta = (feitas, livres = []) => {
  const classif = F.classificarOptativas(db);
  const contagemOpt = F.contarOptativas({ classif, feitas, livres, carga: curso.limites.cargaOptativas, regra: F.regraOptativas(curso) });
  return F.oQueFalta({ db, feitas, classif, contagemOpt });
};

// 1. A conta
{
  const f = conta(FEITAS);
  ok(f.obrigatorias.faltam === 28 && f.obrigatorias.creditos === 102, "faltam 28 obrigatórias (102 créditos)");
  ok(f.obrigatorias.porFase.map((g) => g.fase).join(",") === "5,6,7,8,9,10" && f.obrigatorias.porFase[0].materias.length === 4, "por fase: da 5ª à 10ª, 4 na 5ª");
  ok(f.optativas.falta === 306 && f.optativas.alvo === 378, "optativas: faltam 306h de 378h (72h feitas)");
  ok(f.pct === 49, `49% do curso feito (achei ${f.pct})`);
  ok(f.estagio.pendentes === 1 && f.tcc.pendentes === 2 && f.fasesEstagioTcc.join(",") === "8,9,10", "estágio e TCC pendentes, na 8ª a 10ª fase");
  ok(f.atividades.map((g) => g.nome).join("|") === "Atividades complementares|Extensão" && f.atividades[0].marcadas === 0, "atividades complementares e extensão, nenhuma marcada");
  ok(F.textoFaixa(f) === "28 obrigatórias · 306h de optativas · estágio e TCC", `faixa: "${F.textoFaixa(f)}"`);
  const linhas = F.linhasResumo(f, 54);
  ok(linhas.map((l) => l.chave).join(",") === "obrigatorias,optativas,estagio_tcc,atividades", "resumo: 4 linhas na ordem");
  ok(linhas[1].detalhe === "umas 6 matérias" && linhas[2].detalhe === "8ª a 10ª fase" && linhas[3].detalhe === "você marca", "resumo: detalhes de optativas, estágio/TCC e atividades");
  ok(linhas[1].destino === "optativas" && linhas[2].destino === "requisitos" && linhas[0].destino === "historico", "resumo: cada linha leva ao lugar certo do Histórico");

  const calouro = conta([]);
  ok(calouro.pct === 0 && calouro.obrigatorias.faltam === obrig.length, "calouro: 0% e todas as obrigatórias faltando");

  // 378h de optativas: 6 da lista com 3 créditos (324h) + 54h de outro curso (cabe nas 108h)
  const seis = F.classificarOptativas(db).escolhas.filter((m) => m.cred === 3).slice(0, 6).map((m) => m.id);
  const tudo = conta([...obrig.map((m) => m.id), ...seis], [{ id: "X", nome: "x", cred: 3 }]);
  ok(tudo.tudoCalculadoFeito && tudo.pct === 100 && F.textoFaixa(tudo) === "Obrigatórias e optativas completas ✓", "tudo feito: 100% e faixa \"completas ✓\"");
  const comAacc = conta([...FEITAS, "EPS2300"]);
  ok(F.linhasResumo(comAacc).find((l) => l.chave === "atividades").detalhe.startsWith("1 marcada"), "atividade marcada aparece no resumo");
  const soTcc = conta(obrig.filter((m) => m.id !== "EPS2391").map((m) => m.id));
  ok(F.textoFaixa(soTcc) === "306h de optativas · TCC" || F.textoFaixa(soTcc) === "1 obrigatória · 378h de optativas · TCC",
    `só o TCC II pendente: "${F.textoFaixa(soTcc)}"`);
}

// 2. Fases por extenso
ok(F.textoFases([9]) === "9ª fase" && F.textoFases([8, 9, 10]) === "8ª a 10ª fase" && F.textoFases([6, 8]) === "6ª e 8ª fases" && F.textoFases([]) === "",
  "fases: \"9ª fase\", \"8ª a 10ª fase\", \"6ª e 8ª fases\"");

// 3. A tela
function makeDom({ mobile, plano = [] }) {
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
  w.__plangradMatrufscTeste = [];
  w.__eventos = [];
  w.console.info = (rotulo, evento, props) => { if (rotulo === "[PlanGrad evento]") w.__eventos.push({ evento, props }); };
  w.localStorage.setItem("plangrad_debug_eventos", "1");
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: "prod_plena", situacao: "ok", faixa: null }));
  w.localStorage.setItem("ufsc_prod_plena_done", JSON.stringify(FEITAS));
  w.localStorage.setItem("ufsc_prod_plena_plan", JSON.stringify(plano));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botoes = (raizEl, txt) => [...raizEl.querySelectorAll("button")].filter((b) => b.textContent.trim().startsWith(txt));

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const w = makeDom({ mobile }).window, doc = w.document;
    await espera(60);
    ok(!doc.querySelector("[data-faixa-falta]"), `${lado}: sem faixa na página inicial`);
    for (const aba of ["1. Histórico", "2. Planejar", "3. Grade", "4. Relatório"]) {
      clique(w, botoes(doc, aba)[0]);
      await espera(40);
      const faixa = doc.querySelector("[data-faixa-falta] > button");
      ok(!!faixa && faixa.textContent.includes("28 obrigatórias · 306h de optativas · estágio e TCC"), `${lado}: faixa na aba ${aba}`);
    }

    // Relatório sem plano: a seção aparece mesmo assim
    let secao = doc.querySelector("[data-secao-falta]");
    ok(!!secao && secao.textContent.includes("49% do curso feito") && secao.textContent.includes("102 créditos"), `${lado}: Relatório sem plano mostra "O que falta"`);
    ok(secao.querySelector("details[data-falta-por-fase]") && secao.textContent.includes("Ver as 28 obrigatórias que faltam"), `${lado}: lista por fase recolhida, com o total`);
    ok(secao.textContent.includes("EPS2310") && secao.textContent.includes("10ª fase"), `${lado}: a lista tem o estágio (10ª fase)`);

    // Abrir o painel e ir às optativas
    clique(w, doc.querySelector("[data-faixa-falta] > button"));
    await espera(30);
    const painel = doc.querySelector("[data-painel-falta]");
    ok(!!painel && painel.getAttribute("role") === "dialog", `${lado}: o painel abre`);
    const ev = w.__eventos.filter((e) => e.evento === "falta_aberta");
    ok(ev.length === 1 && ev[0].props.aba === "relatorio", `${lado}: abrir o painel registra "falta_aberta" com a aba`);
    ok(mobile ? painel.parentElement === doc.body : !!doc.querySelector("[data-faixa-falta] [data-painel-falta]"),
      `${lado}: ${mobile ? "no celular a folha vai para o <body> (fica acima da legenda do rodapé)" : "no PC o painel abre embaixo da faixa"}`);
    ok(painel.textContent.includes("uns 5 semestres"), `${lado}: previsão de uns 5 semestres no ritmo de 24`);
    clique(w, painel.querySelector('[data-linha-falta="optativas"]'));
    await espera(60);
    ok(!doc.querySelector("[data-painel-falta]") && !!doc.querySelector("[data-gaveta-optativas] [data-cartao-optativas]")
      && botoes(doc, "1. Histórico")[0].getAttribute("aria-current") === "page",
      `${lado}: tocar em optativas fecha o painel, vai ao Histórico e abre a gaveta das optativas`);
    let abertas = w.__eventos.filter((e) => e.evento === "optativas_abertas");
    ok(abertas.length === 1 && abertas[0].props.origem === "faixa", `${lado}: evento "optativas_abertas" com origem "faixa"`);
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(30);
    clique(w, doc.querySelector("[data-faixa-falta] > button"));
    await espera(30);
    clique(w, doc.querySelector('[data-painel-falta] [data-linha-falta="estagio_tcc"]'));
    await espera(60);
    ok(!!doc.querySelector('[data-gaveta-optativas] [data-cartao-requisitos] button[aria-expanded="true"]'),
      `${lado}: tocar em estágio e TCC abre a gaveta com "Outros requisitos" já aberto`);
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(30);
    clique(w, doc.querySelector("[data-abrir-optativas]"));
    await espera(30);
    abertas = w.__eventos.filter((e) => e.evento === "optativas_abertas");
    ok(abertas.length === 3 && abertas[2].props.origem === "cartao", `${lado}: abrir pelo quadro do topo registra origem "cartao"`);
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(30);

    // Fechar pelo ×
    clique(w, doc.querySelector("[data-faixa-falta] > button"));
    await espera(30);
    clique(w, doc.querySelector('[data-painel-falta] button[aria-label="Fechar"]'));
    await espera(30);
    ok(!doc.querySelector("[data-painel-falta]"), `${lado}: o × fecha o painel`);

    // Com plano: a seção vem depois da análise (número 4)
    const w2 = makeDom({ mobile, plano: ["EPS2350"] }).window, doc2 = w2.document;
    await espera(60);
    clique(w2, botoes(doc2, "4. Relatório")[0]);
    await espera(40);
    secao = doc2.querySelector("[data-secao-falta]");
    ok(!!secao && secao.textContent.includes("4") && secao.textContent.includes("O que falta para se formar"), `${lado}: Relatório com plano tem a seção 4 "O que falta"`);
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
  process.exit(falhas === 0 ? 0 : 1);
})();
