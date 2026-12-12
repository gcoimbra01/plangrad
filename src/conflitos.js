// --- ARQUIVO: src/conflitos.js ---
// Conflitos de horário e turmas que não cabem na aba Grade (06/12/2026,
// rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln). Lógica pura,
// sem React: testada em scripts/teste_conflitos.js.
//
// Modelo (o mesmo do Grade.js): cada matéria tem `grupos` (horários com pelo
// menos uma turma ativa) e `gruposTodos` (todos os horários). Um grupo tem
// `celulas` ("dia-slot"), `horarios` e `turmas`. Uma combinação escolhe um
// grupo por matéria sem célula repetida.
//
// Decisões do Gabriel (06/12):
// - O texto é "Conflito com EMC5407 (ter 10:10)".
// - Três (ou mais) que cabem duas a duas mas não juntas viram um grupo só.
// - Turma lotada ou sem vagas oferecidas sai das combinações, a não ser que o
//   aluno marque ela mesmo assim (`turmasForcadas`).
// - Quando é preciso escolher quem fica de fora, sai a que está mais abaixo na
//   lista (a ordem é do aluno).
//
// Sem import (como sugestao.js e rastreio.js), para o teste rodar direto no node.

// Os mesmos horários de aula do Grade.js e do sugestao.js
const SLOTS = [
  "0730", "0820", "0910", "1010", "1100",
  "1330", "1420", "1510", "1620", "1710",
  "1830", "1920", "2020", "2110",
];

export const DIA_CURTO = { 2: "seg", 3: "ter", 4: "qua", 5: "qui", 6: "sex", 7: "sáb" };

const fmtHora = (h) => `${h.slice(0, 2)}:${h.slice(2)}`;

// "a", "a e b", "a, b e c"
export function juntarE(lista) {
  if (lista.length <= 1) return lista.join("");
  return `${lista.slice(0, -1).join(", ")} e ${lista[lista.length - 1]}`;
}

// ["3-1010","3-1100"] -> "ter 10:10"; ["2-0820","2-0910","4-0820","4-0910"] -> "seg e qua 08:20";
// ["3-1010","5-1330"] -> "ter 10:10 e qui 13:30". Cada bloco de aulas seguidas vira o horário de início.
export function textoCelulas(celulas) {
  const porDia = {};
  for (const c of celulas) {
    const [d, s] = c.split("-");
    const i = SLOTS.indexOf(s);
    if (i === -1) continue;
    (porDia[d] = porDia[d] || new Set()).add(i);
  }
  const inicios = []; // [dia, slot de início]
  Object.keys(porDia)
    .map(Number)
    .sort((a, b) => a - b)
    .forEach((d) => {
      const idx = [...porDia[d]].sort((a, b) => a - b);
      idx.forEach((i, k) => {
        if (k === 0 || idx[k - 1] !== i - 1) inicios.push([d, SLOTS[i]]);
      });
    });
  // Mesmo horário em vários dias: "seg e qua 08:20"
  const porHora = [];
  for (const [d, s] of inicios) {
    const g = porHora.find((x) => x.s === s);
    if (g) g.dias.push(d);
    else porHora.push({ s, dias: [d] });
  }
  return juntarE(porHora.map((g) => `${juntarE(g.dias.map((d) => DIA_CURTO[d] || d))} ${fmtHora(g.s)}`));
}

// --- Vagas -------------------------------------------------------------------
// 2027.1 em 05/12/2026: ninguém matriculado ainda; as turmas "sem vaga" eram as
// de 0 vagas oferecidas (muitas sem horário). Lotada de verdade só aparece
// durante e depois da matrícula (~20% das turmas em 2026.2).
export function situacaoVaga(t) {
  if (!(t.vagasTotal > 0)) return "semVagas";
  if (!(t.vagasLivres > 0)) return "lotada";
  return "ok";
}

export function textoVagas(t) {
  const sit = situacaoVaga(t);
  if (sit === "semVagas") return { texto: "0 vagas", tipo: "semVagas" };
  if (sit === "lotada") return { texto: "Lotada", tipo: "lotada" };
  if (!(t.matriculados > 0)) return { texto: `${t.vagasTotal} vagas`, tipo: "ok" };
  return { texto: `${t.vagasLivres} ${t.vagasLivres === 1 ? "livre" : "livres"}`, tipo: "ok" };
}

