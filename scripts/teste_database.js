// Teste de sanidade do database gerado pelo parser (src/database.js).
// Pega erros de leitura dos PDFs do CAGR que não aparecem como warning do
// parser, como a seção de optativas lida como uma fase a mais (#26: as 50
// optativas de SIN viraram "fase 9" porque o PDF de 2027.1 chama a seção
// de "Outras").
// O arquivo é ESM (export const), então carregamos o fonte num contexto vm,
// do mesmo jeito que o teste_sugestao.js.
// Uso: node scripts/teste_database.js [caminho/para/database.js]
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const arquivo =
  process.argv[2] || path.join(__dirname, "..", "src", "database.js");
const codigo = fs
  .readFileSync(arquivo, "utf8")
  .replace(/^export const /gm, "const ");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(codigo + "\n;__exports = { CENTROS, CURSOS };", ctx);
const { CURSOS } = ctx.__exports;

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};

// Optativas que o PDF lista DENTRO de uma fase (tipo "Op" na tabela da fase).
// São fiéis ao currículo, não erro de leitura. Toda exceção nova precisa de motivo.
const OPTATIVAS_EM_FASE = {
  prod_civil: {
    MTM3104: "Cálculo 4: o PDF lista como Op na Fase 04 (e de novo na seção de optativas)",
  },
};

// Fases que no PDF só têm vagas de optativa ("- Disciplinas Optativas ... Op 288"),
// sem nenhum código. O parser não cria disciplina para essas linhas, então a
// fase fica vazia no database. Fiel ao currículo (as vagas entram no #30).
const FASES_SO_COM_VAGAS_DE_OPTATIVA = {
  automacao: { 9: "Fase 09: só 'Optativas Profissionalizantes' (288 H/A) e 'Optativas Livres' (36 H/A)" },
};

for (const [key, curso] of Object.entries(CURSOS)) {
  const discs = curso.disciplinas;
  const optativas = discs.filter((d) => d.tipo === "optativa");
  const naFase0 = discs.filter((d) => d.fase === 0);

  // 1. Todo curso do CTC tem seção de optativas. Se nenhuma disciplina caiu
  //    na fase 0, o parser não reconheceu o título da seção.
  ok(naFase0.length > 0, `${key}: tem disciplinas na seção de optativas (fase 0): ${naFase0.length}`);

  // 2. Nenhuma optativa fora da fase 0, salvo as exceções documentadas.
  const excecoes = OPTATIVAS_EM_FASE[key] || {};
  const foraDaFase0 = optativas.filter((d) => d.fase !== 0 && !excecoes[d.id]);
  ok(
    foraDaFase0.length === 0,
    `${key}: nenhuma optativa fora da fase 0` +
      (foraDaFase0.length
        ? ` (achei ${foraDaFase0.length}: ${foraDaFase0.slice(0, 5).map((d) => `${d.id}/f${d.fase}`).join(", ")}…)`
        : "")
  );

  // 3. Exceção que não existe mais no database precisa sair da lista.
  for (const id of Object.keys(excecoes)) {
    const d = discs.find((x) => x.id === id);
    ok(d && d.tipo === "optativa" && d.fase !== 0, `${key}: exceção ${id} ainda é optativa dentro de uma fase`);
  }

  // 4. Fases numeradas sem buraco (1..N). Um buraco indica título "Fase NN" não lido,
  //    salvo as fases que no PDF só têm vagas de optativa (linha sem código).
  const fases = new Set(discs.map((d) => d.fase).filter((f) => f >= 1));
  const maxFase = Math.max(...fases);
  const vazias = FASES_SO_COM_VAGAS_DE_OPTATIVA[key] || {};
  const buracos = [];
  for (let f = 1; f <= maxFase; f++) if (!fases.has(f) && !vazias[f]) buracos.push(f);
  ok(buracos.length === 0, `${key}: fases 1..${maxFase} sem buraco` + (buracos.length ? ` (falta ${buracos.join(", ")})` : ""));
  for (const f of Object.keys(vazias)) {
    ok(!fases.has(Number(f)), `${key}: exceção fase ${f} continua sem disciplina com código`);
  }
}

// 5. Caso concreto do #26: SIN 2027.1.
{
  const sin = CURSOS.sin.disciplinas;
  const fase9 = sin.filter((d) => d.fase === 9).map((d) => d.id);
  ok(
    fase9.length === 1 && fase9[0] === "INE5660",
    `sin: a 9ª fase só tem Projetos II (INE5660); achei ${fase9.join(", ")}`
  );
  ok(
    sin.filter((d) => d.fase === 0).length === 50,
    "sin: as 50 optativas estão na seção de optativas"
  );
}

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
process.exit(falhas === 0 ? 0 : 1);
