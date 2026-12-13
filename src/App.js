// --- ARQUIVO: src/App.js ---
import React, { useState, useMemo, useEffect, useRef } from "react";
import "./styles.css";
// Importando os dados do arquivo separado (database.js)
import { CURSOS } from "./database";
import GradeHoraria from "./Grade";
import Relatorio from "./Relatorio";
import { useIsMobile } from "./useMedia";
import {
  espCredDoCurso,
  extrairTurmas,
  faseEstimada,
  formatoMatrufscValido,
  inferirSemestreCampus,
  montarMotivo,
  pontuar,
  ranquearDisponiveis,
} from "./sugestao";
import { baseDaGrade, materiaParaMotor, montarSugestao, naoCabeNaGrade, textoImpede, textoNaoCabe, textoSobrecarga } from "./motorSugestao";
import { EVENTOS, NOME_ABA, rastreio } from "./rastreio";
import { useEventoAoParar } from "./useRastreio";
import Cabecalho from "./Cabecalho";
import Inicio, { PaginaSemCurso } from "./Inicio";
import { formatarCurriculo, itemDaChave, lerEscolhaSalva, salvarEscolha } from "./cursos";
import { useImportacao, ZonaImportar, PainelImportacao } from "./ImportarHistorico";
import { juntarFeitas } from "./importacao";
import MarcarFase from "./MarcarFase";
import { CartaoOptativas, GavetaOptativas, OutrosRequisitos, QuadroOptativas } from "./CartoesHistorico";
import { cargaTipica, classificarOptativas, contarOptativas, lerLivres, regraOptativas } from "./optativas";
import { linhasResumo, oQueFalta } from "./falta";
import { FaixaFalta } from "./OQueFalta";
import {
  alternarFeita,
  analisarCurriculo,
  avaliarFeitas,
  codigosParaDesmarcar,
  creditosCumpridos,
  planoSemGemeas,
  rotuloEquivalente,
  equivalentesComTurma,
} from "./equivalencias";
import { EtiquetaEquivalente, EtiquetaNaoPrecisa, GrupoEstagio } from "./MarcasEquivalencia";
import { ExplicaTrancada, SeloHoras } from "./ExplicaTrancada";
import { faltaDeHoras, horasDeCurso, porQueTrancada, textoRodapeHoras } from "./porQueTrancada";
import { CartaoOptativasPlanejar, useTurmasDoSemestre } from "./OptativasPlanejar";
import { AvisoMaximo } from "./AvisoMaximo";
import { contagemComPlano, situacaoDasOptativas } from "./planoOptativas";
import { semestresAteFormar } from "./formatura";
import { TopoPlanejar, FasesCelular, FolhaMateria, RodapePlano, FolhaPlano } from "./PlanejarCelular";

const FASES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// --- COMPONENTES DE ONBOARDING / NAVEGAÇÃO GUIADA ---
// Faixa de introdução no topo de cada aba (cor = cor da aba). Texto curto,
// explicando em uma frase o que fazer ali. Definidos no módulo (fora do
// Planejador) para reuso; Grade.js e Relatorio.js replicam o padrão localmente
// para não criar import circular.
function IntroAba({ cor, children, estilo }) {
  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto 16px auto",
        background: "white",
        borderLeft: `4px solid ${cor}`,
        borderRadius: "6px",
        padding: "10px 16px",
        fontSize: "0.9rem",
        color: "#374151",
        lineHeight: "1.5",
        ...estilo,
      }}
    >
      {children}
    </div>
  );
}

// Botão "próximo passo" centralizado (cor de fundo = cor da aba de destino)
function BotaoProxima({ cor, onClick, children }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "0 0 14px 0" }}>
      <button
        onClick={onClick}
        style={{
          background: cor,
          color: "white",
          border: "none",
          padding: "14px 28px",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          fontSize: "0.95rem",
        }}
      >
        {children}
      </button>
    </div>
  );
}