// Turma conta nas combinações? Lotada e sem vagas só se o aluno marcou mesmo assim.
export function turmaAtiva(codigo, t, prefs) {
  const k = `${codigo}|${t.id}`;
  if (situacaoVaga(t) !== "ok") return (prefs.turmasForcadas || []).includes(k);
  return !(prefs.turmasDesmarcadas || []).includes(k);
}

// --- Combinações ---------------------------------------------------------------
// Combinações sem conflito: um grupo de horário por matéria (backtracking; as
// matérias com menos opções vão primeiro).
export function gerarCombinacoes(materias, limite = 5000) {
  const res = [];
  const ordenadas = [...materias].sort((a, b) => a.grupos.length - b.grupos.length);
  const rec = (i, atual, ocupadas) => {
    if (res.length >= limite) return;
    if (i === ordenadas.length) {
      res.push([...atual]);
      return;
    }
    for (const g of ordenadas[i].grupos) {
      if (g.celulas.some((c) => ocupadas.has(c))) continue;
      const novaOcup = new Set(ocupadas);
      g.celulas.forEach((c) => novaOcup.add(c));
      atual.push({ codigo: ordenadas[i].codigo, grupo: g });
      rec(i + 1, atual, novaOcup);
      atual.pop();
    }
  };
  rec(0, [], new Set());
  return res;
}

export const cabemJuntas = (materias) => materias.length === 0 || gerarCombinacoes(materias, 1).length > 0;

export const sobrepoe = (ga, gb) => ga.celulas.filter((c) => gb.celulas.includes(c));

// Existe um par de horários (um de cada) que não se sobrepõe?
export function compativeis(a, b) {
  return a.grupos.some((ga) => b.grupos.some((gb) => sobrepoe(ga, gb).length === 0));
}

// O par de horários com a menor sobreposição (para dizer onde batem)
function piorPar(a, b) {
  let melhor = null;
  for (const ga of a.grupos)
    for (const gb of b.grupos) {
      const cel = sobrepoe(ga, gb);
      if (!melhor || cel.length < melhor.celulas.length) melhor = { ga, gb, celulas: cel };
    }
  return melhor;
}

const posicao = (ordem) => (c) => {
  const i = ordem.indexOf(c);
  return i === -1 ? 1e6 : i;
};

// Combinação para o Relatório quando não cabe tudo: vai encaixando na ordem da
// lista; a que não cabe fica de fora (sai a mais de baixo).
export function combinacaoParcial(ativas, ordem) {
  const pos = posicao(ordem);
  const lista = [...ativas].sort((a, b) => pos(a.codigo) - pos(b.codigo));
  const dentro = [];
  const fora = [];
  for (const m of lista) {
    if (cabemJuntas([...dentro, m])) dentro.push(m);
    else fora.push(m.codigo);
  }
  return { comb: gerarCombinacoes(dentro, 1)[0] || [], fora };
}

// Escolhe um horário para cada matéria do grupo em conflito: o mínimo de
// choque com as que estão fora do conflito, depois o mínimo entre elas.
function atribuir(membros, ocupadasFora) {
  let melhor = null;
  let tentativas = 0;
  const rec = (i, atual) => {
    if (tentativas > 4000) return;
    if (i === membros.length) {
      tentativas++;
      let fora = 0;
      let dentro = 0;
      const vistas = new Set();
      for (const { grupo } of atual)
        for (const c of grupo.celulas) {
          if (ocupadasFora.has(c)) fora++;
          if (vistas.has(c)) dentro++;
          vistas.add(c);
        }
      const custo = fora * 100 + dentro;
      if (!melhor || custo < melhor.custo) melhor = { custo, atual: [...atual] };
      return;
    }
    for (const g of membros[i].grupos) {
      atual.push({ codigo: membros[i].codigo, grupo: g });
      rec(i + 1, atual);
      atual.pop();
    }
  };
  rec(0, []);
  return melhor ? melhor.atual : [];
}

