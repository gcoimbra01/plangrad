// exemploTeste.js — atalho para os links de teste (14/12/2026).
//
// Abrir um link de teste com ?exemplo=aulas grava, neste navegador, um aluno
// INVENTADO de Mecânica 2025.1 com uma grade que tem blocos de 1, 2, 3 e 4
// aulas seguidas (turmas reais de 2027.1/FLO), para conferir a célula da
// semana no celular sem montar a grade à mão. Apaga só os dados de Mecânica
// 2025.1 deste navegador e tira o ?exemplo do endereço.
// Nunca roda no site oficial (ENDERECOS_OFICIAIS).
import { ambienteDe } from "./rastreio";

const EXEMPLOS = {
  aulas: {
    curso: "mec_novo",
    // 1ª fase quase toda feita, só para o Planejar não pedir o histórico
    feitas: ["EGR5213", "EMC5004", "EMC5092", "EMC5500", "FSC5101", "INE5201", "MTM3110"],
    // EMC5000: 1 aula (qui 11:00) · EMC5202: 2 + 2 · EMC5419: 3 (qua 07:30)
    // EMC5210: 4 (ter 14:20) · EMC5110: 2 (seg) + 1 (outro dia)
    plano: ["EMC5000", "EMC5202", "EMC5419", "EMC5210", "EMC5110"],
  },
};

export function aplicarExemplo(local, storage, historia) {
  const m = /[?&]exemplo=([a-z]+)/.exec(local.search || "");
  if (!m || !EXEMPLOS[m[1]]) return false;
  if (ambienteDe(local.hostname) === "producao") return false;
  const ex = EXEMPLOS[m[1]];
  try {
    const p = `ufsc_${ex.curso}_`;
    const chaves = [];
    for (let i = 0; i < storage.length; i++) if (storage.key(i).startsWith(p)) chaves.push(storage.key(i));
    chaves.forEach((k) => storage.removeItem(k));
    storage.setItem("plangrad_curso", JSON.stringify({ key: ex.curso, situacao: "ok", faixa: null }));
    storage.setItem(`${p}done`, JSON.stringify(ex.feitas));
    storage.setItem(`${p}plan`, JSON.stringify(ex.plano));
  } catch (e) {
    return false;
  }
  if (historia) {
    const resto = local.search.replace(/[?&]exemplo=[a-z]+/, "").replace(/^&/, "?");
    historia.replaceState(null, "", local.pathname + (resto === "?" ? "" : resto) + (local.hash || ""));
  }
  return true;
}
