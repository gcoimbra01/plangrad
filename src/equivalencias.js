// equivalencias.js — equivalências e "vagas" do currículo, lógica pura (sem React).
// Decidido com o Gabriel em 04/12/2026 (rascunho: https://claude.ai/artifact/7t6tonRLCjnxQTHsC7sJdS).
//
// O que resolve:
// 1. Matéria substituída que o PDF lista duas vezes (Automação: DAS5332 e
//    EAS5332, as duas obrigatórias da 3ª fase, a nova "equivale" à antiga).
//    São GÊMEAS: a tela mostra só a oficial, com "Equivalente (DAS5332)", e a
//    vaga conta uma vez só (obrigatórias, "Falta", Esp, previsão).
// 2. Matéria cumprida por equivalência: se o aluno marcou (ou importou, ou
//    escolheu na gaveta das optativas) um código que vale por uma matéria do
//    currículo, ela fica cumprida, e a tela diz por qual código, em negrito.
//    O que fica salvo em ufsc_<curso>_done é o código que o aluno fez (pode
//    estar fora do currículo); o "cumprida" é sempre calculado aqui.
// 3. Pré-requisito nos dois sentidos: antes só valia o "reverso" (fez a nova,
//    vale pela antiga). Agora também fez a antiga, vale pela nova (Eletrônica:
//    quem fez a EEL7013 destrava a EEL7093, que pede a EEL7091).
// 4. Estágio com caminhos (Elétrica e Eletrônica: 1 longo OU 2 curtos), lido de
//    curso.regras.estagio (scripts/regras_curriculos.js). Conta como uma vaga.
//
// Formas de equivalência (DNF, igual ao pré-requisito): [["A"], ["B", "C"]] =
// A sozinha, ou B e C juntas, valem pela matéria.

export const ID_ESTAGIO = "__estagio";

const linkar = (mapa, a, b) => {
  if (!mapa[a]) mapa[a] = new Set();
  mapa[a].add(b);
};

