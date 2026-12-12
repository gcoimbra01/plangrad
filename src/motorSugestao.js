// --- ARQUIVO: src/motorSugestao.js ---
// Motor único da sugestão de matérias (Entrega 3, Etapa 2, 06/12/2026): o
// mesmo para o botão do Planejar e para o "Sugerir matérias" da Grade, para as
// duas abas nunca discordarem (decisão do Gabriel, 06/12).
//
// O que ele faz: percorre as matérias que o aluno pode cursar, da mais
// importante para a menos (a pontuação de src/sugestao.js), e vai pondo as que
// cabem até chegar ao normal do curso (Esp). "Cabe" é na GRADE INTEIRA: existe
// uma combinação de horários com tudo o que já está na grade (compromissos
// incluídos) mais as já sugeridas. Antes o Planejar conferia só de duas em
// duas, e três matérias que cabiam duas a duas mas não juntas passavam.
//
// Só contam as turmas ativas, com a mesma regra da Grade (conflitos.js →
// turmaAtiva): turma lotada ou sem vagas oferecidas fica de fora, a não ser que
// o aluno tenha marcado mesmo assim; turma que ele desmarcou na Grade também.
//
// Lógica pura, sem React e sem rede: quem chama monta as matérias.
// Formato de matéria (o mesmo de conflitos.js): { codigo, grupos: [{ celulas }] },
// um grupo por horário com pelo menos uma turma ativa.
import { cabemJuntas, combinacaoParcial, juntarE, sobrepoe, textoCelulas, turmaAtiva } from "./conflitos";
import { compromissoComoMateria, nomesDosCompromissos } from "./compromissos";

// Turmas de uma matéria → formato do motor. Turmas de mesmo horário viram um
// grupo (a mesma assinatura do Grade.js); fica só o grupo com turma ativa.
// `total` = quantas turmas a matéria tem no semestre (0 = sem turma).
export function materiaParaMotor(codigo, turmas, prefs = {}) {
  const lista = turmas || [];
  const porHorario = {};
  for (const t of lista) {
    const sig = [...(t.celulas || [])].sort().join(",");
    if (!porHorario[sig]) porHorario[sig] = { celulas: t.celulas || [], horarios: t.horarios || [], turmas: [] };
    porHorario[sig].turmas.push(t);
  }
  const grupos = Object.values(porHorario)
    .map((g) => ({ ...g, ativas: g.turmas.filter((t) => turmaAtiva(codigo, t, prefs)) }))
    .filter((g) => g.ativas.length > 0);
  return { codigo, grupos, total: lista.length };
}

// Duas (ou mais) que juntas valem por uma (INE5412 + INE5424): cada "horário"
// é um de cada, sem choque entre elas (no máximo 50, como antes).
export function materiaDoGrupo(codigo, membros) {
  let comb = [{ celulas: [], horarios: [], partes: [] }];
  for (const m of membros) {
    const prox = [];
    for (const base of comb)
      for (const g of m.grupos) {
        if (g.celulas.some((c) => base.celulas.includes(c))) continue;
        if (prox.length < 50)
          prox.push({
            celulas: [...base.celulas, ...g.celulas],
            horarios: [...base.horarios, ...(g.horarios || [])],
            partes: [...base.partes, { codigo: m.codigo, grupo: g }],
          });
      }
    comb = prox;
  }
  if (comb.length === 0) return null;
  return { codigo, grupos: comb.map((c) => ({ ...c, ativas: [] })), total: comb.length };
}

// --- Conferir a grade inteira depressa ------------------------------------
// Cada horário vira uma máscara de bits (6 dias × 14 aulas). Guardamos todas
// as ocupações possíveis do que já está na grade (sem repetir); uma candidata
// cabe se algum horário dela não bate com alguma ocupação. Com a lista
// completa a resposta é exata; se ela passar do limite, quem diz "não cabe" é
// o backtracking de conflitos.js (mais lento, mas certo). Sem isso, um caso
// pesado (53 candidatas de 8 turmas) levava ~2 s.
const SLOTS = [
  "0730", "0820", "0910", "1010", "1100",
  "1330", "1420", "1510", "1620", "1710",
  "1830", "1920", "2020", "2110",
];
const LIMITE_OCUPACOES = 20000;

