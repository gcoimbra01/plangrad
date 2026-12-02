// Teste da leitura do "Histórico Síntese" do CAGR (src/historico.js).
// SÓ DADOS INVENTADOS: o repositório é público. O layout imita o do CAGR
// (posições conferidas em 02/12/2026), mas aluno, matérias e notas são falsos.
// A última parte gera um PDF falso com o jsPDF e lê com o pdf.js, como o site.
// Uso: node scripts/teste_historico.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const carregar = (arquivo, nomes) => {
  const codigo = fs
    .readFileSync(path.join(__dirname, "..", "src", arquivo), "utf8")
    .replace(/^export const /gm, "const ")
    .replace(/^export function /gm, "function ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(`${codigo}\n;__x = { ${nomes.join(", ")} };`, ctx);
  return ctx.__x;
};
const H = carregar("historico.js", ["lerHistorico", "resumirHistorico", "situacaoDaTentativa", "marcarNoCurriculo", "itensDoPdfjs", "NOTA_MINIMA"]);
const { CURSOS } = carregar("database.js", ["CURSOS"]);

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};

// ---------- gerador de histórico falso, no layout do CAGR ----------
// Colunas: a da direita começa 277 pontos depois (onde o CAGR põe a legenda).
const COL = [0, 277];
function cabecalho(curso = "237", curriculo = "2023/1", nome = "ENGENHARIA DE PRODUÇÃO - Bacharelado") {
  const t = (x, y, texto) => ({ pagina: 1, x, y, texto });
  return [
    t(185.5, 130, "HISTÓRICO SÍNTESE DE GRADUAÇÃO"),
    // Dados pessoais INVENTADOS: o leitor tem de ignorar tudo isto
    t(41.5, 146, "Matrícula:"), t(81, 146, "00000000"), t(214.5, 146, "Aluno:"), t(241, 146, "Fulano de Tal"),
    t(30, 158, "Nascimento:"), t(81, 158, "01/01/2000"), t(454.5, 169, "CPF:"), t(476, 169, "000.000.000-00"),
    t(203, 180, "Ingresso:"), t(241, 180, "Chamada vestibular"), t(436, 180, "Currículo:"), t(476, 180, curriculo),
    t(53.5, 202, "Curso:"), t(81, 202, curso), t(108, 202, nome),
  ];
}
// Um semestre: { titulo, linhas: [[codigo, nome, nota, horas, freq, tipo, marca?]], aprov }
function semestre({ pagina = 1, col = 0, y, titulo, linhas, aprov, semTitulo = false, quebraNome = null }) {
  const dx = COL[col];
  const t = (x, yy, texto) => ({ pagina, x: x + dx, y: yy, texto });
  const itens = [];
  let yy = y;
  if (!semTitulo) {
    itens.push(t(124.7, yy, `Semestre ${titulo}`));
    yy += 11;
    itens.push(t(52, yy, "Disciplina"), t(214.4, yy, "Nota"), t(232.9, yy, "H/A"), t(252, yy, "Fr"), t(263.6, yy, "Tipo"));
    yy += 10;
  }
  linhas.forEach(([codigo, nome, nota, horas, freq, tipo, marca], i) => {
    itens.push(t(20, yy, codigo), t(52, yy, nome));
    if (nota !== null) itens.push(t(221.7, yy, nota));
    itens.push(t(String(horas).length > 2 ? 235 : 238.3, yy, String(horas)), t(freq === "FI" ? 253.7 : 251.3, yy, freq), t(266.8, yy, tipo));
    if (marca) itens.push(t(284.3, yy, marca));
    if (quebraNome === i) { yy += 6; itens.push(t(52, yy, "(continuação do nome)")); }
    yy += 6;
  });
  if (aprov !== undefined) {
    yy += 4;
    itens.push(t(24, yy, "IA -"), t(38, yy, "6,00"), t(192, yy, "H/A (total ="), t(225, yy, "999"), t(247.2, yy, "aprov ="), t(270, yy, String(aprov)), t(284.1, yy, ")"));
  }
  return itens;
}
const legenda = [
  { pagina: 1, x: 277, y: 659, texto: "Observação:" },
  { pagina: 1, x: 276, y: 705, texto: "Ob = Obrigatória, Op=Optativa, Ex=Extracurso, Rv=Revalidada, (I) = Incompleto," },
];

