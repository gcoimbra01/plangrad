// --- ARQUIVO: src/App.js ---
import React, { useState, useMemo, useEffect, useRef } from "react";
import "./styles.css";
// Importando os dados do arquivo separado (database.js)
import { CURSOS, CENTROS } from "./database";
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
  ranquearDisponiveis,
  selecionarSugestoes,
} from "./sugestao";
import { EVENTOS, NOME_ABA, rastreio } from "./rastreio";
import { useEventoAoParar } from "./useRastreio";

const FASES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// --- COMPONENTES DE ONBOARDING / NAVEGAÇÃO GUIADA ---
// Faixa de introdução no topo de cada aba (cor = cor da aba). Texto curto,
// explicando em uma frase o que fazer ali. Definidos no módulo (fora do
// Planejador) para reuso; Grade.js e Relatorio.js replicam o padrão localmente
// para não criar import circular.
function IntroAba({ cor, children }) {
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
  db,
  limites,
  onCursoChange,
  listaCursos,
  espCred,
}) {
  // Carrega memoria do navegador ou inicia vazio
  const [done, setDone] = useState(
    () => JSON.parse(localStorage.getItem(`ufsc_${cursoKey}_done`)) || []
  );
  const [plan, setPlan] = useState(
    () => JSON.parse(localStorage.getItem(`ufsc_${cursoKey}_plan`)) || []
  );

  const [sel, setSel] = useState([]);
  // Matéria sob o mouse (só desktop): dispara o preview amarelo/laranja/vermelho
  const [hoverId, setHoverId] = useState(null);
  const [mode, setMode] = useState("detalhes");
  const [filtroCentro, setFiltroCentro] = useState("");
  const [buscaOptativa, setBuscaOptativa] = useState("");
  // Gate do Planejar: quem entra com o Histórico vazio precisa ou preencher o
  // Histórico ou optar explicitamente por continuar sem ele. A escolha fica
  // persistida por curso.
  const [semHistOverride, setSemHistOverride] = useState(
    () => localStorage.getItem(`ufsc_${cursoKey}_planejar_sem_hist`) === "sim"
  );

  // Sugestão inteligente de matérias (botão da aba Planejar). NÃO persiste em
  // localStorage — morre ao limpar/recarregar. info indexa por código:
  // { [id]: { tipo: "sugerida"|"cortada"|"semTurmas", motivo?, conflitaCom? } }
  const [sugestao, setSugestao] = useState(null);
  const [sugerindo, setSugerindo] = useState(false);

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
      if (mats.length > 0 && mats.some((m) => !done.includes(m.id)))
        return new Set([f]);
    }
    return new Set([1]);
  });

  const MIN_CRED = 14;
  const MAX_CRED = 31;
  const ESP_CRED = espCred;

  // Salva no navegador automaticamente
  useEffect(() => {
    localStorage.setItem(`ufsc_${cursoKey}_done`, JSON.stringify(done));
    localStorage.setItem(`ufsc_${cursoKey}_plan`, JSON.stringify(plan));
  }, [done, plan, cursoKey]);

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
  const { map, stats } = useMemo(() => {
    const map = {};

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
    // senão o resultado dependeria da ordem das matérias no array — bug antigo)
    const doneSet = new Set(done);
    const equivCobertos = new Set(); // códigos cobertos por equivalência de matérias feitas
    let totalObrig = 0;
    let credFeitos = 0;
    let credFeitosObrig = 0;
    let credFeitosOpt = 0;
    let credPlan = 0;
    let horasFeitas = 0;

    db.forEach((m) => {
      if (m.tipo === "obrigatoria") totalObrig += m.cred;
      if (doneSet.has(m.id)) {
        credFeitos += m.cred;
        horasFeitas += m.cred * 18; // 1 crédito = 18 horas-aula
        if (m.tipo === "obrigatoria") credFeitosObrig += m.cred;
        else credFeitosOpt += m.cred;
        (m.equivalentes || []).flat().forEach((e) => equivCobertos.add(e));
      } else if (plan.includes(m.id)) {
        credPlan += m.cred;
      }
    });

    // Um código conta como cumprido se foi feito diretamente ou se alguma
    // matéria feita o tem como equivalente
    const codigoOk = (x) => doneSet.has(x) || equivCobertos.has(x);
    const reqOk = (m) => m.req.length === 0 || m.req.some((g) => g.every(codigoOk));

    // 2ª passada: estado visual de cada matéria
    db.forEach((m) => {
      let st = "trancado";
      const horasOk = horasFeitas >= (m.reqHoras || 0);

      if (doneSet.has(m.id)) st = "concluido";
      else if (plan.includes(m.id)) st = "planejado";
      else if (sel.includes(m.id)) st = "selecionado";
      else if (reqOk(m) && horasOk) st = "disponivel";

      if (st !== "concluido" && st !== "planejado" && st !== "selecionado") {
        const amarelo = sel.some((sId) => (tree[sId] || []).includes(m.id));
        const laranja = sel.some((sId) => getIndiretos(sId).has(m.id));
        if (amarelo) st = "amarelo";
        else if (laranja) st = "laranja";
      }
      map[m.id] = st;
    });

    // Restante = obrigatórias que faltam + carga mínima de optativas que falta
    const credOptAlvo = Math.ceil((limites?.cargaOptativas || 0) / 18);
    const restante =
      Math.max(0, totalObrig - credFeitosObrig) +
      Math.max(0, credOptAlvo - credFeitosOpt);
    const semPadrao = Math.ceil(restante / ESP_CRED);
    const ritmo = credPlan > 0 ? credPlan : ESP_CRED;
    const semRitmo = Math.ceil(restante / ritmo);
    const saldo = credPlan - ESP_CRED;

    return {
      map,
      stats: { credPlan, credFeitos, restante, semPadrao, semRitmo, saldo, horasFeitas },
    };
  }, [done, sel, plan, db, ESP_CRED, limites, grafo]);

  // Preview de hover (só desktop, aba Planejar): ao passar o mouse numa matéria,
  // calcula o que ela TRANCA (amarelo = direto, laranja = indireto) e o que a
  // está TRANCANDO (vermelho = pré-requisitos ainda não feitos, recursivo).
  // Não recolore matérias concluídas nem confirmadas — isso é decidido no render.
  const hoverPreview = useMemo(() => {
    if (isMobile || mode !== "planejamento" || !hoverId) return null;
    const { tree, byId } = grafo;

    // Códigos já cumpridos (feitos diretamente ou por equivalência de matéria feita)
    const doneSet = new Set(done);
    const equivCobertos = new Set();
    db.forEach((m) => {
      if (doneSet.has(m.id))
        (m.equivalentes || []).flat().forEach((e) => equivCobertos.add(e));
    });
    const codigoOk = (x) => doneSet.has(x) || equivCobertos.has(x);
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
  }, [hoverId, isMobile, mode, done, db, grafo]);

  // --- SUGESTÃO INTELIGENTE DE MATÉRIAS (botão da aba Planejar) ---
  // Orquestra a lógica pura de src/sugestao.js: ranqueia as disponíveis por
  // score e busca as turmas reais do MatrUFSC (mesma fonte da aba Grade) para
  // cortar sugestões 100% incompatíveis de horário com o plano/entre si.
  // Clicar de novo no botão limpa. Se o fetch falhar, sugere só pelo score.
  const sugerirMaterias = async () => {
    if (sugestao) {
      setSugestao(null);
      return;
    }
    setSugerindo(true);

    const doneSet = new Set(done);
    const disponiveis = db
      .filter((m) => map[m.id] === "disponivel")
      .map((m) => m.id);
    const faseEst = faseEstimada(db, doneSet);
    const ranqueadas = ranquearDisponiveis(
      db,
      grafo.tree,
      doneSet,
      disponiveis,
      faseEst
    );

    // Semestre/campus: os que o usuário já usa na Grade (prefs/snapshot);
    // sem pista, o default da Grade (semestre mais novo do index.json + FLO)
    let turmasPorCodigo = null;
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
      // Formato desconhecido = trata como falha (sugere só pelo score, com aviso)
      if (!formatoMatrufscValido(json)) throw new Error("formato MatrUFSC não reconhecido");
      turmasPorCodigo = extrairTurmas(json, new Set([...disponiveis, ...plan]));
    } catch (e) {
      turmasPorCodigo = null;
      avisoHorarios = true; // offline etc.: segue só com o score
    }

    const resultado = selecionarSugestoes({
      ranqueadas,
      credPlan: stats.credPlan,
      espCred: ESP_CRED,
      planIds: plan,
      turmasPorCodigo,
    });

    const info = {};
    resultado.sugeridas.forEach(
      (s) => (info[s.id] = { tipo: "sugerida", motivo: montarMotivo(s) })
    );
    resultado.cortadas.forEach(
      (c) => (info[c.id] = { tipo: "cortada", conflitaCom: c.conflitaCom })
    );
    resultado.semTurmas.forEach((id) => (info[id] = { tipo: "semTurmas" }));

    setSugestao({
      info,
      qtd: resultado.sugeridas.length,
      cred: resultado.credSugeridos,
      jaCompleto: resultado.jaCompleto,
      avisoHorarios,
    });
    setSugerindo(false);
    rastreio.registrar(EVENTOS.SUGESTAO_USADA, {
      sugeridas: resultado.sugeridas.length,
      creditos: resultado.credSugeridos,
      cortadas: resultado.cortadas.length,
      sem_turmas: resultado.semTurmas.length,
      ja_completo: resultado.jaCompleto,
      sem_horarios: avisoHorarios, // MatrUFSC falhou: sugeriu só pela pontuação
    });
  };

  const toggle = (id, stAtual) => {
    if (mode === "relatorio" || mode === "detalhes") return;
    if (mode === "historico") {
      if (done.includes(id)) {
        setDone(done.filter((c) => c !== id));
        setSel(sel.filter((s) => s !== id));
        setPlan(plan.filter((p) => p !== id));
      } else setDone([...done, id]);
    } else if (isMobile) {
      // MOBILE: fluxo em 2 toques (azul -> rosa), inalterado
      if (stAtual === "planejado") setPlan(plan.filter((p) => p !== id));
      else if (stAtual === "selecionado") {
        setSel(sel.filter((s) => s !== id));
        setPlan([...plan, id]);
      } else if (["disponivel", "amarelo", "laranja"].includes(stAtual)) {
        setSel([...sel, id]);
      }
    } else {
      // DESKTOP: 1 clique confirma direto. Ver o que trava agora é só o hover,
      // então não existe mais a etapa azul intermediária aqui.
      if (stAtual === "planejado") setPlan(plan.filter((p) => p !== id));
      else if (stAtual === "disponivel") setPlan([...plan, id]);
    }
  };

  // Limpeza total do curso (chamada pela aba Relatório, que faz a confirmação):
  // além do histórico/plano, remove as preferências e o snapshot da Grade
  const limparDados = () => {
    localStorage.removeItem(`ufsc_${cursoKey}_done`);
    localStorage.removeItem(`ufsc_${cursoKey}_plan`);
    Object.keys(localStorage)
      .filter((k) => k.startsWith(`ufsc_${cursoKey}_grade`))
      .forEach((k) => localStorage.removeItem(k));
    setDone([]);
    setPlan([]);
    setSel([]);
  };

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
    return (
      <div
        key={item.id}
        onClick={() => toggle(item.id, stBase)}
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
        style={{
          background: getColor(st),
          color: st === "selecionado" ? "white" : "black",
          border:
            st === "disponivel" ? "2px solid #22c55e" : "1px solid #ccc",
          borderRadius: "6px",
          padding: "8px",
          cursor: "pointer",
          fontSize: "0.85rem",
          boxShadow:
            sug && sug.tipo === "sugerida"
              ? "0 0 0 3px #db2777"
              : "0 1px 2px rgba(0,0,0,0.1)",
          outline: emFoco ? "2px solid #1e3a8a" : "none",
          opacity: st === "trancado" && mode === "planejamento" ? 0.4 : 1,
        }}
      >
        <div
          style={{
            fontWeight: "bold",
            fontSize: "0.8rem",
            marginBottom: "4px",
            color: st === "selecionado" ? "white" : "#333",
          }}
        >
          {item.id}
        </div>
        <div style={{ lineHeight: "1.2", marginBottom: "6px" }}>
          {item.nome}
        </div>
        {/* Rótulo discreto de pré-requisito de HORAS: aparece quando a matéria
            (não concluída/planejada) exige mais horas de curso do que o aluno já
            tem. Explica por que ela fica trancada sem parecer bug. Não é uma nova
            cor de estado — só um selo pequeno e sutil dentro do card. */}
        {stBase !== "concluido" &&
          stBase !== "planejado" &&
          (item.reqHoras || 0) > stats.horasFeitas && (
            <div
              style={{
                fontSize: "0.65rem",
                color: "#78716c",
                marginBottom: "6px",
                display: "flex",
                alignItems: "center",
                gap: "3px",
              }}
              title={`Requer ${item.reqHoras}h de curso — você tem ${stats.horasFeitas}h`}
            >
              ⏱ {item.reqHoras}h
            </div>
          )}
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
          </div>
        )}
        {sug && sug.tipo === "cortada" && (
          <div
            style={{
              fontSize: "0.65rem",
              color: "#9ca3af",
              marginBottom: "6px",
            }}
            title="Todas as turmas desta matéria chocam com as do seu plano/sugestões"
          >
            incompatível com {sug.conflitaCom}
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

  // --- VISUAL ---
  const cursosFiltrados = Object.entries(listaCursos).filter(([key, info]) => {
    if (!filtroCentro) return true;
    return info.centro === filtroCentro;
  });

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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <h1 style={{ color: "#1e3a8a", margin: "0", fontSize: "1.2rem" }}>
            {cursoNome}
          </h1>
          <div
            style={{
              display: "flex",
              gap: "4px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            {[
              ["detalhes", "0. Início", "#1e3a8a"],
              ["historico", "1. Histórico", "#374151"],
              ["planejamento", "2. Planejar", "#db2777"],
              ["grade", "3. Grade", "#059669"],
              ["relatorio", "4. Relatório", "#1e3a8a"],
            ].map(([m, rotulo, cor], i) => (
              <React.Fragment key={m}>
                {i > 0 && (
                  <span
                    style={{
                      color: "#9ca3af",
                      fontSize: isMobile ? "0.7rem" : "0.9rem",
                      userSelect: "none",
                    }}
                  >
                    ›
                  </span>
                )}
                <button
                  onClick={() => irParaAba(m)}
                  style={{
                    padding: isMobile ? "6px 9px" : "8px 12px",
                    borderRadius: "5px",
                    border: "none",
                    cursor: "pointer",
                    fontSize: isMobile ? "0.75rem" : undefined,
                    background: mode === m ? cor : "#e5e7eb",
                    color: mode === m ? "white" : "black",
                  }}
                >
                  {rotulo}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
        {mode === "planejamento" && (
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
                    {sugestao.jaCompleto
                      ? "Seu plano já atinge os créditos esperados do semestre."
                      : sugestao.qtd === 0
                      ? "Nenhuma sugestão possível — veja os avisos nos cards."
                      : `${sugestao.qtd} sugerida${
                          sugestao.qtd > 1 ? "s" : ""
                        } (${sugestao.cred} cr), com contorno rosa — clique para confirmar.`}
                    {sugestao.avisoHorarios &&
                      " Checagem de horários indisponível agora — sugerido só pelo currículo."}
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
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            background: "white",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              color: "#1e3a8a",
              borderBottom: "2px solid #eee",
              paddingBottom: "10px",
            }}
          >
            PlanGrad — planeje sua grade na UFSC
          </h2>

          <p style={{ lineHeight: "1.6", color: "#444", fontSize: "1.05rem" }}>
            Monte o seu semestre com calma: veja o que já cursou, descubra o que
            consegue pegar agora e encaixe os horários com turmas reais. Feito
            por um aluno, para alunos.
          </p>
          <p style={{ lineHeight: "1.6", color: "#444" }}>
            Para estudantes de graduação da UFSC que querem enxergar o curso
            inteiro num lugar só e decidir com segurança as matérias do próximo
            semestre. Hoje cobre 17 cursos do CTC.
          </p>

          {/* 4 passos, cada um com bolinha na cor da aba */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
              gap: "12px",
              margin: "24px 0",
            }}
          >
            {[
              ["1", "#374151", "Histórico", "Marque as matérias que você já passou. É isso que destranca as próximas."],
              ["2", "#db2777", "Planejar", "Veja o que você já pode cursar e monte a lista do próximo semestre."],
              ["3", "#059669", "Grade", "Escolha as turmas e encaixe os horários, sem conflito, com dados reais."],
              ["4", "#1e3a8a", "Relatório", "Baixe tudo em PDF ou .txt para levar na hora da matrícula."],
            ].map(([num, cor, titulo, texto]) => (
              <div
                key={num}
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  padding: "14px",
                  background: "#f9fafb",
                  border: "1px solid #eee",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: cor,
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "0.9rem",
                  }}
                >
                  {num}
                </div>
                <div
                  style={{
                    lineHeight: "1.45",
                    color: "#444",
                    fontSize: "0.9rem",
                  }}
                >
                  <strong style={{ color: cor }}>{titulo}</strong>
                  <br />
                  {texto}
                </div>
              </div>
            ))}
          </div>

          {/* Credibilidade e privacidade */}
          <div
            style={{
              margin: "20px 0",
              padding: "16px",
              background: "#f3f4f6",
              borderRadius: "8px",
              lineHeight: "1.6",
              color: "#444",
              fontSize: "0.9rem",
            }}
          >
            <p style={{ marginTop: 0 }}>
              <strong>De onde vêm os dados.</strong> Os currículos saem do CAGR
              (currículo oficial de cada curso) e as turmas e horários vêm do
              projeto MatrUFSC. Este site não tem vínculo oficial com a UFSC — na
              dúvida, confirme sempre no CAGR.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Seus dados ficam só no seu navegador.</strong> Nada é
              enviado para nenhum servidor: tudo que você marca fica salvo aqui
              no seu aparelho, e você pode apagar quando quiser na aba Relatório.
            </p>
          </div>

          <div
            style={{
              margin: "20px 0",
              padding: "15px",
              background: "#fef9c3",
              borderLeft: "5px solid #eab308",
              borderRadius: "4px",
              color: "#854d0e",
              lineHeight: "1.5",
            }}
          >
            <strong>⚠️ Atenção:</strong> sou estudante de Engenharia de Produção
            e ainda estou aprendendo a programar (com uma boa ajuda de IA). Pode
            haver erros — sempre confira os dados com o currículo oficial no
            CAGR.
          </div>

          {/* Roadmap / o que ainda está em construção (versão de testes) */}
          <div
            style={{
              margin: "20px 0",
              padding: "16px",
              background: "#eff6ff",
              borderLeft: "5px solid #1e3a8a",
              borderRadius: "4px",
              color: "#1e3a54",
              lineHeight: "1.55",
            }}
          >
            <p style={{ marginTop: 0, marginBottom: "8px" }}>
              <strong>🚧 Versão de testes (MVP).</strong> Algumas partes ainda
              estão cruas e outras vêm por aí. Se você está testando, é bom saber:
            </p>
            <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "0.9rem" }}>
              <li>
                <strong>Optativas:</strong> a busca de optativas está numa versão
                inicial (V0) e ainda é bem limitada — vai melhorar.
              </li>
              <li>
                <strong>Curso inteiro:</strong> em breve, um planejador que monta a
                grade de todos os semestres até a formatura (hoje a sugestão cobre
                um semestre por vez).
              </li>
              <li>
                <strong>Salvar grades:</strong> em breve dará para salvar várias
                versões da grade de horários e alternar entre elas.
              </li>
              <li>
                <strong>Mais cursos:</strong> por enquanto só os 17 cursos do CTC;
                outros centros virão depois.
              </li>
            </ul>
          </div>

          <div
            style={{
              background: "#f3f4f6",
              padding: "20px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          >
            <h3 style={{ marginTop: 0, color: "#333" }}>
              Comece aqui: escolha seu curso
            </h3>
            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "bold",
                  color: "#555",
                }}
              >
                1. Selecione o Centro:
              </label>
              <select
                value={filtroCentro}
                onChange={(e) => setFiltroCentro(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                  fontSize: "1rem",
                  cursor: "pointer",
                }}
              >
                <option value="">Todos os Centros</option>
                {CENTROS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "bold",
                  color: "#555",
                }}
              >
                2. Selecione o Curso:
              </label>
              <select
                value={cursoKey}
                onChange={(e) => onCursoChange(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                  fontSize: "1rem",
                  cursor: "pointer",
                }}
              >
                {cursosFiltrados.length === 0 ? (
                  <option disabled>Nenhum curso encontrado neste centro</option>
                ) : (
                  <>
                    <option value="" disabled>
                      Selecione o curso...
                    </option>
                    {cursosFiltrados.map(([key, info]) => (
                      <option key={key} value={key}>
                        {info.nome}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </div>
            <div
              style={{
                marginTop: "12px",
                fontSize: "0.85rem",
                color: "#555",
              }}
            >
              Curso ativo: <strong>{cursoNome}</strong>. Todos os dados abaixo
              são deste curso.
            </div>
          </div>

          <p
            style={{
              marginTop: "24px",
              textAlign: "center",
              color: "#444",
              lineHeight: "1.6",
            }}
          >
            Curso escolhido? O próximo passo é marcar o que você já cursou.
          </p>
          <div style={{ display: "flex", justifyContent: "center", margin: "8px 0 10px 0" }}>
            <button
              onClick={() => irParaAba("historico")}
              style={{
                background: "#374151",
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
              Começar pelo Histórico →
            </button>
          </div>

          <div style={{ marginTop: "30px" }}>
            <h3 style={{ fontSize: "1.1rem", color: "#333" }}>Links Úteis</h3>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <a
                href="https://cagr.sistemas.ufsc.br/"
                target="_blank"
                rel="noreferrer"
                style={{
                  textDecoration: "none",
                  background: "#eee",
                  padding: "8px 16px",
                  borderRadius: "5px",
                  color: "#1e3a8a",
                  fontWeight: "bold",
                }}
              >
                CAGR
              </a>
              <a
                href="https://matrufsc.caravela.club/"
                target="_blank"
                rel="noreferrer"
                style={{
                  textDecoration: "none",
                  background: "#eee",
                  padding: "8px 16px",
                  borderRadius: "5px",
                  color: "#1e3a8a",
                  fontWeight: "bold",
                }}
              >
                MatrUFSC
              </a>
              <a
                href="https://producao.ufsc.br/"
                target="_blank"
                rel="noreferrer"
                style={{
                  textDecoration: "none",
                  background: "#eee",
                  padding: "8px 16px",
                  borderRadius: "5px",
                  color: "#1e3a8a",
                  fontWeight: "bold",
                }}
              >
                Site do Curso
              </a>
            </div>
          </div>

          <div
            style={{
              marginTop: "50px",
              borderTop: "2px solid #eee",
              paddingTop: "20px",
              color: "#666",
              fontSize: "0.9rem",
              lineHeight: "1.6",
            }}
          >
            <p>
              <strong>Criador:</strong> Gabriel Coimbra
            </p>
            <p>
              <strong>LinkedIn:</strong>{" "}
              <a
                href="https://www.linkedin.com/in/gabrielcmbarreto/"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#1e3a8a",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                gabrielcmbarreto
              </a>
            </p>
            <p>
              Encontrou algum bug ou tem uma sugestão? Se quiser dar uma força,
              pode reportar para <strong>ogabriel.coimbra@gmail.com</strong>{" "}
              (envie com carinho, por favor! ❤️)
            </p>
          </div>
        </div>
      )}

      {mode === "grade" && (
        <GradeHoraria
          plan={plan}
          db={db}
          cursoKey={cursoKey}
          onRemoverDoPlan={(id) => setPlan(plan.filter((p) => p !== id))}
          onAdicionarAoPlan={(id) =>
            setPlan((p) => (p.includes(id) ? p : [...p, id]))
          }
          onProxima={() => irParaAba("relatorio")}
        />
      )}

      {(mode === "historico" || mode === "planejamento") && (
        <>
          {mode === "historico" && (
            <IntroAba cor="#374151">
              <strong>Marque tudo que você já passou.</strong> Toque nas matérias
              que você já foi aprovado — elas ficam cinza. É esse histórico que
              destrava as matérias que você pode cursar a seguir. Não precisa
              caprichar na ordem, só marcar.
            </IntroAba>
          )}
          {mode === "planejamento" && !planejarBloqueado && (
            <IntroAba cor="#db2777">
              {isMobile ? (
                <>
                  <strong>Monte o próximo semestre.</strong> As matérias em verde
                  já estão liberadas. Toque uma vez para simular (azul) e de novo
                  para confirmar (rosa) — as confirmadas entram na sua lista e
                  seguem para a Grade.
                </>
              ) : (
                <>
                  <strong>Monte o próximo semestre.</strong> As matérias em verde
                  já estão liberadas para você. Passe o mouse numa matéria para
                  ver o que ela destrava (amarelo/laranja) e o que ainda falta
                  para ela (vermelho). Clique para confirmar — ela fica rosa e vai
                  para a sua lista.
                </>
              )}
            </IntroAba>
          )}
        </>
      )}

      {mode === "relatorio" ? (
        <Relatorio
          cursoKey={cursoKey}
          cursoNome={cursoNome}
          db={db}
          plan={plan}
          stats={stats}
          espCred={ESP_CRED}
          onLimpar={limparDados}
        />
      ) : (
        (mode === "historico" ||
          (mode === "planejamento" && !planejarBloqueado)) &&
        (db.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666", padding: "30px" }}>
            Nenhuma matéria para mostrar aqui.
          </p>
        ) : isMobile ? (
          /* MOBILE: accordion vertical — uma seção expansível por fase */
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {FASES.map((f) => {
              const matsDaFase = db.filter((m) => m.fase === f);
              if (matsDaFase.length === 0) return null;
              const feitas = matsDaFase.filter((m) =>
                done.includes(m.id)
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
                      {matsDaFase.map(cardMateria)}
                    </div>
                  )}
                </div>
              );
            })}

            {/* OPTATIVAS (mobile) */}
            {db.some((m) => m.fase === 0) && (
              <div
                key="optativas"
                style={{
                  background: "white",
                  borderRadius: "8px",
                  border: "1px dashed #1e3a8a",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => toggleFase("opt")}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px",
                    border: "none",
                    background: abertas.has("opt") ? "#eff6ff" : "white",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    fontWeight: "bold",
                    color: "#1e3a8a",
                  }}
                >
                  <span>Optativas Extras</span>
                  <span style={{ fontSize: "0.75rem", fontWeight: "normal" }}>
                    {abertas.has("opt") ? "▲" : "▼"}
                  </span>
                </button>
                {abertas.has("opt") && (
                  <div style={{ padding: "10px", borderTop: "1px solid #eee" }}>
                    <p style={{ margin: "0 0 10px 0", fontSize: "0.75rem", color: "#92400e", background: "#fef9c3", border: "1px solid #fde68a", borderRadius: "4px", padding: "6px 8px", lineHeight: 1.4 }}>
                      ⚠ As optativas ainda estão numa versão inicial (V0): a busca é
                      limitada e pode faltar coisa. Vai melhorar em breve.
                    </p>
                    <input
                      type="text"
                      placeholder="Buscar optativa..."
                      value={buscaOptativa}
                      onChange={(e) => setBuscaOptativa(e.target.value)}
                      style={{
                        padding: "8px",
                        borderRadius: "4px",
                        border: "1px solid #ccc",
                        marginBottom: "10px",
                        width: "100%",
                        boxSizing: "border-box",
                      }}
                    />
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(150px, 1fr))",
                        gap: "8px",
                      }}
                    >
                      {db
                        .filter(
                          (m) =>
                            m.fase === 0 &&
                            (m.nome
                              .toLowerCase()
                              .includes(buscaOptativa.toLowerCase()) ||
                              m.id
                                .toLowerCase()
                                .includes(buscaOptativa.toLowerCase()))
                        )
                        .map(cardMateria)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* DESKTOP: colunas por fase com scroll horizontal. Wrapper relative
             para ancorar o fade minimalista da borda direita (indicador de que
             há mais fases fora da tela). */
          <div style={{ position: "relative" }}>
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
                  {matsDaFase.map(cardMateria)}
                </div>
              );
            })}

            {/* ABA DE OPTATIVAS (desktop) */}
            {db.some((m) => m.fase === 0) && (
              <div
                key="optativas"
                style={{
                  minWidth: "165px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  borderLeft: "2px dashed #ccc",
                  paddingLeft: "12px",
                }}
              >
                <h4
                  style={{
                    textAlign: "center",
                    margin: "0 0 5px 0",
                    color: "#1e3a8a",
                  }}
                >
                  Optativas Extras
                </h4>
                <p style={{ margin: "0 0 10px 0", fontSize: "0.72rem", color: "#92400e", background: "#fef9c3", border: "1px solid #fde68a", borderRadius: "4px", padding: "6px 8px", lineHeight: 1.4 }}>
                  ⚠ Versão inicial (V0): busca limitada, pode faltar coisa. Vai
                  melhorar em breve.
                </p>
                <input
                  type="text"
                  placeholder="Buscar optativa..."
                  value={buscaOptativa}
                  onChange={(e) => setBuscaOptativa(e.target.value)}
                  style={{
                    padding: "8px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    marginBottom: "10px",
                  }}
                />
                {db
                  .filter(
                    (m) =>
                      m.fase === 0 &&
                      (m.nome
                        .toLowerCase()
                        .includes(buscaOptativa.toLowerCase()) ||
                        m.id
                          .toLowerCase()
                          .includes(buscaOptativa.toLowerCase()))
                  )
                  .map(cardMateria)}
              </div>
            )}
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
      {mode === "planejamento" && !planejarBloqueado && (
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
        (mode === "planejamento" && !planejarBloqueado)) && (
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
                    ⏱ requer {grafo.byId[hoverId].reqHoras}h de curso — você tem{" "}
                    {stats.horasFeitas}h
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
export default function App() {
  // Inicia com prod_plena por padrão
  const [inicial, setInicial] = useState("prod_plena");
  const cursoInfo = CURSOS[inicial] || {};

  // Esp (créditos/semestre esperados) é data-driven: sai do próprio currículo
  // (ver espCredDoCurso). Recalcula ao trocar de curso — antes era 18 fixo, que
  // não existia em nenhum curso e inflava a previsão de conclusão.
  const espCred = useMemo(() => {
    const c = CURSOS[inicial] || {};
    return espCredDoCurso(c.disciplinas || [], c.limites || {});
  }, [inicial]);

  // Todo evento (inclusive os automáticos do PostHog) leva o curso ativo
  useEffect(() => {
    rastreio.definirCurso(inicial);
  }, [inicial]);

  const trocarCurso = (novo) => {
    // Eventos agendados ainda são do curso anterior: envia antes de trocar
    rastreio.descarregar();
    rastreio.definirCurso(novo);
    rastreio.registrar(EVENTOS.CURSO_ESCOLHIDO, { curso: novo });
    setInicial(novo);
  };

  return (
    <Planejador
      key={inicial}
      cursoKey={inicial}
      cursoNome={cursoInfo.nome}
      db={cursoInfo.disciplinas || []}
      limites={cursoInfo.limites || {}}
      espCred={espCred}
      listaCursos={CURSOS}
      onCursoChange={trocarCurso}
    />
  );
}
