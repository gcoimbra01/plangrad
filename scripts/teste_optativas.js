// Teste da lógica das optativas do Histórico (src/optativas.js), lógica pura:
// separar optativas, vagas de pós e atividades; contar as horas com as regras
// de cada currículo; buscar na lista do curso e em outros cursos.
// Alunos e históricos INVENTADOS; as matérias são códigos públicos dos currículos.
// Uso: node scripts/teste_optativas.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "plangrad-optativas-"));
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

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};
const ids = (lista) => lista.map((m) => m.id).sort().join(",");
const contar = (key, feitas, livres = []) =>
  O.contarOptativas({
    classif: O.classificarOptativas(CURSOS[key].disciplinas),
    feitas,
    livres,
    carga: CURSOS[key].limites.cargaOptativas,
    regra: O.regraOptativas(CURSOS[key]),
  });

// 1. Separar a seção de optativas do PDF
{
  const c = O.classificarOptativas(CURSOS.prod_plena.disciplinas);
  ok(ids(c.atividades) === "EPS0023,EPS0024,EPS0025,EPS0026,EPS2300", "prod_plena: AACC e ações de extensão viram atividade, não optativa");
  ok(c.contadores.length === 1 && c.contadores[0].ids.length === 11 && c.contadores[0].cred === 3,
    `prod_plena: as 11 "Disciplina de Pós-Graduação I…XII" viram um contador só (achei ${c.contadores.map((x) => x.ids.length)})`);
  ok(c.escolhas.length === 20 && c.escolhas.some((m) => m.id === "EPS0823") && c.escolhas.some((m) => m.id === "LSB7244"),
    `prod_plena: 20 optativas de escolher, da área e gerais (achei ${c.escolhas.length})`);
  const cco = O.classificarOptativas(CURSOS.cco.disciplinas);
  ok(cco.escolhas.some((m) => m.id === "INE5444"), "cco: Estágio Supervisionado I está no rol de optativas e conta como optativa");
  const ele = O.classificarOptativas(CURSOS.eletronica.disciplinas);
  ok(["EEL7901", "EEL7902", "EEL7903"].every((id) => ele.atividades.some((m) => m.id === id)),
    "eletronica: estágios da seção \"Estágio Curricular\" são requisito, não optativa");
  const qui = O.classificarOptativas(CURSOS.quimica.disciplinas);
  ok(qui.contadores.length === 0 && qui.escolhas.some((m) => /Pós-Graduação - /.test(m.nome)),
    "quimica: matérias de pós com nome próprio continuam sendo escolhas (só as vagas genéricas viram contador)");
  for (const [key, curso] of Object.entries(CURSOS)) {
    const k = O.classificarOptativas(curso.disciplinas);
    const total = k.escolhas.length + k.atividades.length + k.contadores.reduce((s, x) => s + x.ids.length, 0);
    if (total !== curso.disciplinas.filter((m) => m.fase === 0).length) ok(false, `${key}: alguma optativa sumiu na separação`);
  }
  ok(true, "todos os currículos: nenhuma matéria da seção de optativas some na separação");
}

// 2. Nome dos grupos
{
  ok(O.nomeGrupo("Disciplinas Optativas da Área de Engenharia de Produção") === "Área de Engenharia de Produção", "grupo: tira \"Disciplinas Optativas da\"");
  ok(O.nomeGrupo("Disciplinas Optativas Gerais") === "Gerais", "grupo: \"Disciplinas Optativas Gerais\" → \"Gerais\"");
  ok(O.nomeGrupo("Disciplinas Optativas") === "Optativas do currículo" && O.nomeGrupo("Outras") === "Optativas do currículo" && O.nomeGrupo(null) === "Optativas do currículo",
    "grupo: sem nome próprio vira \"Optativas do currículo\"");
  ok(O.nomeGrupo("Rol de Disciplinas Optativas de Engenharia Mecânica") === "Engenharia Mecânica", "grupo: tira \"Rol de\"");
}

