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
  automacao_antigo: { 9: "Fase 09: só 'Optativa IV', 'V', 'VI' e 'Optativa Geral', sem código" },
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

// 5. Caso concreto do #26: em SIN, a seção de optativas não pode virar "9ª fase".
{
  const sin = CURSOS.sin.disciplinas;
  const fase9 = sin.filter((d) => d.fase === 9).map((d) => d.id);
  ok(
    fase9.length === 1 && fase9[0] === "INE5660",
    `sin: a 9ª fase só tem Projetos II (INE5660); achei ${fase9.join(", ")}`
  );
  const nOpt = sin.filter((d) => d.fase === 0).length;
  ok(nOpt >= 40, `sin: as optativas estão na seção de optativas (${nOpt})`);
}

// 6. Atualização dos PDFs de 02/12/2026. Se alguém voltar um PDF antigo, estes quebram.
{
  const tem = (curso, id, fase, tipo) => {
    const d = CURSOS[curso].disciplinas.find((x) => x.id === id);
    return !!d && d.fase === fase && d.tipo === tipo;
  };
  ok(
    tem("automacao", "EAS5332", 3, "obrigatoria") && tem("automacao", "EAS5142", 7, "obrigatoria"),
    "automacao: obrigatórias novas EAS5332 (3ª fase) e EAS5142 (7ª fase)"
  );
  ok(CURSOS.prod_plena.limites.cargaOptativas === 378, "prod_plena: 378h de optativas, lidas da capa (não o padrão 288)");
  const sinIds = new Set(CURSOS.sin.disciplinas.map((d) => d.id));
  ok(
    sinIds.has("EGC5009") && !sinIds.has("EGC5039"),
    "sin: currículo 2011.1, o dos alunos atuais (tem EGC5009, não tem EGC5039, que é do 2027.1)"
  );
}

// 8. Todo curso sabe de qual código e currículo veio (lidos da capa do PDF).
//    A página inicial usa o currículo para montar as perguntas de "quando você entrou".
for (const [key, curso] of Object.entries(CURSOS)) {
  ok(
    /^\d{3}$/.test(curso.codigoCurso || "") && /^\d{4}[12]$/.test(curso.curriculo || ""),
    `${key}: código do curso e currículo lidos da capa (${curso.codigoCurso} / ${curso.curriculo})`
  );
}

// 7. Matérias inalcançáveis: pré-requisito fora do currículo, sem equivalência.
//    São fiéis aos PDFs (ver CLAUDE.md). Se a lista mudar, conferir no PDF e
//    atualizar aqui e no CLAUDE.md.
{
  const INALCANCAVEIS = {
    mec_antigo: ["EMC5520"],
    sanitaria: ["ENS5182"],
    prod_civil: ["ECV5229", "ECV5260", "ECV5308", "EPS7067"],
    prod_mecanica: ["EMC5321"],
    eletronica: ["DAS5306"],
    sin_2027: ["EGC5017", "EGC5038", "INE5628", "INE5640"],
  };
  const achadas = {};
  for (const [key, curso] of Object.entries(CURSOS)) {
    const alcancaveis = new Set(curso.disciplinas.map((d) => d.id));
    // equivalência reversa: o código X conta se alguma disciplina do curso o lista como equivalente
    for (const d of curso.disciplinas) for (const g of d.equivalentes || []) for (const x of g) alcancaveis.add(x);
    const inal = curso.disciplinas
      .filter((d) => (d.req || []).length && d.req.every((g) => g.some((x) => !alcancaveis.has(x))))
      .map((d) => d.id)
      .sort();
    if (inal.length) achadas[key] = inal;
  }
  const esperado = Object.fromEntries(Object.entries(INALCANCAVEIS).map(([k, v]) => [k, [...v].sort()]));
  ok(
    JSON.stringify(achadas) === JSON.stringify(esperado),
    "inalcançáveis: só as conhecidas" + (JSON.stringify(achadas) === JSON.stringify(esperado) ? "" : ` (achei ${JSON.stringify(achadas)})`)
  );
}

