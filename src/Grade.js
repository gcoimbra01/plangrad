// --- ARQUIVO: src/Grade.js ---
// Grade de horários com dados reais de turmas (fonte: MatrUFSC), com UX
// inspirada no MatrUFSC original (matrufsc.github.io):
//   - Busca para adicionar qualquer matéria do semestre
//   - Tabela de matérias reordenável (arraste pelo ⋮⋮) com cores e checkbox
//   - Clique na matéria -> painel de turmas + pré-visualização dos horários
//     possíveis dela na grade (células tracejadas)
//   - Turmas com horários idênticos agrupadas
//   - Conflitos de horário (06/12/2026, src/conflitos.js): cada linha diz com
//     quem bate, a barra laranja leva ao modo "Mostrar só os conflitos" e a
//     grade pinta os choques de laranja (ConflitosGrade.js, GradeSemana.js)
//   - Painel de turmas (PainelTurmas.js): as que não cabem ficam cinza e no
//     fim; lotada e sem vagas oferecidas ficam fora das combinações até o aluno
//     marcar mesmo assim (`turmasForcadas`)
//   - Compromissos fixos (06/12/2026, src/compromissos.js): entram nas
//     combinações como uma "matéria" fixa que nunca sai; ficam nas preferências
//     do semestre (`compromissos`) e vão para a grade do Relatório
//   - "Sugerir matérias" (06/12/2026, SugerirGrade.js + motorSugestao.js, o
//     mesmo motor do Planejar): as sugeridas ficam na lista e tracejadas na
//     grade até o aluno tocar em "Manter" (entra no plano) ou ×. O estado mora
//     no App.js, para sobreviver à troca de aba; some ao trocar de semestre
//   - "Limpar seleção" global e "limpar turmas" por matéria
//   - Combinações sem conflito com paginador editável; escolhas persistidas
import React, { useState, useMemo, useEffect, useRef } from "react";
import { useIsMobile, useIsTouch, useIsLargo } from "./useMedia";
import { lerDisciplinaMatrufsc, formatoMatrufscValido } from "./sugestao";
import { EVENTOS, rastreio } from "./rastreio";
import { filtrarBusca, normalizarBusca, indiceDoCurriculo, prioridadeNoCurriculo } from "./busca";
import ResultadosBusca from "./ResultadosBusca";
import LinhaMateria from "./LinhaMateria";
import { equivalentesComTurma } from "./equivalencias";
import {
  gerarCombinacoes,
  cabemJuntas,
  analisarConflitos,
  outraTurmaResolve,
  combinacaoParcial,
  situacaoDosHorarios,
  situacaoVaga,
  turmaAtiva,
  textoCelulas,
} from "./conflitos";
import GradeSemana from "./GradeSemana";
import { faixaDe } from "./faixasGrade";
import PainelTurmas from "./PainelTurmas";
import { BarraConflitos, ModoConflitos, AvisoResolvido } from "./ConflitosGrade";
import { nomesDosCompromissos, compromissoComoMateria, textoCompromisso, novoId } from "./compromissos";
import { BarraCompromissos, FormCompromisso, LinhaCompromisso } from "./CompromissosGrade";
import { linhasDaNota, materiaDoGrupo, materiaParaMotor, montarSugestao, motivoDaSugerida, textoSobrecarga } from "./motorSugestao";
import { montarTrocas } from "./trocarMateria";
import { ConfirmarTroca } from "./ConfirmarTroca";
import { AvisoMaximo } from "./AvisoMaximo";
import { BarraSugeridas, BotaoSugerir, CartaoGradeLeve, LinhaSugerida, NotaSugestao } from "./SugerirGrade";
import { lerPreferencias, salvarPreferencias, ordenarCombinacoes, linhaDaCombinacao, resumoDaJanela, nomesDosEvitar, textoEvitar, celulasEvitar, quantasAtivas } from "./preferencias";
import { BotaoPreferencias, JanelaPreferencias, LinhaPreferencias } from "./PreferenciasHorario";
import { assinatura, ehFavorita, alternarFavorita, soAsFavoritas, posicaoDe, lerFavoritas } from "./favoritas";
import { BarraFavoritas } from "./FavoritasGrade";
import { FolhaTurmas, FolhaBusca, AcoesGrade, RodapeConflito, EspacoRodape } from "./FolhaGrade";
import { Instrucao, RodapeSeguir } from "./AbasCelular";

// Onboarding local (mesmo padrão do App.js, replicado inline para evitar import
// circular): faixa de introdução e botão "próximo passo".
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

function BotaoProxima({ cor, onClick, children }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "16px 0 8px 0" }}>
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

const MATRUFSC_BASE = "https://matrufsc.github.io/data";

const SLOTS = [
  "0730", "0820", "0910", "1010", "1100",
  "1330", "1420", "1510", "1620", "1710",
  "1830", "1920", "2020", "2110",
];
const CAMPI = { FLO: "Florianópolis", JOI: "Joinville", CBS: "Curitibanos", ARA: "Araranguá", BLN: "Blumenau" };

// Sem laranja e sem vermelho (06/12/2026): laranja é a cor do conflito e
// vermelho a de "sem turmas"/"Lotada"; na grade, matéria dessas cores parecia
// um choque. Com mais de 8 matérias, as cores repetem.
const PALETA = [
  { bg: "#cffafe", fg: "#155e75" },
  { bg: "#dcfce7", fg: "#166534" },
  { bg: "#fef9c3", fg: "#854d0e" },
  { bg: "#fce7f3", fg: "#9d174d" },
  { bg: "#ede9fe", fg: "#5b21b6" },
  { bg: "#e0e7ff", fg: "#3730a3" },
  { bg: "#d1fae5", fg: "#065f46" },
  { bg: "#f3f4f6", fg: "#374151" },
];

// "removidas" foi aposentada: o plano (aba Planejar) é a fonte única de verdade —
// remover uma matéria do plano na Grade a desconfirma também no Planejar.
// trocas (05/12/2026): { matéria do plano sem turma: [equivalentes usadas no lugar dela] }
// turmasForcadas (06/12/2026): turmas lotadas ou sem vagas oferecidas que o
// aluno marcou mesmo assim (sem isso, elas ficam fora das combinações)
// compromissos (06/12/2026): [{ id, nome, dias, inicio, fim, diaTodo }] — valem só para este semestre
// Quantas opções de troca o "‹ Opção 1 de N ›" mostra no máximo (11/12/2026)
const MAX_OPCOES_TROCA = 6;
// favoritas e combEscolhida (12/12/2026): combinações marcadas com estrela e a
// combinação que o aluno estava vendo, pela assinatura (src/favoritas.js)
const PREFS_VAZIAS = { extras: [], excluidas: [], turmasDesmarcadas: [], turmasForcadas: [], ordem: [], trocas: {}, compromissos: [], favoritas: [], combEscolhida: "" };

// "3.1010-2 / EF1-EFI203" -> { dia: 3, slots: ["1010","1100"], sala: "EF1-EFI203" }
function parseHorario(str) {
  const m = str.match(/^(\d)\.(\d{4})-(\d+)(?:\s*\/\s*(.+))?$/);
  if (!m) return null;
  const inicio = SLOTS.indexOf(m[2]);
  if (inicio === -1) return null;
  return { dia: parseInt(m[1], 10), slots: SLOTS.slice(inicio, inicio + parseInt(m[3], 10)), sala: (m[4] || "").trim() };
}

// db: o currículo como a tela mostra (busca); curriculo: o currículo inteiro do
// PDF (equivalências, inclusive com a gêmea escondida).
// Abaixo desta fração do normal do curso (Esp), a Grade mostra o cartão
// "Sua grade tem N créditos…" (Gabriel, 06/12/2026: 22 de 24 já é bom)
const LIMITE_GRADE_LEVE = 0.8;