// 3. Regras de cada currículo (vindas de scripts/regras_curriculos.js pelo database)
{
  const r = (k) => O.regraOptativas(CURSOS[k]);
  ok(r("mec_novo").livre === "proibido" && r("civil").livre === "proibido", "regra: Mecânica 2025.1 e Civil 2020.1 proíbem matéria de outro curso");
  ok(r("sin").livre === "permitido" && r("sin").livreMax === 72 && r("sin").rolMin === 216, "regra: SIN aceita até 72h de outros cursos, pelo menos 216h da lista");
  ok(r("arq").livre === "nao_informado" && r("sin_2027").livre === "nao_informado", "regra: Arquitetura e SIN 2027.1 não dizem nada");
  ok(r("prod_plena").confirmar && /108h/.test(r("prod_plena").aviso), "regra: Produção 2023.1 pede para confirmar as 108h livres");
  ok(CURSOS.automacao.limites.cargaOptativas === 468 && r("automacao").rolMin === 432 && r("automacao").livreMax === 36,
    "regra: Automação soma 468h (432 profissionalizantes + 36 livres)");
  ok(O.regraOptativas({}).livre === "nao_informado", "regra: curso sem regra no database = não informado");
}

// 4. Contar as horas (SIN: 288h, pelo menos 216h da lista, até 72h de outros cursos)
{
  const grafos = "INE5413", psi = "PSI7002"; // 72h cada, da lista de SIN
  let c = contar("sin", [grafos, psi]);
  ok(c.rol === 144 && c.total === 144 && c.falta === 144 && c.faltaRol === 72, "SIN: 2 optativas da lista = 144h; faltam 144h, 72h delas da lista");
  c = contar("sin", [grafos, psi], [{ id: "EPS7013", nome: "Empreendedorismo", cred: 3 }]);
  ok(c.livre === 54 && c.livreConta === 54 && c.total === 198 && c.falta === 90 && !c.passouLivre, "SIN: + 54h de outro curso contam (198h, faltam 90h)");
  c = contar("sin", [grafos, psi], [{ id: "A", nome: "a", cred: 4 }, { id: "B", nome: "b", cred: 3 }]);
  ok(c.livre === 126 && c.livreConta === 72 && c.total === 216 && c.passouLivre, "SIN: 126h de outros cursos, só 72h contam (e avisa)");
  c = contar("mec_novo", [], [{ id: "A", nome: "a", cred: 4 }]);
  ok(c.livre === 72 && c.livreConta === 0 && c.total === 0, "Mecânica 2025.1: matéria de outro curso não conta");
  c = contar("arq", [], [{ id: "A", nome: "a", cred: 4 }]);
  ok(c.livreConta === 72 && c.total === 72 && c.rolMin === null, "Arquitetura (não informado): conta, sem mínimo da lista");
  c = contar("prod_plena", ["EPS2300", "EPS0023"]);
  ok(c.total === 0, "Produção: marcar AACC e ação de extensão não soma horas de optativa");
  c = contar("prod_plena", ["EPS3023", "EPS3123"]);
  ok(c.total === 108, "Produção: 2 vagas de pós-graduação = 108h de optativa");
  c = contar("sin", ["INE5413", "INE5455", "INE5458", "INE5683", "PSI7002"], [{ id: "A", nome: "a", cred: 4 }]);
  ok(c.rol === 360 && c.total === 432 && c.falta === 0 && c.faltaRol === 0, "SIN: 360h da lista + 72h livres = completo");
}

