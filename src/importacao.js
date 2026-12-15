// Importar o histórico: junta a leitura do PDF (historico.js), o catálogo de
// cursos (cursos.js) e o currículo do aluno, e diz o que marcar. Lógica pura,
// sem React: testada em scripts/teste_importacao.js.
//
// Regras (decididas com o Gabriel em 02/12/2026):
// - Importar só ACRESCENTA: nada do que o aluno já marcou é desmarcado.
// - Marca o que foi aprovado (FS e nota ≥ 6) com o mesmo código do currículo
//   ou por equivalência do currículo. O resto aparece na conferência, nunca
//   some em silêncio.
// - (V), (R) e (S) ninguém sabe ao certo se contam: vão para "Confira",
//   desmarcadas. Marcar errado destravaria matérias que o aluno não pode cursar.
// - (15/12/2026, feedback dos amigos) Aprovada fora do currículo entra como
//   optativa de outro curso (ufsc_<curso>_livres), com a regra da gaveta: não
//   entra onde o currículo proíbe; conta até o limite (livreMax), que a conta
//   das optativas já aplica. O aviso de horas só aparece quando a diferença não
//   tem explicação (as de "Confira" podem ser a diferença).
import { lerHistorico, resumirHistorico, marcarNoCurriculo } from "./historico";
import { escolhaDoHistorico, formatarCurriculo } from "./cursos";
import { analisarCurriculo } from "./equivalencias";
import { regraOptativas } from "./optativas";

const HORAS_POR_CREDITO = 18;

// O que cada marca do CAGR quer dizer, em palavras do aluno
export const SIGNIFICADO_MARCA = {
  "(V)": "atividade complementar",
  "(R)": "dispensa",
  "(S)": "abandono com aproveitamento",
};

