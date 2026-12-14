// recomecar.js — "Recomeçar do zero" (revisão do celular, etapa 4, 13/12/2026).
//
// Apaga só o curso atual: histórico, optativas de outros cursos, plano, grade
// (turmas, compromissos fixos, favoritas, de todo semestre e campus), o resumo
// do Relatório e os avisos já vistos desse curso. Tudo isso fica nas chaves
// `ufsc_<curso>_…` do localStorage.
// Ficam (opção A do Gabriel, 13/12): as preferências de horário
// (`plangrad_pref_horario`, valem para qualquer curso), a escolha do curso
// (`plangrad_curso`) e os outros cursos.
//
// O Relatório ("Limpar dados") usa a mesma limpeza.

const prefixo = (curso) => `ufsc_${curso}_`;

function chavesDoCurso(storage, curso) {
  const p = prefixo(curso);
  const chaves = [];
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (k && k.startsWith(p)) chaves.push(k);
  }
  return chaves;
}

function lerJson(storage, chave) {
  try {
    return JSON.parse(storage.getItem(chave));
  } catch (e) {
    return null;
  }
}

const tamanho = (v) => (Array.isArray(v) ? v.length : 0);

// O que vai ser apagado, para a confirmação listar
export function resumoDoCurso(storage, curso) {
  const p = prefixo(curso);
  const r = { feitas: 0, noPlano: 0, grade: false, compromissos: 0, favoritas: 0 };
  try {
    r.feitas = tamanho(lerJson(storage, `${p}done`)) + tamanho(lerJson(storage, `${p}livres`));
    // As optativas de outros cursos postas no plano já estão no `plan`
    // (o `plano_extras` só guarda o nome e os créditos delas)
    r.noPlano = tamanho(lerJson(storage, `${p}plan`));
    const compromissos = new Set();
    for (const k of chavesDoCurso(storage, curso)) {
      if (!/_grade_\d{5}_[A-Z]{3}$/.test(k)) continue;
      const prefs = lerJson(storage, k) || {};
      const escolheu =
        tamanho(prefs.turmasDesmarcadas) + tamanho(prefs.turmasForcadas) + tamanho(prefs.extras) + tamanho(prefs.excluidas) > 0 ||
        (prefs.trocas && Object.keys(prefs.trocas).length > 0);
      if (escolheu) r.grade = true;
      // O mesmo compromisso repetido em outro semestre conta uma vez
      (Array.isArray(prefs.compromissos) ? prefs.compromissos : []).forEach((c) =>
        compromissos.add(JSON.stringify([c && c.nome, c && c.dias, c && c.inicio, c && c.fim]))
      );
      r.favoritas += tamanho(prefs.favoritas);
    }
    r.compromissos = compromissos.size;
    if (storage.getItem(`${p}grade_snapshot`)) r.grade = true;
  } catch (e) {
    // localStorage bloqueado: a confirmação fica só com o texto geral
  }
  return r;
}

export function apagarCurso(storage, curso) {
  try {
    chavesDoCurso(storage, curso).forEach((k) => storage.removeItem(k));
  } catch (e) {
    // localStorage bloqueado: não há o que apagar
  }
}

// Linhas da confirmação ("Isso apaga o que está salvo neste navegador para X:")
export function linhasDoResumo(r) {
  const pl = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  const linhas = [];
  if (r.feitas > 0) linhas.push(`${pl(r.feitas, "matéria marcada", "matérias marcadas")} no Histórico`);
  if (r.noPlano > 0) linhas.push(`o plano com ${pl(r.noPlano, "matéria", "matérias")}`);
  if (r.grade) linhas.push("a grade e as turmas escolhidas");
  if (r.compromissos > 0) linhas.push(r.compromissos === 1 ? "o compromisso fixo da Grade" : `os ${r.compromissos} compromissos fixos da Grade`);
  if (r.favoritas > 0) linhas.push(r.favoritas === 1 ? "a combinação favorita" : `as ${r.favoritas} combinações favoritas`);
  return linhas;
}
