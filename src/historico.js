// Leitura do "Histórico Síntese de Graduação" do CAGR (PDF): lógica pura, sem
// React e sem import. Quem lê o PDF (src/lerPdf.js, com o pdf.js) entrega os
// pedaços de texto com posição; aqui eles viram curso, currículo e matérias.
//
// Formato (CAGR / JasperReports, conferido em 02/12/2026):
//   - título "HISTÓRICO SÍNTESE DE GRADUAÇÃO";
//   - cabeçalho com "Curso: 237 ENGENHARIA DE ..." e "Currículo: 2023/1". O
//     resto do cabeçalho tem dados pessoais (documentos, nascimento) e é
//     IGNORADO: só curso e currículo são lidos;
//   - um bloco por "Semestre AAAA/S": cabeçalho "Disciplina Nota H/A Fr Tipo",
//     uma linha por matéria (código, nome, nota, H/A, FS/FI, Ob/Op/Ex, marcas)
//     e um fechamento "IA - … H/A (total = N aprov = M)", com M acumulado;
//   - aprovação, pela legenda do próprio documento: frequência suficiente (FS)
//     e nota final igual ou superior a 6,0.
//
// Lê por posição, não pelo texto corrido: copiado do PDF, o texto sai em
// blocos de coluna e muda de ordem entre semestres. Se o histórico ocupar duas
// colunas ou várias páginas, a leitura segue página → coluna → de cima para baixo.

const RE_CODIGO = /^[A-Z]{3}\d{4}$/;
const RE_NOTA = /^\d{1,2}[.,]\d{1,2}$/;
const RE_HORAS = /^\d{1,3}$/;
const RE_FREQ = /^\(?F[SI]\)?$/;
const RE_TIPO = /^(ob|op|ex)$/i;
const RE_MARCA = /^(rv|\([a-z]\))$/i;
const RE_SEMESTRE = /^semestre\s+(\d{4})\s*\/\s*(\d)$/i;

export const NOTA_MINIMA = 6;

// Marcas da legenda que não dá para decidir sozinho: o aluno confere.
// (R) Dispensa EFC, (V) Atividade Complementar, (S) Abandono com Aproveitamento.
const MARCAS_A_CONFERIR = ["(R)", "(V)", "(S)"];
// (I) Incompleto: ainda não foi concluída.
const MARCAS_PENDENTES = ["(I)"];

const semAcento = (s) =>
  String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();

const TOLERANCIA_LINHA = 1.5;

// Colunas da página: onde começam os códigos de matéria. Códigos a mais de 100
// pontos um do outro são de colunas diferentes.
function inicioDasColunas(itens) {
  const xs = [...new Set(itens.filter((i) => RE_CODIGO.test(i.texto)).map((i) => Math.round(i.x)))].sort(
    (a, b) => a - b
  );
  const inicios = [];
  xs.forEach((x) => {
    if (!inicios.length || x - inicios[inicios.length - 1] > 100) inicios.push(x);
  });
  return inicios;
}

function colunaDe(x, inicios) {
  let c = 0;
  inicios.forEach((ini, i) => {
    if (x >= ini - 5) c = i;
  });
  return c;
}

// Agrupa os pedaços em linhas (mesma página, coluna e altura), na ordem de
// leitura: página, coluna, de cima para baixo, da esquerda para a direita.
function linhasEmOrdem(itens, inicios) {
  const comColuna = itens
    .filter((i) => i.texto && String(i.texto).trim())
    .map((i) => ({ ...i, texto: String(i.texto).trim(), coluna: colunaDe(i.x, inicios) }))
    .sort((a, b) => a.pagina - b.pagina || a.coluna - b.coluna || a.y - b.y || a.x - b.x);
  const linhas = [];
  comColuna.forEach((i) => {
    const ult = linhas[linhas.length - 1];
    if (ult && ult.pagina === i.pagina && ult.coluna === i.coluna && Math.abs(ult.y - i.y) <= TOLERANCIA_LINHA) {
      ult.itens.push(i);
    } else {
      linhas.push({ pagina: i.pagina, coluna: i.coluna, y: i.y, itens: [i] });
    }
  });
  linhas.forEach((l) => l.itens.sort((a, b) => a.x - b.x));
  return linhas;
}

// Valor à direita de um rótulo ("Curso:", "Currículo:") na mesma linha.
function valoresDepoisDe(itens, rotulo) {
  const r = itens.find((i) => semAcento(i.texto) === semAcento(rotulo));
  if (!r) return [];
  return itens
    .filter((i) => i.pagina === r.pagina && Math.abs(i.y - r.y) <= TOLERANCIA_LINHA && i.x > r.x)
    .sort((a, b) => a.x - b.x)
    .map((i) => String(i.texto).trim());
}

