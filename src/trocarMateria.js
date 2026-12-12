// --- ARQUIVO: src/trocarMateria.js ---
// "Trocar de matéria" no modo "só os conflitos" da Grade (Entrega 3, Etapa 2,
// 07/12/2026; rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln).
// Nome diferente de ConfirmarTroca.js (a tela) de propósito: no Windows,
// arquivos que só mudam a maiúscula colidem.
//
// QUEM SAI: primeiro, a saída que faz o aluno SE FORMAR PRIMEIRO (regra do
// Gabriel, 12/12: semestres que faltam pela conta de formatura.js, opção 3).
// Empate na formatura: o lado que soma MENOS importância e que, saindo, resolve
// o grupo (opção C do Gabriel, 07/12). Ex.: X bate com Y e com Z, e Y e Z cabem
// juntas: compara a importância de X com a de Y + Z. Empate: sai o lado com
// menos matérias; depois, a mais de baixo na lista (regra do Gabriel, 06/12).
// Compromisso nunca sai.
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
import { textoSemestres } from "./formatura";

// Acima disso o número de combinações de quem sai explode: tira uma por vez
const LIMITE_EXATO = 12;

const contarBits = (x) => {
  let n = 0;
  for (let v = x; v; v &= v - 1) n++;
  return n;
};