const NUMERAL = { 1: "a outra", 2: "as outras duas", 3: "as outras três", 4: "as outras quatro" };

// Análise do conflito quando não existe combinação com todas as matérias.
// ativas: matérias com pelo menos um horário ativo; ordem: códigos na ordem da lista.
// Devolve null quando tudo cabe. Senão:
//   grupos: [{ membros, tipo: "pares" | "juntas", titulo, onde, pares: [{a, b, onde}] }]
//   porMateria: { codigo: "EMC5407 (ter 10:10)" }   (o texto depois de "Conflito com")
//   resumo: ["EMC5361 × EMC5407 (ter 10:10)", ...]  total: nº de conflitos
//   fora: códigos fora do conflito; combFora: a combinação deles
//   atribuicao: [{ codigo, grupo }] dos que estão em conflito (para pintar a grade)
export function analisarConflitos(ativas, ordem = []) {
  if (ativas.length < 2 || cabemJuntas(ativas)) return null;
  const pos = posicao(ordem);
  const porPos = (a, b) => pos(a) - pos(b);
  const mapa = Object.fromEntries(ativas.map((m) => [m.codigo, m]));

  // 1. Pares que não cabem de jeito nenhum
  const pares = [];
  for (let i = 0; i < ativas.length; i++)
    for (let j = i + 1; j < ativas.length; j++)
      if (!compativeis(ativas[i], ativas[j])) {
        const [a, b] = [ativas[i].codigo, ativas[j].codigo].sort(porPos);
        pares.push({ a, b });
      }

  // Componentes ligados pelos pares
  const pai = {};
  const raiz = (x) => (pai[x] === x ? x : (pai[x] = raiz(pai[x])));
  pares.forEach(({ a, b }) => {
    pai[a] = pai[a] || a;
    pai[b] = pai[b] || b;
    pai[raiz(a)] = raiz(b);
  });
  const comps = {};
  Object.keys(pai).forEach((c) => (comps[raiz(c)] = comps[raiz(c)] || []).push(c));
  const grupos = Object.values(comps).map((membros) => ({
    tipo: "pares",
    membros: membros.sort(porPos),
    pares: pares.filter((p) => membros.includes(p.a)),
  }));

  // 2. Entre as outras: três ou mais que só não cabem juntas (filtro por
  // eliminação: tira uma por vez; se o resto continua sem caber, ela não é
  // necessária para o conflito)
  const emPar = new Set(Object.keys(pai));
  let resto = ativas.filter((m) => !emPar.has(m.codigo)).sort((a, b) => pos(a.codigo) - pos(b.codigo));
  const nucleoDe = (lista) => {
    let nucleo = [...lista];
    for (const m of [...lista].reverse()) {
      const sem = nucleo.filter((x) => x !== m);
      if (!cabemJuntas(sem)) nucleo = sem;
    }
    return nucleo;
  };
  for (let volta = 0; volta < 5 && !cabemJuntas(resto); volta++) {
    const nucleo = nucleoDe(resto);
    if (nucleo.length < 2) break;
    // Núcleos que se cruzam (11/12/2026, teste do Gabriel): tirando uma do
    // núcleo, o resto pode continuar sem caber por causa de OUTRA matéria
    // (EPS2361, EPS2363 e EEL5113 não cabiam juntas; com a EPS0123, tirar a
    // EEL5113 já não bastava). Antes essa matéria ficava "de fora" do conflito,
    // e quem sai tinha de tirar duas obrigatórias. Agora entram no mesmo grupo.
    const grupo = [...nucleo];
    for (let k = 0; k < 6; k++) {
      let cresceu = false;
      for (const x of [...grupo]) {
        const sem = resto.filter((m) => m !== x);
        if (cabemJuntas(sem)) continue;
        for (const m of nucleoDe(sem))
          if (!grupo.includes(m)) {
            grupo.push(m);
            cresceu = true;
          }
      }
      if (!cresceu) break;
    }
    grupos.push({ tipo: "juntas", membros: grupo.map((m) => m.codigo).sort(porPos), pares: [] });
    resto = resto.filter((m) => !grupo.includes(m));
  }

  grupos.sort((g1, g2) => pos(g1.membros[0]) - pos(g2.membros[0]));
  const emConflito = new Set(grupos.flatMap((g) => g.membros));
  const foraMaterias = ativas.filter((m) => !emConflito.has(m.codigo));
  // As de fora numa combinação que deixe lugar para as em conflito: entre as
  // primeiras combinações, a que menos bate com o melhor horário de cada uma.
  // Antes era sempre a primeira, e uma matéria de fora com outra turma livre
  // aparecia na grade batendo com uma em conflito (achado em 07/12/2026, com a
  // grade do Relatório gerada mesmo assim).
  const membrosConflito = ativas.filter((m) => emConflito.has(m.codigo));
  const choqueCom = (ocup) =>
    membrosConflito.reduce((soma, m) => soma + Math.min(...m.grupos.map((gr) => gr.celulas.filter((c) => ocup.has(c)).length)), 0);
  const candidatas = gerarCombinacoes(foraMaterias, 300);
  let combFora = candidatas[0] || [];
  let menorChoque = Infinity;
  for (const cand of candidatas) {
    const ch = choqueCom(new Set(cand.flatMap(({ grupo }) => grupo.celulas)));
    if (ch < menorChoque) {
      menorChoque = ch;
      combFora = cand;
      if (ch === 0) break;
    }
  }
  const ocupadasFora = new Set(combFora.flatMap(({ grupo }) => grupo.celulas));

  // 3. Um horário para cada matéria em conflito e os textos
  const atribuicao = [];
  const porMateria = {};
  const resumo = [];
  let total = 0;
  for (const g of grupos) {
    const escolhidos = atribuir(g.membros.map((c) => mapa[c]), ocupadasFora);
    atribuicao.push(...escolhidos);
    const grupoDe = Object.fromEntries(escolhidos.map((e) => [e.codigo, e.grupo]));
    if (g.tipo === "pares") {
      g.pares.forEach((p) => {
        let cel = sobrepoe(grupoDe[p.a], grupoDe[p.b]);
        if (cel.length === 0) cel = piorPar(mapa[p.a], mapa[p.b]).celulas;
        p.onde = textoCelulas(cel);
        resumo.push(`${p.a} × ${p.b} (${p.onde})`);
        total++;
      });
      g.membros.forEach((c) => {
        const com = g.pares
          .filter((p) => p.a === c || p.b === c)
          .map((p) => `${p.a === c ? p.b : p.a} (${p.onde})`);
        porMateria[c] = juntarE(com);
      });
      g.titulo = g.membros.length === 2 ? `${g.membros[0]} e ${g.membros[1]} (${g.pares[0].onde})` : juntarE(g.membros);
    } else {
      // Onde: os horários que pelo menos duas delas disputam (em qualquer turma)
      const contagem = {};
      g.membros.forEach((c) => {
        const cels = new Set(mapa[c].grupos.flatMap((gr) => gr.celulas));
        cels.forEach((x) => (contagem[x] = (contagem[x] || 0) + 1));
      });
      g.onde = textoCelulas(Object.keys(contagem).filter((x) => contagem[x] >= 2));
      const outras = NUMERAL[g.membros.length - 1] || `as outras ${g.membros.length - 1}`;
      g.membros.forEach((c) => (porMateria[c] = `${outras}${g.onde ? ` (${g.onde})` : ""}`));
      g.titulo = `${juntarE(g.membros)} não cabem ${g.membros.length === 3 ? "as três" : "todas"} juntas${g.onde ? ` (${g.onde})` : ""}`;
      resumo.push(`${juntarE(g.membros)} não cabem juntas${g.onde ? ` (${g.onde})` : ""}`);
      total++;
    }
  }

  return {
    grupos,
    porMateria,
    resumo,
    total,
    fora: foraMaterias.map((m) => m.codigo),
    combFora,
    atribuicao,
  };
}

