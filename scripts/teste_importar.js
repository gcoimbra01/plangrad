// Teste jsdom da importação do histórico pelo PDF, contra preview/bundle.js,
// no celular e no PC. O jsdom não roda o pdf.js: o gancho
// window.__plangradLerPdfTeste (src/lerPdf.js) devolve o que o pdf.js leria de
// um histórico INVENTADO (scripts/historico_falso.js). O pdf.js de verdade é
// testado em teste_historico.js, com um PDF falso gerado pelo jsPDF.
// Uso: node scripts/teste_importar.js  (requer jsdom no NODE_PATH)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");
const { historicoFalso } = require("./historico_falso");

const bundle = fs.readFileSync(path.join(__dirname, "..", "preview", "bundle.js"), "utf8");
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// Histórico inventado de Produção 2023.1: 5 matérias a marcar (3 direto, 2 por
// equivalência), 1 "Confira" (V), 1 fora do currículo, 1 reprovada.
const PROD = historicoFalso({ semestres: [
  { titulo: "2030/1", aprov: 270, linhas: [
    ["MTM3110", "Cálculo 1", "7.0", 72, "FS", "Ob"],
    ["EGR5213", "Representação Gráfica Espacial", "8.0", 54, "FS", "Ob"],
    ["FSC5101", "Física I", "6.0", 72, "FS", "Ob"],
    ["CAD8008", "Gestão Ambiental", "9.0", 72, "FS", "Op"],
  ] },
  { titulo: "2030/2", aprov: 396, linhas: [
    ["EPS5222", "Matéria Antiga Equivalente", "7.0", 54, "FS", "Ob"],
    ["EPS5120", "Metade De Uma Equivalência", "7.0", 36, "FS", "Ob"],
    ["EPS7029", "Outra Metade", "6.0", 36, "FS", "Ob"],
    ["MTM3121", "Álgebra Linear", null, 72, "FS", "Ob", "(V)"],
    ["FSC5002", "Física II", "3.0", 72, "FI", "Ob"],
  ] },
] });