// ranqueadas: as matérias que o aluno pode cursar, da mais importante para a
// menos (App.js, o mesmo ranking do Planejar); espCred: o normal do curso.
// sugestao/onSugestao: as sugeridas esperando "Manter" (estado do App.js).
// importancia: { código do plano: pontos } (App.js; decide quem sai na troca);
// semestresSem(saem): semestres até formar sem essas matérias (App.js; quem
// sai pela formatura, 12/12/2026);
// onTrocarNoPlano(saem, entram): o "Trocar de matéria" num passo só.
// abrirConflitos: o Relatório pediu "Resolver na Grade" (abre no modo "só os
// conflitos"); onConflitosAbertos: avisa o App que já abriu.
export default function GradeHoraria({
  plan, db, curriculo, cursoKey, onRemoverDoPlan, onAdicionarAoPlan, onTrocarNoPlano, onProxima,
  ranqueadas = [], espCred = 0, maxCred = 31, sugestao = null, onSugestao = () => {},
  importancia = {}, abrirConflitos = false, onConflitosAbertos = () => {}, onExtrasFora = null,
  semestresSem = null,
}) {
  const [semestres, setSemestres] = useState([]);
  const [semestre, setSemestre] = useState("");
  const [campus, setCampus] = useState("FLO");
  const [dados, setDados] = useState(null);
  const [dataExtracao, setDataExtracao] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [selecionada, setSelecionada] = useState(null);
  const [combIdx, setCombIdx] = useState(0);
  const [soFavoritas, setSoFavoritas] = useState(false); // "Ver só as favoritas"
  // Volta para a combinação que o aluno estava vendo (ao sair e voltar à aba ou ao site)
  const restaurarComb = useRef(true);
  // Preferências de horário (12/12/2026): valem para sempre e para qualquer
  // curso (chave própria, fora das preferências do semestre); só reordenam
  const [prefHorario, setPrefHorario] = useState(() => lerPreferencias(typeof window !== "undefined" ? window.localStorage : null));
  const [janelaPref, setJanelaPref] = useState(false);
  const [formEvitar, setFormEvitar] = useState(null); // null | {} (novo) | { id }
  const [combInput, setCombInput] = useState("1");
  const [dragCodigo, setDragCodigo] = useState(null);
  const [hover, setHover] = useState(null); // { codigo, grupo } da turma sob o mouse (pré-visualização)
  // Celular (12/12/2026): a folha das turmas (código da matéria tocada) e a da busca.
  // Separada de `selecionada` de propósito: o site também seleciona sozinho
  // (matéria adicionada, troca, outra turma), e isso não pode abrir uma folha.
  const [folhaDe, setFolhaDe] = useState(null);
  const [folhaBusca, setFolhaBusca] = useState(false);
  // Celular: matérias cujas turmas o aluno já abriu (a linha fica cinza bem claro).
  // Só nesta visita à aba: é um lembrete de "já olhei", não um dado do aluno.
  const [vistas, setVistas] = useState(() => new Set());
  const [soConflitos, setSoConflitos] = useState(false); // modo conflitos ("Resolver os conflitos"; um por vez desde 11/12/2026)
  const [resolvido, setResolvido] = useState(false); // aviso "✓ Conflito resolvido"
  const [formComp, setFormComp] = useState(null); // null | { id? } — formulário do compromisso aberto
  const [trocaAberta, setTrocaAberta] = useState(null); // índice do grupo cuja troca está na janela
  // Modo conflitos, um por vez (opção 1, 11/12/2026): o grupo na tela (pelos
  // membros, porque os índices mudam quando a grade muda), o aviso depois de uma
  // mudança e as opções de troca que o aluno pulou ("Mostrar outra opção")
  const [conflitoAtual, setConflitoAtual] = useState(null); // membros do grupo na tela
  const [avisoModo, setAvisoModo] = useState(null); // { tipo: "resolvido" | "parcial", resta }
  const [opcaoTroca, setOpcaoTroca] = useState({}); // { membros.join("+"): índice da opção de troca na tela }
  const ordemGruposRef = useRef([]); // grupos (Set de membros) na ordem em que apareceram

  const isMobile = useIsMobile();
  // No touch não existe hover nem drag HTML5: a pré-visualização vira toque na
  // linha da turma e a reordenação vira botões ↑↓
  const isTouch = useIsTouch();
  const isLargo = useIsLargo(); // conflito ao lado da grade só com espaço (11/12/2026)

  const storageKey = `ufsc_${cursoKey}_grade_${semestre}_${campus}`;
  const [prefs, setPrefs] = useState(PREFS_VAZIAS);

  useEffect(() => {
    if (!semestre) return;
    try {
      const salvo = JSON.parse(localStorage.getItem(storageKey));
      setPrefs({ ...PREFS_VAZIAS, ...(salvo || {}) });
    } catch {
      setPrefs(PREFS_VAZIAS);
    }
    setCombIdx(0);
    setSoFavoritas(false);
    restaurarComb.current = true;
  }, [storageKey]);

  useEffect(() => {
    if (!semestre) return;
    localStorage.setItem(storageKey, JSON.stringify(prefs));
  }, [prefs]); // storageKey intencionalmente fora: salvar só quando prefs muda

  useEffect(() => {
    fetch(`${MATRUFSC_BASE}/index.json`)
      .then((r) => r.json())
      .then((j) => {
        setSemestres(j.semesters || []);
        if (j.semesters && j.semesters.length > 0) setSemestre((s) => s || j.semesters[0]);
      })
      .catch(() => setErro("Não foi possível carregar a lista de semestres do MatrUFSC. Verifique sua conexão."));
  }, []);

  useEffect(() => {
    if (!semestre) return;
    setCarregando(true);
    setErro("");
    fetch(`${MATRUFSC_BASE}/${semestre.slice(0, 4)}/${semestre}-${campus}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((j) => {
        // Formato desconhecido (o MatrUFSC já mudou uma vez): falha visível,
        // em vez de mostrar todas as matérias "sem turmas".
        if (!formatoMatrufscValido(j)) throw new Error("formato MatrUFSC não reconhecido");
        const map = {};
        for (const disc of j.disciplinas) {
          const lida = lerDisciplinaMatrufsc(disc);
          if (!lida) continue;
          const { codigo, nome, turmas } = lida;
          if (!map[codigo]) map[codigo] = { codigo, nome, turmas: [] };
          for (const t of turmas) {
            const horarios = (t[7] || []).map(parseHorario).filter(Boolean);
            map[codigo].turmas.push({
              id: t[0],
              horasAula: t[1],
              vagasTotal: t[2],
              matriculados: t[3],
              vagasLivres: t[5],
              horarios,
              celulas: horarios.flatMap((h) => h.slots.map((s) => `${h.dia}-${s}`)),
              professores: t[8] || [],
            });
          }
        }
        setDados(map);
        setDataExtracao(j.data_extracao || "");
        setCombIdx(0);
      })
      .catch(() => setErro(`Não foi possível carregar as turmas de ${semestre} (${CAMPI[campus] || campus}).`))
      .finally(() => setCarregando(false));
  }, [semestre, campus]);

  // Base (ordem de inserção, para cores estáveis): plano + extras. Matéria do
  // plano trocada pela equivalente com turma entra como a equivalente.
  const trocas = useMemo(() => prefs.trocas || {}, [prefs.trocas]);
  const { codigosBase, noLugarDe } = useMemo(() => {
    const set = new Set();
    const lugar = {};
    plan.forEach((id) => {
      const subs = trocas[id];
      if (Array.isArray(subs) && subs.length > 0)
        subs.forEach((c) => {
          set.add(c);
          lugar[c] = id;
        });
      else set.add(id);
    });
    prefs.extras.forEach((id) => set.add(id));
    return { codigosBase: [...set], noLugarDe: lugar };
  }, [plan, prefs.extras, trocas]);

  // Ordem de exibição: prefs.ordem (filtrada) + novos ao final
  const codigosOrdenados = useMemo(() => {
    const ativos = new Set(codigosBase);
    const ord = prefs.ordem.filter((c) => ativos.has(c));
    codigosBase.forEach((c) => { if (!ord.includes(c)) ord.push(c); });
    return ord;
  }, [codigosBase, prefs.ordem]);

  // Cor estável por matéria (índice na ordem de inserção, não na exibição)
  // As sugeridas continuam a sequência (ao "Manter", a cor não muda)
  const idsSugeridos = (sugestao && sugestao.itens ? sugestao.itens : []).map((it) => it.id).filter((id) => !codigosBase.includes(id));
  const chaveCores = [...codigosBase, ...idsSugeridos].join(",");
  const corDe = useMemo(() => {
    const cores = {};
    chaveCores.split(",").filter(Boolean).forEach((id, i) => (cores[id] = PALETA[i % PALETA.length]));
    return cores;
  }, [chaveCores]);

  const materias = useMemo(() => {
    if (!dados) return [];
    return codigosOrdenados.map((id) => {
      const info = db.find((m) => m.id === id);
      const oferta = dados[id];
      const nome = info ? info.nome : oferta ? oferta.nome : id;
      const cred = info ? info.cred : oferta && oferta.turmas[0] ? Math.round(oferta.turmas[0].horasAula / 18) : 0;
      const troca = noLugarDe[id]
        ? { noLugarDe: noLugarDe[id], junto: (trocas[noLugarDe[id]] || []).filter((c) => c !== id) }
        : { noLugarDe: null, junto: [] };
      if (!oferta || oferta.turmas.length === 0) {
        // Sem turma: a equivalente que tem turma vira uma pergunta na linha
        const turmasDe = (c) => (dados[c] ? dados[c].turmas.length : 0);
        const eq = troca.noLugarDe ? { grupos: [], semTurma: [] } : equivalentesComTurma(curriculo || db, id, turmasDe);
        const naGrade = eq.grupos.filter((g) => g.some((c) => codigosBase.includes(c)));
        const alternativas = eq.grupos
          .filter((g) => !naGrade.includes(g))
          .map((g) => ({
            codigos: g,
            itens: g.map((c) => ({ codigo: c, nome: dados[c].nome, turmas: dados[c].turmas.length })),
          }));
        let notaEquivalente = "";
        if (naGrade.length > 0) notaEquivalente = `A equivalente (${naGrade[0].join(" + ")}) já está na sua grade.`;
        else if (eq.semTurma.length === 1) notaEquivalente = `A equivalente (${eq.semTurma[0]}) também não tem turma.`;
        else if (eq.semTurma.length > 1)
          notaEquivalente = `As equivalentes (${eq.semTurma.slice(0, 3).join(", ")}${eq.semTurma.length > 3 ? "…" : ""}) também não têm turma.`;
        return {
          codigo: id, nome, cred, semOferta: true, grupos: [], gruposTodos: [], incluida: false,
          ...troca, alternativas, notaEquivalente,
        };
      }
      const porHorario = {};
      for (const t of oferta.turmas) {
        const sig = [...t.celulas].sort().join(",");
        if (!porHorario[sig]) porHorario[sig] = { celulas: t.celulas, horarios: t.horarios, turmas: [] };
        porHorario[sig].turmas.push(t);
      }
      const grupos = Object.values(porHorario).map((g) => ({
        ...g,
        ativas: g.turmas.filter((t) => turmaAtiva(id, t, prefs)),
      })).map((g) => ({ ...g, ativo: g.ativas.length > 0 }));
      // Tem turma, mas nenhuma conta: diz por quê na linha
      const vagas = oferta.turmas.map(situacaoVaga);
      let motivoSemTurma = "nenhumaMarcada";
      if (vagas.every((v) => v === "semVagas")) motivoSemTurma = "semVagas";
      else if (vagas.every((v) => v === "lotada")) motivoSemTurma = "lotadas";
      else if (vagas.every((v) => v !== "ok")) motivoSemTurma = "semVaga";
      return {
        codigo: id,
        nome,
        cred,
        semOferta: false,
        grupos: grupos.filter((g) => g.ativo),
        gruposTodos: grupos,
        incluida: !prefs.excluidas.includes(id),
        motivoSemTurma,
        ...troca,
      };
    });
  }, [dados, codigosOrdenados, codigosBase, noLugarDe, trocas, db, curriculo, prefs.turmasDesmarcadas, prefs.turmasForcadas, prefs.excluidas]);

  // Matéria de fora do currículo posta no plano pela Grade (12/12/2026, teste do
  // Gabriel): o Planejar só sabia nome e créditos das que vinham da gaveta das
  // optativas, então a da Grade não somava em "Selecionado" nem aparecia em "No
  // seu plano". Avisa o App com nome e créditos (ele guarda em plano_extras).
  const chaveFora = useMemo(() => {
    if (!dados) return "";
    const doCurriculo = new Set((curriculo || db || []).map((m) => m.id));
    return JSON.stringify(
      materias
        .filter((m) => plan.includes(m.codigo) && !doCurriculo.has(m.codigo) && m.cred > 0)
        .map((m) => ({ id: m.codigo, nome: m.nome, cred: m.cred }))
    );
  }, [materias, plan, dados, curriculo, db]);
  useEffect(() => {
    if (onExtrasFora && chaveFora) onExtrasFora(JSON.parse(chaveFora));
    // eslint-disable-next-line
  }, [chaveFora]);

  // Auto-expande a PRIMEIRA matéria ao entrar na aba com matérias vindas do
  // plano e nada selecionado — assim o usuário descobre o painel de turmas. Só
  // na inicialização (guardado por ref): se ele fechar depois, não reabrimos.
  const autoSelFeito = useRef(false);
  useEffect(() => {
    if (autoSelFeito.current) return;
    if (materias.length > 0 && selecionada === null) {
      setSelecionada(materias[0].codigo);
      autoSelFeito.current = true;
    }
  }, [materias, selecionada]);

  // Compromissos fixos: "matérias" com um horário só, que vêm primeiro e nunca saem
  const compromissos = useMemo(() => prefs.compromissos || [], [prefs.compromissos]);
  const nomesComp = useMemo(() => nomesDosCompromissos(compromissos), [compromissos]);
  const textosComp = useMemo(() => Object.fromEntries(compromissos.map((c) => [c.id, textoCompromisso(c)])), [compromissos]);
  const compMaterias = useMemo(() => compromissos.map((c) => compromissoComoMateria(c, nomesComp[c.id])), [compromissos, nomesComp]);
  const codigosComp = useMemo(() => new Set(compMaterias.map((m) => m.codigo)), [compMaterias]);
  const ehComp = (codigo) => codigosComp.has(codigo);

  const ativasMaterias = useMemo(
    () => materias.filter((m) => m.incluida && !m.semOferta && m.grupos.length > 0),
    [materias]
  );
  const ativas = useMemo(() => [...compMaterias, ...ativasMaterias], [compMaterias, ativasMaterias]);
  // Ordem para os textos (matéria antes do compromisso) e para quem fica de fora
  // no Relatório (o compromisso nunca sai: vem primeiro)
  const ordemTextos = useMemo(() => [...codigosOrdenados, ...compMaterias.map((m) => m.codigo)], [codigosOrdenados, compMaterias]);
  const ordemParcial = useMemo(() => [...compMaterias.map((m) => m.codigo), ...codigosOrdenados], [codigosOrdenados, compMaterias]);

  // As combinações do que está na grade (sem as sugeridas): conflitos, Relatório e eventos
  const combinacoesBase = useMemo(() => (ativas.length === 0 ? [] : gerarCombinacoes(ativas)), [ativas]);

  // Sem combinação com todas: quem bate com quem (src/conflitos.js)
  const analise = useMemo(
    () => (combinacoesBase.length > 0 || ativas.length < 2 ? null : analisarConflitos(ativas, ordemTextos)),
    [combinacoesBase, ativas, ordemTextos]
  );
  const materiasPorCodigo = useMemo(
    () => Object.fromEntries([...compMaterias, ...materias].map((m) => [m.codigo, m])),
    [materias, compMaterias]
  );
  const saidas = useMemo(
    () => (analise ? analise.grupos.map((g) => outraTurmaResolve(g, materiasPorCodigo, analise.fora, prefs, ordemTextos)) : []),
    [analise, materiasPorCodigo, prefs.turmasDesmarcadas, prefs.turmasForcadas, ordemTextos]
  );
  // Os grupos na ordem da tela, estável (11/12/2026): um grupo que perde uma
  // matéria continua no mesmo lugar. Antes a ordem era pela primeira matéria de
  // cada grupo na lista, e tirar a primeira fazia o grupo trocar de lado com
  // outro (parecia um conflito novo; teste do Gabriel).
  const gruposOrd = useMemo(() => {
    if (!analise) {
      ordemGruposRef.current = []; // sem conflito: a próxima vez começa do zero
      return [];
    }
    const lista = ordemGruposRef.current;
    const lugar = (g) => {
      const k = lista.findIndex((set) => g.membros.some((c) => set.has(c)));
      if (k !== -1) return k;
      lista.push(new Set(g.membros));
      return lista.length - 1;
    };
    const comLugar = analise.grupos.map((g, i) => ({ g, i, lugar: lugar(g) }));
    comLugar.forEach(({ g, lugar: k }) => g.membros.forEach((c) => lista[k].add(c)));
    return comLugar.sort((a, b) => a.lugar - b.lugar);
  }, [analise]);
  const idxAtual = useMemo(() => {
    if (!conflitoAtual || gruposOrd.length === 0) return 0;
    const k = gruposOrd.findIndex(({ g }) => g.membros.some((c) => conflitoAtual.includes(c)));
    return k === -1 ? 0 : k;
  }, [gruposOrd, conflitoAtual]);
  // Depois de uma mudança: o grupo na tela sumiu (resolvido) → o próximo, com o
  // aviso; perdeu um choque mas continua → "Um dos choques foi resolvido"
  const atualAntes = useRef(null); // { membros, pares, lugar }
  useEffect(() => {
    if (!soConflitos || gruposOrd.length === 0) {
      atualAntes.current = null;
      return;
    }
    const antes = atualAntes.current;
    let k = conflitoAtual ? gruposOrd.findIndex(({ g }) => g.membros.some((c) => conflitoAtual.includes(c))) : 0;
    if (k === -1) {
      // Resolvido: vai para o que vinha depois dele na tela (ou o primeiro)
      const depois = gruposOrd.findIndex(({ lugar }) => antes && lugar > antes.lugar);
      k = depois === -1 ? 0 : depois;
      setAvisoModo({ tipo: "resolvido", resta: gruposOrd.length });
    } else if (antes && gruposOrd[k].lugar === antes.lugar) {
      const g = gruposOrd[k].g;
      const choques = (g.pares || []).length || 1;
      if (g.membros.length < antes.membros || choques < antes.pares) setAvisoModo({ tipo: "parcial" });
    }
    const g = gruposOrd[k].g;
    atualAntes.current = { membros: g.membros.length, pares: (g.pares || []).length || 1, lugar: gruposOrd[k].lugar };
    if (!conflitoAtual || g.membros.join("+") !== conflitoAtual.join("+")) setConflitoAtual(g.membros);
    // eslint-disable-next-line
  }, [gruposOrd, soConflitos]);
  const irParaConflito = (k) => {
    const alvo = gruposOrd[Math.max(0, Math.min(gruposOrd.length - 1, k))];
    if (!alvo) return;
    setAvisoModo(null);
    atualAntes.current = { membros: alvo.g.membros.length, pares: (alvo.g.pares || []).length || 1, lugar: alvo.lugar };
    setConflitoAtual(alvo.g.membros);
  };

  // O que cabe junto quando há conflito, na ordem da lista (a mais de baixo fica
  // de fora; os compromissos vêm antes de todas e nunca saem). Desde 07/12/2026
  // só a sugestão usa: é a base de onde ela parte com a grade em conflito.
  const parcial = useMemo(() => {
    if (!analise) return null;
    const p = combinacaoParcial(ativas, ordemParcial);
    return { ...p, fora: p.fora.filter((c) => !codigosComp.has(c)) };
  }, [analise, ativas, ordemParcial, codigosComp]);

  // --- "Sugerir matérias" -----------------------------------------------------
  const chaveSug = `${semestre}_${campus}`;
  // A matéria no formato do motor, com as escolhas de turma do aluno
  const materiaDe = (c) => (dados && dados[c] ? materiaParaMotor(c, dados[c].turmas, prefs) : null);
  // Trocou de semestre ou campus: as sugeridas eram de outra grade
  useEffect(() => {
    if (semestre && sugestao && sugestao.chave !== chaveSug) onSugestao(null);
    // eslint-disable-next-line
  }, [chaveSug, sugestao]);
  // As sugeridas que ainda esperam "Manter", conferidas de novo contra a grade
  // de agora (ela pode ter mudado depois da sugestão): a que não cabe mais fica
  // cinza, só com o ×.
  const sugeridasGrade = useMemo(() => {
    if (!sugestao || sugestao.chave !== chaveSug || !dados) return [];
    const naGrade = new Set([...codigosBase, ...plan]);
    let acc = parcial ? ativas.filter((m) => !parcial.fora.includes(m.codigo)) : ativas;
    const out = [];
    for (const it of sugestao.itens) {
      if (naGrade.has(it.id)) continue;
      let m = null;
      if (it.pela) {
        const ms = it.pela.map(materiaDe);
        m = ms.every((x) => x && x.grupos.length > 0) ? materiaDoGrupo(it.id, ms) : null;
      } else m = materiaDe(it.id);
      const cabe = Boolean(m && m.grupos.length > 0 && cabemJuntas([...acc, m]));
      if (cabe) acc = [...acc, m];
      out.push({ ...it, materia: cabe ? m : null, invalida: !cabe });
    }
    return out;
    // eslint-disable-next-line
  }, [sugestao, chaveSug, dados, codigosBase, plan, ativas, parcial, prefs.turmasDesmarcadas, prefs.turmasForcadas]);
  const sugeridasNaGrade = useMemo(() => sugeridasGrade.filter((v) => !v.invalida).map((v) => v.materia), [sugeridasGrade]);
  const codigosSugeridos = useMemo(() => new Set(sugeridasNaGrade.map((m) => m.codigo)), [sugeridasNaGrade]);

  // --- "Trocar de matéria" (modo "só os conflitos", 07/12/2026) ----------------
  // Para cada grupo que nenhuma outra turma resolve: sai o lado menos importante
  // (opção C do Gabriel), entra a mais importante que cabe (o motor da sugestão).
  // Só calcula no modo "só os conflitos", que é onde a troca aparece.
  const trocasConflito = useMemo(() => {
    if (!soConflitos || !analise || !dados) return [];
    const credAtual = materias.filter((m) => m.incluida && !m.semOferta).reduce((x, m) => x + m.cred, 0);
    const pendentes = sugestao && sugestao.itens ? sugestao.itens.map((it) => it.id) : [];
    return montarTrocas({
      analise,
      todas: materiasPorCodigo,
      saidas,
      importancia: (c) => importancia[noLugarDe[c] || c] || 0,
      ordem: codigosOrdenados,
      ehCompromisso: (c) => codigosComp.has(c),
      ranqueadas,
      materiaDe,
      alternativasDe: (id) => equivalentesComTurma(curriculo || db, id, (c) => (dados[c] ? dados[c].turmas.length : 0)).grupos,
      jaNaGrade: new Set([...codigosBase, ...plan, ...pendentes]),
      credAtual,
      credDe: (c) => (materiasPorCodigo[c] ? materiasPorCodigo[c].cred || 0 : 0),
      maxCred,
      maxOpcoes: MAX_OPCOES_TROCA,
      opcaoDe: (g) => opcaoTroca[g.membros.join("+")] || 0,
      // Quem sai pela formatura (12/12): a equivalente conta pela vaga que ocupa
      semestres: semestresSem ? (saem) => semestresSem(saem.map((c) => noLugarDe[c] || c)) : null,
    });
    // eslint-disable-next-line
  }, [soConflitos, analise, dados, materias, materiasPorCodigo, saidas, importancia, noLugarDe, codigosOrdenados, codigosComp, ranqueadas, codigosBase, plan, sugestao, maxCred, prefs.turmasDesmarcadas, prefs.turmasForcadas, opcaoTroca, semestresSem]);
  // A janela fecha sozinha se a troca deixar de existir (a grade mudou)
  const trocaNaJanela = trocaAberta !== null && trocasConflito[trocaAberta] && trocasConflito[trocaAberta].entram.length > 0 ? trocasConflito[trocaAberta] : null;

  // As combinações da tela: com as sugeridas tracejadas, quando a grade não tem conflito
  const combinacoesBrutas = useMemo(() => {
    if (sugeridasNaGrade.length === 0 || combinacoesBase.length === 0) return combinacoesBase;
    const com = gerarCombinacoes([...ativas, ...sugeridasNaGrade]);
    return com.length > 0 ? com : combinacoesBase;
  }, [combinacoesBase, sugeridasNaGrade, ativas]);
  // Preferências de horário: as que o aluno prefere vêm primeiro (nenhuma sai)
  const resultadoPref = useMemo(
    () => ordenarCombinacoes(combinacoesBrutas, prefHorario, (c) => codigosComp.has(c)),
    [combinacoesBrutas, prefHorario, codigosComp]
  );
  const combinacoes = resultadoPref.ordenadas;

  // Favoritas (12/12/2026): a combinação é reconhecida pelo horário de cada
  // matéria, sem os compromissos e as sugeridas
  const assinaturaDe = (c) => assinatura(c, (cod) => codigosComp.has(cod) || codigosSugeridos.has(cod));
  const favoritasDaLista = useMemo(
    () => (analise ? [] : soAsFavoritas(combinacoes, prefs.favoritas, (c) => assinatura(c, (cod) => codigosComp.has(cod) || codigosSugeridos.has(cod)))),
    [analise, combinacoes, prefs.favoritas, codigosComp, codigosSugeridos]
  );
  const modoFavoritas = soFavoritas && favoritasDaLista.length > 0;
  const listaNav = modoFavoritas ? favoritasDaLista : combinacoes; // o "‹ 3 / 12 ›" anda nesta lista

  const idxSeguro = Math.min(combIdx, Math.max(0, listaNav.length - 1));
  // Posição na lista toda (preferências de horário e Relatório contam por ela)
  const idxReal = modoFavoritas ? combinacoes.indexOf(listaNav[idxSeguro]) : idxSeguro;

  // Modo "só os conflitos": sai sozinho quando o último conflito acaba
  useEffect(() => {
    if (soConflitos && !analise) {
      setSoConflitos(false);
      setAvisoModo(null);
      setConflitoAtual(null);
      setOpcaoTroca({});
      setResolvido(true);
      rastreio.registrar(EVENTOS.CONFLITO_RESOLVIDO);
    }
    if (analise) setResolvido(false);
  }, [analise, soConflitos]);
  useEffect(() => {
    if (!resolvido) return undefined;
    const t = setTimeout(() => setResolvido(false), 8000);
    return () => clearTimeout(t);
  }, [resolvido]);
  // Veio do Relatório ("Resolver na Grade"): abre direto no modo "só os conflitos"
  // assim que as turmas carregam (se o conflito já não existir, só segue)
  const rolarAteConflitos = useRef(false);
  useEffect(() => {
    if (!abrirConflitos || !dados || carregando) return;
    if (analise) {
      setSoConflitos(true);
      setResolvido(false);
      rolarAteConflitos.current = true;
      rastreio.registrar(EVENTOS.CONFLITOS_MOSTRADOS, { conflitos: analise.total, origem: "relatorio" });
    }
    onConflitosAbertos();
    // eslint-disable-next-line
  }, [abrirConflitos, dados, carregando, analise]);
  // No celular os conflitos ficam abaixo da instrução e dos controles: rola até eles
  useEffect(() => {
    if (!soConflitos || !rolarAteConflitos.current) return;
    rolarAteConflitos.current = false;
    const el = document.querySelector("[data-modo-conflitos]");
    if (!el) return;
    // Desconta o cabeçalho fixo (abas e faixa), senão o topo fica escondido atrás dele
    const fixo = document.querySelector("[data-cabecalho-fixo]");
    const altura = fixo ? fixo.getBoundingClientRect().height : 0;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - altura - 8, behavior: "smooth" });
  }, [soConflitos]);

  // A grade da tela: a combinação escolhida; com conflito, as que cabem mais
  // um horário para cada matéria em conflito (os choques ficam em laranja)
  const comb = listaNav[idxSeguro] || (analise ? [...analise.combFora, ...analise.atribuicao] : []);
  // O Relatório recebe a mesma grade da tela: com conflito, as duas matérias que
  // batem (desde 07/12/2026 ninguém sai sozinho; o Relatório fica bloqueado até
  // o aluno resolver ou escolher "Gerar mesmo assim")
  const combRelatorio = comb;

  useEffect(() => setCombInput(String(idxSeguro + 1)), [idxSeguro]);

  // Lembrar a combinação (12/12/2026): antes, ao sair e voltar, a grade voltava
  // para a 1. Guarda pela assinatura, porque a ordem muda com as vagas.
  const assinaturaAtual = combinacoes.length > 0 && !analise ? assinaturaDe(comb) : "";
  useEffect(() => {
    if (!restaurarComb.current || !dados || carregando || combinacoes.length === 0 || analise) return;
    restaurarComb.current = false;
    const p = posicaoDe(combinacoes, prefs.combEscolhida, assinaturaDe);
    if (p > 0) setCombIdx(p);
    // eslint-disable-next-line
  }, [dados, carregando, combinacoes, analise]);
  useEffect(() => {
    if (restaurarComb.current || !assinaturaAtual || assinaturaAtual === prefs.combEscolhida) return;
    setPrefs((p) => ({ ...p, combEscolhida: assinaturaAtual }));
    // eslint-disable-next-line
  }, [assinaturaAtual]);
  // Sem nenhuma favorita na lista (desmarcou a última, mudou a grade), volta a ver todas
  useEffect(() => {
    if (soFavoritas && favoritasDaLista.length === 0) setSoFavoritas(false);
  }, [soFavoritas, favoritasDaLista.length]);
  const atualFavorita = !!assinaturaAtual && ehFavorita(prefs.favoritas, assinaturaAtual);
  const favoritar = () => {
    if (!assinaturaAtual) return;
    const lista = alternarFavorita(prefs.favoritas, assinaturaAtual);
    setPrefs((p) => ({ ...p, favoritas: lista }));
    rastreio.registrar(EVENTOS.COMBINACAO_FAVORITADA, { favoritou: !atualFavorita, favoritas: lerFavoritas(lista).length, combinacoes: combinacoes.length });
  };
  const alternarSoFavoritas = () => {
    const destino = modoFavoritas ? combinacoes : favoritasDaLista;
    const p = posicaoDe(destino, assinaturaAtual, assinaturaDe);
    setSoFavoritas(!modoFavoritas);
    setCombIdx(p >= 0 ? p : 0);
    if (!modoFavoritas) rastreio.registrar(EVENTOS.FAVORITAS_VISTAS, { favoritas: favoritasDaLista.length, combinacoes: combinacoes.length });
  };

  // Snapshot da combinação exibida, consumido pela aba Relatório (App.js):
  // evita que o Relatório refaça o fetch do MatrUFSC e a lógica de combinações.
  // Só grava com dados carregados; some quando o usuário zera as matérias.
  useEffect(() => {
    if (!dados || !semestre) return;
    const key = `ufsc_${cursoKey}_grade_snapshot`;
    const combMaterias = combRelatorio.filter(({ codigo }) => !codigosComp.has(codigo) && !codigosSugeridos.has(codigo));
    if (combMaterias.length === 0) {
      if (ativasMaterias.length === 0) localStorage.removeItem(key);
      return;
    }
    const info = {};
    materias.forEach((m) => (info[m.codigo] = { nome: m.nome, cred: m.cred }));
    localStorage.setItem(
      key,
      JSON.stringify({
        semestre,
        campus: CAMPI[campus] || campus,
        combinacao: idxReal + 1,
        totalCombinacoes: combinacoes.length,
        // Grade com conflito: o que bate com o quê (o Relatório bloqueia o resumo
        // até resolver; "Gerar mesmo assim" vale enquanto o conflito for o mesmo)
        conflito: analise ? { total: analise.total, resumo: analise.resumo, assinatura: analise.resumo.join(" | ") } : null,
        // Compromissos fixos do semestre: só para a grade do Relatório (listrados)
        compromissos: compMaterias.map((m) => ({
          nome: m.codigo,
          texto: m.texto,
          horarios: m.grupos[0].horarios.map((h) => ({ dia: h.dia, slots: h.slots })),
        })),
        materias: combMaterias.map(({ codigo, grupo }) => ({
          codigo,
          // Equivalente usada no lugar da matéria do plano (o Relatório diz em qual se matricular)
          noLugarDe: noLugarDe[codigo] || null,
          nome: (info[codigo] || {}).nome || codigo,
          cred: (info[codigo] || {}).cred || 0,
          turmas: (grupo.ativas || grupo.turmas || []).map((t) => ({
            id: t.id,
            professores: t.professores,
            vagasLivres: t.vagasLivres,
          })),
          horarios: grupo.horarios.map((h) => ({ dia: h.dia, slots: h.slots, sala: h.sala })),
        })),
      })
    );
  }, [combRelatorio, ativasMaterias.length, dados, semestre, campus, cursoKey, idxReal, combinacoes.length, analise, materias, noLugarDe, compMaterias, codigosComp, codigosSugeridos]);

  // Evento do funil (#25): grade calculada com turmas reais. Sai quando o
  // resultado para de mudar (a pessoa pode estar adicionando matérias). Conta
  // também quem chega à aba com o plano pronto, porque a grade aparece sozinha.
  // A chave em texto evita reagendar o evento a cada render.
  const resumoGrade =
    dados && semestre && materias.length > 0
      ? JSON.stringify({
          materias: ativasMaterias.length,
          compromissos: compromissos.length,
          sem_oferta: materias.filter((m) => m.semOferta).length,
          equivalentes: Object.keys(noLugarDe).length, // usadas no lugar de matéria sem turma
          com_conflito: ativasMaterias.length > 0 && combinacoesBase.length === 0,
          conflitos: analise ? analise.total : 0,
          combinacoes: combinacoesBase.length, // limitado a 5000 pelo gerarCombinacoes; sem as sugeridas
          semestre,
          campus,
        })
      : "";
  useEffect(() => {
    if (resumoGrade) rastreio.registrarQuandoParar(EVENTOS.GRADE_MONTADA, JSON.parse(resumoGrade));
    else rastreio.descartar(EVENTOS.GRADE_MONTADA);
  }, [resumoGrade]);

  // célula "dia-slot" -> { codigo, sala, conflito?, preview? }
  // No modo conflitos, a grade toda, com o conflito da tela em destaque (11/12/2026).
  const gradeCelulas = useMemo(() => {
    const cel = {};
    // Desde 11/12/2026 o modo mostra a grade toda, com só as matérias do
    // conflito na tela em destaque (as outras apagadas)
    const naTela = comb;
    const foco = soConflitos && analise && conflitoAtual ? new Set(conflitoAtual) : null;
    for (const { codigo, grupo } of naTela) {
      if (hover && codigo === hover.codigo) continue; // a turma sob o mouse substitui a da combinação
      const comp = codigosComp.has(codigo);
      for (const h of grupo.horarios) {
        for (const sl of h.slots) {
          const k = `${h.dia}-${sl}`;
          const atual = cel[k];
          if (atual && atual.codigo !== codigo) {
            // Choque: a matéria vem antes do compromisso ("EPS5229 × Estágio")
            if (atual.compromisso && !comp) cel[k] = { codigo, sala: h.sala, conflito: atual.codigo };
            else cel[k] = { ...atual, conflito: atual.conflito || codigo };
          } else cel[k] = { codigo, sala: h.sala, compromisso: comp || undefined, sugerida: codigosSugeridos.has(codigo) || undefined };
        }
      }
    }
    if (hover) {
      for (const h of hover.grupo.horarios) {
        for (const sl of h.slots) {
          const k = `${h.dia}-${sl}`;
          if (cel[k] && cel[k].compromisso) cel[k] = { codigo: hover.codigo, sala: h.sala, conflito: cel[k].codigo };
          else if (cel[k]) cel[k] = { ...cel[k], conflito: hover.codigo };
          else cel[k] = { codigo: hover.codigo, sala: h.sala, preview: true };
        }
      }
    }
    if (foco)
      Object.values(cel).forEach((c) => {
        if (!foco.has(c.codigo) && !(c.conflito && foco.has(c.conflito))) c.apagada = true;
      });
    return cel;
  }, [comb, analise, soConflitos, hover, codigosComp, codigosSugeridos, conflitoAtual]);

  const materiaFoco = materias.find((m) => m.codigo === selecionada) || null;
  // Celular: embaixo do nome, a turma que está na grade ("Turma 05215 · seg e qua 08:20")
  const resumoDe = useMemo(() => {
    const r = {};
    for (const { codigo, grupo } of comb) {
      const ts = grupo.ativas || grupo.turmas || [];
      const quando = grupo.celulas && grupo.celulas.length > 0 ? textoCelulas(grupo.celulas) : "sem horário definido";
      r[codigo] = ts.length === 1 ? `Turma ${ts[0].id} · ${quando}` : `${ts.length} turmas no mesmo horário · ${quando}`;
    }
    return r;
  }, [comb]);
  const materiaFolha = isMobile && folhaDe ? materias.find((m) => m.codigo === folhaDe) || null : null;
  const situacoesFolha = useMemo(
    () => (materiaFolha && !materiaFolha.semOferta ? situacaoDosHorarios(materiaFolha, ativas, Boolean(analise), comb) : {}),
    [materiaFolha, ativas, analise, comb]
  );
  const ladoALado = Boolean(soConflitos && analise && isLargo);
  const situacoesFoco = useMemo(
    () => (materiaFoco && !materiaFoco.semOferta ? situacaoDosHorarios(materiaFoco, ativas, Boolean(analise), comb) : {}),
    [materiaFoco, ativas, analise, comb]
  );

  const credTotal = materias.filter((m) => m.incluida && !m.semOferta).reduce((s, m) => s + m.cred, 0);
  const credSugeridos = sugeridasGrade.filter((v) => !v.invalida).reduce((s, v) => s + (v.cred || 0), 0);

  // A partir de 2 letras. `jaNaGrade` separa o que a pessoa procurou mas já
  // está na grade, para avisar em vez de dizer "nada encontrado".
  // O que é do currículo do aluno (ou vale por uma matéria dele) vem primeiro
  // e marcado: há muitas matérias de mesmo nome em cursos diferentes.
  const indiceCurriculo = useMemo(() => indiceDoCurriculo(db), [db]);
  const buscaAtiva = !!dados && normalizarBusca(busca).length >= 2;
  const { resultadosBusca, jaNaGrade } = useMemo(() => {
    if (!buscaAtiva) return { resultadosBusca: [], jaNaGrade: [] };
    const achadas = filtrarBusca(
      Object.values(dados),
      busca,
      (d) => [d.codigo, d.nome],
      (d) => prioridadeNoCurriculo(indiceCurriculo[d.codigo])
    );
    return {
      resultadosBusca: achadas
        .filter((d) => !codigosBase.includes(d.codigo))
        .slice(0, 12)
        .map((d) => {
          const relacao = indiceCurriculo[d.codigo] || null;
          const horasAula = d.turmas[0] ? d.turmas[0].horasAula : 0;
          return {
            codigo: d.codigo,
            nome: d.nome,
            nTurmas: d.turmas.length,
            cred: relacao && relacao.tipo === "curriculo" ? relacao.cred : Math.round(horasAula / 18),
            relacao,
          };
        }),
      jaNaGrade: achadas.filter((d) => codigosBase.includes(d.codigo)).map((d) => d.codigo),
    };
  }, [buscaAtiva, dados, busca, codigosBase, indiceCurriculo]);

  const mudarPrefs = (patch) => setPrefs((p) => ({ ...p, ...patch }));

  // Migração (unificação Grade↔Planejar): extras antigos que ficaram só na Grade
  // (localStorage de sessões anteriores) passam a fazer parte do plano, para
  // aparecerem no Relatório como as demais. Roda uma única vez.
  const migrouExtras = useRef(false);
  useEffect(() => {
    if (migrouExtras.current || !onAdicionarAoPlan) return;
    if (prefs.extras.length > 0) {
      prefs.extras.forEach((id) => onAdicionarAoPlan(id));
      mudarPrefs({ extras: [] });
    }
    migrouExtras.current = true;
    // eslint-disable-next-line
  }, [prefs.extras, onAdicionarAoPlan]);

  const adicionarMateria = (codigo) => {
    // Unificação Grade↔Planejar (pedido do Gabriel): matéria adicionada aqui
    // entra no PLANO — assim aparece no Planejar (rosa) e no Relatório, igual às
    // confirmadas lá. Fallback para o antigo "extra local" se o pai não passar o
    // callback (defensivo).
    if (onAdicionarAoPlan) onAdicionarAoPlan(codigo);
    else mudarPrefs({ extras: [...new Set([...prefs.extras, codigo])] });
    setBusca("");
    setSelecionada(codigo);
    setCombIdx(0);
  };

  // Equivalente com turma no lugar da matéria do plano (a do plano fica no plano)
  const usarEquivalente = (original, codigos) => {
    mudarPrefs({ trocas: { ...trocas, [original]: codigos } });
    setSelecionada(codigos[0]);
    setCombIdx(0);
  };
  const desfazerTroca = (original) => {
    const resto = { ...trocas };
    delete resto[original];
    mudarPrefs({ trocas: resto });
    setSelecionada(original);
    setCombIdx(0);
  };

  const removerMateria = (codigo) => {
    // Tirar a equivalente tira a matéria do plano que ela substituía
    const original = noLugarDe[codigo];
    if (original) {
      const resto = { ...trocas };
      delete resto[original];
      mudarPrefs({ trocas: resto, ordem: prefs.ordem.filter((c) => c !== codigo) });
      if (plan.includes(original) && onRemoverDoPlan) onRemoverDoPlan(original);
      if (selecionada === codigo) setSelecionada(null);
      setCombIdx(0);
      return;
    }
    mudarPrefs({
      extras: prefs.extras.filter((c) => c !== codigo),
      ordem: prefs.ordem.filter((c) => c !== codigo),
    });
    // Matéria confirmada no Planejar? Desconfirma lá também (fonte única de verdade)
    if (plan.includes(codigo) && onRemoverDoPlan) onRemoverDoPlan(codigo);
    if (selecionada === codigo) setSelecionada(null);
    setCombIdx(0);
  };

  const toggleIncluida = (codigo) => {
    mudarPrefs({
      excluidas: prefs.excluidas.includes(codigo)
        ? prefs.excluidas.filter((c) => c !== codigo)
        : [...prefs.excluidas, codigo],
    });
    setCombIdx(0);
  };

  const chave = (codigo, t) => `${codigo}|${t.id}`;
  const semForcadasDe = (codigo) => (prefs.turmasForcadas || []).filter((k) => !k.startsWith(`${codigo}|`));

  // Turma com vaga: marcar/desmarcar. Lotada ou sem vagas: marcar mesmo assim (forçada)
  const toggleTurma = (codigo, t) => {
    const key = chave(codigo, t);
    const forcadas = prefs.turmasForcadas || [];
    if (situacaoVaga(t) !== "ok") {
      mudarPrefs({
        turmasForcadas: forcadas.includes(key) ? forcadas.filter((k) => k !== key) : [...forcadas, key],
        turmasDesmarcadas: prefs.turmasDesmarcadas.filter((k) => k !== key),
      });
    } else {
      mudarPrefs({
        turmasDesmarcadas: prefs.turmasDesmarcadas.includes(key)
          ? prefs.turmasDesmarcadas.filter((k) => k !== key)
          : [...prefs.turmasDesmarcadas, key],
      });
    }
    setCombIdx(0);
  };

  // Saída sugerida no modo "só os conflitos": marca de volta a turma desmarcada
  const usarTurma = (codigo, turmaId) => {
    mudarPrefs({ turmasDesmarcadas: prefs.turmasDesmarcadas.filter((k) => k !== `${codigo}|${turmaId}`) });
    setSelecionada(codigo);
    setCombIdx(0);
    rastreio.registrar(EVENTOS.OUTRA_TURMA_USADA);
  };

  // "Deixar X para depois" (11/12/2026): o mesmo × da linha, para a matéria que o
  // site recomenda tirar (ela continua liberada no Planejar)
  // (uma atualização só: o × chamado em sequência perderia a primeira mudança)
  const deixarParaDepois = (codigos) => {
    const novasTrocas = { ...trocas };
    const doPlano = codigos.map((c) => {
      const original = noLugarDe[c];
      if (original) delete novasTrocas[original];
      return original || c;
    });
    mudarPrefs({
      trocas: novasTrocas,
      extras: prefs.extras.filter((c) => !codigos.includes(c)),
      ordem: prefs.ordem.filter((c) => !codigos.includes(c)),
    });
    doPlano.filter((c) => plan.includes(c)).forEach((c) => onRemoverDoPlan && onRemoverDoPlan(c));
    if (codigos.includes(selecionada)) setSelecionada(null);
    setCombIdx(0);
    rastreio.registrar(EVENTOS.CONFLITO_DEIXADA, { materias: codigos.length });
  };
  const sairDosConflitos = () => {
    setSoConflitos(false);
    setAvisoModo(null);
    setConflitoAtual(null);
    setOpcaoTroca({});
  };

  // "Trocar": tira do plano as que saem (a equivalente leva junto a matéria do
  // plano que ela substituía) e põe as que entram no lugar delas na lista
  const aplicarTroca = (troca) => {
    const saemCod = troca.saem.map((x) => x.codigo);
    const naGrade = (e) => (e.pela ? e.pela : [e.id]);
    const novasTrocas = { ...trocas };
    saemCod.forEach((c) => {
      if (noLugarDe[c]) delete novasTrocas[noLugarDe[c]];
    });
    troca.entram.forEach((e) => {
      if (e.pela) novasTrocas[e.id] = e.pela;
    });
    const novaOrdem = [];
    codigosOrdenados.forEach((c) => {
      if (c === saemCod[0]) novaOrdem.push(...troca.entram.flatMap(naGrade));
      else if (!saemCod.includes(c)) novaOrdem.push(c);
    });
    mudarPrefs({ trocas: novasTrocas, ordem: novaOrdem, extras: prefs.extras.filter((c) => !saemCod.includes(c)) });
    const doPlano = saemCod.map((c) => noLugarDe[c] || c);
    const entramIds = troca.entram.map((e) => e.id);
    if (onTrocarNoPlano) onTrocarNoPlano(doPlano, entramIds);
    else {
      doPlano.forEach((c) => onRemoverDoPlan && onRemoverDoPlan(c));
      entramIds.forEach((c) => onAdicionarAoPlan && onAdicionarAoPlan(c));
    }
    if (troca.entram.length > 0) setSelecionada(naGrade(troca.entram[0])[0]);
    setTrocaAberta(null);
    setCombIdx(0);
    rastreio.registrar(EVENTOS.MATERIA_TROCADA, {
      saem: troca.saem.length,
      entram: troca.entram.length,
      creditos_antes: troca.credAntes,
      creditos_depois: troca.credDepois,
      pela_equivalente: troca.entram.filter((e) => e.pela).length,
    });
  };

  // Compromissos fixos: criar, editar, remover (valem só para este semestre)
  const salvarCompromisso = (dadosComp) => {
    const lista = prefs.compromissos || [];
    if (formComp && formComp.id) {
      mudarPrefs({ compromissos: lista.map((c) => (c.id === formComp.id ? { ...c, ...dadosComp } : c)) });
    } else {
      mudarPrefs({ compromissos: [...lista, { ...dadosComp, id: novoId(lista) }] });
      rastreio.registrar(EVENTOS.COMPROMISSO_CRIADO, { compromissos: lista.length + 1 });
    }
    setFormComp(null);
    setCombIdx(0);
  };
  const removerCompromisso = () => {
    mudarPrefs({ compromissos: (prefs.compromissos || []).filter((c) => c.id !== formComp.id) });
    setFormComp(null);
    setCombIdx(0);
  };

  // Preferências de horário (12/12/2026)
  const nomesEvitar = useMemo(() => nomesDosEvitar(prefHorario.evitar), [prefHorario.evitar]);
  const textosEvitar = useMemo(() => Object.fromEntries((prefHorario.evitar || []).map((c) => [c.id, textoEvitar(c)])), [prefHorario.evitar]);
  const celulasDoEvitar = useMemo(() => celulasEvitar(prefHorario.evitar), [prefHorario.evitar]);
  // Horário livre (15/12/2026): compromissos e horários a evitar na proporção do
  // tempo dentro da grade; tocar num deles abre a edição
  const faixasDaGrade = useMemo(
    () => [
      ...compromissos.map((c) => faixaDe(c, "compromisso", nomesComp[c.id])),
      ...(prefHorario.evitar || []).map((c) => faixaDe(c, "evitar", nomesEvitar[c.id])),
    ],
    [compromissos, nomesComp, prefHorario.evitar, nomesEvitar]
  );
  const editarFaixa = (tipo, id) => (tipo === "compromisso" ? setFormComp({ id }) : setFormEvitar({ id }));
  const mudarPrefHorario = (mudanca) => {
    setPrefHorario((atual) => {
      const novo = { ...atual, ...mudanca };
      salvarPreferencias(typeof window !== "undefined" ? window.localStorage : null, novo);
      return novo;
    });
    setCombIdx(0);
  };
  const fecharPreferencias = () => {
    setJanelaPref(false);
    rastreio.registrar(EVENTOS.PREFERENCIAS_HORARIO, {
      marcadas: quantasAtivas({ ...prefHorario, evitar: [] }),
      evitar: (prefHorario.evitar || []).length,
      respeitam: resultadoPref.respeitam,
      combinacoes: combinacoes.length,
    });
  };
  const salvarEvitar = (dados) => {
    const lista = prefHorario.evitar || [];
    if (formEvitar && formEvitar.id) mudarPrefHorario({ evitar: lista.map((c) => (c.id === formEvitar.id ? { ...c, ...dados } : c)) });
    else mudarPrefHorario({ evitar: [...lista, { ...dados, id: novoId(lista) }] });
    setFormEvitar(null);
  };
  const removerEvitar = () => {
    mudarPrefHorario({ evitar: (prefHorario.evitar || []).filter((c) => c.id !== formEvitar.id) });
    setFormEvitar(null);
  };

  const mostrarConflitos = () => {
    setConflitoAtual(null);
    setAvisoModo(null);
    setSoConflitos(true);
    setResolvido(false);
    rastreio.registrar(EVENTOS.CONFLITOS_MOSTRADOS, { conflitos: analise ? analise.total : 0, origem: "grade" });
  };

  // "Limpar" = DESMARCAR todas as turmas; o usuário então marca só as que quer
  const limparTurmasDe = (codigo) => {
    const oferta = dados && dados[codigo];
    if (!oferta) return;
    const keys = oferta.turmas.map((t) => chave(codigo, t));
    mudarPrefs({ turmasDesmarcadas: [...new Set([...prefs.turmasDesmarcadas, ...keys])], turmasForcadas: semForcadasDe(codigo) });
    setCombIdx(0);
  };

  const limparTudo = () => {
    const keys = [];
    for (const id of codigosBase) {
      const oferta = dados && dados[id];
      if (oferta) oferta.turmas.forEach((t) => keys.push(chave(id, t)));
    }
    mudarPrefs({ turmasDesmarcadas: [...new Set([...prefs.turmasDesmarcadas, ...keys])], turmasForcadas: [] });
    setCombIdx(0);
  };

  // Marca só esta turma (desmarca as demais); clicar de novo desfaz (remarca as com vaga)
  const soEstaTurma = (codigo, t) => {
    const oferta = dados && dados[codigo];
    if (!oferta) return;
    const isolada = oferta.turmas.every((o) => (o.id === t.id ? turmaAtiva(codigo, o, prefs) : !turmaAtiva(codigo, o, prefs)));
    const semEstas = prefs.turmasDesmarcadas.filter((k) => !k.startsWith(`${codigo}|`));
    if (isolada) {
      mudarPrefs({ turmasDesmarcadas: semEstas, turmasForcadas: semForcadasDe(codigo) });
    } else {
      const outras = oferta.turmas.filter((o) => o.id !== t.id).map((o) => chave(codigo, o));
      const forcadas = semForcadasDe(codigo);
      mudarPrefs({
        turmasDesmarcadas: [...new Set([...semEstas, ...outras])],
        turmasForcadas: situacaoVaga(t) !== "ok" ? [...forcadas, chave(codigo, t)] : forcadas,
      });
    }
    setCombIdx(0);
  };

  // Reordenação por botões (touch): troca a matéria com a vizinha
  const moverMateria = (codigo, dir) => {
    const ord = [...codigosOrdenados];
    const i = ord.indexOf(codigo);
    const j = i + dir;
    if (i === -1 || j < 0 || j >= ord.length) return;
    [ord[i], ord[j]] = [ord[j], ord[i]];
    mudarPrefs({ ordem: ord });
  };

  const soltarEm = (alvo) => {
    if (!dragCodigo || dragCodigo === alvo) return;
    const ord = [...codigosOrdenados];
    const de = ord.indexOf(dragCodigo);
    const para = ord.indexOf(alvo);
    if (de === -1 || para === -1) return;
    ord.splice(de, 1);
    ord.splice(para, 0, dragCodigo);
    mudarPrefs({ ordem: ord });
  };

  // Remarca todas as turmas da matéria
  const marcarTodasDe = (codigo) => {
    mudarPrefs({ turmasDesmarcadas: prefs.turmasDesmarcadas.filter((k) => !k.startsWith(`${codigo}|`)) });
    setCombIdx(0);
  };

  const irPara = (v) => {
    const n = parseInt(v, 10);
    if (!isNaN(n)) setCombIdx(Math.max(0, Math.min(listaNav.length - 1, n - 1)));
  };

  const algumaMarcada = materias.some((m) => !m.semOferta && m.grupos.length > 0);

  // "Sugerir matérias": o mesmo motor do Planejar, com a grade de agora
  const infoCurriculo = (id) => db.find((m) => m.id === id) || (curriculo || []).find((m) => m.id === id) || null;
  const nomeDe = (id) => {
    const info = infoCurriculo(id);
    return info ? info.nome : dados && dados[id] ? dados[id].nome : id;
  };
  const sugerir = () => {
    if (!dados) return;
    // Viu a sugestão uma vez: o cartão da grade leve não volta neste semestre
    // (se depois ele mantiver menos créditos, é escolha dele; Gabriel, 06/12)
    if (!prefs.cartaoLeveVisto) mudarPrefs({ cartaoLeveVisto: true });
    const r = montarSugestao({
      ranqueadas,
      credAtual: credTotal,
      espCred,
      maxCred,
      base: ativas,
      ordemBase: ordemParcial,
      materiaDe,
      alternativasDe: (id) => equivalentesComTurma(curriculo || db, id, (c) => (dados[c] ? dados[c].turmas.length : 0)).grupos,
      jaNaGrade: new Set([...codigosBase, ...plan]),
    });
    const nota = linhasDaNota({
      r,
      credAtual: credTotal,
      espCred,
      maxCred,
      nomeDe,
      ehCompromisso: ehComp,
      obrigatoria: (id) => {
        const info = infoCurriculo(id);
        return Boolean(info && info.tipo === "obrigatoria");
      },
      nenhumaLiberada: ranqueadas.filter((c) => !codigosBase.includes(c.id)).length === 0,
    });
    const itens = r.sugeridas.map((s) => ({ id: s.id, cred: s.cred, pela: s.pela, motivo: motivoDaSugerida(s, infoCurriculo(s.id)) }));
    onSugestao({ chave: chaveSug, itens, nota, acimaDoNormal: r.acimaDoNormal && r.sugeridas.length > 0 });
    setCombIdx(0);
    rastreio.registrar(EVENTOS.SUGESTAO_USADA, {
      origem: "grade",
      sugeridas: r.sugeridas.length,
      creditos: r.credSugeridos,
      cortadas: r.cortadas.length,
      sem_turmas: r.semTurmas.length,
      sem_vaga: r.semVaga.length,
      pela_equivalente: r.sugeridas.filter((s) => s.pela).length,
      ja_completo: r.acimaDoNormal, // pediu mais com a grade já no normal do curso
      sem_horarios: false,
    });
  };
  // Tira uma sugerida (ou todas, sem id); sem nada para mostrar, o estado some
  const tirarSugerida = (id) =>
    onSugestao((atual) => {
      if (!atual) return null;
      const itens = id ? atual.itens.filter((it) => it.id !== id) : [];
      return itens.length === 0 && (!atual.nota || atual.nota.length === 0 || !id) ? null : { ...atual, itens };
    });
  const fecharNota = () =>
    onSugestao((atual) => (!atual ? null : atual.itens.length === 0 ? null : { ...atual, nota: [], acimaDoNormal: false }));
  // "Manter": entra no plano (pela equivalente, já com a troca feita)
  const manterSugerida = (it) => {
    if (it.pela) mudarPrefs({ trocas: { ...trocas, [it.id]: it.pela } });
    if (onAdicionarAoPlan) onAdicionarAoPlan(it.id);
    tirarSugerida(it.id);
    setCombIdx(0);
    rastreio.registrar(EVENTOS.SUGESTAO_MANTIDA, { origem: "grade", pela_equivalente: Boolean(it.pela) });
  };
  const temSugeridas = sugeridasGrade.length > 0;
  // O aviso de sobrecarga vem primeiro e acompanha os créditos de agora (muda ao "Manter")
  const avisoSobrecarga = sugestao && sugestao.chave === chaveSug && sugestao.acimaDoNormal ? textoSobrecarga(credTotal, espCred) : "";
  const notaSugestao = [
    ...(avisoSobrecarga ? [avisoSobrecarga] : []),
    ...(sugestao && sugestao.chave === chaveSug ? sugestao.nota || [] : []),
  ];
  // Cartão da grade leve: abaixo de 80% do normal do curso, só até o aluno usar
  // a sugestão ou dispensar ("Estou ciente" no PC, × no celular). Fica nas
  // preferências do semestre, então não volta a cada visita (Gabriel, 06/12).
  const gradeLeve = espCred > 0 && credTotal < LIMITE_GRADE_LEVE * espCred && !temSugeridas && !prefs.cartaoLeveVisto;
  const dispensarCartaoLeve = () => mudarPrefs({ cartaoLeveVisto: true });

  // Uma linha da lista (a mesma no modo "só os conflitos")
  const linhaDe = (m) => {
    const focada = selecionada === m.codigo;
    const pos = codigosOrdenados.indexOf(m.codigo);
    return (
      <LinhaMateria
        key={m.codigo}
        m={m}
        cor={corDe[m.codigo]}
        focada={focada}
        conflito={analise ? analise.porMateria[m.codigo] || null : null}
        arrastando={dragCodigo === m.codigo}
        toque={isTouch}
        podeSubir={pos > 0}
        podeDescer={pos < codigosOrdenados.length - 1}
        noPlano={plan.includes(m.codigo) || Boolean(m.noLugarDe)}
        enxuta={isMobile}
        resumo={resumoDe[m.codigo] || ""}
        vista={vistas.has(m.codigo)}
        onSelecionar={() => {
          // Celular: tocar abre a folha das turmas (e a matéria fica em destaque na grade)
          if (isMobile) {
            setSelecionada(m.codigo);
            setFolhaDe(m.codigo);
            setVistas((v) => (v.has(m.codigo) ? v : new Set(v).add(m.codigo)));
          } else setSelecionada(focada ? null : m.codigo);
        }}
        onDragOver={(e) => { e.preventDefault(); soltarEm(m.codigo); }}
        onDrop={(e) => { e.preventDefault(); setDragCodigo(null); }}
        onDragStart={() => setDragCodigo(m.codigo)}
        onDragEnd={() => setDragCodigo(null)}
        onMover={(dir) => moverMateria(m.codigo, dir)}
        onToggleIncluida={() => toggleIncluida(m.codigo)}
        onRemover={() => removerMateria(m.codigo)}
        onUsar={(codigos) => usarEquivalente(m.codigo, codigos)}
        onDesfazer={() => desfazerTroca(m.noLugarDe)}
      />
    );
  };

  const linhasSugeridas = () =>
    sugeridasGrade.map((v) => (
      <LinhaSugerida
        key={`sug-${v.id}`}
        codigo={v.id}
        nome={nomeDe(v.id)}
        cred={v.cred}
        motivo={v.motivo}
        cor={corDe[v.id] || PALETA[0]}
        invalida={v.invalida}
        compacta={isMobile}
        onManter={() => manterSugerida(v)}
        onTirar={() => tirarSugerida(v.id)}
      />
    ));

  const cardStyle = {
    background: "white",
    padding: "12px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  };
  const btnNav = {
    padding: "4px 12px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    cursor: "pointer",
    background: "white",
    fontSize: "0.9rem",
  };

  // Partes da tela que mudam de lugar no modo conflitos do PC (11/12/2026)
  const temGrade = materias.some((m) => m.incluida && !m.semOferta) || compromissos.length > 0 || sugeridasNaGrade.length > 0;
  const modoConflitos =
    soConflitos && analise ? (
    <ModoConflitos
      grupos={gruposOrd.map(({ g }) => g)}
      atual={idxAtual}
      saidas={gruposOrd.map(({ i }) => saidas[i])}
      trocas={gruposOrd.map(({ i }) => trocasConflito[i] || null)}
      aviso={avisoModo}
      importancia={(c) => importancia[noLugarDe[c] || c] || 0}
      nomeDe={nomeDe}
      onVerTroca={(k) => setTrocaAberta(gruposOrd[k] ? gruposOrd[k].i : null)}
      onOpcao={(k, idx) => {
        const it = gruposOrd[k];
        if (!it) return;
        setOpcaoTroca((p) => ({ ...p, [it.g.membros.join("+")]: Math.max(0, idx) }));
      }}
      onDeixar={deixarParaDepois}
      onIr={irParaConflito}
      ehCompromisso={ehComp}
      celular={isMobile}
      renderLinha={(c) => {
        if (ehComp(c)) {
          const m = compMaterias.find((x) => x.codigo === c);
          return <LinhaCompromisso key={c} nome={c} texto={m.texto} onEditar={() => setFormComp({ id: m.id })} />;
        }
        return materiasPorCodigo[c] && linhaDe(materiasPorCodigo[c]);
      }}
      onSair={sairDosConflitos}
      onUsarTurma={usarTurma}
    />
    ) : null;
  // A grade semanal
  const cartaoGrade = (estilo) => (
    <div style={{ ...cardStyle, ...estilo, minWidth: 0 }}>
      {/* No celular, "+ Compromisso" e "Horários" ficam embaixo da lista (AcoesGrade):
          aqui só as etiquetas dos compromissos */}
      {(!isMobile || compromissos.length > 0) && (
        <BarraCompromissos
          compromissos={compromissos}
          nomes={nomesComp}
          textos={textosComp}
          compacta={isMobile}
          semBotoes={isMobile}
          onNovo={() => setFormComp({})}
          onEditar={(id) => setFormComp({ id })}
          extra={<BotaoPreferencias ativas={quantasAtivas(prefHorario)} onAbrir={() => setJanelaPref(true)} />}
        />
      )}
      <GradeSemana celulas={gradeCelulas} corDe={corDe} selecionada={selecionada} isMobile={isMobile} evitar={celulasDoEvitar} faixas={faixasDaGrade} onEditarFaixa={editarFaixa} />
      {(prefHorario.evitar || []).length > 0 && (
        <p style={{ textAlign: "center", margin: "10px 0 0", fontSize: "0.75rem", color: "#4b5563" }}>
          Contorno tracejado = horário que você prefere evitar. Ao contrário do compromisso, uma turma pode cair nele. Toque nele para editar.
        </p>
      )}
      {compromissos.length > 0 && (
        <p style={{ textAlign: "center", margin: "10px 0 0", fontSize: "0.75rem", color: "#4b5563" }}>
          Listrado = seu compromisso. Nenhuma turma entra nesse horário. Toque nele para editar.
        </p>
      )}
      {analise && (
        <p style={{ textAlign: "center", margin: "10px 0 0", fontSize: "0.75rem", color: "#4b5563" }}>
          Ainda não há combinação sem conflito: os choques aparecem em laranja.
        </p>
      )}
      {combinacoes.length > 0 && (
        <div data-navegador style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", marginTop: "12px" }}>
          <button style={btnNav} onClick={() => setCombIdx(Math.max(0, idxSeguro - 1))} disabled={idxSeguro === 0}>‹</button>
          <input value={combInput}
            onChange={(e) => setCombInput(e.target.value)}
            onBlur={(e) => irPara(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && irPara(e.currentTarget.value)}
            style={{ width: "50px", textAlign: "center", padding: "4px", borderRadius: "5px", border: "1px solid #ccc" }} />
          <span style={{ fontSize: "0.85rem", color: "#555" }}>
            {modoFavoritas
              ? <>/ {listaNav.length} {listaNav.length === 1 ? "favorita" : "favoritas"}</>
              : <>/ {combinacoes.length}{combinacoes.length >= 5000 ? "+" : ""} combinações</>}
          </span>
          <button style={btnNav} onClick={() => setCombIdx(Math.min(listaNav.length - 1, idxSeguro + 1))}
            disabled={idxSeguro >= listaNav.length - 1}>›</button>
        </div>
      )}
      {combinacoes.length > 0 && !analise && (
        <BarraFavoritas
          favorita={atualFavorita}
          onFavoritar={favoritar}
          quantas={favoritasDaLista.length}
          soFavoritas={modoFavoritas}
          onAlternar={alternarSoFavoritas}
        />
      )}
      {combinacoes.length > 0 && !analise && <LinhaPreferencias linha={linhaDaCombinacao(resultadoPref, idxReal)} />}
    </div>
  );
  // Painel de turmas da matéria selecionada
  const painelTurmas = (estilo) => (
    <div style={{ ...estilo, minWidth: 0 }}>
      {!materiaFoco || materiaFoco.semOferta ? (
        <p style={{ ...cardStyle, padding: "15px", color: "#666", margin: 0, fontSize: "0.85rem", lineHeight: 1.5 }}>
          {isTouch ? "Toque" : "Clique"} numa matéria da lista para ver e escolher as turmas dela.
          {isTouch
            ? " Toque numa turma para pré-visualizar o horário dela (tracejado) na grade; toque de novo para sair."
            : " Os horários possíveis aparecem tracejados na grade."}
        </p>
      ) : (
        <PainelTurmas
          materia={materiaFoco}
          cor={corDe[materiaFoco.codigo]}
          prefs={prefs}
          situacoes={situacoesFoco}
          temConflito={Boolean(analise)}
          naGrade={(g) => comb.some((c) => c.codigo === materiaFoco.codigo && c.grupo.celulas.join() === g.celulas.join())}
          hover={hover}
          toque={isTouch}
          dataExtracao={dataExtracao}
          onPreview={setHover}
          onToggleTurma={(t) => toggleTurma(materiaFoco.codigo, t)}
          onSoEsta={(t) => soEstaTurma(materiaFoco.codigo, t)}
          onLimpar={() => limparTurmasDe(materiaFoco.codigo)}
          onMarcarTodas={() => marcarTodasDe(materiaFoco.codigo)}
        />
      )}
    </div>
  );

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      {isMobile ? (
        // Celular (13/12, etapa 4): uma linha + "Como funciona?"
        <Instrucao aba="grade" cor="#059669" resumo="Toque numa matéria para escolher as turmas.">
          <strong>Encaixe seus horários.</strong> Confira o campus e o semestre
          logo abaixo. As matérias que você pôs no plano já estão aqui: toque em
          cada uma para escolher as turmas. O sistema testa as combinações sem
          conflito de horário e mostra os choques em laranja.
        </Instrucao>
      ) : (
        <IntroAba cor="#059669">
          <strong>Encaixe seus horários.</strong> Confira o campus e o semestre
          acima. As matérias que você confirmou no Planejar já estão aqui — clique
          em cada uma para escolher as turmas. O sistema testa as combinações sem
          conflito de horário e mostra os choques em laranja.
        </IntroAba>
      )}
      {/* Controles */}
      <div style={{ ...cardStyle, marginBottom: "12px", display: "flex", gap: isMobile ? "8px 10px" : "15px", alignItems: "center", flexWrap: "wrap", ...(isMobile ? { padding: "10px" } : {}) }}>
        <select value={campus} onChange={(e) => { setCampus(e.target.value); setCombIdx(0); }}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", cursor: "pointer", fontWeight: "bold" }}>
          {Object.entries(CAMPI).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <select value={semestre} onChange={(e) => { setSemestre(e.target.value); setCombIdx(0); }}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", cursor: "pointer", fontWeight: "bold" }}>
          {semestres.map((s) => (
            <option key={s} value={s}>{s.slice(0, 4)}.{s.slice(4)}</option>
          ))}
        </select>
        <div style={{ flex: 1, minWidth: "220px", fontSize: isMobile ? "0.7rem" : "0.75rem", color: "#666", ...(isMobile ? { order: 3, flexBasis: "100%" } : {}) }}>
          Dados de turmas do projeto{" "}
          <a href="https://matrufsc.github.io/" target="_blank" rel="noreferrer" style={{ color: "#1e3a8a", fontWeight: "bold" }}>
            MatrUFSC
          </a>
          {dataExtracao && <> (extraídos em {dataExtracao})</>}. Sem vínculo oficial com a UFSC — confira no CAGR.
        </div>
        <div style={{ fontSize: "0.85rem", color: "#374151", ...(isMobile ? { marginLeft: "auto" } : {}) }}>
          Créditos: <strong style={{ color: "#db2777" }}>{credTotal}</strong>
          {credSugeridos > 0 && <span style={{ color: "#9d174d" }}> + {credSugeridos} sugeridos</span>}
          <AvisoMaximo cred={credTotal} max={maxCred} />
        </div>
      </div>

      {erro && (
        <div style={{ ...cardStyle, marginBottom: "12px", borderLeft: "4px solid #dc2626", color: "#991b1b" }}>{erro}</div>
      )}
      {carregando && <div style={{ ...cardStyle, marginBottom: "12px", color: "#555" }}>Carregando turmas...</div>}

      {!carregando && dados && (
        <>
          {/* Busca de matérias + "Sugerir matérias" (discreto; com a grade leve, vira o cartão abaixo).
              No celular, os dois ficam na folha do "+ Matéria" (12/12/2026). */}
          {!isMobile && (
          <div style={{ display: "flex", flexDirection: "row", gap: "8px", marginBottom: "8px" }}>
            <div style={{ position: "relative", flex: 1, minWidth: 0 }}>
              <input
                type="text"
                placeholder="Buscar matéria por código ou nome para adicionar (ex: FSC5002, Cálculo...)"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "0.95rem", boxSizing: "border-box" }}
              />
              {buscaAtiva && (
                <ResultadosBusca busca={busca} resultados={resultadosBusca} jaNaGrade={jaNaGrade} onEscolher={adicionarMateria} />
              )}
            </div>
            {!gradeLeve && <BotaoSugerir onClick={sugerir} compacta={isMobile} />}
          </div>
          )}

          {gradeLeve && (
            <CartaoGradeLeve cred={credTotal} esp={espCred} compacta={isMobile} onSugerir={sugerir} onDispensar={dispensarCartaoLeve} />
          )}

          {/* Limpar seleção global + aviso dos conflitos (no celular, o aviso vem antes) */}
          {materias.length > 0 && !isMobile && (
            <div
              style={{
                display: "flex", flexDirection: isMobile ? "column-reverse" : "row",
                alignItems: isMobile ? "stretch" : "center", gap: "10px", marginBottom: "8px",
              }}
            >
              <button onClick={limparTudo} disabled={!algumaMarcada}
                title="Desmarca todas as turmas de todas as matérias — depois marque só as que quiser"
                style={{
                  padding: "6px 14px", minHeight: isMobile ? "44px" : "36px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: "bold",
                  border: "1px solid " + (algumaMarcada ? "#db2777" : "#ddd"),
                  color: algumaMarcada ? "#be185d" : "#aaa",
                  background: "white", cursor: algumaMarcada ? "pointer" : "default", alignSelf: isMobile ? "stretch" : "center",
                }}>
                ✕ Limpar seleção de TODAS as turmas
              </button>
              {analise && !soConflitos && <BarraConflitos analise={analise} compacta={isMobile} ehCompromisso={ehComp} onMostrar={mostrarConflitos} />}
            </div>
          )}

          {resolvido && <AvisoResolvido />}

          {temSugeridas && !soConflitos && (
            <BarraSugeridas
              qtd={sugeridasGrade.filter((v) => !v.invalida).length || sugeridasGrade.length}
              cred={credSugeridos}
              todasCabem={sugeridasGrade.every((v) => !v.invalida)}
              compacta={isMobile}
              onTirar={() => tirarSugerida(null)}
            />
          )}

          {/* No PC, no modo conflitos, o conflito fica AO LADO da grade (teste do
              Gabriel, 11/12/2026: subir e descer entre os dois cansava). Resolvido,
              volta ao normal: a lista em cima e a grade embaixo. */}
          {ladoALado ? (
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }} data-conflito-ao-lado>
              <div style={{ flex: "1 1 420px", maxWidth: "560px", minWidth: 0 }}>{modoConflitos}</div>
              <div style={{ flex: "1.6 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {cartaoGrade({})}
                {painelTurmas({})}
              </div>
            </div>
          ) : (
            <>
              {soConflitos && analise ? (
                modoConflitos
              ) : (
                /* Tabela de matérias (a ordem é do aluno: nada pula de lugar) */
                <div style={{ ...cardStyle, marginBottom: "12px", padding: 0, overflow: "hidden" }}>
                  {materias.length === 0 && !temSugeridas ? (
                    <p style={{ padding: "15px", color: "#555", margin: 0, lineHeight: 1.6 }}>
                      Nenhuma matéria na mesa. Confirme matérias na aba <strong>Planejar</strong> (elas entram aqui
                      automaticamente) ou adicione pela busca acima.
                    </p>
                  ) : (
                    <>
                      {materias.map(linhaDe)}
                      {linhasSugeridas()}
                    </>
                  )}
                </div>
              )}

              {!soConflitos && <NotaSugestao linhas={notaSugestao} onFechar={fecharNota} />}

              {/* Celular: os três botões do rascunho embaixo da lista */}
              {isMobile && !soConflitos && (
                <AcoesGrade
                  onMateria={() => setFolhaBusca(true)}
                  onCompromisso={() => setFormComp({})}
                  onHorarios={() => setJanelaPref(true)}
                  preferencias={quantasAtivas(prefHorario)}
                />
              )}

              {temGrade && (
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", flexWrap: "wrap" }}>
                  {cartaoGrade({ flex: "2 1 500px" })}
                  {/* No celular as turmas abrem numa folha (FolhaTurmas) */}
                  {!isMobile && painelTurmas({ flex: "1 1 340px" })}
                </div>
              )}

              {isMobile && !soConflitos && materias.length > 0 && (
                <button type="button" onClick={limparTudo} disabled={!algumaMarcada} data-limpar-tudo
                  style={{
                    display: "block", margin: "10px auto 0", minHeight: "44px", padding: "0 8px", border: 0, background: "transparent",
                    color: algumaMarcada ? "#be185d" : "#9ca3af", textDecoration: algumaMarcada ? "underline" : "none",
                    fontSize: "0.8rem", fontWeight: 600, cursor: algumaMarcada ? "pointer" : "default",
                  }}>
                  Desmarcar as turmas de todas as matérias
                </button>
              )}
            </>
          )}

          {formComp && (
            <FormCompromisso
              inicial={formComp.id ? compromissos.find((c) => c.id === formComp.id) : null}
              nomeAtual={formComp.id ? nomesComp[formComp.id] : ""}
              compacta={isMobile}
              onSalvar={salvarCompromisso}
              onRemover={removerCompromisso}
              onFechar={() => setFormComp(null)}
            />
          )}

          {janelaPref && !formEvitar && (
            <JanelaPreferencias
              prefs={prefHorario}
              nomesEvitar={nomesEvitar}
              textosEvitar={textosEvitar}
              resumo={resumoDaJanela(resultadoPref, analise ? 0 : combinacoes.length, combinacoes.length >= 5000)}
              compacta={isMobile}
              onMudar={(chave, valor) => mudarPrefHorario({ [chave]: valor })}
              onNovoEvitar={() => setFormEvitar({})}
              onEditarEvitar={(id) => setFormEvitar({ id })}
              onFechar={fecharPreferencias}
            />
          )}

          {formEvitar && (
            <FormCompromisso
              variante="evitar"
              inicial={formEvitar.id ? (prefHorario.evitar || []).find((c) => c.id === formEvitar.id) : null}
              nomeAtual={formEvitar.id ? nomesEvitar[formEvitar.id] : ""}
              compacta={isMobile}
              onSalvar={salvarEvitar}
              onRemover={removerEvitar}
              onFechar={() => setFormEvitar(null)}
            />
          )}

          {trocaNaJanela && (
            <ConfirmarTroca
              troca={trocaNaJanela}
              nomeDe={nomeDe}
              compacta={isMobile}
              onConfirmar={() => aplicarTroca(trocaNaJanela)}
              onFechar={() => setTrocaAberta(null)}
            />
          )}

          {/* Celular: as folhas das turmas e da busca, e o conflito fixo no rodapé */}
          {materiaFolha && (
            <FolhaTurmas
              materia={materiaFolha}
              cor={corDe[materiaFolha.codigo] || PALETA[0]}
              prefs={prefs}
              situacoes={situacoesFolha}
              temConflito={Boolean(analise)}
              posicao={codigosOrdenados.indexOf(materiaFolha.codigo)}
              total={codigosOrdenados.length}
              noPlano={plan.includes(materiaFolha.codigo) || Boolean(materiaFolha.noLugarDe)}
              dataExtracao={dataExtracao}
              onToggleTurma={(t) => toggleTurma(materiaFolha.codigo, t)}
              onMarcarTodas={() => marcarTodasDe(materiaFolha.codigo)}
              onDesmarcarTodas={() => limparTurmasDe(materiaFolha.codigo)}
              onMover={(dir) => moverMateria(materiaFolha.codigo, dir)}
              onToggleIncluida={() => toggleIncluida(materiaFolha.codigo)}
              onRemover={() => {
                removerMateria(materiaFolha.codigo);
                setFolhaDe(null);
              }}
              onFechar={() => {
                setFolhaDe(null);
                setSelecionada(null);
              }}
            />
          )}
          {isMobile && folhaBusca && (
            <FolhaBusca
              busca={busca}
              onBusca={setBusca}
              buscaAtiva={buscaAtiva}
              resultados={resultadosBusca}
              jaNaGrade={jaNaGrade}
              onEscolher={(codigo) => {
                adicionarMateria(codigo);
                setFolhaBusca(false);
              }}
              onSugerir={() => {
                setFolhaBusca(false);
                sugerir();
              }}
              onFechar={() => {
                setFolhaBusca(false);
                setBusca("");
              }}
            />
          )}
          {/* Celular (13/12, etapa 4): uma barra fixa só. Com conflito, o aviso
              com "Resolver" (o Relatório fica bloqueado); sem conflito,
              "Relatório →" (escolha do Gabriel). */}
          {isMobile && analise && !soConflitos && (
            <>
              <RodapeConflito analise={analise} onResolver={mostrarConflitos} ehCompromisso={ehComp} />
            </>
          )}
          {isMobile && !analise && !soConflitos && materias.length > 0 && onProxima && (
            <RodapeSeguir
              data-rodape-grade
              titulo={`${materias.length} ${materias.length === 1 ? "matéria" : "matérias"} na grade`}
              detalhe={combinacoes.length > 0 ? "Sem conflito de horário" : null}
              rotulo="Relatório →"
              cor="#1e3a8a"
              onSeguir={onProxima}
            />
          )}

          {/* Próximo passo: Relatório (só quando há matérias na mesa; no celular, na barra fixa) */}
          {materias.length > 0 && onProxima && !isMobile && (
            <>
              <p style={{ textAlign: "center", color: "#374151", marginTop: "20px", marginBottom: "4px" }}>
                Grade fechada? Gere o resumo para a matrícula.
              </p>
              <BotaoProxima cor="#1e3a8a" onClick={onProxima}>
                Ver o Relatório →
              </BotaoProxima>
            </>
          )}
          {isMobile && !soConflitos && (analise || (materias.length > 0 && onProxima)) && <EspacoRodape />}
        </>
      )}
    </div>
  );
}