function mascara(celulas) {
  let m = 0n;
  for (const c of celulas) {
    const [d, s] = c.split("-");
    const i = SLOTS.indexOf(s);
    const dia = Number(d) - 2;
    if (i === -1 || !(dia >= 0 && dia <= 5)) continue;
    m |= 1n << BigInt(dia * 14 + i);
  }
  return m;
}
const mascarasDe = (materia) => materia.grupos.map((g) => mascara(g.celulas));

// Junta mais uma matéria às ocupações: { lista, exata }
function expandir(ocup, materia) {
  const novas = new Set();
  let exata = ocup.exata;
  for (const o of ocup.lista) {
    for (const m of mascarasDe(materia)) {
      if ((o & m) !== 0n) continue;
      if (novas.size >= LIMITE_OCUPACOES) {
        exata = false;
        break;
      }
      novas.add(o | m);
    }
  }
  return { lista: [...novas], exata };
}

function cabeNaOcupacao(ocup, materia, atuais) {
  const ms = mascarasDe(materia);
  if (ocup.lista.some((o) => ms.some((m) => (o & m) === 0n))) return true;
  return ocup.exata ? false : cabemJuntas([...atuais, materia]);
}

// Backtracking com máscaras e um limite de passos: true (cabem), false (não
// cabem) ou null (passou do limite, não sei). Só para explicar quem impede.
function cabemNoLimite(materias, limite) {
  const ms = materias.map(mascarasDe).sort((a, b) => a.length - b.length);
  let passos = 0;
  const rec = (i, ocupadas) => {
    if (i === ms.length) return true;
    for (const m of ms[i]) {
      if (++passos > limite) return null;
      if ((ocupadas & m) !== 0n) continue;
      const r = rec(i + 1, ocupadas | m);
      if (r !== false) return r;
    }
    return false;
  };
  return rec(0, 0n);
}

// Quem impede a candidata de caber (a base cabe junta). Primeiro uma que bate
// sozinha com ela; senão, por eliminação, o menor grupo que só não cabe junto
// com ela ("não cabe junto com a X e a Y"). `onde`: o horário do choque, só
// quando é uma só. Com muitas matérias, a eliminação tem limite de passos e o
// grupo pode sair maior que o mínimo (o texto vira "o resto da grade").
export function quemImpede(cand, base) {
  const sozinha = base.find((m) => cabemNoLimite([m, cand], Infinity) === false);
  if (sozinha) {
    let menor = null;
    for (const ga of cand.grupos)
      for (const gb of sozinha.grupos) {
        const cel = sobrepoe(ga, gb);
        if (!menor || cel.length < menor.length) menor = cel;
      }
    return { conflitaCom: [sozinha.codigo], onde: menor && menor.length > 0 ? textoCelulas(menor) : "" };
  }
  // Tira uma por vez; se sem ela continua não cabendo, ela não é necessária.
  // Na dúvida (limite de passos), fica: o conjunto continua impedindo.
  let conjunto = [...base];
  for (const m of base) {
    const sem = conjunto.filter((x) => x !== m);
    if (cabemNoLimite([...sem, cand], 20000) === false) conjunto = sem;
  }
  return { conflitaCom: conjunto.map((m) => m.codigo), onde: "" };
}

// A grade do aluno no formato do motor: compromissos primeiro, depois o plano
// (a matéria trocada pela equivalente vale pelas turmas dela). Sem turma com
// vaga, a matéria não dá para conferir e não bloqueia ninguém. Saiu do botão do
// Planejar em 11/12/2026 para as optativas do Planejar usarem a mesma grade.
export function baseDaGrade({ plano = [], prefs = {}, materiaDe }) {
  const comps = prefs.compromissos || [];
  const nomes = nomesDosCompromissos(comps);
  const compMaterias = comps.map((c) => compromissoComoMateria(c, nomes[c.id]));
  const doPlano = plano
    .map((id) => {
      const subs = (prefs.trocas || {})[id];
      if (Array.isArray(subs) && subs.length > 0) {
        const ms = subs.map(materiaDe);
        return ms.every((m) => m && m.grupos.length > 0) ? materiaDoGrupo(id, ms) : null;
      }
      const m = materiaDe(id);
      return m && m.grupos.length > 0 ? m : null;
    })
    .filter(Boolean);
  return { base: [...compMaterias, ...doPlano], nomesComp: new Set(compMaterias.map((m) => m.codigo)) };
}