function makeDom({ mobile, seed, lerPdf }) {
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
  w.__plangradLerPdfTeste = (arquivo) => lerPdf.atual(arquivo);
  if (seed) seed(w.localStorage);
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (doc, txt) => [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const texto = (doc) => doc.body.textContent;
const titulo = (doc) => (doc.querySelector("h1") || {}).textContent || "";
const feitas = (w, k) => JSON.parse(w.localStorage.getItem(`ufsc_${k}_done`) || "[]");
// Escolhe um arquivo no seletor escondido (o último que aparece na tela)
async function escolherArquivo(w, arquivo, ms = 40) {
  const entradas = [...w.document.querySelectorAll("input[data-importar-historico]")];
  const entrada = entradas[entradas.length - 1];
  Object.defineProperty(entrada, "files", { value: [arquivo], configurable: true });
  entrada.dispatchEvent(new w.Event("change", { bubbles: true }));
  await espera(ms);
}
const pdf = (w, nome = "historico.pdf") => new w.File(["%PDF-1.4 falso"], nome, { type: "application/pdf" });

let falhas = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " - " + msg); if (!cond) falhas++; };

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    const lerPdf = { atual: async () => PROD };

    // ===== 1ª visita: importar pela página inicial escolhe o curso =====
    {
      const w = makeDom({ mobile, lerPdf }).window, doc = w.document;
      await espera(60);
      const zona = doc.querySelector('section[aria-label="Importar o histórico do CAGR (opcional)"]');
      ok(zona && zona.textContent.includes("Opcional") && zona.textContent.includes("Já fez algum semestre?") && botao(doc, "Escolher o PDF"),
        `1ª visita (${lado}): área pontilhada marcada "Opcional" na página inicial`);
      {
        const lk = zona && zona.querySelector("a[data-link-historico]");
        ok(lk && lk.textContent.trim() === "Histórico Síntese" && lk.getAttribute("href") === "https://cagr.sistemas.ufsc.br/modules/aluno/historicoEscolar/" && lk.getAttribute("target") === "_blank",
          `1ª visita (${lado}): "Histórico Síntese" leva à página do histórico no CAGR (nova aba)`);
      }
      ok(zona && zona.textContent.includes("o site descobre o seu curso"), `1ª visita (${lado}): na página inicial, diz que descobre o curso`);
      ok(!doc.querySelector("[aria-labelledby=importar-titulo]"), `1ª visita (${lado}): nenhum painel antes de escolher o PDF`);
      // "Lendo…" enquanto o PDF não terminou
      let soltar;
      lerPdf.atual = () => new Promise((r) => { soltar = () => r(PROD); });
      await escolherArquivo(w, pdf(w), 20);
      ok(texto(doc).includes("Lendo o seu histórico…"), `1ª visita (${lado}): mostra que está lendo`);
      soltar();
      await espera(40);
      ok(texto(doc).includes("Confira antes de marcar") && texto(doc).includes("Engenharia de Produção · currículo 2023.1"),
        `1ª visita (${lado}): conferência com o curso e o currículo do PDF`);
      ok(texto(doc).includes("5 matérias") && texto(doc).includes("3 aprovadas, com o mesmo código") && texto(doc).includes("2 por equivalência"),
        `1ª visita (${lado}): 5 a marcar (3 direto, 2 por equivalência)`);
      // 15/12/2026: o que não pede ação fica recolhido em "Detalhes da leitura"
      ok(texto(doc).includes("+ 1 de outros cursos, que entra como optativa"), `1ª visita (${lado}): a CAD8008 entra como optativa de outro curso`);
      ok(!texto(doc).includes("reprovada") && !texto(doc).includes("As horas aprovadas batem") && !doc.querySelector("[data-aviso-horas]"),
        `1ª visita (${lado}): reprovada, fora do currículo e horas ficam recolhidas`);
      clique(w, doc.querySelector("[data-detalhes-leitura]"));
      await espera(20);
      ok(texto(doc).includes("Entram como optativas de outros cursos (1):") && texto(doc).includes("CAD8008 Gestão Ambiental. Contam até 108h.") &&
        texto(doc).includes("1 reprovada: não marcada, você ainda vai cursar."),
        `1ª visita (${lado}): "Detalhes da leitura" mostra o que não vai ser marcado`);
      ok(texto(doc).includes("As horas aprovadas batem"), `1ª visita (${lado}): horas batem com o documento (nos detalhes)`);
      const caixa = doc.querySelector("input[type=checkbox]");
      ok(caixa && !caixa.checked && texto(doc).includes("Confira esta") && texto(doc).includes("atividade complementar"),
        `1ª visita (${lado}): (V) em 'Confira', desmarcada`);
      clique(w, caixa);
      await espera(20);
      ok(botao(doc, "Marcar 6 matérias"), `1ª visita (${lado}): marcar a (V) soma uma`);
      ok(!titulo(doc).includes("Engenharia"), `1ª visita (${lado}): nada muda antes de confirmar`);
      clique(w, botao(doc, "Marcar 6 matérias"));
      await espera(80);
      ok(titulo(doc).includes("Engenharia de Produção") && botao(doc, "1. Histórico").getAttribute("aria-current") === "page",
        `1ª visita (${lado}): curso escolhido e abre no Histórico`);
      ok(JSON.parse(w.localStorage.getItem("plangrad_curso")).key === "prod_plena", `1ª visita (${lado}): escolha do curso salva`);
      // Salva o código que o aluno fez (EPS5222; EPS5120 + EPS7029); as do currículo
      // (EPS2330, EPS2302) ficam cumpridas por equivalência, com a etiqueta em negrito
      ok([...feitas(w, "prod_plena")].sort().join() === "EGR5213,EPS5120,EPS5222,EPS7029,FSC5101,MTM3110,MTM3121",
        `1ª visita (${lado}): as 6 matérias ficaram marcadas`);
      const livres = JSON.parse(w.localStorage.getItem("ufsc_prod_plena_livres") || "[]");
      ok(livres.length === 1 && livres[0].id === "CAD8008" && livres[0].cred === 4, `1ª visita (${lado}): CAD8008 guardada como optativa de outro curso, 4 créditos (${JSON.stringify(livres)})`);
      ok(!texto(doc).includes("marcadas a partir do seu histórico"), `1ª visita (${lado}): sem aviso verde de pronto (as matérias já aparecem cinza)`);
      if (mobile) ok(texto(doc).includes("5 de 7 marcadas"), `1ª visita (${lado}): 1ª fase com 5 de 7 feitas`);
    }

    // ===== Histórico do mesmo curso: só acrescenta =====
    {
      const seed = (ls) => {
        ls.setItem("plangrad_curso", JSON.stringify({ key: "prod_plena", situacao: "ok", faixa: null }));
        ls.setItem("ufsc_prod_plena_done", JSON.stringify(["EPS2340", "MTM3110"]));
      };
      lerPdf.atual = async () => PROD;
      const w = makeDom({ mobile, seed, lerPdf }).window, doc = w.document;
      await espera(60);
      clique(w, botao(doc, "1. Histórico"));
      await espera(40);
      const zonaH = () => doc.querySelector('section[aria-label="Importar o histórico do CAGR (opcional)"]');
      ok(zonaH() && zonaH().textContent.includes("Opcional") && botao(doc, "Escolher o PDF"), `Histórico (${lado}): área pontilhada "Opcional"`);
      ok(zonaH() && zonaH().querySelector("a[data-link-historico]") && zonaH().textContent.includes("Importe o PDF do Histórico Síntese do CAGR e o site marca tudo de uma vez."), `Histórico (${lado}): o link no texto, que continua o mesmo`);
      const topo = doc.querySelector("[data-topo-historico]");
      ok(mobile ? !topo : !!topo && topo.contains(zonaH()) && topo.textContent.includes("Marque tudo que você já passou"),
        `Histórico (${lado}): ${mobile ? "instrução e importação uma embaixo da outra" : "instrução e importação lado a lado"}`);
      ok(mobile ? !zonaH().textContent.includes("arraste") : zonaH().textContent.includes("ou arraste o arquivo para cá"),
        `Histórico (${lado}): ${mobile ? "sem" : "com"} a dica de arrastar`);
      await escolherArquivo(w, pdf(w));
      ok(!zonaH(), `Histórico (${lado}): a área some enquanto a conferência está aberta`);
      ok(texto(doc).includes("É o mesmo curso que você escolheu.") && texto(doc).includes("1 você já tinha marcado"),
        `Histórico (${lado}): mesmo curso e o que já estava marcado`);
      clique(w, botao(doc, "Marcar 5 matérias"));
      await espera(80);
      ok([...feitas(w, "prod_plena")].sort().join() === "EGR5213,EPS2340,EPS5120,EPS5222,EPS7029,FSC5101,MTM3110",
        `Histórico (${lado}): acrescentou sem desmarcar a EPS2340`);
      if (!mobile) {
        const eps2330 = doc.querySelector('[data-materia="EPS2330"]');
        const eps2302 = doc.querySelector('[data-materia="EPS2302"]');
        ok(eps2330 && eps2330.querySelector('[data-equivalente="usada"]') && eps2330.textContent.includes("Equivalente (EPS5222)"),
          `Histórico (${lado}): a EPS2330 aparece cumprida pela EPS5222, com a etiqueta em negrito`);
        ok(eps2302 && eps2302.textContent.includes("Equivalente (EPS5120 + EPS7029)"), `Histórico (${lado}): duas que juntas valem por uma: "EPS5120 + EPS7029"`);
      }
      ok(!texto(doc).includes("marcadas a partir do seu histórico") && !!zonaH(), `Histórico (${lado}): sem aviso de pronto; a área de importar volta`);

      // De novo: tudo já está marcado
      await escolherArquivo(w, pdf(w));
      ok(botao(doc, "Tudo já está marcado") && botao(doc, "Tudo já está marcado").disabled && texto(doc).includes("As 5 matérias deste histórico já estão marcadas.") && !texto(doc).includes("vão ficar marcadas"),
        `Histórico (${lado}): importar de novo diz que não há nada novo`);
      clique(w, botao(doc, "Cancelar"));
      await espera(20);
      ok(!doc.querySelector("[aria-labelledby=importar-titulo]") && zonaH(), `Histórico (${lado}): Cancelar fecha a conferência e a área volta`);
      if (!mobile) {
        // No PC, arrastar o PDF para a área também importa
        const soltar = new w.Event("drop", { bubbles: true, cancelable: true });
        Object.defineProperty(soltar, "dataTransfer", { value: { types: ["Files"], files: [pdf(w)] } });
        zonaH().dispatchEvent(soltar);
        await espera(40);
        ok(texto(doc).includes("Confira antes de marcar"), `Histórico (${lado}): arrastar o PDF para a área abre a conferência`);
        clique(w, botao(doc, "Cancelar"));
        await espera(20);
      }
    }

    // ===== Histórico de outro curso: troca, sem perder o anterior =====
    {
      const seed = (ls) => {
        ls.setItem("plangrad_curso", JSON.stringify({ key: "civil", situacao: "ok", faixa: "de 2020.1 a 2026.2" }));
        ls.setItem("ufsc_civil_done", JSON.stringify(["MTM3110"]));
      };
      lerPdf.atual = async () => PROD;
      const w = makeDom({ mobile, seed, lerPdf }).window, doc = w.document;
      await espera(60);
      clique(w, botao(doc, "1. Histórico"));
      await espera(40);
      await escolherArquivo(w, pdf(w));
      ok(texto(doc).includes("Este histórico é de Engenharia de Produção · currículo 2023.1.") && texto(doc).includes("Você estava em Engenharia Civil"),
        `outro curso (${lado}): avisa que o histórico é de outro curso`);
      clique(w, botao(doc, "Trocar de curso e marcar 5"));
      await espera(80);
      ok(titulo(doc).includes("Engenharia de Produção") && feitas(w, "prod_plena").length === 6, `outro curso (${lado}): trocou e marcou (6 códigos para 5 matérias)`);
      ok(feitas(w, "civil").join() === "MTM3110", `outro curso (${lado}): o que estava marcado em Civil ficou guardado`);
    }

    // ===== Erros =====
    {
      const seed = (ls) => ls.setItem("plangrad_curso", JSON.stringify({ key: "prod_plena", situacao: "ok", faixa: null }));
      const w = makeDom({ mobile, seed, lerPdf }).window, doc = w.document;
      await espera(60);
      clique(w, botao(doc, "1. Histórico"));
      await espera(40);
      await escolherArquivo(w, new w.File(["x"], "foto.png", { type: "image/png" }));
      ok(texto(doc).includes("Esse arquivo não é um PDF"), `erros (${lado}): arquivo que não é PDF`);
      lerPdf.atual = async () => [];
      await escolherArquivo(w, pdf(w));
      ok(texto(doc).includes("Não deu para ler o texto desse PDF"), `erros (${lado}): PDF sem texto (foto ou escaneado)`);
      lerPdf.atual = async () => [{ pagina: 1, x: 100, y: 100, texto: "CURRÍCULO DO CURSO" }];
      await escolherArquivo(w, pdf(w));
      ok(texto(doc).includes("Esse PDF não é o Histórico Síntese"), `erros (${lado}): outro documento do CAGR`);
      lerPdf.atual = async () => historicoFalso({ curso: "999", nomeCurso: "MEDICINA", semestres: [{ titulo: "2030/1", aprov: 72, linhas: [["MED0001", "Anatomia", "7.0", 72, "FS", "Ob"]] }] });
      await escolherArquivo(w, pdf(w));
      ok(texto(doc).includes("Seu curso ainda não está no site") && texto(doc).includes("MEDICINA"), `erros (${lado}): curso que o site não tem`);
      ok(!botao(doc, "Escolher outro PDF") && botao(doc, "Fechar"), `erros (${lado}): curso que o site não tem só oferece Fechar`);
      clique(w, botao(doc, "Fechar"));
      await espera(20);
      ok(doc.querySelector('section[aria-label="Importar o histórico do CAGR (opcional)"]'), `erros (${lado}): depois de fechar, a área volta`);
      // Horas que não batem com o total do CAGR: avisa para conferir
      lerPdf.atual = async () => PROD.map((i) => (i.texto === "396" ? { ...i, texto: "450" } : i));
      await escolherArquivo(w, pdf(w));
      const aviso = doc.querySelector("[data-aviso-horas]");
      ok(aviso && aviso.textContent.includes("Pode ter faltado alguma matéria") && aviso.textContent.includes("Depois de marcar, passe pelo Histórico") && aviso.querySelector('a[href^="mailto:"]'),
        `erros (${lado}): horas sem explicação geram aviso com o que fazer`);
      clique(w, doc.querySelector("[data-detalhes-leitura]"));
      await espera(20);
      ok(texto(doc).includes("o site somou 396 h, e o CAGR imprime 450 h.") && !texto(doc).includes("As horas aprovadas batem"),
        `erros (${lado}): nos detalhes, as horas de cada um`);
      clique(w, botao(doc, "Cancelar"));
      await espera(20);
      lerPdf.atual = async () => { throw new Error("PDF quebrado"); };
      await escolherArquivo(w, pdf(w));
      ok(texto(doc).includes("Não deu para abrir esse PDF"), `erros (${lado}): PDF que não abre`);
      ok(botao(doc, "Escolher outro PDF"), `erros (${lado}): dá para escolher outro PDF direto do erro`);
      lerPdf.atual = async () => PROD;
      await escolherArquivo(w, pdf(w));
      ok(texto(doc).includes("Confira antes de marcar"), `erros (${lado}): outro PDF pelo botão do erro funciona`);
      clique(w, botao(doc, "Cancelar"));
      await espera(20);
      ok(feitas(w, "prod_plena").length === 0, `erros (${lado}): nada marcado sem confirmar`);
    }
  }

  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
  process.exit(falhas === 0 ? 0 : 1);
})().catch((e) => {
  console.error("ERRO:", e);
  process.exit(2);
});