// --- COMPONENTE DO PLANEJADOR ---
function Planejador({
  cursoKey,
  cursoNome,
  curriculo,
  db: dbCompleto,
  limites,
  regras,
  espCred,
  escolha,
  abaInicial,
  onConfirmarCurso,
  onImportar,
  feitasDe,
}) {
  // Importar o histórico pelo PDF do CAGR (atalho opcional na aba Histórico)
  const importacao = useImportacao({ cursoAtual: cursoKey, feitasDe, onAplicar: onImportar });
  // Equivalências (src/equivalencias.js): `db` é o currículo como a tela mostra,
  // sem a gêmea antiga de uma matéria substituída (Automação: a DAS5332 some e a
  // EAS5332 diz "Equivalente (DAS5332)"); `analise.contagem` é o das contas, com
  // cada vaga uma vez e o estágio de caminhos (Elétrica) como um item só.
  const analise = useMemo(() => analisarCurriculo(dbCompleto, regras), [dbCompleto, regras]);
  const db = analise.visiveis;
  // Carrega memoria do navegador ou inicia vazio. `done` guarda os códigos que o
  // aluno fez (pode ter código de fora do currículo que vale por uma matéria);
  // o que está cumprido é sempre calculado (cumpridas.ok).
  const [done, setDone] = useState(
    () => JSON.parse(localStorage.getItem(`ufsc_${cursoKey}_done`)) || []
  );
  const [plan, setPlan] = useState(() =>
    planoSemGemeas(analise, JSON.parse(localStorage.getItem(`ufsc_${cursoKey}_plan`)) || [])
  );
  const cumpridas = useMemo(() => avaliarFeitas(analise, done), [analise, done]);
  const okLista = useMemo(() => [...cumpridas.ok], [cumpridas]);
  // Para o Planejar e a sugestão: o estágio de outro caminho (fez o Longo) conta como feito
  const feitasPlanejar = useMemo(
    () => new Set([...cumpridas.ok, ...Object.keys(cumpridas.naoPrecisa)]),
    [cumpridas]
  );

  const [sel, setSel] = useState([]);
  // Matéria que passou a contar como feita (clique no Histórico, "Marcar a fase
  // inteira", gaveta das optativas, importação do PDF, ou cumprida por uma
  // equivalente) sai do plano e da seleção. Antes só saía ao DESMARCAR: ao
  // marcar, o Planejar escondia (o cinza ganha do rosa), mas a Grade e o
  // Relatório continuavam com ela (achado do Gabriel em 06/12/2026).
  useEffect(() => {
    const feita = (c) => feitasPlanejar.has(c);
    if (plan.some(feita)) setPlan((p) => p.filter((c) => !feita(c)));
    if (sel.some(feita)) setSel((s) => s.filter((c) => !feita(c)));
  }, [feitasPlanejar]);
  // Matéria sob o mouse (só desktop): dispara o preview amarelo/laranja/vermelho
  const [hoverId, setHoverId] = useState(null);
  // "detalhes" (Início) ao voltar ao site; "historico" logo depois de escolher o curso
  const [mode, setMode] = useState(abaInicial || "detalhes");
  // Gate do Planejar: quem entra com o Histórico vazio precisa ou preencher o
  // Histórico ou optar explicitamente por continuar sem ele. A escolha fica
  // persistida por curso.
  const [semHistOverride, setSemHistOverride] = useState(
    () => localStorage.getItem(`ufsc_${cursoKey}_planejar_sem_hist`) === "sim"
  );

  // Sugestão inteligente de matérias (botão da aba Planejar). NÃO persiste em
  // localStorage — morre ao limpar/recarregar. info indexa por código:
  // { [id]: { tipo: "sugerida"|"cortada"|"semTurmas"|"semVaga", motivo?, conflitaCom? } }
  const [sugestao, setSugestao] = useState(null);
  const [sugerindo, setSugerindo] = useState(false);
  // "Sugerir matérias" da Grade: as sugeridas esperando "Manter". Mora aqui (e
  // não no Grade.js) para sobreviver à troca de aba; não vai para o
  // localStorage: ao fechar o site, some (decisão do Gabriel, 06/12/2026).
  // { chave: "20271_FLO", itens: [{ id, cred, pela, motivo }], nota: [linhas] }
  const [sugestaoGrade, setSugestaoGrade] = useState(null);
  // Relatório → "Resolver na Grade": a Grade abre no modo "só os conflitos" (07/12/2026)
  const [abrirConflitos, setAbrirConflitos] = useState(false);

  // Indicador minimalista de scroll do mapa (desktop Planejar): um fade sutil
  // na borda direita, visível SÓ quando há colunas de fase fora da tela e ainda
  // não se rolou até o fim. Some sozinho quando tudo cabe — quem não tem o
  // problema não vê nada.
  const mapaRef = useRef(null);
  const [mapaTemMais, setMapaTemMais] = useState(false);
  const checarScrollMapa = () => {
    const el = mapaRef.current;
    if (!el) return;
    setMapaTemMais(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
  };
  useEffect(() => {
    checarScrollMapa();
    window.addEventListener("resize", checarScrollMapa);
    return () => window.removeEventListener("resize", checarScrollMapa);
    // eslint-disable-next-line
  }, [db, mode]);

  const isMobile = useIsMobile();
  // Accordion mobile: começa com a 1ª fase pendente aberta. Calculado só no
  // mount (não é memo) para a seção aberta não trocar sozinha enquanto o
  // usuário marca matérias.
  const [fasesAbertas, setFasesAbertas] = useState(() => {
    for (const f of FASES) {
      const mats = db.filter((m) => m.fase === f);
      if (mats.length > 0 && mats.some((m) => !feitasPlanejar.has(m.id)))
        return new Set([f]);
    }
    return new Set([1]);
  });

  // Mín e Máx de créditos por semestre: de cada currículo, lidos da capa do PDF
  // ("Número de aulas semanais: Mínimo: 14 Máximo: 31"). Até 06/12/2026 eram 14
  // e 31 fixos para todos; o máximo real vai de 26 (SIN) a 33 (Arquitetura).
  const MIN_CRED = (limites && limites.aulasMin) || 14;
  const MAX_CRED = (limites && limites.aulasMax) || 31;
  const ESP_CRED = espCred;

  // Salva no navegador automaticamente
  useEffect(() => {
    localStorage.setItem(`ufsc_${cursoKey}_done`, JSON.stringify(done));
    localStorage.setItem(`ufsc_${cursoKey}_plan`, JSON.stringify(plan));
  }, [done, plan, cursoKey]);

  // Optativas de outros cursos (as de fora da lista do currículo): ficam à
  // parte do `done` (que guarda códigos do currículo e os de fora que valem
  // por uma matéria dele, por equivalência). ufsc_<curso>_livres
  const [livres, setLivres] = useState(() => lerLivres(cursoKey));
  // Gaveta das optativas (Histórico e Planejar): null = fechada; "optativas" | "requisitos" = aberta nesse cartão
  const [gaveta, setGaveta] = useState(null);
  // Optativas de outros cursos postas no plano pela gaveta do Planejar: o código
  // fica no plano (como uma matéria adicionada na Grade) e aqui ficam o nome e os
  // créditos, que o currículo não tem. ufsc_<curso>_plano_extras
  const [planoExtras, setPlanoExtras] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem(`ufsc_${cursoKey}_plano_extras`));
      return Array.isArray(v) ? v.filter((e) => e && e.id) : [];
    } catch (e) {
      return [];
    }
  });
  const extrasNoPlano = useMemo(() => planoExtras.filter((e) => plan.includes(e.id)), [planoExtras, plan]);
  useEffect(() => {
    if (extrasNoPlano.length > 0) localStorage.setItem(`ufsc_${cursoKey}_plano_extras`, JSON.stringify(extrasNoPlano));
    else localStorage.removeItem(`ufsc_${cursoKey}_plano_extras`);
  }, [extrasNoPlano, cursoKey]);
  useEffect(() => {
    if (livres.length > 0) localStorage.setItem(`ufsc_${cursoKey}_livres`, JSON.stringify(livres));
    else localStorage.removeItem(`ufsc_${cursoKey}_livres`);
  }, [livres, cursoKey]);
  // Seção de optativas do PDF separada em escolhas, vagas de pós e atividades;
  // horas contadas com a regra do currículo (curso.regras.optativas)
  const classifOpt = useMemo(() => classificarOptativas(db), [db]);
  const regraOpt = useMemo(() => regraOptativas({ regras }), [regras]);
  // Optativa usada para cumprir uma obrigatória (Eletrônica: a EPS5211 vale pela
  // EEL7610) não conta de novo como horas de optativa
  const contagemOpt = useMemo(
    () =>
      contarOptativas({
        classif: classifOpt,
        feitas: okLista.filter((id) => !cumpridas.consumidas.has(id)),
        livres,
        carga: (limites && limites.cargaOptativas) || 0,
        regra: regraOpt,
      }),
    [classifOpt, okLista, cumpridas, livres, limites, regraOpt]
  );
  // "O que falta para se formar" (Relatório e faixa): mesma conta para tudo
  const falta = useMemo(
    () => oQueFalta({ db: analise.contagem, feitas: cumpridas.ok, classif: classifOpt, contagemOpt }),
    [analise, cumpridas, classifOpt, contagemOpt]
  );
  const linhasFalta = useMemo(() => linhasResumo(falta, cargaTipica(classifOpt.escolhas)), [falta, classifOpt]);
  // Optativas no Planejar (06/12): horas contando o plano, turmas do semestre
  // (carregadas só quando a gaveta abre no Planejar) e as que a sugestão escolheu
  const contagemPlano = useMemo(
    () =>
      contagemComPlano({
        classif: classifOpt,
        cumpridas: new Set(okLista.filter((id) => !cumpridas.consumidas.has(id))),
        plano: plan,
        livres,
        planoExtras: extrasNoPlano,
        carga: (limites && limites.cargaOptativas) || 0,
        regra: regraOpt,
      }),
    [classifOpt, okLista, cumpridas, plan, livres, extrasNoPlano, limites, regraOpt]
  );
  const turmasSemestre = useTurmasDoSemestre(mode === "planejamento" && gaveta === "optativas", cursoKey);
  // "Dá para cursar" confere a grade (11/12/2026): a optativa que não cabe com
  // o plano e os compromissos do semestre fica acinzentada, com o motivo
  const naoCabeOpt = useMemo(() => {
    if (turmasSemestre.status !== "ok" || !turmasSemestre.porCodigo) return () => "";
    let prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem(`ufsc_${cursoKey}_grade_${turmasSemestre.semestre}_${turmasSemestre.campus}`)) || {};
    } catch (e) {
      prefs = {};
    }
    const porCodigo = turmasSemestre.porCodigo;
    const materiaDe = (c) => (porCodigo[c] ? materiaParaMotor(c, porCodigo[c], prefs) : null);
    const { base, nomesComp } = baseDaGrade({ plano: plan, prefs, materiaDe });
    const cache = {};
    return (id) => {
      if (!(id in cache)) cache[id] = textoNaoCabe(naoCabeNaGrade(materiaDe(id), base), (c) => nomesComp.has(c));
      return cache[id];
    };
  }, [turmasSemestre, plan, cursoKey]);
  const sugeridasOpt = useMemo(() => {
    if (!sugestao) return new Set();
    const ids = new Set(classifOpt.escolhas.map((m) => m.id));
    return new Set(Object.keys(sugestao.info).filter((id) => sugestao.info[id].tipo === "sugerida" && ids.has(id)));
  }, [sugestao, classifOpt]);

  // Eventos do funil (#25): saem alguns segundos depois do último clique, com
  // contagens apenas (nunca os códigos das matérias).
  const creditosDe = (ids) =>
    ids.reduce((s, id) => s + ((db.find((m) => m.id === id) || {}).cred || 0), 0);
  useEventoAoParar(EVENTOS.HISTORICO_MARCADO, done.join(","), () =>
    done.length > 0 ? { quantidade: done.length, creditos: creditosDe(done) } : null
  );
  useEventoAoParar(EVENTOS.PLANO_CONFIRMADO, plan.join(","), () =>
    plan.length > 0 ? { quantidade: plan.length, creditos: creditosDe(plan) } : null
  );

  // Mexer no Histórico invalida as sugestões (disponibilidade e scores mudam).
  // Mexer no PLANO não limpa: o fluxo é justamente ir confirmando as sugeridas.
  useEffect(() => {
    setSugestao(null);
    setSugestaoGrade(null);
  }, [done]);

  // Grafo de dependência (compartilhado pelo mapa de cores e pelo preview de
  // hover): tree[r] = matérias que citam `r` como pré-requisito; byId indexa a
  // matéria pelo código. Qualquer código citado em qualquer grupo do req conta
  // como "pai" da matéria. Depende só do db (não muda com done/plan/hover).
  const grafo = useMemo(() => {
    const tree = {};
    const byId = {};
    db.forEach((m) => {
      byId[m.id] = m;
      new Set(m.req.flat()).forEach((r) => {
        if (!tree[r]) tree[r] = [];
        tree[r].push(m.id);
      });
    });
    return { tree, byId };
  }, [db]);

  // Logica dos pré-requisitos e cores
  //
  // Modelo de pré-requisitos/equivalências (DNF): req e equivalentes são arrays
  // de "grupos-E" — a exigência é satisfeita se ALGUM grupo tiver TODOS os
  // códigos cumpridos. Ex: (A e B) ou C  =>  [["A","B"],["C"]]
  const { map, stats, liberadas } = useMemo(() => {
    const map = {};
    // Para a sugestão: o que o aluno pode cursar, sem a cor da seleção do celular
    const liberadas = [];

    const { tree } = grafo;

    const getIndiretos = (id, raiz = true, list = new Set()) => {
      const children = tree[id] || [];
      children.forEach((child) => {
        if (!raiz) list.add(child);
        getIndiretos(child, false, list);
      });
      return list;
    };

    // 1ª passada: totais de créditos e horas (ANTES de avaliar disponibilidade,
    // senão o resultado dependeria da ordem das matérias no array — bug antigo).
    // Contas pelo currículo de contagem: cada vaga uma vez (gêmeas e estágio de
    // caminhos), cumprida direto ou por equivalência.
    const doneSet = feitasPlanejar;
    let totalObrig = 0;
    let credFeitos = 0;
    let credFeitosObrig = 0;
    let credPlan = 0;
    // 1 crédito = 18 horas-aula; o estágio de caminhos conta pelo caminho mais
    // adiantado. Somam também as optativas de outros cursos que contam (até o
    // limite do currículo): antes ficavam de fora e trancavam matéria à toa.
    const horasFeitas = horasDeCurso(creditosCumpridos(analise, cumpridas), contagemOpt.livreConta);

    analise.contagem.forEach((m) => {
      if (m.tipo === "obrigatoria") totalObrig += m.cred;
      if (cumpridas.ok.has(m.id)) {
        credFeitos += m.cred;
        if (m.tipo === "obrigatoria") credFeitosObrig += m.cred;
      }
    });
    db.forEach((m) => {
      if (!doneSet.has(m.id) && plan.includes(m.id)) credPlan += m.cred;
    });
    extrasNoPlano.forEach((e) => {
      if (!db.some((m) => m.id === e.id)) credPlan += e.cred || 0;
    });

    // Pré-requisito nos dois sentidos: fez a nova, vale pela antiga e vice-versa
    // (equivalencias.js → codigoOk)
    const codigoOk = cumpridas.codigoOk;
    const reqOk = (m) => m.req.length === 0 || m.req.some((g) => g.every(codigoOk));

    // 2ª passada: estado visual de cada matéria
    db.forEach((m) => {
      let st = "trancado";
      const horasOk = horasFeitas >= (m.reqHoras || 0);

      if (doneSet.has(m.id)) st = "concluido";
      else if (plan.includes(m.id)) st = "planejado";
      else if (sel.includes(m.id)) st = "selecionado";
      else if (reqOk(m) && horasOk) st = "disponivel";
      if (!doneSet.has(m.id) && !plan.includes(m.id) && reqOk(m) && horasOk) liberadas.push(m.id);

      if (st !== "concluido" && st !== "planejado" && st !== "selecionado") {
        const amarelo = sel.some((sId) => (tree[sId] || []).includes(m.id));
        const laranja = sel.some((sId) => getIndiretos(sId).has(m.id));
        if (amarelo) st = "amarelo";
        else if (laranja) st = "laranja";
      }
      map[m.id] = st;
    });

    // Restante = obrigatórias que faltam + optativas que faltam. As optativas
    // vêm da mesma conta do cartão do Histórico: atividades complementares e
    // extensão não contam; matéria de outro curso conta até o limite do currículo.
    const restante =
      Math.max(0, totalObrig - credFeitosObrig) +
      Math.ceil(Math.max(contagemOpt.falta, contagemOpt.faltaRol) / 18);
    const semPadrao = Math.ceil(restante / ESP_CRED);
    const ritmo = credPlan > 0 ? credPlan : ESP_CRED;
    const semRitmo = Math.ceil(restante / ritmo);
    const saldo = credPlan - ESP_CRED;

    return {
      map,
      liberadas,
      stats: { credPlan, credFeitos, restante, semPadrao, semRitmo, saldo, horasFeitas },
    };
  }, [feitasPlanejar, analise, cumpridas, sel, plan, db, ESP_CRED, contagemOpt, grafo, extrasNoPlano]);

  // Preview de hover (só desktop, aba Planejar): ao passar o mouse numa matéria,
  // calcula o que ela TRANCA (amarelo = direto, laranja = indireto) e o que a
  // está TRANCANDO (vermelho = pré-requisitos ainda não feitos, recursivo).
  // Não recolore matérias concluídas nem confirmadas — isso é decidido no render.
  const hoverPreview = useMemo(() => {
    if (isMobile || mode !== "planejamento" || !hoverId) return null;
    const { tree, byId } = grafo;

    // Códigos já cumpridos (direto ou por equivalência, nos dois sentidos)
    const codigoOk = cumpridas.codigoOk;
    const reqOkId = (id) => {
      const m = byId[id];
      if (!m) return true; // código externo / desconhecido: não bloqueia
      return m.req.length === 0 || m.req.some((g) => g.every(codigoOk));
    };

    // O que a matéria destranca
    const getIndiretos = (id, raiz = true, list = new Set()) => {
      (tree[id] || []).forEach((child) => {
        if (!raiz) list.add(child);
        getIndiretos(child, false, list);
      });
      return list;
    };
    const diretos = new Set(tree[hoverId] || []);
    const indiretos = getIndiretos(hoverId);
    diretos.forEach((d) => indiretos.delete(d)); // direto tem prioridade sobre indireto

    // O que está trancando a matéria: sobe a cadeia de pré-requisitos, coletando
    // só os códigos ainda não cumpridos. Para em quem já tem o req satisfeito.
    const vermelho = new Set();
    const walk = (id, seen) => {
      const m = byId[id];
      if (!m || reqOkId(id)) return; // req satisfeito: nada bloqueia deste ponto
      new Set(m.req.flat()).forEach((r) => {
        if (!codigoOk(r)) {
          vermelho.add(r);
          if (!seen.has(r)) {
            seen.add(r);
            walk(r, seen);
          }
        }
      });
    };
    walk(hoverId, new Set([hoverId]));

    return { diretos, indiretos, vermelho };
  }, [hoverId, isMobile, mode, cumpridas, grafo]);

  // --- SUGESTÃO DE MATÉRIAS (botão do Planejar e "Sugerir matérias" da Grade) ---
  // As matérias que o aluno pode cursar, da mais importante para a menos
  // (pontuação de src/sugestao.js). O mesmo ranking serve às duas abas, e as
  // duas usam o mesmo motor (src/motorSugestao.js, 06/12/2026).
  const ranqueadasSugestao = useMemo(
    () => ranquearDisponiveis(db, grafo.tree, feitasPlanejar, liberadas, faseEstimada(analise.contagem, cumpridas.ok)),
    [db, grafo, feitasPlanejar, liberadas, analise, cumpridas]
  );
  // Importância de cada matéria do plano, com a mesma pontuação da sugestão:
  // decide quem sai no "Trocar de matéria" da Grade (07/12/2026). Matéria de
  // fora do currículo vale 0 (é a menos importante).
  const importanciaPlano = useMemo(() => {
    const faseEst = faseEstimada(analise.contagem, cumpridas.ok);
    const out = {};
    plan.forEach((id) => {
      const m = grafo.byId[id];
      out[id] = m ? pontuar(m, grafo.tree, feitasPlanejar, faseEst).score : 0;
    });
    return out;
  }, [plan, grafo, feitasPlanejar, analise, cumpridas]);
  // Quem sai pela formatura (regra do Gabriel, 12/12/2026, opção 3): quantos
  // semestres faltam se essas matérias saírem do plano (o resto do plano conta
  // como feito). A Grade compara as saídas e fica com a que forma antes.
  const semestresSem = useMemo(() => {
    const cache = {};
    return (saem) => {
      const chave = [...saem].sort().join("+");
      if (!(chave in cache)) {
        const resto = plan.filter((c) => !saem.includes(c));
        const opt = contagemComPlano({
          classif: classifOpt,
          cumpridas: new Set(okLista.filter((id) => !cumpridas.consumidas.has(id))),
          plano: resto,
          livres,
          planoExtras: extrasNoPlano,
          carga: (limites && limites.cargaOptativas) || 0,
          regra: regraOpt,
        });
        cache[chave] = semestresAteFormar({
          contagem: analise.contagem,
          ok: cumpridas.ok,
          codigoOk: cumpridas.codigoOk,
          plano: resto,
          espCred: ESP_CRED,
          optFaltaHoras: Math.max(opt.falta, opt.faltaRol || 0),
        }).semestres;
      }
      return cache[chave];
    };
  }, [plan, classifOpt, okLista, cumpridas, livres, extrasNoPlano, limites, regraOpt, analise, ESP_CRED]);

  // Botão do Planejar: busca as turmas do semestre da Grade e roda o motor com
  // o que a Grade sabe (turmas desmarcadas, lotadas, compromissos, trocas pela
  // equivalente). Clicar de novo limpa. Se o MatrUFSC falhar, sugere só pela
  // pontuação, com aviso.
  const sugerirMaterias = async () => {
    if (sugestao) {
      setSugestao(null);
      return;
    }
    setSugerindo(true);

    let materiaDe = null;
    let base = [];
    let nomesComp = new Set();
    let avisoHorarios = false;
    try {
      let { semestre, campus } = inferirSemestreCampus(cursoKey, localStorage);
      if (!semestre) {
        const idx = await fetch(
          "https://matrufsc.github.io/data/index.json"
        ).then((r) => r.json());
        semestre = (idx.semesters || [])[0];
      }
      if (!campus) campus = "FLO";
      if (!semestre) throw new Error("sem semestre");
      const r = await fetch(
        `https://matrufsc.github.io/data/${semestre.slice(0, 4)}/${semestre}-${campus}.json`
      );
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const json = await r.json();
      // Formato desconhecido = trata como falha (sugere só pela pontuação, com aviso)
      if (!formatoMatrufscValido(json)) throw new Error("formato MatrUFSC não reconhecido");
      // O que o aluno escolheu na Grade deste semestre e campus
      let prefs = {};
      try {
        prefs = JSON.parse(localStorage.getItem(`ufsc_${cursoKey}_grade_${semestre}_${campus}`)) || {};
      } catch (e) {
        prefs = {};
      }
      const turmas = extrairTurmas(json, { has: () => true });
      materiaDe = (c) => (turmas[c] ? materiaParaMotor(c, turmas[c], prefs) : null);
      // O que já está na grade: compromissos primeiro, depois o plano (a matéria
      // trocada pela equivalente vale pelas turmas dela). Sem turma com vaga, não
      // dá para conferir e não bloqueia ninguém.
      const daGrade = baseDaGrade({ plano: plan, prefs, materiaDe });
      nomesComp = daGrade.nomesComp;
      base = daGrade.base;
    } catch (e) {
      materiaDe = null;
      avisoHorarios = true; // offline etc.: segue só com a pontuação
    }

    const resultado = montarSugestao({
      ranqueadas: ranqueadasSugestao,
      credAtual: stats.credPlan,
      espCred: ESP_CRED,
      maxCred: MAX_CRED,
      base,
      materiaDe,
      // Sem turma, mas a equivalente tem: a sugestão usa as turmas dela (05/12/2026)
      alternativasDe: (id) =>
        equivalentesComTurma(dbCompleto, id, (c) => {
          const m = materiaDe && materiaDe(c);
          return m ? m.total : 0;
        }).grupos,
    });

    const textoConflito = (lista) =>
      lista.length === 1 && nomesComp.has(lista[0]) ? `o compromisso “${lista[0]}”` : textoImpede(lista);
    const info = {};
    resultado.sugeridas.forEach(
      (s) => (info[s.id] = { tipo: "sugerida", motivo: montarMotivo(s), pela: s.pela })
    );
    resultado.cortadas.forEach(
      (c) => (info[c.id] = { tipo: "cortada", conflitaCom: textoConflito(c.conflitaCom) })
    );
    resultado.semTurmas.forEach((id) => (info[id] = { tipo: "semTurmas" }));
    resultado.semVaga.forEach((id) => (info[id] = { tipo: "semVaga" }));

    setSugestao({
      info,
      qtd: resultado.sugeridas.length,
      cred: resultado.credSugeridos,
      acimaDoNormal: resultado.acimaDoNormal,
      noMaximo: resultado.noMaximo,
      avisoHorarios,
    });
    setSugerindo(false);
    rastreio.registrar(EVENTOS.SUGESTAO_USADA, {
      origem: "planejar",
      sugeridas: resultado.sugeridas.length,
      creditos: resultado.credSugeridos,
      cortadas: resultado.cortadas.length,
      sem_turmas: resultado.semTurmas.length,
      sem_vaga: resultado.semVaga.length,
      pela_equivalente: resultado.sugeridas.filter((s) => s.pela).length,
      ja_completo: resultado.acimaDoNormal, // pediu mais com o plano já no normal do curso
      sem_horarios: avisoHorarios, // MatrUFSC falhou: sugeriu só pela pontuação
    });
  };

  // Histórico: marcar ou desmarcar a fase inteira de uma vez. Desmarcar tira
  // também da seleção e do plano, como o clique em uma matéria.
  // Desmarcar tira também o código que cumpria a matéria por equivalência.
  const marcarFase = (fase, ids, marcar) => {
    if (marcar) setDone(juntarFeitas(done, ids.filter((id) => !cumpridas.ok.has(id))));
    else {
      const tirar = new Set(codigosParaDesmarcar(analise, cumpridas, ids));
      setDone(done.filter((c) => !tirar.has(c)));
      setSel(sel.filter((c) => !ids.includes(c)));
      setPlan(plan.filter((c) => !ids.includes(c)));
    }
    rastreio.registrar(EVENTOS.FASE_INTEIRA, { fase, acao: marcar ? "marcar" : "desmarcar", materias: ids.length });
  };

  // Matéria trancada no Planejar: tocar (celular) ou clicar (PC) explica o porquê
  const [explica, setExplica] = useState(null); // { id, ancora } | null
  // Celular (13/12, revisão do celular): folha da matéria tocada e lista do plano
  const [folhaMat, setFolhaMat] = useState(null);
  const [folhaPlano, setFolhaPlano] = useState(false);
  useEffect(() => setExplica(null), [mode, done]);
  const porIdCompleto = useMemo(() => {
    const m = {};
    dbCompleto.forEach((d) => (m[d.id] = d));
    db.forEach((d) => (m[d.id] = d));
    return m;
  }, [dbCompleto, db]);
  const infoTrancada = (id) =>
    porQueTrancada({
      materia: porIdCompleto[id],
      horasFeitas: stats.horasFeitas,
      horasPlano: stats.credPlan * 18,
      codigoOk: cumpridas.codigoOk,
      porId: porIdCompleto,
      plano: plan,
    });
  const abrirExplica = (id, ev) => {
    if (!porIdCompleto[id]) return;
    const el = ev && ev.currentTarget;
    const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    setExplica({ id, ancora: r ? { left: r.left, right: r.right, top: r.top, bottom: r.bottom } : null });
    const info = infoTrancada(id);
    if (info.motivo) rastreio.registrar(EVENTOS.TRANCADA_EXPLICADA, { motivo: info.motivo });
  };

  const toggle = (id, stAtual, ev) => {
    if (mode === "relatorio" || mode === "detalhes") return;
    if (mode === "planejamento" && stAtual === "trancado") {
      abrirExplica(id, ev);
      return;
    }
    if (mode === "historico") {
      // Cumprida (direto ou por equivalência) desmarca; senão marca
      if (cumpridas.ok.has(id)) {
        setSel(sel.filter((s) => s !== id));
        setPlan(plan.filter((p) => p !== id));
      }
      setDone(alternarFeita(analise, cumpridas, done, id));
    } else if (isMobile) {
      // Celular (13/12, revisão do celular): tocar abre a folha da matéria
      // ("Ela destrava", "Precisa antes", "Pôr no plano"). O azul de dois
      // toques saiu: destacava matérias em fases fechadas e parecia "marquei".
      if (["planejado", "disponivel", "amarelo", "laranja", "selecionado"].includes(stAtual)) setFolhaMat(id);
    } else {
      // DESKTOP: 1 clique confirma direto. Ver o que trava agora é só o hover,
      // então não existe mais a etapa azul intermediária aqui.
      if (stAtual === "planejado") setPlan(plan.filter((p) => p !== id));
      else if (stAtual === "disponivel") setPlan([...plan, id]);
    }
  };

  // Gaveta das optativas no Planejar: pôr no plano e tirar
  const porNoPlano = (id, origem) => {
    if (!plan.includes(id)) setPlan([...plan, id]);
    rastreio.registrar(EVENTOS.OPTATIVA_PLANEJADA, { origem });
  };
  const porForaNoPlano = (m) => {
    setPlanoExtras((l) => [...l.filter((x) => x.id !== m.id), { id: m.id, nome: m.nome, cred: m.cred }]);
    if (!plan.includes(m.id)) setPlan([...plan, m.id]);
    rastreio.registrar(EVENTOS.OPTATIVA_PLANEJADA, { origem: "outro_curso" });
  };
  const tirarDoPlano = (id) => {
    setPlan(plan.filter((c) => c !== id));
    setSel(sel.filter((c) => c !== id));
    setPlanoExtras((l) => l.filter((x) => x.id !== id));
  };

  // Gaveta das optativas: o quadro do topo do Histórico abre; o painel "Falta"
  // também (origem no evento: "cartao" ou "faixa"; no Planejar, "planejar")
  const abrirGaveta = (foco, origem) => {
    setGaveta(foco);
    rastreio.registrar(EVENTOS.OPTATIVAS_ABERTAS, { origem });
  };

  // Linha do painel "Falta para se formar": leva ao Histórico; optativas e
  // outros requisitos abrem a gaveta no cartão certo.
  const irParaFalta = (destino) => {
    irParaAba("historico");
    if (destino === "optativas" || destino === "requisitos") abrirGaveta(destino, "faixa");
  };

  // Cartões de optativas e de outros requisitos (aba Histórico)
  // id pode ser um código de fora do currículo que vale por uma matéria dele
  // (gaveta: "↔ Vale pela X"); fica salvo e a do currículo fica cumprida.
  const alternarOptativa = (id, origem) => {
    if (!id) return;
    const marcando = !cumpridas.ok.has(id) && !done.includes(id);
    if (marcando) setDone([...done, id]);
    else {
      // Cumprida (direto ou por equivalência): sai com o código que a cumpria
      setDone(cumpridas.ok.has(id) ? alternarFeita(analise, cumpridas, done, id) : done.filter((c) => c !== id));
      setSel(sel.filter((c) => c !== id));
      setPlan(plan.filter((c) => c !== id));
    }
    if (marcando && origem !== "atividade")
      rastreio.registrar(EVENTOS.OPTATIVA_MARCADA, { origem: origem || "lista" });
  };
  const adicionarLivre = (m, origem) => {
    setLivres((l) => (l.some((x) => x.id === m.id) ? l : [...l, m]));
    rastreio.registrar(EVENTOS.OPTATIVA_MARCADA, { origem });
  };
  const tirarLivre = (id) => setLivres((l) => l.filter((x) => x.id !== id));
  const cartoesOptativas = (
    <>
      <CartaoOptativas
        db={db}
        cursos={CURSOS}
        classif={classifOpt}
        contagem={contagemOpt}
        regra={regraOpt}
        feitas={okLista}
        rotulo={(id) => rotuloEquivalente(analise, cumpridas, id)}
        consumidaPor={cumpridas.consumidaPor}
        livres={livres}
        onAlternar={alternarOptativa}
        onAdicionarLivre={adicionarLivre}
        onTirarLivre={tirarLivre}
      />
      <OutrosRequisitos
        db={analise.contagem}
        classif={classifOpt}
        feitas={okLista}
        analise={analise}
        cumpridas={cumpridas}
        onAlternar={alternarOptativa}
        abertoInicial={gaveta === "requisitos"}
        regra={regraOpt}
      />
    </>
  );

  // Limpeza total do curso (chamada pela aba Relatório, que faz a confirmação):
  // além do histórico/plano, remove as preferências e o snapshot da Grade
  const limparDados = () => {
    localStorage.removeItem(`ufsc_${cursoKey}_done`);
    localStorage.removeItem(`ufsc_${cursoKey}_plan`);
    localStorage.removeItem(`ufsc_${cursoKey}_livres`);
    Object.keys(localStorage)
      .filter((k) => k.startsWith(`ufsc_${cursoKey}_grade`))
      .forEach((k) => localStorage.removeItem(k));
    setDone([]);
    setPlan([]);
    setSel([]);
    setLivres([]);
  };

  // Folha da matéria no celular: o que ela destrava e o que precisa antes
  const dadosFolhaMateria = (id) => {
    const { tree, byId } = grafo;
    const m = porIdCompleto[id] || byId[id];
    const codigoOk = cumpridas.codigoOk;
    const nomeDe = (c) => (porIdCompleto[c] || byId[c] || {}).nome || "";
    const marca = (c) => (codigoOk(c) ? `${c} (feita)` : plan.includes(c) ? `${c} (no plano)` : c);
    const diretos = (tree[id] || []).filter((c) => byId[c] && !feitasPlanejar.has(c));
    const destrava = diretos.map((c) => {
      const d = byId[c];
      const grupo = d.req.find((g) => g.includes(id)) || [];
      return { id: c, nome: d.nome, fase: d.fase, tambem: grupo.filter((x) => x !== id).map(marca) };
    });
    // Quantas mais dependem delas, sem contar as diretas e as feitas
    const vistos = new Set([id, ...diretos]);
    const fila = [...diretos];
    let maisDepois = 0;
    while (fila.length) {
      for (const c of tree[fila.shift()] || []) {
        if (vistos.has(c) || !byId[c] || feitasPlanejar.has(c)) continue;
        vistos.add(c);
        maisDepois += 1;
        fila.push(c);
      }
    }
    const grupos = (m && m.req) || [];
    const grupo = grupos.find((g) => g.every(codigoOk)) || grupos[0] || [];
    const precisa = grupo.map((c) => ({ id: c, nome: nomeDe(c), ok: codigoOk(c) }));
    const horas = m && m.reqHoras > 0 ? { pede: m.reqHoras, tem: stats.horasFeitas } : null;
    const sug = sugestao && sugestao.info[id] && sugestao.info[id].tipo === "sugerida" ? sugestao.info[id].motivo : null;
    return { materia: m, destrava, maisDepois, precisa, horas, sugerida: sug };
  };
  const resumoSugestao = (sugestao &&
    (sugestao.noMaximo
      ? `Seu plano já está no máximo de créditos do seu curso (${MAX_CRED} por semestre).`
      : sugestao.qtd === 0
      ? "Nenhuma sugestão possível — veja os avisos nos cards."
      : `${sugestao.qtd} sugerida${sugestao.qtd > 1 ? "s" : ""} (${sugestao.cred} cr), com contorno rosa — ${isMobile ? "toque" : "clique"} para confirmar.`) +
      (sugestao.acimaDoNormal && sugestao.qtd > 0 ? ` ${textoSobrecarga(stats.credPlan, ESP_CRED)}` : "") +
      (sugestao.avisoHorarios ? " Checagem de horários indisponível agora — sugerido só pelo currículo." : "")) || null;
  // Celular: o que está no plano (rodapé "Seu plano" e a lista)
  const itensPlano = plan
    .filter((id) => !feitasPlanejar.has(id))
    .map((id) => porIdCompleto[id] || extrasNoPlano.find((e) => e.id === id) || { id, nome: "", cred: 0 });

  const getColor = (st) => {
    const cores = {
      concluido: "#e5e7eb",
      planejado: "#f9a8d4",
      selecionado: "#3b82f6",
      disponivel: "#dcfce7",
      amarelo: "#fef08a",
      laranja: "#ffedd5",
      vermelho: "#fca5a5",
      trancado: "#ffffff",
    };
    return cores[st] || "#ffffff";
  };

  // Navegação guiada: troca de aba sempre voltando ao topo (suave)
  const irParaAba = (m) => {
    if (m !== mode) rastreio.registrar(EVENTOS.ABA_ABERTA, { aba: NOME_ABA[m] || m });
    setGaveta(null);
    setMode(m);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Gate do Planejar (Mudança 2): grid só aparece com Histórico preenchido ou
  // com o override explícito. Desbloqueia sozinho quando marcam ≥1 matéria.
  const planejarBloqueado =
    mode === "planejamento" && done.length === 0 && !semHistOverride;

  const abertas = fasesAbertas;
  const toggleFase = (f) => {
    const novo = new Set(abertas);
    if (novo.has(f)) novo.delete(f);
    else novo.add(f);
    setFasesAbertas(novo);
  };

  // Card de matéria — usado nas colunas (desktop), no accordion (mobile) e
  // nas optativas. Antes era JSX duplicado em dois lugares.
  const cardMateria = (item) => {
    const stBase = map[item.id];
    // Estágio de outro caminho, que já não precisa (fez o Longo): tracejado
    const naoPrecisa = cumpridas.naoPrecisa[item.id];
    // Overlay do preview de hover (desktop): recolore disponíveis/trancadas,
    // preservando concluídas (cinza), confirmadas (rosa) e a própria em foco.
    // O clique continua usando stBase — a cor do preview é só visual.
    let st = stBase;
    if (mode === "historico") {
      // Mudança 1: no Histórico não existe verde/rosa/azul. Só dois estados
      // visuais — concluída (cinza) e não cursada (branco, igual "trancado").
      st = stBase === "concluido" ? "concluido" : "trancado";
    } else if (
      hoverPreview &&
      item.id !== hoverId &&
      stBase !== "concluido" &&
      stBase !== "planejado"
    ) {
      if (hoverPreview.vermelho.has(item.id)) st = "vermelho";
      else if (hoverPreview.diretos.has(item.id)) st = "amarelo";
      else if (hoverPreview.indiretos.has(item.id)) st = "laranja";
    }
    const emFoco = item.id === hoverId;
    // Sugestão inteligente: marca só matérias ainda DISPONÍVEIS (confirmou =
    // vira rosa e o destaque some sozinho). Contorno rosa = sugerida; nota
    // cinza = por que ficou de fora (transparência). Nada disso muda o fundo
    // de estado nem o fluxo de clique.
    const sug =
      mode === "planejamento" && sugestao && stBase === "disponivel"
        ? sugestao.info[item.id]
        : null;
    // Cumprida pela equivalente: código e nome num cinza mais claro, para o
    // "Equivalente (DAS5332)" em negrito se destacar (pedido do Gabriel, 05/12).
    // Cinza em vez de transparência: o cartão já é cinza (concluída).
    const rotulo = rotuloEquivalente(analise, cumpridas, item.id);
    const pelaEquivalente = Boolean(rotulo && rotulo.forte);
    // Trancada no Planejar: texto cinza, sem transparência (com 40% o selo de
    // horas não dava para ler). Tocar/clicar explica o porquê.
    const apagada = st === "trancado" && mode === "planejamento";
    const faltaHoras =
      mode === "planejamento" && stBase !== "concluido" && stBase !== "planejado"
        ? faltaDeHoras(item, stats.horasFeitas)
        : 0;
    return (
      <div
        key={item.id}
        onClick={(e) => toggle(item.id, stBase, e)}
        onMouseEnter={
          !isMobile && mode === "planejamento"
            ? () => setHoverId(item.id)
            : undefined
        }
        onMouseLeave={
          !isMobile && mode === "planejamento"
            ? () => setHoverId(null)
            : undefined
        }
        data-materia={item.id}
        style={{
          background: naoPrecisa ? "#f3f4f6" : getColor(st),
          color: st === "selecionado" ? "white" : apagada ? "#6b7280" : "black",
          border: naoPrecisa
            ? "1.5px dashed #4b5563"
            : st === "disponivel" ? "2px solid #22c55e" : apagada ? "1px solid #e5e7eb" : "1px solid #ccc",
          borderRadius: "6px",
          padding: "8px",
          cursor: "pointer",
          fontSize: "0.85rem",
          boxShadow:
            sug && sug.tipo === "sugerida"
              ? "0 0 0 3px #db2777"
              : apagada ? "none" : "0 1px 2px rgba(0,0,0,0.1)",
          outline: emFoco || (explica && explica.id === item.id) ? "2px solid #1e3a8a" : "none",
        }}
        data-trancada={apagada || undefined}
      >
        <div
          style={{
            fontWeight: "bold",
            fontSize: "0.8rem",
            marginBottom: "4px",
            color: st === "selecionado" ? "white" : pelaEquivalente || apagada ? "#6b7280" : "#333",
          }}
          data-pela-equivalente={pelaEquivalente || undefined}
        >
          {item.id}
          {/* Celular: sem legenda de cores, o cartão diz o estado (13/12) */}
          {isMobile && mode === "planejamento" && stBase === "planejado" && <span style={{ color: "#9d174d" }}> · ✓ no plano</span>}
          {isMobile && mode === "planejamento" && apagada && <span style={{ fontWeight: "normal" }}> · trancada</span>}
        </div>
        <div style={{ lineHeight: "1.2", marginBottom: "6px", color: pelaEquivalente && st !== "selecionado" ? "#6b7280" : undefined }}>
          {item.nome}
        </div>
        {/* "Equivalente (DAS5332)": em negrito quando foi cumprida por ela */}
        <EtiquetaEquivalente rotulo={rotulo} />
        <EtiquetaNaoPrecisa caminho={naoPrecisa} />
        {/* Pré-requisito de horas (só no Planejar; no Histórico o aluno só marca
            o que fez): "Faltam 146h de curso" + barrinha (Gabriel, 06/12) */}
        {faltaHoras > 0 && <SeloHoras falta={faltaHoras} pede={item.reqHoras} />}
        {/* Motivo curto da sugestão (rosa) e, por transparência, o porquê das
            descartadas (cinza sutil) — exigência do fluxo: nada some em
            silêncio. */}
        {sug && sug.tipo === "sugerida" && (
          <div
            style={{
              fontSize: "0.65rem",
              color: "#db2777",
              fontWeight: "bold",
              marginBottom: "6px",
            }}
          >
            ✨ {sug.motivo}
            {sug.pela && (
              <span style={{ display: "block", color: "#9d174d" }}>
                sem turma: pela {sug.pela.join(" + ")}
              </span>
            )}
          </div>
        )}
        {sug && sug.tipo === "cortada" && (
          <div
            style={{
              fontSize: "0.65rem",
              color: "#9ca3af",
              marginBottom: "6px",
            }}
            title="Nenhuma turma desta matéria cabe junto com o seu plano, os seus compromissos e as outras sugestões"
          >
            incompatível com {sug.conflitaCom}
          </div>
        )}
        {sug && sug.tipo === "semVaga" && (
          <div
            style={{
              fontSize: "0.65rem",
              color: "#9ca3af",
              marginBottom: "6px",
            }}
          >
            sem turma com vaga neste semestre
          </div>
        )}
        {sug && sug.tipo === "semTurmas" && (
          <div
            style={{
              fontSize: "0.65rem",
              color: "#9ca3af",
              marginBottom: "6px",
            }}
          >
            sem turmas neste semestre
          </div>
        )}
        <div
          style={{
            fontSize: "0.75rem",
            opacity: 0.8,
            textAlign: "right",
            borderTop: "1px solid #eee",
            paddingTop: "4px",
          }}
        >
          {item.cred} cr
        </div>
      </div>
    );
  };

  // Cartões de uma fase. As matérias do estágio de caminhos (Elétrica, 9ª fase)
  // vão juntas numa caixa "Estágio: 1 longo ou 2 curtos", no lugar da primeira.
  const idsEstagio = new Set(analise.estagio ? analise.estagio.ids : []);
  const cartoesDaFase = (mats) => {
    const out = [];
    let grupoPosto = false;
    for (const m of mats) {
      if (!idsEstagio.has(m.id)) out.push(cardMateria(m));
      else if (!grupoPosto) {
        grupoPosto = true;
        out.push(
          <GrupoEstagio
            key="grupo-estagio"
            analise={analise}
            cumpridas={cumpridas}
            renderItem={(id) => cardMateria(db.find((x) => x.id === id) || analise.porId[id])}
          />
        );
      }
    }
    return out;
  };
  // "Marcar a fase inteira" não escolhe o caminho do estágio por você (04/12)
  const idsParaMarcarFase = (mats) => mats.filter((m) => !idsEstagio.has(m.id)).map((m) => m.id);

  // --- VISUAL ---

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        padding: "20px",
        background: "#f8f9fa",
        minHeight: "100vh",
        paddingBottom: "140px",
      }}
    >
      {/* Largura máxima central: dá coesão em telas largas (o conteúdo não
          espalha de borda a borda). 1840px preserva o fit do mapa do Planejar
          (todo curso real, até 10 fases, ainda cabe inteiro) e só passa a
          centralizar de fato em telas bem largas / ultrawide. */}
      <div style={{ maxWidth: "1840px", margin: "0 auto" }}>
      <div
        data-cabecalho-fixo
        style={{
          marginBottom: "20px",
          borderBottom: "2px solid #ddd",
          paddingBottom: "10px",
          position: "sticky",
          top: 0,
          background: "#f8f9fa",
          zIndex: 100,
        }}
      >
        <Cabecalho
          titulo={cursoNome}
          subtitulo={curriculo ? `currículo ${formatarCurriculo(curriculo)}` : null}
          mode={mode}
          onAba={irParaAba}
        />
        {/* Faixa "Falta para se formar" em todas as abas (opção C, em teste) */}
        {mode !== "detalhes" && (
          <FaixaFalta
            falta={falta}
            linhas={linhasFalta}
            esp={ESP_CRED}
            semestres={stats.semPadrao}
            mobile={isMobile}
            onIr={irParaFalta}
            onAbrir={() => rastreio.registrar(EVENTOS.FALTA_ABERTA, { aba: NOME_ABA[mode] || mode })}
          />
        )}
        {/* Celular (13/12): o topo do Planejar numa linha (antes ocupava 42% da tela) */}
        {mode === "planejamento" && isMobile && (
          <TopoPlanejar
            cred={stats.credPlan}
            min={MIN_CRED}
            esp={ESP_CRED}
            max={MAX_CRED}
            sugerindo={sugerindo}
            temSugestao={Boolean(sugestao)}
            onSugerir={planejarBloqueado ? null : sugerirMaterias}
            aviso={
              (stats.credPlan > MAX_CRED || resumoSugestao) && (
                <>
                  <AvisoMaximo cred={stats.credPlan} max={MAX_CRED} />
                  {resumoSugestao}
                </>
              )
            }
          />
        )}
        {mode === "planejamento" && !isMobile && (
          <div
            style={{
              marginTop: "15px",
              padding: "10px",
              background: "#fff",
              borderLeft: "4px solid #db2777",
              borderRadius: "4px",
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <div>
              <div style={{ fontSize: "0.8rem", color: "#555" }}>
                Selecionado
              </div>
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "1.2rem",
                  color: "#db2777",
                }}
              >
                {stats.credPlan} créditos
              </div>
              <AvisoMaximo cred={stats.credPlan} max={MAX_CRED} />
            </div>
            <div
              style={{ borderLeft: "1px solid #ddd", paddingLeft: "15px" }}
              title="Mín/Máx: limites de créditos por semestre; Esp: o ritmo esperado do currículo."
            >
              <div style={{ fontSize: "0.8rem", color: "#555" }}>Limites</div>
              <div style={{ fontSize: "0.9rem" }}>
                Mín: <strong>{MIN_CRED}</strong> | Esp:{" "}
                <strong>{ESP_CRED}</strong> | Máx: <strong>{MAX_CRED}</strong>
              </div>
              <div style={{ fontSize: "0.65rem", color: "#9ca3af", marginTop: "2px" }}>
                Mín/Máx por semestre · Esp = ritmo do currículo
              </div>
            </div>
            {/* Sugestão inteligente: botão + resumo/avisos. Some com o gate
                do Planejar fechado (sem histórico não há o que sugerir). */}
            {!planejarBloqueado && (
              <div style={{ textAlign: "center" }}>
                <button
                  onClick={sugerirMaterias}
                  disabled={sugerindo}
                  style={{
                    background: sugestao ? "#6b7280" : "#db2777",
                    color: "white",
                    border: "none",
                    padding: "10px 16px",
                    borderRadius: "6px",
                    fontWeight: "bold",
                    cursor: sugerindo ? "wait" : "pointer",
                    fontSize: "0.85rem",
                    opacity: sugerindo ? 0.7 : 1,
                  }}
                >
                  {sugerindo
                    ? "Buscando turmas..."
                    : sugestao
                    ? "Limpar sugestões"
                    : "✨ Sugerir matérias"}
                </button>
                {sugestao && (
                  <div
                    style={{
                      fontSize: "0.65rem",
                      color: "#6b7280",
                      marginTop: "4px",
                      maxWidth: "230px",
                      lineHeight: "1.4",
                    }}
                  >
                    {resumoSugestao}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {planejarBloqueado && (
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto 15px auto",
            padding: "24px 26px",
            background: "white",
            borderLeft: "5px solid #db2777",
            borderRadius: "8px",
            color: "#374151",
            lineHeight: "1.6",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ marginTop: 0, color: "#db2777", fontSize: "1.15rem" }}>
            Antes de planejar, preencha o seu Histórico
          </h3>
          <p style={{ margin: "0 0 12px 0" }}>
            É o seu histórico que diz o que você já pode cursar — sem ele, o
            Planejar não tem como te ajudar.
          </p>
          <p style={{ margin: "0 0 12px 0" }}>
            Se você é calouro: calma! Na UFSC o primeiro semestre já vem montado
            — você ainda não escolhe matérias nem horários. Guarde o PlanGrad
            para a matrícula do segundo semestre. 😉
          </p>
          <p style={{ margin: "0 0 20px 0" }}>
            Já cursou algum semestre, mas não foi aprovado em nenhuma matéria?
            Sem julgamentos — pode seguir em frente.
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              onClick={() => irParaAba("historico")}
              style={{
                background: "#374151",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Ir para o Histórico
            </button>
            <button
              onClick={() => {
                setSemHistOverride(true);
                localStorage.setItem(
                  `ufsc_${cursoKey}_planejar_sem_hist`,
                  "sim"
                );
              }}
              style={{
                background: "transparent",
                color: "#6b7280",
                border: "1px solid #d1d5db",
                padding: "12px 20px",
                borderRadius: "8px",
                fontWeight: "normal",
                cursor: "pointer",
              }}
            >
              Não concluí nenhuma matéria — continuar
            </button>
          </div>
        </div>
      )}

      {mode === "detalhes" && (
        <Inicio
          cursoKey={cursoKey}
          escolha={escolha}
          feitas={done.length}
          noPlano={plan.length}
          onConfirmar={(nova) => {
            onConfirmarCurso(nova);
            // mesmo curso: o Planejador não é recriado, então troca de aba aqui
            if (nova.key === cursoKey) irParaAba("historico");
          }}
          onContinuar={() => irParaAba(done.length === 0 ? "historico" : "planejamento")}
          onImportar={onImportar}
          feitasDe={feitasDe}
        />
      )}

      {mode === "grade" && (
        <GradeHoraria
          plan={plan}
          db={db}
          curriculo={dbCompleto}
          cursoKey={cursoKey}
          onRemoverDoPlan={(id) => setPlan((p) => p.filter((x) => x !== id))}
          onExtrasFora={(lista) =>
            setPlanoExtras((l) => {
              const novas = lista.filter((e) => !l.some((x) => x.id === e.id));
              return novas.length > 0 ? [...l, ...novas] : l;
            })
          }
          onAdicionarAoPlan={(id) =>
            setPlan((p) => (p.includes(id) ? p : [...p, id]))
          }
          onTrocarNoPlano={(saem, entram) =>
            setPlan((p) => [...p.filter((x) => !saem.includes(x)), ...entram.filter((x) => !p.includes(x))])
          }
          importancia={importanciaPlano}
          semestresSem={semestresSem}
          abrirConflitos={abrirConflitos}
          onConflitosAbertos={() => setAbrirConflitos(false)}
          onProxima={() => irParaAba("relatorio")}
          ranqueadas={ranqueadasSugestao}
          espCred={ESP_CRED}
          maxCred={MAX_CRED}
          sugestao={sugestaoGrade}
          onSugestao={setSugestaoGrade}
        />
      )}

      {(mode === "historico" || mode === "planejamento") && (
        <>
          {/* Topo do Histórico: instrução, importar e o quadro "Optativas" (opção C,
              04/12). No PC lado a lado; no celular um embaixo do outro. A
              importação some enquanto a conferência está aberta. */}
          {mode === "historico" && (() => {
            const comZona = importacao.fase === "parado";
            const instrucao = (
              <IntroAba cor="#374151" estilo={isMobile ? undefined : { margin: 0, maxWidth: "none" }}>
                <strong>Marque tudo que você já passou</strong>, inclusive as
                optativas ({isMobile ? "no quadro Optativas, logo abaixo" : "no quadro Optativas, aqui ao lado"}).
                Toque nas matérias em que você foi aprovado: elas ficam cinza. É esse
                histórico que destrava as matérias que você pode cursar a seguir.
              </IntroAba>
            );
            const quadro = <QuadroOptativas contagem={contagemOpt} onAbrir={() => abrirGaveta("optativas", "cartao")} />;
            const zona = comZona && <ZonaImportar variante="historico" lado={!isMobile} onArquivo={importacao.ler} />;
            if (isMobile)
              return (
                <>
                  {instrucao}
                  <div style={{ maxWidth: "1000px", margin: "0 auto 16px auto" }}>{quadro}</div>
                  {zona}
                </>
              );
            return (
              <div
                data-topo-historico
                style={{
                  maxWidth: "1280px",
                  margin: "0 auto 16px auto",
                  display: "grid",
                  gridTemplateColumns: comZona
                    ? "minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 0.9fr)"
                    : "minmax(0, 2.2fr) minmax(0, 0.9fr)",
                  gap: "14px",
                  alignItems: "stretch",
                }}
              >
                {instrucao}
                {zona}
                {quadro}
              </div>
            );
          })()}
          {mode === "historico" && <PainelImportacao imp={importacao} nomeCursoAtual={cursoNome} />}
          {/* Optativas e outros requisitos: gaveta aberta pelo quadro do topo ou pelo painel "Falta" */}
          {mode === "historico" && (
            <GavetaOptativas mobile={isMobile} aberta={!!gaveta} foco={gaveta} onFechar={() => setGaveta(null)}>
              {cartoesOptativas}
            </GavetaOptativas>
          )}
          {/* Por que a matéria está trancada (tocou/clicou numa trancada no Planejar) */}
          {mode === "planejamento" && explica && porIdCompleto[explica.id] && (
            <ExplicaTrancada
              materia={porIdCompleto[explica.id]}
              info={infoTrancada(explica.id)}
              mobile={isMobile}
              ancora={explica.ancora}
              onFechar={() => setExplica(null)}
            />
          )}
          {/* Celular: folha da matéria tocada e a lista do plano */}
          {mode === "planejamento" && isMobile && folhaMat && porIdCompleto[folhaMat] && (() => {
            const d = dadosFolhaMateria(folhaMat);
            return (
              <FolhaMateria
                {...d}
                noPlano={plan.includes(folhaMat)}
                onPor={() => {
                  if (!plan.includes(folhaMat)) setPlan([...plan, folhaMat]);
                  setFolhaMat(null);
                }}
                onTirar={() => {
                  tirarDoPlano(folhaMat);
                  setFolhaMat(null);
                }}
                onFechar={() => setFolhaMat(null)}
              />
            );
          })()}
          {mode === "planejamento" && isMobile && folhaPlano && (
            <FolhaPlano
              itens={itensPlano}
              cred={stats.credPlan}
              onTirar={tirarDoPlano}
              onGrade={() => {
                setFolhaPlano(false);
                irParaAba("grade");
              }}
              onFechar={() => setFolhaPlano(false)}
            />
          )}
          {/* Topo do Planejar: instrução e o quadro "Optativas" (opção A, 06/12).
              No PC lado a lado; no celular um embaixo do outro. */}
          {mode === "planejamento" && !planejarBloqueado && (() => {
            const temOpt = classifOpt.escolhas.length > 0;
            const instrucao = (
              <IntroAba cor="#db2777" estilo={isMobile ? undefined : { margin: 0, maxWidth: "none" }}>
                {isMobile ? (
                  <>
                    <strong>Monte o próximo semestre.</strong> As matérias em verde
                    já estão liberadas. Toque numa para ver o que ela destrava e
                    pôr no plano (ela fica rosa e segue para a Grade). Toque numa
                    apagada para ver o que falta para ela.{temOpt && " As optativas ficam no quadro Optativas, logo abaixo."}
                  </>
                ) : (
                  <>
                    <strong>Monte o próximo semestre.</strong> As matérias em verde
                    já estão liberadas para você. Passe o mouse numa matéria para
                    ver o que ela destrava (amarelo/laranja) e o que ainda falta
                    para ela (vermelho). Clique para confirmar — ela fica rosa e vai
                    para a sua lista. Clicando numa apagada, você vê o que falta
                    para ela.{temOpt && " As optativas ficam no quadro Optativas, aqui ao lado."}
                  </>
                )}
              </IntroAba>
            );
            if (!temOpt) return <IntroAba cor="#db2777">{instrucao.props.children}</IntroAba>;
            const nSug = sugeridasOpt.size;
            const quadro = (
              <QuadroOptativas
                contagem={contagemOpt}
                noPlano={Math.max(0, contagemPlano.total - contagemOpt.total)}
                acao="Escolher optativas para o semestre"
                nota={nSug > 0 ? `${nSug} optativa${nSug > 1 ? "s sugeridas" : " sugerida"} para o seu semestre` : null}
                onAbrir={() => abrirGaveta("optativas", "planejar")}
              />
            );
            if (isMobile)
              return (
                <>
                  {instrucao}
                  <div style={{ maxWidth: "1000px", margin: "0 auto 16px auto" }}>{quadro}</div>
                </>
              );
            return (
              <div
                data-topo-planejar
                style={{
                  maxWidth: "1280px",
                  margin: "0 auto 16px auto",
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 2.2fr) minmax(0, 0.9fr)",
                  gap: "14px",
                  alignItems: "stretch",
                }}
              >
                {instrucao}
                {quadro}
              </div>
            );
          })()}
          {/* Gaveta das optativas no Planejar: "Pôr no plano" no lugar de "Já fiz" */}
          {mode === "planejamento" && (
            <GavetaOptativas mobile={isMobile} aberta={!!gaveta} foco={gaveta} onFechar={() => setGaveta(null)} rotulo="Optativas para o semestre">
              {gaveta && (
                <CartaoOptativasPlanejar
                  db={db}
                  classif={classifOpt}
                  regra={regraOpt}
                  contagem={contagemOpt}
                  comPlano={contagemPlano}
                  situacao={situacaoDasOptativas({
                    escolhas: classifOpt.escolhas,
                    cumpridas: cumpridas.ok,
                    plano: plan,
                    porQue: infoTrancada,
                    turmas: turmasSemestre.turmas,
                    sugeridas: sugeridasOpt,
                    naoCabe: naoCabeOpt,
                  })}
                  turmas={turmasSemestre}
                  cumpridas={okLista}
                  livres={livres}
                  planoExtras={extrasNoPlano.filter((e) => !db.some((m) => m.id === e.id))}
                  onPor={porNoPlano}
                  onPorFora={porForaNoPlano}
                  onTirar={tirarDoPlano}
                />
              )}
            </GavetaOptativas>
          )}
        </>
      )}

      {mode === "relatorio" ? (
        <Relatorio
          cursoKey={cursoKey}
          cursoNome={curriculo ? `${cursoNome} (currículo ${formatarCurriculo(curriculo)})` : cursoNome}
          db={dbCompleto}
          plan={plan}
          stats={stats}
          espCred={ESP_CRED}
          falta={falta}
          linhasFalta={linhasFalta}
          onLimpar={limparDados}
          onResolverNaGrade={() => {
            setAbrirConflitos(true);
            irParaAba("grade");
          }}
        />
      ) : (
        (mode === "historico" ||
          (mode === "planejamento" && !planejarBloqueado)) &&
        (db.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666", padding: "30px" }}>
            Nenhuma matéria para mostrar aqui.
          </p>
        ) : isMobile && mode === "planejamento" ? (
          /* Celular, Planejar (13/12): fileira de fases + seções, sem sanfona */
          <FasesCelular
            fases={FASES.map((f) => {
              const mats = db.filter((m) => m.fase === f);
              return {
                fase: f,
                mats,
                feitas: mats.filter((m) => feitasPlanejar.has(m.id)).length,
                noPlano: mats.filter((m) => map[m.id] === "planejado").length,
                liberadas: mats.filter((m) => map[m.id] === "disponivel").length,
              };
            }).filter((f) => f.mats.length > 0)}
            renderCartoes={cartoesDaFase}
          />
        ) : isMobile ? (
          /* MOBILE: accordion vertical — uma seção expansível por fase */
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {FASES.map((f) => {
              const matsDaFase = db.filter((m) => m.fase === f);
              if (matsDaFase.length === 0) return null;
              const feitas = matsDaFase.filter((m) =>
                feitasPlanejar.has(m.id)
              ).length;
              const aberta = abertas.has(f);
              return (
                <div
                  key={f}
                  style={{
                    background: "white",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    overflow: "hidden",
                  }}
                >
                  <button
                    onClick={() => toggleFase(f)}
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px",
                      border: "none",
                      background: aberta ? "#f3f4f6" : "white",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                      fontWeight: "bold",
                      color: "#374151",
                    }}
                  >
                    <span>{f}ª Fase</span>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: feitas === matsDaFase.length ? "#059669" : "#666",
                        fontWeight: "normal",
                      }}
                    >
                      {feitas}/{matsDaFase.length} feitas {aberta ? "▲" : "▼"}
                    </span>
                  </button>
                  {aberta && (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(150px, 1fr))",
                        gap: "8px",
                        padding: "10px",
                        borderTop: "1px solid #eee",
                      }}
                    >
                      {mode === "historico" && (
                        <div style={{ gridColumn: "1 / -1" }}>
                          <MarcarFase fase={f} ids={idsParaMarcarFase(matsDaFase)} feitas={okLista} onMarcar={marcarFase} />
                        </div>
                      )}
                      {cartoesDaFase(matsDaFase)}
                    </div>
                  )}
                </div>
              );
            })}

          </div>
        ) : (
          /* DESKTOP: colunas por fase com scroll horizontal. Wrapper relative
             para ancorar o fade minimalista da borda direita (indicador de que
             há mais fases fora da tela). */
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 0 }}>
          <div
            ref={mapaRef}
            onScroll={checarScrollMapa}
            style={{
              display: "flex",
              overflowX: "auto",
              gap: "10px",
              paddingBottom: "20px",
            }}
          >
            {FASES.map((f) => {
              const matsDaFase = db.filter((m) => m.fase === f);
              if (matsDaFase.length === 0) return null;
              return (
                <div
                  key={f}
                  style={{
                    minWidth: "150px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <h4
                    style={{
                      textAlign: "center",
                      margin: "0 0 5px 0",
                      color: "#666",
                    }}
                  >
                    {f}ª Fase
                  </h4>
                  {mode === "historico" && (
                    <MarcarFase fase={f} ids={idsParaMarcarFase(matsDaFase)} feitas={okLista} onMarcar={marcarFase} />
                  )}
                  {cartoesDaFase(matsDaFase)}
                </div>
              );
            })}

          </div>
          {mapaTemMais && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                bottom: 20,
                width: 32,
                pointerEvents: "none",
                background:
                  "linear-gradient(to right, rgba(248,249,250,0), rgba(248,249,250,0.92))",
              }}
            />
          )}
          </div>
          </div>
        ))
      )}

      {mode === "historico" && (
        <>
          <p
            style={{
              textAlign: "center",
              color: "#374151",
              marginTop: "24px",
              marginBottom: "4px",
            }}
          >
            Terminou de marcar? Agora veja o que já dá para cursar.
          </p>
          <BotaoProxima cor="#db2777" onClick={() => irParaAba("planejamento")}>
            Ir para o Planejamento →
          </BotaoProxima>
        </>
      )}
      {/* Celular: no lugar da legenda, "Seu plano: N matérias" + "Grade →" (fixo) */}
      {mode === "planejamento" && !planejarBloqueado && isMobile && (
        <RodapePlano itens={itensPlano} cred={stats.credPlan} onAbrir={() => setFolhaPlano(true)} onGrade={() => irParaAba("grade")} />
      )}
      {mode === "planejamento" && !planejarBloqueado && !isMobile && (
        <>
          <p
            style={{
              textAlign: "center",
              color: "#374151",
              marginTop: "24px",
              marginBottom: "4px",
            }}
          >
            Escolheu as matérias? Hora de encaixar os horários.
          </p>
          <BotaoProxima cor="#059669" onClick={() => irParaAba("grade")}>
            Montar a Grade de Horários →
          </BotaoProxima>
        </>
      )}

      {(mode === "historico" ||
        (mode === "planejamento" && !planejarBloqueado && !isMobile)) && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            background: "white",
            borderTop: "1px solid #ccc",
            padding: isMobile ? "6px 8px" : "10px",
            display: "flex",
            justifyContent: "center",
            gap: isMobile ? "8px" : "15px",
            fontSize: isMobile ? "0.7rem" : "0.75rem",
            flexWrap: "wrap",
            zIndex: 200,
          }}
        >
          {mode === "historico" ? (
            <>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    background: "#ffffff",
                    border: "1px solid #ccc",
                    marginRight: 5,
                  }}
                ></div>
                Não cursada
              </div>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    background: "#e5e7eb",
                    border: "1px solid #ccc",
                    marginRight: 5,
                  }}
                ></div>
                Concluída
              </div>
            </>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    background: "#e5e7eb",
                    border: "1px solid #ccc",
                    marginRight: 5,
                  }}
                ></div>
                Feito
              </div>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    background: "#dcfce7",
                    border: "2px solid #22c55e",
                    marginRight: 5,
                  }}
                ></div>
                Disponível
              </div>
              {isMobile && (
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      background: "#3b82f6",
                      marginRight: 5,
                    }}
                  ></div>
                  Simular (Azul)
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontWeight: "bold",
                  color: "#db2777",
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    background: "#f9a8d4",
                    border: "1px solid #ccc",
                    marginRight: 5,
                  }}
                ></div>
                CONFIRMADO (Rosa)
              </div>
              {sugestao && sugestao.qtd > 0 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    color: "#db2777",
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      background: "#dcfce7",
                      boxShadow: "0 0 0 2px #db2777",
                      marginRight: 6,
                    }}
                  ></div>
                  Sugerida
                </div>
              )}
              {!isMobile && (
                <>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        background: "#fef08a",
                        border: "1px solid #ccc",
                        marginRight: 5,
                      }}
                    ></div>
                    Destrava direto
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        background: "#ffedd5",
                        border: "1px solid #ccc",
                        marginRight: 5,
                      }}
                    ></div>
                    Destrava depois
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        background: "#fca5a5",
                        border: "1px solid #ccc",
                        marginRight: 5,
                      }}
                    ></div>
                    Falta fazer antes
                  </div>
                </>
              )}
              {/* Aviso dinâmico de pré-requisito de HORAS: quando a matéria em
                  foco no hover exige mais horas de curso do que o aluno tem,
                  mostra a exigência aqui na legenda (só desktop/hover). */}
              {!isMobile &&
                hoverId &&
                grafo.byId[hoverId] &&
                (grafo.byId[hoverId].reqHoras || 0) > stats.horasFeitas && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      width: "100%",
                      justifyContent: "center",
                      fontWeight: "bold",
                      color: "#78716c",
                    }}
                  >
                    {textoRodapeHoras(grafo.byId[hoverId], stats.horasFeitas)}
                  </div>
                )}
            </>
          )}
        </div>
      )}
      </div>
    </div>
  );
}