// a sai antes de b? (forma antes → menos importância → menos matérias → as mais de baixo)
function melhorSaida(a, b, pos) {
  if (a.semestres !== b.semestres) return a.semestres < b.semestres;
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
//   importancia(codigo) → número; ordem: códigos na ordem da lista;
//   semestres(saem) → semestres até formar sem essas matérias no plano
//   (opcional; sem ela, a formatura empata e vale só a importância).
// Devolve { saem: [códigos, na ordem da lista], soma, semestres, base,
// alternativas } ou null (nada resolve). base = semestres sem tirar nada;
// alternativas = todas as saídas mínimas que resolvem (a escolhida inclusive),
// com os semestres de cada uma, para a tela explicar a escolha.
export function quemSai({ membros, todas, fora = [], importancia = () => 0, ordem = [], ehCompromisso = () => false, semestres = null }) {
  const pos = (c) => {
    const i = ordem.indexOf(c);
    return i === -1 ? 1e6 : i;
  };
  const peso = (c) => Math.max(0, Number(importancia(c)) || 0);
  const fixas = [...fora, ...membros.filter((c) => ehCompromisso(c))].map((c) => todas[c]).filter(Boolean);
  const removiveis = membros.filter((c) => !ehCompromisso(c) && todas[c]);
  if (removiveis.length === 0) return null;
  const resolve = (ficam) => cabemJuntas([...fixas, ...ficam.map((c) => todas[c])]);
  const semDe = (saem) => (semestres ? Number(semestres(saem)) || 0 : 0);
  const resultado = (saem) => ({
    saem: [...saem].sort((a, b) => pos(a) - pos(b)),
    soma: saem.reduce((s, c) => s + peso(c), 0),
    semestres: semDe(saem),
  });
  const base = semestres ? semDe([]) : null;
  const final = (melhor, alternativas) => (melhor ? { ...melhor, base, alternativas } : null);

  if (removiveis.length > LIMITE_EXATO) {
    // Grupo enorme (não acontece na prática): tira a menos importante até caber
    const ordenadas = [...removiveis].sort((a, b) => peso(a) - peso(b) || pos(b) - pos(a));
    const saem = [];
    for (const c of ordenadas) {
      saem.push(c);
      if (resolve(removiveis.filter((x) => !saem.includes(x)))) {
        const r = resultado(saem);
        return final(r, [r]);
      }
    }
    return null;
  }

  const n = removiveis.length;
  const mascaras = [];
  for (let m = 1; m < 1 << n; m++) mascaras.push(m);
  mascaras.sort((a, b) => contarBits(a) - contarBits(b) || a - b);
  const resolvem = [];
  const alternativas = [];
  let melhor = null;
  for (const m of mascaras) {
    // Quem contém uma saída que já resolve nunca é melhor: tira mais, pesa igual
    // ou mais e nunca adianta a formatura
    if (resolvem.some((v) => (m & v) === v)) continue;
    const saem = removiveis.filter((_, i) => m & (1 << i));
    const ficam = removiveis.filter((_, i) => !(m & (1 << i)));
    if (!resolve(ficam)) continue;
    resolvem.push(m);
    const cand = resultado(saem);
    alternativas.push(cand);
    if (!melhor || melhorSaida(cand, melhor, pos)) melhor = cand;
  }
  return final(melhor, alternativas);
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
  semestres = null,
}) {
  if (!analise) return [];
  // Obrigatórias primeiro (11/12/2026): trocar uma obrigatória por uma optativa
  // de outra área, quando há obrigatória que cabe, parecia aleatório ao Gabriel.
  // A ordem dentro de cada bloco continua a da importância.
  const ehObrig = (r) => Number(r.fase) >= 1;
  const ordenadas = [...ranqueadas.filter(ehObrig), ...ranqueadas.filter((r) => !ehObrig(r))];
  const fora = analise.fora.map((c) => todas[c]).filter(Boolean);
  const decisoes = analise.grupos.map((g) =>
    quemSai({ membros: g.membros, todas, fora: analise.fora, importancia, ordem, ehCompromisso, semestres })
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
      decisao: d, // de quemSai: semestres, base e alternativas (o porquê na tela)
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

// --- Recomendação de quem sai (11/12/2026; formatura em 12/12) ---------------
// O modo conflitos sempre diz QUAL tirar (antes dizia "tire uma das três", e no
// caso de uma matéria que bate com duas só tirar ela resolvia: teste do Gabriel).
//   grupo: de analisarConflitos; saem: códigos que saem (quemSai);
//   importancia(codigo); ehCompromisso; decisao: o resultado de quemSai com
//   `semestres` (opcional). Com ela, o porquê fala da formatura, sem número
//   solto (opção B do Gabriel, 12/12): "Tirando a X, sua formatura não atrasa.
//   Tirar a Y atrasaria 1 semestre." Quando a formatura empata, diz isso e o
//   desempate (peso, depois a ordem da lista).
// Devolve { frase, porque }.
export function textoRecomendacao({ grupo, saem, importancia = () => 0, ehCompromisso = () => false, decisao = null }) {
  const materias = grupo.membros.filter((c) => !ehCompromisso(c));
  const comps = grupo.membros.filter((c) => ehCompromisso(c));
  const quem = juntarE(saem.map((c) => `a ${c}`));
  const frase =
    saem.length === 1
      ? `Para caber, ${quem} vai ter que ficar para o próximo semestre.`
      : `Para caber, ${quem} vão ter que ficar para o próximo semestre.`;
  if (comps.length > 0) return { frase, porque: "" }; // a tela já diz, embaixo, que o compromisso pode ser editado

  const peso = (c) => Number(importancia(c)) || 0;
  const ficam = materias.filter((c) => !saem.includes(c));
  const pesaMenos = saem.reduce((x, c) => x + peso(c), 0) < ficam.reduce((x, c) => x + peso(c), 0);
  const pares = grupo.pares || [];
  const hub = saem.length === 1 && pares.length > 1 && pares.filter((p) => p.a === saem[0] || p.b === saem[0]).length === pares.length;
  const tres = materias.length === 3;
  const juntas = grupo.tipo === "juntas" ? `Duas a duas elas cabem, mas não ${tres ? "as três" : "todas"} juntas.` : "";

  const form = decisao && decisao.base != null && Array.isArray(decisao.alternativas) ? decisao : null;
  if (!form) {
    // Sem a conta da formatura: o texto de 11/12, pela importância
    let porque = "";
    if (grupo.tipo === "juntas") {
      const menor = tres && saem.length === 1 && ficam.every((c) => peso(saem[0]) < peso(c));
      porque = `${juntas} ${menor ? "Das três, é a que menos atrasa o seu curso." : "É a saída que menos atrasa o seu curso."}`;
    } else if (hub) {
      const n = NUMERAIS[pares.length] || pares.length;
      porque = `Tirando só ela, os ${n} choques somem. Tirar outra resolveria só um deles.`;
    } else if (saem.length === 1) {
      porque =
        materias.length === 2
          ? pesaMenos
            ? "Das duas, é a que menos atrasa o seu curso."
            : "As duas pesam igual no seu curso: sugerimos a que está mais abaixo na sua lista."
          : "É a saída que menos atrasa o seu curso.";
    } else porque = textoOpcaoC(ficam);
    return { frase, porque };
  }

  // Com a conta da formatura: só a diferença entre as saídas, nunca o número solto
  const chave = (xs) => [...xs].sort().join("+");
  const atraso = (a) => Math.max(0, a.semestres - form.base);
  const outras = form.alternativas.filter((a) => chave(a.saem) !== chave(form.saem));
  const piores = outras.filter((a) => a.semestres > form.semestres);
  const nEsc = atraso(form);
  const tirando = `Tirando ${quem}`;

  if (piores.length > 0) {
    // Diferença em relação à escolhida (opção B): "não atrasa" / "atrasa menos"
    const primeira = nEsc === 0 ? `${tirando}, sua formatura não atrasa.` : `${tirando}, sua formatura atrasa menos.`;
    let segunda;
    if (piores.length === 1) {
      const p = piores[0];
      const quemP = juntarE(p.saem.map((c) => `a ${c}`));
      const dif = p.semestres - form.semestres;
      segunda = nEsc === 0 ? `Tirar ${quemP} atrasaria ${textoSemestres(dif)}.` : `Tirar ${quemP} atrasaria ${textoSemestres(dif)} a mais.`;
    } else if (piores.length === outras.length) {
      segunda = nEsc === 0 ? "Tirar outra atrasaria a sua formatura." : "Tirar outra atrasaria ainda mais.";
    } else {
      const lista = piores.map((p) => juntarE(p.saem.map((c) => `a ${c}`)));
      segunda = `Tirar ${lista.slice(0, -1).join(", ")} ou ${lista[lista.length - 1]} atrasaria a sua formatura.`;
    }
    return { frase, porque: [juntas, primeira, segunda].filter(Boolean).join(" ") };
  }

  // A formatura empata entre as saídas: diz isso e o desempate. Sem "atrasa N
  // semestres" quando todas atrasam igual: costuma ser só o arredondamento dos
  // créditos (o aluno compensa até o máximo do curso) e assustaria à toa.
  const empate =
    outras.length === 0
      ? nEsc === 0
        ? "Sua formatura não atrasa."
        : ""
      : nEsc === 0
        ? materias.length === 2
          ? "Tirar qualquer uma das duas não atrasa a sua formatura."
          : "Nenhuma das saídas atrasa a sua formatura."
        : materias.length === 2
          ? "Para a sua formatura, tirar qualquer uma das duas dá no mesmo."
          : "Para a sua formatura, as saídas dão no mesmo.";
  let desempate = "";
  if (outras.length === 0) desempate = "";
  else if (hub) {
    const n = NUMERAIS[pares.length] || pares.length;
    desempate = `Tirando só ela, os ${n} choques somem.`;
  } else if (saem.length === 1 && materias.length === 2) {
    desempate = pesaMenos ? "Das duas, é a que pesa menos no seu curso." : "As duas pesam igual: sugerimos a que está mais abaixo na sua lista.";
  } else if (saem.length === 1) {
    const menor = ficam.every((c) => peso(saem[0]) < peso(c));
    desempate = menor ? `Das ${tres ? "três" : "outras"}, é a que pesa menos no seu curso.` : "Sugerimos a que está mais abaixo na sua lista.";
  } else desempate = textoOpcaoC(ficam);
  return { frase, porque: [juntas, empate, desempate].filter(Boolean).join(" ") };
}

// Opção C do Gabriel: a do meio pesa mais que as outras juntas
function textoOpcaoC(ficam) {
  return `${ficam.length === 1 ? `A ${ficam[0]}` : "As que ficam"} ${ficam.length === 1 ? "pesa" : "pesam"} mais no seu curso do que as outras juntas.`;
}
const NUMERAIS = { 2: "dois", 3: "três", 4: "quatro", 5: "cinco" };