// --- Saída: outra turma -------------------------------------------------------
// Para um grupo em conflito: uma turma que o aluno desmarcou (de uma das
// matérias do grupo) que resolve o conflito com as que estão fora dele.
// Devolve { solucao, lotada }:
//   solucao: { codigo, turma, onde } — "a turma 05215B da EMC5361 (seg e qua 13:30)"
//   lotada:  { codigo, turma, onde, tipo } — caberia, mas está lotada / sem vagas
// todas: matérias por código (com gruposTodos); prefs: turmasDesmarcadas/turmasForcadas.
export function outraTurmaResolve(grupo, todas, foraCodigos, prefs, ordem = []) {
  const pos = posicao(ordem);
  const membros = grupo.membros.map((c) => todas[c]);
  const fora = foraCodigos.map((c) => todas[c]).filter(Boolean);
  let solucao = null;
  let lotada = null;
  const membrosOrdem = [...membros].sort((a, b) => pos(a.codigo) - pos(b.codigo));
  for (const m of membrosOrdem) {
    const ativosSig = new Set(m.grupos.map((g) => g.celulas.join()));
    for (const g of m.gruposTodos) {
      if (ativosSig.has(g.celulas.join())) continue;
      const teste = [...membros.filter((x) => x !== m), { ...m, grupos: [...m.grupos, g] }, ...fora];
      if (!cabemJuntas(teste)) continue;
      const desmarcada = g.turmas.find((t) => situacaoVaga(t) === "ok" && !turmaAtiva(m.codigo, t, prefs));
      if (desmarcada) {
        solucao = solucao || { codigo: m.codigo, turma: desmarcada.id, onde: textoCelulas(g.celulas) };
        continue;
      }
      const semVaga = g.turmas.find((t) => situacaoVaga(t) !== "ok");
      if (semVaga && !lotada)
        lotada = { codigo: m.codigo, turma: semVaga.id, onde: textoCelulas(g.celulas), tipo: situacaoVaga(semVaga) };
    }
  }
  return { solucao, lotada: solucao ? null : lotada };
}

