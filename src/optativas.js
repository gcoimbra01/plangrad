// optativas.js — lógica pura (sem React) do cartão de optativas do Histórico.
//
// O que está aqui:
// - separar a seção de optativas do PDF (fase 0) em: optativas de escolher,
//   vagas genéricas de pós-graduação (viram um contador) e atividades
//   (complementares, extensão, estágio curricular), que vão para o cartão
//   "Outros requisitos" e não contam como optativa;
// - contar as horas: da lista do curso, de outros cursos (livres), com os
//   limites da regra do currículo (curso.regras.optativas, vinda de
//   scripts/regras_curriculos.js);
// - montar o catálogo de matérias de outros cursos para a busca (o database
//   inteiro + o MatrUFSC) e separar os resultados da busca nos dois blocos.

import { filtrarBusca, indiceDoCurriculo } from "./busca";
import { ID_ESTAGIO } from "./equivalencias";

export const HORAS_POR_CREDITO = 18;

// A seção do PDF ("rol") diz o que é atividade e o que é optativa. Pelo nome
// da matéria erraria: Ciências da Computação e Materiais têm estágio DENTRO
// do rol de optativas, e ele conta como optativa.
const RE_ROL_ATIVIDADE = /complementar|aacc|extens|est[aá]gio curricular|atividades acad/i;
// "Disciplina de Pós-Graduação I", "… II": vagas genéricas, qualquer matéria de pós vale.
const RE_VAGA_POS = /^disciplinas? de p[oó]s[- ]?gradua[cç][aã]o\s+[ivxl]+$/i;

export const ehAtividade = (m) => RE_ROL_ATIVIDADE.test(m.rol || "");

// Rótulo curto do grupo para a tela: "Disciplinas Optativas da Área de
// Engenharia de Produção" → "Área de Engenharia de Produção".
export function nomeGrupo(rol) {
  const r = (rol || "").trim();
  if (!r || /^outras$/i.test(r)) return "Optativas do currículo";
  const curto = r
    .replace(/^rol de\s+/i, "")
    .replace(/^disciplinas\s+optativas\s*(-\s*)?((da|de|do|das|dos)\s+)?/i, "")
    .replace(/^optativas\s*(-\s*)?((da|de|do|das|dos)\s+)?/i, "")
    .trim();
  if (!curto) return "Optativas do currículo";
  return curto.charAt(0).toUpperCase() + curto.slice(1);
}

// db do curso → { escolhas, contadores, atividades }
// contadores: [{ chave, nome, ids, cred }] — as vagas de pós do mesmo grupo e
// mesmo crédito viram um contador; marcar N = marcar as N primeiras vagas.
export function classificarOptativas(db) {
  const escolhas = [];
  const atividades = [];
  const porChave = {};
  for (const m of (db || []).filter((x) => x.fase === 0)) {
    if (ehAtividade(m)) atividades.push(m);
    else if (RE_VAGA_POS.test(m.nome.trim())) {
      const chave = `${m.rol || ""}|${m.cred}`;
      if (!porChave[chave]) porChave[chave] = { chave, nome: "Disciplina de pós-graduação", rol: m.rol, ids: [], cred: m.cred };
      porChave[chave].ids.push(m.id);
    } else escolhas.push(m);
  }
  return { escolhas, contadores: Object.values(porChave), atividades };
}

// "umas 6 optativas de 54h": a carga mais comum entre as optativas do curso
export function cargaTipica(escolhas) {
  const conta = {};
  for (const m of escolhas || []) if (m.cred > 0) conta[m.cred] = (conta[m.cred] || 0) + 1;
  const [cred] = Object.entries(conta).sort((a, b) => b[1] - a[1])[0] || [3];
  return Number(cred) * HORAS_POR_CREDITO;
}

// Grupos para "Não lembra o nome? Veja a lista do seu currículo", na ordem do PDF
export function gruposDeEscolhas(escolhas) {
  const grupos = [];
  const porNome = {};
  for (const m of escolhas) {
    const nome = nomeGrupo(m.rol);
    if (!porNome[nome]) {
      porNome[nome] = { nome, materias: [] };
      grupos.push(porNome[nome]);
    }
    porNome[nome].materias.push(m);
  }
  return grupos;
}