// --- COMPONENTE PAI ---
// localStorage pode estar bloqueado (aba anônima de alguns navegadores)
const armazenamento = () => {
  try {
    return window.localStorage;
  } catch (e) {
    return { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  }
};

export default function App() {
  // Sem curso padrão: na primeira visita a pessoa escolhe; depois, o site lembra
  // (src/cursos.js). Quem já usava o site e tem dados em um curso só cai nele.
  const [escolha, setEscolha] = useState(() => lerEscolhaSalva(armazenamento(), CURSOS));
  // aba em que o Planejador abre: Início ao voltar ao site, Histórico depois de escolher
  const [abaInicial, setAbaInicial] = useState("detalhes");
  const cursoKey = escolha ? escolha.key : null;
  const cursoInfo = (cursoKey && CURSOS[cursoKey]) || {};
  const item = cursoKey ? itemDaChave(cursoKey) : null;

  // Esp (créditos/semestre esperados) é data-driven: sai do próprio currículo
  // (ver espCredDoCurso). Recalcula ao trocar de curso — antes era 18 fixo, que
  // não existia em nenhum curso e inflava a previsão de conclusão.
  // Conta cada vaga uma vez (gêmeas e estágio de caminhos: src/equivalencias.js).
  const espCred = useMemo(() => {
    const contagem = analisarCurriculo(cursoInfo.disciplinas || [], cursoInfo.regras).contagem;
    return espCredDoCurso(contagem, cursoInfo.limites || {});
  }, [cursoInfo]);

  // Todo evento (inclusive os automáticos do PostHog) leva o curso ativo
  useEffect(() => {
    if (cursoKey) rastreio.definirCurso(cursoKey);
  }, [cursoKey]);

  const confirmarCurso = (nova) => {
    const mudou = nova.key !== cursoKey;
    // Eventos agendados ainda são do curso anterior: envia antes de trocar
    rastreio.descarregar();
    rastreio.definirCurso(nova.key);
    rastreio.registrar(EVENTOS.CURSO_ESCOLHIDO, {
      curso: nova.key,
      curriculo: (CURSOS[nova.key] || {}).curriculo,
      situacao: nova.situacao, // ok | falta | incompleto
    });
    // Curso novo: o Planejador é recriado já no Histórico (a troca de aba é aqui)
    if (mudou) rastreio.registrar(EVENTOS.ABA_ABERTA, { aba: NOME_ABA.historico });
    salvarEscolha(armazenamento(), nova);
    setAbaInicial("historico");
    setEscolha(nova);
  };

  // Importar o histórico: grava no curso do PDF, somando ao que já estava
  // marcado (nunca desmarca), e recria o Planejador já na aba Histórico.
  // Recriar é mais simples e seguro que sincronizar o estado. Sem aviso de
  // pronto (04/12): a conferência já mostrou o que seria marcado, e as matérias
  // aparecem cinza na hora.
  const [versao, setVersao] = useState(0);
  const feitasDe = (key) => {
    try {
      const v = JSON.parse(armazenamento().getItem(`ufsc_${key}_done`));
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  };
  const aplicarImportacao = ({ escolha: nova, marcar }) => {
    try {
      armazenamento().setItem(`ufsc_${nova.key}_done`, JSON.stringify(juntarFeitas(feitasDe(nova.key), marcar)));
    } catch (e) {
      // localStorage cheio ou bloqueado: nada a fazer, o Planejador recriado mostra o que ficou salvo
    }
    setVersao((v) => v + 1);
    if (nova.key !== cursoKey) confirmarCurso(nova);
    else setAbaInicial("historico");
  };

  if (!cursoKey)
    return <PaginaSemCurso onConfirmar={confirmarCurso} onImportar={aplicarImportacao} feitasDe={feitasDe} />;

  return (
    <Planejador
      key={`${cursoKey}#${versao}`}
      cursoKey={cursoKey}
      cursoNome={item ? item.nome : cursoInfo.nome}
      curriculo={cursoInfo.curriculo}
      db={cursoInfo.disciplinas || []}
      limites={cursoInfo.limites || {}}
      regras={cursoInfo.regras || {}}
      espCred={espCred}
      escolha={escolha}
      abaInicial={abaInicial}
      onConfirmarCurso={confirmarCurso}
      onImportar={aplicarImportacao}
      feitasDe={feitasDe}
    />
  );
}