// 9. Carga de optativas (04/12/2026): o número e de onde veio.
//     "texto" = scripts/regras_curriculos.js (trecho achado no PDF); "capa"; "padrao" = 288 de palpite.
{
  const fonte = {};
  for (const [key, curso] of Object.entries(CURSOS)) {
    const f = curso.limites.fonteCargaOptativas;
    (fonte[f] = fonte[f] || []).push(key);
  }
  const lista = (f) => (fonte[f] || []).sort().join(",");
  ok(
    lista("texto") === "automacao,automacao_antigo,materiais,prod_civil,prod_eletrica,prod_mecanica",
    `carga de optativas tirada do texto do PDF só nos 6 conhecidos (achei: ${lista("texto")})`
  );
  ok(
    lista("padrao") === "cco_2027,civil_2027,sin_2027",
    `só os currículos de 2027.1 ficam com o palpite de 288h (achei: ${lista("padrao")})`
  );
  ok(Object.keys(CURSOS).every((k) => ["texto", "capa", "padrao"].includes(CURSOS[k].limites.fonteCargaOptativas)), "todo currículo diz de onde veio a carga de optativas");

  const carga = (k) => CURSOS[k].limites.cargaOptativas;
  ok(carga("materiais") === 474, "materiais: 474h de optativas (texto do PDF; a capa não informa)");
  ok(carga("prod_civil") === 108, "prod_civil: 108h (texto; antes ficava no padrão 288)");
  ok(carga("prod_eletrica") === 198, "prod_eletrica: 198h (texto; antes ficava no padrão 288)");
  ok(carga("prod_mecanica") === 126, "prod_mecanica: 126h (texto vence a capa, que diz 270)");
  ok(carga("cco") === 432, "cco: continua 432h da capa (a regra do texto depende do ano de entrada; fica para a tabela de regras)");
  ok(carga("automacao") === 468, "automacao: 468h (432 profissionalizantes + 36 livres, pelas regras do PDF; a capa diz 432)");
  ok(carga("automacao_antigo") === 504, "automacao_antigo: 504h (432 profissionalizantes + 72 livres; a capa não diz)");
  {
    const r = CURSOS.automacao_antigo.regras.optativas;
    ok(r.livre === "permitido" && r.livreMax === 72 && r.rolMin === 432, "automacao_antigo: até 72h de outros cursos, 432h da lista");
    // PDF antigo, sem a coluna "Pré CH": as horas vêm no pré-requisito ("300 horas", ou cortado: "(DAS5501 3000")
    const d = (id) => CURSOS.automacao_antigo.disciplinas.find((x) => x.id === id);
    ok(d("EEL5105").reqHoras === 300 && d("EEL5105").req.length === 0, "automacao_antigo: EEL5105 pede 300h de curso");
    ok(d("DAS5511").reqHoras === 3000 && JSON.stringify(d("DAS5511").req) === '[["DAS5501"]]', "automacao_antigo: TCC pede DAS5501 e 3000h");
    ok(d("DAS5501").reqHoras === 1500 && d("DAS5341").reqHoras === 2000, "automacao_antigo: estágio 1500h, DAS5341 2000h");
    ok(d("DAS5103").fase === 3 && d("ECZ5102").fase === 1, "automacao_antigo: matéria listada em duas fases fica na primeira");
  }

  // Prova de que o texto está certo nas três Produções de 2007.1: obrigatórias + optativas
  // dão exatamente a "Carga Horária Obrigatória: UFSC: 4338 H/A" da capa dos três PDFs.
  for (const k of ["prod_civil", "prod_eletrica", "prod_mecanica"]) {
    const credOb = CURSOS[k].disciplinas.filter((d) => d.tipo === "obrigatoria").reduce((s, d) => s + d.cred, 0);
    ok(credOb * 18 + carga(k) === 4338, `${k}: ${credOb} créditos obrigatórios × 18 + ${carga(k)}h de optativas = 4338h-a da capa`);
  }
}

