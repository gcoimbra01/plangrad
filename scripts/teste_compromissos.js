// Teste da lógica dos compromissos fixos (src/compromissos.js) e de como eles
// entram no motor de conflitos (src/conflitos.js). Turmas INVENTADAS.
// Uso: node scripts/teste_compromissos.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function carregar(arquivo, nomes) {
  const fonte = fs
    .readFileSync(path.join(__dirname, "..", "src", arquivo), "utf8")
    .replace(/^export const /gm, "const ")
    .replace(/^export function /gm, "function ");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(`${fonte}\n;__exports = { ${nomes.join(", ")} };`, ctx);
  return ctx.__exports;
}
const K = carregar("compromissos.js", ["AULAS", "INICIOS", "FINS", "aulasDoCompromisso", "textoCompromisso", "validarCompromisso",
  "nomesDosCompromissos", "compromissoComoMateria", "novoId"]);
const C = carregar("conflitos.js", ["analisarConflitos", "situacaoDosHorarios", "combinacaoParcial", "cabemJuntas", "assinatura", "turmaAtiva"]);

let falhas = 0;
let total = 0;
const ok = (cond, msg) => {
  total++;
  console.log((cond ? "  ok  " : "FALHA ") + msg);
  if (!cond) falhas++;
};
const igual = (a, b, msg) => ok(JSON.stringify(a) === JSON.stringify(b), `${msg} (${JSON.stringify(a)})`);

const ESTAGIO = { id: "c1", nome: "Estágio", dias: [2, 4, 6], inicio: "1330", fim: "1800", diaTodo: false };

console.log("\n# Horários do compromisso");
igual(K.aulasDoCompromisso(ESTAGIO), ["1330", "1420", "1510", "1620", "1710"], "13:30–18:00 ocupa as cinco aulas da tarde");
igual(K.aulasDoCompromisso({ ...ESTAGIO, inicio: "1420", fim: "1600" }), ["1420", "1510"], "14:20–16:00: duas aulas");
igual(K.aulasDoCompromisso({ ...ESTAGIO, diaTodo: true }).length, 14, "o dia todo: todas as 14 aulas");
igual(K.INICIOS.length === K.FINS.length && K.FINS[K.FINS.length - 1], "2200", "a última aula acaba às 22:00");
igual(K.textoCompromisso(ESTAGIO), "seg, qua e sex, 13:30–18:00", "texto do compromisso");
igual(K.textoCompromisso({ ...ESTAGIO, dias: [7], diaTodo: true }), "sáb, o dia todo", "texto do dia todo");

console.log("\n# Formulário");
igual(K.validarCompromisso({ ...ESTAGIO, dias: [] }), "Escolha pelo menos um dia.", "sem dia: pede um dia");
igual(K.validarCompromisso({ ...ESTAGIO, inicio: "1620", fim: "1420" }), "O fim precisa ser depois do início.", "fim antes do início");
igual(K.validarCompromisso({ ...ESTAGIO, inicio: "1620", fim: "1420", diaTodo: true }), null, "o dia todo ignora as horas");
igual(K.validarCompromisso(ESTAGIO), null, "certo: sem erro");

console.log("\n# Nomes");
igual(K.nomesDosCompromissos([ESTAGIO, { id: "c2", nome: "" }, { id: "c3", nome: "  " }, { id: "c4", nome: "Estágio" }]),
  { c1: "Estágio", c2: "Compromisso", c3: "Compromisso 2", c4: "Estágio 2" }, "sem nome vira Compromisso; repetidos ganham número");
igual(K.novoId([]), "c1", "primeiro id");
igual(K.novoId([{ id: "c1" }, { id: "c3" }]), "c4", "o id novo não repete um que já existe");

console.log("\n# No motor de conflitos");
const comp = K.compromissoComoMateria(ESTAGIO, "Estágio");
ok(comp.compromisso && comp.grupos.length === 1 && comp.grupos[0].celulas.length === 15, "vira uma matéria com um horário só (3 dias × 5 aulas)");
const SLOTS = ["0730", "0820", "0910", "1010", "1100", "1330", "1420", "1510", "1620", "1710", "1830", "1920", "2020", "2110"];
const cel = (h) => {
  const m = /^(\d)\.(\d{4})-(\d+)/.exec(h);
  const i = SLOTS.indexOf(m[2]);
  return SLOTS.slice(i, i + Number(m[3])).map((s) => `${m[1]}-${s}`);
};
const materia = (codigo, turmas) => {
  const grupos = turmas.map(([id, hs]) => ({ celulas: hs.flatMap(cel), horarios: [], turmas: [{ id, vagasTotal: 40, vagasLivres: 40, matriculados: 0 }] }));
  return { codigo, grupos, gruposTodos: grupos };
};
const EPS5229 = materia("EPS5229", [["05215", ["2.1330-3"]]]);
const EMC5361 = materia("EMC5361", [["A", ["3.0820-2", "5.0820-2"]], ["B", ["2.1330-2", "4.1330-2"]]]);
const EMC5202 = materia("EMC5202", [["05215", ["2.0820-2", "4.0820-2"]]]);
const ordemTextos = ["EMC5361", "EMC5202", "EPS5229", "Estágio"];
const a = C.analisarConflitos([comp, EMC5361, EMC5202, EPS5229], ordemTextos);
ok(a && a.total === 1, "a EPS5229 (seg 13:30) bate com o Estágio: 1 conflito");
igual(a.resumo, ["EPS5229 × Estágio (seg 13:30)"], "a matéria vem antes do compromisso no texto");
igual(a.porMateria.EPS5229, "Estágio (seg 13:30)", "EPS5229: \"Conflito com Estágio (seg 13:30)\"");
ok(!a.porMateria.EMC5361, "a EMC5361 tem a turma A fora do estágio: não entra no conflito");
const h = C.situacaoDosHorarios(EMC5361, [comp, EMC5202], false, []);
igual(h[C.assinatura(EMC5361.gruposTodos[1])], { cabe: false, com: "Estágio (seg e qua 13:30)" }, "turma B: \"Conflito com Estágio (seg e qua 13:30)\"");
igual(h[C.assinatura(EMC5361.gruposTodos[0])], { cabe: true, com: "" }, "turma A cabe");
const p = C.combinacaoParcial([comp, EMC5361, EMC5202, EPS5229], ["Estágio", ...ordemTextos.slice(0, 3)]);
igual(p.fora, ["EPS5229"], "no Relatório, quem sai é a matéria, nunca o compromisso");
ok(C.cabemJuntas([comp, EMC5361, EMC5202]), "sem a EPS5229, tudo cabe");

console.log(`\n${total - falhas}/${total} asserções ok`);
process.exit(falhas ? 1 : 0);
