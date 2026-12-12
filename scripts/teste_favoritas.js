// Teste das combinações favoritas da Grade e da combinação lembrada (12/12/2026,
// ideia do Gabriel no lugar de "salvar versões"):
// - a lógica de src/favoritas.js (assinatura, marcar, filtrar, posição);
// - a tela, em jsdom contra preview/bundle.js, no celular e no PC, com um aluno
//   e turmas INVENTADOS de Engenharia Mecânica 2025.1 (4 combinações).
// Uso: node scripts/teste_favoritas.js (jsdom no NODE_PATH)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { JSDOM } = require("jsdom");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "fav-"));
const saida = path.join(tmp, "f.cjs");
execFileSync("npx", ["esbuild", path.join(raiz, "src", "favoritas.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const F = require(saida);

let falhas = 0;
let total = 0;
const ok = (cond, msg) => {
  total++;
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Lógica -----------------------------------------------------------------------
console.log("\n# Lógica");
const g = (...hs) => ({ horarios: hs.map(([dia, slots]) => ({ dia, slots })) });
const A1 = { codigo: "AAA0001", grupo: g([2, ["0820", "0910"]], [4, ["0820", "0910"]]) };
const A2 = { codigo: "AAA0001", grupo: g([3, ["1330", "1420"]]) };
const B1 = { codigo: "BBB0001", grupo: g([6, ["1010", "1100"]]) };
const COMP = { codigo: "Estágio", grupo: g([5, ["1330"]]) };
const SUG = { codigo: "SUG0001", grupo: g([5, ["0730"]]) };
{
  const c1 = [A1, B1];
  const c2 = [A2, B1];
  ok(F.assinatura(c1) === F.assinatura([B1, A1]), "a ordem das matérias não muda a assinatura");
  ok(F.assinatura(c1) !== F.assinatura(c2), "outro horário, outra assinatura");
  ok(F.assinatura([{ codigo: "AAA0001", grupo: g([4, ["0820", "0910"]], [2, ["0820", "0910"]]) }, B1]) === F.assinatura(c1), "a ordem dos dias não importa");
  const ign = (c) => c === "Estágio" || c === "SUG0001";
  ok(F.assinatura([A1, B1, COMP, SUG], ign) === F.assinatura(c1), "compromisso e sugerida ficam fora");
  ok(F.assinatura(null) === "" && F.assinatura([]) === "", "vazia: assinatura vazia");
  let favs = F.alternarFavorita([], F.assinatura(c2));
  ok(F.ehFavorita(favs, F.assinatura(c2)) && !F.ehFavorita(favs, F.assinatura(c1)), "marca uma");
  favs = F.alternarFavorita(favs, F.assinatura(c1));
  const lista = [c1, c2, [A1]];
  ok(F.soAsFavoritas(lista, favs, (c) => F.assinatura(c)).length === 2 && F.soAsFavoritas(lista, favs, (c) => F.assinatura(c))[0] === c1, "filtra mantendo a ordem da lista");
  ok(F.posicaoDe(lista, F.assinatura(c2), (c) => F.assinatura(c)) === 1 && F.posicaoDe(lista, "x", (c) => F.assinatura(c)) === -1, "posição pela assinatura");
  favs = F.alternarFavorita(favs, F.assinatura(c2));
  ok(favs.length === 1 && !F.ehFavorita(favs, F.assinatura(c2)), "tocar de novo desmarca");
  let muitas = [];
  for (let i = 0; i < F.MAX_FAVORITAS + 5; i++) muitas = F.alternarFavorita(muitas, `x${i}`);
  ok(muitas.length === F.MAX_FAVORITAS && muitas[0] === "x5", `no máximo ${F.MAX_FAVORITAS}; as mais antigas saem`);
  ok(F.lerFavoritas("quebrado").length === 0 && F.lerFavoritas([1, "a", ""]).length === 1, "dados salvos estranhos não derrubam");
  ok(F.soAsFavoritas(lista, [], (c) => F.assinatura(c)).length === 0, "sem favoritas, lista vazia");
}

// --- Tela (jsdom) --------------------------------------------------------------------
const bundle = fs.readFileSync(path.join(raiz, "preview", "bundle.js"), "utf8");
const CURSO = "mec_novo";
const turma = (id, horarios) => [id, 72, 40, 0, 0, 40, 0, horarios, ["Profa. Inventada"]];
// EMC5361: A cedo (ter e qui 07:30) ou B (seg e qua 13:30); EMC5202: de manhã
// (seg e qua 08:20) ou à noite (ter e qui 18:30); EEL5113: sex 10:10 (sempre)
const MATRUFSC = {
  campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26",
  disciplinas: [
    ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("A", ["3.0730-2 / S1", "5.0730-2 / S1"]), turma("B", ["2.1330-2 / S1", "4.1330-2 / S1"])]],
    ["EMC5202", "Usinagem dos Materiais", [turma("05215", ["2.0820-2 / S2", "4.0820-2 / S2"]), turma("05216", ["3.1830-2 / S2", "5.1830-2 / S2"])]],
    ["EEL5113", "Eletrotécnica Geral", [turma("05215", ["6.1010-2 / S3"])]],
  ],
};
function makeDom(mobile, extra = {}) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = (q) => ({ matches: q.includes("max-width") ? mobile : q.includes("coarse") ? mobile : false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  w.fetch = (url) => Promise.resolve({ ok: true, json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271"] } : MATRUFSC) });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(["EMC5807"]));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(["EMC5361", "EMC5202", "EEL5113"]));
  Object.entries(extra).forEach(([k, v]) => w.localStorage.setItem(k, v));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (r, txt) => r && [...r.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const digitar = (w, el, v) => {
  Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set.call(el, v);
  el.dispatchEvent(new w.Event("input", { bubbles: true }));
};
const escolher = (w, sel, v) => {
  Object.getOwnPropertyDescriptor(w.HTMLSelectElement.prototype, "value").set.call(sel, v);
  sel.dispatchEvent(new w.Event("change", { bubbles: true }));
};
const nav = (doc) => doc.querySelector("[data-navegador]");
const posicao = (doc) => nav(doc).querySelector("input").value;
const estrela = (doc) => doc.querySelector("[data-favoritar]");
const soFav = (doc) => doc.querySelector("[data-so-favoritas]");
const prefsGrade = (w) => JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_grade_20271_FLO`) || "{}");
const snap = (w) => JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_grade_snapshot`) || "{}");
const proxima = (w, doc) => clique(w, [...nav(doc).querySelectorAll("button")].pop());
const anterior = (w, doc) => clique(w, nav(doc).querySelector("button"));

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    console.log(`\n# Tela (${lado})`);
    const dom = makeDom(mobile);
    const w = dom.window;
    const doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);

    ok(nav(doc).textContent.includes("/ 4 combinações") && posicao(doc) === "1", `${lado}: 4 combinações, na 1`);
    ok(estrela(doc) && estrela(doc).textContent.includes("Favoritar combinação") && estrela(doc).getAttribute("aria-pressed") === "false", `${lado}: "☆ Favoritar combinação" embaixo das combinações`);
    ok(!soFav(doc), `${lado}: sem favoritas, sem "Ver só as favoritas"`);
    ok(!doc.body.textContent.includes("Em breve: salvar"), `${lado}: o aviso "Em breve: salvar versões" saiu`);

    proxima(w, doc); await espera(30);
    proxima(w, doc); await espera(30);
    ok(posicao(doc) === "3", `${lado}: foi para a 3`);
    clique(w, estrela(doc)); await espera(40);
    ok(estrela(doc).getAttribute("aria-pressed") === "true" && estrela(doc).textContent.includes("Combinação favorita"), `${lado}: a 3 virou favorita (★)`);
    ok(soFav(doc) && soFav(doc).textContent === "Ver só as favoritas (1)", `${lado}: aparece "Ver só as favoritas (1)"`);
    ok(prefsGrade(w).favoritas && prefsGrade(w).favoritas.length === 1, `${lado}: guardada nas preferências da Grade do semestre`);

    anterior(w, doc); await espera(30);
    ok(estrela(doc).getAttribute("aria-pressed") === "false", `${lado}: a 2 não é favorita`);
    anterior(w, doc); await espera(30);
    clique(w, estrela(doc)); await espera(40);
    ok(soFav(doc).textContent === "Ver só as favoritas (2)", `${lado}: a 1 também (2 favoritas)`);

    clique(w, soFav(doc)); await espera(40);
    ok(nav(doc).textContent.includes("/ 2 favoritas") && posicao(doc) === "1", `${lado}: "Ver só as favoritas": "1 / 2 favoritas", continua na mesma grade`);
    ok(soFav(doc).textContent === "Ver todas as combinações" && soFav(doc).getAttribute("aria-pressed") === "true", `${lado}: o botão vira "Ver todas as combinações"`);
    ok(snap(w).combinacao === 1, `${lado}: o Relatório recebe a combinação 1`);
    proxima(w, doc); await espera(40);
    ok(posicao(doc) === "2" && estrela(doc).getAttribute("aria-pressed") === "true", `${lado}: a segunda favorita`);
    ok(snap(w).combinacao === 3 && snap(w).totalCombinacoes === 4, `${lado}: o Relatório conta pela lista toda (combinação 3 de 4)`);

    clique(w, soFav(doc)); await espera(40);
    ok(nav(doc).textContent.includes("/ 4 combinações") && posicao(doc) === "3", `${lado}: "Ver todas" volta para a lista toda, na mesma grade (3)`);
    clique(w, soFav(doc)); await espera(40);
    ok(posicao(doc) === "2", `${lado}: e de volta às favoritas, na mesma (2 de 2)`);
    clique(w, estrela(doc)); await espera(40);
    ok(nav(doc).textContent.includes("/ 1 favorita") && posicao(doc) === "1", `${lado}: tirar a estrela tira da lista ("1 / 1 favorita")`);
    clique(w, estrela(doc)); await espera(60);
    ok(nav(doc).textContent.includes("/ 4 combinações") && !soFav(doc), `${lado}: sem nenhuma favorita, volta a ver todas sozinho`);
    ok((prefsGrade(w).favoritas || []).length === 0, `${lado}: e nada fica guardado`);

    // Lembrar a combinação: sair da aba e voltar
    proxima(w, doc); await espera(30);
    proxima(w, doc); await espera(30);
    proxima(w, doc); await espera(30);
    clique(w, estrela(doc)); await espera(40);
    ok(posicao(doc) === "4", `${lado}: na 4, favorita`);
    clique(w, botao(doc, "2. Planejar")); await espera(80);
    clique(w, botao(doc, "3. Grade")); await espera(200);
    ok(posicao(doc) === "4" && estrela(doc).getAttribute("aria-pressed") === "true", `${lado}: saiu e voltou à Grade: continua na 4 (antes voltava para a 1)`);

    // Recarregar o site, com preferência de horário que muda a ordem
    const guardado = w.localStorage.getItem(`ufsc_${CURSO}_grade_20271_FLO`);
    const pref = JSON.stringify({ cedo: false, noite: true, diaLivre: false, juntas: false, evitar: [] });
    const w2 = makeDom(mobile, { [`ufsc_${CURSO}_grade_20271_FLO`]: guardado, plangrad_pref_horario: pref }).window;
    await espera(60);
    clique(w2, botao(w2.document, "3. Grade")); await espera(200);
    const d2 = w2.document;
    ok(estrela(d2).getAttribute("aria-pressed") === "true", `${lado}: ao abrir o site de novo, volta para a combinação favorita que estava na tela`);
    ok(soFav(d2) && soFav(d2).textContent === "Ver só as favoritas (1)", `${lado}: a favorita é achada mesmo com a ordem mudada pelas preferências`);
  }

  console.log(`\n${total - falhas}/${total} asserções ok`);
  if (falhas > 0) process.exit(1);
})();
