// --- ARQUIVO: src/trocarMateria.js ---
// "Trocar de matéria" no modo "só os conflitos" da Grade (Entrega 3, Etapa 2,
// 07/12/2026; rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln).
// Nome diferente de ConfirmarTroca.js (a tela) de propósito: no Windows,
// arquivos que só mudam a maiúscula colidem.
//
// QUEM SAI (opção C do Gabriel, 07/12): entre as matérias de um grupo em
// conflito, sai o lado que soma MENOS importância e que, saindo, resolve o
// grupo. Ex.: X bate com Y e com Z, e Y e Z cabem juntas: compara a importância
// de X com a de Y + Z. Empate: sai o lado com menos matérias; depois, a mais de
// baixo na lista (regra do Gabriel, 06/12). Compromisso nunca sai.
// Importância = a pontuação da sugestão (src/sugestao.js → pontuar), que o App
// calcula para as matérias do plano; matéria de fora do currículo vale 0.
//
// QUEM ENTRA: o motor único da sugestão (src/motorSugestao.js), com a grade sem
// as que saem, até repor os créditos, sem passar do máximo do curso e sem
// entrar mais matérias do que saem ("troque X e Y por W e Z", ideia original do
// Gabriel). A janela diz se os créditos do semestre mudam.
//
// Lógica pura, sem React.
import { cabemJuntas, juntarE, textoCelulas, textoVagas } from "./conflitos";
import { montarSugestao } from "./motorSugestao";

// Acima disso o número de combinações de quem sai explode: tira uma por vez
const LIMITE_EXATO = 12;

const contarBits = (x) => {
  let n = 0;
  for (let v = x; v; v &= v - 1) n++;
  return n;
};

// a sai antes de b? (menos importância → menos matérias → as mais de baixo)
function melhorSaida(a, b, pos) {
  if (a.soma !== b.soma) return a.soma < b.soma;
  if (a.saem.length !== b.saem.length) return a.saem.length < b.saem.length;
  const pa = a.saem.map(pos).sort((x, y) => y - x);
  const pb = b.saem.map(pos).sort((x, y) => y - x);
  for (let i = 0; i < pa.length; i++) if (pa[i] !== pb[i]) return pa[i] > pb[i];
  return false;
}

// Quem sai de UM grupo em conflito.
//   membros: códigos do grupo (de analisarConflitos); todas: matérias por código
//   (formato de conflitos.js); fora: códigos fora de qualquer conflito (ficam);
//   importancia(codigo) → número; ordem: códigos na ordem da lista.
// Devolve { saem: [códigos, na ordem da lista], soma } ou null (nada resolve).
export function quemSai({ membros, todas, fora = [], importancia = () => 0, ordem = [], ehCompromisso = () => false }) {
  const pos = (c) => {
    const i = ordem.indexOf(c);
    return i === -1 ? 1e6 : i;
  };
  const peso = (c) => Math.max(0, Number(importancia(c)) || 0);
  const fixas = [...fora, ...membros.filter((c) => ehCompromisso(c))].map((c) => todas[c]).filter(Boolean);
  const removiveis = membros.filter((c) => !ehCompromisso(c) && todas[c]);
  if (removiveis.length === 0) return null;
  const resolve = (ficam) => cabemJuntas([...fixas, ...ficam.map((c) => todas[c])]);
  const resultado = (saem) => ({ saem: [...saem].sort((a, b) => pos(a) - pos(b)), soma: saem.reduce((s, c) => s + peso(c), 0) });

  if (removiveis.length > LIMITE_EXATO) {
    // Grupo enorme (não acontece na prática): tira a menos importante até caber
    const ordenadas = [...removiveis].sort((a, b) => peso(a) - peso(b) || pos(b) - pos(a));
    const saem = [];
    for (const c of ordenadas) {
      saem.push(c);
      if (resolve(removiveis.filter((x) => !saem.includes(x)))) return resultado(saem);
    }
    return null;
  }

  const n = removiveis.length;
  const mascaras = [];
  for (let m = 1; m < 1 << n; m++) mascaras.push(m);
  mascaras.sort((a, b) => contarBits(a) - contarBits(b) || a - b);
  const resolvem = [];
  let melhor = null;
  for (const m of mascaras) {
    // Quem contém uma saída que já resolve nunca é melhor (tira mais e pesa igual ou mais)
    if (resolvem.some((v) => (m & v) === v)) continue;
    const saem = removiveis.filter((_, i) => m & (1 << i));
    const ficam = removiveis.filter((_, i) => !(m & (1 << i)));
    if (!resolve(ficam)) continue;
    resolvem.push(m);
    const cand = resultado(saem);
    if (!melhor || melhorSaida(cand, melhor, pos)) melhor = cand;
  }
  return melhor;
}

