// --- ARQUIVO: src/sugestao.js ---
// Lógica pura da "sugestão inteligente de matérias" (botão da aba Planejar).
// Sem React e sem acesso direto a rede/localStorage: tudo entra por parâmetro,
// para o módulo ser testável isoladamente (scripts/teste_sugestao.js).
// O App.js orquestra (fetch do MatrUFSC, estado, render) e chama estas funções.

// ---------------------------------------------------------------------------
// PESOS DO SCORE (constantes nomeadas, fáceis de tunar)
// ---------------------------------------------------------------------------
// Por matéria NÃO concluída que tem a candidata como pré-requisito direto
export const PESO_DESTRAVA_DIRETO = 3;
// Por descendente indireto (recursivo) não concluído
export const PESO_DESTRAVA_INDIRETO = 1;
// Por fase de atraso: max(0, faseEstimada - fase da matéria)
export const PESO_ATRASO_FASE = 2;
// Bônus fixo para matéria obrigatória
export const PESO_OBRIGATORIA = 2;

// ---------------------------------------------------------------------------
// CRÉDITOS ESPERADOS POR SEMESTRE (Esp) — data-driven por curso
// ---------------------------------------------------------------------------
// O "Esp" alimenta a previsão de conclusão, o tooltip "Mín/Esp/Máx" e o alvo do
// greedy da sugestão. Antes era 18 fixo, mas nenhum curso tem essa média real
// (vão de ~20 a ~26 cr/fase) — por isso a previsão inflava. Aqui o ritmo ideal
// sai do próprio currículo:
//   Esp = ceil((créditos obrigatórios totais + créditos-alvo de optativas) / nº de fases)
// - credObrigTotal: soma de `cred` das disciplinas obrigatórias do curso;
// - credOptAlvo: ceil(cargaOptativas / 18) — MESMA fórmula do `restante` no
//   App.js (18h = 1 crédito), para não divergir de semântica;
// - nFases: maior `fase` entre as obrigatórias (cursos têm 8, 9 ou 10 fases —
//   não é hardcode de 10).
// Fallback 18 se o curso não tiver dados (db vazio / sem fases).
export function espCredDoCurso(db, limites) {
  if (!db || db.length === 0) return 18;
  let credObrigTotal = 0;
  let nFases = 0;
  db.forEach((m) => {
    if (m.tipo !== "obrigatoria") return;
    credObrigTotal += m.cred || 0;
    if (m.fase > nFases) nFases = m.fase;
  });
  if (nFases === 0) return 18;
  const credOptAlvo = Math.ceil((limites?.cargaOptativas || 0) / 18);
  return Math.ceil((credObrigTotal + credOptAlvo) / nFases);
}

// ---------------------------------------------------------------------------
// HORÁRIOS (mesmo modelo da aba Grade — src/Grade.js)
// ---------------------------------------------------------------------------
export const SLOTS = [
  "0730", "0820", "0910", "1010", "1100",
  "1330", "1420", "1510", "1620", "1710",
  "1830", "1920", "2020", "2110",
];

// "3.1010-2 / SALA" -> células ["3-1010", "3-1100"] (dia-slot ocupados).
// Formato inválido/desconhecido -> [] (não bloqueia nada).
export function parseHorarioCelulas(str) {
  const m = /^(\d)\.(\d{4})-(\d+)(?:\s*\/\s*(.+))?$/.exec(str || "");
  if (!m) return [];
  const inicio = SLOTS.indexOf(m[2]);
  if (inicio === -1) return [];
  return SLOTS.slice(inicio, inicio + parseInt(m[3], 10)).map(
    (s) => `${m[1]}-${s}`
  );
}

