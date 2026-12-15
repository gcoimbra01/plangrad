// Teste da importação do histórico (src/importacao.js), lógica pura: o que
// marcar, o que fica de fora, troca de curso, currículo que falta e erros.
// SÓ DADOS INVENTADOS (scripts/historico_falso.js). As matérias são códigos
// públicos do currículo de Produção, num histórico que não é de ninguém.
// Uso: node scripts/teste_importacao.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const { historicoFalso, cabecalho } = require("./historico_falso");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "plangrad-importacao-"));
const saida = path.join(tmp, "importacao.cjs");
execFileSync("npx", ["esbuild", path.join(raiz, "src", "importacao.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const I = require(saida);
const CURSOS = (() => {
  const c = fs.readFileSync(path.join(raiz, "src", "database.js"), "utf8").replace(/^export const /gm, "const ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(c + ";__x = CURSOS;", ctx);
  return ctx.__x;
})();

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};

// Histórico inventado de Produção 2023.1. Horas aprovadas: 198 + 198 = 396.
const semestres = [
  { titulo: "2030/1", aprov: 198, linhas: [
    ["MTM3110", "Cálculo 1", "7.0", 72, "FS", "Ob"],
    ["FSC5101", "Física I", "4.0", 72, "FS", "Ob"],
    ["EGR5213", "Representação Gráfica Espacial", "8.0", 54, "FS", "Ob"],
    ["CAD8008", "Gestão Ambiental", "9.0", 72, "FS", "Op"],
  ] },
  { titulo: "2030/2", aprov: 396, linhas: [
    ["FSC5101", "Física I", "6.5", 72, "FS", "Ob"],
    ["EPS5222", "Matéria Antiga Equivalente", "7.0", 54, "FS", "Ob"],
    ["EPS5120", "Metade De Uma Equivalência", "7.0", 36, "FS", "Ob"],
    ["EPS7029", "Outra Metade", "6.0", 36, "FS", "Ob"],
  ] },
  { titulo: "2031/1", aprov: 396, linhas: [
    ["MTM3121", "Álgebra Linear", null, 72, "FS", "Ob", "(V)"],
    ["ZZZ9999", "Atividade Que Não É Do Currículo", null, 36, "FS", "Ob", "(R)"],
    ["EQA5119", "Química Tecnológica", "8.0", 72, "FS", "Ob", "(I)"],
    ["FSC5002", "Física II", "3.0", 72, "FI", "Ob"],
  ] },
];
const prod = historicoFalso({ semestres });

// ---------- mesmo curso ----------
const p = I.prepararImportacao(prod, CURSOS, { cursoAtual: "prod_plena", feitasDe: () => ["MTM3110", "EPS2340"] });
ok(p.erro === null && p.escolha.key === "prod_plena" && p.escolha.situacao === "ok", "Produção 2023.1: curso certo, situação ok");
ok(p.mesmoCurso === true && p.nomeCurso === "Engenharia de Produção" && p.curriculoUsado === "2023.1", "mesmo curso, nome e currículo");
ok([...p.marcar].sort().join() === "EGR5213,EPS2302,EPS2330,FSC5101,MTM3110", `marca direto e por equivalência (${[...p.marcar].sort().join()})`);
ok(p.direto === 3 && p.porEquivalencia.length === 2, "3 direto, 2 por equivalência");
const eqPar = p.porEquivalencia.find((e) => e.id === "EPS2302");
ok(eqPar && eqPar.por.join() === "EPS5120,EPS7029", "par de matérias que juntas valem por uma (EPS5120 e EPS7029 → EPS2302)");
ok(p.foraDoCurriculo.map((m) => m.codigo).join() === "CAD8008,ZZZ9999", "fora do currículo: a optativa de outro curso e o (R) que não vira nada");
// 15/12/2026: aprovada fora do currículo entra como optativa de outro curso (Produção 2023.1 aceita)
ok(JSON.stringify(p.livres) === JSON.stringify([{ id: "CAD8008", nome: "Gestão Ambiental", cred: 4 }]) && p.livresNovas.length === 1, `CAD8008 (72h) entra como optativa de outro curso, 4 créditos (${JSON.stringify(p.livres)})`);
ok(p.foraDoCurriculo.find((m) => m.codigo === "CAD8008").livre === true && p.foraDoCurriculo.find((m) => m.codigo === "ZZZ9999").livre === false, "o (R) que não vira nada continua só de fora");
const pJa = I.prepararImportacao(prod, CURSOS, { cursoAtual: "prod_plena", livresDe: () => [{ id: "CAD8008", nome: "Gestão Ambiental", cred: 4 }] });
ok(pJa.livres.length === 1 && pJa.livresNovas.length === 0, "a que já estava guardada não entra de novo");
ok(I.juntarLivres([{ id: "A", cred: 2 }], [{ id: "A", cred: 2 }, { id: "B", cred: 4 }]).map((m) => m.id).join() === "A,B", "juntarLivres soma sem repetir");
const mecProibido = Object.keys(CURSOS).find((k) => ((CURSOS[k].regras || {}).optativas || {}).livre === "proibido");
ok(mecProibido, `existe currículo que proíbe optativa de outro curso (${mecProibido})`);
// Horas: a diferença igual às de "Confira" ((V) 72h + (R) 36h = 108h) tem explicação; outra não
const somar = (itens, de, para) => itens.map((i) => (i.texto === de ? { ...i, texto: para } : i));
const pExpl = I.prepararImportacao(somar(prod, "396", "504"), CURSOS, {});
ok(pExpl.bate === false && pExpl.horasExplicadas === true, "CAGR com 108h a mais = as de Confira: diferença explicada, sem aviso");
const pSem = I.prepararImportacao(somar(prod, "396", "450"), CURSOS, {});
ok(pSem.bate === false && pSem.horasExplicadas === false, "CAGR com 54h a mais: sem explicação, com aviso");
ok(p.reprovadas === 1 && p.pendentes === 1, "reprovou Física I e passou depois: só Física II conta como reprovada; (I) é pendente");
ok(p.conferir.length === 1 && p.conferir[0].codigo === "MTM3121" && p.conferir[0].marca === "(V)" && p.conferir[0].significado === "atividade complementar", "(V) do currículo vai para 'Confira'");
ok(p.jaMarcadas === 1, "conta o que já estava marcado (MTM3110)");
ok(p.bate === true && p.horasAprovadas === 396, "horas batem com o documento");
ok(p.materias.length === 5 && p.materias.every((m) => m.nome), "lista com nome do currículo");

// ---------- o que marcar ----------
// Desde 04/12 (equivalências): o que fica salvo é o código que o aluno FEZ. A
// matéria do currículo cumprida por equivalência mostra "Equivalente (X)" em negrito.
const salvos = I.idsParaMarcar(p, []);
ok([...salvos].sort().join() === "EGR5213,EPS5120,EPS5222,EPS7029,FSC5101,MTM3110", `salva o código feito, não o do currículo (${[...salvos].sort().join()})`);
ok(!salvos.includes("EPS2302") && !salvos.includes("EPS2330"), "matéria cumprida por equivalência não é salva com o código do currículo");
ok(!salvos.includes("MTM3121"), "'Confira' desmarcada por padrão: não entra");
ok(I.idsParaMarcar(p, ["MTM3121"]).includes("MTM3121") && I.idsParaMarcar(p, ["MTM3121"]).length === 7, "'Confira' marcada pelo aluno: entra");
ok(I.idsParaMarcar({ erro: "x" }).length === 0, "sem preparação válida: nada");
ok(I.juntarFeitas(["A", "B"], ["B", "C"]).join() === "A,B,C", "importar só acrescenta, sem repetir");
ok(I.juntarFeitas(null, ["C"]).join() === "C", "sem nada antes: só as novas");

// ---------- gêmeas (04/12): Automação lista a DAS5332 e a EAS5332, a nova vale pela antiga ----------
const auto = I.prepararImportacao(
  historicoFalso({ curso: "220", curriculo: "2024/1", nomeCurso: "ENGENHARIA DE CONTROLE E AUTOMAÇÃO", semestres: [
    { titulo: "2030/1", aprov: 144, linhas: [
      ["DAS5332", "Matéria Antiga", "8.0", 72, "FS", "Ob"],
      ["EEL5105", "Circuitos", "7.0", 72, "FS", "Ob"],
    ] },
  ] }),
  CURSOS
);
ok(auto.erro === null && auto.escolha.key === "automacao", "Automação 2024.1");
ok(auto.materias.map((m) => m.id).sort().join() === "EAS5332,EEL5105", `conferência mostra a EAS5332, não as duas (${auto.materias.map((m) => m.id).sort().join()})`);
ok(I.idsParaMarcar(auto).sort().join() === "DAS5332,EEL5105", "salva a DAS5332, que cumpre a EAS5332 por equivalência");

// ---------- outro curso, currículo que falta, incompleto ----------
const outro = I.prepararImportacao(prod, CURSOS, { cursoAtual: "civil" });
ok(outro.mesmoCurso === false && outro.cursoAtual === "civil" && outro.escolha.key === "prod_plena", "histórico de outro curso: avisa e troca");
const civil = I.prepararImportacao(historicoFalso({ curso: "201", curriculo: "2006/1", nomeCurso: "ENGENHARIA CIVIL", semestres: [semestres[0]] }), CURSOS);
ok(civil.escolha.key === "civil" && civil.escolha.situacao === "falta" && civil.curriculoAluno === "2006.1" && civil.curriculoUsado === "2020.1", "Civil 2006.1: falta, usa o 2020.1");
ok(civil.escolha.faixa === "com o currículo 2006.1", "falta: faixa para o e-mail de pedido");
const eletrica = I.prepararImportacao(historicoFalso({ curso: "202", curriculo: "2027/1", nomeCurso: "ENGENHARIA ELÉTRICA", semestres: [semestres[0]] }), CURSOS);
ok(eletrica.escolha.situacao === "incompleto" && eletrica.curriculoAluno === "2027.1", "Elétrica 2027.1: incompleto");

// ---------- erros ----------
ok(I.prepararImportacao([], CURSOS).erro === "sem_texto", "PDF sem texto (escaneado): erro sem_texto");
ok(I.prepararImportacao(null, CURSOS).erro === "sem_texto", "nada lido: erro sem_texto");
ok(I.prepararImportacao([{ pagina: 1, x: 10, y: 10, texto: "CURRÍCULO DO CURSO" }], CURSOS).erro === "nao_e_historico", "outro documento: erro nao_e_historico");
const fora = I.prepararImportacao(historicoFalso({ curso: "999", nomeCurso: "MEDICINA", semestres: [semestres[0]] }), CURSOS);
ok(fora.erro === "curso_fora" && fora.nomeCurso === "MEDICINA", "curso que o site não tem: erro curso_fora, com o nome");
ok(I.prepararImportacao(cabecalho(), CURSOS).erro === "sem_materias", "histórico sem nenhuma matéria (calouro): erro sem_materias");

ok(Object.keys(I.SIGNIFICADO_MARCA).join() === "(V),(R),(S)", "significado das marcas (V), (R), (S)");

fs.rmSync(tmp, { recursive: true, force: true });
console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
process.exit(falhas === 0 ? 0 : 1);