// Os horários (grupos) da matéria que entra e que cabem na grade da troca, com
// as turmas e as vagas: "Turma 05215 · ter 13:30 · 30 livres".
function turmasQueCabem(materia, base) {
  const out = [];
  for (const g of materia.grupos) {
    if (!cabemJuntas([...base, { codigo: materia.codigo, grupos: [g] }])) continue;
    const onde = textoCelulas(g.celulas);
    const turmas = g.ativas && g.ativas.length > 0 ? g.ativas : [];
    if (turmas.length === 0) out.push({ id: null, onde, vagas: null });
    else for (const t of turmas) out.push({ id: t.id, onde, vagas: textoVagas(t).texto });
  }
  return out;
}

// Uma troca para cada grupo em conflito que nenhuma outra turma resolve.
//   analise: de analisarConflitos; todas: matérias por código; saidas: de
//   outraTurmaResolve (um por grupo); importancia(codigo); ordem; ehCompromisso.
//   Motor: ranqueadas, materiaDe, alternativasDe, jaNaGrade (plano + grade +
//   sugeridas esperando "Manter"), credAtual (créditos da grade), credDe(codigo),
//   maxCred.
// Devolve uma lista do tamanho de analise.grupos: null (grupo com outra turma,
// ou sem ninguém para sair) ou { saem: [{ codigo, cred }], entram: [{ id, cred,
// fase, tipo, pela, turmas }], credAntes, credDepois }. Sem ninguém que caiba,
// `entram` vem vazio (a tela fica no "tire pelo ×").
export function montarTrocas({
  analise,
  todas,
  saidas = [],
  importancia = () => 0,
  ordem = [],
  ehCompromisso = () => false,
  ranqueadas = [],
  materiaDe,
  alternativasDe = () => [],
  jaNaGrade = new Set(),
  credAtual = 0,
  credDe = () => 0,
  maxCred = 31,
  maxOpcoes = 1,
  opcaoDe = () => 0,
}) {
  if (!analise) return [];
  // Obrigatórias primeiro (11/12/2026): trocar uma obrigatória por uma optativa
  // de outra área, quando há obrigatória que cabe, parecia aleatório ao Gabriel.
  // A ordem dentro de cada bloco continua a da importância.
  const ehObrig = (r) => Number(r.fase) >= 1;
  const ordenadas = [...ranqueadas.filter(ehObrig), ...ranqueadas.filter((r) => !ehObrig(r))];
  const fora = analise.fora.map((c) => todas[c]).filter(Boolean);
  const decisoes = analise.grupos.map((g) =>
    quemSai({ membros: g.membros, todas, fora: analise.fora, importancia, ordem, ehCompromisso })
  );
  // Como cada grupo fica depois de resolvido (para a que entra numa troca não
  // bater com as outras): grupo com outra turma → com a turma que resolve;
  // senão → sem as que saem.
  const ficaDo = (i) => {
    const g = analise.grupos[i];
    const sol = saidas[i] && saidas[i].solucao;
    if (sol) {
      return g.membros.map((c) => {
        const m = todas[c];
        if (c !== sol.codigo || !m || !m.gruposTodos) return m;
        const extra = m.gruposTodos.find((x) => x.turmas.some((t) => t.id === sol.turma));
        return extra ? { ...m, grupos: [...m.grupos, extra] } : m;
      }).filter(Boolean);
    }
    const d = decisoes[i];
    return g.membros.filter((c) => !d || !d.saem.includes(c)).map((c) => todas[c]).filter(Boolean);
  };

  const propostas = new Set();
  const trocas = [];
  analise.grupos.forEach((g, i) => {
    const d = decisoes[i];
    if ((saidas[i] && saidas[i].solucao) || !d) {
      trocas.push(null);
      return;
    }
    // A grade da troca: fora + este grupo sem as que saem + os outros grupos já
    // resolvidos (se couberem juntos) + as que entram nas trocas anteriores
    let base = [...fora, ...ficaDo(i)];
    analise.grupos.forEach((_, j) => {
      if (j === i) return;
      const outro = ficaDo(j);
      if (cabemJuntas([...base, ...outro])) base = [...base, ...outro];
    });
    trocas.forEach((t) => {
      if (!t) return;
      const ms = t.entram.map((e) => e.materia).filter(Boolean);
      if (ms.length > 0 && cabemJuntas([...base, ...ms])) base = [...base, ...ms];
    });

    const saem = d.saem.map((c) => ({ codigo: c, cred: credDe(c) || 0 }));
    const credSaem = saem.reduce((s, x) => s + x.cred, 0);
    const credSemElas = credAtual - credSaem;
    // As opções de troca ("‹ Opção 1 de 4 ›", 11/12/2026): cada uma sem as
    // matérias das anteriores, até maxOpcoes. Uma por uma: nunca entram mais
    // matérias do que saem (o semestre fica perto dos créditos de antes, e a
    // janela diz quanto muda).
    const opcoes = [];
    const vistas = [];
    for (let k = 0; k < maxOpcoes; k++) {
      const r = montarSugestao({
        ranqueadas: ordenadas,
        credAtual: credSemElas,
        espCred: Math.max(credAtual, credSemElas + 1), // repõe os créditos que saem
        base,
        materiaDe,
        alternativasDe,
        jaNaGrade: new Set([...jaNaGrade, ...d.saem, ...propostas, ...vistas]),
        maxCred,
        extraAcima: 0,
      });
      const op = r.sugeridas.slice(0, d.saem.length);
      if (op.length === 0) break;
      opcoes.push(op);
      op.forEach((x) => vistas.push(x.id));
    }
    const opcao = Math.max(0, Math.min(Number(opcaoDe(g)) || 0, opcoes.length - 1));
    const escolhidas = opcoes[opcao] || [];
    let acc = base;
    const entram = escolhidas.map((s) => {
      const turmas = s.pela ? [] : turmasQueCabem(s.materia, acc);
      acc = [...acc, s.materia];
      propostas.add(s.id);
      return { id: s.id, cred: s.cred, fase: s.fase, pela: s.pela || null, turmas, materia: s.materia };
    });
    trocas.push({
      saem,
      entram,
      credAntes: credAtual,
      credDepois: credSemElas + entram.reduce((x, e) => x + e.cred, 0),
      opcao, // a opção na tela (0 = a primeira)
      opcoes: opcoes.length, // quantas opções há (até maxOpcoes)
    });
  });
  return trocas;
}