// O MatrUFSC já publicou dois formatos de disciplina no JSON:
//   antigo (até meados de 2026): [codigo, ?, nome, turmas]
//   atual  (visto em dez/2026):  [codigo, nome, turmas]
// Esta função lê os dois e devolve { codigo, nome, turmas }, sem as turmas
// canceladas (status "Cancelada" na posição 10 da turma, só no formato atual).
// Fonte única de leitura: Grade.js e extrairTurmas usam ela.
export function lerDisciplinaMatrufsc(disc) {
  if (!Array.isArray(disc) || typeof disc[0] !== "string") return null;
  const posTurmas = Array.isArray(disc[2]) ? 2 : 3;
  const nome = posTurmas === 2 ? disc[1] : disc[2];
  const turmas = (Array.isArray(disc[posTurmas]) ? disc[posTurmas] : []).filter(
    (t) => Array.isArray(t) && t[10] !== "Cancelada"
  );
  return { codigo: disc[0], nome: typeof nome === "string" ? nome : "", turmas };
}

// Alarme contra nova mudança de formato: um JSON com disciplinas mas sem
// NENHUMA turma lida significa que não entendemos o formato. Quem chama deve
// tratar como falha (mensagem de erro), e não como "sem turmas no semestre".
export function formatoMatrufscValido(json) {
  const discs = (json && json.disciplinas) || [];
  if (discs.length === 0) return false;
  return discs.some((d) => {
    const lida = lerDisciplinaMatrufsc(d);
    return lida && lida.turmas.length > 0;
  });
}

// JSON do MatrUFSC -> mapa { CODIGO: [{ id, celulas, vagas… }] }, só dos códigos
// de interesse (Set; `{ has: () => true }` = todos). Turma sem horário (ex.: EAD)
// fica com celulas [] = compatível com tudo. As vagas (06/12/2026) são as do
// Grade.js, para o motor da sugestão usar a mesma regra (conflitos.js → turmaAtiva).
export function extrairTurmas(json, codigos) {
  const out = {};
  for (const disc of (json && json.disciplinas) || []) {
    const lida = lerDisciplinaMatrufsc(disc);
    if (!lida) continue;
    const codigo = lida.codigo;
    if (!codigos.has(codigo)) continue;
    if (!out[codigo]) out[codigo] = [];
    for (const t of lida.turmas) {
      out[codigo].push({
        id: t[0],
        celulas: (t[7] || []).flatMap(parseHorarioCelulas),
        vagasTotal: t[2],
        matriculados: t[3],
        vagasLivres: t[5],
      });
    }
  }
  return out;
}

// Matéria sem turma no semestre que tem equivalente com turma (04/12/2026):
// a sugestão usa as turmas da equivalente ("pela INE5421"). Para duas que
// juntas valem por uma (INE5412 + INE5424), as "turmas" são as combinações de
// uma turma de cada, sem choque entre elas (no máximo 50).
// alternativasDe(id) → grupos de códigos (equivalencias.js → equivalentesComTurma).
// Devolve { turmas: mapa com as matérias cobertas, pela: { id: [códigos] } }.
export function turmasPelasEquivalentes(turmasPorCodigo, ids, alternativasDe) {
  if (!turmasPorCodigo) return { turmas: turmasPorCodigo, pela: {} };
  const turmas = { ...turmasPorCodigo };
  const pela = {};
  for (const id of ids) {
    if ((turmas[id] || []).length > 0) continue;
    const grupo = (alternativasDe(id) || []).find((g) => g.every((c) => (turmasPorCodigo[c] || []).length > 0));
    if (!grupo) continue;
    let combinadas = [{ id: "", celulas: [] }];
    for (const c of grupo) {
      const prox = [];
      for (const base of combinadas)
        for (const t of turmasPorCodigo[c]) {
          if (t.celulas.some((x) => base.celulas.includes(x))) continue;
          if (prox.length < 50) prox.push({ id: base.id ? `${base.id}+${t.id}` : t.id, celulas: [...base.celulas, ...t.celulas] });
        }
      combinadas = prox;
    }
    if (combinadas.length === 0) continue;
    turmas[id] = combinadas;
    pela[id] = [...grupo];
  }
  return { turmas, pela };
}

