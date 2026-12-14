// Teste da célula da semana no celular (14/12/2026, regra do Gabriel):
// a lógica de src/celulaCodigo.js e, em jsdom contra preview/bundle.js, a grade
// do celular e do PC com o exemplo dos links de teste (?exemplo=aulas, aluno
// inventado de Mecânica 2025.1, turmas reais de 2027.1/FLO copiadas aqui).
// Uso: node scripts/teste_celula_codigo.js  (requer jsdom no NODE_PATH)
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const fonte = fs.readFileSync(path.join(__dirname, "..", "src", "celulaCodigo.js"), "utf8").replace(/^export /gm, "");
const { rotulosDoBloco, rotulosDaColuna } = new Function(fonte + ";return { rotulosDoBloco, rotulosDaColuna };")();

let falhas = 0;
let total = 0;
const ok = (cond, msg) => { total++; console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---------- Lógica ----------
ok(igual(rotulosDoBloco(1), ["duas"]), "1 aula: letras e número em duas linhas");
ok(igual(rotulosDoBloco(2), ["letras", "numero"]), "2 aulas: letras, número");
ok(igual(rotulosDoBloco(3), ["letras", "vazio", "numero"]), "3 aulas: letras, vazio, número");
ok(igual(rotulosDoBloco(4), ["letras", "numero", "letras", "numero"]), "4 aulas: letras, número, letras, número");
ok(igual(rotulosDoBloco(5), ["letras", "numero", "letras", "vazio", "numero"]), "5 aulas: um par e o fim como o de 3");
ok(igual(rotulosDoBloco(6), ["letras", "numero", "letras", "numero", "letras", "numero"]), "6 aulas: três pares");
ok(igual(rotulosDaColuna([null, "EMC5202", "EMC5202", null, "EEL5113", "EMC5419", "EMC5419", "EMC5419"]),
  [null, "letras", "numero", null, "duas", "letras", "vazio", "numero"]), "coluna: blocos separados por vazio e por outra matéria");
ok(igual(rotulosDaColuna(["EMC5202", "EMC5202", "EMC5202", "EMC5202"]), ["letras", "numero", "letras", "numero"]), "coluna: quatro seguidas");
ok(igual(rotulosDaColuna(["XYZ12", "XYZ12", null]), ["inteiro", "inteiro", null]), "código fora do padrão aparece inteiro");
ok(igual(rotulosDaColuna([]), []), "coluna vazia");

// ---------- Tela ----------
const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const t = (id, h) => [id, 72, 40, 28, 0, 12, 0, h, ["Profa. Inventada"]];
// Turmas reais de 2027.1/FLO (MatrUFSC, 14/12/2026), só as do exemplo
const DISCIPLINAS = [
  ["EMC5000", "Introdução à Engenharia Mecânica", [t("01203", ["5.1100-1 / X"])]],
  ["EMC5202", "Usinagem dos Materiais", [t("05203A", ["4.1330-2 / X", "6.1330-2 / X"])]],
  ["EMC5419", "Máquinas Térmicas", [t("05203A", ["4.0730-3 / X"])]],
  ["EMC5210", "Fabricação", [t("06203", ["3.1420-4 / X"])]],
  ["EMC5110", "Laboratório em Propriedades Mecânicas", [t("05203A", ["2.0820-2 / X", "3.1010-1 / X"])]],
];

function makeDom({ mobile, url }) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url, runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.scrollBy = () => {};
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = (q) => ({ matches: q.includes("max-width") || q.includes("coarse") ? mobile : false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  w.fetch = (u) => Promise.resolve({ ok: true, json: () => Promise.resolve(String(u).includes("index.json") ? { semesters: ["20271"] } : { campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26", disciplinas: DISCIPLINAS }) });
  w.localStorage.setItem("ufsc_mec_novo_plan", JSON.stringify(["EMC5361"]));
  w.localStorage.setItem("ufsc_mec_novo_grade_20271_FLO", "{}");
  w.localStorage.setItem("ufsc_sin_done", JSON.stringify(["INE5401"]));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const aba = (doc, n) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(n));
const celula = (doc, dia, hora) => {
  const linha = [...doc.querySelectorAll("[data-grade-semana] tbody tr")].find((tr) => tr.querySelector("[data-hora]").textContent === hora);
  return linha.children[dia - 1]; // dia 2 = segunda = coluna 1
};

(async () => {
  // Link de teste com o exemplo, no celular
  {
    const w = makeDom({ mobile: true, url: "https://plangrad-git-teste.vercel.app/?exemplo=aulas&interno=1" }).window, doc = w.document;
    await espera(80);
    ok(w.location.search === "?interno=1", `link de teste: o ?exemplo sai do endereço (${w.location.search})`);
    ok(JSON.parse(w.localStorage.getItem("ufsc_mec_novo_plan")).join() === "EMC5000,EMC5202,EMC5419,EMC5210,EMC5110", "link de teste: grava o plano do exemplo no lugar do antigo");
    ok(!w.localStorage.getItem("ufsc_mec_novo_grade_20271_FLO") && w.localStorage.getItem("ufsc_sin_done"), "link de teste: apaga só a Mecânica 2025.1");
    clique(w, aba(doc, "3. Grade"));
    await espera(400);
    const c = (d, h) => celula(doc, d, h);
    ok(c(5, "11:00").getAttribute("data-rotulo") === "duas" && c(5, "11:00").textContent === "EMC5000", "celular: 1 aula (qui 11:00) com EMC e 5000 em duas linhas");
    ok(c(5, "11:00").querySelectorAll("span").length === 2, "celular: as duas linhas são dois pedaços");
    ok(c(4, "13:30").textContent === "EMC" && c(4, "14:20").textContent === "5202", "celular: 2 aulas (qua 13:30) EMC, 5202");
    ok(c(4, "07:30").textContent === "EMC" && c(4, "08:20").textContent === "" && c(4, "09:10").textContent === "5419", "celular: 3 aulas (qua 07:30) EMC, vazio, 5419");
    ok(c(4, "08:20").getAttribute("data-celula") === "EMC5419" && c(4, "08:20").getAttribute("title").startsWith("EMC5419"), "celular: a do meio continua colorida e com o código no title");
    ok(["14:20", "15:10", "16:20", "17:10"].map((h) => c(3, h).textContent).join() === "EMC,5210,EMC,5210", "celular: 4 aulas (ter 14:20) EMC, 5210, EMC, 5210");
    ok(c(2, "08:20").textContent === "EMC" && c(2, "09:10").textContent === "5110" && c(3, "10:10").getAttribute("data-rotulo") === "duas",
      "celular: a mesma matéria com 2 aulas num dia e 1 no outro");
  }
  // PC: código inteiro, como sempre
  {
    const w = makeDom({ mobile: false, url: "https://plangrad-git-teste.vercel.app/?exemplo=aulas" }).window, doc = w.document;
    await espera(80);
    clique(w, aba(doc, "3. Grade"));
    await espera(400);
    ok(celula(doc, 4, "08:20").textContent === "EMC5419" && celula(doc, 5, "11:00").textContent === "EMC5000" && !doc.querySelector("[data-rotulo]"),
      "PC: código inteiro em toda célula");
  }
  // Site oficial: o atalho não faz nada
  {
    const w = makeDom({ mobile: true, url: "https://www.plangrad.com.br/?exemplo=aulas" }).window;
    await espera(80);
    ok(w.localStorage.getItem("ufsc_mec_novo_plan") === '["EMC5361"]' && w.location.search === "?exemplo=aulas" && !w.localStorage.getItem("plangrad_curso"),
      "site oficial: ?exemplo não mexe em nada");
  }

  console.log(falhas === 0 ? `\nTODOS OS TESTES PASSARAM (${total})` : `\n${falhas} FALHAS de ${total}`);
  process.exit(falhas === 0 ? 0 : 1);
})();