// --- Textos ------------------------------------------------------------------
const aDe = (c, nomeDe) => `a ${c} · ${nomeDe(c)}`;

// "da sua 5ª fase" / "optativa"
export function textoFase(e) {
  return e.fase >= 1 ? `da sua ${e.fase}ª fase` : "optativa";
}

// A caixa do grupo: "tirar a EMC5506 · Laboratório… e pôr a EPS5229 · Organização
// Industrial (3 cr, da sua 5ª fase), que cabe na grade."
export function textoCaixaTroca(troca, nomeDe = (c) => c) {
  const sai = juntarE(troca.saem.map((x) => aDe(x.codigo, nomeDe)));
  const umaSo = troca.entram.length === 1;
  const entra = juntarE(troca.entram.map((e) => aDe(e.id, nomeDe)));
  const detalhe = umaSo
    ? `${troca.entram[0].cred} cr, ${textoFase(troca.entram[0])}`
    : `${troca.entram.reduce((s, e) => s + e.cred, 0)} cr`;
  return { sai, entra, detalhe, cabe: umaSo ? "que cabe na grade" : "que cabem na grade" };
}

// A linha de turma de quem entra, na janela "Trocar de matéria?"
export function textoTurmasEntrada(e) {
  if (e.pela) return `Pela equivalente ${e.pela.join(" + ")}, que tem turma.`;
  const ts = e.turmas || [];
  if (ts.length === 0) return "";
  if (ts.length === 1) {
    const t = ts[0];
    return [t.id ? `Turma ${t.id}` : null, t.onde, t.vagas].filter(Boolean).join(" · ");
  }
  const ondes = [...new Set(ts.map((t) => t.onde))];
  const lista = ondes.length > 3 ? `${ondes.slice(0, 3).join(", ")}…` : juntarE(ondes);
  return `${ts.length} turmas cabem na sua grade (${lista}).`;
}

