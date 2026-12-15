// faixasGrade.js — compromissos e "horários que prefiro evitar" desenhados na
// grade da semana na proporção do tempo (15/12/2026, ideia do Gabriel depois do
// feedback dos amigos). Lógica pura, sem import (testada em
// scripts/teste_faixas_grade.js).
//
// A grade continua sendo uma tabela com uma linha por aula da UFSC, mais duas
// linhas de intervalo (11:50–13:30 e 18:00–18:30), onde agora dá para ter
// compromisso. Dentro de cada célula, o compromisso ocupa só a parte do tempo
// que ele pega: uma reunião das 11:30 às 12:30 preenche o fim da aula das 11:00
// e o começo do almoço.
// - Antes das 07:30 ou depois das 22:00: aparece só a ponta, com uma setinha e
//   o horário de verdade ("↑ 06:00"); o resto fica na etiqueta.
// - Nos intervalos de 10 e 20 minutos entre aulas (10:00–10:10, 16:00–16:20),
//   sem linha própria: um filete no pé da aula de antes.

// Linhas da grade, em minutos do dia. intervalo: linha sem aula da UFSC.
export const LINHAS = [
  { id: "0730", ini: 450, fim: 500 },
  { id: "0820", ini: 500, fim: 550 },
  { id: "0910", ini: 550, fim: 600 },
  { id: "1010", ini: 610, fim: 660 },
  { id: "1100", ini: 660, fim: 710 },
  { id: "1150", ini: 710, fim: 810, intervalo: true },
  { id: "1330", ini: 810, fim: 860 },
  { id: "1420", ini: 860, fim: 910 },
  { id: "1510", ini: 910, fim: 960 },
  { id: "1620", ini: 980, fim: 1030 },
  { id: "1710", ini: 1030, fim: 1080 },
  { id: "1800", ini: 1080, fim: 1110, intervalo: true },
  { id: "1830", ini: 1110, fim: 1160 },
  { id: "1920", ini: 1160, fim: 1210 },
  { id: "2020", ini: 1220, fim: 1270 },
  { id: "2110", ini: 1270, fim: 1320 },
];
const PRIMEIRA = LINHAS[0];
const ULTIMA = LINHAS[LINHAS.length - 1];
const FILETE = 0.16; // altura (fração da célula) do filete num intervalo curto entre aulas
const PONTA = 0.45; // antes das 07:30 ou depois das 22:00: alto o bastante para a setinha e o horário

const p2 = (n) => String(n).padStart(2, "0");
export const fmtMin = (m) => `${p2(Math.floor(m / 60))}:${p2(m % 60)}`;
const minutos = (h) => Number(String(h).slice(0, 2)) * 60 + Number(String(h).slice(2));

// Compromisso ou evitar → faixa: { id, tipo, nome, dias, ini, fim }
export function faixaDe(c, tipo, nome) {
  const ini = c.diaTodo ? PRIMEIRA.ini : minutos(c.inicio);
  const fim = c.diaTodo ? ULTIMA.fim : minutos(c.fim);
  return { id: c.id, tipo, nome, dias: c.dias || [], ini, fim };
}

// Os pedaços de uma faixa num dia: { [idDaLinha]: [{ topo, altura, cima?, baixo? }] }
// topo e altura em fração da célula (0 a 1); cima/baixo: o horário de verdade
// quando a faixa passa da grade ("06:00", "22:30").
function pedacosDaFaixa(f) {
  const res = {};
  const por = (id, p) => (res[id] = res[id] || []).push(p);
  if (!(f.fim > f.ini)) return res;
  let algum = false;
  for (const l of LINHAS) {
    const a = Math.max(f.ini, l.ini);
    const b = Math.min(f.fim, l.fim);
    if (b <= a) continue;
    algum = true;
    const p = { topo: (a - l.ini) / (l.fim - l.ini), altura: (b - a) / (l.fim - l.ini) };
    if (l === PRIMEIRA && f.ini < PRIMEIRA.ini) p.cima = fmtMin(f.ini);
    if (l === ULTIMA && f.fim > ULTIMA.fim) p.baixo = fmtMin(f.fim);
    por(l.id, p);
  }
  if (algum) return res;
  // Fora de todas as linhas: antes, depois ou num intervalo curto entre aulas
  if (f.fim <= PRIMEIRA.ini) por(PRIMEIRA.id, { topo: 0, altura: PONTA, cima: fmtMin(f.ini) });
  else if (f.ini >= ULTIMA.fim) por(ULTIMA.id, { topo: 1 - PONTA, altura: PONTA, baixo: fmtMin(f.fim) });
  else {
    const antes = [...LINHAS].reverse().find((l) => l.fim <= f.ini) || PRIMEIRA;
    por(antes.id, { topo: 1 - FILETE, altura: FILETE });
  }
  return res;
}

// Tudo o que vai na grade: { "dia-linha": [{ id, tipo, nome, topo, altura, cima?, baixo? }] }
// Os compromissos vêm antes dos horários a evitar (ficam por baixo).
export function pedacosNaGrade(faixas) {
  const res = {};
  const ordenadas = [...(faixas || [])].sort((a, b) => (a.tipo === b.tipo ? 0 : a.tipo === "compromisso" ? -1 : 1));
  for (const f of ordenadas) {
    const pedacos = pedacosDaFaixa(f);
    for (const d of f.dias)
      for (const [linha, lista] of Object.entries(pedacos))
        for (const p of lista) (res[`${d}-${linha}`] = res[`${d}-${linha}`] || []).push({ id: f.id, tipo: f.tipo, nome: f.nome, ...p });
  }
  return res;
}
