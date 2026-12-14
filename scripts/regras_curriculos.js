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
// optativas: o que conta como optativa, para o cartão de optativas do Histórico.
//   livre: "permitido" (matéria de qualquer curso da UFSC conta) | "proibido".
//          Sem regra aqui = "nao_informado": o PDF não diz; o site deixa marcar
//          e avisa para confirmar com a coordenação.
//   livreMax: horas-aula máximas de matéria de outro curso (sem = até a carga toda).
//   rolMin: horas-aula mínimas da lista do curso (sem = carga − livreMax).
//   confirmar: true quando o próprio PDF deixa dúvida; aviso: a frase curta que o
//   site mostra ao aluno nesse caso (com "Confirme com a coordenação.").
//   nota: o porquê, para quem lê o código (não vai para o site).
//   atividades (06/12/2026): atividades complementares do PDF que contam como
//     optativa. ids (ou rol: o nome da seção do PDF, e o gerar_db pega todas as
//     matérias dela); max: horas-aula máximas; comoLivre: true quando contam
//     junto com as de outros cursos, dentro do livreMax (Elétrica, Automação).
//     Tem o próprio trecho: sem ele no PDF, as atividades voltam a não contar.
//
// estagio: o estágio que pode ser feito por caminhos diferentes (04/12/2026).
//   caminhos: [{ ids, nome }] — basta cumprir TODAS as matérias de UM caminho;
//   nome é como a tela fala do caminho ("fez o Longo", "fez os 2 curtos").
//   rotulo: o resumo da regra para o aluno ("1 longo ou 2 curtos").
//   As horas contam uma vez só (o caminho mais curto em créditos).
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
    optativas: {
      livre: "permitido",
      trecho: "de disciplinas optativas dentre as oferecidas pelos cursos de graduação da UFSC",
      nota: "Vale qualquer matéria de graduação da UFSC; a lista do curso é só sugestão.",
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

  // ---------- Só a regra de optativas (a carga vem da capa) ----------
  mec_novo: {
    optativas: {
      livre: "proibido",
      trecho: "Disciplinas de outros cursos da UFSC não serão consideradas no cálculo da carga de optativas",
      nota: "Matéria de outro curso da UFSC não conta (Portaria 139/2024).",
      atividades: {
        ids: ["EMC5031", "EMC5032", "EMC5033"],
        max: 54,
        comoLivre: false,
        trecho: "O aluno poderá computar 54h-a de Atividades Complementares de Monitoria",
        nota:
          "Monitoria, 18h por semestre, até 54h, dentro do Bloco Especial. O limite de 72h do Bloco " +
          "Especial (matérias EPS + monitoria) ainda não é conferido pelo site.",
      },
    },
  },
  mec_antigo: {
    optativas: {
      livre: "permitido",
      livreMax: 108,
      trecho: "máximo 108 a de disciplinas Extracurso (EX), de livre escolha",
      nota: "Até 108h de matérias de outros cursos (Portaria 298/2013).",
    },
  },
  prod_plena: {
    optativas: {
      livre: "permitido",
      livreMax: 108,
      confirmar: true,
      aviso: "Não está claro se as 108h de outros cursos ainda valem.",
      trecho: "pode ser cursada em disciplinas extracurriculares de qualquer departamento",
      nota:
        "O PDF diz 378h de optativas no resumo mais recente (Portaria 109/2025), mas um parágrafo da " +
        "Portaria 045/2024 fala em 432h, com 108h de qualquer departamento. Não está claro se as 108h " +
        "livres continuam valendo: o site deixa marcar e pede para confirmar com a coordenação.",
    },
  },
  civil: {
    optativas: {
      livre: "proibido",
      trecho: "deverão cumprir 432h-a em disciplinas pertencentes ao rol de Disciplinas Optativas",
      nota: "As 432h são da lista do curso (até 54h podem ser atividades complementares).",
      atividades: {
        ids: ["ECV2905"],
        max: 54,
        comoLivre: false,
        trecho: "podendo ser validada até 54h-a em Atividades Complementares",
        nota: "A ECV2905 (Atividades Complementares, 54h) conta dentro das 432h da lista.",
      },
    },
  },
  cco: {
    optativas: {
      livre: "permitido",
      livreMax: 144,
      trecho: "extracurriculares ( com carga horária máxima limitada a 144 horas-aula)",
      nota:
        "Até 144h de matérias de outros cursos para quem entrou até 2018.2; quem entrou a partir de " +
        "2019.1 pode até 348h (Portaria 076/2022). O site usa o limite menor.",
    },
  },
  sanitaria: {
    optativas: {
      livre: "permitido",
      livreMax: 54,
      rolMin: 108,
      trecho: "as demais 54h-a podem ser de livre escolha dentro as disciplinas oferecidas na UFSC",
      nota: "Pelo menos 108h da lista do curso; até 54h de outros cursos (Portaria 343/2018).",
    },
  },
  alimentos: {
    optativas: {
      livre: "permitido",
      livreMax: 54,
      trecho: "das quais 54 horas-aula podem ser de livre escolha",
      nota: "Até 54h de matérias de outros cursos.",
    },
  },
  quimica: {
    optativas: {
      livre: "permitido",
      livreMax: 54,
      rolMin: 162,
      trecho: "no mínimo 162 horas-aula devem ser do rol definido na matriz curricular e as demais 54 horas-aula podem",
      nota: "Pelo menos 162h da lista do curso; até 54h de outros cursos (Portaria 171/2011).",
    },
  },
  automacao_antigo: {
    cargaOptativas: {
      valor: 504,
      trecho: "O aluno deverá cumprir 432 horas-aula em disciplinas deste rol",
      nota:
        "A capa não diz. O PDF pede 432h no rol das profissionalizantes + 72h nas livres (\"72 horas-aula em " +
        "disciplinaas deste rol ou qualquer de livre escolha\"), e as fases sugerem 216h (8ª) + 288h (9ª) = 504h. " +
        "Uma observação antiga do PDF dispensa 108h de optativas, sem dizer de quem: em dúvida, vale o número " +
        "que três trechos confirmam (504).",
    },
    optativas: {
      livre: "permitido",
      livreMax: 72,
      rolMin: 432,
      trecho: "72 horas-aula em disciplinaas deste rol ou qualquer de livre escolha",
      nota:
        "432h das profissionalizantes + 72h livres (da lista de livres ou qualquer matéria da UFSC). " +
        "A DAS5100 (Atividades Complementares, 72h) está na lista de livres, então já conta como optativa.",
    },
  },
  automacao: {
    cargaOptativas: {
      valor: 468,
      trecho: "O estudante deverá cumprir 468h-a (390 horas) em disciplinas optativas",
      nota:
        "A capa diz 432 H/A, que são só as optativas profissionalizantes. As regras de integralização " +
        "do próprio PDF somam 468h-a: 432h profissionalizantes + 36h livres.",
    },
    optativas: {
      livre: "permitido",
      livreMax: 36,
      rolMin: 432,
      trecho:
        "36h-a deverão ser cursadas em disciplinas optativas livres do rol de optativas do currículo ou " +
        "atividades complementares ou qualquer disciplina da UFSC",
      nota: "432h de optativas profissionalizantes + 36h livres (qualquer matéria da UFSC ou atividades complementares).",
      atividades: {
        ids: ["DAS5200"],
        max: 36,
        comoLivre: true,
        trecho: "Poderão ser computas 36h-a de atividades complementares para fins de cumprimento da carga horária de disciplinas optativas livres",
        nota: "A DAS5200 (Atividades Complementares, 36h) conta nas 36h livres, junto com as matérias de outros cursos.",
      },
    },
  },
  eletrica: {
    optativas: {
      livre: "permitido",
      livreMax: 144,
      rolMin: 288,
      trecho: "As demais 144 horas-aula podem ser de livre escolha dentre as disciplinas",
      nota:
        "Pelo menos 288h em 4 das 6 áreas de especialização; até 144h de outros cursos, que podem ser " +
        "trocadas por atividades complementares (Portaria 347/2014).",
      atividades: {
        rol: "Atividades Complementares",
        max: 144,
        comoLivre: true,
        trecho:
          "O aluno pode validar até 144 h/a em Atividades Complementares em substituição e/ou complementação " +
          "às 144 horas-aula disciplinas de livre escolha",
        nota: "Monitoria, pesquisa e extensão (EEL7853 a EEL7882) contam nas 144h livres, junto com as matérias de outros cursos.",
      },
    },
    estagio: {
      rotulo: "1 longo ou 2 curtos",
      caminhos: [
        { ids: ["EEL7872"], nome: "o Longo" },
        { ids: ["EEL7830", "EEL7871"], nome: "os 2 curtos" },
      ],
      trecho: "O Estágio poderá ser cumprido em um único programa de 360h/a (EEL 7872), OU um dois programas de 180 horas",
      nota: "Os três estágios estão como obrigatórios na 9ª fase, mas a regra pede 360h: o Longo OU o Curto I + Curto II.",
    },
  },
  eletronica: {
    estagio: {
      rotulo: "1 longo ou 2 curtos",
      caminhos: [
        { ids: ["EEL7903"], nome: "o Longo" },
        { ids: ["EEL7901", "EEL7902"], nome: "os 2 curtos" },
      ],
      trecho: "ser cumprida em uma única disciplina de 360 h-a ou em duas disciplinas de 180 h-a cada",
      nota: "Os estágios estão na seção de optativas (Estágio Curricular), mas 360h de estágio são obrigatórias.",
    },
  },
  sin: {
    optativas: {
      livre: "permitido",
      livreMax: 72,
      rolMin: 216,
      trecho: "as demais 72horas-aula podem ser de livre escolha dentre as disciplinas oferecidas pela UFSC",
      nota: "Pelo menos 216h da lista do curso; até 72h de outros cursos.",
    },
  },
};