// 10. A regra só vale se o trecho estiver no PDF (o CAGR muda texto sem mudar a versão).
{
  const { aplicarCargaOptativas } = require("./gerar_db_v3");
  const regra = { cargaOptativas: { valor: 126, trecho: "carga horária mínima de 126h-a de disciplinas optativas" } };
  const rodar = (capa, regraDoCurso, linhas) => {
    const limites = { cargaOptativas: 288 };
    const avisos = [];
    aplicarCargaOptativas(limites, capa, regraDoCurso, linhas, avisos);
    return { ...limites, avisos };
  };
  let r = rodar(270, regra, ["uma carga horária mínima de 144h-a de disciplinas optativas, conforme"]);
  ok(r.cargaOptativas === 270 && r.fonteCargaOptativas === "capa" && /não está mais no PDF/.test(r.avisos[0] || ""), "o CAGR mudou o número no texto: a regra não vale, fica a capa, com aviso");
  r = rodar(270, regra, ["uma Carga  Horária MÍNIMA de 126h-a de disciplinas", "optativas, conforme"]);
  ok(r.cargaOptativas === 126 && r.fonteCargaOptativas === "texto" && /capa diz 270h/.test(r.avisos[0] || ""), "trecho achado (maiúscula, espaço e quebra de linha não importam): vale o texto e avisa do conflito com a capa");
  r = rodar(null, regra, ["outro texto qualquer"]);
  ok(r.cargaOptativas === 288 && r.fonteCargaOptativas === "padrao" && r.avisos.length === 1, "sem capa e sem trecho: padrão 288, com aviso");
  r = rodar(162, undefined, []);
  ok(r.cargaOptativas === 162 && r.fonteCargaOptativas === "capa" && r.avisos.length === 0, "curso sem regra: vale a capa, sem aviso");
}

// 11. Regra do que conta como optativa (curso.regras.optativas), vinda de regras_curriculos.js
{
  const livre = (k) => (CURSOS[k].regras && CURSOS[k].regras.optativas || {}).livre;
  ok(Object.keys(CURSOS).every((k) => ["permitido", "proibido", "nao_informado"].includes(livre(k))), "todo currículo diz se matéria de outro curso conta");
  const com = (v) => Object.keys(CURSOS).filter((k) => livre(k) === v).sort().join(",");
  ok(com("proibido") === "civil,mec_novo", `proíbem matéria de outro curso: civil e mec_novo (achei ${com("proibido")})`);
  ok(com("nao_informado") === "arq,cco_2027,civil_2027,eletronica,prod_civil,prod_eletrica,prod_mecanica,sin_2027",
    `não dizem nada: 8 currículos (achei ${com("nao_informado")})`);
  ok(Object.values(CURSOS).every((c) => !("trecho" in c.regras.optativas) && !("nota" in c.regras.optativas)), "trecho e nota ficam fora do database (só o que a tela usa)");
  const { aplicarRegraOptativas } = require("./gerar_db_v3");
  const regra = { optativas: { livre: "permitido", livreMax: 72, trecho: "as demais 72horas-aula podem ser de livre escolha", nota: "x" } };
  let r = aplicarRegraOptativas(regra, ["blá", "as demais 72horas-aula  podem ser de LIVRE escolha dentre"], []);
  ok(r.livre === "permitido" && r.livreMax === 72 && !r.trecho && !r.nota, "regra de optativas com trecho achado: vale, sem trecho nem nota");
  const avisos = [];
  r = aplicarRegraOptativas(regra, ["as demais 54horas-aula podem ser de livre escolha"], avisos);
  ok(r.livre === "nao_informado" && avisos.length === 1, "trecho sumiu do PDF: vira não informado, com aviso");
  ok(aplicarRegraOptativas(undefined, [], []).livre === "nao_informado", "curso sem regra: não informado");
}

// 12. Nome inteiro (04/12/2026): o nome pode ocupar 3 linhas no PDF (EAS5332, EQA5533)
//     ou quebrar na virada da página (EAS5955). Nome terminado em "e", "de", "em"… ficou cortado.
{
  const nomeDe = (k, id) => (CURSOS[k].disciplinas.find((d) => d.id === id) || {}).nome;
  const casos = [
    ["automacao", "EAS5332", "Introdução aos Sistemas Microcontrolados, Embarcados e Ciberfísicos"],
    ["automacao", "EAS5955", "Tópicos Avançados em Controle e Automação V"],
    ["alimentos", "EQA5533", "Laboratório de Fenômenos de Transporte e Operações Unitárias para Engenharia de Alimentos"],
    ["eletronica", "EEL7094", "Metodologia Científica e Processo de Design Tecnológico e Universal em Engenharia"],
    ["arq", "ARQ2014", "PROCESSOS ARTÍSTICOS CONTEMPORÂNEOS NA EXPERIÊNCIA CORPORAL DA ARQUITETURA E DA CIDADE"],
  ];
  for (const [k, id, nome] of casos) ok(nomeDe(k, id) === nome, `${k} ${id}: nome inteiro (achei "${nomeDe(k, id)}")`);
  const cortados = [];
  for (const [k, c] of Object.entries(CURSOS))
    for (const d of c.disciplinas) if (/(\s(e|de|da|do|das|dos|em|para|com|ao|aos)|,)$/i.test(d.nome.trim())) cortados.push(`${k} ${d.id}`);
  ok(cortados.length === 0, `nenhum nome terminado em "e", "de", "em"… (achei ${cortados.join(", ") || "nenhum"})`);
  const ementa = [];
  for (const [k, c] of Object.entries(CURSOS)) for (const d of c.disciplinas) if (d.nome.length > 110) ementa.push(`${k} ${d.id}`);
  ok(ementa.length === 0, `nenhum nome com a ementa grudada (mais de 110 letras: ${ementa.join(", ") || "nenhum"})`);
}

