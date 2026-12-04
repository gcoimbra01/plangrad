// regras_curriculos.js — regras de integralização que estão em TEXTO LIVRE nos
// PDFs do CAGR e que o leitor (gerar_db_v3.js) não consegue tirar sozinho.
//
// Cada número traz o trecho do PDF de onde saiu. O gerar_db_v3 só aplica a
// regra se achar o trecho no PDF (ignorando maiúsculas e espaços). Se o CAGR
// mudar o texto, o trecho some, a regra NÃO é aplicada e o gerar_db avisa:
// vale de novo o que vier da capa (ou o padrão de 288h). Assim um PDF novo
// nunca herda em silêncio um número velho.
//
// cargaOptativas: carga mínima de optativas, em horas-aula. Precedência:
// regra daqui (texto do PDF) > "Optativas Profissionais: N H/A" da capa > 288.
// Por quê: nesses cursos a capa não traz o número, ou traz um que o resto do
// PDF desmente (ver as notas). Levantamento de 04/12/2026.
//
// Fora daqui de propósito: Ciências da Computação 2007.1. O texto fala em
// "mínimo de 288" de optativas, mas dentro de um bloco de 432h-a (quem entrou
// até 2018.2) ou 672h-a (a partir de 2019.1) que soma optativas,
// extracurriculares e atividades complementares. A regra depende do ano de
// entrada e fica para a tabela de regras completa; até lá vale a capa (432).

module.exports = {
  materiais: {
    cargaOptativas: {
      valor: 474,
      trecho: "deverão cumprir no mínimo 474h-a em disciplinas optativas",
      nota:
        "A capa não informa. O resumo de carga horária do próprio PDF repete 474. " +
        "Exceção da mesma portaria: quem foi aprovado em MTM3100 (Pré-Cálculo) precisa de 402h-a.",
    },
  },
  prod_civil: {
    cargaOptativas: {
      valor: 108,
      trecho: "carga horária mínima de 108h-a de disciplinas optativas",
      nota:
        "A capa não informa. Bate com as vagas de optativa nas fases (72h na 4ª + 36h na 10ª) " +
        "e com o total da capa: 235 créditos obrigatórios × 18 + 108 = 4338h-a.",
    },
  },
  prod_eletrica: {
    cargaOptativas: {
      valor: 198,
      trecho: "carga horária mínima de 198h-a de disciplinas optativas",
      nota:
        "A capa não informa. Bate com as vagas de optativa nas fases (54h na 3ª + 72h na 8ª + 72h na 10ª) " +
        "e com o total da capa: 230 créditos obrigatórios × 18 + 198 = 4338h-a.",
    },
  },
  prod_mecanica: {
    cargaOptativas: {
      valor: 126,
      trecho: "carga horária mínima de 126h-a de disciplinas optativas",
      nota:
        "CONFLITO: a capa diz 270 H/A. Vale o texto, porque bate com as vagas de optativa nas fases " +
        "(72h na 8ª + 54h na 10ª) e com o total da capa: 234 créditos obrigatórios × 18 + 126 = 4338h-a. " +
        "Confirmar com a coordenação quando possível.",
    },
  },
};
