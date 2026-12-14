// --- ARQUIVO: src/rastreio.js ---
// Eventos próprios do PostHog (#25): os momentos do funil, em vez de deduzir
// tudo dos cliques capturados automaticamente.
//
// Regras:
// - Nenhum dado pessoal: só contagens e o código do curso. Nunca códigos de
//   matérias do histórico ou do plano.
// - Sem import: o cliente (posthog) é conectado pelo index.js. Sem cliente
//   (sem chave do PostHog, nos links de teste da Vercel e nos testes), os
//   eventos são descartados sem erro.
// - Lógica pura e testável no node: scripts/teste_rastreio.js.

export const EVENTOS = {
  CURSO_ESCOLHIDO: "curso_escolhido", // trocou o curso no seletor
  ABA_ABERTA: "aba_aberta", // qualquer troca de aba (menu, botões de próximo passo)
  HISTORICO_MARCADO: "historico_marcado", // parou de marcar o histórico
  SUGESTAO_USADA: "sugestao_usada", // clicou em "sugerir matérias" e recebeu o resultado (origem: planejar ou grade)
  SUGESTAO_MANTIDA: "sugestao_mantida", // Grade: tocou em "Manter" numa sugerida (entrou no plano)
  PLANO_CONFIRMADO: "plano_confirmado", // parou de mexer na lista do semestre
  GRADE_MONTADA: "grade_montada", // grade calculada com turmas reais
  PDF_BAIXADO: "pdf_baixado",
  TXT_BAIXADO: "txt_baixado",
  CURRICULO_PEDIDO: "curriculo_pedido", // clicou em "pedir o meu currículo por e-mail"
  HISTORICO_IMPORTADO: "historico_importado", // marcou o histórico pelo PDF do CAGR (só contagens)
  HISTORICO_IMPORTACAO_ERRO: "historico_importacao_erro", // o PDF não deu certo (qual erro)
  FASE_INTEIRA: "fase_marcada_inteira", // botão "marcar/desmarcar a fase inteira" no Histórico
  OPTATIVA_MARCADA: "optativa_marcada", // cartão de optativas: origem lista | equivalente | outro_curso | manual | pos
  FALTA_ABERTA: "falta_aberta",
  OPTATIVAS_ABERTAS: "optativas_abertas", // abriu o painel da faixa "Falta para se formar" (em qual aba)
  OPTATIVA_PLANEJADA: "optativa_planejada", // pôs uma optativa no plano pela gaveta do Planejar (origem: lista | sugerida | busca | outro_curso)
  TRANCADA_EXPLICADA: "trancada_explicada", // tocou numa matéria trancada no Planejar (motivo: horas | materias | ambos)
  CONFLITOS_MOSTRADOS: "conflitos_mostrados", // Grade: tocou em "Mostrar só os conflitos" (quantos conflitos)
  OUTRA_TURMA_USADA: "outra_turma_usada", // Grade: usou a turma sugerida para resolver um conflito
  CONFLITO_RESOLVIDO: "conflito_resolvido", // Grade: o modo "só os conflitos" terminou sem nenhum conflito
  COMPROMISSO_CRIADO: "compromisso_criado", // Grade: criou um compromisso fixo (quantos tem agora)
  COMBINACAO_FAVORITADA: "combinacao_favoritada", // Grade: tocou na estrela (favoritou ou tirou; quantas favoritas, quantas combinações)
  FAVORITAS_VISTAS: "favoritas_vistas", // Grade: tocou em "Ver só as favoritas" (quantas favoritas, quantas combinações)
  PREFERENCIAS_HORARIO: "preferencias_horario", // Grade: fechou a janela das preferências de horário (quantas marcadas, quantos horários a evitar, quantas combinações respeitam)
  CONFLITO_DEIXADA: "conflito_deixada", // Grade (11/12/2026): tocou em "Deixar X para depois" no modo conflitos (quantas saíram)
  MATERIA_TROCADA: "materia_trocada", // Grade: confirmou o "Trocar de matéria" de um conflito (quantas saem/entram, créditos)
  RELATORIO_BLOQUEADO: "relatorio_bloqueado", // Relatório: abriu com a grade em conflito (quantos conflitos)
  RELATORIO_MESMO_ASSIM: "relatorio_mesmo_assim", // Relatório: tocou em "Gerar mesmo assim" com a grade em conflito
  DADOS_APAGADOS: "dados_apagados", // apagou o curso: "Recomeçar do zero" no Início (origem: inicio) ou "Limpar dados" no Relatório (origem: relatorio)
};