// itens: o que o pdf.js leu do arquivo ({ pagina, x, y, texto }).
// opcoes.cursoAtual: chave do curso aberto no site (null na página inicial).
// opcoes.feitasDe(chave): matérias já marcadas naquele curso.
// opcoes.livresDe(chave): optativas de outros cursos já guardadas nele.
export function prepararImportacao(itens, cursos, opcoes = {}) {
  const { cursoAtual = null, feitasDe = () => [], livresDe = () => [] } = opcoes;
  if (!Array.isArray(itens) || itens.length === 0) return { erro: "sem_texto" };
  const lido = lerHistorico(itens);
  if (!lido.ehHistorico) return { erro: "nao_e_historico" };
  const escolha = escolhaDoHistorico(lido.curso, lido.curriculo, cursos);
  if (!escolha) return { erro: "curso_fora", nomeCurso: lido.nomeCurso };

  const resumo = resumirHistorico(lido);
  const tentativas = resumo.aprovadas.length + resumo.reprovadas.length + resumo.conferir.length + resumo.pendentes.length;
  if (tentativas === 0) return { erro: "sem_materias" };

  const curso = cursos[escolha.key];
  // O currículo como a tela mostra: a gêmea antiga (Automação: DAS5332) não é
  // marcada à parte; ela cumpre a oficial (EAS5332) por equivalência.
  const db = analisarCurriculo(curso.disciplinas || [], curso.regras).visiveis;
  const nomeDe = Object.fromEntries(db.map((m) => [m.id, m.nome]));
  const aprovadas = resumo.aprovadas.map((m) => m.codigo);
  const base = marcarNoCurriculo(aprovadas, db);
  // O que fica salvo: o código do currículo, quando o aluno fez ele mesmo; o
  // código que ele fez, quando vale por equivalência (a tela mostra
  // "Equivalente (código)" em negrito na matéria do currículo).
  const doCurriculoDireto = base.marcar.filter((id) => !base.porEquivalencia.some((e) => e.id === id));
  const guardar = [...new Set([...doCurriculoDireto, ...base.porEquivalencia.flatMap((e) => e.por)])];

  // "Confira": só as que viram alguma matéria do currículo se o aluno marcar.
  // As outras vão para "fora do currículo", com o motivo.
  const conferir = [];
  const conferirFora = [];
  resumo.conferir.forEach((m) => {
    const com = marcarNoCurriculo([...aprovadas, m.codigo], db).marcar;
    const ids = com.filter((id) => !base.marcar.includes(id));
    const marca = (lido.semestres.flatMap((s) => s.materias).find((x) => x.codigo === m.codigo) || { marcas: [] }).marcas.find(
      (x) => SIGNIFICADO_MARCA[x]
    );
    const item = { codigo: m.codigo, nome: m.nome, marca: marca || null, significado: marca ? SIGNIFICADO_MARCA[marca] : "sem nota", ids };
    if (ids.length) conferir.push(item);
    else conferirFora.push(item);
  });

  const porCodigo = Object.fromEntries(resumo.aprovadas.map((m) => [m.codigo, m]));
  // Fora do currículo: entra como optativa de outro curso, se o currículo deixa
  const regra = regraOptativas(curso);
  const aceitaLivre = regra.livre !== "proibido";
  const livres = aceitaLivre
    ? base.foraDoCurriculo
        .map((c) => porCodigo[c])
        .filter((m) => m && m.horas > 0)
        .map((m) => ({ id: m.codigo, nome: m.nome || m.codigo, cred: Math.round(m.horas / HORAS_POR_CREDITO) }))
        .filter((m) => m.cred > 0)
    : [];
  const idsLivres = new Set(livres.map((m) => m.id));
  const jaLivres = new Set((livresDe(escolha.key) || []).map((m) => m.id));
  const livresNovas = livres.filter((m) => !jaLivres.has(m.id));
  // Horas: as de "Confira" ((V), (R), (S)) o site não soma, mas o CAGR pode somar
  const horasConferir = resumo.conferir.reduce((t, m) => t + (m.horas || 0), 0);
  const doc = lido.horasAprovadasDocumento;
  const diferenca = resumo.bateComDocumento === false ? doc - resumo.horasAprovadas : 0;
  const explicada = resumo.bateComDocumento === false && diferenca > 0 && diferenca === horasConferir;
  const jaFeitas = feitasDe(escolha.key) || [];
  const porEquivalencia = base.porEquivalencia.map((e) => ({ id: e.id, nome: e.nome, por: e.por }));
  return {
    erro: null,
    escolha: { key: escolha.key, situacao: escolha.situacao, faixa: escolha.faixa },
    nomeCurso: escolha.item ? escolha.item.nome : curso.nome,
    curriculoUsado: formatarCurriculo(curso.curriculo),
    curriculoAluno: lido.curriculo ? formatarCurriculo(lido.curriculo) : null,
    mesmoCurso: cursoAtual === escolha.key,
    cursoAtual,
    marcar: base.marcar,
    guardar,
    materias: base.marcar.map((id) => ({ id, nome: nomeDe[id] || id })),
    direto: base.marcar.length - porEquivalencia.length,
    porEquivalencia,
    jaMarcadas: base.marcar.filter((id) => jaFeitas.includes(id) || (base.porEquivalencia.find((e) => e.id === id) || { por: [] }).por.some((c) => jaFeitas.includes(c))).length,
    foraDoCurriculo: [
      ...base.foraDoCurriculo.map((c) => ({ codigo: c, nome: (porCodigo[c] || {}).nome || "", livre: idsLivres.has(c) })),
      ...conferirFora.map((m) => ({ codigo: m.codigo, nome: m.nome, livre: false })),
    ],
    livres,
    livresNovas,
    regraLivre: { livre: regra.livre, livreMax: regra.livreMax != null ? regra.livreMax : null, confirmar: regra.confirmar || regra.livre === "nao_informado" },
    reprovadas: resumo.reprovadas.length,
    pendentes: resumo.pendentes.length,
    conferir,
    horasAprovadas: resumo.horasAprovadas,
    horasDocumento: lido.horasAprovadasDocumento,
    bate: resumo.bateComDocumento,
    // Diferença de horas que o site sabe explicar (as de "Confira"): sem aviso
    horasExplicadas: explicada,
  };
}

// Códigos a salvar: as aprovadas (do currículo, ou o código de fora que vale
// por uma dele) e as de "Confira" que o aluno marcou.
export function idsParaMarcar(prep, conferirEscolhidas = []) {
  if (!prep || prep.erro) return [];
  const extras = (prep.conferir || [])
    .filter((m) => conferirEscolhidas.includes(m.codigo))
    .flatMap((m) => m.ids);
  return [...new Set([...(prep.guardar || prep.marcar), ...extras])];
}

// Soma as optativas de outros cursos às que já estavam guardadas, sem repetir
export function juntarLivres(antes, novas) {
  const lista = Array.isArray(antes) ? [...antes] : [];
  const ids = new Set(lista.map((m) => m.id));
  for (const m of novas || []) if (!ids.has(m.id)) lista.push(m);
  return lista;
}

// Soma ao que já estava marcado, sem desmarcar nada nem repetir.
export function juntarFeitas(antes, novas) {
  return [...new Set([...(Array.isArray(antes) ? antes : []), ...novas])];
}