// "O semestre continua com 20 créditos." / "O semestre passa de 20 para 21 créditos."
export function textoCreditosTroca(troca) {
  if (troca.credDepois === troca.credAntes) return `O semestre continua com ${troca.credAntes} créditos.`;
  return `O semestre passa de ${troca.credAntes} para ${troca.credDepois} créditos.`;
}

// --- Recomendação de quem sai (11/12/2026) -----------------------------------
// O modo conflitos sempre diz QUAL tirar (antes dizia "tire uma das três", e no
// caso de uma matéria que bate com duas só tirar ela resolvia: teste do Gabriel).
//   grupo: de analisarConflitos; saem: códigos que saem (quemSai);
//   importancia(codigo); ehCompromisso.
// Devolve { frase, porque }.
export function textoRecomendacao({ grupo, saem, importancia = () => 0, ehCompromisso = () => false }) {
  const materias = grupo.membros.filter((c) => !ehCompromisso(c));
  const comps = grupo.membros.filter((c) => ehCompromisso(c));
  const quem = juntarE(saem.map((c) => `a ${c}`));
  const frase =
    saem.length === 1
      ? `Para caber, ${quem} vai ter que ficar para o próximo semestre.`
      : `Para caber, ${quem} vão ter que ficar para o próximo semestre.`;
  const peso = (c) => Number(importancia(c)) || 0;
  const ficam = materias.filter((c) => !saem.includes(c));
  const pesaMenos = saem.reduce((x, c) => x + peso(c), 0) < ficam.reduce((x, c) => x + peso(c), 0);
  let porque = "";
  if (comps.length > 0) {
    porque = ""; // a tela já diz, embaixo, que o compromisso pode ser editado
  } else if (grupo.tipo === "juntas") {
    const tres = materias.length === 3;
    const menor = tres && saem.length === 1 && ficam.every((c) => peso(saem[0]) < peso(c));
    porque = `Duas a duas elas cabem, mas não ${tres ? "as três" : "todas"} juntas. ${
      menor ? "Das três, é a que menos atrasa o seu curso." : "É a saída que menos atrasa o seu curso."
    }`;
  } else if (saem.length === 1) {
    const pares = grupo.pares || [];
    const doHub = pares.filter((p) => p.a === saem[0] || p.b === saem[0]).length;
    if (pares.length > 1 && doHub === pares.length) {
      const n = NUMERAIS[pares.length] || pares.length;
      porque = `Tirando só ela, os ${n} choques somem. Tirar outra resolveria só um deles.`;
    } else if (materias.length === 2) {
      porque = pesaMenos
        ? "Das duas, é a que menos atrasa o seu curso."
        : "As duas pesam igual no seu curso: sugerimos a que está mais abaixo na sua lista.";
    } else porque = "É a saída que menos atrasa o seu curso.";
  } else {
    // Opção C do Gabriel: a do meio pesa mais que as outras juntas
    porque = `${ficam.length === 1 ? `A ${ficam[0]}` : "As que ficam"} ${
      ficam.length === 1 ? "pesa" : "pesam"
    } mais no seu curso do que as outras juntas.`;
  }
  return { frase, porque };
}
const NUMERAIS = { 2: "dois", 3: "três", 4: "quatro", 5: "cinco" };