// A matéria cabe na grade? null = cabe (ou não tem turma para conferir).
// Senão, { conflitaCom, onde }. Com a grade já em conflito, confere contra o
// que cabe junto (compromissos primeiro). Antes de 11/12/2026, "Dá para cursar"
// nas optativas do Planejar não conferia a grade (teste do Gabriel: a EPS0423
// foi oferecida, entrou e bateu na Grade).
export function naoCabeNaGrade(cand, base) {
  if (!cand || cand.grupos.length === 0) return null;
  let b = base;
  if (!cabemJuntas(b)) {
    const p = combinacaoParcial(b, b.map((m) => m.codigo));
    b = b.filter((m) => !p.fora.includes(m.codigo));
  }
  if (cabemJuntas([...b, cand])) return null;
  return quemImpede(cand, b);
}

// "Não cabe na sua grade: conflito com a EPS2370 (seg 10:10)"
export function textoNaoCabe(r, ehCompromisso = () => false) {
  if (!r) return "";
  const l = r.conflitaCom || [];
  const nome = (c) => (ehCompromisso(c) ? `o compromisso “${c}”` : `a ${c}`);
  if (l.length === 1) return `Não cabe na sua grade: conflito com ${nome(l[0])}${r.onde ? ` (${r.onde})` : ""}`;
  if (l.length === 0 || l.length > 3) return "Não cabe na sua grade como ela está";
  return `Não cabe na sua grade: não cabe junto com ${juntarE(l.map(nome))}`;
}

// "EMC5110" / "EMC5110 e EMC5202 juntas" (para o Planejar e a Grade)
export function textoImpede(conflitaCom) {
  const l = conflitaCom || [];
  if (l.length === 0 || l.length > 3) return "o resto da grade";
  if (l.length === 1) return l[0];
  return `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]} juntas`;
}