// Análise estática do currículo (não depende do que o aluno marcou).
//   visiveis: o que a tela mostra (sem as gêmeas antigas; pré-requisito que cita a
//             antiga passa a citar a oficial, para o mapa e o preview baterem)
//   contagem: para as contas (sem as gêmeas e com o estágio de caminhos como UMA vaga)
//   gemeaDe:  { antiga: oficial } · gemeas: { oficial: [antigas] }
//   estagio:  { ids, caminhos: [{ ids, nome }], rotulo, cred, fase, tipo, rol } | null
export function analisarCurriculo(db, regras) {
  const lista = Array.isArray(db) ? db : [];
  const porId = Object.fromEntries(lista.map((m) => [m.id, m]));
  const ordem = Object.fromEntries(lista.map((m, i) => [m.id, i]));

  // Ligações 1:1 dentro do currículo, nos dois sentidos
  const internas = {};
  for (const m of lista)
    for (const g of m.equivalentes || [])
      if (g.length === 1 && g[0] !== m.id && porId[g[0]]) {
        linkar(internas, m.id, g[0]);
        linkar(internas, g[0], m.id);
      }

  // Gêmeas: as duas só têm uma à outra como equivalente 1:1 no currículo, têm
  // os mesmos créditos e pelo menos uma é obrigatória (é uma VAGA que o PDF
  // lista duas vezes). Fora disso não esconde nada:
  // - a EEL7610 de Eletrônica vale por qualquer uma de 7 optativas: elas são
  //   matérias de verdade, não a mesma vaga;
  // - par de optativas (Automação EAS5341 de 2 créditos ≡ DAS5341 de 4;
  //   Produção Civil EPS7067, em inglês, ≡ EPS7045): as duas seguem na lista,
  //   porque optativa conta pelas horas do que o aluno fez;
  // - créditos diferentes (Química: Cálculo 3 de 4 créditos ≡ H Cálculo III de 6).
  const gemeaDe = {};
  const gemeas = {};
  const listaDe = (a, b) => (porId[a].equivalentes || []).some((g) => g.length === 1 && g[0] === b);
  const ob = (x) => porId[x].tipo === "obrigatoria";
  for (const m of lista) {
    const ligadas = internas[m.id];
    if (!ligadas || ligadas.size !== 1 || gemeaDe[m.id]) continue;
    const [outra] = ligadas;
    if (internas[outra].size !== 1 || gemeaDe[outra] || gemeas[outra]) continue;
    if (!ob(m.id) && !ob(outra)) continue;
    if ((porId[m.id].cred || 0) !== (porId[outra].cred || 0)) continue;
    // Oficial: obrigatória ganha de optativa; depois a que cita a outra (a nova)
    let oficial;
    if (ob(m.id) !== ob(outra)) oficial = ob(m.id) ? m.id : outra;
    else if (listaDe(m.id, outra) !== listaDe(outra, m.id)) oficial = listaDe(m.id, outra) ? m.id : outra;
    else oficial = ordem[m.id] < ordem[outra] ? m.id : outra;
    const antiga = oficial === m.id ? outra : m.id;
    gemeaDe[antiga] = oficial;
    gemeas[oficial] = [...(gemeas[oficial] || []), antiga];
  }

  const trocar = (codigo) => gemeaDe[codigo] || codigo;
  const visiveis = lista
    .filter((m) => !gemeaDe[m.id])
    .map((m) =>
      (m.req || []).some((g) => g.some((c) => gemeaDe[c]))
        ? { ...m, req: m.req.map((g) => [...new Set(g.map(trocar))]) }
        : m
    );

  // Estágio de caminhos
  let estagio = null;
  const regra = regras && regras.estagio;
  if (regra && Array.isArray(regra.caminhos) && regra.caminhos.every((c) => c.ids.every((id) => porId[id] && !gemeaDe[id]))) {
    const ids = [...new Set(regra.caminhos.flatMap((c) => c.ids))];
    const credDe = (c) => c.ids.reduce((s, id) => s + (porId[id].cred || 0), 0);
    const primeiro = porId[ids[0]];
    estagio = {
      ids,
      caminhos: regra.caminhos.map((c) => ({ ids: [...c.ids], nome: c.nome })),
      rotulo: regra.rotulo || "um dos caminhos",
      cred: Math.min(...regra.caminhos.map(credDe)),
      fase: Math.max(...ids.map((id) => porId[id].fase || 0)),
      tipo: primeiro.tipo,
      rol: primeiro.rol,
    };
  }

  const contagem = estagio
    ? [
        ...visiveis.filter((m) => !estagio.ids.includes(m.id)),
        {
          id: ID_ESTAGIO,
          nome: `Estágio (${estagio.rotulo})`,
          cred: estagio.cred,
          req: [],
          reqHoras: 0,
          equivalentes: [],
          tipo: estagio.tipo,
          fase: estagio.fase,
          rol: estagio.rol,
          ids: estagio.ids,
        },
      ]
    : visiveis;

  return { porId, visiveis, contagem, gemeaDe, gemeas, estagio };
}

