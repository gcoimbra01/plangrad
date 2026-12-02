// scripts/teste_relatorio.js — testa a aba 4. Relatório de ponta a ponta:
// Grade salva snapshot -> Relatório mostra turmas/horários/mini-grade ->
// downloads .txt e PDF com conteúdo -> Limpar dados zera tudo.
// Rodar: node scripts/teste_relatorio.js  (requer jsdom e preview/bundle.js)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const bundle = fs.readFileSync(__dirname + "/../preview/bundle.js", "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

function makeDom() {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true,
  });
  const w = dom.window;
  // jsPDF precisa de TextEncoder/TextDecoder (o jsdom não expõe)
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  // A navegação guiada (irParaAba) chama window.scrollTo, ausente no jsdom
  w.scrollTo = () => {};
  w.matchMedia = (q) => ({
    matches: false, media: q,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
  });
  // Captura os downloads (txt e pdf) em vez de navegar
  w.blobs = [];
  w.URL.createObjectURL = (b) => { w.blobs.push(b); return "blob:teste-" + w.blobs.length; };
  w.URL.revokeObjectURL = () => {};
  w.confirm = () => true;
  w.alert = () => {};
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
  // Desde a página inicial nova, o site não abre com curso padrão: estes testes
  // partem de quem já escolheu Produção Plena (o que o site lembra ao voltar).
  if (!w.localStorage.getItem("plangrad_curso"))
    w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: "prod_plena", situacao: "ok", faixa: null }));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
// Blob do jsdom não tem .text(); lê via FileReader
const lerBlob = (w, b) => new Promise((res) => { const r = new w.FileReader(); r.onload = () => res(r.result); r.readAsText(b); });
const botaoPorTexto = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.includes(txt));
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
  const dom = makeDom();
  const w = dom.window, doc = w.document;
  await espera(80);

  // 1) Monta a grade (dispara o snapshot)
  clique(w, botaoPorTexto(doc, "3. Grade"));
  await espera(150);
  await addMateria(w, doc);
  const snap = w.localStorage.getItem("ufsc_prod_plena_grade_snapshot") || "";
  ok(snap.includes("01208A") && snap.includes("Prof A") && snap.includes("SALA1"), "grade: snapshot salvo com turma, professor e sala");

  // 2) Relatório exibe a grade
  clique(w, botaoPorTexto(doc, "4. Relatório"));
  await espera(100);
  const body = doc.body.textContent;
  ok(body.includes("Seu plano, pronto para a matrícula"), "relatorio: texto de introdução (IntroAba) presente");
  ok(body.includes("Boa sorte na matrícula"), "relatorio: mensagem de despedida acima da zona de perigo presente");
  ok(body.includes("Grade de Horários"), "relatorio: seção Grade de Horários presente");
  ok(body.includes("EPS5222") && body.includes("Prof A"), "relatorio: turma e professor na tabela");
  ok(body.includes("Ter 10:10–11:00") || body.includes("Ter 10:10–11:50"), "relatorio: horário formatado (" + (body.match(/Ter [\d:–]+/) || ["não achou"])[0] + ")");
  ok(!!botaoPorTexto(doc, "Baixar PDF") && !!botaoPorTexto(doc, "Baixar .txt") && !!botaoPorTexto(doc, "Limpar dados"), "relatorio: botões PDF/.txt/Limpar presentes");
  ok(!botaoPorTexto(doc, "Baixar e Limpar"), "relatorio: botão antigo 'Baixar e Limpar' removido");

  // 3) Download .txt contém as turmas
  clique(w, botaoPorTexto(doc, "Baixar .txt"));
  await espera(80);
  const txtBlob = w.blobs.find((b) => b.type === "text/plain");
  const txt = txtBlob ? await lerBlob(w, txtBlob) : "";
  ok(txt.includes("GRADE DE HORÁRIOS") && txt.includes("01208A") && txt.includes("Prof A"), "txt: contém grade, turma e professor");

  // 4) Download PDF gera blob de verdade
  clique(w, botaoPorTexto(doc, "Baixar PDF"));
  await espera(300);
  const pdfBlob = w.blobs.find((b) => b.type === "application/pdf");
  ok(!!pdfBlob, "pdf: blob application/pdf gerado");
  if (pdfBlob) ok(pdfBlob.size > 3000, "pdf: tamanho plausível (" + pdfBlob.size + " bytes)");

  // 5) Limpar dados zera snapshot e volta ao estado vazio na hora
  clique(w, botaoPorTexto(doc, "Limpar dados"));
  await espera(80);
  ok(!w.localStorage.getItem("ufsc_prod_plena_grade_snapshot"), "limpar: snapshot removido do localStorage");
  ok(doc.body.textContent.includes("Nenhuma matéria selecionada"), "limpar: página volta ao estado vazio sem recarregar");

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
  process.exit(falhas === 0 ? 0 : 1);
})().catch((e) => { console.error("ERRO:", e); process.exit(2); });