// --- Turmas que não cabem -----------------------------------------------------
// Para a matéria em foco, cada horário (grupo) cabe ou não, e com quem bate.
// - Sem conflito na grade: cabe se existe uma combinação das outras matérias com
//   este horário.
// - Com conflito na grade: comparar com a grade inteira deixaria tudo cinza;
//   compara com cada matéria separadamente.
// Devolve { [assinatura do grupo]: { cabe, com: "EMC5407 (ter 10:10)" } }.
export const assinatura = (g) => g.celulas.join();

export function situacaoDosHorarios(foco, ativas, temConflito, combExibida = []) {
  const outras = ativas.filter((m) => m.codigo !== foco.codigo);
  const res = {};
  for (const g of foco.gruposTodos) {
    const sig = assinatura(g);
    if (g.celulas.length === 0) {
      res[sig] = { cabe: true, com: "" };
      continue;
    }
    const bloqueiam = outras
      .filter((y) => y.grupos.length > 0 && y.grupos.every((gy) => sobrepoe(g, gy).length > 0))
      .map((y) => {
        const menor = y.grupos.reduce((a, gy) => {
          const cel = sobrepoe(g, gy);
          return !a || cel.length < a.length ? cel : a;
        }, null);
        return `${y.codigo} (${textoCelulas(menor)})`;
      });
    if (bloqueiam.length > 0) {
      res[sig] = { cabe: false, com: juntarE(bloqueiam) };
      continue;
    }
    if (temConflito || cabemJuntas([...outras, { ...foco, grupos: [g] }])) {
      res[sig] = { cabe: true, com: "" };
      continue;
    }
    // Não cabe com as outras juntas: diz com quem bate na grade que está na tela
    const ocupante = {};
    combExibida
      .filter(({ codigo }) => codigo !== foco.codigo)
      .forEach(({ codigo, grupo }) => grupo.celulas.forEach((c) => (ocupante[c] = codigo)));
    const porMat = {};
    g.celulas.filter((c) => ocupante[c]).forEach((c) => (porMat[ocupante[c]] = porMat[ocupante[c]] || []).push(c));
    const com = Object.entries(porMat).map(([c, cels]) => `${c} (${textoCelulas(cels)})`);
    res[sig] = { cabe: false, com: com.length > 0 ? juntarE(com) : "as outras matérias juntas" };
  }
  return res;
}
