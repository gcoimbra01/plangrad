// Teste da lógica dos compromissos e horários a evitar desenhados na grade na
// proporção do tempo (src/faixasGrade.js, 15/12/2026).
// Uso: node scripts/teste_faixas_grade.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const fonte = fs
  .readFileSync(path.join(__dirname, "..", "src", "faixasGrade.js"), "utf8")
  .replace(/^export const /gm, "const ")
  .replace(/^export function /gm, "function ");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${fonte}\n;__exports = { LINHAS, faixaDe, pedacosNaGrade, fmtMin };`, ctx);
const F = ctx.__exports;

let falhas = 0;
let total = 0;
const ok = (cond, msg) => {
  total++;
  console.log((cond ? "  ok  " : "FALHA ") + msg);
  if (!cond) falhas++;
};
const perto = (a, b) => Math.abs(a - b) < 1e-9;
const um = (r, k) => (r[k] || [])[0];

console.log("\n# Linhas da grade");
ok(F.LINHAS.length === 16 && F.LINHAS.filter((l) => l.intervalo).map((l) => l.id).join() === "1150,1800", "14 aulas + os intervalos 11:50 e 18:00");
ok(F.LINHAS.every((l, i) => i === 0 || l.ini >= F.LINHAS[i - 1].fim), "em ordem, sem sobrepor");

console.log("\n# Pedaços");
const reuniao = F.faixaDe({ id: "c1", dias: [2, 4], inicio: "1200", fim: "1300" }, "compromisso", "Reunião de Área");
ok(reuniao.ini === 720 && reuniao.fim === 780, "faixaDe converte para minutos");
let r = F.pedacosNaGrade([reuniao]);
let p = um(r, "2-1150");
ok(p && perto(p.topo, 0.1) && perto(p.altura, 0.6) && p.nome === "Reunião de Área" && p.tipo === "compromisso", `12:00–13:00 no almoço: de 10% a 70% da linha (${JSON.stringify(p)})`);
ok(um(r, "4-1150") && !um(r, "3-1150"), "nos dois dias, só neles");
ok(Object.keys(r).length === 2, "e em nenhuma outra linha");

r = F.pedacosNaGrade([F.faixaDe({ id: "c2", dias: [3], inicio: "1130", fim: "1230" }, "compromisso", "Monitoria")]);
p = um(r, "3-1100");
ok(p && perto(p.topo, 0.6) && perto(p.altura, 0.4), "11:30–12:30: o fim da aula das 11:00 (60% a 100%)");
p = um(r, "3-1150");
ok(p && perto(p.topo, 0) && perto(p.altura, 0.4), "e o começo do almoço (0% a 40%)");

r = F.pedacosNaGrade([F.faixaDe({ id: "c3", dias: [5], inicio: "1800", fim: "1900" }, "compromisso", "Academia")]);
ok(um(r, "5-1800") && perto(um(r, "5-1800").altura, 1), "18:00–19:00 enche o intervalo das 18:00");
ok(um(r, "5-1830") && perto(um(r, "5-1830").altura, 0.6), "e 60% da aula das 18:30");

r = F.pedacosNaGrade([F.faixaDe({ id: "c4", dias: [2], inicio: "1330", fim: "1800" }, "compromisso", "Estágio")]);
ok(["1330", "1420", "1510", "1620", "1710"].every((h) => um(r, `2-${h}`) && perto(um(r, `2-${h}`).altura, 1)), "estágio 13:30–18:00: as cinco aulas inteiras, como antes");
ok(!um(r, "2-1800"), "sem invadir o intervalo das 18:00");

console.log("\n# Fora da grade");
r = F.pedacosNaGrade([F.faixaDe({ id: "c5", dias: [3], inicio: "0600", fim: "0800" }, "compromisso", "Academia")]);
p = um(r, "3-0730");
ok(p && p.cima === "06:00" && perto(p.altura, 0.6), "06:00–08:00: a ponta na aula das 07:30, com ↑ 06:00");
r = F.pedacosNaGrade([F.faixaDe({ id: "c6", dias: [3], inicio: "0600", fim: "0700" }, "compromisso", "Academia")]);
p = um(r, "3-0730");
ok(p && p.cima === "06:00" && perto(p.topo, 0) && p.altura < 0.5, "06:00–07:00 (todo antes): ponta no topo, com ↑ 06:00");
r = F.pedacosNaGrade([F.faixaDe({ id: "c7", dias: [6], inicio: "2130", fim: "2300" }, "compromisso", "Trabalho")]);
p = um(r, "6-2110");
ok(p && p.baixo === "23:00" && perto(p.topo, 0.4), "21:30–23:00: a ponta na última aula, com ↓ 23:00");
r = F.pedacosNaGrade([F.faixaDe({ id: "c8", dias: [6], inicio: "2230", fim: "2330" }, "compromisso", "Trabalho")]);
p = um(r, "6-2110");
ok(p && p.baixo === "23:30" && perto(p.topo + p.altura, 1), "22:30–23:30 (todo depois): ponta no pé da última aula");
r = F.pedacosNaGrade([F.faixaDe({ id: "c9", dias: [2], inicio: "1000", fim: "1010" }, "compromisso", "Café")]);
p = um(r, "2-0910");
ok(p && perto(p.topo + p.altura, 1) && !p.cima && !p.baixo, "10:00–10:10 (intervalo curto): filete no pé da aula das 09:10");

console.log("\n# O dia todo e o horário a evitar");
r = F.pedacosNaGrade([F.faixaDe({ id: "c10", dias: [7], diaTodo: true }, "compromisso", "Trabalho")]);
ok(Object.keys(r).length === 16 && Object.values(r).every((l) => perto(l[0].altura, 1)), "o dia todo: as 16 linhas inteiras");
r = F.pedacosNaGrade([
  F.faixaDe({ id: "e1", dias: [2], inicio: "1200", fim: "1330" }, "evitar", "Almoço"),
  F.faixaDe({ id: "c1", dias: [2], inicio: "1200", fim: "1300" }, "compromisso", "Reunião"),
]);
ok(r["2-1150"].map((x) => x.tipo).join() === "compromisso,evitar", "o compromisso vem antes do horário a evitar (fica por baixo)");
ok(Object.keys(F.pedacosNaGrade([F.faixaDe({ id: "x", dias: [2], inicio: "1300", fim: "1300" }, "compromisso", "X")])).length === 0, "fim igual ao início: nada");

console.log(`\n${total - falhas}/${total} asserções ok`);
process.exit(falhas ? 1 : 0);
