// Atividades complementares que contam como optativa (06/12): regra lida do
// PDF (scripts/regras_curriculos.js → curso.regras.optativas.atividades), a
// conta de src/optativas.js com o database real e, em jsdom no celular e no PC,
// a dica no cartão de optativas, a etiqueta em "Outros requisitos" e as horas
// mudando ao marcar. Civil 2020.1, Mecânica 2025.1, Elétrica 2005.1 e Automação
// 2024.1; alunos INVENTADOS.
// Uso: NODE_PATH=<jsdom> node scripts/teste_atividades.js
const { JSDOM } = require("jsdom");
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "plangrad-atividades-"));
const saida = path.join(tmp, "optativas.cjs");
execFileSync("npx", ["esbuild", path.join(raiz, "src", "optativas.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const O = require(saida);
const CURSOS = (() => {
  const c = fs.readFileSync(path.join(raiz, "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();
const conta = (k, feitas, livres = []) => {
  const curso = CURSOS[k];
  return O.contarOptativas({
    classif: O.classificarOptativas(curso.disciplinas),
    feitas,
    livres,
    carga: curso.limites.cargaOptativas,
    regra: O.regraOptativas(curso),
  });
};

// ===== Regras no database =====
const at = (k) => O.regraOptativas(CURSOS[k]).atividades;
ok(at("civil") && at("civil").ids.join() === "ECV2905" && at("civil").max === 54 && !at("civil").comoLivre, "Civil 2020.1: ECV2905 conta, até 54h, dentro da lista");
ok(at("mec_novo") && at("mec_novo").ids.join() === "EMC5031,EMC5032,EMC5033" && at("mec_novo").max === 54 && !at("mec_novo").comoLivre, "Mecânica 2025.1: monitoria (EMC5031 a 5033), até 54h");
ok(at("eletrica") && at("eletrica").ids.length === 15 && at("eletrica").max === 144 && at("eletrica").comoLivre && !at("eletrica").ids.some((id) => ["EEL7700", "EEL7800", "EEL7900", "EEL8000"].includes(id)),
  "Elétrica 2005.1: as 15 atividades (sem o intercâmbio de 0 créditos), até 144h, junto com as livres");
ok(at("automacao") && at("automacao").ids.join() === "DAS5200" && at("automacao").max === 36 && at("automacao").comoLivre, "Automação 2024.1: DAS5200, até 36h, junto com as livres");
ok(["prod_plena", "sin", "alimentos", "mec_antigo", "civil_2027"].every((k) => at(k) === null), "nos outros currículos, nenhuma atividade conta como optativa");
const todasExistem = ["civil", "mec_novo", "eletrica", "automacao"].every((k) => at(k).ids.every((id) => CURSOS[k].disciplinas.some((d) => d.id === id && d.fase === 0)));
ok(todasExistem, "as atividades estão todas na seção de optativas do currículo");

// ===== Conta =====
let c = conta("civil", ["ECV2905"]);
ok(c.atividades === 54 && c.total === 54 && c.falta === 432 - 54 && c.livreConta === 0, "Civil: ECV2905 feita soma 54h às optativas");
c = conta("civil", []);
ok(c.atividades === 0 && c.total === 0, "Civil: sem a atividade, nada muda");
c = conta("mec_novo", ["EMC5031", "EMC5032"]);
ok(c.atividades === 36 && c.total === 36, "Mecânica 2025.1: duas monitorias = 36h");
c = conta("eletrica", ["EEL7855"], [{ id: "XYZ1", nome: "x", cred: 6 }]);
ok(c.atividades === 54 && c.livre === 162 && c.livreConta === 144 && c.passouLivre && c.total === 144, "Elétrica: 108h de outros cursos + 54h de atividade = 162h, contam 144h");
c = conta("eletrica", ["EEL7857", "EEL7882"]);
ok(c.atividades === 144 && c.livreConta === 144, "Elétrica: atividades acima de 144h param no limite");
c = conta("automacao", ["DAS5200"]);
ok(c.atividades === 36 && c.livreConta === 36 && c.total === 36, "Automação: DAS5200 preenche as 36h livres");
c = conta("automacao", ["DAS5200"], [{ id: "XYZ1", nome: "x", cred: 2 }]);
ok(c.livreConta === 36 && c.passouLivre, "Automação: atividade + matéria de outro curso dividem as 36h");
c = conta("prod_plena", ["EPS2300"]);
ok(c.total === 0, "Produção: atividade complementar continua sem contar como optativa");

// ===== Tela =====
const bundle = fs.readFileSync(path.join(raiz, "preview", "bundle.js"), "utf8");
function makeDom({ mobile, curso, feitas = [], livres = null }) {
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
  w.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({ semesters: ["20271"], disciplinas: [] }) });
  w.__plangradMatrufscTeste = [];
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: curso, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${curso}_done`, JSON.stringify(feitas));
  if (livres) w.localStorage.setItem(`ufsc_${curso}_livres`, JSON.stringify(livres));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (raiz, txt) => [...raiz.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const abrirRequisitos = async (w, gav) => {
  const b = gav.querySelector("[data-cartao-requisitos] button[aria-expanded]");
  if (b && b.getAttribute("aria-expanded") !== "true") clique(w, b);
  await espera(30);
};

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";

    // Civil: marcar a ECV2905 em "Outros requisitos" soma 54h às optativas
    let w = makeDom({ mobile, curso: "civil" }).window, doc = w.document;
    await espera(60);
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);
    clique(w, doc.querySelector("[data-abrir-optativas]"));
    await espera(40);
    let gav = doc.querySelector("[data-gaveta-optativas]");
    const dica = gav.querySelector("[data-dica-atividades]");
    ok(dica && dica.textContent.includes("Até 54h de atividades complementares contam aqui") && dica.textContent.includes("Outros requisitos"), `${lado}, Civil: a dica no cartão de optativas`);
    await abrirRequisitos(w, gav);
    const ecv = [...gav.querySelectorAll("[data-atividade]")].find((b) => b.textContent.includes("ECV2905"));
    ok(ecv && ecv.querySelector("[data-conta-optativa]") && ecv.textContent.includes("Conta como optativa, até 54h"), `${lado}, Civil: a ECV2905 diz "Conta como optativa, até 54h"`);
    const outras = [...gav.querySelectorAll("[data-atividade]")].filter((b) => !b.textContent.includes("ECV2905"));
    ok(outras.every((b) => !b.querySelector("[data-conta-optativa]")), `${lado}, Civil: as outras atividades não ganham a etiqueta`);
    if (ecv) clique(w, ecv);
    await espera(40);
    ok(doc.querySelector("[data-abrir-optativas]").textContent.includes("54h de 432h"), `${lado}, Civil: marcar a ECV2905 leva o quadro a 54h de 432h`);
    ok(gav.querySelector("[data-dica-atividades]").textContent.includes("Você já tem 54h"), `${lado}, Civil: a dica diz quanto já tem`);

    // Elétrica: atividade de 144h + matéria de outro curso: o aviso fala das duas
    w = makeDom({ mobile, curso: "eletrica", feitas: ["EEL7857"], livres: [{ id: "XYZ1", nome: "Matéria inventada", cred: 4 }] }).window;
    doc = w.document;
    await espera(60);
    clique(w, botao(doc, "1. Histórico"));
    await espera(40);
    ok(doc.querySelector("[data-abrir-optativas]").textContent.includes("144h de 432h"), `${lado}, Elétrica: 144h de atividade contam (o limite das livres)`);
    clique(w, doc.querySelector("[data-abrir-optativas]"));
    await espera(40);
    gav = doc.querySelector("[data-gaveta-optativas]");
    ok(gav.textContent.includes("junto com as de outros cursos (até 144h)"), `${lado}, Elétrica: a dica diz que contam junto com as de outros cursos`);
    ok(gav.textContent.includes("Só 144h de outros cursos e atividades complementares contam. As 72h a mais não entram na conta."),
      `${lado}, Elétrica: 144h de atividade + 72h de outro curso: o aviso fala das duas`);
    ok(gav.textContent.includes("De outros cursos e atividades: 144h"), `${lado}, Elétrica: a legenda junta outros cursos e atividades`);
  }

  console.log(falhas ? `\n${falhas} FALHA(S)` : "\nTODOS OS TESTES PASSARAM");
  process.exit(falhas ? 1 : 0);
})();
