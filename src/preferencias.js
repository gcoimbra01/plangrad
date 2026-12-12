// --- ARQUIVO: src/preferencias.js ---
// Preferências de horário da Grade (12/12/2026, rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seções 4C e 6).
// Lógica pura, sem React (testada em scripts/teste_preferencias.js).
//
// Decisões do Gabriel:
// - Preferência NÃO tira turma (opção C de 06/12): só põe primeiro as
//   combinações que o aluno prefere. Compromisso é regra; preferência é gosto.
// - Vale para sempre e para qualquer curso (12/12): fica numa chave só, fora
//   das preferências da Grade de cada semestre.
// - "Sugerir matérias" ignora as preferências (opção A, 12/12; a B, usar como
//   desempate entre matérias igualmente importantes, ficou anotada).
// - Textos da linha embaixo de "‹ 1 / 48 combinações ›" (12/12): ver
//   linhaDaCombinacao.
//
// Ordem das combinações (decidido pelo Claude, aprovado em 12/12): primeiro as
// que respeitam mais preferências; no empate, as que têm menos aulas nos
// horários que o aluno evita; depois, a ordem de hoje.

import { aulasDoCompromisso, textoCompromisso } from "./compromissos";

export const CHAVE_PREFERENCIAS = "plangrad_pref_horario";
export const PREFERENCIAS_VAZIAS = { cedo: false, noite: false, diaLivre: false, juntas: false, evitar: [] };

// As quatro de marcar, na ordem da janela
export const OPCOES = [
  { chave: "cedo", titulo: "Evitar aula antes das 8:20", nota: "Sem aula às 7:30", rotulo: "evitar aula antes das 8:20" },
  { chave: "noite", titulo: "Evitar aula à noite", nota: "Nada a partir das 18:30", rotulo: "evitar aula à noite" },
  { chave: "diaLivre", titulo: "Quero um dia da semana sem aula", nota: "De segunda a sexta", rotulo: "ter um dia sem aula" },
  { chave: "juntas", titulo: "Aulas mais juntas", nota: "Menos horário vago entre uma aula e outra", rotulo: "aulas mais juntas" },
];

const SLOTS = ["0730", "0820", "0910", "1010", "1100", "1330", "1420", "1510", "1620", "1710", "1830", "1920", "2020", "2110"];
const DIAS_UTEIS = [2, 3, 4, 5, 6];

// --- Guardar --------------------------------------------------------------------
export function lerPreferencias(storage) {
  try {
    const bruto = storage && storage.getItem(CHAVE_PREFERENCIAS);
    if (!bruto) return { ...PREFERENCIAS_VAZIAS, evitar: [] };
    const p = JSON.parse(bruto) || {};
    return {
      cedo: Boolean(p.cedo),
      noite: Boolean(p.noite),
      diaLivre: Boolean(p.diaLivre),
      juntas: Boolean(p.juntas),
      evitar: Array.isArray(p.evitar) ? p.evitar.filter((c) => c && Array.isArray(c.dias) && c.dias.length > 0) : [],
    };
  } catch (e) {
    return { ...PREFERENCIAS_VAZIAS, evitar: [] };
  }
}

export function salvarPreferencias(storage, p) {
  try {
    if (storage) storage.setItem(CHAVE_PREFERENCIAS, JSON.stringify(p));
  } catch (e) {
    /* navegador sem localStorage: a preferência vale só nesta visita */
  }
}

export const quantasAtivas = (p) => OPCOES.filter((o) => p[o.chave]).length + (p.evitar || []).length;

// "Horário a evitar", "Horário a evitar 2": o nome que aparece na tela e no texto
export function nomesDosEvitar(lista) {
  const usados = {};
  const res = {};
  for (const c of lista || []) {
    const base = (c.nome || "").trim() || "Horário a evitar";
    usados[base] = (usados[base] || 0) + 1;
    res[c.id] = usados[base] === 1 ? base : `${base} ${usados[base]}`;
  }
  return res;
}

export const textoEvitar = textoCompromisso;

// Células "dia-slot" de cada horário a evitar → nome (para o tracejado da grade)
export function celulasEvitar(lista) {
  const nomes = nomesDosEvitar(lista);
  const res = {};
  for (const c of lista || []) {
    const slots = aulasDoCompromisso(c);
    for (const d of c.dias) for (const sl of slots) if (!res[`${d}-${sl}`]) res[`${d}-${sl}`] = nomes[c.id];
  }
  return res;
}

// --- Avaliar ----------------------------------------------------------------------
// As aulas de uma combinação ([{ codigo, grupo }]), sem os compromissos (que não
// são aula): Set de "dia-slot"
function aulasDaCombinacao(comb, ehCompromisso) {
  const res = new Set();
  for (const { codigo, grupo } of comb) {
    if (ehCompromisso(codigo)) continue;
    for (const h of grupo.horarios || []) for (const sl of h.slots || []) res.add(`${h.dia}-${sl}`);
  }
  return res;
}

// Horário vago entre a primeira e a última aula de cada dia (o almoço e o
// intervalo das 18:00 não contam: os horários de aula são seguidos na lista)
function vagos(aulas) {
  let total = 0;
  for (const d of [2, 3, 4, 5, 6, 7]) {
    const idx = SLOTS.map((sl, i) => (aulas.has(`${d}-${sl}`) ? i : -1)).filter((i) => i >= 0);
    if (idx.length > 1) total += idx[idx.length - 1] - idx[0] + 1 - idx.length;
  }
  return total;
}