// Histórico falso: 2 semestres na coluna da esquerda, 1 na da direita e um que
// continua na página 2 (sem repetir o título). Matérias e notas inventadas.
const falso = [
  ...cabecalho(),
  ...semestre({ y: 229, titulo: "2030/1", aprov: 126, linhas: [
    ["AAA1001", "Matéria Inventada Um", "7.0", 72, "FS", "Ob"],
    ["AAA1002", "Matéria Inventada Dois", "5.9", 54, "FS", "Ob"],
    ["AAA1003", "Matéria Revalidada", "6.0", 54, "FS", "Ob", "Rv"],
  ] }),
  ...semestre({ y: 300, titulo: "2030/2", aprov: 252, quebraNome: 1, linhas: [
    ["AAA1002", "Matéria Inventada Dois", "6,5", 54, "FS", "Ob"],
    ["AAA1004", "Matéria Com Nome Muito Comprido Que Quebra", "8.0", 72, "FS", "Op"],
    ["AAA1005", "Matéria Com Frequência Insuficiente", "8.0", 72, "FI", "Ob"],
  ] }),
  ...semestre({ col: 1, y: 229, titulo: "2031/1", aprov: 360, linhas: [
    ["AAA1006", "Matéria Da Coluna Da Direita", "10.0", 108, "FS", "Ex"],
    ["AAA1007", "Atividade Complementar Inventada", null, 36, "FS", "Ob", "(V)"],
    ["AAA1008", "Matéria Incompleta", "9.0", 72, "FS", "Ob", "(I)"],
  ] }),
  ...semestre({ col: 1, y: 330, titulo: "2031/2", linhas: [["AAA1009", "Antes da Quebra De Página", "6.0", 36, "FS", "Ob"]] }),
  ...semestre({ pagina: 2, col: 0, y: 60, semTitulo: true, aprov: 396, linhas: [["AAA1010", "Depois Da Quebra De Página", "4.0", 36, "FS", "Ob"]] }),
  ...legenda,
];

// ---------- cabeçalho ----------
const lido = H.lerHistorico(falso);
ok(lido.ehHistorico === true, "reconhece o título do Histórico Síntese");
ok(lido.curso === "237" && lido.curriculo === "20231", `lê curso e currículo (${lido.curso}, ${lido.curriculo})`);
ok(lido.nomeCurso === "ENGENHARIA DE PRODUÇÃO - Bacharelado", "lê o nome do curso");
ok(
  Object.keys(lido).sort().join() === ["ehHistorico", "curso", "nomeCurso", "curriculo", "semestres", "horasAprovadasDocumento"].sort().join(),
  "não devolve nada do resto do cabeçalho (dados pessoais)"
);
ok(!JSON.stringify(lido).includes("Fulano") && !JSON.stringify(lido).includes("000.000.000"), "nome e documentos do aluno não aparecem no resultado");

// ---------- semestres e colunas ----------
ok(lido.semestres.map((s) => s.semestre).join() === "20301,20302,20311,20312", `semestres na ordem de leitura (${lido.semestres.map((s) => s.semestre).join()})`);
const doSem = (sem) => (lido.semestres.find((s) => s.semestre === sem) || { materias: [] }).materias.map((m) => m.codigo).join();
ok(doSem("20311") === "AAA1006,AAA1007,AAA1008", "coluna da direita lida no semestre certo");
ok(doSem("20312") === "AAA1009,AAA1010", "semestre que continua na página 2 segue o mesmo semestre");
const m1004 = lido.semestres[1].materias.find((m) => m.codigo === "AAA1004");
ok(m1004.nome === "Matéria Com Nome Muito Comprido Que Quebra (continuação do nome)", "nome que quebra de linha é juntado");
ok(m1004.nota === 8 && m1004.horas === 72 && m1004.freq === "FS" && m1004.tipo === "Op", "campos lidos pelo formato (nota, horas, freq, tipo)");
const m1006 = lido.semestres[2].materias[0];
ok(m1006.horas === 108 && m1006.tipo === "Ex", "horas de 3 dígitos e tipo Ex");
const m1007 = lido.semestres[2].materias[1];
ok(m1007.nota === null && m1007.horas === 36 && m1007.nome === "Atividade Complementar Inventada", "sem nota: horas não grudam no nome");
ok(lido.semestres[0].materias[2].marcas.join() === "Rv", "marca Rv (revalidada)");
ok(lido.horasAprovadasDocumento === 396, "pega o total de horas aprovadas impresso no documento (o último)");

