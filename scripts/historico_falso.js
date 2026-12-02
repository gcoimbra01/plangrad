// Gerador de Histórico Síntese INVENTADO, no layout do CAGR (posições
// conferidas em 02/12/2026), para os testes. Nada aqui é de aluno real: o
// repositório é público. Usado por teste_historico, teste_importacao e
// teste_importar.
// Colunas: a da direita começa 277 pontos depois (onde o CAGR põe a legenda).
const COL = [0, 277];
function cabecalho(curso = "237", curriculo = "2023/1", nome = "ENGENHARIA DE PRODUÇÃO - Bacharelado") {
  const t = (x, y, texto) => ({ pagina: 1, x, y, texto });
  return [
    t(185.5, 130, "HISTÓRICO SÍNTESE DE GRADUAÇÃO"),
    // Dados pessoais INVENTADOS: o leitor tem de ignorar tudo isto
    t(41.5, 146, "Matrícula:"), t(81, 146, "00000000"), t(214.5, 146, "Aluno:"), t(241, 146, "Fulano de Tal"),
    t(30, 158, "Nascimento:"), t(81, 158, "01/01/2000"), t(454.5, 169, "CPF:"), t(476, 169, "000.000.000-00"),
    t(203, 180, "Ingresso:"), t(241, 180, "Chamada vestibular"), t(436, 180, "Currículo:"), t(476, 180, curriculo),
    t(53.5, 202, "Curso:"), t(81, 202, curso), t(108, 202, nome),
  ];
}
// Um semestre: { titulo, linhas: [[codigo, nome, nota, horas, freq, tipo, marca?]], aprov }
function semestre({ pagina = 1, col = 0, y, titulo, linhas, aprov, semTitulo = false, quebraNome = null }) {
  const dx = COL[col];
  const t = (x, yy, texto) => ({ pagina, x: x + dx, y: yy, texto });
  const itens = [];
  let yy = y;
  if (!semTitulo) {
    itens.push(t(124.7, yy, `Semestre ${titulo}`));
    yy += 11;
    itens.push(t(52, yy, "Disciplina"), t(214.4, yy, "Nota"), t(232.9, yy, "H/A"), t(252, yy, "Fr"), t(263.6, yy, "Tipo"));
    yy += 10;
  }
  linhas.forEach(([codigo, nome, nota, horas, freq, tipo, marca], i) => {
    itens.push(t(20, yy, codigo), t(52, yy, nome));
    if (nota !== null) itens.push(t(221.7, yy, nota));
    itens.push(t(String(horas).length > 2 ? 235 : 238.3, yy, String(horas)), t(freq === "FI" ? 253.7 : 251.3, yy, freq), t(266.8, yy, tipo));
    if (marca) itens.push(t(284.3, yy, marca));
    if (quebraNome === i) { yy += 6; itens.push(t(52, yy, "(continuação do nome)")); }
    yy += 6;
  });
  if (aprov !== undefined) {
    yy += 4;
    itens.push(t(24, yy, "IA -"), t(38, yy, "6,00"), t(192, yy, "H/A (total ="), t(225, yy, "999"), t(247.2, yy, "aprov ="), t(270, yy, String(aprov)), t(284.1, yy, ")"));
  }
  return itens;
}
const legenda = [
  { pagina: 1, x: 277, y: 659, texto: "Observação:" },
  { pagina: 1, x: 276, y: 705, texto: "Ob = Obrigatória, Op=Optativa, Ex=Extracurso, Rv=Revalidada, (I) = Incompleto," },
];


// Histórico simples de um semestre por linha de `semestres`:
// historicoFalso({ curso, curriculo, nomeCurso, semestres: [{ titulo, linhas, aprov }] })
function historicoFalso({ curso = "237", curriculo = "2023/1", nomeCurso, semestres = [] } = {}) {
  let y = 229;
  const itens = [...cabecalho(curso, curriculo, nomeCurso)];
  semestres.forEach((sem) => {
    itens.push(...semestre({ y, ...sem }));
    y += 21 + sem.linhas.length * 6 + 20;
  });
  return [...itens, ...legenda];
}

module.exports = { COL, cabecalho, semestre, legenda, historicoFalso };
