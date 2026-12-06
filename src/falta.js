// falta.js — "o que falta para se formar", lógica pura (sem React).
// Uma conta só para a faixa "Falta:" (todas as abas), a seção do Relatório e
// o PDF/.txt, para os números nunca divergirem. As optativas vêm da mesma
// contagem do cartão do Histórico (optativas.js).
// db: o currículo das contas (equivalencias.js → contagem: cada vaga uma vez, o
// estágio de caminhos como um item só); feitas: o que está cumprido (avaliarFeitas → ok).
import { HORAS_POR_CREDITO, requisitosDoCurso } from "./optativas";

export function oQueFalta({ db, feitas, classif, contagemOpt }) {
  const feitasSet = feitas instanceof Set ? feitas : new Set(feitas || []);
  const obrig = (db || []).filter((m) => m.tipo === "obrigatoria" && m.fase > 0);
  const faltam = obrig.filter((m) => !feitasSet.has(m.id));
  const porFase = [];
  for (const m of faltam) {
    const grupo = porFase.find((g) => g.fase === m.fase);
    if (grupo) grupo.materias.push(m);
    else porFase.push({ fase: m.fase, materias: [m] });
  }
  porFase.sort((a, b) => a.fase - b.fase);

  const credObrig = obrig.reduce((s, m) => s + m.cred, 0);
  const credObrigFalta = faltam.reduce((s, m) => s + m.cred, 0);
  const alvoOpt = contagemOpt.alvo || 0;
  const optFalta = Math.max(contagemOpt.falta, contagemOpt.faltaRol);
  // Progresso em créditos: obrigatórias + optativas (atividades não entram: o
  // site não sabe as horas exigidas de cada uma)
  const credTotal = credObrig + alvoOpt / HORAS_POR_CREDITO;
  const credFeito = credObrig - credObrigFalta + (alvoOpt - Math.min(alvoOpt, optFalta)) / HORAS_POR_CREDITO;
  const pct = credTotal > 0 ? Math.floor((credFeito / credTotal) * 100) : 0;

  const req = requisitosDoCurso(db, classif);
  const situacao = (itens) => ({
    itens: itens.map((m) => ({ id: m.id, nome: m.nome, fase: m.fase, feito: feitasSet.has(m.id) })),
    pendentes: itens.filter((m) => !feitasSet.has(m.id)).length,
  });
  const estagio = situacao(req.estagio);
  const tcc = situacao(req.tcc);
  const fasesDe = (s) => [...new Set(s.itens.filter((i) => !i.feito && i.fase > 0).map((i) => i.fase))].sort((a, b) => a - b);
  const fasesEstagioTcc = [...new Set([...fasesDe(estagio), ...fasesDe(tcc)])].sort((a, b) => a - b);

  return {
    pct: Math.max(0, Math.min(100, pct)),
    obrigatorias: { faltam: faltam.length, creditos: credObrigFalta, total: obrig.length, porFase },
    optativas: { falta: optFalta, alvo: alvoOpt, total: contagemOpt.total },
    estagio,
    tcc,
    fasesEstagioTcc,
    atividades: req.atividades.map((g) => ({
      nome: g.nome,
      total: g.materias.length,
      marcadas: g.materias.filter((m) => feitasSet.has(m.id)).length,
    })),
    tudoCalculadoFeito: faltam.length === 0 && optFalta === 0,
  };
}

// "8ª a 10ª fase", "9ª fase", "8ª e 10ª fases"
export function textoFases(fases) {
  if (!fases.length) return "";
  if (fases.length === 1) return `${fases[0]}ª fase`;
  const contiguas = fases.every((f, i) => i === 0 || f === fases[i - 1] + 1);
  if (contiguas) return `${fases[0]}ª a ${fases[fases.length - 1]}ª fase`;
  return `${fases.slice(0, -1).map((f) => `${f}ª`).join(", ")} e ${fases[fases.length - 1]}ª fases`;
}

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

// Texto curto da faixa: "28 obrigatórias · 306h de optativas · estágio e TCC"
export function textoFaixa(f) {
  if (f.tudoCalculadoFeito) return "Obrigatórias e optativas completas ✓";
  const partes = [];
  if (f.obrigatorias.faltam > 0) partes.push(plural(f.obrigatorias.faltam, "obrigatória", "obrigatórias"));
  if (f.optativas.falta > 0) partes.push(`${f.optativas.falta}h de optativas`);
  const estagio = f.estagio.pendentes > 0;
  const tcc = f.tcc.pendentes > 0;
  if (estagio && tcc) partes.push("estágio e TCC");
  else if (estagio) partes.push("estágio");
  else if (tcc) partes.push("TCC");
  return partes.join(" · ");
}

// Linhas do resumo (painel da faixa, Relatório, PDF e .txt).
// destino: para onde levar o aluno no Histórico ao tocar na linha.
export function linhasResumo(f, tipica = 54) {
  const linhas = [];
  const ob = f.obrigatorias;
  linhas.push({
    chave: "obrigatorias",
    titulo: ob.faltam > 0 ? plural(ob.faltam, "obrigatória", "obrigatórias") : "Obrigatórias",
    detalhe: ob.faltam > 0 ? plural(ob.creditos, "crédito", "créditos") : "completas ✓",
    feito: ob.faltam === 0,
    destino: "historico",
  });
  const op = f.optativas;
  if (op.alvo > 0)
    linhas.push({
      chave: "optativas",
      titulo: op.falta > 0 ? `${op.falta}h de optativas` : "Optativas",
      detalhe: op.falta > 0 ? `umas ${Math.ceil(op.falta / tipica)} matérias` : "completas ✓",
      feito: op.falta === 0,
      destino: "optativas",
    });
  const total = f.estagio.itens.length + f.tcc.itens.length;
  if (total > 0) {
    const pend = f.estagio.pendentes + f.tcc.pendentes;
    const nomes = [f.estagio.itens.length && "Estágio", f.tcc.itens.length && "TCC"].filter(Boolean).join(" e ");
    linhas.push({
      chave: "estagio_tcc",
      titulo: nomes,
      detalhe: pend > 0 ? textoFases(f.fasesEstagioTcc) || "ainda não" : "feitos ✓",
      feito: pend === 0,
      destino: "requisitos",
    });
  }
  if (f.atividades.length > 0) {
    const marcadas = f.atividades.reduce((s, g) => s + g.marcadas, 0);
    linhas.push({
      chave: "atividades",
      titulo: f.atividades.map((g) => g.nome.toLowerCase()).join(" e ").replace(/^./, (c) => c.toUpperCase()),
      detalhe: marcadas > 0 ? `${plural(marcadas, "marcada", "marcadas")}; confira as horas` : "você marca",
      feito: false,
      destino: "requisitos",
    });
  }
  return linhas;
}