// Regra do currículo com os padrões. livre: "permitido" | "proibido" | "nao_informado"
export function regraOptativas(curso) {
  const r = (curso && curso.regras && curso.regras.optativas) || {};
  return {
    livre: r.livre || "nao_informado",
    livreMax: r.livreMax,
    rolMin: r.rolMin,
    confirmar: !!r.confirmar,
    aviso: r.aviso || "",
    // Atividades complementares que contam como optativa: { ids, max, comoLivre } (06/12)
    atividades: r.atividades && r.atividades.ids && r.atividades.ids.length > 0 ? r.atividades : null,
  };
}

// Horas de optativa. livres: [{ id, nome, cred }] (matérias de outros cursos).
export function contarOptativas({ classif, feitas, livres, carga, regra }) {
  const feitasSet = feitas instanceof Set ? feitas : new Set(feitas || []);
  const daLista = [...classif.escolhas, ...classif.contadores.flatMap((c) => c.ids.map((id) => ({ id, cred: c.cred })))];
  const rol = daLista.filter((m) => feitasSet.has(m.id)).reduce((s, m) => s + m.cred * HORAS_POR_CREDITO, 0);
  // Atividades complementares que o currículo deixa contar como optativa (Civil,
  // Mecânica 2025.1: dentro da lista; Elétrica, Automação: junto com as livres)
  const at = regra.atividades;
  const idsAtiv = at ? new Set(at.ids) : null;
  const ativFeitas = at ? (classif.atividades || []).filter((m) => idsAtiv.has(m.id) && feitasSet.has(m.id)) : [];
  const atividades = Math.min(ativFeitas.reduce((s, m) => s + m.cred * HORAS_POR_CREDITO, 0), at ? at.max : 0);
  const livreMaterias = (livres || []).reduce((s, m) => s + (m.cred || 0) * HORAS_POR_CREDITO, 0);
  const livre = livreMaterias + (at && at.comoLivre ? atividades : 0);
  const atividadesNaLista = at && !at.comoLivre ? atividades : 0;
  const alvo = carga || 0;
  // Proibido: nada de outro curso conta. Sem limite escrito: até a carga toda.
  const livreMax = regra.livre === "proibido" ? 0 : regra.livreMax != null ? regra.livreMax : alvo;
  const livreConta = Math.min(livre, livreMax);
  const rolMin = regra.rolMin != null ? regra.rolMin : regra.livreMax != null ? Math.max(0, alvo - regra.livreMax) : null;
  const total = rol + livreConta + atividadesNaLista;
  return {
    rol,
    atividades,
    livre,
    livreConta,
    livreMax,
    rolMin,
    alvo,
    total,
    falta: Math.max(0, alvo - total),
    faltaRol: rolMin != null ? Math.max(0, rolMin - rol) : 0,
    passouLivre: livre > livreMax,
  };
}

// Catálogo de matérias de outros cursos: o database inteiro (os 20 currículos
// do CTC) + as matérias do MatrUFSC (a UFSC toda, um semestre). Sem repetir
// código; o que é do currículo do aluno fica de fora (aparece no outro bloco).
export function montarCatalogo(cursos, matrufsc, idsDoCurso) {
  const fora = idsDoCurso instanceof Set ? idsDoCurso : new Set(idsDoCurso || []);
  const vistos = new Set();
  const out = [];
  const incluir = (id, nome, cred) => {
    if (!id || fora.has(id) || vistos.has(id) || !(cred > 0)) return;
    vistos.add(id);
    out.push({ id, nome, cred });
  };
  for (const curso of Object.values(cursos || {}))
    for (const d of curso.disciplinas || []) incluir(d.id, d.nome, d.cred);
  for (const d of matrufsc || []) incluir(d.id, d.nome, d.cred);
  return out;
}