// A sugestão. Parâmetros:
// - ranqueadas: as matérias que o aluno pode cursar, já em ordem de
//   importância ({ id, cred, ... } de sugestao.js → ranquearDisponiveis)
// - credAtual: créditos que já estão no plano/na grade; espCred: o alvo
// - base: as matérias que já estão na grade (compromissos primeiro), no
//   formato do motor; ordemBase: a ordem para escolher quem fica de fora se a
//   base já tiver conflito (o compromisso nunca sai: vem primeiro)
// - materiaDe(codigo): a matéria no formato do motor, ou null se não há dado
//   de turma. Sem materiaDe (MatrUFSC fora do ar), sugere só pela pontuação.
// - alternativasDe(codigo): grupos de equivalentes com turma (equivalencias.js)
// - jaNaGrade: códigos que já estão na grade (não sugerir de novo, nem pela equivalente)
// - extraAcima: com o plano já no normal do curso (credAtual >= espCred), o
//   aluno ainda pode pedir mais (Gabriel, 06/12/2026: "temos que dar a opção,
//   mesmo que se sobrecarregue"). Aí o alvo vira credAtual + extraAcima (umas
//   duas matérias) e o resultado vem com acimaDoNormal, para um aviso leve.
// - maxCred: o máximo de créditos por semestre do currículo (capa do PDF, de 26
//   a 33; 31 é só a reserva). A sugestão nunca passa dele:
//   a matéria que estouraria fica de fora e o motor tenta uma menor (Gabriel,
//   06/12: a grade chegou a 36). Já no máximo, não sugere nada (noMaximo).
// Devolve { sugeridas: [{ ...cand, materia, pela }], cortadas: [{ id,
// conflitaCom, onde }], semTurmas, semVaga, credSugeridos, acimaDoNormal,
// jaCompleto (sempre false desde 06/12; fica pelo evento), checagem, foraDaBase }.
export function montarSugestao({
  ranqueadas,
  credAtual = 0,
  espCred,
  base = [],
  ordemBase = null,
  materiaDe = null,
  alternativasDe = () => [],
  jaNaGrade = new Set(),
  extraAcima = 8,
  maxCred = 31,
}) {
  const sugeridas = [];
  const cortadas = [];
  const semTurmas = [];
  const semVaga = [];
  let credSugeridos = 0;
  const checagem = typeof materiaDe === "function";
  const vazio = { sugeridas, cortadas, semTurmas, semVaga, credSugeridos, checagem, foraDaBase: [] };

  // Já no normal do curso: sugere umas duas a mais (o aluno decide com "Manter"),
  // sem nunca passar do máximo do curso
  const acimaDoNormal = credAtual >= espCred;
  const alvo = Math.min(acimaDoNormal ? credAtual + extraAcima : espCred, maxCred);
  if (credAtual >= maxCred) return { ...vazio, acimaDoNormal, noMaximo: true, jaCompleto: false };

  // Grade com conflito: a sugestão parte do que cabe junto (quem sai segue a ordem)
  let fixas = base;
  let foraDaBase = [];
  if (checagem && base.length > 1 && !cabemJuntas(base)) {
    const p = combinacaoParcial(base, ordemBase || base.map((m) => m.codigo));
    foraDaBase = p.fora;
    fixas = base.filter((m) => !p.fora.includes(m.codigo));
  }

  // Todas as ocupações possíveis do que já está na grade (ver acima)
  let ocup = { lista: [0n], exata: true };
  if (checagem) for (const m of fixas) ocup = expandir(ocup, m);

  for (const cand of ranqueadas) {
    if (jaNaGrade.has(cand.id)) continue;
    if (credAtual + credSugeridos + cand.cred > maxCred) continue; // passaria do máximo
    let materia = null;
    let pela = null;
    if (checagem) {
      const propria = materiaDe(cand.id);
      if (!propria || !(propria.total > 0)) {
        // Sem turma: vale pela equivalente que tem turma com vaga
        for (const g of alternativasDe(cand.id) || []) {
          if (g.some((c) => jaNaGrade.has(c))) continue;
          const membros = g.map((c) => materiaDe(c));
          if (membros.some((m) => !m || m.grupos.length === 0)) continue;
          const mg = materiaDoGrupo(cand.id, membros);
          if (mg) {
            materia = mg;
            pela = [...g];
            break;
          }
        }
        if (!materia) {
          semTurmas.push(cand.id);
          continue;
        }
      } else if (propria.grupos.length === 0) {
        semVaga.push(cand.id); // tem turma, mas nenhuma com vaga (ou o aluno desmarcou todas)
        continue;
      } else materia = { ...propria, codigo: cand.id };

      const atuais = [...fixas, ...sugeridas.map((s) => s.materia)];
      if (!cabeNaOcupacao(ocup, materia, atuais)) {
        cortadas.push({ id: cand.id, ...quemImpede(materia, atuais) });
        continue;
      }
      ocup = expandir(ocup, materia);
    }
    sugeridas.push({ ...cand, materia, pela });
    credSugeridos += cand.cred;
    if (credAtual + credSugeridos >= alvo) break;
  }

  return { ...vazio, credSugeridos, foraDaBase, acimaDoNormal, noMaximo: false, jaCompleto: false };
}

// --- Textos da Grade ---------------------------------------------------------
// Aviso leve de sobrecarga, com os créditos de agora (muda ao "Manter"). Texto
// do Gabriel (06/12): "No momento, sua grade possui x créditos a mais que o
// esperado, cuidado para não se sobrecarregar!". Exatamente no normal (x = 0),
// a variante diz que a grade já tem o esperado.
export function textoSobrecarga(credAtual, espCred) {
  const x = credAtual - espCred;
  if (x < 0) return "";
  if (x === 0) return "No momento, sua grade já possui os créditos esperados, cuidado para não se sobrecarregar!";
  return `No momento, sua grade possui ${x} ${x === 1 ? "crédito" : "créditos"} a mais que o esperado, cuidado para não se sobrecarregar!`;
}