// Existe ao menos UM par de turmas (uma de cada matéria) sem choque de célula?
// Se não existe, as duas matérias são 100% incompatíveis neste semestre.
export function turmasCompativeis(turmasA, turmasB) {
  return turmasA.some((a) => {
    const ocup = new Set(a.celulas);
    return turmasB.some((b) => !b.celulas.some((c) => ocup.has(c)));
  });
}

// ---------------------------------------------------------------------------
// SCORE
// ---------------------------------------------------------------------------
// Fase estimada do aluno: a MAIOR fase em que ele já concluiu a maioria (>50%)
// das obrigatórias daquela fase. Mínimo 1 (calouro). Optativas (fase 0) ficam
// de fora da conta.
export function faseEstimada(db, doneSet) {
  const porFase = {};
  db.forEach((m) => {
    if (m.tipo !== "obrigatoria" || !(m.fase >= 1)) return;
    if (!porFase[m.fase]) porFase[m.fase] = { total: 0, feitas: 0 };
    porFase[m.fase].total++;
    if (doneSet.has(m.id)) porFase[m.fase].feitas++;
  });
  let est = 1;
  Object.keys(porFase).forEach((f) => {
    const { total, feitas } = porFase[f];
    if (feitas > total / 2 && Number(f) > est) est = Number(f);
  });
  return est;
}

// Score de UMA matéria disponível. `tree` é o mesmo grafo do App.js
// (tree[r] = matérias que citam r como pré-requisito). "Concluída" segue a
// semântica do app: id presente no done (o Set já vem resolvido de lá).
export function pontuar(materia, tree, doneSet, faseEst) {
  // Filhos diretos: quem cita a matéria em algum grupo do req
  const diretosAll = new Set(tree[materia.id] || []);
  // Descendentes recursivos (sem repetir e sem contar a própria matéria)
  const desc = new Set();
  const walk = (id) => {
    (tree[id] || []).forEach((c) => {
      if (!desc.has(c)) {
        desc.add(c);
        walk(c);
      }
    });
  };
  walk(materia.id);

  const destravaDiretos = [...diretosAll].filter((id) => !doneSet.has(id)).length;
  // Indireto: descendente que não é filho direto (direto tem prioridade,
  // mesmo critério do preview de hover do App.js)
  const destravaIndiretos = [...desc].filter(
    (id) => !diretosAll.has(id) && id !== materia.id && !doneSet.has(id)
  ).length;
  // Atraso só faz sentido para matéria de fase (optativa = fase 0, sem atraso)
  const atraso = materia.fase >= 1 ? Math.max(0, faseEst - materia.fase) : 0;

  const score =
    destravaDiretos * PESO_DESTRAVA_DIRETO +
    destravaIndiretos * PESO_DESTRAVA_INDIRETO +
    atraso * PESO_ATRASO_FASE +
    (materia.tipo === "obrigatoria" ? PESO_OBRIGATORIA : 0);

  return { score, destravaDiretos, destravaIndiretos, atraso };
}