// Nomes das abas como aparecem no site (o `mode` interno do App.js é outro)
export const NOME_ABA = {
  detalhes: "inicio",
  historico: "historico",
  planejamento: "planejar",
  grade: "grade",
  relatorio: "relatorio",
};

// Eventos de "parou de mexer": marcar o histórico são dezenas de cliques. Um
// evento por clique seria ruído, então o evento sai ESPERA_MS depois do
// último clique (e sai na hora se a pessoa fechar ou trocar de aba do navegador).
export const ESPERA_MS = 4000;

// Endereços do site oficial. O www.plangrad.com.br é o principal; os outros dois
// redirecionam para ele (na Vercel), mas continuam aqui por segurança.
export const ENDERECOS_OFICIAIS = ["www.plangrad.com.br", "plangrad.com.br", "plangrad.vercel.app"];

// Ambiente do site, enviado em todo evento para separar o uso real dos testes.
export function ambienteDe(hostname) {
  if (ENDERECOS_OFICIAIS.includes(hostname)) return "producao";
  if (!hostname || hostname === "localhost" || hostname === "127.0.0.1") return "local";
  return "teste"; // links de teste da Vercel e qualquer outro endereço
}

// ?interno=1 marca este navegador como do Gabriel ou de teste (fica salvo nele);
// ?interno=0 desmarca. Sem o parâmetro: null (não mexe).
export function internoDaUrl(search) {
  const m = /[?&]interno=([01])(?:&|$)/.exec(search || "");
  return m ? m[1] === "1" : null;
}

export function criarRastreador({ agendar = setTimeout, cancelar = clearTimeout } = {}) {
  let cliente = null;
  let debug = false;
  const pendentes = new Map(); // evento -> { id, props }

  const enviar = (evento, props) => {
    // eslint-disable-next-line no-console
    if (debug) console.info("[PlanGrad evento]", evento, props);
    if (cliente) cliente.capture(evento, props);
  };

  return {
    // Liga o PostHog e grava as propriedades que vão em todo evento
    conectar(c, { hostname, search } = {}) {
      cliente = c;
      const props = { ambiente: ambienteDe(hostname) };
      const interno = internoDaUrl(search);
      if (interno === true) props.interno = true;
      c.register(props);
      if (interno === false) c.unregister("interno");
    },

    // Escreve cada evento no console do navegador (para conferir sem o PostHog)
    ativarDebug(ligado) {
      debug = !!ligado;
    },

    // Curso ativo: vai em todo evento seguinte, inclusive nos automáticos
    definirCurso(curso) {
      if (cliente) cliente.register({ curso });
    },

    registrar(evento, props = {}) {
      enviar(evento, props);
    },

    // Reagenda: só a última chamada dentro de `ms` é enviada
    registrarQuandoParar(evento, props, ms = ESPERA_MS) {
      const anterior = pendentes.get(evento);
      if (anterior) cancelar(anterior.id);
      const id = agendar(() => {
        pendentes.delete(evento);
        enviar(evento, props);
      }, ms);
      pendentes.set(evento, { id, props });
    },

    // Cancela um evento agendado (ex.: a pessoa desmarcou tudo)
    descartar(evento) {
      const p = pendentes.get(evento);
      if (p) cancelar(p.id);
      pendentes.delete(evento);
    },

    // Envia já tudo que está agendado (troca de curso, aba do navegador escondida)
    descarregar() {
      for (const [evento, { id, props }] of pendentes) {
        cancelar(id);
        enviar(evento, props);
      }
      pendentes.clear();
    },

    // Nomes dos eventos agendados (usado nos testes)
    agendados() {
      return [...pendentes.keys()];
    },
  };
}

// Instância única usada pelo app
export const rastreio = criarRastreador();