// Nome com cara de nota ("Web 2.0"): com o cabeçalho, a coluna Nota decide
const web = H.lerHistorico([
  ...cabecalho(),
  ...semestre({ y: 229, titulo: "2030/1", aprov: 72, linhas: [["AAA2001", "Tecnologias Web 2.0", "7.5", 72, "FS", "Op"]] }),
]).semestres[0].materias[0];
ok(web.nome === "Tecnologias Web 2.0" && web.nota === 7.5, `nome com número decimal não vira nota (${web.nome} / ${web.nota})`);
// Pedaços colados pelo pdf.js ("10.0 108"): separa pela largura
const colado = H.lerHistorico([
  ...cabecalho(),
  ...semestre({ y: 229, titulo: "2030/1", aprov: 108, linhas: [] }).filter((i) => !/^(IA|H\/A|aprov|\)|6,00|999|108)/.test(i.texto)),
  { pagina: 1, x: 20, y: 250, texto: "AAA3001 Matéria Colada", largura: 80 },
  { pagina: 1, x: 219.5, y: 250, texto: "10.0 108 FS Ex", largura: 50 },
]).semestres[0].materias[0];
ok(colado.codigo === "AAA3001" && colado.nome === "Matéria Colada" && colado.nota === 10 && colado.horas === 108 && colado.freq === "FS" && colado.tipo === "Ex", "pedaços colados (código+nome, nota+horas+freq+tipo) são separados");

// ---------- regra de aprovação (legenda do documento) ----------
const sit = (nota, freq, marcas = []) => H.situacaoDaTentativa({ nota, freq, marcas });
ok(H.NOTA_MINIMA === 6, "nota mínima 6,0");
ok(sit(6, "FS") === "aprovada" && sit(10, "FS") === "aprovada", "FS e nota ≥ 6 = aprovada");
ok(sit(5.9, "FS") === "reprovada", "nota 5,9 = reprovada");
ok(sit(9, "FI") === "reprovada", "frequência insuficiente reprova mesmo com nota alta");
ok(sit(9, "FS", ["(I)"]) === "pendente", "(I) incompleto = pendente");
ok(sit(null, "FS", ["(V)"]) === "conferir" && sit(7, "FS", ["(R)"]) === "conferir" && sit(7, "FS", ["(S)"]) === "conferir", "(V), (R) e (S): o aluno confere");
ok(sit(7, "FS", ["Rv"]) === "aprovada", "revalidada com FS e nota ≥ 6 = aprovada");
ok(sit(null, null) === "conferir", "sem nota e sem frequência: o aluno confere");

// ---------- resumo ----------
const r = H.resumirHistorico(lido);
const cods = (l) => l.map((m) => m.codigo).sort().join();
ok(cods(r.aprovadas) === "AAA1001,AAA1002,AAA1003,AAA1004,AAA1006,AAA1009", `aprovadas (${cods(r.aprovadas)})`);
ok(cods(r.reprovadas) === "AAA1005,AAA1010" && cods(r.conferir) === "AAA1007" && cods(r.pendentes) === "AAA1008", "reprovadas, a conferir e pendentes");
const r1002 = r.aprovadas.find((m) => m.codigo === "AAA1002");
ok(r1002.tentativas === 2 && r1002.semestre === "20302", "reprovou e depois passou: aprovada, 2 tentativas, semestre da aprovação");
ok(r.horasAprovadas === 72 + 54 + 54 + 72 + 108 + 36 && r.bateComDocumento === true, `horas aprovadas batem com o documento (${r.horasAprovadas})`);
const r2 = H.resumirHistorico({ ...lido, horasAprovadasDocumento: 400 });
ok(r2.bateComDocumento === false, "horas diferentes do documento: avisa");
ok(H.resumirHistorico({ ...lido, horasAprovadasDocumento: null }).bateComDocumento === null, "documento sem total: não dá para conferir");

