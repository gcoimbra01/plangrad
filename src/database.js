// Arquivo gerado automaticamente via extração de PDFs (parser v3)

export const CENTROS = ["CTC"];

export const CURSOS = {
  "mec_novo": {
    "id": "mec_novo",
    "nome": "Engenharia Mecânica (Novo)",
    "centro": "CTC",
    "codigoCurso": "203",
    "curriculo": "20251",
    "limites": {
      "cargaOptativas": 288,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 13,
      "aulasMax": 29,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "proibido",
        "atividades": {
          "ids": [
            "EMC5031",
            "EMC5032",
            "EMC5033"
          ],
          "max": 54,
          "comoLivre": false
        }
      }
    },
    "disciplinas": [
      {
        "id": "EGR5213",
        "nome": "Representação Gráfica Espacial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EMC5000",
        "nome": "Cálculo 1 Aplicado à Engenharia Mecânica",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EMC5004",
        "nome": "Introdução à Engenharia Mecânica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EMC5092",
        "nome": "Introdução à Ciência dos Materiais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5201"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EMC5500",
        "nome": "Introdução à Pesquisa e Extensão (EXT 36h-a)",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5231"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5801"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5214",
        "nome": "Desenho e Modelagem Geométrica",
        "cred": 6,
        "req": [
          [
            "EGR5213"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5132",
        "nome": "Estática",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5103"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5510",
        "nome": "Cálculo 2 Aplicado à Engenharia Mecânica",
        "cred": 1,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5112"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5803"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5812"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5128",
        "nome": "Mecânica dos Sólidos A",
        "cred": 4,
        "req": [
          [
            "EMC5132",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5405",
        "nome": "Fundamentos da Termodinâmica",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5520",
        "nome": "Materiais Metálicos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5521",
        "nome": "Cálculo 3 Aplicado à Engenharia Mecânica",
        "cred": 1,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5232"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5804"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5814"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5223",
        "nome": "Estatística e Metrologia para Engenheiros",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5302",
        "nome": "Metodologia de Projeto em Engenharia Mecânica",
        "cred": 4,
        "req": [
          [
            "EGR5214",
            "EMC5004"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5418",
        "nome": "Termodinâmica Aplicada",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5806",
        "nome": "Cálculo 4 Aplicado à Engenharia Mecânica",
        "cred": 1,
        "req": [
          [
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5807",
        "nome": "Mecânica dos Sólidos B",
        "cred": 4,
        "req": [
          [
            "EMC5128"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5133"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5802",
            "MTM5814"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL5113",
        "nome": "Eletrotécnica Geral",
        "cred": 2,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5110",
        "nome": "Laboratório em Propriedades Mecânicas",
        "cred": 3,
        "req": [
          [
            "EMC5092",
            "EMC5807"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5202",
        "nome": "Usinagem dos Materiais",
        "cred": 4,
        "req": [
          [
            "EMC5520"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5361",
        "nome": "Dinâmica de Corpos Rígidos",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5207"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5407",
        "nome": "Mecânica dos Fluidos I",
        "cred": 4,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5506",
        "nome": "Laboratório em Ciências Térmicas",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS5229",
        "nome": "Organização Industrial",
        "cred": 3,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5003",
        "nome": "Tecnologia e Desenvolvimento",
        "cred": 3,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5336",
        "nome": "Controle de Sistemas Dinâmicos",
        "cred": 4,
        "req": [
          [
            "MTM3104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5417",
        "nome": "Transmissão de Calor",
        "cred": 4,
        "req": [
          [
            "EMC5405",
            "INE5201",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5505",
        "nome": "Mecanismos",
        "cred": 4,
        "req": [
          [
            "EMC5361"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5123"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5507",
        "nome": "Elementos de Máquinas",
        "cred": 4,
        "req": [
          [
            "EMC5807"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5335"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5509",
        "nome": "Conformação de Metais",
        "cred": 3,
        "req": [
          [
            "EMC5520",
            "EMC5807"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5550",
        "nome": "Estrutura, propriedades e Processamento de Polímeros",
        "cred": 3,
        "req": [
          [
            "EMC5092"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5005",
        "nome": "Projeto Integrado em Engenharia Mecânica",
        "cred": 4,
        "req": [
          [
            "EMC5302"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5006",
        "nome": "Eletrônica",
        "cred": 4,
        "req": [
          [
            "EEL5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5404",
        "nome": "Transmissão de Calor II",
        "cred": 3,
        "req": [
          [
            "EMC5407",
            "EMC5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5419",
        "nome": "Mecânica de Fluidos II",
        "cred": 3,
        "req": [
          [
            "EMC5407",
            "MTM3104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5443",
        "nome": "Fundamentos de Sistemas Hidráulicos e Pneumáticos",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5600",
        "nome": "Fundamentos de Vibrações",
        "cred": 4,
        "req": [
          [
            "EMC5361",
            "EMC5807"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5140"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5800",
        "nome": "Soldagem",
        "cred": 4,
        "req": [
          [
            "EEL5113",
            "EMC5520"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5210",
        "nome": "Laboratório em Manufatura e Metrologia",
        "cred": 4,
        "req": [
          [
            "EMC5202",
            "EMC5223",
            "EMC5302",
            "EMC5509"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EMC5508",
        "nome": "Mecânica dos Sólidos Computacional",
        "cred": 4,
        "req": [
          [
            "EMC5807"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EMC5801",
        "nome": "Planejamento do Projeto Final de Curso",
        "cred": 2,
        "req": [],
        "reqHoras": 2200,
        "equivalentes": [
          [
            "EMC5021"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EMC5802",
        "nome": "Mecânica dos Fluídos Computacional",
        "cred": 4,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EMC5803",
        "nome": "Projeto Final de Curso",
        "cred": 5,
        "req": [
          [
            "EMC5801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5022"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC5804",
        "nome": "Análise Integrada de Sistemas Térmicos",
        "cred": 4,
        "req": [
          [
            "EMC5404",
            "EMC5419"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS5146",
        "nome": "Introdução à Engenharia Ambiental",
        "cred": 2,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC5805",
        "nome": "Estágio Profissional em Engenharia Mecânica",
        "cred": 18,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [
          [
            "EMC5522"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EMC5007",
        "nome": "Aspectos de Segurança do Trabalho",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5091",
        "nome": "Estágio Profissional 2",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5219",
        "nome": "Tecnologia de Comando Numérico",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5227",
        "nome": "Automação de Processos de Soldagem",
        "cred": 3,
        "req": [
          [
            "EEL5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5236",
        "nome": "Medição de Grandezas Mecânicas",
        "cred": 4,
        "req": [
          [
            "EMC5223"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5251",
        "nome": "Introdução à Robótica Industrial",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5275",
        "nome": "Tecnologia da Usinagem com Ferramentas de Geometria Definida",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5279",
        "nome": "Projeto de Sistemas de Qualidade",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5317",
        "nome": "Controle de Ruído",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5356",
        "nome": "Veículos Automotores I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5413",
        "nome": "Introdução aos Escoamentos Multifásicos",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5432",
        "nome": "Análise Experimental de Máquinas e Sistemas Térmicos",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5452",
        "nome": "Conservação de e Energia",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5464",
        "nome": "Tópicos de Sistemas Hidráulicos",
        "cred": 3,
        "req": [
          [
            "EMC5336",
            "EMC5443"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5465",
        "nome": "Tópicos de Pneumática",
        "cred": 3,
        "req": [
          [
            "EMC5443"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5471",
        "nome": "Geração e Distribuição de Vapor",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5489",
        "nome": "Energias Renováveis",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5808",
        "nome": "Engenharia Integrada por Computador e Sistemas CAx CAD/CAM/CAx/CNC",
        "cred": 3,
        "req": [
          [
            "EGR5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC5809",
        "nome": "Manufatura auxiliada por computador, programação e simulação da usinagem",
        "cred": 4,
        "req": [
          [
            "EGR5214",
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC6200",
        "nome": "Construindo Carreira em Engenharia",
        "cred": 4,
        "req": [],
        "reqHoras": 800,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC6279",
        "nome": "Projeto de Sistemas de Qualidade",
        "cred": 4,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "EMC7090",
        "nome": "Empreendedorismo: Startups",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica"
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS5235",
        "nome": "Planejamento e Controle da Produção",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS5240",
        "nome": "Gerenciamento de Projetos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS7005",
        "nome": "Pesquisa Operacional",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS7010",
        "nome": "Gestão Patrimonial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS7013",
        "nome": "Empreendedorismo",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS7018",
        "nome": "Análise Gerencial de Custos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS7019",
        "nome": "Engenharia Econômica",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS7020",
        "nome": "Ergonomia",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS7022",
        "nome": "Engenharia do Trabalho",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EPS7026",
        "nome": "Logística Empresarial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LSB7904"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas do Bloco Especial"
      },
      {
        "id": "EMC5901",
        "nome": "Disciplina de Pós-Graduação I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5902",
        "nome": "Disciplina de Pós-Graduação II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5903",
        "nome": "Disciplina de Pós-Graduação III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5904",
        "nome": "Disciplina de Pós-Graduação IV",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5905",
        "nome": "Disciplina de Pós-Graduação V",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5906",
        "nome": "Disciplina de Pós-Graduação VI",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5908",
        "nome": "Disciplina de Pós-Graduação VIII",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5909",
        "nome": "Disciplina de Pós-Graduação IX",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5910",
        "nome": "Disciplina de Pós-Graduação X",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5911",
        "nome": "Disciplina de Pós-Graduação XI",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5243",
        "nome": "Tópicos Especiais em Fabricação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5292",
        "nome": "Tópicos Especiais em Fabricação II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5293",
        "nome": "Tópicos Especiais em Fabricação III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5294",
        "nome": "Tópicos Especiais em Fabricação IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5295",
        "nome": "Tópicos Especiais em Fabricação V",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5296",
        "nome": "Tópicos Especiais em Fabricação VI",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5297",
        "nome": "Tópicos Especiais em Fabricação VII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5298",
        "nome": "Tópicos Especiais em Fabricação VIII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5322",
        "nome": "Tópicos Especiais em Projeto",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5362",
        "nome": "Tópicos Especiais em Projeto II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5363",
        "nome": "Tópicos Especiais em Projeto III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5364",
        "nome": "Tópicos Especiais em Projeto IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5365",
        "nome": "Tópicos Especiais em Projeto V",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5366",
        "nome": "Tópicos Especiais em Projeto VI",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5367",
        "nome": "Tópicos Especiais em Projeto VII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5368",
        "nome": "Tópicos Especiais em Projeto VIII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5482",
        "nome": "Tópicos Especiais Ciências Térmicas II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5483",
        "nome": "Tópicos Especiais Ciências Térmicas III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5484",
        "nome": "Tópicos Especiais Ciências Térmicas IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5485",
        "nome": "Tópicos Especiais Ciências Térmicas V",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5486",
        "nome": "Tópicos Especiais Ciências Térmicas VI",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5487",
        "nome": "Tópicos Especiais Ciências Térmicas VII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5488",
        "nome": "Tópicos Especiais Ciências Térmicas VIII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Pós-Graduação"
      },
      {
        "id": "EMC5955",
        "nome": "Intercâmbio Projeto 1",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5956",
        "nome": "Intercâmbio Projeto 2",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5957",
        "nome": "Intercâmbio Projeto 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5958",
        "nome": "Intercâmbio Projeto 4",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5959",
        "nome": "Intercâmbio Projeto 5",
        "cred": 36,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5960",
        "nome": "Intercâmbio Projeto 6",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5961",
        "nome": "Intercâmbio Projeto 7",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5962",
        "nome": "Intercâmbio Projeto 8",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5963",
        "nome": "Intercâmbio Projeto 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5964",
        "nome": "Intercâmbio Projeto 10",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5965",
        "nome": "Intercâmbio Projeto 11",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5966",
        "nome": "Intercâmbio Projeto 12",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5967",
        "nome": "Intercâmbio Termo 1",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5968",
        "nome": "Intercâmbio Termo 2",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5969",
        "nome": "Intercâmbio Termo 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5970",
        "nome": "Intercâmbio Termo 4",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5971",
        "nome": "Intercâmbio Termo 5",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5972",
        "nome": "Intercâmbio Termo 6",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5973",
        "nome": "Intercâmbio Termo 7",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5974",
        "nome": "Intercâmbio Termo 8",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5975",
        "nome": "Intercâmbio Termo 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5976",
        "nome": "Intercâmbio termo 10",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5977",
        "nome": "Intercâmbio Termo 11",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5978",
        "nome": "Intercâmbio Termo 12",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5979",
        "nome": "Intercâmbio Fabricação 1",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5980",
        "nome": "Intercâmbio Fabricação 2",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5981",
        "nome": "Intercâmbio Fabricação 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5982",
        "nome": "Intercâmbio Fabricação 4",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5983",
        "nome": "Intercâmbio Fabricação 5",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5984",
        "nome": "Intercâmbio Fabricação 6",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5985",
        "nome": "Intercâmbio de Fabricação 7",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5986",
        "nome": "Intercâmbio de Fabricação 8",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5987",
        "nome": "Intercâmbio de Fabricação 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5988",
        "nome": "Intercâmbio de Fabricação 10",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5989",
        "nome": "Intercâmbio de Fabricação 11",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5990",
        "nome": "Intercâmbio Fabricação 12",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Engenharia Mecânica - intercâmbio"
      },
      {
        "id": "EMC5041",
        "nome": "Intercâmbio Extra Curso 1",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5042",
        "nome": "Intercâmbio Extra Curso 2",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5043",
        "nome": "Intercâmbio Extra Curso 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5044",
        "nome": "Intercâmbio Extra Curso 4",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5045",
        "nome": "Intercâmbio Extra Curso 5",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5046",
        "nome": "Intercâmbio Extra Curso 6",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5047",
        "nome": "Intercâmbio Extra Curso 7",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5048",
        "nome": "Intercâmbio Extra Curso 8",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5049",
        "nome": "Intercâmbio Extra Curso 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5050",
        "nome": "Intercâmbio Extra Curso 10",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5051",
        "nome": "Intercâmbio Extra Curso 11",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5052",
        "nome": "Intercâmbio Extra Curso 12",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio Extra Curso"
      },
      {
        "id": "EMC5950",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio e Duplo Diploma"
      },
      {
        "id": "EMC5951",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio e Duplo Diploma"
      },
      {
        "id": "EMC5952",
        "nome": "Programa de Intercâmbio III",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio e Duplo Diploma"
      },
      {
        "id": "EMC5953",
        "nome": "Programa de Intercâbio IV",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio e Duplo Diploma"
      },
      {
        "id": "EMC5954",
        "nome": "Programa de Intercâmbio V",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas de Intercâmbio e Duplo Diploma"
      },
      {
        "id": "EMC5031",
        "nome": "Atividades Complementares de Monitoria I - 18 h/aulas",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EMC5032",
        "nome": "Atividades Complementares de Monitoria II - 18 h/aulas",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EMC5033",
        "nome": "Atividades Complementares de Monitoria III - 18 h/aulas",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EMC7000",
        "nome": "Atividades de Extensão (ações em projetos, cursos e eventos)",
        "cred": 24,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Ações de Extensão"
      }
    ]
  },
  "mec_antigo": {
    "id": "mec_antigo",
    "nome": "Engenharia Mecânica (Antigo)",
    "centro": "CTC",
    "codigoCurso": "203",
    "curriculo": "20061",
    "limites": {
      "cargaOptativas": 576,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 13,
      "aulasMax": 29,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 108
      }
    },
    "disciplinas": [
      {
        "id": "EGR5213",
        "nome": "Representação Gráfica Espacial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EMC5004",
        "nome": "Introdução à Engenharia Mecânica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EQA5116",
        "nome": "Química Tecnológica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EQA5119",
        "nome": "Química Tecnológica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EQA5116"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5231"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5161"
          ],
          [
            "MTM5801"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5214",
        "nome": "Desenho e Modelagem Geométrica",
        "cred": 6,
        "req": [
          [
            "EGR5213"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5604",
            "EGR5623"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5132",
        "nome": "Estática",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5102",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5102",
            "MTM3101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5050"
          ],
          [
            "FSC5103"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5102",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5102",
            "MTM3101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5112"
          ],
          [
            "FSC5132"
          ],
          [
            "FSC5137"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5122"
          ],
          [
            "FSC5124"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5162"
          ],
          [
            "MTM5803"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ],
          [
            "MTM5812"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5128",
        "nome": "Mecânica dos Sólidos A",
        "cred": 4,
        "req": [
          [
            "EMC5132",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5201",
        "nome": "Materiais de Engenharia",
        "cred": 4,
        "req": [
          [
            "EQA5116"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5101",
            "EMC5102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5223",
        "nome": "Estatística e Metrologia para Engenheiros",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5222",
            "INE5108"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5405",
        "nome": "Fundamentos da Termodinâmica",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3120"
          ],
          [
            "FSC5112",
            "FSC5137",
            "MTM5162"
          ],
          [
            "FSC5112",
            "FSC5137",
            "MTM3101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5401"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201"
          ],
          [
            "INE5231"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5232"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5163"
          ],
          [
            "MTM5804"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5162"
          ],
          [
            "MTM5814"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5138",
        "nome": "Mecânica dos Sólidos B",
        "cred": 6,
        "req": [
          [
            "EMC5128"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5121",
            "EMC5129"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5302",
        "nome": "Metodologia de Projeto em Engenharia Mecânica",
        "cred": 4,
        "req": [
          [
            "EGR5214",
            "EMC5004"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5361",
        "nome": "Dinâmica de Corpos Rígidos",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3120"
          ],
          [
            "FSC5101",
            "MTM5162"
          ],
          [
            "FSC5102",
            "MTM5162"
          ],
          [
            "FSC5101",
            "MTM3102"
          ],
          [
            "FSC5102",
            "MTM3102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5207"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5407",
        "nome": "Mecânica dos Fluidos I",
        "cred": 4,
        "req": [
          [
            "EMC5401",
            "EMC5132"
          ],
          [
            "EMC5401",
            "FSC5050"
          ],
          [
            "EMC5401",
            "FSC5103"
          ],
          [
            "EMC5405",
            "EMC5132"
          ],
          [
            "EMC5405",
            "FSC5050"
          ],
          [
            "EMC5405",
            "FSC5103"
          ],
          [
            "MTM3103"
          ],
          [
            "MTM5117"
          ],
          [
            "MTM5163"
          ],
          [
            "MTM5803"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5445"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5418",
        "nome": "Termodinâmica Aplicada",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5406"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5164"
          ],
          [
            "MTM5802"
          ],
          [
            "MTM5814"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5110",
        "nome": "Laboratório em Propriedades Mecânicas",
        "cred": 3,
        "req": [
          [
            "EMC5138",
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5123",
        "nome": "Mecanismos",
        "cred": 3,
        "req": [
          [
            "EMC5361"
          ],
          [
            "FSC5207"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5202",
        "nome": "Usinagem dos Materiais",
        "cred": 4,
        "req": [
          [
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5240"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5203",
        "nome": "Conformação de Metais e Moldagem de Polímeros",
        "cred": 4,
        "req": [
          [
            "EMC5201",
            "EMC5223"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5241",
            "EMC5261"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5410",
        "nome": "Laboratório em Ciências Térmicas",
        "cred": 2,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5417",
        "nome": "Transmissão de Calor",
        "cred": 4,
        "req": [
          [
            "EMC5405",
            "INE5201",
            "MTM3103"
          ],
          [
            "EMC5405",
            "INE5201",
            "MTM5163"
          ],
          [
            "EMC5405",
            "INE5231",
            "MTM3103"
          ],
          [
            "EMC5405",
            "INE5231",
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5403"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5419",
        "nome": "Mecânica de Fluidos II",
        "cred": 3,
        "req": [
          [
            "EMC5407",
            "MTM3104"
          ],
          [
            "MTM5164"
          ],
          [
            "MTM5166"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5408"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5133"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL5113",
        "nome": "Eletrotécnica Geral",
        "cred": 2,
        "req": [
          [
            "FSC5113"
          ],
          [
            "FSC5133"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5114"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5005",
        "nome": "Projeto Integrado em Engenharia Mecânica",
        "cred": 4,
        "req": [
          [
            "EMC5302",
            "INE5232"
          ],
          [
            "EMC5302",
            "INE5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5210",
        "nome": "Laboratório em Manufatura e Metrologia",
        "cred": 4,
        "req": [
          [
            "EMC5202",
            "EMC5203",
            "EMC5223",
            "EMC5302"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5335",
        "nome": "Elementos de Máquinas",
        "cred": 5,
        "req": [
          [
            "EMC5123",
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5330",
            "EMC5332"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5336",
        "nome": "Controle de Sistemas Dinâmicos",
        "cred": 4,
        "req": [
          [
            "MTM3104"
          ],
          [
            "MTM5164"
          ],
          [
            "MTM5166"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5404",
        "nome": "Transmissão de Calor II",
        "cred": 3,
        "req": [
          [
            "EMC5407",
            "EMC5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5443",
        "nome": "Fundamentos de Sistemas Hidráulicos e Pneumáticos",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5003",
        "nome": "Tecnologia e Desenvolvimento",
        "cred": 3,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5006",
        "nome": "Eletrônica",
        "cred": 4,
        "req": [
          [
            "EEL5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5281"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5140",
        "nome": "Controle de Vibrações",
        "cred": 4,
        "req": [
          [
            "EMC5121",
            "EMC5361",
            "MTM3104"
          ],
          [
            "EMC5121",
            "EMC5361",
            "MTM5164"
          ],
          [
            "EMC5121",
            "EMC5361",
            "MTM5804"
          ],
          [
            "EMC5121",
            "FSC5207",
            "MTM3104"
          ],
          [
            "EMC5121",
            "FSC5207",
            "MTM5164"
          ],
          [
            "EMC5121",
            "FSC5207",
            "MTM5804"
          ],
          [
            "EMC5129",
            "EMC5361",
            "MTM3104"
          ],
          [
            "EMC5129",
            "EMC5361",
            "MTM5164"
          ],
          [
            "EMC5129",
            "EMC5361",
            "MTM5804"
          ],
          [
            "EMC5129",
            "FSC5207",
            "MTM3104"
          ],
          [
            "EMC5129",
            "FSC5207",
            "MTM5164"
          ],
          [
            "EMC5129",
            "FSC5207",
            "MTM5804"
          ],
          [
            "EMC5138",
            "EMC5361",
            "MTM3104"
          ],
          [
            "EMC5138",
            "EMC5361",
            "MTM5164"
          ],
          [
            "EMC5138",
            "EMC5361",
            "MTM5804"
          ],
          [
            "EMC5138",
            "FSC5207",
            "MTM3104"
          ],
          [
            "EMC5138",
            "FSC5207",
            "MTM5164"
          ],
          [
            "EMC5138",
            "FSC5207",
            "MTM5804"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5204",
        "nome": "Soldagem",
        "cred": 2,
        "req": [
          [
            "EEL5113",
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5262"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ENS5146",
        "nome": "Introdução à Engenharia Ambiental",
        "cred": 2,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [
          [
            "ECZ5102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS5229",
        "nome": "Organização Industrial",
        "cred": 3,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [
          [
            "EPS5209"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5021",
        "nome": "Planejamento do Trabalho de Curso",
        "cred": 2,
        "req": [],
        "reqHoras": 2200,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EMC5022",
        "nome": "Trabalho de Curso",
        "cred": 10,
        "req": [
          [
            "EMC5021"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC5522",
        "nome": "Estágio Profissional em Engenharia Mecânica",
        "cred": 22,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EMC5430",
        "nome": "Introdução à Energia Solar",
        "cred": 4,
        "req": [
          [
            "EMC5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5432",
        "nome": "Análise Experimental de Máquinas e Sistemas Térmicos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5246",
        "nome": "Administração de Operações de Manufatura",
        "cred": 3,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Área de Fabricação"
      },
      {
        "id": "EMC5295",
        "nome": "Tópicos Especiais em Fabricação V",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Área de Fabricação"
      },
      {
        "id": "EMC5296",
        "nome": "Tópicos Especiais em Fabricação VI",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Área de Fabricação"
      },
      {
        "id": "EMC5297",
        "nome": "Tópicos Especiais em Fabricação VII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Área de Fabricação"
      },
      {
        "id": "EMC5298",
        "nome": "Tópicos Especiais em Fabricação VIII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Área de Fabricação"
      },
      {
        "id": "EMC5299",
        "nome": "Tópicos de Visão Computacional Aplicada à Engenharia",
        "cred": 3,
        "req": [
          [
            "EMC5332"
          ],
          [
            "INE5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Área de Fabricação"
      },
      {
        "id": "EMC5031",
        "nome": "Atividades Complementares de Monitoria I - 18 h/aulas",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EMC5032",
        "nome": "Atividades Complementares de Monitoria II - 18 h/aulas",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EMC5033",
        "nome": "Atividades Complementares de Monitoria III - 18 h/aulas",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EMC5035",
        "nome": "Instrumentação Virtual Aplicada - Hardware e Software e Processamento de Sinais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS5227",
        "nome": "Planejamento Industrial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS5235",
        "nome": "Planejamento e Controle da Produção",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS5240",
        "nome": "Gerenciamento de Projetos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7005",
        "nome": "Pesquisa Operacional",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7010",
        "nome": "Gestão Patrimonial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7013",
        "nome": "Empreendedorismo",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7014",
        "nome": "Redes de Empresa",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7018",
        "nome": "Análise Gerencial de Custos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7019",
        "nome": "Engenharia Econômica",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7020",
        "nome": "Ergonomia",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7022",
        "nome": "Engenharia do Trabalho",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7026",
        "nome": "Logística Empresarial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EPS7033",
        "nome": "Gestão da Inovação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais - Optativas Bloco Especial"
      },
      {
        "id": "EMC5901",
        "nome": "Disciplina de Pós-Graduação I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5902",
        "nome": "Disciplina de Pós-Graduação II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5903",
        "nome": "Disciplina de Pós-Graduação III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5904",
        "nome": "Disciplina de Pós-Graduação IV",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5905",
        "nome": "Disciplina de Pós-Graduação V",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5906",
        "nome": "Disciplina de Pós-Graduação VI",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5908",
        "nome": "Disciplina de Pós-Graduação VIII",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5909",
        "nome": "Disciplina de Pós-Graduação IX",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5910",
        "nome": "Disciplina de Pós-Graduação X",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5911",
        "nome": "Disciplina de Pós-Graduação XI",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Pós-Graduação"
      },
      {
        "id": "EMC5950",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5951",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "EMC5950"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5952",
        "nome": "Programa de Intercâmbio III",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5953",
        "nome": "Programa de Intercâbio IV",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5954",
        "nome": "Programa de Intercâmbio V",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5955",
        "nome": "Intercâmbio Projeto 1",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5956",
        "nome": "Intercâmbio Projeto 2",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5957",
        "nome": "Intercâmbio Projeto 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5958",
        "nome": "Intercâmbio Projeto 4",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5959",
        "nome": "Intercâmbio Projeto 5",
        "cred": 36,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5960",
        "nome": "Intercâmbio Projeto 6",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5961",
        "nome": "Intercâmbio Projeto 7",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5962",
        "nome": "Intercâmbio Projeto 8",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5963",
        "nome": "Intercâmbio Projeto 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5964",
        "nome": "Intercâmbio Projeto 10",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5965",
        "nome": "Intercâmbio Projeto 11",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5966",
        "nome": "Intercâmbio Projeto 12",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5967",
        "nome": "Intercâmbio Termo 1",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5968",
        "nome": "Intercâmbio Termo 2",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5969",
        "nome": "Intercâmbio Termo 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5970",
        "nome": "Intercâmbio Termo 4",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5971",
        "nome": "Intercâmbio Termo 5",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5972",
        "nome": "Intercâmbio Termo 6",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5973",
        "nome": "Intercâmbio Termo 7",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5974",
        "nome": "Intercâmbio Termo 8",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5975",
        "nome": "Intercâmbio Termo 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5976",
        "nome": "Intercâmbio termo 10",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5977",
        "nome": "Intercâmbio Termo 11",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5978",
        "nome": "Intercâmbio Termo 12",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5979",
        "nome": "Intercâmbio Fabricação 1",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5980",
        "nome": "Intercâmbio Fabricação 2",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5981",
        "nome": "Intercâmbio Fabricação 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5982",
        "nome": "Intercâmbio Fabricação 4",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5983",
        "nome": "Intercâmbio Fabricação 5",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5984",
        "nome": "Intercâmbio Fabricação 6",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5985",
        "nome": "Intercâmbio de Fabricação 7",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5986",
        "nome": "Intercâmbio de Fabricação 8",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5987",
        "nome": "Intercâmbio de Fabricação 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5988",
        "nome": "Intercâmbio de Fabricação 10",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5989",
        "nome": "Intercâmbio de Fabricação 11",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5990",
        "nome": "Intercâmbio Fabricação 12",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Intercâmbio  e Duplo Diploma"
      },
      {
        "id": "EMC5007",
        "nome": "Aspectos de Segurança do Trabalho",
        "cred": 2,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica - Geral"
      },
      {
        "id": "EMC5010",
        "nome": "Tópicos Especiais - Projeto Fabricação Térmica e Materiais",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica - Geral"
      },
      {
        "id": "EMC5091",
        "nome": "Estágio Profissional 2",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica - Geral"
      },
      {
        "id": "EMC5139",
        "nome": "Mecânica dos Sólidos C",
        "cred": 4,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5141",
        "nome": "Vibrações Mecânicas em Sistemas Lineares",
        "cred": 3,
        "req": [
          [
            "EMC5140"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5151",
        "nome": "Projeto Estrutural com Materiais Plásticos e Compostos",
        "cred": 3,
        "req": [
          [
            "EMC5128"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5251",
        "nome": "Introdução à Robótica Industrial",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5279",
        "nome": "Projeto de Sistemas de Qualidade",
        "cred": 3,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5301",
        "nome": "Introdução ao Projeto Manufatura- computador",
        "cred": 4,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5310",
        "nome": "Projeto de Estruturas",
        "cred": 3,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5315",
        "nome": "Tribologia",
        "cred": 3,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5317",
        "nome": "Controle de Ruído",
        "cred": 3,
        "req": [
          [
            "EMC5140"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5321",
        "nome": "Sistemas CAE/CAD/CAM em Engenharia",
        "cred": 3,
        "req": [
          [
            "EGR5214",
            "MTM3112"
          ],
          [
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5322",
        "nome": "Tópicos Especiais em Projeto",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5323",
        "nome": "Transportadores Industriais",
        "cred": 3,
        "req": [
          [
            "EMC5335"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5325",
        "nome": "Projeto de Máquinas Ferramenta",
        "cred": 3,
        "req": [
          [
            "EMC5335"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5341",
        "nome": "Otimização",
        "cred": 3,
        "req": [
          [
            "MTM3104"
          ],
          [
            "MTM5164"
          ],
          [
            "MTM5166"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5343",
        "nome": "Projeto Estrutural com Materiais Compostos",
        "cred": 3,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5351",
        "nome": "Engenharia de Manutenção e Mantenabilidade",
        "cred": 3,
        "req": [],
        "reqHoras": 2200,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5352",
        "nome": "Introdução ao Projeto Aeronáutico",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5353",
        "nome": "Mecânica dos Sólidos Computacional I",
        "cred": 4,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5354",
        "nome": "Mecânica dos Sólidos Computacional II",
        "cred": 4,
        "req": [
          [
            "EMC5353"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5355",
        "nome": "Projeto de Redutores e Variadores de Velocidade",
        "cred": 4,
        "req": [
          [
            "EMC5123"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5356",
        "nome": "Veículos Automotores I",
        "cred": 4,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5357",
        "nome": "Construção de Automóveis",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5358",
        "nome": "Dinâmica Veicular",
        "cred": 3,
        "req": [
          [
            "EMC5123"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5359",
        "nome": "Projeto Estrutural com Materiais Plásticos e Compostos",
        "cred": 3,
        "req": [
          [
            "EMC5128"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5360",
        "nome": "Análise Dinâmica de Sistemas Mecânicos",
        "cred": 4,
        "req": [
          [
            "EMC5140"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5362",
        "nome": "Tópicos Especiais em Projeto II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5363",
        "nome": "Tópicos Especiais em Projeto III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5364",
        "nome": "Tópicos Especiais em Projeto IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5365",
        "nome": "Tópicos Especiais em Projeto V",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5366",
        "nome": "Tópicos Especiais em Projeto VI",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5367",
        "nome": "Tópicos Especiais em Projeto VII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5368",
        "nome": "Tópicos Especiais em Projeto VIII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5464",
        "nome": "Tópicos de Sistemas Hidráulicos",
        "cred": 3,
        "req": [
          [
            "EMC5443"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5465",
        "nome": "Tópicos de Pneumática",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5508",
        "nome": "Mecânica dos Sólidos Computacional",
        "cred": 4,
        "req": [
          [
            "EMC5128"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC7090",
        "nome": "Empreendedorismo: Startups",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Análise Estrutural e Projeto Mecânico"
      },
      {
        "id": "EMC5209",
        "nome": "Processos de Conformação Contínua",
        "cred": 2,
        "req": [
          [
            "EMC5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5211",
        "nome": "Administração-Produção-Fundamentos da Manufatura Enxuta",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5212",
        "nome": "Textura-Integridade de Superfícies Usinadas",
        "cred": 2,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5213",
        "nome": "Tecnologia-Conformação-Metais- Modelagem de Polímeros",
        "cred": 4,
        "req": [
          [
            "EGR5214",
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5214",
        "nome": "Estrutura e Propriedades de Materiais Metálicos",
        "cred": 3,
        "req": [
          [
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5217",
        "nome": "Trabalho em Chapas",
        "cred": 3,
        "req": [
          [
            "EMC5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5218",
        "nome": "Comando Numérico",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5219",
        "nome": "Tecnologia de Comando Numérico",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5224",
        "nome": "Metalurgia do Pó e Materiais Conjugados",
        "cred": 3,
        "req": [
          [
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5227",
        "nome": "Automação de Processos de Soldagem",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5236",
        "nome": "Medição de Grandezas Mecânicas",
        "cred": 4,
        "req": [
          [
            "EMC5223"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5237",
        "nome": "Processamento de Polímeros",
        "cred": 3,
        "req": [
          [
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5239",
        "nome": "Forjamento em Matriz",
        "cred": 3,
        "req": [
          [
            "EMC5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5242",
        "nome": "Projeto do Experimento para Produtos e Processos Técnica- Taguchi",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5243",
        "nome": "Tópicos Especiais em Fabricação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5244",
        "nome": "Dinâmica e Controle de Sistemas",
        "cred": 3,
        "req": [
          [
            "EMC5336"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5253",
        "nome": "Introdução ao Processamento de Materiais por Laser",
        "cred": 4,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5261",
        "nome": "Tecnologia de Fundição",
        "cred": 2,
        "req": [],
        "reqHoras": 2200,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5272",
        "nome": "Processos de Soldagem",
        "cred": 3,
        "req": [
          [
            "EMC5204"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5273",
        "nome": "Especificação de Procedimentos de Soldagem",
        "cred": 3,
        "req": [
          [
            "EMC5204"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5274",
        "nome": "Tecnologia da Usinagem com Ferramentas de Geometria não Definida",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5275",
        "nome": "Tecnologia da Usinagem com Ferramentas de Geometria Definida",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5277",
        "nome": "Tecnologia de Processos Especiais de Usinagem",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5278",
        "nome": "Economia e Planejamento da Usinagem",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5280",
        "nome": "Planejamento do Processo",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5292",
        "nome": "Tópicos Especiais em Fabricação II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5293",
        "nome": "Tópicos Especiais em Fabricação III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5294",
        "nome": "Tópicos Especiais em Fabricação IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5520",
        "nome": "Materiais Metálicos",
        "cred": 4,
        "req": [
          [
            "EMC5092"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5602",
        "nome": "Projeto de Componentes de Mecânica de Precisão I",
        "cred": 3,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5603",
        "nome": "Projeto de Componente Mecânica Precisão II",
        "cred": 3,
        "req": [],
        "reqHoras": 2200,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5605",
        "nome": "Fabricação Experimental",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5606",
        "nome": "Metrologia Experimental",
        "cred": 4,
        "req": [],
        "reqHoras": 2200,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5609",
        "nome": "Componentes e Projeto de Controles",
        "cred": 3,
        "req": [],
        "reqHoras": 2200,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5614",
        "nome": "Automação e Controle Experimental",
        "cred": 3,
        "req": [
          [
            "EMC5006"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5615",
        "nome": "Sistemas Dinâmicos",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC6200",
        "nome": "Construindo Carreira em Engenharia",
        "cred": 4,
        "req": [],
        "reqHoras": 800,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC6279",
        "nome": "Projeto de Sistemas de Qualidade",
        "cred": 4,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Fabricação"
      },
      {
        "id": "EMC5409",
        "nome": "Escoamento de Fluídos em Meios Porosos",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5411",
        "nome": "Introdução a Microfluidodinâmica",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5412",
        "nome": "Transferência-Calor-Mecânica dos Fluidos Computacional",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5413",
        "nome": "Introdução aos Escoamentos Multifásicos",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5414",
        "nome": "Geradores de Vapor",
        "cred": 2,
        "req": [],
        "reqHoras": 2200,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5415",
        "nome": "Trocadores de Calor",
        "cred": 3,
        "req": [
          [
            "EMC5404",
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5416",
        "nome": "Tubos de Calor e Termossifões",
        "cred": 3,
        "req": [
          [
            "EMC5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5428",
        "nome": "Projeto de Motores a Combustão Interna",
        "cred": 3,
        "req": [
          [
            "EMC5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5429",
        "nome": "Maquinas de Fluxo",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5437",
        "nome": "Experimentos Básicos em Ciências Térmicas",
        "cred": 3,
        "req": [
          [
            "EMC5407",
            "EMC5410"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5444",
        "nome": "Projeto de Sistemas Térmicos",
        "cred": 3,
        "req": [
          [
            "EMC5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5447",
        "nome": "Tubulações Industriais",
        "cred": 3,
        "req": [
          [
            "EMC5471"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5452",
        "nome": "Conservação de e Energia",
        "cred": 3,
        "req": [
          [
            "EMC5406"
          ],
          [
            "EMC5418"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5453",
        "nome": "Projeto em Refrigeração e Ar Condicionado",
        "cred": 3,
        "req": [
          [
            "EMC5472"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5457",
        "nome": "Ventilação Industrial",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5458",
        "nome": "Transporte de Massa",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5459",
        "nome": "Energia Solar",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5471",
        "nome": "Geração e Distribuição de Vapor",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5472",
        "nome": "Princípios de Refrigeração e Condicionamento de Ar",
        "cred": 3,
        "req": [
          [
            "EMC5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5473",
        "nome": "Motores a Combustão Interna",
        "cred": 2,
        "req": [
          [
            "EMC5407",
            "EMC5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5482",
        "nome": "Tópicos Especiais Ciências Térmicas II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5483",
        "nome": "Tópicos Especiais Ciências Térmicas III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5484",
        "nome": "Tópicos Especiais Ciências Térmicas IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5485",
        "nome": "Tópicos Especiais Ciências Térmicas V",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5486",
        "nome": "Tópicos Especiais Ciências Térmicas VI",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5487",
        "nome": "Tópicos Especiais Ciências Térmicas VII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5488",
        "nome": "Tópicos Especiais Ciências Térmicas VIII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5489",
        "nome": "Energias Renováveis",
        "cred": 3,
        "req": [
          [
            "EMC5405",
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5802",
        "nome": "Mecânica dos Fluídos Computacional",
        "cred": 4,
        "req": [
          [
            "EMC5405"
          ],
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5804",
        "nome": "Análise Integrada de Sistemas Térmicos",
        "cred": 4,
        "req": [
          [
            "EMC5404",
            "EMC5419"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Engenharia Mecânica-Área Térmica"
      },
      {
        "id": "EMC5041",
        "nome": "Intercâmbio Extra Curso 1",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5042",
        "nome": "Intercâmbio Extra Curso 2",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5043",
        "nome": "Intercâmbio Extra Curso 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5044",
        "nome": "Intercâmbio Extra Curso 4",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5045",
        "nome": "Intercâmbio Extra Curso 5",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5046",
        "nome": "Intercâmbio Extra Curso 6",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5047",
        "nome": "Intercâmbio Extra Curso 7",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5048",
        "nome": "Intercâmbio Extra Curso 8",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5049",
        "nome": "Intercâmbio Extra Curso 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5050",
        "nome": "Intercâmbio Extra Curso 10",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5051",
        "nome": "Intercâmbio Extra Curso 11",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      },
      {
        "id": "EMC5052",
        "nome": "Intercâmbio Extra Curso 12",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Extra Curso"
      }
    ]
  },
  "prod_plena": {
    "id": "prod_plena",
    "nome": "Engenharia de Produção Plena",
    "centro": "CTC",
    "codigoCurso": "237",
    "curriculo": "20231",
    "limites": {
      "cargaOptativas": 378,
      "horasEstagio": 216,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 31,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 108,
        "confirmar": true,
        "aviso": "Não está claro se as 108h de outros cursos ainda valem."
      }
    },
    "disciplinas": [
      {
        "id": "EGR5213",
        "nome": "Representação Gráfica Espacial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EPS2301",
        "nome": "Programação para Engenharia de Produção I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7001"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EPS2302",
        "nome": "Introdução à Engenharia de Produção",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS5120",
            "EPS7029"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EQA5119",
        "nome": "Química Tecnológica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5214",
        "nome": "Desenho e Modelagem Geométrica",
        "cred": 6,
        "req": [
          [
            "EGR5213"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EPS2320",
        "nome": "Introdução a Sistemas de Produção",
        "cred": 2,
        "req": [
          [
            "EPS2302"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EPS7002",
        "nome": "Probabilidade e Modelos Estocásticos",
        "cred": 4,
        "req": [
          [
            "MTM3110",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5103",
        "nome": "Estática para Engenharia",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5405",
        "nome": "Fundamentos da Termodinâmica",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EPS2330",
        "nome": "Introdução à Economia para Engenharia",
        "cred": 3,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS5222"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EPS7000",
        "nome": "Estatística e Modelos de Previsão",
        "cred": 4,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "EPS2301"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5201",
        "nome": "Materiais de Engenharia",
        "cred": 4,
        "req": [
          [
            "EQA5119"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS2340",
        "nome": "Modelagem e Análise de Decisão",
        "cred": 3,
        "req": [
          [
            "EPS2330",
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7009"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS2341",
        "nome": "Gestão da Segurança e Saúde no Trabalho (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2320",
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS5235",
        "nome": "Planejamento e Controle da Produção",
        "cred": 3,
        "req": [
          [
            "EPS2320",
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5207",
        "nome": "Mecânica II - Dinâmica",
        "cred": 3,
        "req": [
          [
            "FSC5002",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5128",
        "nome": "Mecânica dos Sólidos A",
        "cred": 4,
        "req": [
          [
            "FSC5103",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5202",
        "nome": "Usinagem dos Materiais",
        "cred": 4,
        "req": [
          [
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5236",
        "nome": "Medição de Grandezas Mecânicas",
        "cred": 4,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS2350",
        "nome": "Introdução a Finanças para Engenharia",
        "cred": 3,
        "req": [
          [
            "EPS2330"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7010"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS2351",
        "nome": "Gerenciamento de Projetos (EXT 18h-a)",
        "cred": 4,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7005",
        "nome": "Pesquisa Operacional",
        "cred": 4,
        "req": [
          [
            "EPS2301",
            "EPS2340"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7060",
        "nome": "Gestão Ambiental",
        "cred": 2,
        "req": [
          [
            "EPS2320"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS2306",
        "nome": "Projeto Integrado I (Ext 108h-a)",
        "cred": 6,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS2361",
        "nome": "Análise de Dados",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS2362",
        "nome": "Ergonomia (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2341"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS2363",
        "nome": "Análise de Custos para Engenharia (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2350"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS2381",
        "nome": "Gestão da Qualidade",
        "cred": 2,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7023"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS7019",
        "nome": "Engenharia Econômica",
        "cred": 3,
        "req": [
          [
            "EPS2340",
            "EPS2350"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS7024",
        "nome": "Métodos Quantitativos na Gestão da Produção Industrial",
        "cred": 4,
        "req": [
          [
            "EPS5235",
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL5113",
        "nome": "Eletrotécnica Geral",
        "cred": 2,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5203",
        "nome": "Conformação de Metais e Moldagem de Polímeros",
        "cred": 4,
        "req": [
          [
            "EMC5201",
            "EMC5236"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS2370",
        "nome": "Logística e Cadeia de Suprimentos",
        "cred": 4,
        "req": [
          [
            "EPS2363",
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS2371",
        "nome": "Metodologia de Pesquisa",
        "cred": 2,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS2372",
        "nome": "Engenharia de Métodos",
        "cred": 3,
        "req": [
          [
            "EPS2362"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7022"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS2373",
        "nome": "Simulação de Eventos Discretos (Ext 18h- a)",
        "cred": 4,
        "req": [
          [
            "EPS7005",
            "EPS7024"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS2374",
        "nome": "Gestão de Operações de Serviços",
        "cred": 2,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS2375",
        "nome": "Planejamento de Unidade Produtivas Ext 18h-a)",
        "cred": 4,
        "req": [
          [
            "EPS2306",
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS2307",
        "nome": "Projeto Integrado II (Ext 108h-a)",
        "cred": 6,
        "req": [
          [
            "EPS2306"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS2360",
        "nome": "Engenharia da Qualidade (EXT 18h-a)",
        "cred": 4,
        "req": [
          [
            "EPS2381"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS2380",
        "nome": "Projeto de Instalações (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2372",
            "EPS2375"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS2382",
        "nome": "Desenvolvimento de Produtos",
        "cred": 4,
        "req": [
          [
            "EPS2351"
          ]
        ],
        "reqHoras": 2900,
        "equivalentes": [
          [
            "EPS7021"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS2383",
        "nome": "Manutenção e Confiabilidade",
        "cred": 3,
        "req": [
          [
            "EPS2361",
            "EPS2372"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS2384",
        "nome": "Projeto Final de Curso I",
        "cred": 2,
        "req": [
          [
            "EPS2371"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS2390",
        "nome": "Sistemas de Produção Enxutos (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2370",
            "EPS2372"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EPS2391",
        "nome": "Projeto Final Curso II",
        "cred": 3,
        "req": [
          [
            "EPS2384"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EPS2310",
        "nome": "Estágio Supervisionado em Engenharia de Produção",
        "cred": 12,
        "req": [
          [
            "EPS2382",
            "EPS5235"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [
          [
            "EPS7080"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS0123",
        "nome": "Gerenciamento por Processos (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2351"
          ]
        ],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS0223",
        "nome": "Manufatura Avançada (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2373",
            "EPS2383",
            "EPS7024"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS0323",
        "nome": "Seis Sigma (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2381"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS0423",
        "nome": "Economia Circular (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS7060"
          ]
        ],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS0523",
        "nome": "Planejamento de Sistemas Logísticos (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2370",
            "EPS2373"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS0623",
        "nome": "Gestão da Cadeia de Suprimentos",
        "cred": 3,
        "req": [
          [
            "EPS2370"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS0723",
        "nome": "Modelagem de Sistemas Logísticos",
        "cred": 3,
        "req": [
          [
            "EPS2370",
            "EPS7005"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS2308",
        "nome": "Projeto Integrado III (Modelagem Quantitativa de Dados ( Ext 108h-a)",
        "cred": 6,
        "req": [
          [
            "EPS2307"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3023",
        "nome": "Disciplina de Pós Graduação I",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3123",
        "nome": "Disciplina de Pós-Graduação II",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3223",
        "nome": "Disciplina de Pós Graduação III",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3323",
        "nome": "Disciplina de Pós Graduação IV",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3423",
        "nome": "Disciplina de Pós Graduação V",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3523",
        "nome": "Disciplina de Pós Graduação VI",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS0823",
        "nome": "Finanças Corporativas",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS0923",
        "nome": "Análise de Dados II",
        "cred": 3,
        "req": [
          [
            "EPS2361"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS1023",
        "nome": "Avaliação de Ativos",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS1123",
        "nome": "Programação para Engenharia de Produção II",
        "cred": 3,
        "req": [
          [
            "EPS2301"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS1323",
        "nome": "Business Intelligence e Visualização de Dados",
        "cred": 3,
        "req": [
          [
            "EPS2361"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS1423",
        "nome": "Simulação de Sistemas Dinâmicos (Ext 18h-a)",
        "cred": 3,
        "req": [
          [
            "EPS2373"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3623",
        "nome": "Disciplina de Pós Graduação VII",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3823",
        "nome": "Disciplina de Pós Graduação IX",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS3923",
        "nome": "Disciplina de Pós Graduação X",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS4023",
        "nome": "Disciplina de Pós Graduação XI",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "EPS4123",
        "nome": "Disciplina de Pós Graduação XII",
        "cred": 3,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas da Área de Engenharia de Produção"
      },
      {
        "id": "ANT7001",
        "nome": "Cultura Brasileira",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Gerais"
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Gerais"
      },
      {
        "id": "ANT7004",
        "nome": "Etnologia Indígena",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Gerais"
      },
      {
        "id": "ANT7021",
        "nome": "Antropologia Brasileira",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Gerais"
      },
      {
        "id": "ANT7701",
        "nome": "Estudos Afro-Brasileiros - PCC 18 horas/aula",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Gerais"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LSB7904"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Gerais"
      },
      {
        "id": "EPS2300",
        "nome": "AACCs (Atividades Complementares)",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Acadêmicas Científicas Culturais (AACCs)"
      },
      {
        "id": "EPS0023",
        "nome": "Ações de Extensão (Ext 54h-a)",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Acadêmicas de Extensão"
      },
      {
        "id": "EPS0024",
        "nome": "Ações de Extensão I (EXT 18h-a)",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Acadêmicas de Extensão"
      },
      {
        "id": "EPS0025",
        "nome": "Ações de Extensão II (EXT 18h-a)",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Acadêmicas de Extensão"
      },
      {
        "id": "EPS0026",
        "nome": "Ações de Extensão III (EXT 18h-a)",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Acadêmicas de Extensão"
      }
    ]
  },
  "civil": {
    "id": "civil",
    "nome": "Engenharia Civil",
    "centro": "CTC",
    "codigoCurso": "201",
    "curriculo": "20201",
    "limites": {
      "cargaOptativas": 432,
      "horasEstagio": 540,
      "horasTCC": 126,
      "aulasMin": 16,
      "aulasMax": 30,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "proibido",
        "atividades": {
          "ids": [
            "ECV2905"
          ],
          "max": 54,
          "comoLivre": false
        }
      }
    },
    "disciplinas": [
      {
        "id": "ECV2101",
        "nome": "Introdução à Engenharia Civil",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5213",
        "nome": "Representação Gráfica Espacial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5212"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5604",
        "nome": "Desenho Técnico I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5115"
          ],
          [
            "MTM5161"
          ],
          [
            "MTM5183"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5125",
        "nome": "Química Geral Experimental A",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5104"
          ],
          [
            "QMC5106"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5138",
        "nome": "Química Geral",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5104"
          ],
          [
            "QMC5106"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ECV2201",
        "nome": "Introdução à Mecânica das Estruturas",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ECV2202",
        "nome": "Topografia I",
        "cred": 3,
        "req": [
          [
            "EGR5213",
            "EGR5604"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5136"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ECV2203",
        "nome": "Desenho Técnico para Engenharia Civil",
        "cred": 3,
        "req": [
          [
            "EGR5213"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5112"
          ],
          [
            "FSC5132"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3111",
            "MTM5162"
          ],
          [
            "MTM3102",
            "MTM5512"
          ],
          [
            "MTM5162",
            "MTM5512"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ],
          [
            "MTM5247"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ARQ5115",
        "nome": "Arquitetura I",
        "cred": 4,
        "req": [
          [
            "ECV2203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ1115"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2301",
        "nome": "Ciências e Engenharia de Materiais para a Engenharia Civil",
        "cred": 3,
        "req": [
          [
            "QMC5125",
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EQA5118"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2302",
        "nome": "Estática para Engenharia Civil",
        "cred": 4,
        "req": [
          [
            "ECV2201",
            "FSC5101",
            "MTM3102"
          ],
          [
            "ECV2201",
            "FSC5101",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5051"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2303",
        "nome": "Geologia de Engenharia",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5149"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2304",
        "nome": "Topografia II",
        "cred": 2,
        "req": [
          [
            "ECV2202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5137"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC1425"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5108",
        "nome": "Estatística e Probabilidade para Ciências Exatas",
        "cred": 3,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3102",
            "MTM3112"
          ],
          [
            "MTM3112",
            "MTM3120"
          ],
          [
            "MTM3102",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5117"
          ],
          [
            "MTM5163"
          ],
          [
            "MTM5185"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2401",
        "nome": "Análise Estrutural I",
        "cred": 3,
        "req": [
          [
            "ECV2302"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5219"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV2402",
        "nome": "Geoprocessamento",
        "cred": 4,
        "req": [
          [
            "ECV2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5143"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV2403",
        "nome": "Materiais de Construção I",
        "cred": 3,
        "req": [
          [
            "ECV2301",
            "ECV2303"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5302"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV2404",
        "nome": "Mecânica dos Sólidos I",
        "cred": 4,
        "req": [
          [
            "ECV2302"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5213"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV2405",
        "nome": "Sistemas de Transporte",
        "cred": 3,
        "req": [
          [
            "ECV2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5119"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ENS5101",
        "nome": "Hidráulica",
        "cred": 5,
        "req": [
          [
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV1401"
          ],
          [
            "ENS1101"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5117"
          ],
          [
            "MTM5163"
          ],
          [
            "MTM5185"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ARQ5515",
        "nome": "Urbanismo",
        "cred": 3,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ1515"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2501",
        "nome": "Ações e Segurança nas Estruturas",
        "cred": 2,
        "req": [
          [
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2502",
        "nome": "Estradas I",
        "cred": 3,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5115"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2503",
        "nome": "Física das Construções",
        "cred": 3,
        "req": [
          [
            "EMC5425",
            "FSC5122"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2504",
        "nome": "Materiais de Construção II",
        "cred": 3,
        "req": [
          [
            "ECV2403"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5311"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2505",
        "nome": "Mecânica dos Sólidos II",
        "cred": 4,
        "req": [
          [
            "ECV2401",
            "ECV2404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5214"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2506",
        "nome": "Mecânica dos Solos I",
        "cred": 3,
        "req": [
          [
            "ECV2303",
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5104"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2601",
        "nome": "Análise Estrutural II",
        "cred": 2,
        "req": [
          [
            "ECV2401",
            "ECV2505",
            "MTM3112"
          ],
          [
            "ECV2401",
            "ECV2505",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5220"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2602",
        "nome": "Concreto Armado I",
        "cred": 3,
        "req": [
          [
            "ECV2401",
            "ECV2404",
            "ECV2501"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5261"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2603",
        "nome": "Engenharia de Tráfego",
        "cred": 3,
        "req": [
          [
            "ECV2405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5129"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2604",
        "nome": "Instalações Prediais I",
        "cred": 3,
        "req": [
          [
            "ARQ5115",
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5317"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2605",
        "nome": "Mecânica dos Solos II",
        "cred": 4,
        "req": [
          [
            "ECV2404",
            "ECV2506"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5114"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2606",
        "nome": "Técnicas de Construção I",
        "cred": 3,
        "req": [
          [
            "ARQ5115",
            "ECV2403",
            "ECV2504"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5356"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2607",
        "nome": "Técnicas de Construção II",
        "cred": 3,
        "req": [
          [
            "ARQ5115",
            "ECV2403",
            "ECV2504"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5357"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ENS5102",
        "nome": "Hidrologia",
        "cred": 4,
        "req": [
          [
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV1402"
          ],
          [
            "ENS1102"
          ],
          [
            "ENS5105"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2701",
        "nome": "Concreto Armado II",
        "cred": 3,
        "req": [
          [
            "ECV2602",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5262"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2702",
        "nome": "Estradas II",
        "cred": 2,
        "req": [
          [
            "ECV2502",
            "ECV2605",
            "ENS5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5134"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2703",
        "nome": "Estruturas Metálicas e de Madeira",
        "cred": 4,
        "req": [
          [
            "ECV2501",
            "ECV2504",
            "ECV2601"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5251",
            "ECV5255"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2704",
        "nome": "Expressão Oral e Escrita",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2705",
        "nome": "Fundações",
        "cred": 3,
        "req": [
          [
            "ECV2605",
            "ECV2606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5135"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2706",
        "nome": "Instalações Prediais II",
        "cred": 2,
        "req": [
          [
            "ARQ5115",
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5319"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2707",
        "nome": "Planejamento Econômico e Financeiro",
        "cred": 3,
        "req": [
          [
            "ECV2502",
            "ECV2606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5500"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ENS5106",
        "nome": "Saneamento",
        "cred": 4,
        "req": [
          [
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS1106"
          ],
          [
            "ECV1405",
            "ECV1416"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2801",
        "nome": "Orçamento de Obras",
        "cred": 3,
        "req": [
          [
            "ECV2606",
            "ECV2607"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5307"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ECV2802",
        "nome": "Pavimentação",
        "cred": 4,
        "req": [
          [
            "ECV2702"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5154"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ECV2803",
        "nome": "Planejamento de Obras",
        "cred": 3,
        "req": [
          [
            "ECV2606",
            "ECV2607"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5318"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ECV2901",
        "nome": "Legislação e Segurança do Trabalho",
        "cred": 3,
        "req": [
          [
            "ECV2606",
            "ECV2607"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ECV2902",
        "nome": "Obras de Engenharia e Impacto Ambiental",
        "cred": 2,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ECV2903",
        "nome": "TCC: Projeto Integrador I",
        "cred": 4,
        "req": [
          [
            "ARQ5515",
            "ECV2101",
            "ECV2503",
            "ECV2603",
            "ECV2604",
            "ECV2701",
            "ECV2703",
            "ECV2704",
            "ECV2705",
            "ECV2706",
            "ECV2707",
            "ECV2801",
            "ECV2802",
            "ECV2803",
            "ENS5106",
            "INE5202",
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ECV2000",
        "nome": "Estágio Profissionalizante Supervisionado",
        "cred": 30,
        "req": [
          [
            "ECV2404",
            "ECV2901",
            "ECV2902",
            "ECV2903"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "ECV2002",
        "nome": "TCC: Projeto Integrado II",
        "cred": 4,
        "req": [
          [
            "ECV2903"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "ECV2905",
        "nome": "Atividades Complementares",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "ECV2811",
        "nome": "Construção Pré-Fabricada",
        "cred": 3,
        "req": [
          [
            "ECV2602",
            "ECV2606",
            "ECV2607"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2812",
        "nome": "Ferramentas Computacionais Aplicadas à Engenharia Civil",
        "cred": 3,
        "req": [
          [
            "INE5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5360"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2814",
        "nome": "Instalações Prediais Especiais",
        "cred": 3,
        "req": [
          [
            "ECV2604",
            "ECV2706"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2821",
        "nome": "Métodos de elementos Finitos",
        "cred": 3,
        "req": [
          [
            "ECV2601"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5365"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2822",
        "nome": "Projeto de Estruturas em Concreto Armado",
        "cred": 3,
        "req": [
          [
            "ECV2701"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5263",
            "ECV5264"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2823",
        "nome": "Projeto de Estruturas em Concreto Protendido",
        "cred": 3,
        "req": [
          [
            "ECV2701"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5266"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2824",
        "nome": "Projeto de Estruturas de Pontes",
        "cred": 3,
        "req": [
          [
            "ECV2701"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5260"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2831",
        "nome": "Aeroportos, Portos e Vias Navegáveis",
        "cred": 3,
        "req": [
          [
            "ECV2405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2832",
        "nome": "Ensaios Geotécnicos Especiais de Campo e Laboratório",
        "cred": 3,
        "req": [
          [
            "ECV2605"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2833",
        "nome": "Estabilidade de Taludes",
        "cred": 3,
        "req": [
          [
            "ECV2605"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2834",
        "nome": "Obras de terra",
        "cred": 3,
        "req": [
          [
            "ECV2605"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2841",
        "nome": "Geotecnologias para Engenharia",
        "cred": 3,
        "req": [
          [
            "ECV2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2842",
        "nome": "Ordenamento e Planejamento Territorial",
        "cred": 3,
        "req": [
          [
            "ARQ5515"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2843",
        "nome": "Sistemas Globais de Navegação por Satélite54",
        "cred": 3,
        "req": [
          [
            "ECV2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2844",
        "nome": "Tópicos Especiais de Topografia",
        "cred": 3,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2906",
        "nome": "Atividades Extensionistas",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2911",
        "nome": "Materiais não Convencionais Sustentáveis",
        "cred": 3,
        "req": [
          [
            "ECV2403"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2912",
        "nome": "Patologia das Construções",
        "cred": 3,
        "req": [
          [
            "ECV2602",
            "ECV2606",
            "ECV2607"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5355"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2913",
        "nome": "Sustentabilidade em Edificações",
        "cred": 3,
        "req": [
          [
            "ARQ5115",
            "ECV2301"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5364"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2914",
        "nome": "Tecnologia de Concretos",
        "cred": 3,
        "req": [
          [
            "ECV2301",
            "ECV2403",
            "ECV2504"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2921",
        "nome": "Projeto de Estruturas em Madeira",
        "cred": 3,
        "req": [
          [
            "ECV2703"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2922",
        "nome": "Projeto de Estruturas em Aço",
        "cred": 3,
        "req": [
          [
            "ECV2703"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2923",
        "nome": "Projeto de Fundações",
        "cred": 3,
        "req": [
          [
            "ECV2701",
            "ECV2705"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5265"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2924",
        "nome": "Tópicos Especiais em Mecânica dos Sólidos",
        "cred": 3,
        "req": [
          [
            "ECV2505"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2931",
        "nome": "Gestão de Pavimentos",
        "cred": 3,
        "req": [
          [
            "ECV2802"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2932",
        "nome": "Planejamento de Transportes",
        "cred": 3,
        "req": [
          [
            "ECV2405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2933",
        "nome": "Tópicos Avançados em Fundações",
        "cred": 3,
        "req": [
          [
            "ECV2705"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2934",
        "nome": "Tópicos Complementares em Projetos de Vias",
        "cred": 3,
        "req": [
          [
            "ECV2702"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2941",
        "nome": "Elaboração de Planta de Valores Genéricos",
        "cred": 3,
        "req": [
          [
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2942",
        "nome": "Engenharia de Avaliações",
        "cred": 3,
        "req": [
          [
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2943",
        "nome": "Fotointerpretação Aplicada à Engenharia",
        "cred": 3,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2944",
        "nome": "Sistema de Informações Geográficas",
        "cred": 3,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV2945",
        "nome": "Gerenciamento da Construção",
        "cred": 3,
        "req": [
          [
            "ECV2801",
            "ECV2803"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      }
    ]
  },
  "eletrica": {
    "id": "eletrica",
    "nome": "Engenharia Elétrica",
    "centro": "CTC",
    "codigoCurso": "202",
    "curriculo": "20051",
    "limites": {
      "cargaOptativas": 432,
      "horasEstagio": 360,
      "horasTCC": 126,
      "aulasMin": 15,
      "aulasMax": 27,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 144,
        "rolMin": 288,
        "atividades": {
          "ids": [
            "EEL7853",
            "EEL7854",
            "EEL7855",
            "EEL7856",
            "EEL7857",
            "EEL7873",
            "EEL7874",
            "EEL7875",
            "EEL7876",
            "EEL7877",
            "EEL7878",
            "EEL7879",
            "EEL7880",
            "EEL7881",
            "EEL7882"
          ],
          "max": 144,
          "comoLivre": true
        }
      },
      "estagio": {
        "rotulo": "1 longo ou 2 curtos",
        "caminhos": [
          {
            "ids": [
              "EEL7872"
            ],
            "nome": "o Longo"
          },
          {
            "ids": [
              "EEL7830",
              "EEL7871"
            ],
            "nome": "os 2 curtos"
          }
        ]
      }
    },
    "disciplinas": [
      {
        "id": "EEL7011",
        "nome": "Laboratório de Eletricidade Básica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EEL7014",
        "nome": "Introdução às Engenharias Elétrica e Eletrônica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7010"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5619",
        "nome": "Desenho Técnico para Engenharia Elétrica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7021"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5183"
          ],
          [
            "MTM5801"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5125",
        "nome": "Química Geral Experimental A",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5106"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5138",
        "nome": "Química Geral",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5106"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EEL5105",
        "nome": "Circuitos e Técnicas Digitais",
        "cred": 5,
        "req": [
          [
            "EEL7011",
            "INE5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7020"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EEL7013",
        "nome": "Laboratório de Transdutores",
        "cred": 2,
        "req": [
          [
            "EEL7011"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5164"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5112"
          ],
          [
            "FSC5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3111",
            "MTM5184"
          ],
          [
            "MTM3111",
            "MTM5802"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ],
          [
            "MTM3111"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ],
          [
            "MTM5247"
          ],
          [
            "MTM5812"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ECZ5102",
        "nome": "Conservação de Recursos Naturais",
        "cred": 2,
        "req": [],
        "reqHoras": 700,
        "equivalentes": [
          [
            "ECZ7101"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5162"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5118",
        "nome": "Probabilidade Estatística e Processos Estocásticos",
        "cred": 4,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201",
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7031"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5163"
          ],
          [
            "MTM5185"
          ],
          [
            "MTM5803"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EEL7035",
        "nome": "Microprocessadores e Microcontroladores",
        "cred": 4,
        "req": [
          [
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7030"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7041",
        "nome": "Eletromagnetismo",
        "cred": 4,
        "req": [
          [
            "FSC5113",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7045",
        "nome": "Circuitos Elétricos A",
        "cred": 6,
        "req": [
          [
            "EEL7013",
            "FSC5113",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7040"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7019",
        "nome": "Engenharia Econômica",
        "cred": 3,
        "req": [],
        "reqHoras": 900,
        "equivalentes": [
          [
            "EPS5209"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5114",
        "nome": "Física IV",
        "cred": 4,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5125"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5164"
          ],
          [
            "MTM5186"
          ],
          [
            "MTM5804"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7051",
        "nome": "Materiais Elétricos",
        "cred": 4,
        "req": [
          [
            "FSC5114",
            "QMC5125",
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7052",
        "nome": "Sistemas Lineares",
        "cred": 5,
        "req": [
          [
            "EEL7045",
            "MTM3104",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7053",
        "nome": "Ondas Eletromagnéticas",
        "cred": 4,
        "req": [
          [
            "EEL7041",
            "EEL7045"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7055",
        "nome": "Circuitos Elétricos B",
        "cred": 6,
        "req": [
          [
            "EEL7045"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7050"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7061",
        "nome": "Eletrônica I",
        "cred": 6,
        "req": [
          [
            "EEL7045",
            "FSC5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5346"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "DIR5998",
        "nome": "Legislação e Ética em Engenharia Elétrica",
        "cred": 2,
        "req": [],
        "reqHoras": 1200,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7062",
        "nome": "Princípios de Sistemas de Comunicação",
        "cred": 5,
        "req": [
          [
            "EEL7052",
            "INE5118"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7063",
        "nome": "Sistemas de Controle (Teoria e Laboratório)",
        "cred": 6,
        "req": [
          [
            "EEL7052"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7064",
        "nome": "Conversão Eletromecânica de Energia A",
        "cred": 4,
        "req": [
          [
            "EEL7041",
            "EEL7051",
            "EEL7055"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7072",
        "nome": "Projeto de Instalações Elétricas",
        "cred": 4,
        "req": [
          [
            "EEL7051",
            "EEL7055"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7522",
        "nome": "Processamento Digital de Sinais",
        "cred": 4,
        "req": [
          [
            "EEL7052"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7065"
          ],
          [
            "EEL7521"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7071",
        "nome": "Introdução a Sistemas de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7064",
            "INE5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7073",
        "nome": "Conversão Eletromecânica de Energia B",
        "cred": 4,
        "req": [
          [
            "EEL7064"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7074",
        "nome": "Eletrônica de Potencia I",
        "cred": 5,
        "req": [
          [
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7300",
        "nome": "Instrumentação Eletrônica",
        "cred": 5,
        "req": [
          [
            "EEL5105",
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5113",
            "FSC5122",
            "MTM3103"
          ],
          [
            "FSC5163",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5407",
        "nome": "Ciência, Tecnologia e Sociedade",
        "cred": 3,
        "req": [],
        "reqHoras": 1200,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7080",
        "nome": "Seminários de Engenharia Elétrica",
        "cred": 2,
        "req": [
          [
            "EEL7055"
          ]
        ],
        "reqHoras": 72,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EEL7081",
        "nome": "Aspectos de Segurança em Engenharia Elétrica",
        "cred": 2,
        "req": [
          [
            "EEL7072"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EEL7830",
        "nome": "Estágio Curricular Curto I",
        "cred": 10,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EEL7871",
        "nome": "Estágio Curricular Curto II",
        "cred": 10,
        "req": [
          [
            "EEL7830"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EEL7872",
        "nome": "Estágio Curricular Longo",
        "cred": 20,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EEL7889",
        "nome": "Planejamento do Trabalho de conclusão de Curso",
        "cred": 2,
        "req": [
          [
            "EEL7080"
          ]
        ],
        "reqHoras": 144,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EEL7890",
        "nome": "Trabalho de conclusão de Curso (TCC)",
        "cred": 18,
        "req": [
          [
            "EEL7889"
          ]
        ],
        "reqHoras": 216,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EEL7083",
        "nome": "Energia Elétrica e Sustentabilidade",
        "cred": 4,
        "req": [
          [
            "FSC5114"
          ],
          [
            "FSC5163"
          ],
          [
            "FSC5002",
            "FSC5122"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7100",
        "nome": "Operação de Sistemas de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7101",
        "nome": "Dinâmica e Controle de Sistemas Elétricos de Potencia",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7102",
        "nome": "Sistema de Distribuição de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7103",
        "nome": "Instalações Elétricas Industriais",
        "cred": 4,
        "req": [
          [
            "EEL7071",
            "EEL7072"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7104",
        "nome": "Planejamento e Regulação de Mercados de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7105",
        "nome": "Planejamento da Operação de Sistemas de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7100"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7106",
        "nome": "Proteção de Sistemas Elétricos",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7107",
        "nome": "Transmissão de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7108",
        "nome": "Tópicos Especiais Sistema Energia Elétrica I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7109",
        "nome": "Tópicos Especiais Sistema Energia Elétrica II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7110",
        "nome": "Tópicos Especiais Sistema Energia Elétrica III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7111",
        "nome": "Tópicos Especiais Sistema Energia Elétrica IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7112",
        "nome": "Tópico avançado - Sistema Energia Elétrica I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7113",
        "nome": "Tópico Avançado - Sistema Energia Elétrica II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7114",
        "nome": "Tópico Avançado - Sistema Energia Elétrica III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7115",
        "nome": "Tópico avançado - Sistema Energia Elétrica IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Sistemas de Energia"
      },
      {
        "id": "EEL7200",
        "nome": "Eletrônica de Potencia II",
        "cred": 4,
        "req": [
          [
            "EEL7073",
            "EEL7074"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7201",
        "nome": "Aspectos Construtivos e Analise de Maquinas Elétricas",
        "cred": 4,
        "req": [
          [
            "EEL7073"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7202",
        "nome": "Acionamentos Elétricos e Eletrônicos",
        "cred": 4,
        "req": [
          [
            "EEL7074"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7203",
        "nome": "Projeto de Fontes Chaveadas",
        "cred": 4,
        "req": [
          [
            "EEL7074"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7204",
        "nome": "Processamento de Energia Fotovoltaica e Eólica",
        "cred": 4,
        "req": [
          [
            "EEL7063",
            "EEL7074"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7205",
        "nome": "Dispositivos de Armazenamento de Energia",
        "cred": 4,
        "req": [
          [
            "EEL7063",
            "EEL7074"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7210",
        "nome": "Modelagem Eletromagnética",
        "cred": 4,
        "req": [
          [
            "EEL7041"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7211",
        "nome": "Elementos Finitos em Engenharia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7210"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7212",
        "nome": "Introdução a Compatibilidade Eletromagnética",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7213",
        "nome": "Tópicos Especiais Eletrônica Pot.e Acion. I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7214",
        "nome": "Tópicos Especiais Eletron.pot.e Acion. II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7215",
        "nome": "Tópicos Especiais Eletron.pot.e Acion. III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7216",
        "nome": "Tópicos Especiais Eletron.pot.e Acion. IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7217",
        "nome": "Topico Avançado Eletron.pot.acion I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7218",
        "nome": "Tópico Avançado Eletron.pot. Acion. II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7219",
        "nome": "Tópico Avançado Eletron.pot. Acion. III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7220",
        "nome": "Tópico Avançado Eletron.pot. Acion. IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica de Potência"
      },
      {
        "id": "EEL7301",
        "nome": "Circuitos Eletrônicos Digitais",
        "cred": 4,
        "req": [
          [
            "EEL7020",
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7302",
        "nome": "Projeto de Sistemas Digitais em PLDs",
        "cred": 4,
        "req": [
          [
            "EEL7035",
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7303",
        "nome": "Circuitos Eletrônicos Analógicos",
        "cred": 5,
        "req": [
          [
            "EEL7052",
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7304",
        "nome": "Filtros Analógicos",
        "cred": 4,
        "req": [
          [
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7307",
        "nome": "Introdução a Informática Médica",
        "cred": 4,
        "req": [
          [
            "EEL7035",
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7308",
        "nome": "Fundamentos de Engenharia Biomédica",
        "cred": 4,
        "req": [
          [
            "EEL7300"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7885"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7309",
        "nome": "Tópicos Especiais em Eletrônica I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7310",
        "nome": "Tópicos Especiais em Eletrônica II",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7311",
        "nome": "Tópicos Especiais em Eletrônica III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7312",
        "nome": "Tópicos Especiais em Eletrônica IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7313",
        "nome": "Tópicos Avançados em Eletrônica I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7314",
        "nome": "Tópicos Avançados em Eletrônica II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7315",
        "nome": "Tópicos Avançados em Eletrônica III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7316",
        "nome": "Tópicos Avançados em Eletrônica IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7317",
        "nome": "Projeto VLSI",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7318",
        "nome": "Projeto de Circuitos Integrados",
        "cred": 4,
        "req": [
          [
            "EEL7411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7319",
        "nome": "Circuitos RF",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7061",
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7320",
        "nome": "Optoeletrônica",
        "cred": 4,
        "req": [
          [
            "EEL7051"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Eletrônica"
      },
      {
        "id": "EEL7400",
        "nome": "Telecomunicações: Teoria e Fundamentos",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7401",
        "nome": "Teoria da Informação",
        "cred": 4,
        "req": [
          [
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7402",
        "nome": "Redes Comunicação de Computadores",
        "cred": 4,
        "req": [
          [
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7403",
        "nome": "Comunicações Moveis",
        "cred": 4,
        "req": [
          [
            "EEL7062",
            "EEL7522"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7404",
        "nome": "Sistemas de Comunicações Ópticas",
        "cred": 4,
        "req": [
          [
            "EEL7062",
            "EEL7522"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7406",
        "nome": "Engenharia de Microondas",
        "cred": 4,
        "req": [
          [
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7408",
        "nome": "Tópicos Especiais - Telecomunicações I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7409",
        "nome": "Tópicos Especiais - Telecomunicações II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7410",
        "nome": "Tópicos Especiais - Telecomunicações III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7411",
        "nome": "Tópicos Especiais - Telecomunicações IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7412",
        "nome": "Tópico Avançado - Telecomunicações I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7413",
        "nome": "Tópico Avançado - Telecomunicações II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7414",
        "nome": "Tópico Avançado - Telecomunicações III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7415",
        "nome": "Tópico Avançado - Telecomunicações IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7416",
        "nome": "Introdução à Codificação",
        "cred": 4,
        "req": [
          [
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7417",
        "nome": "Fundamentos de Comunicação Digital",
        "cred": 4,
        "req": [
          [
            "EEL7062",
            "EEL7522"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7405"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "EEL7418",
        "nome": "Engenharia de Antenas",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7407"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Telecomunicações"
      },
      {
        "id": "DAS5131",
        "nome": "Controle Multivariável",
        "cred": 4,
        "req": [
          [
            "EEL7531"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "DAS5141",
        "nome": "Sistemas Não-Lineares",
        "cred": 4,
        "req": [
          [
            "EEL7531"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7022",
        "nome": "Processamento Digital Multi-Taxas",
        "cred": 4,
        "req": [
          [
            "EEL7522"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7023",
        "nome": "Processamento Digital de Imagens",
        "cred": 4,
        "req": [
          [
            "EEL7522"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7502",
        "nome": "Técnicas Avançadas de Controle",
        "cred": 4,
        "req": [
          [
            "EEL7531"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7504",
        "nome": "Processamento Adaptativo de Sinais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7505",
        "nome": "Tópico Avançado em Processamento Digitais de Sinais",
        "cred": 4,
        "req": [
          [
            "EEL7521"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7506",
        "nome": "Tópicos Especiais em Controle Processos de Sinais I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7507",
        "nome": "Tópicos Especiais em Controle Processos de Sinais II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7508",
        "nome": "Tópicos Especiais em Controle Processos de Sinais III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7509",
        "nome": "Tópicos Especiais em Controle Processos de Sinais IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7510",
        "nome": "Tópicos Avançados em Controle Processos de Sinais I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7511",
        "nome": "Tópicos Avançados em Controle Processos de Sinais II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7512",
        "nome": "Tópicos Avançados em Controle processos de Sinais III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7513",
        "nome": "Tópicos Avançados em Controle processos de sinais IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7520",
        "nome": "Fundamentos de Processamentos de Sinais",
        "cred": 2,
        "req": [
          [
            "EEL7522"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7521",
        "nome": "Processamento Digital de Sinais",
        "cred": 4,
        "req": [
          [
            "EEL7522"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7531",
        "nome": "Fundamentos de Controle",
        "cred": 4,
        "req": [
          [
            "EEL7063"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7530"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EMC5247",
        "nome": "Dispositivos de Manipulação: Robótica",
        "cred": 3,
        "req": [
          [
            "EEL7531"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Controle e Proc. de Sinais"
      },
      {
        "id": "EEL7600",
        "nome": "Fundamentos de Gestao Empresarial",
        "cred": 4,
        "req": [
          [
            "EPS5209"
          ],
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EEL7601",
        "nome": "Telecomunicações: Gerencia e Negócios",
        "cred": 4,
        "req": [
          [
            "EEL7400"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EEL7602",
        "nome": "Tópicos Especiais em Gestão Empresarial I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EEL7603",
        "nome": "Tópicos Especiais em Gestão Empresarial II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EEL7604",
        "nome": "Tópicos Especiais em Gestão Empresarial III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EEL7605",
        "nome": "Tópicos Especiais em Gestão Empresarial IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EGC5013",
        "nome": "Gestão do Conhecimento nas Organizações",
        "cred": 4,
        "req": [],
        "reqHoras": 1200,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EPS5220",
        "nome": "Gerência da Produção",
        "cred": 4,
        "req": [
          [
            "EEL7600"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EPS5240",
        "nome": "Gerenciamento de Projetos",
        "cred": 3,
        "req": [
          [
            "EEL7600"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EPS5241",
        "nome": "Planejamento Estratégico",
        "cred": 3,
        "req": [
          [
            "EEL7600"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EPS7004",
        "nome": "Logística Empresarial",
        "cred": 4,
        "req": [
          [
            "EEL7600"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EPS7008",
        "nome": "Gestão Estratégica da Tecnologia da Informação",
        "cred": 3,
        "req": [
          [
            "EEL7600"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EPS7026",
        "nome": "Logística Empresarial",
        "cred": 3,
        "req": [
          [
            "EEL7600"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EPS7034",
        "nome": "Gestão Ambiental",
        "cred": 2,
        "req": [
          [
            "ECZ5102",
            "EEL7600"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas da Área de Especialização em Gestão Empresarial"
      },
      {
        "id": "EEL7810",
        "nome": "Projeto Nível I em Área Básica I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7811",
        "nome": "Projeto Nível I em Sistema de Energia I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7812",
        "nome": "Projeto Nível I eletro./poten/acion. I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7813",
        "nome": "Projeto Nível I em Eletrônica I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7814",
        "nome": "Projeto Nível I em Telecomunicações I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7815",
        "nome": "Projeto Nível I em Cont e Proc de Sinais I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7816",
        "nome": "Projeto Nível I em Gestão Empresarial I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7820",
        "nome": "Projeto Nível II em Área Básica I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7821",
        "nome": "Projeto Nível II em Sistemas de Energia I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7822",
        "nome": "Projeto Nível II em Eletrônica Pot. e Acion. I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7823",
        "nome": "Projeto Nível II em Eletrônica I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7824",
        "nome": "Projeto Nível II em Telecomunicações I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7825",
        "nome": "Projeto Nível II em Controle e Processamento de Sinais I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7826",
        "nome": "Projeto Nível II em Gestão Empresarial I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7831",
        "nome": "Projeto Nível I em Área Básica II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7832",
        "nome": "Projeto Nível I em Área Básica III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7833",
        "nome": "Projeto Nível I em Sistemas de Energia II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7834",
        "nome": "Projeto Nível I em Sistemas de Energia III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7835",
        "nome": "Projeto Nível I em Eletrônica Pot. e Acion. II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7836",
        "nome": "Projeto Nível I em Eletrônica Pot. e Acion. III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7837",
        "nome": "Projeto Nível I em Eletrônica II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7838",
        "nome": "Projeto Nível I em Eletrônica III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7839",
        "nome": "Projeto Nível I em Telecomunicações II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7841",
        "nome": "Projeto Nível I em Telecomunicações III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7842",
        "nome": "Projeto Nível I em Cont. e Proces. Sinais II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7843",
        "nome": "Projeto Nível I em Cont. e Proces. Sinais III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7844",
        "nome": "Projeto Nível I em Gestão Empresarial II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7845",
        "nome": "Projeto Nível I em Gestão Empresarial III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7846",
        "nome": "Projeto Nível II em Área Básica II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7847",
        "nome": "Projeto Nível II em Área Básica III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7848",
        "nome": "Projeto Nível II em Sistemas de Energia II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7849",
        "nome": "Projeto Nível II em Sistemas de Energia III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7861",
        "nome": "Projeto Nível II em Eletrônica de Potência e Acionamentos II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7862",
        "nome": "Projeto Nível II em Eletrônica de Potência e Acionamentos III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7863",
        "nome": "Projeto Nível II em Eletrônica II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7864",
        "nome": "Projeto Nível II em Eletrônica III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7865",
        "nome": "Projeto Nível II em Telecomunicações II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7866",
        "nome": "Projeto Nível II em Telecomunicações III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7867",
        "nome": "Projeto Nível II em Controle e Processamento de Sinais II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7868",
        "nome": "Projeto Nível II em Controle e Processamento de Sinais III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7869",
        "nome": "Projeto Nível II em Gestão Empresarial II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7870",
        "nome": "Projeto Nível II em Gestão Empresarial III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "DISCIPLINAS DE PROJETOS"
      },
      {
        "id": "EEL7700",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7800",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "EEL7700"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7853",
        "nome": "Atividade Complementar - Monitoria I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7854",
        "nome": "Atividade Complementar - Monitoria II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7855",
        "nome": "Atividade Complementar - Monitoria III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7856",
        "nome": "Atividade Complementar - Monitoria IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7857",
        "nome": "Atividade Complementar-Monitoria V",
        "cred": 8,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7873",
        "nome": "Atividade Complementar Pesquisa I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7874",
        "nome": "Atividade Complementar Pesquisa II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7875",
        "nome": "Atividade Complementar Pesquisa III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7876",
        "nome": "Atividade Complementar Pesquisa IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7877",
        "nome": "Atividade Complementar Extensão I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7878",
        "nome": "Atividade Complementar Extensão II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7879",
        "nome": "Atividade Complementar Extensão III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7880",
        "nome": "Atividade Complementar Extensão IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7881",
        "nome": "Atividade Complementar Extensão V",
        "cred": 8,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7882",
        "nome": "Atividade Complementar de Pesquisa V",
        "cred": 8,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL7900",
        "nome": "Programa de Intercâmbio III",
        "cred": 0,
        "req": [
          [
            "EEL7800"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EEL8000",
        "nome": "Programa de Intecâmbio IV",
        "cred": 0,
        "req": [
          [
            "EEL7900"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      }
    ]
  },
  "arq": {
    "id": "arq",
    "nome": "Arquitetura e Urbanismo",
    "centro": "CTC",
    "codigoCurso": "207",
    "curriculo": "20261",
    "limites": {
      "cargaOptativas": 162,
      "horasEstagio": 180,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 33,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "nao_informado"
      }
    },
    "disciplinas": [
      {
        "id": "ARQ2101",
        "nome": "ATELIÊ INTEGRADO DE ARQUITETURA E URBANISMO I",
        "cred": 8,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5631"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ARQ2102",
        "nome": "PERSPECTIVAS HISTÓRICO-CRÍTICAS DA ARQUITETURA E DO URBANISMO",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5621"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ARQ2103",
        "nome": "ESPAÇO E SOCIEDADE (EXT 72h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ARQ2104",
        "nome": "CANTEIRO EXPERIMENTAL 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5641"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR2105",
        "nome": "GEOMETRIA DESCRITIVA APLICADA À ARQUITETURA",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5605"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR2106",
        "nome": "DESENHO LIVRE E ARQUITETÔNICO",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5611"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ARQ2201",
        "nome": "ATELIÊ INTEGRADO DE ARQUITETURA E URBANISMO II",
        "cred": 8,
        "req": [
          [
            "ARQ2101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5633"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ARQ2202",
        "nome": "FUNDAMENTOS DA ARQUITETURA, DO URBANISMO E DA CIDADE",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5618"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ARQ2204",
        "nome": "CANTEIRO EXPERIMENTAL II",
        "cred": 4,
        "req": [
          [
            "ARQ2104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ARQ2205",
        "nome": "SISTEMAS ESTRUTURAIS I",
        "cred": 4,
        "req": [
          [
            "ARQ2104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5640"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ECV3203",
        "nome": "TOPOGRAFIA APLICADA À ARQUITETURA E URBANISMO",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5631"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EGR2206",
        "nome": "OFICINA DE DESENHO E MAQUETES",
        "cred": 6,
        "req": [
          [
            "EGR2106"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5612"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ARQ2301",
        "nome": "ATELIÊ INTEGRADO DE ARQUITETURA E URBANISMO III",
        "cred": 12,
        "req": [
          [
            "ARQ2201",
            "EGR2105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5634"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ARQ2302",
        "nome": "ARQUITETURA E CIDADE BRASILEIRA I",
        "cred": 4,
        "req": [
          [
            "ARQ2102",
            "ARQ2103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5624"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ARQ2304",
        "nome": "SISTEMAS CONSTRUTIVOS I",
        "cred": 4,
        "req": [
          [
            "ARQ2204"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5661"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV3305",
        "nome": "SISTEMAS ESTRUTURAIS II",
        "cred": 4,
        "req": [
          [
            "ARQ2205"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5647"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EGR2306",
        "nome": "REPRESENTAÇÃO GRÁFICA DIGITAL",
        "cred": 3,
        "req": [
          [
            "EGR2206"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5607"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ARQ2401",
        "nome": "ATELIÊ INTEGRADO DE ARQUITETURA E URBANISMO IV",
        "cred": 12,
        "req": [
          [
            "ARQ2301"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5603",
            "ARQ5635"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ARQ2402",
        "nome": "ARQUITETURA E CIDADE BRASILEIRA II",
        "cred": 4,
        "req": [
          [
            "ARQ2302"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5625"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ARQ2403",
        "nome": "GEOPROCESSAMENTO APLICADO AO PLANEJAMENTO URBANO E REGIONAL",
        "cred": 2,
        "req": [
          [
            "ECV3203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ARQ2404",
        "nome": "SISTEMAS CONSTRUTIVOS II",
        "cred": 4,
        "req": [
          [
            "ARQ2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5662"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ARQ2406",
        "nome": "INTRODUÇÃO AO CONFORTO AMBIENTAL",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5654"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV3405",
        "nome": "SISTEMAS ESTRUTURAIS PARA ARQUITETURA: MADEIRA",
        "cred": 3,
        "req": [
          [
            "ECV3305"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ARQ2501",
        "nome": "ATELIÊ INTEGRADO DE ARQUITETURA E URBANISMO V",
        "cred": 12,
        "req": [
          [
            "ARQ2401"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5605",
            "ARQ5606"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ARQ2502",
        "nome": "TEORIA URBANA",
        "cred": 4,
        "req": [
          [
            "ARQ2202",
            "ARQ2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5615",
            "ARQ5616"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ARQ2503",
        "nome": "ARQUITETURA E CIDADE NA AMÉRICA LATINA",
        "cred": 4,
        "req": [
          [
            "ARQ2102",
            "ARQ2103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5626"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ARQ2504",
        "nome": "SISTEMAS CONSTRUTIVOS III",
        "cred": 4,
        "req": [
          [
            "ARQ2404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5663"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ARQ2506",
        "nome": "CONFORTO TÉRMICO",
        "cred": 3,
        "req": [
          [
            "ARQ2406"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5655"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV3505",
        "nome": "SISTEMAS ESTRUTURAIS PARA ARQUITETURA - CONCRETO",
        "cred": 4,
        "req": [
          [
            "ECV3305"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5648"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ARQ2601",
        "nome": "ATELIÊ INTEGRADO DE ARQUITETURA E URBANISMO VI",
        "cred": 12,
        "req": [
          [
            "ARQ2501"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5610",
            "ARQ5636"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ARQ2602",
        "nome": "TEORIA DA ARQUITETURA",
        "cred": 4,
        "req": [
          [
            "ARQ2202",
            "ARQ2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5623"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ARQ2603",
        "nome": "PROJETO ARQUITETÔNICO DIGITAL",
        "cred": 3,
        "req": [
          [
            "EGR2306"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ARQ2606",
        "nome": "CONFORTO VISUAL",
        "cred": 3,
        "req": [
          [
            "ARQ2406"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5656"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV3604",
        "nome": "SISTEMAS PREDIAIS I",
        "cred": 3,
        "req": [
          [
            "ARQ2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5643"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV3605",
        "nome": "SISTEMAS ESTRUTURAIS PARA ARQUITETURA: AÇO E MISTAS",
        "cred": 3,
        "req": [
          [
            "ECV3305"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ARQ2701",
        "nome": "ATELIÊ DE ARQUITETURA",
        "cred": 8,
        "req": [
          [
            "ARQ2601"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5638"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ARQ2702",
        "nome": "ATELIÊ DE URBANISMO",
        "cred": 4,
        "req": [
          [
            "ARQ2601"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5607"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ARQ2703",
        "nome": "ARQUITETURA, PATRIMÔNIO E MEMÓRIA",
        "cred": 4,
        "req": [
          [
            "ARQ2202",
            "ARQ2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5627"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ARQ2706",
        "nome": "CONFORTO ACÚSTICO E DESEMPENHO DE EDIFICAÇÕES",
        "cred": 4,
        "req": [
          [
            "ARQ2406"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5658"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV3704",
        "nome": "SISTEMAS PREDIAIS II",
        "cred": 3,
        "req": [
          [
            "ARQ2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5644"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EGR2703",
        "nome": "LINGUAGENS GRÁFICAS",
        "cred": 2,
        "req": [
          [
            "EGR2306"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ARQ2801",
        "nome": "ATELIÊ E SOCIEDADE 1 (EXT 144h-a)",
        "cred": 8,
        "req": [
          [
            "ARQ2702"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ARQ2802",
        "nome": "ESTÉTICA",
        "cred": 4,
        "req": [
          [
            "ARQ2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5622"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ARQ2803",
        "nome": "ATIVIDADE ESPECIAL DE CAMPO (EXT 36h-a)",
        "cred": 2,
        "req": [
          [
            "ARQ2402",
            "ARQ2501"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ARQ2804",
        "nome": "SISTEMAS CONSTRUTIVOS IV",
        "cred": 4,
        "req": [
          [
            "ARQ2504"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5664"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ARQ2805",
        "nome": "ESTÁGIO CURRICULAR I",
        "cred": 10,
        "req": [
          [
            "ARQ2501"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ARQ2901",
        "nome": "ATELIÊ E SOCIEDADE II (EXT 144h-a)",
        "cred": 8,
        "req": [
          [
            "ARQ2801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ARQ2905",
        "nome": "ESTÁGIO CURRICULAR II",
        "cred": 10,
        "req": [
          [
            "ARQ2805"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ARQ2911",
        "nome": "TRABALHO DE CONCLUSÃO DE CURSO I",
        "cred": 5,
        "req": [
          [
            "ARQ2801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5680"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ARQ2100",
        "nome": "TRABALHO DE CONCLUSÃO DE CURSO II",
        "cred": 5,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5692"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "ARQ2001",
        "nome": "TÓPICOS ESPECIAIS EM PRÁTICAS CONSTRUTIVAS I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2002",
        "nome": "TÓPICOS ESPECIAIS EM PRÁTICAS CONSTRUTIVAS II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5639"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2003",
        "nome": "TÓPICOS ESPECIAIS EM PRÁTICAS CONSTRUTIVAS III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5637"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2004",
        "nome": "TÓPICOS ESPECIAIS EM ARQUITETURA E URBANISMO I (EXT 36h-a)",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2005",
        "nome": "TÓPICOS ESPECIAIS EM ARQUITETURA E URBANISMO II (EXT 54h-a)",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2006",
        "nome": "TÓPICOS ESPECIAIS EM ARQUITETURA E URBANISMO III (EXT 72h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2007",
        "nome": "ATELIÊ LIVRE DE ARQUITETURA E URBANISMO I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2008",
        "nome": "ATELIÊ LIVRE DE ARQUITETURA E URBANISMO II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5639"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2009",
        "nome": "ATELIÊ LIVRE DE ARQUITETURA E URBANISMO III",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5637"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2010",
        "nome": "RESTAURAÇÃO ARQUITETÔNICA E INTERVENÇÕES CONTEMPORÂNEAS",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2011",
        "nome": "PSICOLOGIA AMBIENTAL",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2012",
        "nome": "PROJETO REGENERATIVO",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2013",
        "nome": "PROJETO DE INTERIORES",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2014",
        "nome": "PROCESSOS ARTÍSTICOS CONTEMPORÂNEOS NA EXPERIÊNCIA CORPORAL DA ARQUITETURA E DA CIDADE",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2015",
        "nome": "MAQUETES PARA ARQUITETURA E URBANISMO",
        "cred": 4,
        "req": [
          [
            "ECV3203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2016",
        "nome": "ESBOÇOS PELA CIDADE",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2017",
        "nome": "COMPUTAÇÃO CRIATIVA",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2018",
        "nome": "PLANEJAMENTO AMBIENTAL URBANO I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2019",
        "nome": "PLANEJAMENTO AMBIENTAL URBANO II (EXT 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2020",
        "nome": "PESQUISA APLICADA AO PLANEJAMENTO URBANO",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2021",
        "nome": "PAISAGISMO",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2022",
        "nome": "INTRODUÇÃO À PERMACULTURA",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2023",
        "nome": "CIDADE E CINEMA",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2024",
        "nome": "VIDROS NA CONSTRUÇÃO CIVIL",
        "cred": 3,
        "req": [
          [
            "ARQ2506",
            "ARQ2606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2025",
        "nome": "SUSTENTABILIDADE E INOVAÇÃO NA CONSTRUÇÃO CIVIL",
        "cred": 3,
        "req": [
          [
            "ARQ2504"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2026",
        "nome": "PROJETOS INTEGRADOS EM BIM",
        "cred": 3,
        "req": [
          [
            "ARQ2504"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2027",
        "nome": "EDIFICAÇÕES AUTOSSUFICIENTES EM ENERGIA",
        "cred": 3,
        "req": [
          [
            "ARQ2504",
            "ARQ2506"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2028",
        "nome": "TÓPICOS ESPECIAIS EM TEORIA E HISTÓRIA URBANA",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ARQ5614"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2029",
        "nome": "TÓPICOS ESPECIAIS EM TEORIA E HISTÓRIA DA ARTE",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2030",
        "nome": "TÓPICOS ESPECIAIS EM TEORIA E HISTÓRIA DA ARQUITETURA",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2031",
        "nome": "MODOS DE MORAR",
        "cred": 4,
        "req": [
          [
            "ARQ2202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2032",
        "nome": "METODOLOGIA CIENTÍFICA EM CIÊNCIAS SOCIAIS",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2033",
        "nome": "HORIZONTES UTÓPICOS E PRÁTICAS EXPERIMENTAIS",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2034",
        "nome": "HISTÓRIA DA ARTE",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2035",
        "nome": "HISTÓRIA URBANA DE FLORIANÓPOLIS",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2036",
        "nome": "ESTÉTICA E POLÍTICA: DAS VANGUARDAS AO CONTEMPORÂNEO",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2037",
        "nome": "ARQUITETURA CONTEMPORÂNEA NO BRASIL",
        "cred": 4,
        "req": [
          [
            "ARQ2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2038",
        "nome": "ARQUITETURA E CIDADE CONTEMPORÂNEAS",
        "cred": 4,
        "req": [
          [
            "ARQ2202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2039",
        "nome": "ARQUITETURA CATARINENSE",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LSB7904"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ARQ2040",
        "nome": "Atividades Complementares",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "ARQ2000",
        "nome": "Atividades de extensão: Ações de Extensão em Cursos, Projetos e Eventos (EXT 90h-a)",
        "cred": 5,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades de Extensão"
      }
    ]
  },
  "cco": {
    "id": "cco",
    "nome": "Ciências da Computação",
    "centro": "CTC",
    "codigoCurso": "208",
    "curriculo": "20071",
    "limites": {
      "cargaOptativas": 432,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 15,
      "aulasMax": 30,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 144
      }
    },
    "disciplinas": [
      {
        "id": "EEL5105",
        "nome": "Circuitos e Técnicas Digitais",
        "cred": 5,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5401",
        "nome": "Introdução à Computação",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5402",
        "nome": "Programação Orientada a Objetos I",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5382"
          ],
          [
            "INE5603"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5403",
        "nome": "Fundamentos de Matemática Discreta para Computação",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5381"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5115"
          ],
          [
            "MTM5161"
          ],
          [
            "MTM5801"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5404",
        "nome": "Programação Orientada a Objetos II",
        "cred": 6,
        "req": [
          [
            "INE5402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5383"
          ],
          [
            "INE5605"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5406",
        "nome": "Sistemas Digitais",
        "cred": 5,
        "req": [
          [
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5310",
            "EEL5340"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5407",
        "nome": "Ciência, Tecnologia e Sociedade",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5162"
          ],
          [
            "MTM5192"
          ],
          [
            "MTM5802"
          ],
          [
            "MTM7174"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ],
          [
            "MTM5812"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5402",
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5409"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5408",
        "nome": "Estruturas de Dados",
        "cred": 6,
        "req": [
          [
            "INE5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5384"
          ],
          [
            "INE5609"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5410",
        "nome": "Programação Concorrente",
        "cred": 4,
        "req": [
          [
            "INE5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5356"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5411",
        "nome": "Organização de Computadores I",
        "cred": 6,
        "req": [
          [
            "INE5406"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5309",
            "INE5366"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5192"
          ],
          [
            "MTM5814"
          ],
          [
            "MTM7174"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5412",
        "nome": "Sistemas Operacionais I",
        "cred": 4,
        "req": [
          [
            "INE5410",
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5355"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5413",
        "nome": "Grafos",
        "cred": 4,
        "req": [
          [
            "INE5403",
            "INE5408"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5312"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5414",
        "nome": "Redes de Computadores I",
        "cred": 4,
        "req": [
          [
            "INE5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5324"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5415",
        "nome": "Teoria da Computação",
        "cred": 4,
        "req": [
          [
            "INE5403",
            "INE5408"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5372"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5416",
        "nome": "Paradigmas de Programação",
        "cred": 5,
        "req": [
          [
            "INE5408"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5363",
            "INE5364"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5417",
        "nome": "Engenharia de Software I",
        "cred": 5,
        "req": [
          [
            "INE5408"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5319"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5405",
        "nome": "Probabilidade e Estatística",
        "cred": 5,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5104",
            "INE5115"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5418",
        "nome": "Computação Distribuída",
        "cred": 4,
        "req": [
          [
            "INE5412",
            "INE5414"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5419",
        "nome": "Engenharia de Software II",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5322"
          ],
          [
            "INE5614"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5420",
        "nome": "Computação Gráfica",
        "cred": 4,
        "req": [
          [
            "INE5408",
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5341"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5421",
        "nome": "Linguagens Formais e Compiladores",
        "cred": 4,
        "req": [
          [
            "INE5415"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5317"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5422",
        "nome": "Redes de Computadores II",
        "cred": 4,
        "req": [
          [
            "INE5414"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5344"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5423",
        "nome": "Banco de Dados I",
        "cred": 4,
        "req": [
          [
            "INE5408"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5323"
          ],
          [
            "INE5613"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5424",
        "nome": "Sistemas Operacionais II",
        "cred": 4,
        "req": [
          [
            "INE5412"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5357"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5425",
        "nome": "Modelagem e Simulação",
        "cred": 4,
        "req": [
          [
            "INE5202",
            "INE5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5101"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5426",
        "nome": "Construção de Compiladores",
        "cred": 4,
        "req": [
          [
            "INE5421"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5318"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5427",
        "nome": "Planejamento e Gestão de Projetos",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5617"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5430",
        "nome": "Inteligência Artificial",
        "cred": 4,
        "req": [
          [
            "INE5405",
            "INE5413",
            "INE5416"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5371"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5453",
        "nome": "Introdução ao Trabalho de Conclusão de Curso",
        "cred": 1,
        "req": [
          [
            "INE5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5428",
        "nome": "Informática e Sociedade",
        "cred": 4,
        "req": [
          [
            "INE5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5385"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5429",
        "nome": "Segurança em Computação",
        "cred": 4,
        "req": [
          [
            "INE5403",
            "INE5414"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5386"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5431",
        "nome": "Sistemas Multimídia",
        "cred": 4,
        "req": [
          [
            "INE5414"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5639"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5432",
        "nome": "Banco de Dados II",
        "cred": 4,
        "req": [
          [
            "INE5423"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5336"
          ],
          [
            "INE5616"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5433",
        "nome": "Trabalho de Conclusão de Curso I (TCC)",
        "cred": 6,
        "req": [
          [
            "INE5427",
            "INE5453"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5327"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5434",
        "nome": "Trabalho de Conclusão de Curso II (TCC)",
        "cred": 9,
        "req": [
          [
            "INE5433"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5328"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5461",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5462",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "INE5461"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5463",
        "nome": "Programa de Intercâmbio III",
        "cred": 0,
        "req": [
          [
            "INE5462"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "CAD5146",
        "nome": "Marketing Pessoal em Informática",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "CAD5240",
        "nome": "Aspectos Comportamentais do Empreendedor",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "CAD5241",
        "nome": "Recursos Humanos em Informática",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7123",
        "nome": "Tópico Avançado em Sistemas Digitais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5435",
        "nome": "Integração Software/Hardware",
        "cred": 4,
        "req": [
          [
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5346"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5436",
        "nome": "Arquitetura de Computadores I",
        "cred": 4,
        "req": [
          [
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5437",
        "nome": "Arquitetura de Computadores II",
        "cred": 4,
        "req": [
          [
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5438",
        "nome": "Laboratório de Microprocessadores e Lógica Programável",
        "cred": 4,
        "req": [
          [
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5349"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5439",
        "nome": "Sistemas Embarcados",
        "cred": 4,
        "req": [
          [
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5440",
        "nome": "Tópicos Especiais em Arquitetura de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5441",
        "nome": "Sistemas de Tempo Real",
        "cred": 4,
        "req": [
          [
            "INE5412"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5442",
        "nome": "Circuitos e Sistemas Integrados",
        "cred": 4,
        "req": [
          [
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5443",
        "nome": "Reconhecimento de Padrões",
        "cred": 4,
        "req": [
          [
            "INE5420"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5444",
        "nome": "Estágio Supervisionado I",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5353"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5445",
        "nome": "Estágio Supervisionado II",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5354"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5446",
        "nome": "Tópicos Especiais em Sistemas de Infra- estrutura I",
        "cred": 4,
        "req": [
          [
            "INE5412"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5447",
        "nome": "Tópicos Especiais em Sistemas de Infra- estrutura II",
        "cred": 4,
        "req": [
          [
            "INE5412"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5448",
        "nome": "Tópicos Especiais em Aplicações Tecnológicas I",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ],
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5449",
        "nome": "Tópicos Especiais em Aplicações Tecnológicas II",
        "cred": 4,
        "req": [
          [
            "INE5412"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5450",
        "nome": "Tópicos Especiais em Aplicações Tecnológicas III",
        "cred": 4,
        "req": [
          [
            "INE5412"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5451",
        "nome": "Tópicos Especiais em Algoritmos I",
        "cred": 4,
        "req": [
          [
            "INE5403",
            "INE5408"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5452",
        "nome": "Tópicos Especiais em Algoritmos II",
        "cred": 4,
        "req": [
          [
            "INE5403",
            "INE5408"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5454",
        "nome": "Tópicos Especiais em Gerência de Dados",
        "cred": 4,
        "req": [
          [
            "INE5423"
          ],
          [
            "INE5432"
          ],
          [
            "INE5616"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5455",
        "nome": "Testes de Software",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ],
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5456",
        "nome": "Desenvolvimento Orientado a Componentes com UML",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ],
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5457",
        "nome": "Big Data Management and Mining",
        "cred": 4,
        "req": [
          [
            "INE5423"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5458",
        "nome": "Tecnologias Blockchain e Criptomoedas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5600",
        "nome": "Bancos de Dados III",
        "cred": 2,
        "req": [
          [
            "INE5432"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5619",
        "nome": "Administração e Gerência de Redes de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5422"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5624",
        "nome": "Engenharia de Usabilidade",
        "cred": 4,
        "req": [
          [
            "INE5419"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5628",
        "nome": "Sistemas Multiagentes",
        "cred": 4,
        "req": [
          [
            "INE5430"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5640",
        "nome": "Computação Móvel",
        "cred": 4,
        "req": [
          [
            "INE5422"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5643",
        "nome": "Data Warehouse",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5644",
        "nome": "Data Mining",
        "cred": 4,
        "req": [
          [
            "INE5423"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5646",
        "nome": "Programação para Web",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5653",
        "nome": "Introdução à Internacionalização e Localização de Software",
        "cred": 2,
        "req": [
          [
            "INE5419"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5656",
        "nome": "Introdução à Lógica Simbólica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5658",
        "nome": "Lógica Simbólica II",
        "cred": 2,
        "req": [
          [
            "INE5656"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5664",
        "nome": "Aprendizado de Máquina",
        "cred": 4,
        "req": [
          [
            "INE5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5681",
        "nome": "Modelagem e Automação de Processos de Negócios",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE7006",
        "nome": "Biologia Computacional e Computação Biológica",
        "cred": 4,
        "req": [
          [
            "INE5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "MTM3100",
        "nome": "Pré-Cálculo",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE7011",
        "nome": "Atividades Complementares 1",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "INE7012",
        "nome": "Atividades Complementares 2",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      }
    ]
  },
  "sanitaria": {
    "id": "sanitaria",
    "nome": "Engenharia Sanitária e Ambiental",
    "centro": "CTC",
    "codigoCurso": "211",
    "curriculo": "20151",
    "limites": {
      "cargaOptativas": 162,
      "horasEstagio": 360,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 29,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 54,
        "rolMin": 108
      }
    },
    "disciplinas": [
      {
        "id": "ECZ5113",
        "nome": "Fundamentos de Ecologia",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECZ5101"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5213",
        "nome": "Representação Gráfica Espacial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5212"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ENS7001",
        "nome": "Introdução à Engenharia Sanitária e Ambiental",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5138"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5125",
        "nome": "Química Geral Experimental A",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5138",
        "nome": "Química Geral",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5624",
        "nome": "Desenho Técnico para Engenharia Sanitária",
        "cred": 4,
        "req": [
          [
            "EGR5213"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ENS7100",
        "nome": "Pesquisa Bibliográfica",
        "cred": 2,
        "req": [
          [
            "ENS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EQA5117",
        "nome": "Química Tecnológica",
        "cred": 3,
        "req": [
          [
            "QMC5104"
          ],
          [
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EQA5114"
          ],
          [
            "EQA5116"
          ],
          [
            "EQA5117"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5112"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5162"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "QMC5206",
        "nome": "Química Orgânica Básica",
        "cred": 3,
        "req": [
          [
            "QMC5104"
          ],
          [
            "QMC5125",
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "BQA5125",
        "nome": "Bioquímica para Engenharia Sanitária e Ambiental",
        "cred": 3,
        "req": [
          [
            "QMC5206"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV7131",
        "nome": "Topografia",
        "cred": 4,
        "req": [
          [
            "EGR5624"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5131"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5133"
          ],
          [
            "FSC5193"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5108",
        "nome": "Estatística e Probabilidade para Ciências Exatas",
        "cred": 3,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201",
            "MTM3102",
            "MTM3112"
          ],
          [
            "INE5201",
            "MTM3102",
            "MTM3121"
          ],
          [
            "INE5201",
            "MTM3102",
            "MTM5245"
          ],
          [
            "INE5201",
            "MTM3120",
            "MTM3112"
          ],
          [
            "INE5201",
            "MTM3120",
            "MTM3121"
          ],
          [
            "INE5201",
            "MTM3120",
            "MTM5245"
          ],
          [
            "INE5201",
            "MTM5162",
            "MTM3112"
          ],
          [
            "INE5201",
            "MTM5162",
            "MTM3121"
          ],
          [
            "INE5201",
            "MTM5162",
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5232"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV7330",
        "nome": "Materiais de Construção",
        "cred": 4,
        "req": [
          [
            "EQA5114"
          ],
          [
            "EQA5116"
          ],
          [
            "EQA5117"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5330"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL5113",
        "nome": "Eletrotécnica Geral",
        "cred": 2,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ENS7006",
        "nome": "Qualidade de Água I",
        "cred": 3,
        "req": [
          [
            "ENS7100",
            "EQA5114"
          ],
          [
            "ENS7100",
            "EQA5116"
          ],
          [
            "ENS7100",
            "EQA5117"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5151"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5103",
        "nome": "Estática para Engenharia",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3102"
          ],
          [
            "FSC5002",
            "MTM3120"
          ],
          [
            "FSC5002",
            "MTM5162"
          ],
          [
            "FSC5112",
            "MTM3102"
          ],
          [
            "FSC5112",
            "MTM3120"
          ],
          [
            "FSC5112",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5050"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5123",
        "nome": "Física Experimental II",
        "cred": 3,
        "req": [
          [
            "FSC5113",
            "FSC5122"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5125"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MIP5131",
        "nome": "Microbiologia Ambiental",
        "cred": 3,
        "req": [
          [
            "BQA5125"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MIP5109"
          ],
          [
            "MIP5127"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "DGL5319",
        "nome": "Geologia para Engenharia Sanitária e Ambiental",
        "cred": 4,
        "req": [
          [
            "ECV7131",
            "ENS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5319"
          ],
          [
            "GCN5319"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "DIR7555",
        "nome": "Direito Ambiental",
        "cred": 2,
        "req": [],
        "reqHoras": 1800,
        "equivalentes": [
          [
            "DIR5555"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV7331",
        "nome": "Construção Civil",
        "cred": 5,
        "req": [
          [
            "ECV7330"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5331"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5125",
        "nome": "Mecanica dos Solidos I",
        "cred": 4,
        "req": [
          [
            "FSC5050",
            "MTM3103"
          ],
          [
            "FSC5050",
            "MTM5163"
          ],
          [
            "FSC5103",
            "MTM3103"
          ],
          [
            "FSC5103",
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5215"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ENS7008",
        "nome": "Hidráulica",
        "cred": 4,
        "req": [
          [
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5101"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ENS7009",
        "nome": "Qualidade de Águas II",
        "cred": 3,
        "req": [
          [
            "ENS7006",
            "MIP5131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5153"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV5104",
        "nome": "Mecânica dos Solos I",
        "cred": 4,
        "req": [
          [
            "DGL5319"
          ],
          [
            "ENS5319"
          ],
          [
            "GCN5319"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ENS5173",
        "nome": "Controle da Poluição Atmosférica I",
        "cred": 4,
        "req": [
          [
            "EMC5425",
            "FSC5125"
          ],
          [
            "EMC5425",
            "FSC5123"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5133"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ENS7013",
        "nome": "Hidrologia",
        "cred": 4,
        "req": [
          [
            "ENS7008",
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5102"
          ],
          [
            "ENS5105"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ENS7014",
        "nome": "Hidráulica II",
        "cred": 4,
        "req": [
          [
            "ENS7008"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5103"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ENS7015",
        "nome": "Modelagem da Qualidade das Águas",
        "cred": 3,
        "req": [
          [
            "ENS7009",
            "INE5202",
            "MTM3103"
          ],
          [
            "ENS7009",
            "INE5202",
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5118"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ENS7017",
        "nome": "Tratamento Físico-Químico de Águas e Efluentes",
        "cred": 3,
        "req": [
          [
            "ENS7008",
            "ENS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5160"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ENS7021",
        "nome": "Economia Ambiental",
        "cred": 4,
        "req": [
          [
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5149"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ARQ5115",
        "nome": "Arquitetura I",
        "cred": 4,
        "req": [
          [
            "EGR5624"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV5114",
        "nome": "Mecânica dos Solos II",
        "cred": 4,
        "req": [
          [
            "ECV5104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV5231",
        "nome": "Estática das Construções",
        "cred": 5,
        "req": [
          [
            "EMC5125"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ENS5159",
        "nome": "Sistema de Abastecimento de Água",
        "cred": 4,
        "req": [
          [
            "ECV7331",
            "EGR5624",
            "ENS7014"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ENS5177",
        "nome": "Sistemas de Drenagem Urbana",
        "cred": 4,
        "req": [
          [
            "ENS7013",
            "ENS7014"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5164"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ENS7022",
        "nome": "Projeto de Sistemas de Tratamento de Água de Abastecimento",
        "cred": 3,
        "req": [
          [
            "EGR5624",
            "ENS7014",
            "ENS7017"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5160"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ENS7024",
        "nome": "Tratamento de Águas Residuárias",
        "cred": 3,
        "req": [
          [
            "ENS7015",
            "ENS7017"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5156"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV5228",
        "nome": "Estruturas de Concreto",
        "cred": 5,
        "req": [
          [
            "ECV5231"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5648"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ENS5142",
        "nome": "Toxicologia Ambiental",
        "cred": 3,
        "req": [
          [
            "ENS5153"
          ],
          [
            "ENS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ENS5165",
        "nome": "Planejamento dos Recursos Hídricos",
        "cred": 3,
        "req": [
          [
            "ENS5177"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ENS7029",
        "nome": "Gerenciamento e Tratamento de Resíduos Sólidos Urbanos",
        "cred": 4,
        "req": [
          [
            "ECV5114",
            "ENS5177"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5123"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ENS7030",
        "nome": "Projetos de Sistemas de Tratamento de Água Residuais",
        "cred": 3,
        "req": [
          [
            "ENS7022",
            "ENS7024"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5156"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ENS7031",
        "nome": "Sistemas de Esgoto Sanitário",
        "cred": 3,
        "req": [
          [
            "ENS5159"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5162"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ENS5107",
        "nome": "Instalações Hidraulico-Prediais",
        "cred": 4,
        "req": [
          [
            "ARQ5115",
            "ECV5228",
            "ENS7014"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS7033",
        "nome": "Tratamento de Efluentes Líquidos Industriais",
        "cred": 3,
        "req": [
          [
            "ENS7030"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5157"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS7042",
        "nome": "Saúde Ambiental",
        "cred": 4,
        "req": [
          [
            "ENS7024",
            "ENS7029"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5121"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS7043",
        "nome": "Gestão Ambiental",
        "cred": 3,
        "req": [
          [
            "DIR7555",
            "ENS7021"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5125"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS7044",
        "nome": "Obras Hidráulicas",
        "cred": 3,
        "req": [
          [
            "ECV5114",
            "ECV5228",
            "ENS5165",
            "ENS7014"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5168"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS7045",
        "nome": "Introdução Estágio Supervisionado e TCC",
        "cred": 1,
        "req": [
          [
            "ENS5165",
            "ENS7029",
            "ENS7030"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5170",
            "ENS5500"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS7046",
        "nome": "Avaliação de Impacto Ambiental",
        "cred": 4,
        "req": [
          [
            "DIR7555",
            "ENS5165",
            "ENS7029"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS5144"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS5502",
        "nome": "Estágio Supervisionado em Engenharia Sanitária e Ambiental",
        "cred": 20,
        "req": [],
        "reqHoras": 3888,
        "equivalentes": [
          [
            "ENS5502"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "ENS7053",
        "nome": "Trabalho de Conclusão de Curso de Engenharia Sanitária e Ambiental",
        "cred": 4,
        "req": [],
        "reqHoras": 3888,
        "equivalentes": [
          [
            "ENS5171"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 02ª Fase"
      },
      {
        "id": "ANT7068",
        "nome": "Identidades e Diversidade",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 02ª Fase"
      },
      {
        "id": "ANT7701",
        "nome": "Estudos Afro-Brasileiros - PCC 18 horas/aula",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 02ª Fase"
      },
      {
        "id": "ENS5150",
        "nome": "Fundamentos de Educação Ambiental",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 02ª Fase"
      },
      {
        "id": "ENS7002",
        "nome": "Introdução à Pesquisa em Engenharia Sanitária en Ambiental I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 02ª Fase"
      },
      {
        "id": "ENS7003",
        "nome": "Introdução à Extensão em Engenharia Sanitária e Ambiental I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 02ª Fase"
      },
      {
        "id": "EGC5029",
        "nome": "Gestão da Sustentabilidade",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 03ª Fase"
      },
      {
        "id": "EGR5634",
        "nome": "CAD para Engenharia Sanitária e Ambiental",
        "cred": 3,
        "req": [
          [
            "EGR5624"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 03ª Fase"
      },
      {
        "id": "LSB7904",
        "nome": "Língua Brasileira de Sinais I (PCC 18horas- aula)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 03ª Fase"
      },
      {
        "id": "ENS7007",
        "nome": "Saneamento Ambiental no Meio Rural",
        "cred": 3,
        "req": [
          [
            "ECV7131",
            "EQA5117"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 04º Fase"
      },
      {
        "id": "MIP5316",
        "nome": "Parasitologia VII",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 04º Fase"
      },
      {
        "id": "ECV5361",
        "nome": "Geoprocessamento",
        "cred": 3,
        "req": [
          [
            "ECV7131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 05º Fase"
      },
      {
        "id": "ENS5180",
        "nome": "Poluição Sonora",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 05º Fase"
      },
      {
        "id": "ENS5503",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 05º Fase"
      },
      {
        "id": "ENS7011",
        "nome": "Climatologia e Meteorologia",
        "cred": 3,
        "req": [
          [
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 05º Fase"
      },
      {
        "id": "ENS7012",
        "nome": "Energia e Desenvolvimento Sustentável",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 05º Fase"
      },
      {
        "id": "MIP5121",
        "nome": "Ecologia Microbiana",
        "cred": 3,
        "req": [
          [
            "MIP5131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 05º Fase"
      },
      {
        "id": "ENS7018",
        "nome": "Introdução à Pesquisa em Engenharia Sanitária e Ambiental II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 06º Fase"
      },
      {
        "id": "ENS7019",
        "nome": "Introdução à Extensão em Engenharia Sanitária e Ambiental",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 06º Fase"
      },
      {
        "id": "ENS7020",
        "nome": "Hidráulica Marítima",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 06º Fase"
      },
      {
        "id": "ENS7028",
        "nome": "Hidrogeologia",
        "cred": 4,
        "req": [
          [
            "DGL5319"
          ],
          [
            "ENS5319"
          ],
          [
            "GCN5319"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 06º Fase"
      },
      {
        "id": "ENS5174",
        "nome": "Controle da Poluição Atmosférica II",
        "cred": 2,
        "req": [
          [
            "ENS5173"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 07º Fase"
      },
      {
        "id": "ENS5176",
        "nome": "Fundamentos de Engenharia de Segurança",
        "cred": 3,
        "req": [
          [
            "DIR7555"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 07º Fase"
      },
      {
        "id": "ENS7037",
        "nome": "Métodos Computacionais em Hidráulica e Hidrologia",
        "cred": 3,
        "req": [
          [
            "ENS7013",
            "ENS7014"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 07º Fase"
      },
      {
        "id": "GCN7043",
        "nome": "Interação Oceano Atmosfera",
        "cred": 4,
        "req": [
          [
            "ENS7013"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 07º Fase"
      },
      {
        "id": "GCN7046",
        "nome": "Hidrodinâmica Costeira Estuarina",
        "cred": 4,
        "req": [
          [
            "ENS7014"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 07º Fase"
      },
      {
        "id": "ARQ5535",
        "nome": "Introdução ao Planejamento Urbano e Regional",
        "cred": 4,
        "req": [
          [
            "DIR7555",
            "ECV5131",
            "EGR5624",
            "ENS5177"
          ]
        ],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 08º Fase"
      },
      {
        "id": "ECV5224",
        "nome": "Estruturas de Madeira",
        "cred": 2,
        "req": [
          [
            "ECV5231"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 08º Fase"
      },
      {
        "id": "ENS5137",
        "nome": "Tratamento Anaeróbico de Despejos",
        "cred": 3,
        "req": [
          [
            "ENS7024"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 08º Fase"
      },
      {
        "id": "ENS5154",
        "nome": "Operação e Manutenção de Abastecimento de Água",
        "cred": 2,
        "req": [
          [
            "ENS7017"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 08º Fase"
      },
      {
        "id": "ENS5182",
        "nome": "Produção mais Limpa (P+L)",
        "cred": 2,
        "req": [
          [
            "ECV7330",
            "EEL5113",
            "EMC5425",
            "ENS7006",
            "FSC5050",
            "FSC5120",
            "MIP5131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 08º Fase"
      },
      {
        "id": "ENS7035",
        "nome": "Gerenciamento da Drenagem Urbana",
        "cred": 4,
        "req": [
          [
            "ENS5177"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 08º Fase"
      },
      {
        "id": "ENS7040",
        "nome": "Interação Oceano Atmosfera",
        "cred": 4,
        "req": [
          [
            "ENS7017",
            "ENS7024"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 08º Fase"
      },
      {
        "id": "EPS5240",
        "nome": "Gerenciamento de Projetos",
        "cred": 3,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 08º Fase"
      },
      {
        "id": "ECV5223",
        "nome": "Estruturas de Aço",
        "cred": 2,
        "req": [
          [
            "ECV5231"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 09º Fase"
      },
      {
        "id": "ENS5504",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "ENS5503"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 09º Fase"
      },
      {
        "id": "ENS7050",
        "nome": "Modelação Matemáticaem em Hidrologia",
        "cred": 3,
        "req": [
          [
            "ENS5177"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 09º Fase"
      },
      {
        "id": "ENS7052",
        "nome": "Gerenciamento e Tratamento de Resíduos Sólidos Industriais",
        "cred": 2,
        "req": [
          [
            "ENS7029"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 09º Fase"
      },
      {
        "id": "ENS7072",
        "nome": "Emissários Submarinos",
        "cred": 2,
        "req": [
          [
            "ENS7031"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 09º Fase"
      },
      {
        "id": "ENS7051",
        "nome": "Tratamento de Efluentes Líquidos Industriais II",
        "cred": 2,
        "req": [
          [
            "ENS7033"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas recomendadas para 10º Fase"
      }
    ]
  },
  "prod_civil": {
    "id": "prod_civil",
    "nome": "Engenharia de Produção Civil",
    "centro": "CTC",
    "codigoCurso": "212",
    "curriculo": "20071",
    "limites": {
      "cargaOptativas": 108,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 31,
      "fonteCargaOptativas": "texto"
    },
    "regras": {
      "optativas": {
        "livre": "nao_informado"
      }
    },
    "disciplinas": [
      {
        "id": "EGR5213",
        "nome": "Representação Gráfica Espacial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5212"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EPS5120",
        "nome": "Introdução a Engenharia de Produção",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2302"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EQA5118",
        "nome": "Química Tecnológica B",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EQA5114"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5635",
        "nome": "Desenho Técnico para Engenharia de Produção Civil",
        "cred": 6,
        "req": [
          [
            "EGR5212"
          ],
          [
            "EGR5213"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5604",
            "ECV2203"
          ],
          [
            "EGR5604",
            "EGR5621"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EPS5234",
        "nome": "Análise de Sistemas de Produção",
        "cred": 2,
        "req": [
          [
            "EPS2302"
          ],
          [
            "EPS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2320"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EPS7001",
        "nome": "Informática para Engenharia de Produção",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2301"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5102",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5102",
            "MTM3101"
          ],
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5102",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5132"
          ],
          [
            "FSC5137"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ],
          [
            "FSC5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5124"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3102",
            "MTM5512"
          ],
          [
            "MTM5162",
            "MTM5512"
          ],
          [
            "MTM3111",
            "MTM5162"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ECV5136",
        "nome": "Topografia I",
        "cred": 3,
        "req": [
          [
            "EGR5635"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV2202"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EPS7002",
        "nome": "Probabilidade e Modelos Estocásticos",
        "cred": 4,
        "req": [
          [
            "MTM3102",
            "MTM3112"
          ],
          [
            "MTM3102",
            "MTM3121"
          ],
          [
            "MTM3102",
            "MTM5223"
          ],
          [
            "MTM3102",
            "MTM5245"
          ],
          [
            "MTM3120",
            "MTM3112"
          ],
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3120",
            "MTM5223"
          ],
          [
            "MTM3120",
            "MTM5245"
          ],
          [
            "MTM5162",
            "MTM3112"
          ],
          [
            "MTM5162",
            "MTM3121"
          ],
          [
            "MTM5162",
            "MTM5223"
          ],
          [
            "MTM5162",
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5103",
        "nome": "Estática para Engenharia",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5102",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5102",
            "MTM3101"
          ],
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5102",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5051"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3102"
          ],
          [
            "FSC5002",
            "MTM3120"
          ],
          [
            "FSC5002",
            "MTM5162"
          ],
          [
            "FSC5137",
            "MTM3102"
          ],
          [
            "FSC5137",
            "MTM3120"
          ],
          [
            "FSC5137",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5133"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "EPS2301"
          ],
          [
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV5137",
        "nome": "Topografia II",
        "cred": 2,
        "req": [
          [
            "ECV5136"
          ]
        ],
        "reqHoras": 72,
        "equivalentes": [
          [
            "ECV2304"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV5234",
        "nome": "Introdução à Mecânica dos Sólidos",
        "cred": 5,
        "req": [
          [
            "FSC5103",
            "MTM5162"
          ],
          [
            "FSC5103",
            "MTM3102"
          ],
          [
            "FSC5103",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5215"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM5162"
          ],
          [
            "FSC5137",
            "MTM5162"
          ],
          [
            "FSC5102",
            "MTM3102"
          ],
          [
            "FSC5102",
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7000",
        "nome": "Estatística e Modelos de Previsão",
        "cred": 4,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7003"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7009",
        "nome": "Teoria de Decisão",
        "cred": 3,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2340"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7060",
        "nome": "Gestão Ambiental",
        "cred": 2,
        "req": [
          [
            "EPS2302"
          ],
          [
            "EPS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5207",
        "nome": "Mecânica II - Dinâmica",
        "cred": 3,
        "req": [
          [
            "FSC5101",
            "MTM3102"
          ],
          [
            "FSC5101",
            "MTM3120"
          ],
          [
            "FSC5101",
            "MTM5162"
          ],
          [
            "FSC5102",
            "MTM3102"
          ],
          [
            "FSC5102",
            "MTM3120"
          ],
          [
            "FSC5102",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3131"
          ],
          [
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5164"
          ]
        ],
        "tipo": "optativa",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ARQ5115",
        "nome": "Arquitetura I",
        "cred": 4,
        "req": [
          [
            "EGR5635"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV5143",
        "nome": "Fotogrametria e Fotointerpretação",
        "cred": 4,
        "req": [
          [
            "ECV5137"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV2402"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV5149",
        "nome": "Geologia de Engenharia",
        "cred": 4,
        "req": [
          [
            "ECV5137"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV5330",
        "nome": "Materiais de Construção",
        "cred": 4,
        "req": [
          [
            "EQA5114"
          ],
          [
            "EQA5118"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV7330"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7005",
        "nome": "Pesquisa Operacional",
        "cred": 4,
        "req": [
          [
            "EPS2301",
            "EPS2340"
          ],
          [
            "EPS2301",
            "EPS7009"
          ],
          [
            "EPS7001",
            "EPS2340"
          ],
          [
            "EPS7001",
            "EPS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7010",
        "nome": "Gestão Patrimonial",
        "cred": 3,
        "req": [
          [
            "EPS2320"
          ],
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2350"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7020",
        "nome": "Ergonomia",
        "cred": 3,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2362"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV5104",
        "nome": "Mecânica dos Solos I",
        "cred": 4,
        "req": [
          [
            "ECV5149"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV5115",
        "nome": "Projeto Geométrico de Estradas",
        "cred": 4,
        "req": [
          [
            "ECV5143"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV5119",
        "nome": "Sistemas de Transportes",
        "cred": 3,
        "req": [
          [
            "ECV5143"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV2405"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV5231",
        "nome": "Estática das Construções",
        "cred": 5,
        "req": [
          [
            "ECV5215"
          ],
          [
            "ECV5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS7018",
        "nome": "Análise Gerencial de Custos",
        "cred": 3,
        "req": [
          [
            "EPS2350"
          ],
          [
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2363"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS7019",
        "nome": "Engenharia Econômica",
        "cred": 3,
        "req": [
          [
            "EPS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV5114",
        "nome": "Mecânica dos Solos II",
        "cred": 4,
        "req": [
          [
            "ECV5104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV5223",
        "nome": "Estruturas de Aço",
        "cred": 2,
        "req": [
          [
            "ECV5231"
          ],
          [
            "ECV5219",
            "ECV5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5649"
          ],
          [
            "ECV2703"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV5224",
        "nome": "Estruturas de Madeira",
        "cred": 2,
        "req": [
          [
            "ECV5231"
          ],
          [
            "ECV5219",
            "ECV5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV2703"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV5319",
        "nome": "Instalações II",
        "cred": 3,
        "req": [
          [
            "ARQ5115"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5643"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ENS5101",
        "nome": "Hidráulica",
        "cred": 5,
        "req": [
          [
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS5222",
        "nome": "Modelos Econômicos Quantitativos",
        "cred": 3,
        "req": [
          [
            "EPS7005",
            "EPS2363"
          ],
          [
            "EPS7005",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2330"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS5235",
        "nome": "Planejamento e Controle da Produção",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS7021",
        "nome": "Planejamento e Projeto do Produto",
        "cred": 4,
        "req": [
          [
            "EPS2363",
            "EPS2362"
          ],
          [
            "EPS2363",
            "EPS7020"
          ],
          [
            "EPS7018",
            "EPS2362"
          ],
          [
            "EPS7018",
            "EPS7020"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2382"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV5228",
        "nome": "Estruturas de Concreto",
        "cred": 5,
        "req": [
          [
            "ECV5231"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV5648"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ECV5331",
        "nome": "Construção Civil",
        "cred": 5,
        "req": [
          [
            "ECV5330"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV7331"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ENS5102",
        "nome": "Hidrologia",
        "cred": 4,
        "req": [
          [
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENS7013"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS5227",
        "nome": "Planejamento Industrial",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2375"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS5240",
        "nome": "Gerenciamento de Projetos",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS2363"
          ],
          [
            "EPS7000",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2351"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7008",
        "nome": "Gestão Estratégica da Tecnologia da Informação",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2361"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7022",
        "nome": "Engenharia do Trabalho",
        "cred": 4,
        "req": [
          [
            "EPS2362"
          ],
          [
            "EPS7020"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2372"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7023",
        "nome": "Gestão e Avaliação da Qualidade",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2360",
            "EPS2381"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7031",
        "nome": "Monografia I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2384"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7080",
        "nome": "Estágio Supervisionado em Engenharia de Produção",
        "cred": 17,
        "req": [
          [
            "EPS5235",
            "EPS7021"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [
          [
            "EPS5505"
          ],
          [
            "EPS7040"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ENS5106",
        "nome": "Saneamento",
        "cred": 4,
        "req": [
          [
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "ENS5107",
        "nome": "Instalações Hidraulico-Prediais",
        "cred": 4,
        "req": [
          [
            "EGR5635",
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7025",
        "nome": "Projeto de Instalações",
        "cred": 4,
        "req": [
          [
            "EPS2375",
            "EPS2372"
          ],
          [
            "EPS2375",
            "EPS7022"
          ],
          [
            "EPS5227",
            "EPS2372"
          ],
          [
            "EPS5227",
            "EPS7022"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2341",
            "EPS2380"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7026",
        "nome": "Logística Empresarial",
        "cred": 3,
        "req": [
          [
            "EPS5235",
            "EPS2363"
          ],
          [
            "EPS5235",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2370"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7029",
        "nome": "Ética e Exercício Profissional",
        "cred": 2,
        "req": [],
        "reqHoras": 1200,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7032",
        "nome": "Monografia II",
        "cred": 1,
        "req": [
          [
            "EPS7031"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "CAD7232",
        "nome": "Estratégia Mercadológica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5120",
        "nome": "Avaliação de Projetos de Transportes",
        "cred": 3,
        "req": [
          [
            "ECV5119",
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5123",
        "nome": "Ferrovias",
        "cred": 3,
        "req": [
          [
            "ECV5134"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5125",
        "nome": "Portos de Mar, Rios e Canais I",
        "cred": 3,
        "req": [
          [
            "ECV5115",
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5126",
        "nome": "Portos de Mar, Rios e Canais II",
        "cred": 3,
        "req": [
          [
            "ECV5125"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5129",
        "nome": "Engenharia de Tráfego",
        "cred": 3,
        "req": [
          [
            "ECV5115"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5133",
        "nome": "Estabilização dos Solos",
        "cred": 3,
        "req": [
          [
            "ECV5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5134",
        "nome": "Implantação de Estradas",
        "cred": 3,
        "req": [
          [
            "ECV5104",
            "ECV5115"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5135",
        "nome": "Fundações",
        "cred": 3,
        "req": [
          [
            "ECV5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ECV2705"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5144",
        "nome": "Fotointerpretação Aplicada a Engenharia",
        "cred": 2,
        "req": [
          [
            "ECV5143"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5145",
        "nome": "Assuntos Especiais de Topografia",
        "cred": 2,
        "req": [
          [
            "ECV5143"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5146",
        "nome": "Astronomia de Campo",
        "cred": 2,
        "req": [
          [
            "ECV5143"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5147",
        "nome": "Geodesia",
        "cred": 2,
        "req": [
          [
            "ECV5143"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5148",
        "nome": "Fotointerpretação Aplicada ao Planejamento Regional",
        "cred": 2,
        "req": [
          [
            "ECV5143"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5150",
        "nome": "Propriedades Físico-químicos dos Solos",
        "cred": 3,
        "req": [
          [
            "ECV5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5151",
        "nome": "Ensaios Especiais de Mecânica dos Solos",
        "cred": 3,
        "req": [
          [
            "ECV5135"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5152",
        "nome": "Mecânica das Rochas",
        "cred": 3,
        "req": [
          [
            "ECV5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5153",
        "nome": "Investigação de Sub-Superficie",
        "cred": 2,
        "req": [
          [
            "ECV5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5154",
        "nome": "Pavimentação de Estradas",
        "cred": 4,
        "req": [
          [
            "ECV5114",
            "ECV5134"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5155",
        "nome": "Conservação e Restauração dos Pavimentos",
        "cred": 3,
        "req": [
          [
            "ECV5154"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5157",
        "nome": "Planejamento de Transportes Urbanos",
        "cred": 3,
        "req": [
          [
            "ECV5119"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5158",
        "nome": "Projetos Complementares de Rodovias",
        "cred": 2,
        "req": [
          [
            "ECV5154"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5159",
        "nome": "Tecnologia Aplicada ao Aproveitamento Múltiplo da Água",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5160",
        "nome": "Aeroportos",
        "cred": 3,
        "req": [
          [
            "ECV5154"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5161",
        "nome": "Desempenho Térmico das Edificações",
        "cred": 3,
        "req": [
          [
            "ARQ5115",
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5222",
        "nome": "Alvenaria Estrutural",
        "cred": 3,
        "req": [
          [
            "ECV5231",
            "ECV5330"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5226",
        "nome": "Argamassa Armada",
        "cred": 2,
        "req": [
          [
            "ECV5228"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5229",
        "nome": "Analise Matricial de Estruturas",
        "cred": 3,
        "req": [
          [
            "ECV5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5258",
        "nome": "Introdução ao Calculo Elasto-plastico",
        "cred": 3,
        "req": [
          [
            "ECV5223"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5260",
        "nome": "Pontes",
        "cred": 5,
        "req": [
          [
            "ECV5220",
            "ECV5228"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5266",
        "nome": "Concreto Protendido",
        "cred": 3,
        "req": [
          [
            "ECV5228"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5308",
        "nome": "Programação de Obras",
        "cred": 3,
        "req": [
          [
            "ECV5307"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5315",
        "nome": "Instalações Especiais",
        "cred": 2,
        "req": [
          [
            "ENS5107"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5318",
        "nome": "Planejamento e Controle das Construções",
        "cred": 4,
        "req": [
          [
            "ECV5331"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5332",
        "nome": "Geologia da Engenharia",
        "cred": 2,
        "req": [
          [
            "ECV5134"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5346",
        "nome": "Construção Civil Pesada",
        "cred": 3,
        "req": [
          [
            "ECV5331"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5347",
        "nome": "Engenharia de Avaliação I",
        "cred": 2,
        "req": [
          [
            "EPS7003"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5348",
        "nome": "Engenharia de Avaliações II",
        "cred": 2,
        "req": [
          [
            "ECV5347"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5352",
        "nome": "Industrialização da Construção",
        "cred": 2,
        "req": [
          [
            "ECV5331"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5353",
        "nome": "Controle do Desperdício na Construção Civil",
        "cred": 3,
        "req": [
          [
            "ECV5331"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5355",
        "nome": "Patologia das Construções",
        "cred": 3,
        "req": [
          [
            "ECV5331"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "ECV5360",
        "nome": "Ferramentas Computacionais aplicadas a Engenharia Civil",
        "cred": 4,
        "req": [
          [
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5013",
        "nome": "Gestão do Conhecimento nas Organizações",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5263",
        "nome": "Finanças Pessoais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS2383",
        "nome": "Manutenção e Confiabilidade",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 2500,
        "equivalentes": [
          [
            "EMC5351"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS5115",
        "nome": "Pesquisa Operacional III",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS5141",
        "nome": "Tópicos Especiais em Pesquisa Operacional",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7006",
        "nome": "Métodos Quantitativos na Gestão da Produção Industrial",
        "cred": 4,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7007",
        "nome": "Avaliação de Desempenho",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7011",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7012",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "EPS7011"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7013",
        "nome": "Empreendedorismo",
        "cred": 3,
        "req": [
          [
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7014",
        "nome": "Redes de Empresa",
        "cred": 3,
        "req": [
          [
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7015",
        "nome": "Engenharia de Serviços",
        "cred": 3,
        "req": [
          [
            "EPS7021",
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7024",
        "nome": "Métodos Quantitativos na Gestão da Produção Industrial",
        "cred": 4,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7028",
        "nome": "Planejamento Estratégico",
        "cred": 3,
        "req": [
          [
            "EPS2363"
          ],
          [
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7030",
        "nome": "Finanças",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7033",
        "nome": "Gestão da Inovação",
        "cred": 3,
        "req": [
          [
            "EPS7008"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGC5018"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7035",
        "nome": "Avaliação de Desempenho",
        "cred": 4,
        "req": [
          [
            "EPS7002",
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7036",
        "nome": "Atividades Complementares A",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7037",
        "nome": "Atividades Complementares B",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7038",
        "nome": "Sistemas de Produção Enxutos",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7039",
        "nome": "Projeto para Manufatura Enxuta",
        "cred": 3,
        "req": [
          [
            "EPS7021"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7041",
        "nome": "Pesquisa Direta em Teoria da decisão",
        "cred": 3,
        "req": [
          [
            "EPS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7043",
        "nome": "Usabilidade e Projeto de Produtos",
        "cred": 3,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7044",
        "nome": "Sistemas de Gestão e Garantia da Qualidade e Meio Ambiente",
        "cred": 3,
        "req": [
          [
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7045",
        "nome": "Princípios do Programa Seis Sigma",
        "cred": 2,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7050",
        "nome": "Tópicos Especiais em Gestão da Produção",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7051",
        "nome": "Tópicos Especiais em Engenharia Econômica",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7052",
        "nome": "Tópicos Especiais em Engenharia Organizacional",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7053",
        "nome": "Tópicos Especiais em Engenharia da Qualidade",
        "cred": 3,
        "req": [
          [
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7054",
        "nome": "Tópicos Especiais em Transporte e Logística",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7055",
        "nome": "Tópicos Especiais em Engenharia do Produto",
        "cred": 3,
        "req": [
          [
            "EPS7021"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7056",
        "nome": "Jogos de Empresas",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7046"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7062",
        "nome": "Desenvolvimento de Ideias e Modelagem Prática do Negócio",
        "cred": 2,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7065",
        "nome": "Análise de Dados e Introdução ao Aprendizado - Máquina",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7066",
        "nome": "Introduction to Data Science and Machine Learning",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7067",
        "nome": "Principles of Six Sigma Program",
        "cred": 2,
        "req": [
          [
            "EPS0323"
          ]
        ],
        "reqHoras": 2500,
        "equivalentes": [
          [
            "EPS7045"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7068",
        "nome": "Gerenciamento de Projetos II",
        "cred": 2,
        "req": [
          [
            "EPS5240"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7070",
        "nome": "Tópicos Especiais em Simulação",
        "cred": 3,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7075",
        "nome": "Economia Circular",
        "cred": 2,
        "req": [
          [
            "EPS7060"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS0423"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "FIL5123",
        "nome": "Metodologia Científica e Filosofia da Ciência",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LLV5178",
        "nome": "Redação Técnica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LSB7904",
        "nome": "Língua Brasileira de Sinais I (PCC 18horas- aula)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LLE7881"
          ],
          [
            "LSB7244"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "PSI5112",
        "nome": "Relações Humanas",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "PSI5205",
        "nome": "Psicologia Organizacional",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "PSI7002"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      }
    ]
  },
  "prod_eletrica": {
    "id": "prod_eletrica",
    "nome": "Engenharia de Produção Elétrica",
    "centro": "CTC",
    "codigoCurso": "213",
    "curriculo": "20071",
    "limites": {
      "cargaOptativas": 198,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 31,
      "fonteCargaOptativas": "texto"
    },
    "regras": {
      "optativas": {
        "livre": "nao_informado"
      }
    },
    "disciplinas": [
      {
        "id": "EGR5619",
        "nome": "Desenho Técnico para Engenharia Elétrica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EPS5120",
        "nome": "Introdução a Engenharia de Produção",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2302"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5125",
        "nome": "Química Geral Experimental A",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5138",
        "nome": "Química Geral",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EEL7011",
        "nome": "Laboratório de Eletricidade Básica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EPS5234",
        "nome": "Análise de Sistemas de Produção",
        "cred": 2,
        "req": [
          [
            "EPS2302"
          ],
          [
            "EPS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2320"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EPS7001",
        "nome": "Informática para Engenharia de Produção",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2301"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5102",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5102",
            "MTM3101"
          ],
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5102",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5132"
          ],
          [
            "FSC5137"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5103",
        "nome": "Estática para Engenharia",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5102",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5102",
            "MTM3101"
          ],
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5102",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5050"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ],
          [
            "FSC5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5124"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5125",
        "nome": "Mecanica dos Solidos I",
        "cred": 4,
        "req": [
          [
            "FSC5103",
            "MTM3112"
          ],
          [
            "FSC5103",
            "MTM5223"
          ],
          [
            "FSC5103",
            "MTM5245"
          ],
          [
            "FSC5103",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5128"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EPS7002",
        "nome": "Probabilidade e Modelos Estocásticos",
        "cred": 4,
        "req": [
          [
            "MTM3102",
            "MTM3112"
          ],
          [
            "MTM3102",
            "MTM3121"
          ],
          [
            "MTM3102",
            "MTM5223"
          ],
          [
            "MTM3102",
            "MTM5245"
          ],
          [
            "MTM3120",
            "MTM3112"
          ],
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3120",
            "MTM5223"
          ],
          [
            "MTM3120",
            "MTM5245"
          ],
          [
            "MTM5162",
            "MTM3112"
          ],
          [
            "MTM5162",
            "MTM3121"
          ],
          [
            "MTM5162",
            "MTM5223"
          ],
          [
            "MTM5162",
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3102"
          ],
          [
            "FSC5002",
            "MTM3120"
          ],
          [
            "FSC5002",
            "MTM5162"
          ],
          [
            "FSC5137",
            "MTM3102"
          ],
          [
            "FSC5137",
            "MTM3120"
          ],
          [
            "FSC5137",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "EPS2301"
          ],
          [
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EEL7041",
        "nome": "Eletromagnetismo",
        "cred": 4,
        "req": [
          [
            "FSC5113"
          ],
          [
            "FSC5133",
            "MTM5163"
          ],
          [
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7045",
        "nome": "Circuitos Elétricos A",
        "cred": 6,
        "req": [
          [
            "FSC5113",
            "EEL7011",
            "MTM5163"
          ],
          [
            "FSC5133",
            "EEL7011",
            "MTM5163"
          ],
          [
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7040"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7000",
        "nome": "Estatística e Modelos de Previsão",
        "cred": 4,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7003"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7009",
        "nome": "Teoria de Decisão",
        "cred": 3,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2340"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7060",
        "nome": "Gestão Ambiental",
        "cred": 2,
        "req": [
          [
            "EPS2302"
          ],
          [
            "EPS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5114",
        "nome": "Física IV",
        "cred": 4,
        "req": [
          [
            "FSC5113"
          ],
          [
            "FSC5133"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3131"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5164"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7051",
        "nome": "Materiais Elétricos",
        "cred": 4,
        "req": [
          [
            "FSC5114",
            "QMC5106"
          ],
          [
            "FSC5133",
            "QMC5106"
          ],
          [
            "FSC5114",
            "QMC5125",
            "QMC5138"
          ],
          [
            "FSC5133",
            "QMC5125",
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7052",
        "nome": "Sistemas Lineares",
        "cred": 5,
        "req": [
          [
            "EEL7045",
            "MTM3104",
            "MTM3112"
          ],
          [
            "EEL7045",
            "MTM3104",
            "MTM3121"
          ],
          [
            "EEL7045",
            "MTM3104",
            "MTM5223"
          ],
          [
            "EEL7045",
            "MTM3104",
            "MTM5245"
          ],
          [
            "EEL7045",
            "MTM5164",
            "MTM3112"
          ],
          [
            "EEL7045",
            "MTM5164",
            "MTM3121"
          ],
          [
            "EEL7045",
            "MTM5164",
            "MTM5223"
          ],
          [
            "EEL7045",
            "MTM5164",
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7053",
        "nome": "Ondas Eletromagnéticas",
        "cred": 4,
        "req": [
          [
            "EEL7041",
            "EEL7040"
          ],
          [
            "EEL7041",
            "EEL7045"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7055",
        "nome": "Circuitos Elétricos B",
        "cred": 6,
        "req": [
          [
            "EEL7040"
          ],
          [
            "EEL7045"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7050"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7005",
        "nome": "Pesquisa Operacional",
        "cred": 4,
        "req": [
          [
            "EPS2301",
            "EPS2340"
          ],
          [
            "EPS2301",
            "EPS7009"
          ],
          [
            "EPS7001",
            "EPS2340"
          ],
          [
            "EPS7001",
            "EPS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7010",
        "nome": "Gestão Patrimonial",
        "cred": 3,
        "req": [
          [
            "EPS2320"
          ],
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2350"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7020",
        "nome": "Ergonomia",
        "cred": 3,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2362"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "DAS5317",
        "nome": "Sistemas de Controle",
        "cred": 6,
        "req": [
          [
            "EEL7052"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7063"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7061",
        "nome": "Eletrônica I",
        "cred": 6,
        "req": [
          [
            "EEL7040",
            "FSC5114"
          ],
          [
            "EEL7040",
            "FSC5133"
          ],
          [
            "EEL7045",
            "FSC5114"
          ],
          [
            "EEL7045",
            "FSC5133"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5346"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7064",
        "nome": "Conversão Eletromecânica de Energia A",
        "cred": 4,
        "req": [
          [
            "EEL7050",
            "EEL7041",
            "EEL7051"
          ],
          [
            "EEL7055",
            "EEL7041",
            "EEL7051"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS7018",
        "nome": "Análise Gerencial de Custos",
        "cred": 3,
        "req": [
          [
            "EPS2350"
          ],
          [
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2363"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS7019",
        "nome": "Engenharia Econômica",
        "cred": 3,
        "req": [
          [
            "EPS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7071",
        "nome": "Introdução a Sistemas de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7064",
            "INE5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7072",
        "nome": "Projeto de Instalações Elétricas",
        "cred": 4,
        "req": [
          [
            "EEL7050",
            "EEL7051"
          ],
          [
            "EEL7055",
            "EEL7051"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7073",
        "nome": "Conversão Eletromecânica de Energia B",
        "cred": 4,
        "req": [
          [
            "EEL7064"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM5162"
          ],
          [
            "FSC5137",
            "MTM5162"
          ],
          [
            "FSC5102",
            "MTM3102"
          ],
          [
            "FSC5102",
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS5222",
        "nome": "Modelos Econômicos Quantitativos",
        "cred": 3,
        "req": [
          [
            "EPS7005",
            "EPS2363"
          ],
          [
            "EPS7005",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2330"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS5235",
        "nome": "Planejamento e Controle da Produção",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS7021",
        "nome": "Planejamento e Projeto do Produto",
        "cred": 4,
        "req": [
          [
            "EPS2363",
            "EPS2362"
          ],
          [
            "EPS2363",
            "EPS7020"
          ],
          [
            "EPS7018",
            "EPS2362"
          ],
          [
            "EPS7018",
            "EPS7020"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2382"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL5105",
        "nome": "Circuitos e Técnicas Digitais",
        "cred": 5,
        "req": [
          [
            "EEL7011"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7020"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS5227",
        "nome": "Planejamento Industrial",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2375"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS5240",
        "nome": "Gerenciamento de Projetos",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS2363"
          ],
          [
            "EPS7000",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2351"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7008",
        "nome": "Gestão Estratégica da Tecnologia da Informação",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2361"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7022",
        "nome": "Engenharia do Trabalho",
        "cred": 4,
        "req": [
          [
            "EPS2362"
          ],
          [
            "EPS7020"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2372"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7023",
        "nome": "Gestão e Avaliação da Qualidade",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2360",
            "EPS2381"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7031",
        "nome": "Monografia I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2384"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7080",
        "nome": "Estágio Supervisionado em Engenharia de Produção",
        "cred": 17,
        "req": [
          [
            "EPS5235",
            "EPS7021"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [
          [
            "EPS5505"
          ],
          [
            "EPS7016"
          ],
          [
            "EPS7040"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EPS7024",
        "nome": "Métodos Quantitativos na Gestão da Produção Industrial",
        "cred": 4,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7025",
        "nome": "Projeto de Instalações",
        "cred": 4,
        "req": [
          [
            "EPS2375",
            "EPS2372"
          ],
          [
            "EPS2375",
            "EPS7022"
          ],
          [
            "EPS5227",
            "EPS2372"
          ],
          [
            "EPS5227",
            "EPS7022"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2341",
            "EPS2380"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7026",
        "nome": "Logística Empresarial",
        "cred": 3,
        "req": [
          [
            "EPS5235",
            "EPS2363"
          ],
          [
            "EPS5235",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2370"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7028",
        "nome": "Planejamento Estratégico",
        "cred": 3,
        "req": [
          [
            "EPS2363"
          ],
          [
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS5241"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7029",
        "nome": "Ética e Exercício Profissional",
        "cred": 2,
        "req": [],
        "reqHoras": 1200,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7032",
        "nome": "Monografia II",
        "cred": 1,
        "req": [
          [
            "EPS7031"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "CAD7232",
        "nome": "Estratégia Mercadológica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7013",
        "nome": "Laboratório de Transdutores",
        "cred": 2,
        "req": [
          [
            "EEL7011"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7030",
        "nome": "Microprocessadores",
        "cred": 4,
        "req": [
          [
            "EEL7020"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7060",
        "nome": "Conversão Eletromecânica de Energia (Teoria e Laboratório)",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7062",
        "nome": "Princípios de Sistemas de Comunicação",
        "cred": 5,
        "req": [
          [
            "EEL7052",
            "EPS7000",
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7074",
        "nome": "Eletrônica de Potencia I",
        "cred": 5,
        "req": [
          [
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7081",
        "nome": "Aspectos de Segurança em Engenharia Elétrica",
        "cred": 2,
        "req": [
          [
            "EEL7072"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7083",
        "nome": "Energia Elétrica e Sustentabilidade",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "FSC5114"
          ],
          [
            "FSC5114",
            "FSC5122"
          ],
          [
            "FSC5002",
            "FSC5163"
          ],
          [
            "FSC5122",
            "FSC5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7100",
        "nome": "Operação de Sistemas de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7101",
        "nome": "Dinâmica e Controle de Sistemas Elétricos de Potencia",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7102",
        "nome": "Sistema de Distribuição de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7100"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7103",
        "nome": "Instalações Elétricas Industriais",
        "cred": 4,
        "req": [
          [
            "EEL7100"
          ],
          [
            "EEL7071",
            "EEL7072"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7104",
        "nome": "Planejamento e Regulação de Mercados de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7105",
        "nome": "Planejamento da Operação de Sistemas de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7100"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7106",
        "nome": "Proteção de Sistemas Elétricos",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7107",
        "nome": "Transmissão de Energia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7071"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7120",
        "nome": "Introdução à Microeletrônica",
        "cred": 4,
        "req": [
          [
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7200",
        "nome": "Eletrônica de Potencia II",
        "cred": 4,
        "req": [
          [
            "EEL7073",
            "EEL7074"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7201",
        "nome": "Aspectos Construtivos e Analise de Maquinas Elétricas",
        "cred": 4,
        "req": [
          [
            "EEL7200"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7203",
        "nome": "Projeto de Fontes Chaveadas",
        "cred": 4,
        "req": [
          [
            "EEL7200"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7210",
        "nome": "Modelagem Eletromagnética",
        "cred": 4,
        "req": [
          [
            "EEL7053"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7211",
        "nome": "Elementos Finitos em Engenharia Elétrica",
        "cred": 4,
        "req": [
          [
            "EEL7210"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7212",
        "nome": "Introdução à Compatibilidade Eletromagnética",
        "cred": 4,
        "req": [
          [
            "EEL7074"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7300",
        "nome": "Instrumentação Eletrônica",
        "cred": 5,
        "req": [
          [
            "EEL7020",
            "EEL7061"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7301",
        "nome": "Circuitos Eletrônicos Digitais",
        "cred": 4,
        "req": [
          [
            "EEL7300"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7302",
        "nome": "Projeto de Sistemas Digitais em PLDs",
        "cred": 4,
        "req": [
          [
            "EEL7300"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7303",
        "nome": "Circuitos Eletrônicos Analógicos",
        "cred": 5,
        "req": [
          [
            "EEL7052",
            "EEL7300"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7304",
        "nome": "Filtros Analógicos",
        "cred": 4,
        "req": [
          [
            "EEL7303"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7400",
        "nome": "Telecomunicações: Teoria e Fundamentos",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7401",
        "nome": "Teoria da Informação",
        "cred": 4,
        "req": [
          [
            "EEL7400"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7402",
        "nome": "Redes Comunicação de Computadores",
        "cred": 4,
        "req": [
          [
            "EEL7400"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7403",
        "nome": "Comunicações Moveis",
        "cred": 4,
        "req": [
          [
            "EEL7400"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7404",
        "nome": "Sistemas de Comunicações Ópticas",
        "cred": 4,
        "req": [
          [
            "EEL7400"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7405",
        "nome": "Comunicação Digital",
        "cred": 4,
        "req": [
          [
            "EEL7400"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7406",
        "nome": "Engenharia de Microondas",
        "cred": 4,
        "req": [
          [
            "EEL7400"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7407",
        "nome": "Engenharia de Antenas",
        "cred": 4,
        "req": [
          [
            "EEL7400"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7500",
        "nome": "Fundamentos de Controle e Processamento de Sinais",
        "cred": 4,
        "req": [
          [
            "DAS5317"
          ],
          [
            "EEL7063"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7501",
        "nome": "Projeto no Espaço de Estados",
        "cred": 4,
        "req": [
          [
            "EEL7500"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7502",
        "nome": "Técnicas Avançadas de Controle",
        "cred": 4,
        "req": [
          [
            "EEL7500"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7503",
        "nome": "Introdução ao Processamento Digital de Sinais",
        "cred": 4,
        "req": [
          [
            "EEL7500"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7504",
        "nome": "Processamento Adaptativo de Sinais",
        "cred": 4,
        "req": [
          [
            "EEL7500"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7505",
        "nome": "Tópico Avançado em Processamento Digitais de Sinais",
        "cred": 4,
        "req": [
          [
            "EEL7503"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7600",
        "nome": "Fundamentos de Gestao Empresarial",
        "cred": 4,
        "req": [
          [
            "EPS5222"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EEL7601",
        "nome": "Telecomunicações: Gerencia e Negócios",
        "cred": 4,
        "req": [
          [
            "EEL7600"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5013",
        "nome": "Gestão do Conhecimento nas Organizações",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5263",
        "nome": "Finanças Pessoais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS2383",
        "nome": "Manutenção e Confiabilidade",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5351"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS5115",
        "nome": "Pesquisa Operacional III",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS5141",
        "nome": "Tópicos Especiais em Pesquisa Operacional",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7011",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7012",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "EPS7011"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7013",
        "nome": "Empreendedorismo",
        "cred": 3,
        "req": [
          [
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7014",
        "nome": "Redes de Empresa",
        "cred": 3,
        "req": [
          [
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7015",
        "nome": "Engenharia de Serviços",
        "cred": 3,
        "req": [
          [
            "EPS7021",
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7030",
        "nome": "Finanças",
        "cred": 3,
        "req": [
          [
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7033",
        "nome": "Gestão da Inovação",
        "cred": 3,
        "req": [
          [
            "EPS7008"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGC5018"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7035",
        "nome": "Avaliação de Desempenho",
        "cred": 4,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7036",
        "nome": "Atividades Complementares A",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7037",
        "nome": "Atividades Complementares B",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7038",
        "nome": "Sistemas de Produção Enxutos",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7039",
        "nome": "Projeto para Manufatura Enxuta",
        "cred": 3,
        "req": [
          [
            "EPS7021"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7043",
        "nome": "Usabilidade e Projeto de Produtos",
        "cred": 3,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7044",
        "nome": "Sistemas de Gestão e Garantia da Qualidade e Meio Ambiente",
        "cred": 3,
        "req": [
          [
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7045",
        "nome": "Princípios do Programa Seis Sigma",
        "cred": 2,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7050",
        "nome": "Tópicos Especiais em Gestão da Produção",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7051",
        "nome": "Tópicos Especiais em Engenharia Econômica",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7052",
        "nome": "Tópicos Especiais em Engenharia Organizacional",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7053",
        "nome": "Tópicos Especiais em Engenharia da Qualidade",
        "cred": 3,
        "req": [
          [
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7054",
        "nome": "Tópicos Especiais em Transporte e Logística",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7055",
        "nome": "Tópicos Especiais em Engenharia do Produto",
        "cred": 3,
        "req": [
          [
            "EPS7021"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7056",
        "nome": "Jogos de Empresas",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7046"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7062",
        "nome": "Desenvolvimento de Ideias e Modelagem Prática do Negócio",
        "cred": 2,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7065",
        "nome": "Análise de Dados e Introdução ao Aprendizado - Máquina",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7066",
        "nome": "Introduction to Data Science and Machine Learning",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7067",
        "nome": "Principles of Six Sigma Program",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS0323"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7068",
        "nome": "Gerenciamento de Projetos II",
        "cred": 2,
        "req": [
          [
            "EPS5240"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7070",
        "nome": "Tópicos Especiais em Simulação",
        "cred": 3,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7075",
        "nome": "Economia Circular",
        "cred": 2,
        "req": [
          [
            "EPS7060"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS0423"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "FSC5207",
        "nome": "Mecânica II - Dinâmica",
        "cred": 3,
        "req": [
          [
            "FSC5101",
            "MTM3102"
          ],
          [
            "FSC5102",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5361"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LLV5178",
        "nome": "Redação Técnica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LSB7904",
        "nome": "Língua Brasileira de Sinais I (PCC 18horas- aula)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LLE7881"
          ],
          [
            "LSB7244"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "PSI5112",
        "nome": "Relações Humanas",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "PSI5205",
        "nome": "Psicologia Organizacional",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "PSI7002"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      }
    ]
  },
  "prod_mecanica": {
    "id": "prod_mecanica",
    "nome": "Engenharia de Produção Mecânica",
    "centro": "CTC",
    "codigoCurso": "214",
    "curriculo": "20071",
    "limites": {
      "cargaOptativas": 126,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 31,
      "fonteCargaOptativas": "texto"
    },
    "regras": {
      "optativas": {
        "livre": "nao_informado"
      }
    },
    "disciplinas": [
      {
        "id": "EGR5213",
        "nome": "Representação Gráfica Espacial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5212"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EPS5120",
        "nome": "Introdução a Engenharia de Produção",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2302"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EQA5116",
        "nome": "Química Tecnológica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EQA5113"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5214",
        "nome": "Desenho e Modelagem Geométrica",
        "cred": 6,
        "req": [
          [
            "EGR5213"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5604",
            "EGR5623"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EPS5234",
        "nome": "Análise de Sistemas de Produção",
        "cred": 2,
        "req": [
          [
            "EPS2302"
          ],
          [
            "EPS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2320"
          ],
          [
            "EPS5229"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EPS7001",
        "nome": "Informática para Engenharia de Produção",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2301"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5102",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5102",
            "MTM3101"
          ],
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5102",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5132"
          ],
          [
            "FSC5137"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ],
          [
            "FSC5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5124"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3102",
            "MTM5512"
          ],
          [
            "MTM5162",
            "MTM5512"
          ],
          [
            "MTM3111",
            "MTM5162"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5201",
        "nome": "Materiais de Engenharia",
        "cred": 4,
        "req": [
          [
            "EQA5116"
          ],
          [
            "EQA5119"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EPS7002",
        "nome": "Probabilidade e Modelos Estocásticos",
        "cred": 4,
        "req": [
          [
            "MTM3102",
            "MTM3112"
          ],
          [
            "MTM3102",
            "MTM3121"
          ],
          [
            "MTM3102",
            "MTM5223"
          ],
          [
            "MTM3102",
            "MTM5245"
          ],
          [
            "MTM3120",
            "MTM3112"
          ],
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3120",
            "MTM5223"
          ],
          [
            "MTM3120",
            "MTM5245"
          ],
          [
            "MTM5162",
            "MTM3112"
          ],
          [
            "MTM5162",
            "MTM3121"
          ],
          [
            "MTM5162",
            "MTM5223"
          ],
          [
            "MTM5162",
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5103",
        "nome": "Estática para Engenharia",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM5161"
          ],
          [
            "FSC5102",
            "MTM5161"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5102",
            "MTM3101"
          ],
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5102",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5132"
          ],
          [
            "FSC5050"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3102"
          ],
          [
            "FSC5002",
            "MTM3120"
          ],
          [
            "FSC5002",
            "MTM5162"
          ],
          [
            "FSC5137",
            "MTM3102"
          ],
          [
            "FSC5137",
            "MTM3120"
          ],
          [
            "FSC5137",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5133"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "EPS2301"
          ],
          [
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5232"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5128",
        "nome": "Mecânica dos Sólidos A",
        "cred": 4,
        "req": [
          [
            "FSC5103",
            "MTM3112"
          ],
          [
            "FSC5103",
            "MTM3121"
          ],
          [
            "FSC5103",
            "MTM5223"
          ],
          [
            "FSC5103",
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5405",
        "nome": "Fundamentos da Termodinâmica",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5137",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5401"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7000",
        "nome": "Estatística e Modelos de Previsão",
        "cred": 4,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7003"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7009",
        "nome": "Teoria de Decisão",
        "cred": 3,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2340"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7060",
        "nome": "Gestão Ambiental",
        "cred": 2,
        "req": [
          [
            "EPS2302"
          ],
          [
            "EPS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5207",
        "nome": "Mecânica II - Dinâmica",
        "cred": 3,
        "req": [
          [
            "FSC5101",
            "MTM3102"
          ],
          [
            "FSC5101",
            "MTM3120"
          ],
          [
            "FSC5101",
            "MTM5162"
          ],
          [
            "FSC5102",
            "MTM3102"
          ],
          [
            "FSC5102",
            "MTM3120"
          ],
          [
            "FSC5102",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3131"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5164"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5138",
        "nome": "Mecânica dos Sólidos B",
        "cred": 6,
        "req": [
          [
            "EMC5128"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5121",
            "EMC5129"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5236",
        "nome": "Medição de Grandezas Mecânicas",
        "cred": 4,
        "req": [
          [
            "EPS7000"
          ],
          [
            "EPS7003"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5222"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5407",
        "nome": "Mecânica dos Fluidos I",
        "cred": 4,
        "req": [
          [
            "EMC5405",
            "FSC5103",
            "MTM5163"
          ],
          [
            "EMC5405",
            "FSC5103",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5445"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5418",
        "nome": "Termodinâmica Aplicada",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5406"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7005",
        "nome": "Pesquisa Operacional",
        "cred": 4,
        "req": [
          [
            "EPS2301",
            "EPS2340"
          ],
          [
            "EPS2301",
            "EPS7009"
          ],
          [
            "EPS7001",
            "EPS2340"
          ],
          [
            "EPS7001",
            "EPS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7010",
        "nome": "Gestão Patrimonial",
        "cred": 3,
        "req": [
          [
            "EPS2320"
          ],
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2350"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EPS7020",
        "nome": "Ergonomia",
        "cred": 3,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2362"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5110",
        "nome": "Laboratório em Propriedades Mecânicas",
        "cred": 3,
        "req": [
          [
            "EMC5138",
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5123",
        "nome": "Mecanismos",
        "cred": 3,
        "req": [
          [
            "FSC5207"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5202",
        "nome": "Usinagem dos Materiais",
        "cred": 4,
        "req": [
          [
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5240"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5203",
        "nome": "Conformação de Metais e Moldagem de Polímeros",
        "cred": 4,
        "req": [
          [
            "EMC5201",
            "EMC5236"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5241",
            "EMC5261"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5410",
        "nome": "Laboratório em Ciências Térmicas",
        "cred": 2,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5417",
        "nome": "Transmissão de Calor",
        "cred": 4,
        "req": [
          [
            "EMC5405",
            "MTM5163"
          ],
          [
            "EMC5405",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5403"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5419",
        "nome": "Mecânica de Fluidos II",
        "cred": 3,
        "req": [
          [
            "EMC5407",
            "FSC5207",
            "MTM3104"
          ],
          [
            "EMC5407",
            "FSC5207",
            "MTM5164"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5408"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS7018",
        "nome": "Análise Gerencial de Custos",
        "cred": 3,
        "req": [
          [
            "EPS2350"
          ],
          [
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2363"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS7019",
        "nome": "Engenharia Econômica",
        "cred": 3,
        "req": [
          [
            "EPS7009"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL5113",
        "nome": "Eletrotécnica Geral",
        "cred": 2,
        "req": [
          [
            "FSC5113"
          ],
          [
            "FSC5133"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5115"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5210",
        "nome": "Laboratório em Manufatura e Metrologia",
        "cred": 4,
        "req": [
          [
            "EMC5202",
            "EMC5203",
            "EMC5236"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5335",
        "nome": "Elementos de Máquinas",
        "cred": 5,
        "req": [
          [
            "EMC5123"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5330",
            "EMC5332"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5404",
        "nome": "Transmissão de Calor II",
        "cred": 3,
        "req": [
          [
            "EMC5407",
            "EMC5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS5222",
        "nome": "Modelos Econômicos Quantitativos",
        "cred": 3,
        "req": [
          [
            "EPS7005",
            "EPS2363"
          ],
          [
            "EPS7005",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2330"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS5235",
        "nome": "Planejamento e Controle da Produção",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EPS7021",
        "nome": "Planejamento e Projeto do Produto",
        "cred": 4,
        "req": [
          [
            "EPS2363",
            "EPS2362"
          ],
          [
            "EPS2363",
            "EPS7020"
          ],
          [
            "EPS7018",
            "EPS2362"
          ],
          [
            "EPS7018",
            "EPS7020"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2382"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5140",
        "nome": "Controle de Vibrações",
        "cred": 4,
        "req": [
          [
            "EMC5138",
            "FSC5207",
            "MTM3104"
          ],
          [
            "EMC5138",
            "FSC5207",
            "MTM5164"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EMC5204",
        "nome": "Soldagem",
        "cred": 2,
        "req": [
          [
            "EEL5113",
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5262"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS5227",
        "nome": "Planejamento Industrial",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2375"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS5240",
        "nome": "Gerenciamento de Projetos",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS2363"
          ],
          [
            "EPS7000",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2351"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7008",
        "nome": "Gestão Estratégica da Tecnologia da Informação",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2361"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7022",
        "nome": "Engenharia do Trabalho",
        "cred": 4,
        "req": [
          [
            "EPS2362"
          ],
          [
            "EPS7020"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2372"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7023",
        "nome": "Gestão e Avaliação da Qualidade",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2360",
            "EPS2381"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7031",
        "nome": "Monografia I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2384"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7080",
        "nome": "Estágio Supervisionado em Engenharia de Produção",
        "cred": 17,
        "req": [
          [
            "EPS5235",
            "EPS7021"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [
          [
            "EPS7017"
          ],
          [
            "EPS7040"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EPS7024",
        "nome": "Métodos Quantitativos na Gestão da Produção Industrial",
        "cred": 4,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7025",
        "nome": "Projeto de Instalações",
        "cred": 4,
        "req": [
          [
            "EPS2375",
            "EPS2372"
          ],
          [
            "EPS2375",
            "EPS7022"
          ],
          [
            "EPS5227",
            "EPS2372"
          ],
          [
            "EPS5227",
            "EPS7022"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2341",
            "EPS2380"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7026",
        "nome": "Logística Empresarial",
        "cred": 3,
        "req": [
          [
            "EPS5235",
            "EPS2363"
          ],
          [
            "EPS5235",
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS2370"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7028",
        "nome": "Planejamento Estratégico",
        "cred": 3,
        "req": [
          [
            "EPS2363"
          ],
          [
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7029",
        "nome": "Ética e Exercício Profissional",
        "cred": 2,
        "req": [],
        "reqHoras": 1200,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EPS7032",
        "nome": "Monografia II",
        "cred": 1,
        "req": [
          [
            "EPS7031"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "CAD7232",
        "nome": "Estratégia Mercadológica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5013",
        "nome": "Gestão do Conhecimento nas Organizações",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5263",
        "nome": "Finanças Pessoais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5003",
        "nome": "Tecnologia e Desenvolvimento",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5010",
        "nome": "Tópicos Especiais - Projeto Fabricação Térmica e Materiais",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5139",
        "nome": "Mecânica dos Sólidos C",
        "cred": 4,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5141",
        "nome": "Vibrações Mecânicas em Sistemas Lineares",
        "cred": 3,
        "req": [
          [
            "EMC5140"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5209",
        "nome": "Processos de Conformação Contínua",
        "cred": 2,
        "req": [
          [
            "EMC5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5211",
        "nome": "Administração-Produção-Fundamentos da Manufatura Enxuta",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5212",
        "nome": "Textura-Integridade de Superfícies Usinadas",
        "cred": 2,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5213",
        "nome": "Tecnologia-Conformação-Metais- Modelagem de Polímeros",
        "cred": 4,
        "req": [
          [
            "EGR5214",
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5217",
        "nome": "Trabalho em Chapas",
        "cred": 3,
        "req": [
          [
            "EMC5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5218",
        "nome": "Comando Numérico",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5224",
        "nome": "Metalurgia do Pó e Materiais Conjugados",
        "cred": 3,
        "req": [
          [
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5237",
        "nome": "Processamento de Polímeros",
        "cred": 3,
        "req": [
          [
            "EMC5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5239",
        "nome": "Forjamento em Matriz",
        "cred": 3,
        "req": [
          [
            "EMC5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5242",
        "nome": "Projeto do Experimento para Produtos e Processos Técnica- Taguchi",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5243",
        "nome": "Tópicos Especiais em Fabricação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5244",
        "nome": "Dinâmica e Controle de Sistemas",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5253",
        "nome": "Introdução ao Processamento de Materiais por Laser",
        "cred": 4,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5272",
        "nome": "Processos de Soldagem",
        "cred": 3,
        "req": [
          [
            "EMC5204"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5273",
        "nome": "Especificação de Procedimentos de Soldagem",
        "cred": 3,
        "req": [
          [
            "EMC5204"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5274",
        "nome": "Tecnologia da Usinagem com Ferramentas de Geometria não Definida",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5275",
        "nome": "Tecnologia da Usinagem com Ferramentas de Geometria Definida",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5277",
        "nome": "Tecnologia de Processos Especiais de Usinagem",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5278",
        "nome": "Economia e Planejamento da Usinagem",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5279",
        "nome": "Projeto de Sistemas de Qualidade",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5280",
        "nome": "Planejamento do Processo",
        "cred": 3,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5310",
        "nome": "Projeto de Estruturas",
        "cred": 3,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5315",
        "nome": "Tribologia",
        "cred": 3,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5317",
        "nome": "Controle de Ruído",
        "cred": 3,
        "req": [
          [
            "EMC5140"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5318",
        "nome": "Dinâmica Veicular",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5321",
        "nome": "Sistemas CAE/CAD/CAM em Engenharia",
        "cred": 3,
        "req": [
          [
            "EGR5214",
            "MTM5223"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5323",
        "nome": "Transportadores Industriais",
        "cred": 3,
        "req": [
          [
            "EMC5335"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5325",
        "nome": "Projeto de Máquinas Ferramenta",
        "cred": 3,
        "req": [
          [
            "EMC5335"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5336",
        "nome": "Controle de Sistemas Dinâmicos",
        "cred": 4,
        "req": [
          [
            "MTM3104"
          ],
          [
            "MTM5164"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5341",
        "nome": "Otimização",
        "cred": 3,
        "req": [
          [
            "MTM3104"
          ],
          [
            "MTM5164"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5343",
        "nome": "Projeto Estrutural com Materiais Compostos",
        "cred": 3,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5351",
        "nome": "Engenharia de Manutenção e Mantenabilidade",
        "cred": 3,
        "req": [
          [
            "EMC5140",
            "EMC5335"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5352",
        "nome": "Introdução ao Projeto Aeronáutico",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5353",
        "nome": "Mecânica dos Sólidos Computacional I",
        "cred": 4,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5354",
        "nome": "Mecânica dos Sólidos Computacional II",
        "cred": 4,
        "req": [
          [
            "EMC5353"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5355",
        "nome": "Projeto de Redutores e Variadores de Velocidade",
        "cred": 4,
        "req": [
          [
            "EMC5123"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5356",
        "nome": "Veículos Automotores I",
        "cred": 4,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5357",
        "nome": "Construção de Automóveis",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5409",
        "nome": "Escoamento de Fluídos em Meios Porosos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5411",
        "nome": "Introdução a Microfluidodinâmica",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5412",
        "nome": "Transferência-Calor-Mecânica dos Fluidos Computacional",
        "cred": 3,
        "req": [
          [
            "EMC5405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5413",
        "nome": "Introdução aos Escoamentos Multifásicos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5414",
        "nome": "Geradores de Vapor",
        "cred": 2,
        "req": [
          [
            "EMC5471"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5428",
        "nome": "Projeto de Motores a Combustão Interna",
        "cred": 3,
        "req": [
          [
            "EMC5404",
            "EMC5473"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5429",
        "nome": "Maquinas de Fluxo",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5437",
        "nome": "Experimentos Básicos em Ciências Térmicas",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5443",
        "nome": "Fundamentos de Sistemas Hidráulicos e Pneumáticos",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5444",
        "nome": "Projeto de Sistemas Térmicos",
        "cred": 3,
        "req": [
          [
            "EMC5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5447",
        "nome": "Tubulações Industriais",
        "cred": 3,
        "req": [
          [
            "EMC5471"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5452",
        "nome": "Conservação de e Energia",
        "cred": 3,
        "req": [
          [
            "EMC5406"
          ],
          [
            "EMC5418"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5453",
        "nome": "Projeto em Refrigeração e Ar Condicionado",
        "cred": 3,
        "req": [
          [
            "EMC5472"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5457",
        "nome": "Ventilação Industrial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5458",
        "nome": "Transporte de Massa",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5459",
        "nome": "Energia Solar",
        "cred": 3,
        "req": [
          [
            "EMC5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5464",
        "nome": "Tópicos de Sistemas Hidráulicos",
        "cred": 3,
        "req": [
          [
            "EMC5443"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5471",
        "nome": "Geração e Distribuição de Vapor",
        "cred": 3,
        "req": [
          [
            "EMC5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5472",
        "nome": "Princípios de Refrigeração e Condicionamento de Ar",
        "cred": 3,
        "req": [
          [
            "EMC5404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5473",
        "nome": "Motores a Combustão Interna",
        "cred": 2,
        "req": [
          [
            "EMC5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5482",
        "nome": "Tópicos Especiais Ciências Térmicas II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5483",
        "nome": "Tópicos Especiais Ciências Térmicas III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5489",
        "nome": "Energias Renováveis",
        "cred": 3,
        "req": [
          [
            "EMC5407"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5602",
        "nome": "Projeto de Componentes de Mecânica de Precisão I",
        "cred": 3,
        "req": [
          [
            "EMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5603",
        "nome": "Projeto de Componente Mecânica Precisão II",
        "cred": 3,
        "req": [
          [
            "EMC5602"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5605",
        "nome": "Fabricação Experimental",
        "cred": 4,
        "req": [
          [
            "EMC5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5606",
        "nome": "Metrologia Experimental",
        "cred": 4,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5609",
        "nome": "Componentes e Projeto de Controles",
        "cred": 3,
        "req": [
          [
            "EMC5244"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5614",
        "nome": "Automação e Controle Experimental",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS2383",
        "nome": "Manutenção e Confiabilidade",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5351"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS5115",
        "nome": "Pesquisa Operacional III",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS5141",
        "nome": "Tópicos Especiais em Pesquisa Operacional",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7011",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7012",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "EPS7011"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7013",
        "nome": "Empreendedorismo",
        "cred": 3,
        "req": [
          [
            "EPS7018"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7014",
        "nome": "Redes de Empresa",
        "cred": 3,
        "req": [
          [
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7015",
        "nome": "Engenharia de Serviços",
        "cred": 3,
        "req": [
          [
            "EPS7021",
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7030",
        "nome": "Finanças",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7010"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7033",
        "nome": "Gestão da Inovação",
        "cred": 3,
        "req": [
          [
            "EPS7008"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGC5018"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7035",
        "nome": "Avaliação de Desempenho",
        "cred": 4,
        "req": [
          [
            "EPS7002",
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7036",
        "nome": "Atividades Complementares A",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7037",
        "nome": "Atividades Complementares B",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7038",
        "nome": "Sistemas de Produção Enxutos",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7039",
        "nome": "Projeto para Manufatura Enxuta",
        "cred": 3,
        "req": [
          [
            "EPS7021"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7043",
        "nome": "Usabilidade e Projeto de Produtos",
        "cred": 3,
        "req": [
          [
            "EPS7000"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7044",
        "nome": "Sistemas de Gestão e Garantia da Qualidade e Meio Ambiente",
        "cred": 3,
        "req": [
          [
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7045",
        "nome": "Princípios do Programa Seis Sigma",
        "cred": 2,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7050",
        "nome": "Tópicos Especiais em Gestão da Produção",
        "cred": 3,
        "req": [
          [
            "EPS5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7051",
        "nome": "Tópicos Especiais em Engenharia Econômica",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7052",
        "nome": "Tópicos Especiais em Engenharia Organizacional",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7053",
        "nome": "Tópicos Especiais em Engenharia da Qualidade",
        "cred": 3,
        "req": [
          [
            "EPS7023"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7054",
        "nome": "Tópicos Especiais em Transporte e Logística",
        "cred": 3,
        "req": [
          [
            "EPS7005"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7055",
        "nome": "Tópicos Especiais em Engenharia do Produto",
        "cred": 3,
        "req": [
          [
            "EPS7021"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7056",
        "nome": "Jogos de Empresas",
        "cred": 3,
        "req": [
          [
            "EPS5234"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS7046"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7062",
        "nome": "Desenvolvimento de Ideias e Modelagem Prática do Negócio",
        "cred": 2,
        "req": [],
        "reqHoras": 2500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7065",
        "nome": "Análise de Dados e Introdução ao Aprendizado - Máquina",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7066",
        "nome": "Introduction to Data Science and Machine Learning",
        "cred": 3,
        "req": [
          [
            "EPS7000",
            "EPS7001"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7067",
        "nome": "Principles of Six Sigma Program",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS0323"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7068",
        "nome": "Gerenciamento de Projetos II",
        "cred": 2,
        "req": [
          [
            "EPS5240"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7070",
        "nome": "Tópicos Especiais em Simulação",
        "cred": 3,
        "req": [
          [
            "EPS7002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7075",
        "nome": "Economia Circular",
        "cred": 2,
        "req": [
          [
            "EPS7060"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS0423"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "FIL5123",
        "nome": "Metodologia Científica e Filosofia da Ciência",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LLV5178",
        "nome": "Redação Técnica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LSB7904",
        "nome": "Língua Brasileira de Sinais I (PCC 18horas- aula)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LLE7881"
          ],
          [
            "LSB7244"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "PSI5112",
        "nome": "Relações Humanas",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "PSI5205",
        "nome": "Psicologia Organizacional",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "PSI7002"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      }
    ]
  },
  "alimentos": {
    "id": "alimentos",
    "nome": "Engenharia de Alimentos",
    "centro": "CTC",
    "codigoCurso": "215",
    "curriculo": "19911",
    "limites": {
      "cargaOptativas": 108,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 31,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 54
      }
    },
    "disciplinas": [
      {
        "id": "EGR5617",
        "nome": "Desenho Técnico para Engenharia Química e de Alimentos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5616"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EQA5105",
        "nome": "Introdução a Engenharia de Alimentos",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1105"
          ],
          [
            "ENQ5105"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC1101"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "GMT5617",
        "nome": "Desenho Técnico para Engenharia Química e de Alimentos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5616"
          ],
          [
            "EGR5617"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CEC1128"
          ],
          [
            "CEC5201"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5115"
          ],
          [
            "MTM5161"
          ],
          [
            "MTM5183"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5152",
        "nome": "Química Geral e Inorgânica I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5150"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5112"
          ],
          [
            "FSC5132"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC1122"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MIP5102",
        "nome": "Microbiologia Básica",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MIP1502"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3111",
            "MTM5162"
          ],
          [
            "MTM3102",
            "MTM5512"
          ],
          [
            "MTM5162",
            "MTM5512"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "QMC5222",
        "nome": "Química Orgânica Teórica A",
        "cred": 4,
        "req": [
          [
            "QMC5152"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC1222"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "QMC5350",
        "nome": "Fundamentos da Química Analítica",
        "cred": 2,
        "req": [
          [
            "QMC5152"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5312"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5131",
        "nome": "Estática e Introdução à Mecânica dos Sólidos",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3102"
          ],
          [
            "FSC5002",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5125",
            "FSC5050"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5112"
          ],
          [
            "FSC5132"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5133"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM1163"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5117"
          ],
          [
            "MTM5163"
          ],
          [
            "MTM5185"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "QMC5229",
        "nome": "Química Orgânica",
        "cred": 4,
        "req": [
          [
            "QMC5222"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC1229"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "QMC5411",
        "nome": "Físico-Química Experimental",
        "cred": 3,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "QMC5450",
        "nome": "Fundamentos da Cinética Química",
        "cred": 2,
        "req": [
          [
            "MTM3102",
            "QMC5152"
          ],
          [
            "MTM3120",
            "QMC5152"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "CAL5403",
        "nome": "Microbiologia de Alimentos",
        "cred": 5,
        "req": [
          [
            "MIP5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EQA5318",
        "nome": "Introdução aos Processos Químicos",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1318"
          ],
          [
            "ENQ5318"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5114",
        "nome": "Física IV",
        "cred": 4,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5120"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5123",
        "nome": "Física Experimental II",
        "cred": 3,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5125"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5108",
        "nome": "Estatística e Probabilidade para Ciências Exatas",
        "cred": 3,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3131"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5164"
          ],
          [
            "MTM5166"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "QMC5220",
        "nome": "Química Orgânica e Biológica A",
        "cred": 5,
        "req": [
          [
            "QMC5229"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC1219"
          ],
          [
            "QMC5219"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "CAL5401",
        "nome": "Bioquímica de Alimentos I",
        "cred": 4,
        "req": [
          [
            "QMC5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EQA5341",
        "nome": "Termodinâmica para Engenharia Química I",
        "cred": 4,
        "req": [
          [
            "EQA5318",
            "MTM3102"
          ],
          [
            "EQA5318",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1341"
          ],
          [
            "ENQ5341"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EQA5415",
        "nome": "Fenômenos de Transferência I",
        "cred": 4,
        "req": [
          [
            "EQA5318",
            "MTM3102"
          ],
          [
            "EQA5318",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1415"
          ],
          [
            "ENQ5415"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "FIT5301",
        "nome": "Matéria Primas Agropecuárias I",
        "cred": 3,
        "req": [
          [
            "QMC5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENR5301"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201",
            "MTM5163"
          ],
          [
            "INE5201",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CEC1103"
          ],
          [
            "CEC5202"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "NTR5106",
        "nome": "Nutrição Básica",
        "cred": 3,
        "req": [
          [
            "QMC5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "QMC5351",
        "nome": "Química Analítica Instrumental",
        "cred": 4,
        "req": [
          [
            "QMC5350"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "CAL5402",
        "nome": "Bioquímica de Alimentos II",
        "cred": 4,
        "req": [
          [
            "QMC5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CAL1402"
          ],
          [
            "CAL5122"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "CAL5404",
        "nome": "Análise de Alimentos",
        "cred": 4,
        "req": [
          [
            "QMC5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CAL1230"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5221",
        "nome": "Higiene e Legislação de Alimentos",
        "cred": 2,
        "req": [
          [
            "CAL5403"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1221"
          ],
          [
            "ENQ5221"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5313",
        "nome": "Operações Unitárias de Transferência de Quantidade de Movimento",
        "cred": 4,
        "req": [
          [
            "EQA5415"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ5313"
          ],
          [
            "ENQ1303",
            "ENQ1304"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5322",
        "nome": "Processos da Industria de Alimentos",
        "cred": 4,
        "req": [
          [
            "CAL5401"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1322"
          ],
          [
            "ENQ5322"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5342",
        "nome": "Termodinâmica para Engenharia Química II",
        "cred": 4,
        "req": [
          [
            "EQA5341"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ5342"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5416",
        "nome": "Fenômenos de Transferência II",
        "cred": 4,
        "req": [
          [
            "EQA5415"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1416"
          ],
          [
            "ENQ5416"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS5211",
        "nome": "Programação Econômica e Financeira",
        "cred": 3,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [
          [
            "EPS1211"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5218",
        "nome": "Industria de Produtos Vegetais",
        "cred": 3,
        "req": [
          [
            "EQA5322"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1218"
          ],
          [
            "ENQ5218"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5316",
        "nome": "Engenharia Bioquímica",
        "cred": 4,
        "req": [
          [
            "EQA5318"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1316"
          ],
          [
            "ENQ5316"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5332",
        "nome": "Operações Unitárias de Transferências de Calor II",
        "cred": 4,
        "req": [
          [
            "EQA5416"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1332"
          ],
          [
            "ENQ5332"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5417",
        "nome": "Fenômenos de Transferência III",
        "cred": 4,
        "req": [
          [
            "EQA5342",
            "EQA5416"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1417"
          ],
          [
            "ENQ5417"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5520",
        "nome": "Controle de Qualidade na Industria de Alimentos",
        "cred": 4,
        "req": [
          [
            "EQA5322",
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1520"
          ],
          [
            "ENQ5520"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "PSI5112",
        "nome": "Relações Humanas",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5216",
        "nome": "Industria de Laticínios",
        "cred": 3,
        "req": [
          [
            "EQA5322"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1216"
          ],
          [
            "ENQ5216"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5217",
        "nome": "Industria de Carnes, Pescados e Derivados",
        "cred": 3,
        "req": [
          [
            "EQA5322"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1217"
          ],
          [
            "ENQ5217"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5225",
        "nome": "Acondicionamento e Embalagem para Alimentos",
        "cred": 4,
        "req": [
          [
            "CAL5402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1225"
          ],
          [
            "ENQ5225"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5312",
        "nome": "Análise e Simulação de Processos",
        "cred": 4,
        "req": [
          [
            "EQA5416",
            "INE5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1312"
          ],
          [
            "ENQ5312"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5333",
        "nome": "Operações Unitárias de Transferência de Calor e Massa",
        "cred": 4,
        "req": [
          [
            "EQA5416"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1333"
          ],
          [
            "ENQ5333"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5613",
        "nome": "Proposta de Trabalho de Conclusão de Curso",
        "cred": 2,
        "req": [],
        "reqHoras": 2800,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "CAL5405",
        "nome": "Análise Sensorial",
        "cred": 3,
        "req": [
          [
            "CAL5401"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CAL1231"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5309",
        "nome": "Engenharia Ambiental",
        "cred": 4,
        "req": [
          [
            "EQA5313"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5509",
        "nome": "Projetos da Indústria de Alimentos",
        "cred": 4,
        "req": [
          [
            "EQA5333"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1509"
          ],
          [
            "ENQ5509"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5521",
        "nome": "Controle de Processos I",
        "cred": 4,
        "req": [
          [
            "EQA5417",
            "MTM3104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5533",
        "nome": "Laboratório de Fenômenos de Transporte e Operações Unitárias para Engenharia de Alimentos",
        "cred": 4,
        "req": [
          [
            "EQA5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5616",
        "nome": "Trabalho de Conclusão de Curso para Engenharia de Alimentos (TCC)",
        "cred": 2,
        "req": [
          [
            "EQA5333",
            "EQA5613"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5611",
        "nome": "Estágio Supervisionado em Indústria de Alimentos I",
        "cred": 16,
        "req": [],
        "reqHoras": 2800,
        "equivalentes": [
          [
            "ENQ1611"
          ],
          [
            "ENQ5611"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EQA5621",
        "nome": "Atividades Complementares",
        "cred": 5,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "EGC5013",
        "nome": "Gestão do Conhecimento nas Organizações",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5219",
        "nome": "Indústrias de Óleos, Gorduras e Bebidas",
        "cred": 3,
        "req": [
          [
            "EQA5322"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1219"
          ],
          [
            "ENQ5219"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5220",
        "nome": "Alimentos, Tecnologia e Sociedade",
        "cred": 3,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5226",
        "nome": "Fermentações Industriais",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5230",
        "nome": "Segurança em Indústria",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5323",
        "nome": "Desenvolvimento de Produtos Alimentícios",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5408",
        "nome": "Cálculo de Reatores I",
        "cred": 4,
        "req": [
          [
            "EQA5318"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5425",
        "nome": "Tópicos Especiais em Fenômenos de Transferência e Operações Unitárias",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5426",
        "nome": "Tópicos Especiais em Engenharia Química I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5427",
        "nome": "Tópicos Especiais em Engenharia de Alimentos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5428",
        "nome": "Tópicos Especiais em Química e Engenharia de Alimentos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5510",
        "nome": "Estágio Curricular (não obrigatório)",
        "cred": 3,
        "req": [],
        "reqHoras": 2400,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5511",
        "nome": "Iniciação Científica em Engenharia de Alimentos",
        "cred": 3,
        "req": [],
        "reqHoras": 2400,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5561",
        "nome": "Introdução à Engenharia Genômica",
        "cred": 3,
        "req": [
          [
            "QMC5220"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5562",
        "nome": "Aplicação de Ferramentas Computacionais na Solução de Problemas de Eng. Química",
        "cred": 3,
        "req": [
          [
            "EQA5415",
            "INE5202",
            "MTM3104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5612",
        "nome": "Estágio Supervisionado em Industria de Alimentos II",
        "cred": 10,
        "req": [],
        "reqHoras": 2800,
        "equivalentes": [
          [
            "ENQ1612"
          ],
          [
            "ENQ5612"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5801",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5802",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "EQA5801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5803",
        "nome": "Programa de Intercâmbio III",
        "cred": 0,
        "req": [
          [
            "EQA5802"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LLE7881"
          ],
          [
            "LSB7904"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5325",
        "nome": "Físico-Química da Água nos Alimentos",
        "cred": 3,
        "req": [
          [
            "EQA5318"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas - Grupo II"
      },
      {
        "id": "MTM5801",
        "nome": "H Cálculo I",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5161"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de  Matemática"
      },
      {
        "id": "MTM5802",
        "nome": "H Cálculo II",
        "cred": 6,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ],
          [
            "MTM5801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5162"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de  Matemática"
      },
      {
        "id": "MTM5803",
        "nome": "H Cálculo III",
        "cred": 6,
        "req": [
          [
            "MTM5802"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3103"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de  Matemática"
      },
      {
        "id": "MTM5804",
        "nome": "H-Cálculo IV",
        "cred": 6,
        "req": [
          [
            "MTM5803"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5166"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de  Matemática"
      },
      {
        "id": "MTM5811",
        "nome": "H-Álgebra I",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5512"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de  Matemática"
      },
      {
        "id": "MTM5812",
        "nome": "H-Álgebra II",
        "cred": 6,
        "req": [
          [
            "MTM5811"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5245"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de  Matemática"
      },
      {
        "id": "MTM5813",
        "nome": "H-Álgebra III",
        "cred": 6,
        "req": [
          [
            "MTM5812"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de  Matemática"
      },
      {
        "id": "MTM5814",
        "nome": "H-Análise Linear",
        "cred": 6,
        "req": [
          [
            "MTM5813"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de  Matemática"
      },
      {
        "id": "QMC5406",
        "nome": "Físico-Química Teórica B",
        "cred": 5,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas em Extinção"
      }
    ]
  },
  "quimica": {
    "id": "quimica",
    "nome": "Engenharia Química",
    "centro": "CTC",
    "codigoCurso": "216",
    "curriculo": "19911",
    "limites": {
      "cargaOptativas": 216,
      "horasEstagio": 720,
      "horasTCC": 126,
      "aulasMin": 13,
      "aulasMax": 30,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 54,
        "rolMin": 162
      }
    },
    "disciplinas": [
      {
        "id": "EQA5103",
        "nome": "Introdução à Engenharia Química",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1103"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC1101"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "GMT5617",
        "nome": "Desenho Técnico para Engenharia Química e de Alimentos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5617"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CEC1128"
          ],
          [
            "CEC5201"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5115"
          ],
          [
            "MTM5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5152",
        "nome": "Química Geral e Inorgânica I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5150"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 90,
        "equivalentes": [
          [
            "FSC5112"
          ],
          [
            "FSC5132"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC1122"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3102",
            "MTM5512"
          ],
          [
            "MTM3111",
            "MTM5162"
          ],
          [
            "MTM5162",
            "MTM5512"
          ],
          [
            "MTM5116",
            "MTM5512"
          ],
          [
            "MTM5184",
            "MTM5512"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ],
          [
            "MTM5247"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "QMC5125",
        "nome": "Química Geral Experimental A",
        "cred": 2,
        "req": [
          [
            "QMC5152"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC1125"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "QMC5222",
        "nome": "Química Orgânica Teórica A",
        "cred": 4,
        "req": [
          [
            "QMC5152"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC1222"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5131",
        "nome": "Estática e Introdução à Mecânica dos Sólidos",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5112"
          ],
          [
            "FSC5132",
            "MTM5162"
          ],
          [
            "FSC5132",
            "MTM3102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5125",
            "FSC5050"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5112"
          ],
          [
            "FSC5132"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5133"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM1163"
          ],
          [
            "MTM5163"
          ],
          [
            "MTM5803"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3101",
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5117"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "QMC5229",
        "nome": "Química Orgânica",
        "cred": 4,
        "req": [
          [
            "QMC5222"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC1229"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "QMC5450",
        "nome": "Fundamentos da Cinética Química",
        "cred": 2,
        "req": [
          [
            "MTM5162",
            "QMC5152"
          ],
          [
            "MTM3102",
            "QMC5152"
          ],
          [
            "MTM3120",
            "QMC5152"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5412"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EQA5318",
        "nome": "Introdução aos Processos Químicos",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "QMC5152"
          ],
          [
            "FSC5112",
            "QMC5152"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1321"
          ],
          [
            "ENQ5318"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5114",
        "nome": "Física IV",
        "cred": 4,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5120"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5123",
        "nome": "Física Experimental II",
        "cred": 3,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5125"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5164"
          ],
          [
            "MTM5166"
          ],
          [
            "MTM5804"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "QMC5230",
        "nome": "Química Orgânica Experimental I",
        "cred": 4,
        "req": [
          [
            "QMC5222"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC1230"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "QMC5350",
        "nome": "Fundamentos da Química Analítica",
        "cred": 2,
        "req": [
          [
            "QMC5152"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5312"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "DIR5996",
        "nome": "Noções Gerais de Direito",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DPS1140"
          ],
          [
            "DPS5140"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EQA5201",
        "nome": "Materiais e Corrosão",
        "cred": 3,
        "req": [
          [
            "QMC5412"
          ],
          [
            "QMC5450"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1201"
          ],
          [
            "ENQ5201"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EQA5341",
        "nome": "Termodinâmica para Engenharia Química I",
        "cred": 4,
        "req": [
          [
            "EQA5318",
            "MTM5162"
          ],
          [
            "EQA5318",
            "MTM3102"
          ],
          [
            "EQA5318",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1341"
          ],
          [
            "ENQ5341"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EQA5415",
        "nome": "Fenômenos de Transferência I",
        "cred": 4,
        "req": [
          [
            "EQA5318",
            "MTM5162"
          ],
          [
            "EQA5318",
            "MTM3102"
          ],
          [
            "EQA5318",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1415"
          ],
          [
            "ENQ5415"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5108",
        "nome": "Estatística e Probabilidade para Ciências Exatas",
        "cred": 3,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CEC1221"
          ],
          [
            "CEC5108"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201",
            "MTM5163"
          ],
          [
            "INE5201",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CEC1103"
          ],
          [
            "CEC5202"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "QMC5351",
        "nome": "Química Analítica Instrumental",
        "cred": 4,
        "req": [
          [
            "QMC5312"
          ],
          [
            "QMC5350"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5314"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "BQA5126",
        "nome": "Introdução à Engenharia Bioquímica",
        "cred": 4,
        "req": [
          [
            "QMC5230"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5313",
        "nome": "Operações Unitárias de Transferência de Quantidade de Movimento",
        "cred": 4,
        "req": [
          [
            "EQA5415"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ5313"
          ],
          [
            "ENQ1303",
            "ENQ1304"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5342",
        "nome": "Termodinâmica para Engenharia Química II",
        "cred": 4,
        "req": [
          [
            "EQA5341"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1342"
          ],
          [
            "ENQ5342"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5408",
        "nome": "Cálculo de Reatores I",
        "cred": 4,
        "req": [
          [
            "EQA5318"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1408"
          ],
          [
            "ENQ5408"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EQA5416",
        "nome": "Fenômenos de Transferência II",
        "cred": 4,
        "req": [
          [
            "EQA5415"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1416"
          ],
          [
            "ENQ5416"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS5211",
        "nome": "Programação Econômica e Financeira",
        "cred": 3,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [
          [
            "EPS1211"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5316",
        "nome": "Engenharia Bioquímica",
        "cred": 4,
        "req": [
          [
            "BQA5126",
            "EQA5318"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1316"
          ],
          [
            "ENQ5316"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5331",
        "nome": "Operações Unitárias de Transferência de Calor I",
        "cred": 4,
        "req": [
          [
            "EQA5416"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1331"
          ],
          [
            "ENQ5331"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5345",
        "nome": "Fenômenos de Superfície",
        "cred": 4,
        "req": [
          [
            "EQA5342"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5409",
        "nome": "Cálculo de Reatores II",
        "cred": 4,
        "req": [
          [
            "EQA5408"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1409"
          ],
          [
            "ENQ5409"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5417",
        "nome": "Fenômenos de Transferência III",
        "cred": 4,
        "req": [
          [
            "EQA5415"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1417"
          ],
          [
            "ENQ5417"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA5214",
        "nome": "Indústrias Químicas",
        "cred": 4,
        "req": [
          [
            "EQA5318"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ5214"
          ],
          [
            "ENQ1101",
            "ENQ1102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5312",
        "nome": "Análise e Simulação de Processos",
        "cred": 4,
        "req": [
          [
            "EQA5416",
            "INE5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1312"
          ],
          [
            "ENQ5312"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5333",
        "nome": "Operações Unitárias de Transferência de Calor e Massa",
        "cred": 4,
        "req": [
          [
            "EQA5416"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1333"
          ],
          [
            "ENQ5333"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5506",
        "nome": "Projetos I",
        "cred": 4,
        "req": [],
        "reqHoras": 2520,
        "equivalentes": [
          [
            "ENQ1505"
          ],
          [
            "ENQ5506"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5531",
        "nome": "Laboratório de Fenômenos de Transferência e Operações Unitárias I",
        "cred": 4,
        "req": [
          [
            "EQA5313",
            "EQA5416"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1531"
          ],
          [
            "ENQ5531"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EQA5309",
        "nome": "Engenharia Ambiental",
        "cred": 4,
        "req": [
          [
            "EQA5313"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1309"
          ],
          [
            "ENQ5309"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5508",
        "nome": "Projeto de Conclusão de Curso",
        "cred": 3,
        "req": [
          [
            "EQA5506"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EQA5507"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5517",
        "nome": "Laboratório para Engenharia Química",
        "cred": 3,
        "req": [
          [
            "EQA5342",
            "EQA5409"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ5517"
          ],
          [
            "ENQ1515",
            "ENQ1516"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5521",
        "nome": "Controle de Processos I",
        "cred": 4,
        "req": [
          [
            "EQA5417",
            "MTM3104"
          ],
          [
            "EQA5417",
            "MTM5164"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1521"
          ],
          [
            "ENQ5521"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5532",
        "nome": "Laboratório de Fenômenos de Transferência e Operações Unitárias II",
        "cred": 4,
        "req": [
          [
            "EQA5331",
            "EQA5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1532"
          ],
          [
            "ENQ5532"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA5615",
        "nome": "Estágio Supervisionado",
        "cred": 40,
        "req": [
          [
            "EQA5333",
            "QMC5412"
          ],
          [
            "EQA5333",
            "QMC5450"
          ]
        ],
        "reqHoras": 3474,
        "equivalentes": [
          [
            "ENQ1615"
          ],
          [
            "ENQ5615"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EGC5013",
        "nome": "Gestão do Conhecimento nas Organizações",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5219",
        "nome": "Indústrias de Óleos, Gorduras e Bebidas",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5226",
        "nome": "Fermentações Industriais",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5230",
        "nome": "Segurança em Indústria",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ5230"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5235",
        "nome": "Tecnologia Têxtil",
        "cred": 3,
        "req": [
          [
            "EQA5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1235"
          ],
          [
            "ENQ5235"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5236",
        "nome": "Tecnologia Cerâmica",
        "cred": 3,
        "req": [
          [
            "EQA5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1236"
          ],
          [
            "ENQ5236"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5237",
        "nome": "Petroquímica",
        "cred": 3,
        "req": [
          [
            "EQA5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1237"
          ],
          [
            "ENQ5237"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5238",
        "nome": "Análise e Controle de Processos da Indústria de Petróleo e Gás",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5239",
        "nome": "Fundamentos da Engenharia de Petróleo",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5413",
        "nome": "Catálise Heterogênea",
        "cred": 3,
        "req": [
          [
            "EQA5409"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1413"
          ],
          [
            "ENQ5413"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5425",
        "nome": "Tópicos Especiais em Fenômenos de Transferência e Operações Unitárias",
        "cred": 3,
        "req": [
          [
            "EQA5313",
            "EQA5417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ1425"
          ],
          [
            "ENQ5425"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5426",
        "nome": "Tópicos Especiais em Engenharia Química I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5427",
        "nome": "Tópicos Especiais em Engenharia de Alimentos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5429",
        "nome": "Tópicos Especiais em Engenharia Química II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5430",
        "nome": "Tópicos Especiais em Engenaria Química III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5501",
        "nome": "Estágio Curricular Optativo I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ5501"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5502",
        "nome": "Iniciação Científica",
        "cred": 3,
        "req": [],
        "reqHoras": 1400,
        "equivalentes": [
          [
            "ENQ5502"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5512",
        "nome": "Estágio Curricular Optativo II",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5550",
        "nome": "Tecnologia de Celulose e Papel",
        "cred": 3,
        "req": [
          [
            "EQA5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "ENQ5550"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5560",
        "nome": "Introdução à Engenharia de Sistemas Poliméricos",
        "cred": 3,
        "req": [
          [
            "QMC5229"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5561",
        "nome": "Introdução à Engenharia Genômica",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5562",
        "nome": "Aplicação de Ferramentas Computacionais na Solução de Problemas de Eng. Química",
        "cred": 3,
        "req": [
          [
            "EQA5415",
            "INE5202",
            "MTM3104"
          ],
          [
            "EQA5415",
            "INE5202",
            "MTM5164"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5563",
        "nome": "Atividades de Gestão e Empreendedorismo",
        "cred": 3,
        "req": [],
        "reqHoras": 1400,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5622",
        "nome": "Pós-Graduação - Controle de Processos da Indústria de Petróleo e Gás",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5623",
        "nome": "Pós- Graduação - Simulação Numérica de Fenômenos de Transporte",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5624",
        "nome": "Pós-Graduação Conversão Térmica de Biomassa",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5625",
        "nome": "Pós-Graduação - Tecnologia de Biorreatores",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5626",
        "nome": "Pós-Graduação - Fundamentos em Processos de Separação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5627",
        "nome": "Pós-Graduação - Tecnologias de Produção de Biocombustíveis",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5801",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5802",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "EQA5801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EQA5803",
        "nome": "Programa de Intercâmbio III",
        "cred": 0,
        "req": [
          [
            "EQA5802"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LSB7904"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "MTM5801",
        "nome": "H Cálculo I",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5161"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de Matemática"
      },
      {
        "id": "MTM5802",
        "nome": "H Cálculo II",
        "cred": 6,
        "req": [
          [
            "MTM5801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5162"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de Matemática"
      },
      {
        "id": "MTM5803",
        "nome": "H Cálculo III",
        "cred": 6,
        "req": [
          [
            "MTM5802"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3103"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de Matemática"
      },
      {
        "id": "MTM5804",
        "nome": "H-Cálculo IV",
        "cred": 6,
        "req": [
          [
            "MTM5803"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5166"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de Matemática"
      },
      {
        "id": "MTM5812",
        "nome": "H-Álgebra II",
        "cred": 6,
        "req": [
          [
            "MTM5512"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5245"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de Matemática"
      },
      {
        "id": "MTM5813",
        "nome": "H-Álgebra III",
        "cred": 6,
        "req": [
          [
            "MTM5812"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de Matemática"
      },
      {
        "id": "MTM5814",
        "nome": "H-Análise Linear",
        "cred": 6,
        "req": [
          [
            "MTM5813"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "PAM - Programa Avançado de Matemática"
      }
    ]
  },
  "automacao": {
    "id": "automacao",
    "nome": "Engenharia de Controle e Automação",
    "centro": "CTC",
    "codigoCurso": "220",
    "curriculo": "20241",
    "limites": {
      "cargaOptativas": 468,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 31,
      "fonteCargaOptativas": "texto"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 36,
        "rolMin": 432,
        "atividades": {
          "ids": [
            "DAS5200"
          ],
          "max": 36,
          "comoLivre": true
        }
      }
    },
    "disciplinas": [
      {
        "id": "DAS5334",
        "nome": "Introdução à Informática para Automação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "DAS5412",
        "nome": "Introdução à Engenharia de Controle e Automação (EXT 36h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ECZ5102",
        "nome": "Conservação de Recursos Naturais",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5606",
        "nome": "Desenho Técnico para Automação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5801"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "DAS5102",
        "nome": "Fundamentos da Estrutura da Informação",
        "cred": 4,
        "req": [
          [
            "DAS5334"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EEL5105",
        "nome": "Circuitos e Técnicas Digitais",
        "cred": 5,
        "req": [
          [
            "DAS5334"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM5803"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5812"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "DAS5210",
        "nome": "Introdução ao Controle de Processos",
        "cred": 3,
        "req": [
          [
            "DAS5412",
            "FSC5101",
            "MTM3110"
          ],
          [
            "DAS5412",
            "FSC5101",
            "MTM3101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "DAS5332",
        "nome": "Arquitetura e Programação de Sistemas Microcontrolados",
        "cred": 4,
        "req": [
          [
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EAS5332",
        "nome": "Introdução aos Sistemas Microcontrolados, Embarcados e Ciberfísicos",
        "cred": 4,
        "req": [
          [
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5332"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV5215",
        "nome": "Mecânica dos Sólidos I",
        "cred": 5,
        "req": [
          [
            "FSC5002",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5804"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5814"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "DAS5103",
        "nome": "Cálculo Numérico para Controle e Automação",
        "cred": 4,
        "req": [
          [
            "DAS5102",
            "MTM3110",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "DAS5214",
        "nome": "Sinais e Sistemas Lineares",
        "cred": 6,
        "req": [
          [
            "DAS5210",
            "MTM3131"
          ],
          [
            "DAS5210",
            "MTM3102",
            "MTM3121"
          ],
          [
            "DAS5210",
            "MTM3102",
            "MTM3112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "DAS5307",
        "nome": "Sistemas de Automação Discreta",
        "cred": 4,
        "req": [
          [
            "DAS5412",
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "DAS5308",
        "nome": "Programação de Sistemas Automatizados",
        "cred": 4,
        "req": [
          [
            "DAS5102",
            "DAS5332"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7540",
        "nome": "Circuitos Elétricos para Automação",
        "cred": 4,
        "req": [
          [
            "FSC5113",
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5108",
        "nome": "Estatística e Probabilidade para Ciências Exatas",
        "cred": 3,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "DAS5109",
        "nome": "Modelagem e Simulação de Processos",
        "cred": 4,
        "req": [
          [
            "DAS5214",
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "DAS5203",
        "nome": "Modelagem e Controle de Sistemas a Eventos Discretos",
        "cred": 5,
        "req": [
          [
            "DAS5307"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "DAS5320",
        "nome": "Metodologia para Desenvolvimento de Sistemas (EXT 18h-a)",
        "cred": 3,
        "req": [
          [
            "DAS5308"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7550",
        "nome": "Eletrônica Aplicada",
        "cred": 4,
        "req": [
          [
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5235",
        "nome": "Metrologia Industrial",
        "cred": 4,
        "req": [
          [
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5236"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "CNM7820",
        "nome": "Aspectos Econômicos e Sociais da Automação",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CNM5111"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "DAS5120",
        "nome": "Sistemas de Controle",
        "cred": 6,
        "req": [
          [
            "DAS5109"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "DAS5151",
        "nome": "Instrumentação em Controle",
        "cred": 4,
        "req": [
          [
            "DAS5109",
            "EEL7550",
            "EMC5235"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "DAS5314",
        "nome": "Redes de Computadores para Automação",
        "cred": 4,
        "req": [
          [
            "DAS5307",
            "DAS5308"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL5193",
        "nome": "Máquinas e Acionamentos Elétricos para Automação",
        "cred": 3,
        "req": [
          [
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5467",
        "nome": "Acionamentos Hidráulicos e Pneumáticos para Automação",
        "cred": 3,
        "req": [
          [
            "DAS5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EPS2351",
        "nome": "Gerenciamento de Projetos (EXT 18h-a)",
        "cred": 4,
        "req": [
          [
            "ECZ5102",
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "DAS5105",
        "nome": "Projeto Integrador (EXT 108h-a)",
        "cred": 6,
        "req": [
          [
            "DAS5109",
            "DAS5203",
            "DAS5320",
            "EEL7550",
            "EPS2351"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "DAS5142",
        "nome": "Sistemas Dinâmicos",
        "cred": 4,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "DAS5318",
        "nome": "Avaliação de Desempenho de Processos de Sistemas Organizacionais (EXT 36h-a)",
        "cred": 4,
        "req": [
          [
            "DAS5203",
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EAS5142",
        "nome": "Sistemas Dinâmicos Não Lineares",
        "cred": 4,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5142"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL5354",
        "nome": "Eletrotécnica para Automação",
        "cred": 4,
        "req": [
          [
            "EEL5193",
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5251",
        "nome": "Introdução à Robótica Industrial",
        "cred": 4,
        "req": [
          [
            "DAS5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5258",
        "nome": "Introdução à Automação da Manufatura",
        "cred": 6,
        "req": [
          [
            "EGR5606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "DAS5402",
        "nome": "Ética e Aspectos de Segurança em Sistemas de Controle e Automação",
        "cred": 2,
        "req": [],
        "reqHoras": 2300,
        "equivalentes": [
          [
            "DAS5401"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "DAS5502",
        "nome": "Estágio em Controle e Automação",
        "cred": 12,
        "req": [
          [
            "DAS5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5501"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS7076",
        "nome": "Gestão Econômica e de Investimentos",
        "cred": 3,
        "req": [],
        "reqHoras": 900,
        "equivalentes": [
          [
            "EPS5211"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "DAS5512",
        "nome": "Projeto de Fim de Curso (EXT 18h-a)",
        "cred": 20,
        "req": [
          [
            "DAS5502"
          ],
          [
            "DAS5501"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "DAS5131",
        "nome": "Controle Multivariável",
        "cred": 4,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5319",
        "nome": "Integração de Sistemas Industriais e Empresariais",
        "cred": 4,
        "req": [
          [
            "DAS5314"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5316"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5341",
        "nome": "Inteligência Artificial Aplicada a Controle e Automação",
        "cred": 4,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [
          [
            "INE5430"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5520",
        "nome": "Processamento de Sinais",
        "cred": 4,
        "req": [
          [
            "DAS5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5931",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5932",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "DAS5931"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5959",
        "nome": "Tópicos Avançados em Controle e Automação IX",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5960",
        "nome": "Tópicos Avançados em Controle e Automação X",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5961",
        "nome": "Tópicos Avançados em Controle e Automação XI",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "DAS5962",
        "nome": "Tópicos Avançados em Controle e Automação XII",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5306",
        "nome": "Concorrência e Tempo Real",
        "cred": 2,
        "req": [
          [
            "DAS5308"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5306"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5341",
        "nome": "Inteligência Artificial",
        "cred": 2,
        "req": [
          [
            "DAS5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5341"
          ],
          [
            "INE5430"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5901",
        "nome": "Tópicos Especiais em Controle: Introdução à Identificação e ao Controle Adaptativo",
        "cred": 2,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5901"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5921",
        "nome": "Automação Aplicada a Petróleo, Gás e Energias Renováveis",
        "cred": 2,
        "req": [
          [
            "DAS5214",
            "DAS5314"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5921"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5944",
        "nome": "Instrumentação Aplicada a Petróleo, Gás e Energias Renováveis",
        "cred": 2,
        "req": [
          [
            "DAS5214",
            "EEL7550"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5944"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5945",
        "nome": "Controle Avançado de Sistemas de Petróleo, Gás e Energias Renováveis",
        "cred": 2,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5945"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5946",
        "nome": "Introdução à Engenharia de Petróleo e Gás",
        "cred": 2,
        "req": [
          [
            "DAS5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5946"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5947",
        "nome": "Introdução ao Controle de Sistemas de Petróleo, Gás e Energias Renováveis",
        "cred": 2,
        "req": [
          [
            "DAS5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5947"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5948",
        "nome": "Seminários em Petróleo, Gás e Energias Renováveis",
        "cred": 2,
        "req": [
          [
            "DAS5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5948"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5951",
        "nome": "Tópicos Avançados em Controle e Automação I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5952",
        "nome": "Tópicos Avançados em Controle e Automação II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5953",
        "nome": "Tópicos Avançados em Controle e Automação III",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5954",
        "nome": "Tópicos Avançados em Controle e Automação IV",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5955",
        "nome": "Tópicos Avançados em Controle e Automação V",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5956",
        "nome": "Tópicos Avançados em Controle e Automação VI",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5957",
        "nome": "Tópicos Avançados em Controle e Automação VII",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5958",
        "nome": "Tópicos Avançados em Controle e Automação VIII",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5970",
        "nome": "Modelagem, Otimização e Controle de Sistemas de Energias Renováveis",
        "cred": 2,
        "req": [
          [
            "DAS5109"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5971",
        "nome": "Identificação de Sistemas",
        "cred": 2,
        "req": [
          [
            "DAS5109"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5972",
        "nome": "Controle de Processos Industriais",
        "cred": 2,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5973",
        "nome": "Controle Preditivo",
        "cred": 2,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5974",
        "nome": "Controle Robusto",
        "cred": 2,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5975",
        "nome": "Controle Não-Linear",
        "cred": 2,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5976",
        "nome": "Otimização Convexa",
        "cred": 2,
        "req": [
          [
            "DAS5103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5977",
        "nome": "Modelagem para Otimização",
        "cred": 2,
        "req": [
          [
            "DAS5103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5978",
        "nome": "Programação Inteira",
        "cred": 2,
        "req": [
          [
            "DAS5103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5979",
        "nome": "Introdução a Algoritmos",
        "cred": 2,
        "req": [
          [
            "DAS5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5980",
        "nome": "Sistemas a Eventos Discretos II",
        "cred": 2,
        "req": [
          [
            "DAS5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5981",
        "nome": "Verificação Formal",
        "cred": 2,
        "req": [
          [
            "DAS5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5982",
        "nome": "Fundamentos de Matemática Discreta para Controle e Automação",
        "cred": 2,
        "req": [
          [
            "DAS5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5983",
        "nome": "Relação Humano-Máquina em Sistemas Inteligentes",
        "cred": 2,
        "req": [
          [
            "DAS5307"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5984",
        "nome": "Projeto e Desenvolvimento de Sistemas Embarcados",
        "cred": 2,
        "req": [
          [
            "DAS5320"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5985",
        "nome": "Robótica Móvel",
        "cred": 2,
        "req": [
          [
            "EMC5251"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5986",
        "nome": "Conceitos Básicos de IoT e de Sistemas Distribuídos",
        "cred": 2,
        "req": [
          [
            "DAS5314"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5987",
        "nome": "Sistemas Multiagentes",
        "cred": 2,
        "req": [
          [
            "DAS5314"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5988",
        "nome": "Aprendizado de Máquina",
        "cred": 2,
        "req": [
          [
            "DAS5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5989",
        "nome": "Inteligência Artificial Generativa",
        "cred": 2,
        "req": [
          [
            "EAS5341"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EAS5990",
        "nome": "Algoritmos Baseados em Dados para Problemas de Ciência e Engenharia",
        "cred": 2,
        "req": [
          [
            "DAS5214"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EEL7125",
        "nome": "Instrumentação Biomédica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EEL7307",
        "nome": "Introdução a Informática Médica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EEL7324",
        "nome": "Engenharia Clínica para Uso Médico",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EEL7885",
        "nome": "Fundamentos de Engenharia Biomédica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EGC5037",
        "nome": "Felicidade e Bem-Estar no Ambiente Acadêmico",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EMC5123",
        "nome": "Mecanismos",
        "cred": 3,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3112",
            "MTM3120"
          ],
          [
            "MTM3102",
            "MTM3111",
            "MTM3121"
          ],
          [
            "MTM3102",
            "MTM3112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EMC5219",
        "nome": "Tecnologia de Comando Numérico",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "EMC5227",
        "nome": "Automação de Processos de Soldagem",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "FSC7152",
        "nome": "Computação Quântica I",
        "cred": 4,
        "req": [
          [
            "MTM3121"
          ],
          [
            "MTM3112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5413",
        "nome": "Grafos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5423",
        "nome": "Banco de Dados I",
        "cred": 4,
        "req": [
          [
            "DAS5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5613"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5443",
        "nome": "Reconhecimento de Padrões",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5455",
        "nome": "Testes de Software",
        "cred": 4,
        "req": [
          [
            "DAS5320"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5600",
        "nome": "Bancos de Dados III",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5616",
        "nome": "Bancos de Dados II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5432"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5633",
        "nome": "Sistemas Inteligentes",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5643",
        "nome": "Data Warehouse",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5644",
        "nome": "Data Mining",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5649",
        "nome": "Técnicas Estatísticas de Predição",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "INE5681",
        "nome": "Modelagem e Automação de Processos de Negócios",
        "cred": 4,
        "req": [
          [
            "DAS5320"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Profissionalizantes"
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Livres"
      },
      {
        "id": "EGR5037",
        "nome": "História e Evolução do Design",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Livres"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LSB7904"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas Livres"
      },
      {
        "id": "DAS5200",
        "nome": "Atividades Complementares",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      },
      {
        "id": "DAS5300",
        "nome": "Ações de Extensão (EXT 216h-a)",
        "cred": 12,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Ações de Extensão ("
      }
    ]
  },
  "automacao_antigo": {
    "id": "automacao_antigo",
    "nome": "Engenharia de Controle e Automação (currículo 1991.1)",
    "centro": "CTC",
    "codigoCurso": "220",
    "curriculo": "19911",
    "limites": {
      "cargaOptativas": 504,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 31,
      "fonteCargaOptativas": "texto"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 72,
        "rolMin": 432
      }
    },
    "disciplinas": [
      {
        "id": "DAS5334",
        "nome": "Introdução à Informática para Automação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5208"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "DAS5411",
        "nome": "Introdução à Engenharia de Controle e Automação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ECZ5102",
        "nome": "Conservação de Recursos Naturais",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5606",
        "nome": "Desenho Técnico para Automação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR5604"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC1101"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3100",
        "nome": "Pré-Cálculo",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3101",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [
          [
            "MTM3100"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5161"
          ],
          [
            "MTM5801"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3111",
        "nome": "Geometria Analítica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5512"
          ],
          [
            "MTM5811"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "DAS5102",
        "nome": "Fundamentos da Estrutura da Informação",
        "cred": 4,
        "req": [
          [
            "DAS5334"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5212"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EEL5105",
        "nome": "Circuitos e Técnicas Digitais",
        "cred": 5,
        "req": [],
        "reqHoras": 300,
        "equivalentes": [
          [
            "EEL7020"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5101",
            "MTM3101"
          ],
          [
            "FSC5101",
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5132"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC1122"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3102",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5162"
          ],
          [
            "MTM5802"
          ],
          [
            "MTM7152"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3112",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [
          [
            "MTM3111"
          ],
          [
            "MTM5512"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5245"
          ],
          [
            "MTM5812"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3111",
            "MTM5162"
          ],
          [
            "MTM3102",
            "MTM5512"
          ],
          [
            "MTM5162",
            "MTM5512"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "DAS5103",
        "nome": "Cálculo Numérico para Controle e Automação",
        "cred": 4,
        "req": [
          [
            "DAS5102",
            "MTM3110",
            "MTM3121"
          ],
          [
            "DAS5102",
            "MTM3110",
            "MTM3112"
          ],
          [
            "DAS5102",
            "MTM3110",
            "MTM5245"
          ],
          [
            "DAS5102",
            "MTM3101",
            "MTM3121"
          ],
          [
            "DAS5102",
            "MTM3101",
            "MTM3112"
          ],
          [
            "DAS5102",
            "MTM3101",
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5207"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "DAS5210",
        "nome": "Introdução ao Controle de Processos",
        "cred": 3,
        "req": [
          [
            "DAS5411",
            "FSC5101",
            "MTM3110"
          ],
          [
            "DAS5411",
            "FSC5101",
            "MTM3101"
          ],
          [
            "DAS5411",
            "FSC5101",
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5110"
          ],
          [
            "DAS5112"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "DAS5307",
        "nome": "Sistemas de Automação Discreta",
        "cred": 4,
        "req": [
          [
            "DAS5411",
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5305"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "DAS5332",
        "nome": "Arquitetura e Programação de Sistemas Microcontrolados",
        "cred": 4,
        "req": [
          [
            "EEL5105"
          ],
          [
            "EEL7020"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7030"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV5215",
        "nome": "Mecânica dos Sólidos I",
        "cred": 5,
        "req": [
          [
            "FSC5002",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5132"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5133"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3112",
            "MTM3120"
          ],
          [
            "MTM3120",
            "MTM5245"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "DAS5114",
        "nome": "Sinais e Sistemas Lineares",
        "cred": 6,
        "req": [
          [
            "DAS5210",
            "MTM3121"
          ],
          [
            "MTM3131"
          ],
          [
            "DAS5210",
            "MTM3102",
            "MTM3121"
          ],
          [
            "DAS5210",
            "MTM3102",
            "MTM3112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5113"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "DAS5308",
        "nome": "Programação de Sistemas Automatizados",
        "cred": 4,
        "req": [
          [
            "DAS5102",
            "DAS5332"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5305"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7540",
        "nome": "Circuitos Elétricos para Automação",
        "cred": 4,
        "req": [
          [
            "FSC5113",
            "MTM3131"
          ],
          [
            "FSC5113",
            "MTM3102"
          ],
          [
            "FSC5113",
            "MTM5163"
          ],
          [
            "FSC5133",
            "MTM3131"
          ],
          [
            "FSC5133",
            "MTM3102"
          ],
          [
            "MTM5133",
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5104"
          ],
          [
            "EEL5106"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenomenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "MTM3103"
          ],
          [
            "FSC5002",
            "MTM5163"
          ],
          [
            "FSC5132",
            "MTM3103"
          ],
          [
            "FSC5132",
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5108",
        "nome": "Estatística e Probabilidade para Ciências Exatas",
        "cred": 3,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ],
          [
            "MTM5161"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CEC1221"
          ],
          [
            "CEC5108"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "DAS5109",
        "nome": "Modelagem e Simulação de Processos",
        "cred": 4,
        "req": [
          [
            "DAS5114",
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5101",
            "EQA5115"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "DAS5203",
        "nome": "Modelagem e Controle de Sistemas a Eventos Discretos",
        "cred": 5,
        "req": [
          [
            "DAS5307"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5202"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "DAS5312",
        "nome": "Metodologia para Desenvolvimento de Sistemas",
        "cred": 3,
        "req": [
          [
            "DAS5305"
          ],
          [
            "DAS5308"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5311"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL5193",
        "nome": "Máquinas e Acionamentos Elétricos para Automação",
        "cred": 3,
        "req": [
          [
            "EEL5104"
          ],
          [
            "EEL5106"
          ],
          [
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5191"
          ],
          [
            "EEL5192"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7550",
        "nome": "Eletrônica Aplicada",
        "cred": 4,
        "req": [
          [
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5106"
          ],
          [
            "EEL5346"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC5235",
        "nome": "Metrologia Industrial",
        "cred": 4,
        "req": [
          [
            "EEL5104"
          ],
          [
            "EEL5106"
          ],
          [
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5236"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "CNM7820",
        "nome": "Aspectos Econômicos e Sociais da Automação",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CNM5111"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "DAS5120",
        "nome": "Sistemas de Controle",
        "cred": 6,
        "req": [
          [
            "DAS5109"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5121"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "DAS5151",
        "nome": "Instrumentação em Controle",
        "cred": 4,
        "req": [
          [
            "EEL5106",
            "DAS5109",
            "EMC5235"
          ],
          [
            "EEL5106",
            "DAS5109",
            "EMC5236"
          ],
          [
            "EEL5346",
            "DAS5109",
            "EMC5235"
          ],
          [
            "EEL5346",
            "DAS5109",
            "EMC5236"
          ],
          [
            "EEL7550",
            "DAS5109",
            "EMC5235"
          ],
          [
            "EEL7550",
            "DAS5109",
            "EMC5236"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5181"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "DAS5314",
        "nome": "Redes de Computadores para Automação",
        "cred": 4,
        "req": [
          [
            "DAS5305"
          ],
          [
            "DAS5308"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5331"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL5354",
        "nome": "Eletrotécnica para Automação",
        "cred": 4,
        "req": [
          [
            "EEL5191",
            "EEL5104"
          ],
          [
            "EEL5191",
            "EEL5106"
          ],
          [
            "EEL5191",
            "EEL7540"
          ],
          [
            "EEL5192",
            "EEL5104"
          ],
          [
            "EEL5192",
            "EEL5106"
          ],
          [
            "EEL5192",
            "EEL7540"
          ],
          [
            "EEL5193",
            "EEL5104"
          ],
          [
            "EEL5193",
            "EEL5106"
          ],
          [
            "EEL5193",
            "EEL7540"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5355"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC5467",
        "nome": "Acionamentos Hidráulicos e Pneumáticos para Automação",
        "cred": 3,
        "req": [
          [
            "DAS5307",
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "DAS5104",
        "nome": "Projeto Integrador",
        "cred": 6,
        "req": [
          [
            "DAS5151",
            "DAS5312",
            "DAS5314",
            "DAS5120",
            "DAS5202"
          ],
          [
            "DAS5151",
            "DAS5312",
            "DAS5314",
            "DAS5120",
            "DAS5203"
          ],
          [
            "DAS5151",
            "DAS5312",
            "DAS5314",
            "DAS5121",
            "DAS5202"
          ],
          [
            "DAS5151",
            "DAS5312",
            "DAS5314",
            "DAS5121",
            "DAS5203"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "DAS5142",
        "nome": "Sistemas Dinâmicos",
        "cred": 4,
        "req": [
          [
            "DAS5120"
          ],
          [
            "DAS5121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5141"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "DAS5310",
        "nome": "Avaliação de Desempenho de Sistemas de Automação Discretas",
        "cred": 2,
        "req": [
          [
            "DAS5203",
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5313"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "DAS5401",
        "nome": "Aspectos de Segurança em Sistemas de Controle e Automação",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5550"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5251",
        "nome": "Introdução à Robótica Industrial",
        "cred": 4,
        "req": [
          [
            "DAS5113"
          ],
          [
            "DAS5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC5258",
        "nome": "Introdução à Automação da Manufatura",
        "cred": 6,
        "req": [
          [
            "DAS5307"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5255"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "DAS5501",
        "nome": "Estágio em Controle e Automação",
        "cred": 16,
        "req": [],
        "reqHoras": 1500,
        "equivalentes": [
          [
            "EEL5950"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EPS5211",
        "nome": "Programação Econômica e Financeira",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "DAS5511",
        "nome": "Projeto de Fim de Curso",
        "cred": 25,
        "req": [
          [
            "DAS5501"
          ]
        ],
        "reqHoras": 3000,
        "equivalentes": [
          [
            "EEL5901"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "DAS5131",
        "nome": "Controle Multivariável",
        "cred": 4,
        "req": [
          [
            "DAS5120"
          ],
          [
            "DAS5121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5306",
        "nome": "Programação Concorrente e Sistemas de Tempo Real",
        "cred": 4,
        "req": [
          [
            "DAS5302"
          ],
          [
            "DAS5305"
          ],
          [
            "DAS5308"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5303"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5315",
        "nome": "Sistemas Distribuídos para Automação",
        "cred": 3,
        "req": [
          [
            "DAS5314"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5331"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5316",
        "nome": "Integração de Sistemas Corporativos",
        "cred": 4,
        "req": [
          [
            "DAS5312",
            "DAS5314"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5941"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5341",
        "nome": "Inteligência Artificial Aplicada a Controle e Automação",
        "cred": 4,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [
          [
            "INE5430"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5350",
        "nome": "Avaliação de Desempenho de Sistemas de Automação Discreta II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5520",
        "nome": "Processamento de Sinais",
        "cred": 4,
        "req": [
          [
            "DAS5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5901",
        "nome": "Tópicos especiais em Controle: Introdução à Identificação e ao Controle Adaptativo",
        "cred": 3,
        "req": [
          [
            "DAS5120"
          ],
          [
            "DAS5121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5810"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5921",
        "nome": "Tópicos Especiais em Informática Industrial",
        "cred": 3,
        "req": [
          [
            "DAS5114",
            "DAS5314"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5811"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5944",
        "nome": "Tópicos Especiais em Controle: Instrumentação Aplicada à Industria de Petróleo e Gás",
        "cred": 3,
        "req": [
          [
            "DAS5114",
            "EEL7550"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5945",
        "nome": "Tópicos Especiais em Controle: Técnicas de Controle Aplicadas à Indústria de Petróleo e Gás",
        "cred": 3,
        "req": [
          [
            "DAS5120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5946",
        "nome": "Tópicos Especiais em Controle e Automação: Introdução à Engenharia do Petróleo e Gás",
        "cred": 3,
        "req": [
          [
            "DAS5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5947",
        "nome": "Tópicos Especiais em Controle e Automação: Introdução ao Controle para Indústria do Petróleo e Gás",
        "cred": 3,
        "req": [
          [
            "DAS5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5948",
        "nome": "Tópicos Especiais em Controle e Automação: Seminário para à Industria do Petroléo e Gás",
        "cred": 3,
        "req": [
          [
            "DAS5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5951",
        "nome": "Tópicos Avançados em Controle e Automação I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5952",
        "nome": "Tópicos Avançados em Controle e Automação II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5953",
        "nome": "Tópicos Avançados em Controle e Automação III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5954",
        "nome": "Tópicos Avançados em Controle e Automação IV",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5955",
        "nome": "Tópicos Avançados em Controle e Automação V",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5956",
        "nome": "Tópicos Avançados em Controle e Automação VI",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5957",
        "nome": "Tópicos Avançados em Controle e Automação VII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5958",
        "nome": "Tópicos Avançados em Controle e Automação VIII",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5959",
        "nome": "Tópicos Avançados em Controle e Automação IX",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5960",
        "nome": "Tópicos Avançados em Controle e Automação X",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5961",
        "nome": "Tópicos Avançados em Controle e Automação XI",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "DAS5962",
        "nome": "Tópicos Avançados em Controle e Automação XII",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EEL7125",
        "nome": "Instrumentação Biomédica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EEL7307",
        "nome": "Introdução a Informática Médica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EEL7324",
        "nome": "Engenharia Clínica para Uso Médico",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EEL7885",
        "nome": "Fundamentos de Engenharia Biomédica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EMC5123",
        "nome": "Mecanismos",
        "cred": 3,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3112",
            "MTM3120"
          ],
          [
            "MTM3102",
            "MTM3111",
            "MTM3121"
          ],
          [
            "MTM3102",
            "MTM3112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EMC5219",
        "nome": "Tecnologia de Comando Numérico",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EMC5227",
        "nome": "Automação de Processos de Soldagem",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EMC5246",
        "nome": "Administração de Operações de Manufatura",
        "cred": 3,
        "req": [
          [
            "EMC5245"
          ],
          [
            "EMC5258"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EMC5257",
            "EPS5220"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EMC5260",
        "nome": "Tópicos Especiais em Automação Industrial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EMC5301",
        "nome": "Introdução ao Projeto Manufatura- computador",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EPS5313"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EMC5415",
        "nome": "Trocadores de Calor",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "EMC5444",
        "nome": "Projeto de Sistemas Térmicos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5225",
        "nome": "Fundamentos de Sistemas de Banco de Dados",
        "cred": 3,
        "req": [
          [
            "DAS5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5213"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5413",
        "nome": "Grafos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5443",
        "nome": "Reconhecimento de Padrões",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5448",
        "nome": "Tópicos Especiais em Aplicações Tecnológicas I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5455",
        "nome": "Testes de Software",
        "cred": 4,
        "req": [
          [
            "DAS5312"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5600",
        "nome": "Bancos de Dados III",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5616",
        "nome": "Bancos de Dados II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5432"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5633",
        "nome": "Sistemas Inteligentes",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5643",
        "nome": "Data Warehouse",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5644",
        "nome": "Data Mining",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5649",
        "nome": "Técnicas Estatísticas de Predição",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "INE5681",
        "nome": "Modelagem e Automação de Processos de Negócios",
        "cred": 4,
        "req": [
          [
            "DAS5312"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes"
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Livres"
      },
      {
        "id": "DAS5100",
        "nome": "Atividades Complementares",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Livres"
      },
      {
        "id": "DAS5931",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Livres"
      },
      {
        "id": "DAS5932",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "DAS5931"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Livres"
      },
      {
        "id": "EGC5037",
        "nome": "Felicidade e Bem-Estar no Ambiente Acadêmico",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Livres"
      },
      {
        "id": "EGR5037",
        "nome": "História e Evolução do Design",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Livres"
      },
      {
        "id": "LSB7904",
        "nome": "Língua Brasileira de Sinais I (PCC 18horas- aula)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Livres"
      }
    ]
  },
  "eletronica": {
    "id": "eletronica",
    "nome": "Engenharia Eletrônica",
    "centro": "CTC",
    "codigoCurso": "235",
    "curriculo": "20092",
    "limites": {
      "cargaOptativas": 720,
      "horasEstagio": 360,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 28,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "nao_informado"
      },
      "estagio": {
        "rotulo": "1 longo ou 2 curtos",
        "caminhos": [
          {
            "ids": [
              "EEL7903"
            ],
            "nome": "o Longo"
          },
          {
            "ids": [
              "EEL7901",
              "EEL7902"
            ],
            "nome": "os 2 curtos"
          }
        ]
      }
    },
    "disciplinas": [
      {
        "id": "EEL7011",
        "nome": "Laboratório de Eletricidade Básica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7012"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EEL7014",
        "nome": "Introdução às Engenharias Elétrica e Eletrônica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EEL7091",
        "nome": "Laboratório de Eletricidade Básica, Eletrônica e Transdutores",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7013"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5619",
        "nome": "Desenho Técnico para Engenharia Elétrica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7021"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5183"
          ],
          [
            "MTM5801"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5125",
        "nome": "Química Geral Experimental A",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5106"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5138",
        "nome": "Química Geral",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "QMC5106"
          ],
          [
            "QMC5150"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EEL5105",
        "nome": "Circuitos e Técnicas Digitais",
        "cred": 5,
        "req": [
          [
            "INE5201"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7020"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EEL7013",
        "nome": "Laboratório de Transdutores",
        "cred": 2,
        "req": [
          [
            "EEL7011"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5112"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3111",
            "MTM3102"
          ],
          [
            "MTM3111",
            "MTM5184"
          ],
          [
            "MTM3111",
            "MTM5802"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ],
          [
            "MTM3111"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ],
          [
            "MTM5247"
          ],
          [
            "MTM5812"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ECZ5102",
        "nome": "Conservação de Recursos Naturais",
        "cred": 2,
        "req": [],
        "reqHoras": 700,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EEL7092",
        "nome": "Sistemas Digitais",
        "cred": 4,
        "req": [
          [
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "FSC5112"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5118",
        "nome": "Probabilidade Estatística e Processos Estocásticos",
        "cred": 4,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201",
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7031"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5163"
          ],
          [
            "MTM5185"
          ],
          [
            "MTM5803"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EEL7035",
        "nome": "Microprocessadores e Microcontroladores",
        "cred": 4,
        "req": [
          [
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7030"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7041",
        "nome": "Eletromagnetismo",
        "cred": 4,
        "req": [
          [
            "FSC5113"
          ],
          [
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5421"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7045",
        "nome": "Circuitos Elétricos A",
        "cred": 6,
        "req": [
          [
            "EEL7013",
            "FSC5113",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5104"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7093",
        "nome": "Circuitos Elétricos",
        "cred": 4,
        "req": [
          [
            "EEL7091",
            "FSC5113",
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7094",
        "nome": "Metodologia Científica e Processo de Design Tecnológico e Universal em Engenharia",
        "cred": 2,
        "req": [],
        "reqHoras": 700,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EPS7019",
        "nome": "Engenharia Econômica",
        "cred": 3,
        "req": [],
        "reqHoras": 900,
        "equivalentes": [
          [
            "EPS5209"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5114",
        "nome": "Física IV",
        "cred": 4,
        "req": [
          [
            "FSC5002",
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3131"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM5164"
          ],
          [
            "MTM5186"
          ],
          [
            "MTM5804"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EEL7095",
        "nome": "Laboratório de Medidas",
        "cred": 2,
        "req": [
          [
            "EEL7093"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7096",
        "nome": "Materiais e Dispositivos Eletrônicos",
        "cred": 0,
        "req": [
          [
            "EEL7041",
            "QMC5125",
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7051",
        "nome": "Materiais Elétricos",
        "cred": 4,
        "req": [
          [
            "FSC5114",
            "QMC5125",
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7052",
        "nome": "Sistemas Lineares",
        "cred": 5,
        "req": [
          [
            "EEL7045",
            "MTM3104",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7521"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7053",
        "nome": "Ondas Eletromagnéticas",
        "cred": 4,
        "req": [
          [
            "EEL7041",
            "EEL7045"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5422"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7061",
        "nome": "Eletrônica I",
        "cred": 6,
        "req": [
          [
            "EEL7045",
            "FSC5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7801",
        "nome": "Projeto em Eletrônica I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5406",
        "nome": "Sistemas Digitais",
        "cred": 5,
        "req": [
          [
            "EEL5105"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EEL7097",
        "nome": "Eletrônica",
        "cred": 5,
        "req": [
          [
            "EEL7093",
            "EEL7096"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7062",
        "nome": "Princípios de Sistemas de Comunicação",
        "cred": 5,
        "req": [
          [
            "EEL7052",
            "INE5118"
          ],
          [
            "EEL7052",
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7303",
        "nome": "Circuitos Eletrônicos Analógicos",
        "cred": 5,
        "req": [
          [
            "EEL7052",
            "EEL7097"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7522",
        "nome": "Processamento Digital de Sinais",
        "cred": 4,
        "req": [
          [
            "EEL7052"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7521"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7885",
        "nome": "Fundamentos de Engenharia Biomédica",
        "cred": 4,
        "req": [
          [
            "EEL7096"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7308"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "FSC5506",
        "nome": "Estrutura da Matéria I",
        "cred": 6,
        "req": [
          [
            "FSC5114",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5411",
        "nome": "Organização de Computadores I",
        "cred": 6,
        "req": [
          [
            "EEL7035"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EEL7098",
        "nome": "Circuitos Eletrônicos Realimentados",
        "cred": 4,
        "req": [
          [
            "EEL7052"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7125",
        "nome": "Instrumentação Biomédica",
        "cred": 4,
        "req": [
          [
            "EEL7097",
            "EEL7885"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7319",
        "nome": "Circuitos RF",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7322",
        "nome": "Dispositivos Eletrônicos",
        "cred": 4,
        "req": [
          [
            "EEL7061",
            "FSC5506"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7417",
        "nome": "Fundamentos de Comunicação Digital",
        "cred": 4,
        "req": [
          [
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7610",
        "nome": "Tópico Especial em Gestão",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL7600"
          ],
          [
            "EPS5211"
          ],
          [
            "EPS5227"
          ],
          [
            "EPS5240"
          ],
          [
            "EPS7013"
          ],
          [
            "EPS7023"
          ],
          [
            "EPS7028"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7802",
        "nome": "Projeto em Eletrônica II",
        "cred": 3,
        "req": [
          [
            "EEL7097",
            "EEL7801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EEL7701",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7702",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "EEL7701"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7703",
        "nome": "Programa de Intercâmbio III",
        "cred": 0,
        "req": [
          [
            "EEL7702"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7704",
        "nome": "Programa de Intercâmbio IV",
        "cred": 0,
        "req": [
          [
            "EEL7703"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7853",
        "nome": "Atividade Complementar - Monitoria I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7854",
        "nome": "Atividade Complementar - Monitoria II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7855",
        "nome": "Atividade Complementar - Monitoria III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7856",
        "nome": "Atividade Complementar - Monitoria IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7873",
        "nome": "Atividade Complementar Pesquisa I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7874",
        "nome": "Atividade Complementar Pesquisa II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7875",
        "nome": "Atividade Complementar Pesquisa III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7876",
        "nome": "Atividade Complementar Pesquisa IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7877",
        "nome": "Atividade Complementar Extensão I",
        "cred": 1,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7878",
        "nome": "Atividade Complementar Extensão II",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7879",
        "nome": "Atividade Complementar Extensão III",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7880",
        "nome": "Atividade Complementar Extensão IV",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "ATIVIDADES COMPLEMENTARES"
      },
      {
        "id": "EEL7616",
        "nome": "Circuitos Eletrônicos para Processamento de Energia",
        "cred": 4,
        "req": [
          [
            "EEL7098",
            "EEL7303"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Eletrônicos"
      },
      {
        "id": "EEL7120",
        "nome": "Introdução à Microeletrônica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Eletrônicos"
      },
      {
        "id": "EEL7121",
        "nome": "Tópico Avançado em Sistemas Eletrônicos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Eletrônicos"
      },
      {
        "id": "EEL7122",
        "nome": "Circuitos Integrados MOS de Sinais Mistos",
        "cred": 4,
        "req": [
          [
            "EEL7303"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Eletrônicos"
      },
      {
        "id": "EEL7320",
        "nome": "Optoeletrônica",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Eletrônicos"
      },
      {
        "id": "EEL7614",
        "nome": "Circuitos Aritméticos",
        "cred": 4,
        "req": [
          [
            "EEL7035"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Digitais"
      },
      {
        "id": "EEL7123",
        "nome": "Tópico Avançado em Sistemas Digitais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Digitais"
      },
      {
        "id": "EEL7323",
        "nome": "Programação C++ para Sistemas Embarcados",
        "cred": 4,
        "req": [
          [
            "EEL7035"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Digitais"
      },
      {
        "id": "INE5436",
        "nome": "Arquitetura de Computadores I",
        "cred": 4,
        "req": [
          [
            "INE5411"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Digitais"
      },
      {
        "id": "INE5442",
        "nome": "Circuitos e Sistemas Integrados",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Sistemas Digitais"
      },
      {
        "id": "EEL7617",
        "nome": "Aprendizado de Máquina",
        "cred": 4,
        "req": [
          [
            "EEL7052",
            "INE5118",
            "INE5202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Comunicações e Proc. de Sinais"
      },
      {
        "id": "EEL7126",
        "nome": "Rádio Definido por Software",
        "cred": 4,
        "req": [
          [
            "EEL7062",
            "EEL7521"
          ],
          [
            "EEL7062",
            "EEL7522"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Comunicações e Proc. de Sinais"
      },
      {
        "id": "EEL7403",
        "nome": "Comunicações Moveis",
        "cred": 4,
        "req": [
          [
            "EEL7417"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Comunicações e Proc. de Sinais"
      },
      {
        "id": "EEL7416",
        "nome": "Introdução à Codificação",
        "cred": 4,
        "req": [
          [
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Comunicações e Proc. de Sinais"
      },
      {
        "id": "EEL7418",
        "nome": "Engenharia de Antenas",
        "cred": 4,
        "req": [
          [
            "EEL7053",
            "EEL7062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Comunicações e Proc. de Sinais"
      },
      {
        "id": "EEL7514",
        "nome": "Tópico Avançado em Processamento de Sinais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Comunicações e Proc. de Sinais"
      },
      {
        "id": "EEL7515",
        "nome": "Tópico Avançado em Processamento de Sinais II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Comunicações e Proc. de Sinais"
      },
      {
        "id": "EEL7805",
        "nome": "Anteprojeto TCC",
        "cred": 4,
        "req": [],
        "reqHoras": 2370,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5407",
        "nome": "Ciência, Tecnologia e Sociedade",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EEL7806",
        "nome": "Projeto Final TCC",
        "cred": 16,
        "req": [
          [
            "EEL7805"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EEL7124",
        "nome": "Tópico Avançado em Engenharia Biomédica",
        "cred": 4,
        "req": [
          [
            "EEL7885"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Engenharia Biomédica"
      },
      {
        "id": "EEL7307",
        "nome": "Introdução a Informática Médica",
        "cred": 4,
        "req": [
          [
            "EEL7885"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Engenharia Biomédica"
      },
      {
        "id": "EEL7324",
        "nome": "Engenharia Clínica para Uso Médico",
        "cred": 4,
        "req": [
          [
            "EEL7885"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Profissionalizantes - Engenharia Biomédica"
      },
      {
        "id": "ANT7002",
        "nome": "Relações de Gênero",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "DAS5306",
        "nome": "Programação Concorrente e Sistemas de Tempo Real",
        "cred": 4,
        "req": [
          [
            "INE5231"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7063",
        "nome": "Sistemas de Controle (Teoria e Laboratório)",
        "cred": 6,
        "req": [
          [
            "EEL7052"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "DAS5317"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7074",
        "nome": "Eletrônica de Potencia I",
        "cred": 5,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7127",
        "nome": "Circuitos e Sistemas Integrados de RF",
        "cred": 4,
        "req": [
          [
            "EEL7319"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7212",
        "nome": "Introdução à Compatibilidade Eletromagnética",
        "cred": 4,
        "req": [
          [
            "EEL7053"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7300",
        "nome": "Instrumentação Eletrônica",
        "cred": 5,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7304",
        "nome": "Filtros Analógicos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7406",
        "nome": "Engenharia de Microondas",
        "cred": 4,
        "req": [
          [
            "EEL7319"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7600",
        "nome": "Fundamentos de Gestao Empresarial",
        "cred": 4,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7803",
        "nome": "Tópico Especial em Sistemas Eletrônicos I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7804",
        "nome": "Tópico Especial em Sistemas Eletrônicos II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EPS5211",
        "nome": "Programação Econômica e Financeira",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EPS5227",
        "nome": "Planejamento Industrial",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EPS5240",
        "nome": "Gerenciamento de Projetos",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EPS7013",
        "nome": "Empreendedorismo",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EPS7023",
        "nome": "Gestão e Avaliação da Qualidade",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EPS7028",
        "nome": "Planejamento Estratégico",
        "cred": 3,
        "req": [
          [
            "EPS7019"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "LSB7904",
        "nome": "Língua Brasileira de Sinais I (PCC 18horas- aula)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Optativas Gerais"
      },
      {
        "id": "EEL7901",
        "nome": "Estágio Curricular Curto I (ECC I)",
        "cred": 10,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Estágio Curricular"
      },
      {
        "id": "EEL7902",
        "nome": "Estágio Curricular Curto II (ECC II)",
        "cred": 10,
        "req": [
          [
            "EEL7901"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Estágio Curricular"
      },
      {
        "id": "EEL7903",
        "nome": "Estágio Curricular Longo (ECL)",
        "cred": 20,
        "req": [],
        "reqHoras": 3000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Estágio Curricular"
      }
    ]
  },
  "materiais": {
    "id": "materiais",
    "nome": "Engenharia de Materiais",
    "centro": "CTC",
    "codigoCurso": "236",
    "curriculo": "20181",
    "limites": {
      "cargaOptativas": 474,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 14,
      "aulasMax": 27,
      "fonteCargaOptativas": "texto"
    },
    "regras": {
      "optativas": {
        "livre": "permitido"
      }
    },
    "disciplinas": [
      {
        "id": "EMC6711",
        "nome": "Introdução à Engenahria de Materiais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ENS6122",
        "nome": "Elementos de Engenharia Ambiental",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "GMT6603",
        "nome": "Desenho Técnico e CAD para Engenharia de Materiais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EGR6603"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5115"
          ],
          [
            "MTM5161"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5125",
        "nome": "Química Geral Experimental A",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5138",
        "nome": "Química Geral",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EMC6719",
        "nome": "Materiais e Microestruturas",
        "cred": 4,
        "req": [
          [
            "EMC6711"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC6731",
        "nome": "Caracterização Microestrutural de Materiais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ],
          [
            "FSC5101",
            "MTM3101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "FSC5112"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102",
            "MTM3111"
          ],
          [
            "MTM3102",
            "MTM5512"
          ],
          [
            "MTM5162",
            "MTM5512"
          ],
          [
            "MTM3111",
            "MTM5162"
          ],
          [
            "MTM3111",
            "MTM5116"
          ],
          [
            "MTM5116",
            "MTM5512"
          ],
          [
            "MTM5184",
            "MTM5512"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5245"
          ],
          [
            "MTM5247"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "QMC6118",
        "nome": "Química para Engenharia de Materiais 2",
        "cred": 4,
        "req": [
          [
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EMC5223",
        "nome": "Estatística e Metrologia para Engenheiros",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC6714",
        "nome": "Mecanismos de Deformação e Fratura",
        "cred": 4,
        "req": [
          [
            "EMC6719"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC6715",
        "nome": "Metais Ferrosos e não Ferrosos",
        "cred": 4,
        "req": [
          [
            "EMC6719"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC6716",
        "nome": "Materiais Poliméricos",
        "cred": 4,
        "req": [
          [
            "EMC6711",
            "QMC6118"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ],
          [
            "MTM3101"
          ],
          [
            "MTM5162"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5117"
          ],
          [
            "MTM5163"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC6130",
        "nome": "Mecânica dos Sólidos para Engenharia de Materiais",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC6713",
        "nome": "Termodinâmica de Materiais",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC6733",
        "nome": "Análise Termofísica de Materiais",
        "cred": 2,
        "req": [
          [
            "EMC6716",
            "EMC6719"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC6734",
        "nome": "Propriedades Mecânicas",
        "cred": 3,
        "req": [
          [
            "EMC6714"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC6735",
        "nome": "Caracterização de Materiais Poliméricos",
        "cred": 2,
        "req": [
          [
            "EMC6716"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "FSC5113",
        "nome": "Física III",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3104",
        "nome": "Cálculo 4",
        "cred": 4,
        "req": [
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ],
          [
            "MTM3131"
          ],
          [
            "MTM5163"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ],
          [
            "MTM3102"
          ],
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC6718",
        "nome": "Análise de Falhas em Materiais",
        "cred": 2,
        "req": [
          [
            "EMC6734"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC6742",
        "nome": "Conformação Mecânica",
        "cred": 3,
        "req": [
          [
            "EMC6734"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC6743",
        "nome": "Fundição",
        "cred": 2,
        "req": [
          [
            "EMC6715"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC6744",
        "nome": "Processamento de Materiais Poliméricos",
        "cred": 4,
        "req": [
          [
            "EMC6716"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC6746",
        "nome": "Materiais Vítreos",
        "cred": 4,
        "req": [
          [
            "EMC6719"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "FSC5114",
        "nome": "Física IV",
        "cred": 4,
        "req": [
          [
            "FSC5113"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "EMC6551",
        "nome": "Estágio Supervisionado 1",
        "cred": 14,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "EMC6717",
        "nome": "Estrutura e Propriedades de Materiais Cerâmicos",
        "cred": 4,
        "req": [
          [
            "EMC6746"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC6726",
        "nome": "Ferramentas da Qualidade",
        "cred": 2,
        "req": [
          [
            "EMC5223"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC6747",
        "nome": "Soldagem",
        "cred": 2,
        "req": [
          [
            "EMC6715"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC6748",
        "nome": "Usinagem",
        "cred": 2,
        "req": [
          [
            "EMC6715"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC6749",
        "nome": "Engenharia de Superfície",
        "cred": 4,
        "req": [
          [
            "EMC6713",
            "EMC6719",
            "EMC6731"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EQA6745",
        "nome": "Processamento de Materiais Cerâmicos",
        "cred": 4,
        "req": [
          [
            "EMC6746"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "FSC6062",
        "nome": "Física dos Materiais",
        "cred": 5,
        "req": [
          [
            "FSC5114"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EMC6552",
        "nome": "Estágio Supervisionado 2",
        "cred": 14,
        "req": [
          [
            "EMC6551"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "EGC6021",
        "nome": "Engenharia e Gestão do Conhecimento",
        "cred": 4,
        "req": [
          [
            "EMC6551"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC6763",
        "nome": "Materiais Sinterizados",
        "cred": 3,
        "req": [
          [
            "EMC6713",
            "EQA6745"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC6771",
        "nome": "Trabalho de Conclusão de Curso 1",
        "cred": 2,
        "req": [
          [
            "EMC6551"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC6900",
        "nome": "Técnicas de Simulação Numérica para Engenharia de Materiais",
        "cred": 2,
        "req": [
          [
            "EMC5425",
            "EMC6130",
            "INE5201",
            "MTM3104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC6901",
        "nome": "Ciência, Tecnologia e Sociedade",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC6902",
        "nome": "Processo de Desenvolvimento de Produtos",
        "cred": 3,
        "req": [
          [
            "EMC6742",
            "EMC6744",
            "EQA6745"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EQA6900",
        "nome": "Introdução à Modelagem e Simulação de Materiais",
        "cred": 4,
        "req": [
          [
            "EMC6713",
            "INE5201",
            "MTM3104"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "EMC6772",
        "nome": "Trabalho de Conclusão de Curso 2",
        "cred": 14,
        "req": [
          [
            "EMC6771"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "EGC5015",
        "nome": "Teoria Geral de Sistemas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5027",
        "nome": "Criatividade e Inovação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5028",
        "nome": "Habitats de Inovação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC6022",
        "nome": "Engenharia e Gestão da Inovação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC6710",
        "nome": "Governança do Conhecimento para a Inovação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC6711",
        "nome": "Planejamento da Cadeia de Valor em Organização Industrial",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5217",
        "nome": "Trabalho em Chapas",
        "cred": 3,
        "req": [
          [
            "EMC6742"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC5763",
        "nome": "Materiais Sinterizados: tecnologia de fabricação, produtos e aplicações",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6001",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6002",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6003",
        "nome": "Programa de Intercâmbio III",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6004",
        "nome": "Programa de Intercâmbio IV",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6005",
        "nome": "Disciplina de Iniciação Científica",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6006",
        "nome": "Disciplina de Pós-Graduação I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6007",
        "nome": "Disciplina de Pós-Graduação II",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6008",
        "nome": "Tópicos Especiais 1",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6009",
        "nome": "Tópicos Especiais 2",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6010",
        "nome": "Tópicos Especiais 3",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6011",
        "nome": "Tópicos Especiais 4",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6012",
        "nome": "Tópicos Especiais 5",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6013",
        "nome": "Tópicos Especiais 6",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6015",
        "nome": "Tópicos Especiais Avançados 2",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6016",
        "nome": "Tópicos Especiais Avançados 3",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6017",
        "nome": "Tópicos Especiais Avançados 4",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6018",
        "nome": "Tópicos Especiais Avançados 5",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6019",
        "nome": "Tópicos Especiais Avançados 6",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6020",
        "nome": "Tópicos Especiais Avançados 7",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6021",
        "nome": "Tópicos Especiais Avançados 8",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6022",
        "nome": "Tópicos Especiais Avançados 9",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6553",
        "nome": "Estágio Supervisionado 3",
        "cred": 14,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6706",
        "nome": "Materiais Compósitos",
        "cred": 2,
        "req": [
          [
            "EMC6744"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6710",
        "nome": "Técnicas de Aquisição e Tratamento de Dados",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6712",
        "nome": "Eletroquímica e Corrosão",
        "cred": 3,
        "req": [
          [
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6720",
        "nome": "Materiais Magnéticos",
        "cred": 3,
        "req": [
          [
            "FSC6062"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6721",
        "nome": "Valorização de Resíduos e Desenvolvimento de Novos Produtos",
        "cred": 3,
        "req": [
          [
            "ENS6122"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6722",
        "nome": "Introdução à Tribologia",
        "cred": 3,
        "req": [
          [
            "EMC6749"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6723",
        "nome": "Soldagem e Automação",
        "cred": 2,
        "req": [
          [
            "EMC6747"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6728",
        "nome": "Introdução à Segurança do Trabalho",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE6730",
        "nome": "Métodos Estatísticos para Engenharia de Materiais",
        "cred": 4,
        "req": [
          [
            "MTM3101"
          ],
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LSB7904",
        "nome": "Língua Brasileira de Sinais I (PCC 18horas- aula)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EMC6000",
        "nome": "Atividades Complementares",
        "cred": 7,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Atividades Complementares"
      }
    ]
  },
  "sin": {
    "id": "sin",
    "nome": "Sistemas de Informação (noturno)",
    "centro": "CTC",
    "codigoCurso": "238",
    "curriculo": "20111",
    "limites": {
      "cargaOptativas": 288,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 10,
      "aulasMax": 26,
      "fonteCargaOptativas": "capa"
    },
    "regras": {
      "optativas": {
        "livre": "permitido",
        "livreMax": 72,
        "rolMin": 216
      }
    },
    "disciplinas": [
      {
        "id": "CAD5240",
        "nome": "Aspectos Comportamentais do Empreendedor",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGC5015",
        "nome": "Teoria Geral de Sistemas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5604"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5601",
        "nome": "Fundamentos Matemáticos da Informática",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5403"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5602",
        "nome": "Introdução à Informática",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5603",
        "nome": "Introdução à Programação Orientada a Objetos",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5382"
          ],
          [
            "INE5402"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "CAD5103",
        "nome": "Administração I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CAD7001"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EGC5036",
        "nome": "Marketing Pessoal e Empreendedorismo",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CAD5146"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5605",
        "nome": "Desenvolvimento de Sistemas Orientados a Objetos I",
        "cred": 6,
        "req": [
          [
            "INE5603"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5383"
          ],
          [
            "INE5404"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5606",
        "nome": "Probabilidade e Estatística",
        "cred": 4,
        "req": [
          [
            "INE5601"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5111"
          ],
          [
            "INE5405"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5607",
        "nome": "Organização e Arquitetura de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5602",
            "INE5603"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5411"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EGC5009",
        "nome": "Geração de Idéias e Criatividade em Informática",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5610"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EPS7076",
        "nome": "Gestão Econômica e de Investimentos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5609",
        "nome": "Estruturas de Dados",
        "cred": 6,
        "req": [
          [
            "INE5605"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5384"
          ],
          [
            "INE5408"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5646",
        "nome": "Programação para Web",
        "cred": 4,
        "req": [
          [
            "INE5605"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5649",
        "nome": "Técnicas Estatísticas de Predição",
        "cred": 4,
        "req": [
          [
            "INE5606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5618"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5608",
        "nome": "Análise e Projeto de Sistemas",
        "cred": 4,
        "req": [
          [
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5417"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5611",
        "nome": "Sistemas Operacionais",
        "cred": 4,
        "req": [
          [
            "INE5607",
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5613",
        "nome": "Bancos de Dados I",
        "cred": 4,
        "req": [
          [
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5423"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5659",
        "nome": "Gestão Estratégica de Tecnologias, Informação e Comunicação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5655"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5670",
        "nome": "Desenvolvimento de Sistemas Móveis e Embarcados",
        "cred": 4,
        "req": [
          [
            "INE5646"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5612"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5614",
        "nome": "Engenharia de Software",
        "cred": 4,
        "req": [
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5419"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5615",
        "nome": "Redes de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5611"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5616",
        "nome": "Bancos de Dados II",
        "cred": 4,
        "req": [
          [
            "INE5613"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5432"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5645",
        "nome": "Programação Paralela e Distribuída",
        "cred": 4,
        "req": [
          [
            "INE5611"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5681",
        "nome": "Modelagem e Automação de Processos de Negócios",
        "cred": 4,
        "req": [
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5600",
        "nome": "Bancos de Dados III",
        "cred": 2,
        "req": [
          [
            "INE5616"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5623"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5619",
        "nome": "Administração e Gerência de Redes de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5615"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5621",
        "nome": "Informática e Sociedade",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5428"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5622",
        "nome": "Introdução a Compiladores",
        "cred": 4,
        "req": [
          [
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5624",
        "nome": "Engenharia de Usabilidade",
        "cred": 4,
        "req": [
          [
            "INE5614",
            "INE5670"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5625",
        "nome": "Computação Distribuída",
        "cred": 4,
        "req": [
          [
            "INE5615",
            "INE5645"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5617",
        "nome": "Gerência de Projetos",
        "cred": 4,
        "req": [
          [
            "INE5614"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5427"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5633",
        "nome": "Sistemas Inteligentes",
        "cred": 4,
        "req": [
          [
            "INE5612"
          ],
          [
            "INE5670"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5638",
        "nome": "Introdução a Projetos",
        "cred": 1,
        "req": [
          [
            "INE5614"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5453"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5664",
        "nome": "Aprendizado de Máquina",
        "cred": 4,
        "req": [
          [
            "INE5405"
          ],
          [
            "INE5606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5680",
        "nome": "Segurança da Informação e de Redes",
        "cred": 4,
        "req": [
          [
            "INE5615",
            "INE5645"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5429"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EGC5010",
        "nome": "Plano de Negócios em Informática",
        "cred": 2,
        "req": [
          [
            "CAD5103",
            "CAD5240"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5629"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5631",
        "nome": "Projetos I",
        "cred": 8,
        "req": [
          [
            "INE5617",
            "INE5638"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5687",
        "nome": "Projeto em Ciência de Dados",
        "cred": 4,
        "req": [
          [
            "INE5405",
            "INE5423",
            "INE5664"
          ],
          [
            "INE5405",
            "INE5613",
            "INE5664"
          ],
          [
            "INE5606",
            "INE5423",
            "INE5664"
          ],
          [
            "INE5606",
            "INE5613",
            "INE5664"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5660",
        "nome": "Projetos II",
        "cred": 13,
        "req": [
          [
            "INE5631"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "CAD5106",
        "nome": "Teoria Geral da Administração",
        "cred": 4,
        "req": [
          [
            "CAD5103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "CAD5213",
        "nome": "Organização, Sistemas e Métodos",
        "cred": 4,
        "req": [
          [
            "CAD5103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CAD7213"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "CAD5241",
        "nome": "Recursos Humanos em Informática",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "CAD8051",
        "nome": "Direitos Humanos nas Organizações",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "DAS5316",
        "nome": "Integração de Sistemas Corporativos",
        "cred": 4,
        "req": [
          [
            "INE5625"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5000",
        "nome": "Inteligência Artificial Generativa: uso, aplicações e implicações",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5001",
        "nome": "Fundamentos de Gestão do Conhecimento",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5003",
        "nome": "Fundamentos de Engenharia do Conhecimento",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5008",
        "nome": "Qualidade da Informação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5647"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5011",
        "nome": "Web Semântica, Ontologias e Sistemas de Informação",
        "cred": 4,
        "req": [
          [
            "INE5611"
          ],
          [
            "INE5670"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5650"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5016",
        "nome": "Planejamento de Sistemas de Informação e Conhecimento",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5017",
        "nome": "Comércio Eletrônico",
        "cred": 4,
        "req": [
          [
            "INE5625"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5641"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5018",
        "nome": "Introdução a Gestão da Inovação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5028",
        "nome": "Habitats de Inovação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5029",
        "nome": "Gestão da Sustentabilidade",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EGC5038",
        "nome": "Governança da Informação e Conhecimento",
        "cred": 4,
        "req": [
          [
            "EGC5015"
          ]
        ],
        "reqHoras": 500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "EPS7052",
        "nome": "Tópicos Especiais em Engenharia Organizacional",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5376",
        "nome": "Tópicos Especiais em Software Aplicativo I",
        "cred": 2,
        "req": [
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5413",
        "nome": "Grafos",
        "cred": 4,
        "req": [
          [
            "INE5601",
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5312"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5451",
        "nome": "Tópicos Especiais em Algoritmos I",
        "cred": 4,
        "req": [
          [
            "INE5601",
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5452",
        "nome": "Tópicos Especiais em Algoritmos II",
        "cred": 4,
        "req": [
          [
            "INE5601",
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5454",
        "nome": "Tópicos Especiais em Gerência de Dados",
        "cred": 4,
        "req": [
          [
            "INE5613"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5455",
        "nome": "Testes de Software",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ],
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5458",
        "nome": "Tecnologias Blockchain e Criptomoedas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5628",
        "nome": "Sistemas Multiagentes",
        "cred": 4,
        "req": [
          [
            "INE5625"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5636",
        "nome": "Paradigmas de Programação",
        "cred": 4,
        "req": [
          [
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5416"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5639",
        "nome": "Sistemas Multimídia",
        "cred": 4,
        "req": [
          [
            "INE5615"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5431"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5640",
        "nome": "Computação Móvel",
        "cred": 4,
        "req": [
          [
            "INE5625"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5642",
        "nome": "Gerência de Redes de Telecomunicações",
        "cred": 4,
        "req": [
          [
            "INE5619"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5648",
        "nome": "Gerenciamento do Relacionamento com o Cliente",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5653",
        "nome": "Introdução à Internacionalização e Localização de Software",
        "cred": 2,
        "req": [
          [
            "INE5614"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5656",
        "nome": "Introdução à Lógica Simbólica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5657",
        "nome": "Tecnologia da Informação e Governança",
        "cred": 4,
        "req": [
          [
            "INE5617"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5658",
        "nome": "Lógica Simbólica II",
        "cred": 2,
        "req": [
          [
            "INE5656"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5661",
        "nome": "Tópicos Avançados em Sistemas de Informação I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5662",
        "nome": "Tópicos Avançados em Sistemas de Informação II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5682",
        "nome": "Desenvolvimento Orientado a Componentes com UML",
        "cred": 4,
        "req": [
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5683",
        "nome": "Introdução à Pesquisa Operacional",
        "cred": 4,
        "req": [
          [
            "INE5403",
            "INE5408"
          ],
          [
            "INE5403",
            "INE5609"
          ],
          [
            "INE5601",
            "INE5408"
          ],
          [
            "INE5601",
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5684",
        "nome": "Tópicos Especiais em Modelagem Estatística",
        "cred": 4,
        "req": [
          [
            "INE5606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5685",
        "nome": "Teoria dos Conjuntos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5686",
        "nome": "Metodologia Científica",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LSB7904"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "PSI5910",
        "nome": "Temas em psicologia: Orientação e Planejamento de Carreira",
        "cred": 2,
        "req": [],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "PSI7002",
        "nome": "Psicologia Organizacional",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas Optativas"
      },
      {
        "id": "INE5673",
        "nome": "Atividades Complementares: Ensino",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Atividades Complementares Obrigatórias"
      },
      {
        "id": "INE5674",
        "nome": "Atividades Complementares: Pesquisa",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Atividades Complementares Obrigatórias"
      },
      {
        "id": "INE5675",
        "nome": "Atividades Complementares: Extensão",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Atividades Complementares Obrigatórias"
      },
      {
        "id": "INE5676",
        "nome": "Atividades Complementares: Vivência Profissional",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Atividades Complementares Obrigatórias"
      },
      {
        "id": "INE5677",
        "nome": "Atividades Complementares: Voluntariado",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Atividades Complementares Obrigatórias"
      },
      {
        "id": "INE5671",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Atividades Complementares Optativas"
      },
      {
        "id": "INE5672",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "INE5671"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Atividades Complementares Optativas"
      },
      {
        "id": "INE5678",
        "nome": "Porgrama de Intercâmbio III",
        "cred": 0,
        "req": [
          [
            "INE5672"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Disciplinas de Atividades Complementares Optativas"
      }
    ]
  },
  "cco_2027": {
    "id": "cco_2027",
    "nome": "Ciências da Computação (currículo 2027.1)",
    "centro": "CTC",
    "codigoCurso": "208",
    "curriculo": "20271",
    "limites": {
      "cargaOptativas": 288,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 12,
      "aulasMax": 27,
      "fonteCargaOptativas": "padrao"
    },
    "regras": {
      "optativas": {
        "livre": "nao_informado"
      }
    },
    "disciplinas": [
      {
        "id": "INE5801",
        "nome": "Introdução à Ciência da Computação",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5802",
        "nome": "Introdução a Algoritmos e Programação Estruturada",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5803",
        "nome": "Fundamentos da Matemática Discreta para Computação",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5403"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5804",
        "nome": "Preparação para a Carreira em Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5428"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5805",
        "nome": "Iniciação à Extensão e a Pesquisa Acadêmica",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5806",
        "nome": "Algoritmos e Estruturas de Dados Lineares",
        "cred": 6,
        "req": [
          [
            "INE5802"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5807",
        "nome": "Circuitos Digitais",
        "cred": 4,
        "req": [
          [
            "INE5801"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "EEL5105"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5808",
        "nome": "Programação Orientada a Objetos",
        "cred": 6,
        "req": [
          [
            "INE5801",
            "INE5802"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5404"
          ],
          [
            "INE5605"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5809",
        "nome": "Ciência, Tecnologia e Sociedade",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5407"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3101"
          ],
          [
            "MTM5115"
          ],
          [
            "MTM5161"
          ],
          [
            "MTM5801"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5810",
        "nome": "Algoritmos e Estruturas de Dados Não- Lineares",
        "cred": 5,
        "req": [
          [
            "INE5806"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5811",
        "nome": "Laboratório de Programação",
        "cred": 4,
        "req": [
          [
            "INE5806",
            "INE5808"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5812",
        "nome": "Probabilidade e Estatística",
        "cred": 5,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5405"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5813",
        "nome": "Sistemas Digitais",
        "cred": 2,
        "req": [
          [
            "INE5807"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5406"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5814",
        "nome": "Laboratório de Sistemas Digitais",
        "cred": 2,
        "req": [
          [
            "INE5807"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5406"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3102"
          ],
          [
            "MTM5162"
          ],
          [
            "MTM5192"
          ],
          [
            "MTM5802"
          ],
          [
            "MTM7174"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5815",
        "nome": "Organização de Computadores",
        "cred": 5,
        "req": [
          [
            "INE5813"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5411"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5816",
        "nome": "Redes e Comunicação de Dados",
        "cred": 4,
        "req": [
          [
            "INE5810"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5817",
        "nome": "Engenharia de Software",
        "cred": 4,
        "req": [
          [
            "INE5808"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5417"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5818",
        "nome": "Teoria dos Grafos e Aplicações",
        "cred": 4,
        "req": [
          [
            "INE5803",
            "INE5810"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5819",
        "nome": "Banco de Dados",
        "cred": 4,
        "req": [
          [
            "INE5810"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5613"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "MTM3112"
          ],
          [
            "MTM5812"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5820",
        "nome": "Linguagens Formais e Modelos de Representação",
        "cred": 4,
        "req": [
          [
            "INE5802",
            "INE5803"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5421"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5821",
        "nome": "Análise e Projeto de Algoritmos",
        "cred": 4,
        "req": [
          [
            "INE5818"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5451"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5822",
        "nome": "Sistemas Operacionais",
        "cred": 6,
        "req": [
          [
            "INE5810",
            "INE5815"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5412",
            "INE5424"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5823",
        "nome": "Segurança em Computação",
        "cred": 4,
        "req": [
          [
            "INE5803",
            "INE5816"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5429"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5824",
        "nome": "Computação Numérica",
        "cred": 5,
        "req": [
          [
            "INE5802",
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5202"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5825",
        "nome": "Paradigmas de Programação",
        "cred": 4,
        "req": [
          [
            "INE5810"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5416"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5826",
        "nome": "Teoria da Computação",
        "cred": 4,
        "req": [
          [
            "INE5820"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5415"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5827",
        "nome": "Introdução à Inteligência Artificial",
        "cred": 4,
        "req": [
          [
            "INE5810"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5430"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5828",
        "nome": "Computação Gráfica",
        "cred": 4,
        "req": [
          [
            "INE5824"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5420"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5829",
        "nome": "Computação Distribuída",
        "cred": 4,
        "req": [
          [
            "INE5816",
            "INE5822"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5418"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5830",
        "nome": "Computação Paralela",
        "cred": 4,
        "req": [
          [
            "INE5816",
            "INE5822"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5831",
        "nome": "Interdisciplinaridade e Empreendedorismo para Computação (EXT 54h-a)",
        "cred": 4,
        "req": [
          [
            "INE5805"
          ]
        ],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5832",
        "nome": "Introdução à Pesquisa em Computação",
        "cred": 4,
        "req": [
          [
            "INE5805"
          ]
        ],
        "reqHoras": 2000,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5833",
        "nome": "Compiladores",
        "cred": 4,
        "req": [
          [
            "INE5810",
            "INE5820"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5426"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5835",
        "nome": "Computador e Sociedade (EXT 54h-a)",
        "cred": 5,
        "req": [
          [
            "INE5805",
            "INE5809"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5836",
        "nome": "TCC I",
        "cred": 8,
        "req": [
          [
            "INE5832"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5433"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5837",
        "nome": "TCC II",
        "cred": 8,
        "req": [
          [
            "INE5836"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5434"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "DIR5933",
        "nome": "Direitos Humanos",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "ECZ5102",
        "nome": "Conservação de Recursos Naturais",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "HST7202",
        "nome": "História da África ( PCC 12h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5600",
        "nome": "Bancos de Dados III",
        "cred": 2,
        "req": [
          [
            "INE5867"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5619",
        "nome": "Administração e Gerência de Redes de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5619"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5628",
        "nome": "Sistemas Multiagentes",
        "cred": 4,
        "req": [
          [
            "INE5827"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5646",
        "nome": "Programação para Web",
        "cred": 4,
        "req": [
          [
            "INE5816",
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5649",
        "nome": "Técnicas Estatísticas de Predição",
        "cred": 4,
        "req": [
          [
            "INE5812"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5653",
        "nome": "Introdução à Internacionalização e Localização de Software",
        "cred": 2,
        "req": [
          [
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5656",
        "nome": "Introdução à Lógica Simbólica",
        "cred": 2,
        "req": [
          [
            "INE5803"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5657",
        "nome": "Tecnologia da Informação e Governança",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5658",
        "nome": "Lógica Simbólica II",
        "cred": 2,
        "req": [
          [
            "INE5656"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5659",
        "nome": "Gestão Estratégica de Tecnologias, Informação e Comunicação",
        "cred": 4,
        "req": [
          [
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5680",
        "nome": "Segurança da Informação e de Redes",
        "cred": 4,
        "req": [
          [
            "INE5829"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5681",
        "nome": "Modelagem e Automação de Processos de Negócios",
        "cred": 4,
        "req": [
          [
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5834",
        "nome": "Atividades de Extensão 1 (EXT 36h-a)",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5838",
        "nome": "Atividades de Extensão 2 (EXT 252)",
        "cred": 14,
        "req": [
          [
            "INE5805",
            "INE5834"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5839",
        "nome": "Modelagem e Simulação Discreta de Sistemas (EXT - 36h-a)",
        "cred": 6,
        "req": [
          [
            "INE5812"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5840",
        "nome": "Modelagem e Simulação de Sistemas Cyber-Físicos (EXT 36h-a)",
        "cred": 6,
        "req": [
          [
            "INE5824",
            "INE5839"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5841",
        "nome": "Avaliação de Desempenho e Planejamento da Capacidade (EXT 36h-a)",
        "cred": 6,
        "req": [
          [
            "INE5839"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5842",
        "nome": "Projetos em Ciência de Dados (EXT 18h-a)",
        "cred": 4,
        "req": [
          [
            "INE5868"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5843",
        "nome": "Desenvolvimento para Dispositivos Móveis (EXT 36h-a)",
        "cred": 6,
        "req": [
          [
            "INE5808",
            "INE5819"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5844",
        "nome": "Programação de Sistemas Embarcados Microcontroladores (EXT 36h-a)",
        "cred": 6,
        "req": [
          [
            "INE5822"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5845",
        "nome": "Introdução à Informática em Educação (EXT 54h-a)",
        "cred": 5,
        "req": [
          [
            "INE5805",
            "INE5809"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5846",
        "nome": "Visão Computacional",
        "cred": 4,
        "req": [
          [
            "INE5802",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5847",
        "nome": "Processo de Desenvolvimento de Sistemas de Deep Learning",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5848",
        "nome": "Tolerância a Falhas em Hardware e Software",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5849",
        "nome": "Programação Ciente de Hardware",
        "cred": 2,
        "req": [
          [
            "INE5815"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5850",
        "nome": "Arquitetura de Computadores I",
        "cred": 2,
        "req": [
          [
            "INE5815"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5851",
        "nome": "Arquitetura de Computadores II",
        "cred": 2,
        "req": [
          [
            "INE5815"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5852",
        "nome": "Autonomous Embedded Systems I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5853",
        "nome": "Autonomous Embedded Systems II",
        "cred": 2,
        "req": [
          [
            "INE5852"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5854",
        "nome": "Sistemas Embarcados",
        "cred": 3,
        "req": [
          [
            "INE5813",
            "INE5822"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5855",
        "nome": "Desenvolvimento Ágil de Sistemas",
        "cred": 3,
        "req": [
          [
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5856",
        "nome": "Programação Competitiva I",
        "cred": 4,
        "req": [
          [
            "INE5802",
            "INE5803"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5857",
        "nome": "Programação Competitiva II",
        "cred": 4,
        "req": [
          [
            "INE5820",
            "INE5821",
            "INE5856",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5858",
        "nome": "Programação Matemática",
        "cred": 4,
        "req": [
          [
            "INE5806",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5859",
        "nome": "Buscas Heurísticas",
        "cred": 4,
        "req": [
          [
            "INE5821"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5860",
        "nome": "Laboratório de Otimização Combinatória",
        "cred": 4,
        "req": [
          [
            "INE5858"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5861",
        "nome": "Algoritmos de Aproximação",
        "cred": 4,
        "req": [
          [
            "INE5821"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5862",
        "nome": "Concepções de Circuitos Integrados",
        "cred": 4,
        "req": [
          [
            "INE5813"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5863",
        "nome": "Electronic Design Automation (Automação do Projeto Eletrônico)",
        "cred": 4,
        "req": [
          [
            "INE5813",
            "INE5821"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5864",
        "nome": "Projeto e Verificação de Sistemas Digitais Complexos",
        "cred": 4,
        "req": [
          [
            "INE5813",
            "INE5814"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5865",
        "nome": "Codificação de Vídeo",
        "cred": 4,
        "req": [
          [
            "INE5810"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5866",
        "nome": "Planejamento e Gerência de Projetos",
        "cred": 4,
        "req": [
          [
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5867",
        "nome": "Banco de Dados II",
        "cred": 4,
        "req": [
          [
            "INE5819"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5868",
        "nome": "Aprendizado de Máquina",
        "cred": 4,
        "req": [
          [
            "INE5812",
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5869",
        "nome": "Engenharia de Usabilidade",
        "cred": 4,
        "req": [
          [
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5870",
        "nome": "Semântica e Recuperação da Informação",
        "cred": 2,
        "req": [
          [
            "INE5819"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5871",
        "nome": "Robótica Móvel e Adaptativa",
        "cred": 4,
        "req": [
          [
            "INE5801",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5872",
        "nome": "Computação Biológica I",
        "cred": 4,
        "req": [
          [
            "INE5824"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5873",
        "nome": "Bioinformática",
        "cred": 4,
        "req": [
          [
            "INE5806"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5874",
        "nome": "Industrial and Vehicular Networks",
        "cred": 4,
        "req": [
          [
            "INE5816"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5875",
        "nome": "Introdução à Computação Quântica",
        "cred": 4,
        "req": [
          [
            "INE5813",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5876",
        "nome": "Modelos de Máquinas Quânticas",
        "cred": 4,
        "req": [
          [
            "INE5826"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5877",
        "nome": "Tópicos Especiais em Computação Paralela",
        "cred": 2,
        "req": [
          [
            "INE5829"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5878",
        "nome": "Desenvolvimento Orientado a Computadores",
        "cred": 4,
        "req": [
          [
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5879",
        "nome": "Testes de Software",
        "cred": 4,
        "req": [
          [
            "INE5817"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5880",
        "nome": "Tópicos Especiais e Computação I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5881",
        "nome": "Tópicos Especiais em Computação 2",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5882",
        "nome": "Tópicos Especiais em Computação 3",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5883",
        "nome": "Tópicos Especiais em Computação 4",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5884",
        "nome": "Programa de Intercâmbio 1",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5885",
        "nome": "Programa de Intercâmbio 2",
        "cred": 0,
        "req": [
          [
            "INE5884"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5886",
        "nome": "Criatividade Computacional",
        "cred": 4,
        "req": [
          [
            "INE5827"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5887",
        "nome": "Estágio Supervisionado 1 (Opt. Extracurricular)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5888",
        "nome": "Estágio Supervisionado 2 (Opt. Extracurricular)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5889",
        "nome": "Atividades Complementares",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5890",
        "nome": "Tecnologias Blockchain e Criptomoedas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5458"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "PSI5910",
        "nome": "Temas em psicologia: Orientação e Planejamento de Carreira",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      }
    ]
  },
  "civil_2027": {
    "id": "civil_2027",
    "nome": "Engenharia Civil (currículo 2027.1)",
    "centro": "CTC",
    "codigoCurso": "201",
    "curriculo": "20271",
    "limites": {
      "cargaOptativas": 288,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 16,
      "aulasMax": 30,
      "fonteCargaOptativas": "padrao"
    },
    "regras": {
      "optativas": {
        "livre": "nao_informado"
      }
    },
    "disciplinas": [
      {
        "id": "ECV2101",
        "nome": "Introdução à Engenharia Civil",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5213",
        "nome": "Representação Gráfica Espacial",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGR5604",
        "nome": "Desenho Técnico I",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "FSC5101",
        "nome": "Física I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "MTM3110",
        "nome": "Cálculo 1",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5125",
        "nome": "Química Geral Experimental A",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "QMC5138",
        "nome": "Química Geral",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "ECV2201",
        "nome": "Introdução à Mecânica das Estruturas",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ECV2202",
        "nome": "Topografia I",
        "cred": 3,
        "req": [
          [
            "EGR5213",
            "EGR5604"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5002",
        "nome": "Física II",
        "cred": 4,
        "req": [
          [
            "FSC5101",
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "FSC5122",
        "nome": "Física Experimental I",
        "cred": 3,
        "req": [
          [
            "FSC5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5201",
        "nome": "Introdução à Ciência da Computação",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3120",
        "nome": "Cálculo 2",
        "cred": 4,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "MTM3121",
        "nome": "Álgebra Linear",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "ARQ5115",
        "nome": "Arquitetura I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2301",
        "nome": "Ciências e Engenharia de Materiais para a Engenharia Civil",
        "cred": 3,
        "req": [
          [
            "QMC5125",
            "QMC5138"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2302",
        "nome": "Estática para Engenharia Civil",
        "cred": 4,
        "req": [
          [
            "ECV2201",
            "FSC5101",
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2303",
        "nome": "Geologia de Engenharia",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2304",
        "nome": "Topografia II",
        "cred": 2,
        "req": [
          [
            "ECV2202"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EMC5425",
        "nome": "Fenômenos de Transportes",
        "cred": 4,
        "req": [
          [
            "FSC5002"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5108",
        "nome": "Estatística e Probabilidade para Ciências Exatas",
        "cred": 3,
        "req": [
          [
            "MTM3110"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "MTM3131",
        "nome": "Equações Diferenciais Ordinárias",
        "cred": 4,
        "req": [
          [
            "MTM3120",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "ECV2401",
        "nome": "Análise Estrutural I",
        "cred": 3,
        "req": [
          [
            "ECV2302"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV2402",
        "nome": "Geoprocessamento",
        "cred": 4,
        "req": [
          [
            "ECV2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV2403",
        "nome": "Materiais de Construção I",
        "cred": 3,
        "req": [
          [
            "ECV2301",
            "ECV2303"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV2404",
        "nome": "Mecânica dos Sólidos I",
        "cred": 4,
        "req": [
          [
            "ECV2302"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ECV2405",
        "nome": "Sistemas de Transporte",
        "cred": 3,
        "req": [
          [
            "ECV2304"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ENS5101",
        "nome": "Hidráulica",
        "cred": 5,
        "req": [
          [
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "MTM3103",
        "nome": "Cálculo 3",
        "cred": 4,
        "req": [
          [
            "MTM3120"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "ARQ5515",
        "nome": "Urbanismo",
        "cred": 3,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2501",
        "nome": "Ações e Segurança nas Estruturas",
        "cred": 2,
        "req": [
          [
            "ECV2401",
            "INE5108"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2502",
        "nome": "Estradas I",
        "cred": 3,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2503",
        "nome": "Física das Construções",
        "cred": 3,
        "req": [
          [
            "EMC5425",
            "FSC5122"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2504",
        "nome": "Materiais de Construção II",
        "cred": 3,
        "req": [
          [
            "ECV2403"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2505",
        "nome": "Mecânica dos Sólidos II",
        "cred": 4,
        "req": [
          [
            "ECV2401",
            "ECV2404"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2506",
        "nome": "Mecânica dos Solos I",
        "cred": 3,
        "req": [
          [
            "ECV2303",
            "EMC5425"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5202",
        "nome": "Cálculo Numérico em Computadores",
        "cred": 4,
        "req": [
          [
            "INE5201",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "ECV2601",
        "nome": "Análise Estrutural II",
        "cred": 2,
        "req": [
          [
            "ECV2401",
            "ECV2505",
            "MTM3121"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2602",
        "nome": "Concreto Armado I",
        "cred": 3,
        "req": [
          [
            "ECV2401",
            "ECV2404",
            "ECV2501"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2603",
        "nome": "Engenharia de Tráfego",
        "cred": 3,
        "req": [
          [
            "ECV2405"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2604",
        "nome": "Instalações Prediais I",
        "cred": 3,
        "req": [
          [
            "ARQ5115",
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2605",
        "nome": "Mecânica dos Solos II",
        "cred": 4,
        "req": [
          [
            "ECV2404",
            "ECV2506"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2606",
        "nome": "Técnicas de Construção I",
        "cred": 3,
        "req": [
          [
            "ARQ5115",
            "ECV2403",
            "ECV2504"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2607",
        "nome": "Técnicas de Construção II",
        "cred": 3,
        "req": [
          [
            "ARQ5115",
            "ECV2403",
            "ECV2504"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ENS5102",
        "nome": "Hidrologia",
        "cred": 4,
        "req": [
          [
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "ECV2701",
        "nome": "Concreto Armado II",
        "cred": 3,
        "req": [
          [
            "ECV2602",
            "MTM3103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2702",
        "nome": "Estradas II",
        "cred": 2,
        "req": [
          [
            "ECV2502",
            "ECV2605",
            "ENS5102"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2703",
        "nome": "Estruturas Metálicas e de Madeira",
        "cred": 4,
        "req": [
          [
            "ECV2501",
            "ECV2504",
            "ECV2601"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2704",
        "nome": "Expressão Oral e Escrita",
        "cred": 3,
        "req": [
          [
            "ECV2101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2705",
        "nome": "Fundações",
        "cred": 3,
        "req": [
          [
            "ECV2605",
            "ECV2606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2706",
        "nome": "Instalações Prediais II",
        "cred": 2,
        "req": [
          [
            "ARQ5115",
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2707",
        "nome": "Planejamento Econômico e Financeiro",
        "cred": 3,
        "req": [
          [
            "ECV2502",
            "ECV2606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ENS5106",
        "nome": "Saneamento",
        "cred": 4,
        "req": [
          [
            "ENS5101"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "ECV2801",
        "nome": "Orçamento de Obras",
        "cred": 3,
        "req": [
          [
            "ECV2606",
            "ECV2607"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ECV2802",
        "nome": "Pavimentação",
        "cred": 4,
        "req": [
          [
            "ECV2702"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ECV2803",
        "nome": "Planejamento de Obras",
        "cred": 3,
        "req": [
          [
            "ECV2606",
            "ECV2607"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "ECV2901",
        "nome": "Legislação e Segurança do Trabalho",
        "cred": 3,
        "req": [
          [
            "ECV2606",
            "ECV2607"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ECV2902",
        "nome": "Obras de Engenharia e Impacto Ambiental",
        "cred": 2,
        "req": [
          [
            "ECV2402"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ECV2903",
        "nome": "TCC: Projeto Integrador I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ECV2001",
        "nome": "Estágio Profissionalizante Supervisionado",
        "cred": 12,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "ECV2002",
        "nome": "TCC: Projeto Integrador II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 10,
        "rol": null
      },
      {
        "id": "ECV2811",
        "nome": "Construção Pré-Fabricada",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "ECV2812",
        "nome": "Ferramentas Computacionais Aplicadas à Engenharia Civil",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "ECV2813",
        "nome": "Gerenciamento da Construção",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "ECV2814",
        "nome": "Instalações Prediais Especiais",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "ECV2911",
        "nome": "Materiais não Convencionais Sustentáveis",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "ECV2912",
        "nome": "Patologia das Construções",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "ECV2913",
        "nome": "Sustentabilidade em Edificações",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "ECV2914",
        "nome": "Tecnologia de Concretos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      }
    ]
  },
  "sin_2027": {
    "id": "sin_2027",
    "nome": "Sistemas de Informação (noturno, currículo 2027.1)",
    "centro": "CTC",
    "codigoCurso": "238",
    "curriculo": "20271",
    "limites": {
      "cargaOptativas": 288,
      "horasEstagio": 324,
      "horasTCC": 126,
      "aulasMin": 19,
      "aulasMax": 27,
      "fonteCargaOptativas": "padrao"
    },
    "regras": {
      "optativas": {
        "livre": "nao_informado"
      }
    },
    "disciplinas": [
      {
        "id": "CAD5240",
        "nome": "Aspectos Comportamentais do Empreendedor",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "EGC5039",
        "nome": "Teoria Geral dos Sistemas (EXT 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5601",
        "nome": "Fundamentos Matemáticos da Informática",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5403"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5602",
        "nome": "Introdução à Informática",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "INE5603",
        "nome": "Introdução à Programação Orientada a Objetos",
        "cred": 6,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5382"
          ],
          [
            "INE5402"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 1,
        "rol": null
      },
      {
        "id": "CAD5103",
        "nome": "Administração I",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CAD7001"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EGC5040",
        "nome": "Marketing Pessoal e Empreendedorismo (EXT 18h-a)",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5605",
        "nome": "Desenvolvimento de Sistemas Orientados a Objetos I",
        "cred": 6,
        "req": [
          [
            "INE5603"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5383"
          ],
          [
            "INE5404"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5606",
        "nome": "Probabilidade e Estatística",
        "cred": 4,
        "req": [
          [
            "INE5601"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5111"
          ],
          [
            "INE5405"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "INE5607",
        "nome": "Organização e Arquitetura de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5602",
            "INE5603"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5411"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 2,
        "rol": null
      },
      {
        "id": "EGC5041",
        "nome": "Geração de Ideias e Criatividade em Informática (EXT 36h-a)",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "EPS7076",
        "nome": "Gestão Econômica e de Investimentos",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5609",
        "nome": "Estruturas de Dados",
        "cred": 6,
        "req": [
          [
            "INE5605"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5384"
          ],
          [
            "INE5408"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5646",
        "nome": "Programação para Web",
        "cred": 4,
        "req": [
          [
            "INE5605"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5649",
        "nome": "Técnicas Estatísticas de Predição",
        "cred": 4,
        "req": [
          [
            "INE5606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5618"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 3,
        "rol": null
      },
      {
        "id": "INE5608",
        "nome": "Análise e Projeto de Sistemas",
        "cred": 4,
        "req": [
          [
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5417"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5611",
        "nome": "Sistemas Operacionais",
        "cred": 4,
        "req": [
          [
            "INE5607",
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5613",
        "nome": "Bancos de Dados I",
        "cred": 4,
        "req": [
          [
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5423"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5659",
        "nome": "Gestão Estratégica de Tecnologias, Informação e Comunicação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5655"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5670",
        "nome": "Desenvolvimento de Sistemas Móveis e Embarcados",
        "cred": 4,
        "req": [
          [
            "INE5646"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5612"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 4,
        "rol": null
      },
      {
        "id": "INE5614",
        "nome": "Engenharia de Software",
        "cred": 4,
        "req": [
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5419"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5615",
        "nome": "Redes de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5611"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5616",
        "nome": "Bancos de Dados II",
        "cred": 4,
        "req": [
          [
            "INE5613"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5432"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5645",
        "nome": "Programação Paralela e Distribuída",
        "cred": 4,
        "req": [
          [
            "INE5611"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5681",
        "nome": "Modelagem e Automação de Processos de Negócios",
        "cred": 4,
        "req": [
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 5,
        "rol": null
      },
      {
        "id": "INE5600",
        "nome": "Bancos de Dados III",
        "cred": 2,
        "req": [
          [
            "INE5616"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5623"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5619",
        "nome": "Administração e Gerência de Redes de Computadores",
        "cred": 4,
        "req": [
          [
            "INE5615"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5622",
        "nome": "Introdução a Compiladores",
        "cred": 4,
        "req": [
          [
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5624",
        "nome": "Engenharia de Usabilidade",
        "cred": 4,
        "req": [
          [
            "INE5614",
            "INE5670"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5688",
        "nome": "Informática e Sociedade (EXT 18h-a)",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5689",
        "nome": "Computação Distribuída (EXT 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 6,
        "rol": null
      },
      {
        "id": "INE5617",
        "nome": "Gerência de Projetos",
        "cred": 4,
        "req": [
          [
            "INE5614"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5427"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5638",
        "nome": "Introdução a Projetos",
        "cred": 1,
        "req": [
          [
            "INE5614"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5453"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5664",
        "nome": "Aprendizado de Máquina",
        "cred": 4,
        "req": [
          [
            "INE5405"
          ],
          [
            "INE5606"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5680",
        "nome": "Segurança da Informação e de Redes",
        "cred": 4,
        "req": [
          [
            "INE5615",
            "INE5645"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5429"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "INE5690",
        "nome": "Sistemas Inteligentes (EXT 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 7,
        "rol": null
      },
      {
        "id": "EGC5010",
        "nome": "Plano de Negócios em Informática",
        "cred": 2,
        "req": [
          [
            "CAD5103",
            "CAD5240"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5629"
          ]
        ],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5631",
        "nome": "Projetos I",
        "cred": 8,
        "req": [
          [
            "INE5617",
            "INE5638"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5691",
        "nome": "Projeto em Ciência de Dados (EXT 36h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 8,
        "rol": null
      },
      {
        "id": "INE5660",
        "nome": "Projetos II",
        "cred": 13,
        "req": [
          [
            "INE5631"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "obrigatoria",
        "fase": 9,
        "rol": null
      },
      {
        "id": "ANT7003",
        "nome": "Relações Inter-étnicas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "CAD5106",
        "nome": "Teoria Geral da Administração",
        "cred": 4,
        "req": [
          [
            "CAD5103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "CAD5213",
        "nome": "Organização, Sistemas e Métodos",
        "cred": 4,
        "req": [
          [
            "CAD5103"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "CAD7213"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "CAD5241",
        "nome": "Recursos Humanos em Informática",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "CAD8051",
        "nome": "Direitos Humanos nas Organizações",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "DAS5319",
        "nome": "Integração de Sistemas Industriais e Empresariais",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5001",
        "nome": "Fundamentos de Gestão do Conhecimento",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5003",
        "nome": "Fundamentos de Engenharia do Conhecimento",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5008",
        "nome": "Qualidade da Informação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5647"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5011",
        "nome": "Web Semântica, Ontologias e Sistemas de Informação",
        "cred": 4,
        "req": [
          [
            "INE5611"
          ],
          [
            "INE5670"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5650"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5016",
        "nome": "Planejamento de Sistemas de Informação e Conhecimento",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5017",
        "nome": "Comércio Eletrônico",
        "cred": 4,
        "req": [
          [
            "INE5625"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5641"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5018",
        "nome": "Introdução a Gestão da Inovação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5028",
        "nome": "Habitats de Inovação",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5029",
        "nome": "Gestão da Sustentabilidade",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EGC5038",
        "nome": "Governança da Informação e Conhecimento",
        "cred": 4,
        "req": [
          [
            "EGC5015"
          ]
        ],
        "reqHoras": 500,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "EPS7052",
        "nome": "Tópicos Especiais em Engenharia Organizacional",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5376",
        "nome": "Tópicos Especiais em Software Aplicativo I",
        "cred": 2,
        "req": [
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5413",
        "nome": "Grafos",
        "cred": 4,
        "req": [
          [
            "INE5601",
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5312"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5454",
        "nome": "Tópicos Especiais em Gerência de Dados",
        "cred": 4,
        "req": [
          [
            "INE5613"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5455",
        "nome": "Testes de Software",
        "cred": 4,
        "req": [
          [
            "INE5417"
          ],
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5458",
        "nome": "Tecnologias Blockchain e Criptomoedas",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5628",
        "nome": "Sistemas Multiagentes",
        "cred": 4,
        "req": [
          [
            "INE5625"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5636",
        "nome": "Paradigmas de Programação",
        "cred": 4,
        "req": [
          [
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5416"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5639",
        "nome": "Sistemas Multimídia",
        "cred": 4,
        "req": [
          [
            "INE5615"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [
          [
            "INE5431"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5640",
        "nome": "Computação Móvel",
        "cred": 4,
        "req": [
          [
            "INE5625"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5642",
        "nome": "Gerência de Redes de Telecomunicações",
        "cred": 4,
        "req": [
          [
            "INE5619"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5648",
        "nome": "Gerenciamento do Relacionamento com o Cliente",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5653",
        "nome": "Introdução à Internacionalização e Localização de Software",
        "cred": 2,
        "req": [
          [
            "INE5614"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5656",
        "nome": "Introdução à Lógica Simbólica",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5657",
        "nome": "Tecnologia da Informação e Governança",
        "cred": 4,
        "req": [
          [
            "INE5617"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5658",
        "nome": "Lógica Simbólica II",
        "cred": 2,
        "req": [
          [
            "INE5656"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5661",
        "nome": "Tópicos Avançados em Sistemas de Informação I",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5662",
        "nome": "Tópicos Avançados em Sistemas de Informação II",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5671",
        "nome": "Programa de Intercâmbio I",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5672",
        "nome": "Programa de Intercâmbio II",
        "cred": 0,
        "req": [
          [
            "INE5671"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5673",
        "nome": "Atividades Complementares: Ensino",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5674",
        "nome": "Atividades Complementares: Pesquisa",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5675",
        "nome": "Atividades Complementares: Extensão",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5676",
        "nome": "Atividades Complementares: Vivência Profissional",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5677",
        "nome": "Atividades Complementares: Voluntariado",
        "cred": 0,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5678",
        "nome": "Porgrama de Intercâmbio III",
        "cred": 0,
        "req": [
          [
            "INE5672"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5682",
        "nome": "Desenvolvimento Orientado a Componentes com UML",
        "cred": 4,
        "req": [
          [
            "INE5608"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5683",
        "nome": "Introdução à Pesquisa Operacional",
        "cred": 4,
        "req": [
          [
            "INE5403",
            "INE5408"
          ],
          [
            "INE5403",
            "INE5609"
          ],
          [
            "INE5601",
            "INE5408"
          ],
          [
            "INE5601",
            "INE5609"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5684",
        "nome": "Tópicos Especiais em Modelagem Estatística",
        "cred": 4,
        "req": [
          [
            "INE5649"
          ]
        ],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5685",
        "nome": "Teoria dos Conjuntos",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "INE5686",
        "nome": "Metodologia Científica",
        "cred": 3,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "LSB7244",
        "nome": "Língua Brasileira de Sinais - Libras I (PCC 18h-a)",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [
          [
            "LSB7904"
          ]
        ],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "PSI5910",
        "nome": "Temas em psicologia: Orientação e Planejamento de Carreira",
        "cred": 2,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      },
      {
        "id": "PSI7002",
        "nome": "Psicologia Organizacional",
        "cred": 4,
        "req": [],
        "reqHoras": 0,
        "equivalentes": [],
        "tipo": "optativa",
        "fase": 0,
        "rol": "Outras"
      }
    ]
  }
};