// Ranqueia as matérias disponíveis por score (desempate: fase menor primeiro —
// optativa/fase 0 por último —, depois código, para o resultado ser estável).
export function ranquearDisponiveis(db, tree, doneSet, idsDisponiveis, faseEst) {
  const disp = new Set(idsDisponiveis);
  return db
    .filter((m) => disp.has(m.id))
    .map((m) => ({
      id: m.id,
      cred: m.cred,
      fase: m.fase,
      ...pontuar(m, tree, doneSet, faseEst),
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        (a.fase || 99) - (b.fase || 99) ||
        a.id.localeCompare(b.id)
    );
}

// ---------------------------------------------------------------------------
// SELEÇÃO (greedy)
// ---------------------------------------------------------------------------
// Complementa o plano existente: parte de credPlan e vai adicionando a
// disponível de maior score até credPlan + sugeridos >= espCred (para na
// primeira que atinge/ultrapassa). Com turmasPorCodigo (checagem de horários
// ativa), pula quem não tem turma no semestre e quem é 100% incompatível com
// o plano ou com as já escolhidas — registrando o motivo (transparência).
// turmasPorCodigo === null => fetch falhou: seleciona só pelo score.
export function selecionarSugestoes({
  ranqueadas,
  credPlan,
  espCred,
  planIds = [],
  turmasPorCodigo = null,
}) {
  const sugeridas = [];
  const cortadas = [];
  const semTurmas = [];
  let credSugeridos = 0;

  if (credPlan >= espCred)
    return { sugeridas, cortadas, semTurmas, credSugeridos, jaCompleto: true };

  const checagem = turmasPorCodigo != null;
  // Âncoras: matérias já planejadas COM turmas conhecidas (sem turmas não dá
  // para checar — não bloqueiam ninguém)
  const ancoras = checagem
    ? planIds.filter((id) => (turmasPorCodigo[id] || []).length > 0)
    : [];

  for (const cand of ranqueadas) {
    if (checagem) {
      const turmas = turmasPorCodigo[cand.id] || [];
      if (turmas.length === 0) {
        semTurmas.push(cand.id);
        continue;
      }
      const contra = [...ancoras, ...sugeridas.map((s) => s.id)].find(
        (outro) => !turmasCompativeis(turmas, turmasPorCodigo[outro])
      );
      if (contra) {
        cortadas.push({ id: cand.id, conflitaCom: contra });
        continue;
      }
    }
    sugeridas.push(cand);
    credSugeridos += cand.cred;
    if (credPlan + credSugeridos >= espCred) break;
  }

  return { sugeridas, cortadas, semTurmas, credSugeridos, jaCompleto: false };
}

// Motivo curto exibido no card sugerido. Ex.: "destrava 8 · fase 2".
export function montarMotivo(cand) {
  const partes = [];
  const n = cand.destravaDiretos + cand.destravaIndiretos;
  if (n > 0) partes.push(`destrava ${n}`);
  if (cand.atraso > 0) partes.push(`fase ${cand.fase}`);
  return partes.length > 0 ? partes.join(" · ") : "completa os créditos";
}

// ---------------------------------------------------------------------------
// SEMESTRE/CAMPUS DA CHECAGEM
// ---------------------------------------------------------------------------
// Descobre o semestre/campus que o usuário já usa na aba Grade:
// 1º as chaves de prefs (`ufsc_<curso>_grade_<sem>_<campus>`, fica com o
// semestre mais novo); 2º o snapshot (que guarda o campus por extenso).
// `ls` é um objeto tipo localStorage (length/key/getItem) — injetado para
// permitir teste sem navegador. Retorna { semestre, campus } (null = não sei;
// o App.js cai no default da Grade: último semestre do index.json + FLO).
const NOME_PARA_CAMPUS = {
  "Florianópolis": "FLO",
  Joinville: "JOI",
  Curitibanos: "CBS",
  "Araranguá": "ARA",
  Blumenau: "BLN",
};

export function inferirSemestreCampus(cursoKey, ls) {
  const re = new RegExp(`^ufsc_${cursoKey}_grade_(\\d{5})_([A-Z]{3})$`);
  let melhor = null;
  for (let i = 0; i < ls.length; i++) {
    const m = re.exec(ls.key(i) || "");
    if (m && (!melhor || m[1] > melhor.semestre))
      melhor = { semestre: m[1], campus: m[2] };
  }
  if (melhor) return melhor;
  try {
    const snap = JSON.parse(ls.getItem(`ufsc_${cursoKey}_grade_snapshot`));
    if (snap && snap.semestre) {
      const campus =
        NOME_PARA_CAMPUS[snap.campus] ||
        (/^[A-Z]{3}$/.test(snap.campus || "") ? snap.campus : null);
      return { semestre: String(snap.semestre), campus };
    }
  } catch (e) {
    // snapshot ausente/corrompido: segue para o default
  }
  return { semestre: null, campus: null };
}