// Uma combinação contra as preferências: { falhas: [rótulos], penal }.
// penal = quantas aulas caem nos horários evitados (+ o que falta para o
// dia livre e para as aulas mais juntas): é o desempate das que respeitam igual.
function avaliar(aulas, p, nomesEvitar, minVagos) {
  const falhas = [];
  let penal = 0;
  if (p.cedo) {
    const n = [...aulas].filter((k) => k.endsWith("-0730")).length;
    if (n > 0) {
      falhas.push({ rotulo: OPCOES[0].rotulo });
      penal += n;
    }
  }
  if (p.noite) {
    const n = [...aulas].filter((k) => k.split("-")[1] >= "1830").length;
    if (n > 0) {
      falhas.push({ rotulo: OPCOES[1].rotulo });
      penal += n;
    }
  }
  if (p.diaLivre) {
    const menor = Math.min(...DIAS_UTEIS.map((d) => SLOTS.filter((sl) => aulas.has(`${d}-${sl}`)).length));
    if (menor > 0) {
      falhas.push({ rotulo: OPCOES[2].rotulo });
      penal += menor;
    }
  }
  if (p.juntas) {
    const v = vagos(aulas) - minVagos;
    if (v > 0) {
      falhas.push({ rotulo: OPCOES[3].rotulo });
      penal += v;
    }
  }
  for (const c of p.evitar || []) {
    const slots = aulasDoCompromisso(c);
    let n = 0;
    for (const d of c.dias) for (const sl of slots) if (aulas.has(`${d}-${sl}`)) n++;
    if (n > 0) {
      falhas.push({ rotulo: `“${nomesEvitar[c.id]}”`, nome: nomesEvitar[c.id] });
      penal += n;
    }
  }
  return { falhas, penal };
}

// Ordena as combinações pelas preferências. Devolve { ordenadas, avaliacoes
// (na mesma ordem), respeitam (quantas respeitam todas), ativas }.
// Sem preferência marcada, devolve a lista como veio.
export function ordenarCombinacoes(combinacoes, p, ehCompromisso = () => false) {
  const ativas = quantasAtivas(p || PREFERENCIAS_VAZIAS);
  if (!combinacoes || combinacoes.length === 0 || ativas === 0)
    return { ordenadas: combinacoes || [], avaliacoes: null, respeitam: 0, ativas };
  const nomesEvitar = nomesDosEvitar(p.evitar);
  const aulas = combinacoes.map((c) => aulasDaCombinacao(c, ehCompromisso));
  const minVagos = p.juntas ? Math.min(...aulas.map(vagos)) : 0;
  const itens = combinacoes.map((comb, i) => ({ comb, i, ...avaliar(aulas[i], p, nomesEvitar, minVagos) }));
  itens.sort((a, b) => a.falhas.length - b.falhas.length || a.penal - b.penal || a.i - b.i);
  return {
    ordenadas: itens.map((x) => x.comb),
    avaliacoes: itens.map(({ falhas, penal }) => ({ falhas, penal })),
    respeitam: itens.filter((x) => x.falhas.length === 0).length,
    ativas,
  };
}

// --- Textos (do Gabriel, 12/12) ------------------------------------------------
const juntarE = (l) => (l.length <= 1 ? l.join("") : `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}`);

// "sua preferência de evitar aula à noite" / "sua preferência “Academia”" /
// "suas preferências de evitar aula à noite e ter um dia sem aula"
function quaisFalham(falhas) {
  if (falhas.length === 1) return falhas[0].nome ? `sua preferência ${falhas[0].rotulo}` : `sua preferência de ${falhas[0].rotulo}`;
  const comuns = falhas.filter((f) => !f.nome).map((f) => f.rotulo);
  const proprias = falhas.filter((f) => f.nome).map((f) => f.rotulo);
  const partes = [...(comuns.length ? [`de ${juntarE(comuns)}`] : []), ...proprias];
  return `suas preferências ${juntarE(partes)}`;
}

// A linha embaixo de "‹ 1 / 48 combinações ›". null = sem preferência (nada aparece).
// { tom: "ok" | "aviso", texto, nota? }
export function linhaDaCombinacao(resultado, idx) {
  if (!resultado || !resultado.avaliacoes) return null;
  const a = resultado.avaliacoes[idx];
  if (!a) return null;
  if (a.falhas.length === 0)
    return resultado.respeitam === 1
      ? { tom: "ok", texto: "Apenas esta combinação respeita todas as suas preferências." }
      : { tom: "ok", texto: "Esta combinação respeita todas as suas preferências." };
  const naoRespeita = `Esta combinação não respeita ${quaisFalham(a.falhas)}.`;
  if (resultado.respeitam === 0)
    return { tom: "aviso", texto: "Nenhuma combinação respeita todas as suas preferências.", nota: `As primeiras são as que chegam mais perto. ${naoRespeita}` };
  return { tom: "aviso", texto: naoRespeita };
}

// O quadro azul da janela: "12 de 48 combinações respeitam as três. Elas vêm primeiro."
export function resumoDaJanela(resultado, total, limitado = false) {
  const ativas = resultado ? resultado.ativas : 0;
  if (ativas === 0) return null;
  if (!total) return "Monte a grade para ver quantas combinações respeitam as suas preferências.";
  const qual = ativas === 1 ? "a sua preferência" : ativas === 2 ? "as duas" : ativas === 3 ? "as três" : "todas";
  const n = `${total}${limitado ? "+" : ""}`;
  const r = resultado.respeitam;
  if (r === 0) return `Nenhuma das ${n} combinações respeita ${ativas === 1 ? "a sua preferência" : "todas"}. Vêm primeiro as que chegam mais perto.`;
  if (r === total) return `${total === 1 ? "A combinação respeita" : `As ${n} combinações respeitam`} ${qual}.`;
  return `${r} de ${n} combinações ${r === 1 ? "respeita" : "respeitam"} ${qual}. ${r === 1 ? "Ela vem" : "Elas vêm"} primeiro.`;
}