// O pdf.js às vezes junta pedaços vizinhos num só ("10.0 108"). Separa em
// palavras, estimando a posição de cada uma pela largura do pedaço.
function separarPalavras(itens) {
  return itens.flatMap((i) => {
    const txt = String(i.texto == null ? "" : i.texto).trim();
    if (!txt) return [];
    const partes = txt.split(/\s+/);
    if (partes.length === 1) return [{ ...i, texto: txt }];
    const porLetra = (i.largura || txt.length * 3) / txt.length;
    let pos = 0;
    return partes.map((parte) => {
      const ini = txt.indexOf(parte, pos);
      pos = ini + parte.length;
      return { ...i, x: i.x + ini * porLetra, texto: parte };
    });
  });
}

const numero = (s) => Number(String(s).replace(",", "."));

// Põe um valor no campo certo pelo formato. Devolve false se não é campo.
function campo(m, t) {
  if (m.nota === null && RE_NOTA.test(t)) m.nota = numero(t);
  else if (m.horas === null && RE_HORAS.test(t)) m.horas = Number(t);
  else if (m.freq === null && RE_FREQ.test(t)) m.freq = t.replace(/[()]/g, "").toUpperCase();
  else if (m.tipo === null && RE_TIPO.test(t)) m.tipo = t[0].toUpperCase() + t.slice(1).toLowerCase();
  else if (RE_MARCA.test(t)) m.marcas.push(t.length > 2 ? t.toUpperCase() : "Rv");
  else return false;
  return true;
}

// Distribui as palavras de uma linha entre nome e campos. Com o cabeçalho do
// semestre ("Disciplina Nota H/A Fr Tipo"), o nome é tudo que fica antes da
// coluna Nota: assim "Web 2.0" não vira nota. Sem cabeçalho, vai pelo formato:
// o nome acaba na primeira nota, frequência ou carga (2-3 dígitos).
function preencher(m, itens, limiteNome, nome) {
  let noNome = m.nota === null && m.freq === null && m.horas === null;
  itens.forEach((i) => {
    const t = i.texto;
    if (limiteNome !== null) {
      if (i.x < limiteNome || !campo(m, t)) nome.push(t);
      return;
    }
    const comecaCampos = RE_NOTA.test(t) || RE_FREQ.test(t) || (RE_HORAS.test(t) && t.length >= 2 && nome.length > 0);
    if (noNome && !comecaCampos) {
      nome.push(t);
      return;
    }
    noNome = false;
    if (!campo(m, t)) nome.push(t);
  });
  m.nome = nome.join(" ");
}

// Converte os itens do pdf.js (getTextContent) para { pagina, x, y, texto },
// com y medido do topo da página (o PDF mede de baixo para cima).
export function itensDoPdfjs(itensPdfjs, alturaPagina, pagina) {
  return (itensPdfjs || [])
    .filter((i) => i && typeof i.str === "string" && i.str.trim() && Array.isArray(i.transform))
    .map((i) => ({ pagina, x: i.transform[4], y: alturaPagina - i.transform[5], largura: i.width, texto: i.str.trim() }));
}

