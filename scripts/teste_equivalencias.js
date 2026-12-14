// Teste da lógica das equivalências e das vagas (src/equivalencias.js) com o
// database real: gêmeas (matéria substituída que o PDF lista duas vezes),
// matéria cumprida por equivalência, pré-requisito nos dois sentidos, optativa
// que vale por obrigatória, estágio "1 longo ou 2 curtos" e o que muda nas contas.
// Alunos INVENTADOS; as matérias são códigos públicos dos currículos.
// Uso: node scripts/teste_equivalencias.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "plangrad-equivalencias-"));
const entrada = path.join(tmp, "entrada.js");
fs.writeFileSync(
  entrada,
  ["equivalencias", "optativas", "falta", "sugestao"].map((m) => `export * as ${m} from ${JSON.stringify(path.join(raiz, "src", m + ".js"))};`).join("\n")
);
const saida = path.join(tmp, "eq.cjs");
execFileSync("npx", ["esbuild", entrada, "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const { equivalencias: E, optativas: O, falta: F, sugestao: S } = require(saida);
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
const analise = (k) => E.analisarCurriculo(CURSOS[k].disciplinas, CURSOS[k].regras);
const obrigatorias = (db) => db.filter((m) => m.tipo === "obrigatoria");
const creditos = (lista) => lista.reduce((s, m) => s + m.cred, 0);
const contarOpt = (k, a, c) =>
  O.contarOptativas({
    classif: O.classificarOptativas(a.visiveis),
    feitas: [...c.ok].filter((id) => !c.consumidas.has(id)),
    livres: [],
    carga: CURSOS[k].limites.cargaOptativas,
    regra: O.regraOptativas(CURSOS[k]),
  });

// 1. Gêmeas: a vaga que o PDF lista duas vezes. Exatamente estas nos 20 currículos.
{
  const achadas = [];
  for (const k of Object.keys(CURSOS)) {
    const a = analise(k);
    for (const [antiga, oficial] of Object.entries(a.gemeaDe)) achadas.push(`${k}:${antiga}>${oficial}`);
  }
  const esperadas = [
    "alimentos:EGR5617>GMT5617",
    "automacao:DAS5142>EAS5142",
    "automacao:DAS5332>EAS5332",
    "automacao_antigo:MTM3101>MTM3110",
    "automacao_antigo:MTM3102>MTM3131",
    "automacao_antigo:MTM3112>MTM3121",
    "eletrica:EEL7521>EEL7522",
    "eletronica:EEL7013>EEL7091",
    "mec_antigo:EQA5116>EQA5119",
  ];
  ok(achadas.sort().join() === esperadas.join(), `gêmeas nos 20 currículos: ${achadas.sort().join(", ")}`);
  const auto = analise("automacao");
  ok(!auto.gemeaDe.DAS5341 && !auto.gemeaDe.EAS5341, "Automação: EAS5341 (2 créditos) e DAS5341 (4) não são gêmeas: créditos diferentes");
  ok(!analise("prod_civil").gemeaDe.EPS7045, "Produção Civil: EPS7045 e EPS7067 (a de inglês) são optativas, as duas continuam na lista");
  ok(!analise("quimica").gemeaDe.MTM5803, "Química: Cálculo 3 (4 créditos) e H Cálculo III (6) não são gêmeas");
  const ele = analise("eletronica");
  ok(!ele.gemeaDe.EPS5211 && !ele.gemeas.EEL7610, "Eletrônica: EEL7610 vale por qualquer uma de 7 optativas, que não somem");
  ok(!auto.visiveis.some((m) => m.id === "DAS5332") && auto.visiveis.some((m) => m.id === "EAS5332"), "Automação: a tela mostra a EAS5332 e não a DAS5332");
  ok(auto.gemeas.EAS5332.join() === "DAS5332", "a oficial sabe qual gêmea escondeu");
  const das5308 = auto.visiveis.find((m) => m.id === "DAS5308");
  ok(JSON.stringify(das5308.req) === '[["DAS5102","EAS5332"]]', "pré-requisito que citava a DAS5332 passa a citar a EAS5332 (mapa e preview batem)");
  ok(CURSOS.automacao.disciplinas.find((m) => m.id === "DAS5308").req[0].includes("DAS5332"), "o database não muda");
}

// 2. Matéria cumprida pela gêmea antiga ou por código de fora do currículo
{
  const a = analise("automacao");
  let c = E.avaliarFeitas(a, ["DAS5332", "EEL5105"]);
  ok(c.ok.has("EAS5332") && c.por.EAS5332.join() === "DAS5332", "marcou a DAS5332: a EAS5332 fica cumprida por ela");
  const r = E.rotuloEquivalente(a, c, "EAS5332");
  ok(r && r.texto === "Equivalente (DAS5332)" && r.forte === true, `etiqueta em negrito: "${r && r.texto}"`);
  const vazio = E.avaliarFeitas(a, []);
  const r2 = E.rotuloEquivalente(a, vazio, "EAS5332");
  ok(r2 && r2.texto === "Equivalente (DAS5332)" && r2.forte === false, "sem nada marcado: a etiqueta aparece normal (a DAS5332 não some em silêncio)");
  ok(E.rotuloEquivalente(a, vazio, "MTM3110") === null, "matéria com equivalência só no PDF (Cálculo 1) não ganha etiqueta");
  const direto = E.avaliarFeitas(a, ["EAS5332"]);
  ok(direto.ok.has("EAS5332") && !direto.por.EAS5332 && E.rotuloEquivalente(a, direto, "EAS5332").forte === false, "marcou a EAS5332 direto: cumprida, etiqueta normal");
  ok(direto.codigoOk("DAS5332"), "pré-requisito que pede a DAS5332 aceita a EAS5332 (sentido de antes)");

  // Clique no cartão cumprido pela gêmea: sai a DAS5332 (a que cumpria)
  ok(E.alternarFeita(a, c, ["DAS5332", "EEL5105"], "EAS5332").join() === "EEL5105", "desmarcar a EAS5332 tira a DAS5332, que a cumpria");
  ok(E.alternarFeita(a, vazio, [], "EAS5332").join() === "EAS5332", "marcar a EAS5332 salva a EAS5332");
  ok(E.codigosParaDesmarcar(a, c, ["EAS5332", "EEL5105"]).sort().join() === "DAS5332,EAS5332,EEL5105", "desmarcar a fase leva junto os códigos que cumpriam por equivalência");

  // Optativa que mudou de código (DAS5901 → EAS5901): quem marcou a antiga não perde
  c = E.avaliarFeitas(a, ["DAS5901"]);
  ok(c.ok.has("EAS5901") && c.por.EAS5901.join() === "DAS5901", "optativa antiga salva (DAS5901): a EAS5901 aparece cumprida");
  ok(contarOpt("automacao", a, c).rol === 36, "e as 36h contam como optativa da lista");
  // Optativa da lista por optativa da lista: não conta a mesma hora duas vezes
  c = E.avaliarFeitas(a, ["DAS5341"]);
  ok(!c.ok.has("EAS5341"), "DAS5341 e EAS5341 estão as duas na lista: marcar uma não cumpre a outra");

  ok(E.planoSemGemeas(a, ["DAS5332", "DAS5102", "EAS5332"]).join() === "EAS5332,DAS5102", "plano antigo com a DAS5332 vira EAS5332, sem repetir");
}

// 3. Pré-requisito nos dois sentidos (Eletrônica: EEL7093 pede a EEL7091, que equivale à EEL7013)
{
  const a = analise("eletronica");
  const c = E.avaliarFeitas(a, ["EEL7013", "FSC5113", "MTM3131"]);
  ok(c.ok.has("EEL7091") && c.por.EEL7091.join() === "EEL7013", "fez a EEL7013: a EEL7091 fica cumprida");
  const eel7093 = a.visiveis.find((m) => m.id === "EEL7093");
  ok(eel7093.req.some((g) => g.every(c.codigoOk)), "e a EEL7093 destrava (antes ficava trancada)");
  const so = E.avaliarFeitas(a, ["FSC5113", "MTM3131"]);
  ok(!eel7093.req.some((g) => g.every(so.codigoOk)), "sem a EEL7013 nem a EEL7091, continua trancada");
}

// 4. Obrigatória cumprida por optativa da lista (Eletrônica: EEL7610 vale pela EPS5211)
{
  const a = analise("eletronica");
  const c = E.avaliarFeitas(a, ["EPS5211"]);
  ok(c.ok.has("EEL7610") && c.por.EEL7610.join() === "EPS5211", "marcou a EPS5211: a EEL7610 (obrigatória) fica cumprida");
  ok(c.consumidas.has("EPS5211") && c.consumidaPor.EPS5211 === "EEL7610", "a EPS5211 é usada pela obrigatória");
  ok(contarOpt("eletronica", a, c).rol === 0, "e não conta de novo como horas de optativa");
  const duas = E.avaliarFeitas(a, ["EPS5211", "EPS5227"]);
  ok(duas.consumidas.size === 1 && contarOpt("eletronica", a, duas).rol === 54, "com duas, uma vale pela EEL7610 e a outra conta como optativa (54h)");
}

// 5. Contas: cada vaga uma vez (obrigatórias, "Falta", Esp)
{
  const a = analise("automacao");
  const antes = obrigatorias(CURSOS.automacao.disciplinas);
  const depois = obrigatorias(a.contagem);
  ok(antes.length - depois.length === 2 && creditos(antes) - creditos(depois) === 8, "Automação: 2 obrigatórias e 8 créditos a menos (DAS5332 e DAS5142 contavam em dobro)");
  const classif = O.classificarOptativas(a.visiveis);
  const vazio = E.avaliarFeitas(a, []);
  const contagemOpt = contarOpt("automacao", a, vazio);
  const comDas = E.avaliarFeitas(a, ["DAS5332"]);
  const f0 = F.oQueFalta({ db: a.contagem, feitas: vazio.ok, classif, contagemOpt });
  const f1 = F.oQueFalta({ db: a.contagem, feitas: comDas.ok, classif, contagemOpt });
  ok(f0.obrigatorias.faltam - f1.obrigatorias.faltam === 1, "marcar a DAS5332 tira 1 obrigatória do \"Falta\" (antes não tirava nenhuma)");
  ok(!f1.obrigatorias.porFase.some((g) => g.materias.some((m) => m.id === "EAS5332" || m.id === "DAS5332")), "nem a EAS5332 nem a DAS5332 aparecem como faltando");
  const espAntes = S.espCredDoCurso(CURSOS.automacao.disciplinas, CURSOS.automacao.limites);
  const espDepois = S.espCredDoCurso(a.contagem, CURSOS.automacao.limites);
  ok(espDepois <= espAntes, `Esp de Automação conta cada vaga uma vez (${espAntes} → ${espDepois})`);
  ok(E.creditosCumpridos(a, comDas) === 4, "créditos para o pré-requisito de horas: a vaga conta 4, uma vez");
}

// 6. Estágio de Elétrica: 1 longo OU 2 curtos, contado uma vez
{
  const a = analise("eletrica");
  ok(a.estagio && a.estagio.cred === 20 && a.estagio.fase === 9 && a.estagio.rotulo === "1 longo ou 2 curtos", "Elétrica: regra lida do PDF (20 créditos, 9ª fase)");
  const est = a.contagem.filter((m) => /est[aá]gio/i.test(m.nome) && m.tipo === "obrigatoria");
  ok(est.length === 1 && est[0].id === E.ID_ESTAGIO && est[0].cred === 20, "nas contas o estágio é um item só, de 20 créditos (antes eram três, 40 créditos)");
  ok(creditos(obrigatorias(CURSOS.eletrica.disciplinas)) - creditos(obrigatorias(a.contagem)) === 20, "20 créditos obrigatórios a menos");
  const classif = O.classificarOptativas(a.visiveis);
  const contagemOpt = contarOpt("eletrica", a, E.avaliarFeitas(a, []));
  const falta = (feitas) => F.oQueFalta({ db: a.contagem, feitas: E.avaliarFeitas(a, feitas).ok, classif, contagemOpt });

  let c = E.avaliarFeitas(a, []);
  ok(E.situacaoEstagio(a, c) === "Falta: 1 longo ou 2 curtos", `nada feito: "${E.situacaoEstagio(a, c)}"`);
  ok(falta([]).estagio.pendentes === 1 && F.textoFaixa(falta([])).includes("estágio"), "a faixa diz \"estágio\"");

  c = E.avaliarFeitas(a, ["EEL7830"]);
  ok(!c.ok.has(E.ID_ESTAGIO) && E.situacaoEstagio(a, c) === "Falta: Curto II (ou o Longo)", `fez o Curto I: "${E.situacaoEstagio(a, c)}"`);
  ok(E.creditosCumpridos(a, c) === 10, "o Curto I já conta 10 créditos para o pré-requisito de horas");
  ok(falta(["EEL7830"]).estagio.pendentes === 1, "e o estágio continua faltando");

  c = E.avaliarFeitas(a, ["EEL7830", "EEL7871"]);
  ok(c.ok.has(E.ID_ESTAGIO) && c.naoPrecisa.EEL7872 === "os 2 curtos", "fez os dois curtos: estágio cumprido, o Longo não precisa");
  ok(E.situacaoEstagio(a, c) === "✓ Estágio cumprido" && E.creditosCumpridos(a, c) === 20, "\"✓ Estágio cumprido\", 20 créditos");
  const f = falta(["EEL7830", "EEL7871"]);
  ok(f.estagio.pendentes === 0 && !F.textoFaixa(f).includes("estágio"), "a faixa não fala mais de estágio");

  c = E.avaliarFeitas(a, ["EEL7872"]);
  ok(c.ok.has(E.ID_ESTAGIO) && c.naoPrecisa.EEL7830 === "o Longo" && c.naoPrecisa.EEL7871 === "o Longo", "fez o Longo: os curtos não precisam");
  c = E.avaliarFeitas(a, ["EEL7872", "EEL7830", "EEL7871"]);
  ok(E.creditosCumpridos(a, c) === 20, "fez tudo: o estágio ainda conta 20 créditos, uma vez");
  const espAntes = S.espCredDoCurso(CURSOS.eletrica.disciplinas, CURSOS.eletrica.limites);
  const espDepois = S.espCredDoCurso(a.contagem, CURSOS.eletrica.limites);
  ok(espDepois < espAntes, `Esp de Elétrica sem o estágio em dobro (${espAntes} → ${espDepois})`);
}

// 7. Estágio de Eletrônica: está na seção de optativas; vira o estágio do curso
{
  const a = analise("eletronica");
  ok(a.estagio && a.estagio.fase === 0 && a.estagio.cred === 20, "Eletrônica: regra lida do PDF (estágio na seção de optativas)");
  const classif = O.classificarOptativas(a.visiveis);
  const req = O.requisitosDoCurso(a.contagem, classif);
  ok(req.estagio.length === 1 && req.estagio[0].id === E.ID_ESTAGIO, "o estágio aparece como estágio do curso");
  ok(!req.atividades.some((g) => g.materias.some((m) => /^EEL790[123]$/.test(m.id))), "e sai das atividades (\"Estágio (outras formas)\")");
  const contagemOpt = contarOpt("eletronica", a, E.avaliarFeitas(a, []));
  const f = F.oQueFalta({ db: a.contagem, feitas: E.avaliarFeitas(a, ["EEL7903"]).ok, classif, contagemOpt });
  ok(f.estagio.pendentes === 0, "fez o Longo (EEL7903): estágio cumprido");
  const curto1 = E.avaliarFeitas(a, ["EEL7901"]);
  ok(E.situacaoEstagio(a, curto1) === "Falta: Curto II (ou o Longo)", `fez o Curto I: "${E.situacaoEstagio(a, curto1)}" (sem o "(ECC II)" do nome)`);
  ok(F.linhasResumo(F.oQueFalta({ db: a.contagem, feitas: new Set(), classif, contagemOpt })).every((l) => !/0ª/.test(l.detalhe)), "a linha do estágio não fala em \"0ª fase\"");
}

// 8. Gaveta das optativas: matéria de fora que vale por uma obrigatória
{
  const a = analise("eletrica");
  const classif = O.classificarOptativas(a.visiveis);
  const catalogo = O.montarCatalogo(CURSOS, [], new Set(a.visiveis.map((m) => m.id)));
  ok(catalogo.some((m) => m.id === "EEL7521"), "a gêmea escondida (EEL7521) dá para achar na busca, como matéria de fora");
  const r = O.buscarOptativas({ consulta: "EEL7521", db: a.visiveis, classif, catalogo, feitas: new Set(), livres: [] });
  const achada = r.daLista.find((m) => m.id === "EEL7521");
  ok(achada && achada.valePela.id === "EEL7522" && achada.valePela.obrigatoria === true && achada.valePela.fase === 6,
    "aparece no bloco de cima: \"vale pela EEL7522, obrigatória da 6ª fase\"");
  ok(!r.outros.some((m) => m.id === "EEL7521"), "e não como horas de outro curso");
  const c = E.avaliarFeitas(a, ["EEL7521"]);
  ok(c.ok.has("EEL7522") && E.rotuloEquivalente(a, c, "EEL7522").texto === "Equivalente (EEL7521)", "guardar a EEL7521 cumpre a EEL7522, com a etiqueta");
}

// 9. Currículo sem regra de estágio nem gêmeas: nada muda
{
  const a = analise("prod_plena");
  ok(!a.estagio && Object.keys(a.gemeaDe).length === 0, "Produção 2023.1: sem gêmeas nem estágio de caminhos");
  ok(a.visiveis.length === CURSOS.prod_plena.disciplinas.length && a.contagem === a.visiveis, "mostra e conta o currículo como sempre");
  const c = E.avaliarFeitas(a, ["EPS5222"]);
  ok(c.ok.has("EPS2330") && c.por.EPS2330.join() === "EPS5222", "código antigo de fora do currículo cumpre a matéria (Produção: EPS5222 → EPS2330)");
  ok(E.avaliarFeitas(a, null).ok.size === 0 && E.analisarCurriculo(null, null).visiveis.length === 0, "sem nada salvo ou sem currículo: vazio, sem erro");
}

// 10. Grade: equivalentes com turma de uma matéria sem turma
{
  const db = CURSOS.cco_2027.disciplinas;
  const turmas = { INE5421: 2, INE5412: 1, INE5424: 1 };
  const t = (c) => turmas[c] || 0;
  let r = E.equivalentesComTurma(db, "INE5820", t);
  ok(JSON.stringify(r.grupos) === '[["INE5421"]]' && r.semTurma.length === 0, "INE5820: a INE5421 tem turma");
  r = E.equivalentesComTurma(db, "INE5822", t);
  ok(JSON.stringify(r.grupos) === '[["INE5412","INE5424"]]', "INE5822: as duas juntas");
  r = E.equivalentesComTurma(db, "INE5821", t);
  ok(r.grupos.length === 0 && r.semTurma.join() === "INE5451", "INE5821: a equivalente INE5451 também não tem turma");
  const auto = CURSOS.automacao.disciplinas;
  r = E.equivalentesComTurma(auto, "DAS5332", (c) => (c === "EAS5332" ? 3 : 0));
  ok(JSON.stringify(r.grupos) === '[["EAS5332"]]', "gêmea antiga sem turma: a nova (que a lista como equivalente) tem");
  ok(E.equivalentesComTurma(CURSOS.mec_antigo.disciplinas, "FSC5122", () => 1).grupos.every((g) => !g.includes("FSC5122")), "equivalência consigo mesma (erro do PDF) é ignorada");
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : `\n${falhas} FALHA(S)`);
process.exit(falhas === 0 ? 0 : 1);
