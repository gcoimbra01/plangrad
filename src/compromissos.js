// --- ARQUIVO: src/compromissos.js ---
// Compromissos fixos na aba Grade (06/12/2026, rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 4, opção A).
// Lógica pura, sem import (testada em scripts/teste_compromissos.js).
//
// Um compromisso (estágio, trabalho…) é REGRA: nenhuma turma entra naquele
// horário. Para o motor de conflitos (src/conflitos.js) ele vira uma "matéria"
// fixa, com um horário só, que nunca sai: entra nas combinações, nos conflitos
// ("Conflito com Estágio (seg 13:30)") e no painel de turmas.
// Decisões do Gabriel (06/12): vale só para o semestre em que foi criado (fica
// nas preferências da Grade daquele semestre) e aparece na grade do Relatório.
//
// Formato guardado: { id, nome, dias: [2, 4, 6], inicio: "1330", fim: "1800", diaTodo }
// Desde 15/12/2026 (feedback dos amigos do Gabriel: "Reunião de Área 12:00–13:00"
// não cabia), inicio e fim são horários livres, de 5 em 5 minutos, escolhidos no
// SeletorHora. Os compromissos antigos (horários de aula) continuam valendo.

// Horários de aula da UFSC: começo -> fim
export const AULAS = [
  ["0730", "0820"], ["0820", "0910"], ["0910", "1000"], ["1010", "1100"], ["1100", "1150"],
  ["1330", "1420"], ["1420", "1510"], ["1510", "1600"], ["1620", "1710"], ["1710", "1800"],
  ["1830", "1920"], ["1920", "2010"], ["2020", "2110"], ["2110", "2200"],
];
export const INICIOS = AULAS.map(([i]) => i);
export const FINS = AULAS.map(([, f]) => f);
const DIA_CURTO = { 2: "seg", 3: "ter", 4: "qua", 5: "qui", 6: "sex", 7: "sáb" };
export const fmtHora = (h) => `${h.slice(0, 2)}:${h.slice(2)}`;
const juntarE = (l) => (l.length <= 1 ? l.join("") : `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}`);

// As aulas que o compromisso ocupa: qualquer aula que ele encoste, mesmo por
// poucos minutos (decisão do Gabriel, 15/12: o aluno não sai no meio da aula).
// "HHMM" com zero na frente compara como texto.
export function aulasDoCompromisso(c) {
  if (c.diaTodo) return [...INICIOS];
  return AULAS.filter(([i, f]) => i < c.fim && f > c.inicio).map(([i]) => i);
}

// "HHMM" <-> minutos do dia
export const paraMinutos = (h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(2));
export const deMinutos = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}${String(m % 60).padStart(2, "0")}`;

// A linha embaixo do horário no formulário: quais aulas da UFSC ele pega.
// variante "evitar": "Pega …" (não bloqueia nada, só reordena)
export function textoAulasPegas(c, variante = "compromisso") {
  if (c.diaTodo || !(c.fim > c.inicio)) return "";
  const aulas = AULAS.filter(([i, f]) => i < c.fim && f > c.inicio);
  if (aulas.length === 0)
    return variante === "evitar" ? "Não pega nenhuma aula da UFSC: só aparece na grade." : "Não bate com nenhuma aula da UFSC: só aparece na grade.";
  const verbo = variante === "evitar" ? "Pega" : "Bloqueia";
  const n = aulas.length === 1 ? "1 aula" : `${aulas.length} aulas`;
  return `${verbo} ${n} da UFSC (das ${fmtHora(aulas[0][0])} às ${fmtHora(aulas[aulas.length - 1][1])}).`;
}

// "seg, qua e sex, 13:30–18:00" ou "sáb, o dia todo"
export function textoCompromisso(c) {
  const dias = juntarE([...c.dias].sort((a, b) => a - b).map((d) => DIA_CURTO[d]));
  return c.diaTodo ? `${dias}, o dia todo` : `${dias}, ${fmtHora(c.inicio)}–${fmtHora(c.fim)}`;
}

// null quando está tudo certo; senão, o que o aluno precisa corrigir
export function validarCompromisso(c) {
  if (!c.dias || c.dias.length === 0) return "Escolha pelo menos um dia.";
  if (!c.diaTodo && !(c.fim > c.inicio)) return "O fim precisa ser depois do início.";
  return null;
}

// O nome que aparece na tela e nos conflitos: o que o aluno escreveu, ou
// "Compromisso"; nomes repetidos ganham um número ("Compromisso 2")
export function nomesDosCompromissos(lista) {
  const usados = {};
  const res = {};
  for (const c of lista) {
    const base = (c.nome || "").trim() || "Compromisso";
    usados[base] = (usados[base] || 0) + 1;
    res[c.id] = usados[base] === 1 ? base : `${base} ${usados[base]}`;
  }
  return res;
}

// O compromisso no formato de matéria do Grade.js (um grupo de horário só)
export function compromissoComoMateria(c, nome) {
  const slots = aulasDoCompromisso(c);
  const dias = [...c.dias].sort((a, b) => a - b);
  const horarios = dias.map((dia) => ({ dia, slots, sala: "" }));
  const grupo = {
    celulas: dias.flatMap((d) => slots.map((s) => `${d}-${s}`)),
    horarios,
    turmas: [],
    ativas: [],
    ativo: true,
  };
  return {
    codigo: nome,
    nome,
    compromisso: true,
    id: c.id,
    texto: textoCompromisso(c),
    cred: 0,
    semOferta: false,
    incluida: true,
    grupos: [grupo],
    gruposTodos: [grupo],
  };
}

// Um id curto que não se repete na lista
export function novoId(lista) {
  let n = lista.length + 1;
  const ids = new Set(lista.map((c) => c.id));
  while (ids.has(`c${n}`)) n++;
  return `c${n}`;
}