// O que está cumprido, a partir do que o aluno marcou (`feitas` = códigos salvos).
//   ok:         Set de códigos do currículo cumpridos (direto ou por equivalência),
//               mais ID_ESTAGIO quando um caminho do estágio está completo
//   por:        { id: [códigos] } — cumprida por equivalência (não marcada direto)
//   consumidas: optativas usadas para cumprir uma obrigatória (não contam como horas de optativa)
//   consumidaPor: { optativa: obrigatória } — para a gaveta dizer "conta pela EEL7610"
//   naoPrecisa: { id: "o Longo" } — estágio de outro caminho, que já não precisa
//   estagio:    { feito, caminho, faltam: [ids do caminho mais adiantado], outros } | null
export function avaliarFeitas(analise, feitas) {
  const { porId, visiveis, gemeaDe, estagio } = analise;
  const marcadas = new Set(Array.isArray(feitas) ? feitas : []);
  const ok = new Set();
  const por = {};
  const consumidas = new Set();
  const consumidaPor = {};

  for (const c of marcadas) if (porId[c]) ok.add(c);
  // Gêmea antiga marcada: a oficial fica cumprida por ela
  for (const [antiga, oficial] of Object.entries(gemeaDe))
    if (marcadas.has(antiga) && !marcadas.has(oficial)) {
      ok.add(oficial);
      por[oficial] = [antiga];
    }
  // Para a frente: um grupo de equivalentes todo marcado cumpre a matéria.
  // - Obrigatória: vale por código de fora do currículo ou por optativa da
  //   lista, que então deixa de contar como optativa (Eletrônica: EEL7610 pela EPS5211).
  // - Optativa: só por código de fora do currículo (as DAS59xx antigas de
  //   Automação viram as EAS59xx). Optativa da lista por optativa da lista
  //   contaria a mesma hora duas vezes.
  const naLista = new Set(visiveis.map((m) => m.id));
  const serve = (m, c) => {
    if (!marcadas.has(c) || consumidas.has(c)) return false;
    if (!naLista.has(c)) return true;
    return m.tipo === "obrigatoria" && porId[c].tipo !== "obrigatoria";
  };
  for (const m of visiveis) {
    if (ok.has(m.id)) continue;
    const grupo = (m.equivalentes || []).find((g) => g.length > 0 && g.every((c) => serve(m, c)));
    if (!grupo) continue;
    ok.add(m.id);
    por[m.id] = [...grupo];
    if (m.tipo === "obrigatoria")
      grupo.forEach((c) => {
        if (porId[c] && porId[c].tipo !== "obrigatoria") {
          consumidas.add(c);
          consumidaPor[c] = m.id;
        }
      });
  }

  // Estágio: um caminho completo cumpre a vaga; os outros "não precisam"
  const naoPrecisa = {};
  let est = null;
  if (estagio) {
    const progresso = estagio.caminhos.map((c) => c.ids.filter((id) => ok.has(id)).length / c.ids.length);
    const feito = progresso.findIndex((p) => p === 1);
    if (feito >= 0) {
      ok.add(ID_ESTAGIO);
      const nome = estagio.caminhos[feito].nome;
      estagio.ids.forEach((id) => {
        if (!ok.has(id) && !estagio.caminhos[feito].ids.includes(id)) naoPrecisa[id] = nome;
      });
    }
    // Caminho mais adiantado (empate: o primeiro, que é o de uma matéria só)
    let melhor = 0;
    progresso.forEach((p, i) => {
      if (p > progresso[melhor]) melhor = i;
    });
    est = {
      feito: feito >= 0,
      caminho: feito >= 0 ? feito : null,
      melhor,
      faltam: estagio.caminhos[melhor].ids.filter((id) => !ok.has(id)),
      comecou: progresso.some((p) => p > 0),
    };
  }

  // Pré-requisito: código cumprido, marcado, ou coberto por uma matéria
  // cumprida que o tem como equivalente (o "reverso" de antes)
  const reverso = new Set();
  for (const id of ok) {
    const m = porId[id];
    if (m) (m.equivalentes || []).flat().forEach((c) => reverso.add(c));
  }
  for (const [antiga, oficial] of Object.entries(gemeaDe)) if (ok.has(oficial)) reverso.add(antiga);
  const codigoOk = (c) => ok.has(c) || marcadas.has(c) || reverso.has(c);

  return { ok, por, consumidas, consumidaPor, naoPrecisa, estagio: est, codigoOk, marcadas };
}

// Etiqueta do cartão: "Equivalente (DAS5332)". Em negrito (forte) quando a
// matéria foi cumprida pela equivalente; normal quando é só a gêmea escondida
// (para nada sumir em silêncio). Matéria com equivalência só no PDF, sem gêmea
// e não cumprida por ela, não ganha etiqueta (seriam ~640 cartões a mais).
export function rotuloEquivalente(analise, cumpridas, id) {
  const usados = cumpridas.por[id];
  if (usados) return { texto: `Equivalente (${usados.join(" + ")})`, forte: true };
  const gemeas = analise.gemeas[id];
  if (gemeas) return { texto: `Equivalente (${gemeas.join(", ")})`, forte: false };
  return null;
}

// Códigos a tirar do que está salvo para a matéria deixar de estar cumprida:
// ela mesma, as gêmeas antigas e os códigos que a cumpriram por equivalência.
export function codigosParaDesmarcar(analise, cumpridas, ids) {
  const out = new Set();
  for (const id of ids) {
    out.add(id);
    (analise.gemeas[id] || []).forEach((c) => out.add(c));
    (cumpridas.por[id] || []).forEach((c) => out.add(c));
  }
  return [...out];
}