// 5. Catálogo de outros cursos e busca
{
  const sin = CURSOS.sin.disciplinas;
  const idsSin = new Set(sin.map((m) => m.id));
  const cat = O.montarCatalogo(CURSOS, [{ id: "ZZZ9999", nome: "Matéria Inventada da UFSC", cred: 4 }, { id: "ZZZ0000", nome: "Sem crédito", cred: 0 }], idsSin);
  ok(!cat.some((m) => idsSin.has(m.id)), "catálogo: nada do próprio currículo");
  ok(new Set(cat.map((m) => m.id)).size === cat.length, "catálogo: sem código repetido");
  ok(cat.some((m) => m.id === "ZZZ9999") && !cat.some((m) => m.id === "ZZZ0000"), "catálogo: junta o MatrUFSC e deixa de fora matéria sem crédito");
  const classif = O.classificarOptativas(sin);
  let r = O.buscarOptativas({ consulta: "empreend", db: sin, classif, catalogo: cat, feitas: [], livres: [] });
  ok(r.daLista.length === 0 && r.outros.some((m) => m.id === "EPS7013"), "busca SIN \"empreend\": nada da lista; Empreendedorismo (EPS7013) em outros cursos");
  r = O.buscarOptativas({ consulta: "empreend", db: sin, classif, catalogo: cat, feitas: [], livres: [{ id: "EPS7013" }] });
  ok(!r.outros.some((m) => m.id === "EPS7013"), "busca: matéria de outro curso já marcada não aparece de novo");
  r = O.buscarOptativas({ consulta: "grafos", db: sin, classif, catalogo: cat, feitas: [], livres: [] });
  ok(r.daLista[0] && r.daLista[0].id === "INE5413" && r.daLista[0].marca === "INE5413", "busca SIN \"grafos\": Grafos da lista, marcando o próprio código");
  r = O.buscarOptativas({ consulta: "grafos", db: sin, classif, catalogo: cat, feitas: ["INE5413"], livres: [] });
  ok(!r.daLista.some((m) => m.id === "INE5413"), "busca: optativa já feita não aparece de novo");
  ok(O.buscarOptativas({ consulta: "  ", db: sin, classif, catalogo: cat, feitas: [], livres: [] }).outros.length === 0, "busca vazia: nada");
  // Equivalência: matéria de fora que vale por uma optativa da lista entra no bloco de cima
  let achou = null;
  for (const [key, curso] of Object.entries(CURSOS)) {
    const k = O.classificarOptativas(curso.disciplinas);
    const idsC = new Set(curso.disciplinas.map((m) => m.id));
    for (const m of k.escolhas)
      for (const g of m.equivalentes || [])
        if (g.length === 1 && !idsC.has(g[0])) { achou = achou || { key, m, eq: g[0] }; }
  }
  if (achou) {
    const curso = CURSOS[achou.key];
    const k = O.classificarOptativas(curso.disciplinas);
    const catEq = [{ id: achou.eq, nome: "Nome antigo inventado", cred: achou.m.cred }];
    const r2 = O.buscarOptativas({ consulta: achou.eq, db: curso.disciplinas, classif: k, catalogo: catEq, feitas: [], livres: [] });
    ok(r2.daLista.some((x) => x.id === achou.eq && x.marca === achou.m.id && x.valePela.id === achou.m.id) && !r2.outros.some((x) => x.id === achou.eq),
      `equivalência (${achou.key}): ${achou.eq} aparece na lista "vale pela ${achou.m.id}" e marca a do currículo`);
  } else ok(false, "equivalência: nenhum caso no database para testar");
}

// 6. Matéria informada à mão
{
  const m = O.livreManual("  Cálculo Inventado ", "72", 123);
  ok(m.id === "LIVRE-123" && m.nome === "Cálculo Inventado" && m.cred === 4 && m.manual, "à mão: 72h viram 4 créditos, código próprio, nome limpo");
  ok(O.livreManual("", "54", 1).nome === "Matéria de outro curso", "à mão: sem nome ganha um nome genérico");
}

// 7. Outros requisitos: estágio e TCC saem das fases; atividades por grupo
{
  const db = CURSOS.prod_plena.disciplinas;
  const r = O.requisitosDoCurso(db, O.classificarOptativas(db));
  ok(ids(r.estagio) === "EPS2310", "Produção: estágio = EPS2310 (10ª fase)");
  ok(ids(r.tcc) === "EPS2384,EPS2391", "Produção: TCC = Projeto Final de Curso I e II");
  ok(r.atividades.map((g) => g.nome).join("|") === "Atividades complementares|Extensão", "Produção: atividades complementares e extensão, separadas");
  const mec = O.requisitosDoCurso(CURSOS.mec_novo.disciplinas, O.classificarOptativas(CURSOS.mec_novo.disciplinas));
  ok(ids(mec.tcc) === "EMC5801,EMC5803" && ids(mec.estagio) === "EMC5805", "Mecânica 2025.1: TCC (planejamento + projeto final) e estágio");
  ok(!mec.tcc.some((m) => /Projeto Integrado/.test(m.nome)), "Mecânica: Projeto Integrado não é TCC");
  const ele = O.requisitosDoCurso(CURSOS.eletrica.disciplinas, O.classificarOptativas(CURSOS.eletrica.disciplinas));
  ok(ele.estagio.length === 3, "Elétrica: os 3 estágios aparecem (um longo OU dois curtos: tratar junto com as equivalências)");
}

// 8. Livres guardadas
{
  const ls = { getItem: (k) => (k === "ufsc_sin_livres" ? JSON.stringify([{ id: "A", nome: "a", cred: 3 }, { lixo: 1 }]) : "{quebrado") };
  ok(O.lerLivres("sin", ls).length === 1, "livres: lê as válidas e ignora lixo");
  ok(O.lerLivres("arq", ls).length === 0, "livres: JSON quebrado = nenhuma");
}

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
process.exit(falhas === 0 ? 0 : 1);