// Resultado da busca do cartão, nos dois blocos da tela:
//   daLista: optativas do currículo (e matéria de fora que é EQUIVALENTE a uma
//            delas ou a uma obrigatória, marcada como "vale pela X": marcar guarda
//            o código de fora, e a do currículo fica cumprida por equivalência,
//            sem contar como horas de optativa de outro curso)
//   outros:  matérias de outros cursos (contam como livre)
// db: o currículo como a tela mostra (sem as gêmeas antigas, que viram "de fora")
export function buscarOptativas({ consulta, db, classif, catalogo, feitas, livres, max = 5 }) {
  const texto = (consulta || "").trim();
  if (!texto) return { daLista: [], outros: [] };
  const feitasSet = feitas instanceof Set ? feitas : new Set(feitas || []);
  const livresIds = new Set((livres || []).map((l) => l.id));
  const daLista = filtrarBusca(
    classif.escolhas.filter((m) => !feitasSet.has(m.id)),
    texto,
    (m) => [m.id, m.nome]
  ).slice(0, max).map((m) => ({ ...m, marca: m.id }));
  const indice = indiceDoCurriculo(db);
  const idsEscolhas = new Set(classif.escolhas.map((m) => m.id));
  const porId = Object.fromEntries((db || []).map((m) => [m.id, m]));
  const valeNaLista = (id) => idsEscolhas.has(id) || (porId[id] && porId[id].tipo === "obrigatoria");
  const candidatos = filtrarBusca(
    (catalogo || []).filter((m) => !livresIds.has(m.id)),
    texto,
    (m) => [m.id, m.nome]
  );
  const outros = [];
  for (const m of candidatos) {
    const rel = indice[m.id];
    if (rel && rel.tipo === "equivalente" && rel.junto.length === 0 && valeNaLista(rel.vale.id)) {
      // Equivale a uma matéria do currículo: entra no bloco de cima
      const alvo = porId[rel.vale.id];
      if (!feitasSet.has(rel.vale.id) && daLista.length < max && !daLista.some((x) => x.marca === rel.vale.id))
        daLista.push({ ...m, marca: rel.vale.id, valePela: { ...rel.vale, obrigatoria: alvo.tipo === "obrigatoria", fase: alvo.fase } });
    } else if (outros.length < max) outros.push(m);
  }
  return { daLista, outros };
}

// Matéria informada à mão (não achada em lugar nenhum)
export function livreManual(nome, horas, agora = Date.now()) {
  const cred = Math.round((Number(horas) || 0) / HORAS_POR_CREDITO);
  return { id: `LIVRE-${agora}`, nome: (nome || "").trim() || "Matéria de outro curso", cred, manual: true };
}

// "Outros requisitos": estágio e TCC são obrigatórias das fases (o aluno marca
// lá, aqui só aparecem); as atividades da seção de optativas viram uma lista
// marcável, por grupo.
const RE_ESTAGIO = /est[aá]gio/i;
const RE_TCC = /\btcc\b|trabalho de conclus|projeto final|projeto de fim de curso/i;

// db: o currículo das contas (equivalencias.js → contagem), em que o estágio de
// caminhos ("1 longo ou 2 curtos") é UM item, ID_ESTAGIO. Em Elétrica ele é
// obrigatório da 9ª fase; em Eletrônica está na seção de optativas, e sai das
// atividades para virar o estágio do curso.
export function requisitosDoCurso(db, classif) {
  const obrig = (db || []).filter((m) => m.tipo === "obrigatoria" && m.fase > 0);
  const estagioDeCaminhos = (db || []).find((m) => m.id === ID_ESTAGIO);
  const doEstagio = new Set(estagioDeCaminhos ? estagioDeCaminhos.ids : []);
  const grupos = [];
  const porNome = {};
  for (const m of classif.atividades.filter((x) => !doEstagio.has(x.id))) {
    const nome = /extens/i.test(m.rol || "") ? "Extensão" : /est[aá]gio/i.test(m.rol || "") ? "Estágio (outras formas)" : "Atividades complementares";
    if (!porNome[nome]) {
      porNome[nome] = { nome, materias: [] };
      grupos.push(porNome[nome]);
    }
    porNome[nome].materias.push(m);
  }
  const estagio = obrig.filter((m) => RE_ESTAGIO.test(m.nome));
  if (estagioDeCaminhos && !estagio.includes(estagioDeCaminhos)) estagio.push(estagioDeCaminhos);
  return {
    estagio,
    tcc: obrig.filter((m) => RE_TCC.test(m.nome) && !RE_ESTAGIO.test(m.nome)),
    atividades: grupos,
  };
}

// Livres guardadas no navegador: ufsc_<curso>_livres
export function lerLivres(cursoKey, ls = typeof localStorage !== "undefined" ? localStorage : null) {
  try {
    const v = JSON.parse(ls.getItem(`ufsc_${cursoKey}_livres`));
    return Array.isArray(v) ? v.filter((x) => x && x.id && x.nome) : [];
  } catch {
    return [];
  }
}