// 13. Estágio de caminhos (04/12/2026): "1 longo ou 2 curtos", lido do texto do PDF
{
  const est = (k) => CURSOS[k].regras && CURSOS[k].regras.estagio;
  const com = Object.keys(CURSOS).filter((k) => est(k)).sort().join(",");
  ok(com === "eletrica,eletronica", `estágio de caminhos só em Elétrica e Eletrônica (achei ${com})`);
  ok(JSON.stringify(est("eletrica").caminhos.map((c) => c.ids)) === '[["EEL7872"],["EEL7830","EEL7871"]]', "Elétrica: Longo (EEL7872) ou Curto I + Curto II");
  ok(JSON.stringify(est("eletronica").caminhos.map((c) => c.ids)) === '[["EEL7903"],["EEL7901","EEL7902"]]', "Eletrônica: Longo (EEL7903) ou Curto I + Curto II");
  ok(!("trecho" in est("eletrica")) && est("eletrica").rotulo === "1 longo ou 2 curtos", "o trecho fica fora do database; o rótulo vai");
  const { aplicarRegraEstagio } = require("./gerar_db_v3");
  const regra = { estagio: { rotulo: "x", caminhos: [{ ids: ["A1"], nome: "a" }, { ids: ["B1", "B2"], nome: "b" }], trecho: "um único programa de 360h" } };
  const avisos = [];
  ok(aplicarRegraEstagio(regra, ["Pode ser cumprido em UM  único programa de 360h"], new Set(["A1", "B1", "B2"]), avisos).caminhos.length === 2 && avisos.length === 0, "regra do estágio com trecho achado: vale");
  ok(aplicarRegraEstagio(regra, ["outro texto"], new Set(["A1", "B1", "B2"]), avisos) === undefined && avisos.length === 1, "trecho sumiu do PDF: os estágios voltam a ser matérias soltas, com aviso");
  ok(aplicarRegraEstagio(regra, ["um único programa de 360h"], new Set(["A1", "B1"]), avisos) === undefined && avisos.length === 2, "matéria do caminho fora do currículo: regra ignorada, com aviso");
}

// Mín e Máx de créditos por semestre, da capa ("Número de aulas semanais:
// Mínimo: 14 Máximo: 31"). Antes de 06/12/2026 o site usava 14 e 31 para todos.
{
  const todos = Object.entries(CURSOS);
  const semLimite = todos.filter(([, c]) => !(c.limites.aulasMin > 0 && c.limites.aulasMax > c.limites.aulasMin)).map(([k]) => k);
  ok(semLimite.length === 0, `todos os ${todos.length} currículos têm Mín e Máx de créditos lidos da capa (sem: ${semLimite.join(", ") || "nenhum"})`);
  const lim = (k) => [CURSOS[k].limites.aulasMin, CURSOS[k].limites.aulasMax].join("/");
  ok(lim("mec_novo") === "13/29" && lim("prod_plena") === "14/31" && lim("arq") === "14/33" && lim("sin") === "10/26" && lim("sin_2027") === "19/27" && lim("materiais") === "14/27",
    "valores conferidos com os PDFs: Mecânica 2025.1 13/29, Produção 14/31, Arquitetura 14/33, SIN 10/26 e 2027.1 19/27, Materiais 14/27");
  const maximos = new Set(todos.map(([, c]) => c.limites.aulasMax));
  ok(maximos.size >= 5, `o máximo varia entre os cursos (${[...maximos].sort().join(", ")}): não é 31 para todos`);
}

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
process.exit(falhas === 0 ? 0 : 1);