// ---------- o que não é histórico ----------
const vazio = H.lerHistorico([]);
ok(!vazio.ehHistorico && vazio.semestres.length === 0 && vazio.curso === null, "lista vazia (PDF sem texto, ex.: escaneado) não quebra");
ok(H.lerHistorico(undefined).semestres.length === 0, "entrada inválida não quebra");
const outro = H.lerHistorico([{ pagina: 1, x: 100, y: 100, texto: "CURRÍCULO DO CURSO" }, { pagina: 1, x: 20, y: 200, texto: "EPS7060" }]);
ok(!outro.ehHistorico, "outro PDF do CAGR (ex.: currículo) não passa por histórico");

// ---------- marcar no currículo ----------
const db = [
  { id: "X1", nome: "Um", equivalentes: [] },
  { id: "X2", nome: "Dois", equivalentes: [["V1"], ["V2", "V3"]] },
  { id: "X3", nome: "Três", equivalentes: [["V4", "V5"]] },
];
const mc = H.marcarNoCurriculo(["X1", "V2", "V3", "V4", "Z9"], db);
ok(mc.marcar.join() === "X1,X2", "marca direto e por equivalência (V2 e V3 juntas valem pela X2)");
ok(mc.porEquivalencia.length === 1 && mc.porEquivalencia[0].id === "X2" && mc.porEquivalencia[0].por.join() === "V2,V3", "diz por qual equivalência marcou");
ok(mc.foraDoCurriculo.join() === "V4,Z9", "metade de uma equivalência e matéria de fora ficam em 'fora do currículo'");
const prod = CURSOS.prod_plena.disciplinas;
const real = H.marcarNoCurriculo(["EPS7060", "EPS5222", "QQQ0000"], prod);
ok(real.marcar.includes("EPS7060") && real.marcar.includes("EPS2330"), "Produção: EPS7060 direto e EPS5222 vale pela EPS2330");
ok(real.foraDoCurriculo.join() === "QQQ0000", "Produção: código desconhecido fica de fora, sem sumir");

// ---------- ponta a ponta: PDF falso (jsPDF) lido pelo pdf.js, como no site ----------
(async () => {
  const { jsPDF } = require("jspdf");
  const pdf = new jsPDF({ unit: "pt", format: "a4" });
  pdf.setFontSize(6);
  const paginas = Math.max(...falso.map((i) => i.pagina));
  for (let p = 1; p <= paginas; p++) {
    if (p > 1) pdf.addPage();
    falso.filter((i) => i.pagina === p).forEach((i) => pdf.text(i.texto, i.x, i.y));
  }
  const bytes = new Uint8Array(pdf.output("arraybuffer"));
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const tarefa = pdfjs.getDocument({ data: bytes, verbosity: 0 });
  const doc = await tarefa.promise;
  const itens = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const pg = await doc.getPage(p);
    const { height } = pg.getViewport({ scale: 1 });
    const tc = await pg.getTextContent();
    itens.push(...H.itensDoPdfjs(tc.items, height, p));
  }
  const lidoPdf = H.lerHistorico(itens);
  const rPdf = H.resumirHistorico(lidoPdf);
  ok(lidoPdf.ehHistorico && lidoPdf.curso === "237" && lidoPdf.curriculo === "20231", "PDF de verdade: cabeçalho lido pelo pdf.js");
  ok(lidoPdf.semestres.map((s) => s.semestre).join() === "20301,20302,20311,20312", "PDF de verdade: semestres e colunas");
  ok(cods(rPdf.aprovadas) === cods(r.aprovadas) && rPdf.bateComDocumento === true, "PDF de verdade: mesmo resultado que os itens, horas batem");
  if (process.env.DEPURAR) console.log(JSON.stringify(lidoPdf.semestres.map((s) => s.materias.map((m) => [m.codigo, m.nota, m.horas, m.freq, m.tipo, m.marcas.join("")]))), rPdf.horasAprovadas, lidoPdf.horasAprovadasDocumento);
  await tarefa.destroy();
  console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
  process.exit(falhas === 0 ? 0 : 1);
})().catch((e) => {
  console.error("ERRO:", e);
  process.exit(2);
});