// Lê os pedaços de texto do PDF. Cada item: { pagina, x, y, texto }, com y
// crescendo para baixo (topo da página = 0).
export function lerHistorico(itens) {
  const lista = Array.isArray(itens) ? itens : [];
  const texto = lista.map((i) => semAcento(i.texto)).join(" ");
  const ehHistorico = texto.includes("HISTORICO SINTESE DE GRADUACAO");

  const cursoVals = valoresDepoisDe(lista, "Curso:");
  const curso = cursoVals[0] && /^\d{3}$/.test(cursoVals[0]) ? cursoVals[0] : null;
  const nomeCurso = curso ? cursoVals.slice(1).join(" ").trim() || null : null;
  const curVal = valoresDepoisDe(lista, "Currículo:")[0] || "";
  const mc = curVal.match(/^(\d{4})\s*\/\s*(\d)$/);
  const curriculo = mc ? mc[1] + mc[2] : null;

  const palavras = separarPalavras(lista);
  const inicios = inicioDasColunas(palavras);
  const semestres = [];
  let atual = null;
  let materia = null;
  let horasAprovadasDocumento = null;
  // Onde começa a coluna Nota, por coluna da página (do último cabeçalho visto)
  const colunaNota = {};
  const limiteNome = (coluna) => (colunaNota[coluna] === undefined ? null : colunaNota[coluna] - 3);

  linhasEmOrdem(palavras, inicios).forEach((linha) => {
    const t = linha.itens.map((i) => i.texto).join(" ");
    const ms = t.match(RE_SEMESTRE);
    if (ms) {
      atual = { semestre: ms[1] + ms[2], materias: [] };
      semestres.push(atual);
      materia = null;
      return;
    }
    if (/H\/A\s*\(total/i.test(t) || /^IA\s*-/i.test(t)) {
      const ma = t.match(/aprov\s*=\s*(\d+)/i);
      if (ma) horasAprovadasDocumento = Number(ma[1]);
      materia = null;
      return;
    }
    if (/^Disciplina\b/i.test(t)) {
      const nota = linha.itens.find((i) => /^nota$/i.test(i.texto));
      if (nota) colunaNota[linha.coluna] = nota.x;
      return;
    }
    const [primeiro, ...resto] = linha.itens;
    if (RE_CODIGO.test(primeiro.texto)) {
      if (!atual) {
        atual = { semestre: null, materias: [] };
        semestres.push(atual);
      }
      materia = { codigo: primeiro.texto, nome: "", nota: null, horas: null, freq: null, tipo: null, marcas: [] };
      preencher(materia, resto, limiteNome(linha.coluna), []);
      atual.materias.push(materia);
      return;
    }
    // Nome que quebrou em duas linhas: o resto vem logo abaixo, sem código
    if (materia) preencher(materia, linha.itens, limiteNome(linha.coluna), materia.nome ? [materia.nome] : []);
  });

  return { ehHistorico, curso, nomeCurso, curriculo, semestres, horasAprovadasDocumento };
}

// Situação de uma tentativa: "aprovada", "reprovada", "pendente" ou "conferir".
export function situacaoDaTentativa(m) {
  if (m.marcas.some((x) => MARCAS_PENDENTES.includes(x))) return "pendente";
  if (m.marcas.some((x) => MARCAS_A_CONFERIR.includes(x))) return "conferir";
  if (m.freq === "FI") return "reprovada";
  if (m.freq === "FS" && m.nota !== null) return m.nota >= NOTA_MINIMA ? "aprovada" : "reprovada";
  return "conferir";
}

const ORDEM_SITUACAO = { aprovada: 0, conferir: 1, pendente: 2, reprovada: 3 };

// Uma entrada por código. Aprovada em alguma tentativa = aprovada (passar uma
// vez basta, mesmo que tenha reprovado antes). Também soma as horas aprovadas,
// para conferir com o total que o próprio documento imprime.
export function resumirHistorico(lido) {
  const porCodigo = {};
  (lido.semestres || []).forEach((s) =>
    s.materias.forEach((m) => {
      const sit = situacaoDaTentativa(m);
      const atual = porCodigo[m.codigo];
      if (!atual || ORDEM_SITUACAO[sit] < ORDEM_SITUACAO[atual.situacao] ||
          (sit === atual.situacao && (s.semestre || "") > (atual.semestre || ""))) {
        porCodigo[m.codigo] = { codigo: m.codigo, nome: m.nome, horas: m.horas, semestre: s.semestre, situacao: sit, tentativas: (atual ? atual.tentativas : 0) + 1 };
      } else {
        atual.tentativas += 1;
      }
    })
  );
  const todas = Object.values(porCodigo);
  const de = (sit) => todas.filter((m) => m.situacao === sit);
  // O documento soma as horas de cada tentativa aprovada
  let horasAprovadas = 0;
  (lido.semestres || []).forEach((s) =>
    s.materias.forEach((m) => {
      if (situacaoDaTentativa(m) === "aprovada") horasAprovadas += m.horas || 0;
    })
  );
  const doc = lido.horasAprovadasDocumento;
  return {
    aprovadas: de("aprovada"),
    conferir: de("conferir"),
    pendentes: de("pendente"),
    reprovadas: de("reprovada"),
    horasAprovadas,
    bateComDocumento: doc === null || doc === undefined ? null : doc === horasAprovadas,
  };
}

// O que marcar no currículo do aluno. Direto pelo código; senão, pelas
// equivalências do currículo (`equivalentes` em DNF: [["A"], ["B", "C"]] =
// A sozinha, ou B e C juntas, valem pela matéria). O que sobra fica em
// `foraDoCurriculo`, para o aluno ver que existe (nada some em silêncio).
export function marcarNoCurriculo(codigosAprovados, db) {
  const feitos = new Set(codigosAprovados);
  const disciplinas = db || [];
  const ids = new Set(disciplinas.map((m) => m.id));
  const marcar = [];
  const porEquivalencia = [];
  const usados = new Set();
  disciplinas.forEach((m) => {
    if (feitos.has(m.id)) {
      marcar.push(m.id);
      usados.add(m.id);
      return;
    }
    const grupo = (m.equivalentes || []).find((g) => g.length > 0 && g.every((c) => feitos.has(c)));
    if (grupo) {
      marcar.push(m.id);
      porEquivalencia.push({ id: m.id, nome: m.nome, por: grupo });
      grupo.forEach((c) => usados.add(c));
    }
  });
  const foraDoCurriculo = codigosAprovados.filter((c) => !ids.has(c) && !usados.has(c));
  return { marcar, porEquivalencia, foraDoCurriculo };
}