// Clique num cartão do Histórico: desmarca o que está cumprido (direto ou por
// equivalência) e marca o que não está. Devolve a lista nova de códigos salvos.
export function alternarFeita(analise, cumpridas, feitas, id) {
  const lista = Array.isArray(feitas) ? feitas : [];
  if (cumpridas.ok.has(id)) {
    const tirar = new Set(codigosParaDesmarcar(analise, cumpridas, [id]));
    return lista.filter((c) => !tirar.has(c));
  }
  return lista.includes(id) ? lista : [...lista, id];
}

// Créditos cumpridos para o pré-requisito de horas: cada vaga uma vez só, e o
// estágio de caminhos pelo caminho mais adiantado (Curto I feito = 10 créditos).
export function creditosCumpridos(analise, cumpridas) {
  let total = 0;
  for (const m of analise.contagem) {
    if (m.id === ID_ESTAGIO) continue;
    if (cumpridas.ok.has(m.id)) total += m.cred || 0;
  }
  const est = analise.estagio;
  if (est) {
    const porCaminho = est.caminhos.map((c) =>
      c.ids.filter((id) => cumpridas.ok.has(id)).reduce((s, id) => s + (analise.porId[id].cred || 0), 0)
    );
    total += Math.min(est.cred, Math.max(0, ...porCaminho));
  }
  return total;
}

// Nome curto do estágio: "Estágio Curricular Curto II" → "Curto II"
const curto = (nome) => (nome || "").replace(/^est[aá]gio\s+curricular\s*/i, "").replace(/\s*\([^)]*\)\s*$/, "").trim() || nome;

// "✓ Estágio cumprido" · "Falta: 1 longo ou 2 curtos" · "Falta: Curto II (ou o Longo)"
export function situacaoEstagio(analise, cumpridas) {
  const est = analise.estagio;
  const sit = cumpridas.estagio;
  if (!est || !sit) return "";
  if (sit.feito) return "✓ Estágio cumprido";
  if (!sit.comecou) return `Falta: ${est.rotulo}`;
  const faltam = sit.faltam.map((id) => curto(analise.porId[id].nome)).join(" e ");
  const outros = est.caminhos.filter((_, i) => i !== sit.melhor).map((c) => c.nome).join(" ou ");
  return `Falta: ${faltam}${outros ? ` (ou ${outros})` : ""}`;
}

// Plano salvo antes das gêmeas: a antiga vira a oficial (a antiga não aparece mais)
export function planoSemGemeas(analise, plano) {
  return [...new Set((Array.isArray(plano) ? plano : []).map((id) => analise.gemeaDe[id] || id))];
}

// Matéria sem turma no semestre: equivalentes que TÊM turma (Grade e sugestão).
// turmasDe(codigo) → nº de turmas. Devolve os grupos que valem pela matéria
// (todas as matérias do grupo juntas), na ordem do PDF; depois a gêmea/o
// código que lista esta matéria como equivalente 1:1 no mesmo currículo.
// `semTurma`: os códigos equivalentes que existem mas também estão sem turma
// (para a Grade dizer "a equivalente (X) também não tem turma").
export function equivalentesComTurma(db, id, turmasDe) {
  const lista = Array.isArray(db) ? db : [];
  const m = lista.find((x) => x.id === id);
  const grupos = [];
  const visto = new Set();
  const por = (g) => {
    const chave = [...g].sort().join("+");
    if (visto.has(chave)) return;
    visto.add(chave);
    grupos.push([...g]);
  };
  for (const g of (m && m.equivalentes) || []) if (g.length > 0 && !g.includes(id)) por(g);
  for (const o of lista)
    if (o.id !== id && (o.equivalentes || []).some((g) => g.length === 1 && g[0] === id)) por([o.id]);
  const comTurma = grupos.filter((g) => g.every((c) => turmasDe(c) > 0));
  const semTurma = [...new Set(grupos.filter((g) => !g.every((c) => turmasDe(c) > 0)).flat())].filter((c) => !(turmasDe(c) > 0));
  return { grupos: comTurma, semTurma };
}