// "Obrigatória da 5ª fase · destrava 2 matérias · pela INE5421"
// info: a matéria do currículo ({ tipo, fase }), se houver
export function motivoDaSugerida(s, info) {
  const partes = [];
  if (info && info.tipo === "obrigatoria" && info.fase >= 1) partes.push(`Obrigatória da ${info.fase}ª fase`);
  else partes.push("Optativa");
  const n = (s.destravaDiretos || 0) + (s.destravaIndiretos || 0);
  if (n > 0) partes.push(`destrava ${n} ${n === 1 ? "matéria" : "matérias"}`);
  if (s.pela && s.pela.length > 0) partes.push(`pela ${s.pela.join(" + ")} (equivalente com turma)`);
  return partes.join(" · ");
}

const ateTres = (lista) => {
  if (lista.length <= 3) return juntarComE(lista);
  return `${lista.slice(0, 3).join(", ")} e mais ${lista.length - 3}`;
};
function juntarComE(lista) {
  if (lista.length <= 1) return lista.join("");
  return `${lista.slice(0, -1).join(", ")} e ${lista[lista.length - 1]}`;
}

// As linhas do aviso abaixo da lista: "Ficou de fora: …", "Sem turma com vaga:
// …" e, quando nada foi sugerido, o porquê. Parâmetros:
// - r: o resultado de montarSugestao; credAtual, espCred
// - nomeDe(codigo), ehCompromisso(codigo), obrigatoria(codigo)
// - nenhumaLiberada: o aluno não tem matéria liberada para cursar
export function linhasDaNota({ r, credAtual, espCred, maxCred = 31, nomeDe, ehCompromisso = () => false, obrigatoria = () => true, nenhumaLiberada = false }) {
  if (nenhumaLiberada)
    return ["Não há matéria liberada para sugerir. No Histórico, marque o que você já fez: é isso que libera as próximas."];
  if (r.noMaximo)
    return [
      credAtual > maxCred
        ? `Sua grade tem ${credAtual} créditos, acima do máximo do seu curso (${maxCred} por semestre). Não sugeri nada.`
        : `Sua grade já está no máximo de créditos do seu curso (${maxCred} por semestre). Não sugeri nada.`,
    ];
  const linhas = [];
  if (r.sugeridas.length === 0) linhas.push("Nenhuma matéria que você pode cursar cabe na sua grade agora.");
  const fora = r.cortadas.slice(0, 3).map((c) => {
    const quem = `${c.id} · ${nomeDe(c.id)}`;
    const l = c.conflitaCom || [];
    if (l.length === 1 && ehCompromisso(l[0])) return `${quem}, em conflito com o seu compromisso “${l[0]}”${c.onde ? ` (${c.onde})` : ""}`;
    if (l.length === 1) return `${quem}, em conflito com a ${l[0]}${c.onde ? ` (${c.onde})` : ""}`;
    if (l.length > 1 && l.length <= 3) return `${quem}, que não cabe junto com ${juntarComE(l.map((x) => (ehCompromisso(x) ? `o “${x}”` : `a ${x}`)))}`;
    return `${quem}, que não cabe com o resto da sua grade`;
  });
  if (fora.length > 0) {
    const mais = r.cortadas.length - fora.length;
    linhas.push(`Ficou de fora: ${fora.join("; ")}${mais > 0 ? `; e mais ${mais}` : ""}.`);
  }
  const semVaga = r.semVaga.filter(obrigatoria);
  if (semVaga.length > 0) linhas.push(`Sem turma com vaga neste semestre: ${ateTres(semVaga)}.`);
  const semTurma = r.semTurmas.filter(obrigatoria);
  if (semTurma.length > 0 && r.sugeridas.length === 0) linhas.push(`Sem turma neste semestre: ${ateTres(semTurma)}.`);
  return linhas;
}
