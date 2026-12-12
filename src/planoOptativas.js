// Optativas no Planejar (opção A do rascunho de 06/12), lógica pura (nome diferente
// de OptativasPlanejar.js de propósito: no Windows, só a maiúscula colide): em que
// situação cada optativa da lista do currículo está para o semestre que o aluno
// planeja, e quantas horas o plano soma. Sem React.
import { contarOptativas } from "./optativas";

const HORAS_POR_CREDITO = 18;

// "20271" → "2027.1"
export function formatarSemestre(sem) {
  const s = String(sem || "");
  return /^\d{5}$/.test(s) ? `${s.slice(0, 4)}.${s.slice(4)}` : s;
}

// Motivo curto de uma trancada (a partir de porQueTrancada): o que aparece
// acinzentado ao lado da optativa.
export function textoMotivo(info) {
  if (!info || !info.motivo) return "";
  const partes = [];
  if (info.horas) partes.push(`faltam ${info.horas.falta}h de curso`);
  if (info.faltam && info.faltam.length > 0) {
    const ids = info.faltam.map((m) => m.id);
    const lista = ids.length === 1 ? ids[0] : `${ids.slice(0, -1).join(", ")} e ${ids[ids.length - 1]}`;
    partes.push(`${info.horas ? "falta a" : "falta fazer antes a"}${ids.length > 1 ? "s" : ""} ${lista}`);
  }
  const t = partes.join(" e ");
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// escolhas: optativas da lista (classificarOptativas(db).escolhas)
// cumpridas: Set dos códigos cumpridos; plano: códigos do plano
// porQue(id): resultado de porQueTrancada (motivo null = pode cursar)
// turmas: Map código → nº de turmas no semestre, ou null (não carregou)
// sugeridas: Set dos códigos sugeridos pelo botão "Sugerir matérias"
// naoCabe(id) → "" (cabe ou não deu para conferir) ou o motivo ("Não cabe na sua
// grade: conflito com a X (seg 10:10)"), desde 11/12/2026
export function situacaoDasOptativas({ escolhas, cumpridas, plano, porQue, turmas, sugeridas, naoCabe = () => "" }) {
  const noPlanoSet = new Set(plano || []);
  const sug = sugeridas || new Set();
  const noPlano = [];
  const podem = [];
  const semTurma = [];
  const trancadas = [];
  const naoCabem = [];
  for (const m of escolhas) {
    // Sem horas (intercâmbio, 0 créditos) não ajuda a fechar as optativas
    if (cumpridas.has(m.id) || !(m.cred > 0)) continue;
    const n = turmas ? turmas.get(m.id) || 0 : null;
    const item = { id: m.id, nome: m.nome, cred: m.cred, horas: (m.cred || 0) * HORAS_POR_CREDITO, turmas: n, sugerida: sug.has(m.id) };
    if (noPlanoSet.has(m.id)) {
      noPlano.push(item);
      continue;
    }
    const info = porQue(m.id);
    if (info && info.motivo) trancadas.push({ ...item, motivo: textoMotivo(info) });
    else if (n === 0) semTurma.push(item);
    else {
      const motivo = n ? naoCabe(m.id) : "";
      if (motivo) naoCabem.push({ ...item, motivo });
      else podem.push(item);
    }
  }
  // Sugeridas primeiro; o resto na ordem do currículo (por nº de turmas, Libras e
  // afins, com dezenas de turmas, ficariam sempre no topo)
  podem.sort((a, b) => b.sugerida - a.sugerida);
  return { noPlano, podem, semTurma, trancadas, naoCabem };
}

// Horas de optativas contando o plano: as da lista que estão no plano e as de
// outros cursos postas no plano pela gaveta (planoExtras), com as mesmas regras
// do cartão do Histórico (limite de outros cursos, mínimo da lista).
export function contagemComPlano({ classif, cumpridas, plano, livres, planoExtras, carga, regra }) {
  const noPlano = new Set(plano || []);
  const ids = new Set(classif.escolhas.map((m) => m.id));
  const feitasEPlano = [...cumpridas].concat([...noPlano].filter((id) => ids.has(id) && !cumpridas.has(id)));
  const extras = (planoExtras || []).filter((e) => noPlano.has(e.id));
  return contarOptativas({ classif, feitas: feitasEPlano, livres: [...(livres || []), ...extras], carga, regra });
}

// Lista de outros cursos para planejar: só o que tem turma no semestre
export function catalogoDoSemestre(lista, idsDoCurso) {
  const fora = idsDoCurso instanceof Set ? idsDoCurso : new Set(idsDoCurso || []);
  const vistos = new Set();
  const out = [];
  for (const d of lista || []) {
    if (!d || !d.id || fora.has(d.id) || vistos.has(d.id) || !(d.cred > 0) || !(d.turmas > 0)) continue;
    vistos.add(d.id);
    out.push({ id: d.id, nome: d.nome, cred: d.cred });
  }
  return out;
}
