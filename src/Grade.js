// --- ARQUIVO: src/Grade.js ---
// Grade de horários com dados reais de turmas (fonte: MatrUFSC), com UX
// inspirada no MatrUFSC original (matrufsc.github.io):
//   - Busca para adicionar qualquer matéria do semestre
//   - Tabela de matérias reordenável (arraste pelo ⋮⋮) com cores e checkbox
//   - Clique na matéria -> painel de turmas + pré-visualização dos horários
//     possíveis dela na grade (células tracejadas)
//   - Turmas com horários idênticos agrupadas
//   - Diagnóstico visual de conflitos: mostra a melhor combinação parcial e
//     pinta de vermelho onde a matéria excluída bate com as demais
//   - "Limpar seleção" global e "limpar turmas" por matéria
//   - Combinações sem conflito com paginador editável; escolhas persistidas
import React, { useState, useMemo, useEffect, useRef } from "react";
import { useIsMobile, useIsTouch } from "./useMedia";
import { lerDisciplinaMatrufsc, formatoMatrufscValido } from "./sugestao";
import { EVENTOS, rastreio } from "./rastreio";
import { filtrarBusca, normalizarBusca, indiceDoCurriculo, prioridadeNoCurriculo } from "./busca";
import ResultadosBusca from "./ResultadosBusca";
import LinhaMateria from "./LinhaMateria";
import { equivalentesComTurma } from "./equivalencias";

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
const DIAS = [2, 3, 4, 5, 6, 7];
const DIA_NOME = { 2: "Segunda", 3: "Terça", 4: "Quarta", 5: "Quinta", 6: "Sexta", 7: "Sábado" };
const CAMPI = { FLO: "Florianópolis", JOI: "Joinville", CBS: "Curitibanos", ARA: "Araranguá", BLN: "Blumenau" };

const PALETA = [
  { bg: "#cffafe", fg: "#155e75" },
  { bg: "#dcfce7", fg: "#166534" },
  { bg: "#fef9c3", fg: "#854d0e" },
  { bg: "#fce7f3", fg: "#9d174d" },
  { bg: "#ede9fe", fg: "#5b21b6" },
  { bg: "#ffedd5", fg: "#9a3412" },
  { bg: "#e0e7ff", fg: "#3730a3" },
  { bg: "#d1fae5", fg: "#065f46" },
  { bg: "#fee2e2", fg: "#991b1b" },
  { bg: "#f3f4f6", fg: "#374151" },
];

// "removidas" foi aposentada: o plano (aba Planejar) é a fonte única de verdade —
// remover uma matéria do plano na Grade a desconfirma também no Planejar.
// trocas (05/12/2026): { matéria do plano sem turma: [equivalentes usadas no lugar dela] }
const PREFS_VAZIAS = { extras: [], excluidas: [], turmasDesmarcadas: [], ordem: [], trocas: {} };

const fmtHora = (h) => `${h.slice(0, 2)}:${h.slice(2)}`;

// "3.1010-2 / EF1-EFI203" -> { dia: 3, slots: ["1010","1100"], sala: "EF1-EFI203" }
function parseHorario(str) {
  const m = str.match(/^(\d)\.(\d{4})-(\d+)(?:\s*\/\s*(.+))?$/);
  if (!m) return null;
  const inicio = SLOTS.indexOf(m[2]);
  if (inicio === -1) return null;
  return { dia: parseInt(m[1], 10), slots: SLOTS.slice(inicio, inicio + parseInt(m[3], 10)), sala: (m[4] || "").trim() };
}

// Combinações sem conflito: 1 grupo de horário por matéria
function gerarCombinacoes(materias, limite = 5000) {
  const res = [];
  const ordenadas = [...materias].sort((a, b) => a.grupos.length - b.grupos.length);
  const rec = (i, atual, ocupadas) => {
    if (res.length >= limite) return;
    if (i === ordenadas.length) {
      res.push([...atual]);
      return;
    }
    for (const g of ordenadas[i].grupos) {
      if (g.celulas.some((c) => ocupadas.has(c))) continue;
      const novaOcup = new Set(ocupadas);
      g.celulas.forEach((c) => novaOcup.add(c));
      atual.push({ codigo: ordenadas[i].codigo, grupo: g });
      rec(i + 1, atual, novaOcup);
      atual.pop();
    }
  };
  rec(0, [], new Set());
  return res;
}

// db: o currículo como a tela mostra (busca); curriculo: o currículo inteiro do
// PDF (equivalências, inclusive com a gêmea escondida).
export default function GradeHoraria({ plan, db, curriculo, cursoKey, onRemoverDoPlan, onAdicionarAoPlan, onProxima }) {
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
  const [combInput, setCombInput] = useState("1");
  const [dragCodigo, setDragCodigo] = useState(null);
  const [hover, setHover] = useState(null); // { codigo, grupo } da turma sob o mouse (pré-visualização)

  const isMobile = useIsMobile();
  // No touch não existe hover nem drag HTML5: a pré-visualização vira toque na
  // linha da turma e a reordenação vira botões ↑↓
  const isTouch = useIsTouch();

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
  const corDe = useMemo(() => {
    const cores = {};
    codigosBase.forEach((id, i) => (cores[id] = PALETA[i % PALETA.length]));
    return cores;
  }, [codigosBase]);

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
        if (naGrade.length > 0) notaEquivalente = `A ${naGrade[0].join(" + ")}, que vale por ela, já está na sua grade.`;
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
        ativas: g.turmas.filter((t) => !prefs.turmasDesmarcadas.includes(`${id}|${t.id}`)),
      })).map((g) => ({ ...g, ativo: g.ativas.length > 0 }));
      return {
        codigo: id,
        nome,
        cred,
        semOferta: false,
        grupos: grupos.filter((g) => g.ativo),
        gruposTodos: grupos,
        incluida: !prefs.excluidas.includes(id),
        ...troca,
      };
    });
  }, [dados, codigosOrdenados, codigosBase, noLugarDe, trocas, db, curriculo, prefs.turmasDesmarcadas, prefs.excluidas]);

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

  const ativas = useMemo(
    () => materias.filter((m) => m.incluida && !m.semOferta && m.grupos.length > 0),
    [materias]
  );

  const combinacoes = useMemo(() => (ativas.length === 0 ? [] : gerarCombinacoes(ativas)), [ativas]);

  const idxSeguro = Math.min(combIdx, Math.max(0, combinacoes.length - 1));

  // Diagnóstico quando não há combinação completa: acha a maior combinação
  // parcial (removendo 1 matéria por vez) e mapeia onde a excluída conflita
  const diagnostico = useMemo(() => {
    if (combinacoes.length > 0 || ativas.length < 2) return null;
    for (const excluir of ativas) {
      const outras = ativas.filter((x) => x !== excluir);
      const combos = gerarCombinacoes(outras, 300);
      if (combos.length > 0) {
        const ocupadas = new Map();
        combos[0].forEach(({ codigo, grupo }) => grupo.celulas.forEach((c) => ocupadas.set(c, codigo)));
        let melhor = null;
        for (const g of excluir.grupos) {
          const confl = g.celulas.filter((c) => ocupadas.has(c));
          if (!melhor || confl.length < melhor.confl.length) melhor = { grupo: g, confl };
        }
        return {
          combo: combos[0],
          excluida: excluir,
          grupoExcluida: melhor.grupo,
          celulasConflito: new Set(melhor.confl),
          conflitaCom: [...new Set(melhor.confl.map((c) => ocupadas.get(c)))],
        };
      }
    }
    return { impossivel: true };
  }, [combinacoes, ativas]);

  const comb = combinacoes[idxSeguro] || (diagnostico && diagnostico.combo) || [];

  useEffect(() => setCombInput(String(idxSeguro + 1)), [idxSeguro]);

  // Snapshot da combinação exibida, consumido pela aba Relatório (App.js):
  // evita que o Relatório refaça o fetch do MatrUFSC e a lógica de combinações.
  // Só grava com dados carregados; some quando o usuário zera as matérias.
  useEffect(() => {
    if (!dados || !semestre) return;
    const key = `ufsc_${cursoKey}_grade_snapshot`;
    if (comb.length === 0) {
      if (ativas.length === 0) localStorage.removeItem(key);
      return;
    }
    const info = {};
    materias.forEach((m) => (info[m.codigo] = { nome: m.nome, cred: m.cred }));
    localStorage.setItem(
      key,
      JSON.stringify({
        semestre,
        campus: CAMPI[campus] || campus,
        combinacao: idxSeguro + 1,
        totalCombinacoes: combinacoes.length,
        // Sem combinação completa, `comb` é a melhor parcial e esta matéria ficou de fora
        parcial: diagnostico && diagnostico.excluida ? diagnostico.excluida.codigo : null,
        materias: comb.map(({ codigo, grupo }) => ({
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
  }, [comb, ativas.length, dados, semestre, campus, cursoKey, idxSeguro, combinacoes.length, diagnostico, materias, noLugarDe]);

  // Evento do funil (#25): grade calculada com turmas reais. Sai quando o
  // resultado para de mudar (a pessoa pode estar adicionando matérias). Conta
  // também quem chega à aba com o plano pronto, porque a grade aparece sozinha.
  // A chave em texto evita reagendar o evento a cada render.
  const resumoGrade =
    dados && semestre && materias.length > 0
      ? JSON.stringify({
          materias: ativas.length,
          sem_oferta: materias.filter((m) => m.semOferta).length,
          equivalentes: Object.keys(noLugarDe).length, // usadas no lugar de matéria sem turma
          com_conflito: ativas.length > 0 && combinacoes.length === 0,
          combinacoes: combinacoes.length, // limitado a 5000 pelo gerarCombinacoes
          semestre,
          campus,
        })
      : "";
  useEffect(() => {
    if (resumoGrade) rastreio.registrarQuandoParar(EVENTOS.GRADE_MONTADA, JSON.parse(resumoGrade));
    else rastreio.descartar(EVENTOS.GRADE_MONTADA);
  }, [resumoGrade]);

  // célula "dia-slot" -> { codigo, sala, conflito?, excluida? }
  const gradeCelulas = useMemo(() => {
    const cel = {};
    for (const { codigo, grupo } of comb) {
      if (hover && codigo === hover.codigo) continue; // a turma sob o mouse substitui a da combinação
      for (const h of grupo.horarios) {
        for (const s of h.slots) cel[`${h.dia}-${s}`] = { codigo, sala: h.sala };
      }
    }
    if (diagnostico && diagnostico.grupoExcluida && (!hover || hover.codigo !== diagnostico.excluida.codigo)) {
      for (const h of diagnostico.grupoExcluida.horarios) {
        for (const s of h.slots) {
          const k = `${h.dia}-${s}`;
          if (diagnostico.celulasConflito.has(k)) {
            cel[k] = { ...cel[k], conflito: diagnostico.excluida.codigo };
          } else {
            cel[k] = { codigo: diagnostico.excluida.codigo, sala: h.sala, excluida: true };
          }
        }
      }
    }
    if (hover) {
      for (const h of hover.grupo.horarios) {
        for (const s of h.slots) {
          const k = `${h.dia}-${s}`;
          if (cel[k] && !cel[k].excluida) cel[k] = { ...cel[k], conflito: hover.codigo };
          else cel[k] = { codigo: hover.codigo, sala: h.sala, preview: true };
        }
      }
    }
    return cel;
  }, [comb, diagnostico, hover]);

  const materiaFoco = materias.find((m) => m.codigo === selecionada) || null;

  const credTotal = materias.filter((m) => m.incluida && !m.semOferta).reduce((s, m) => s + m.cred, 0);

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

  const toggleTurma = (codigo, turmaId) => {
    const key = `${codigo}|${turmaId}`;
    mudarPrefs({
      turmasDesmarcadas: prefs.turmasDesmarcadas.includes(key)
        ? prefs.turmasDesmarcadas.filter((k) => k !== key)
        : [...prefs.turmasDesmarcadas, key],
    });
    setCombIdx(0);
  };

  // "Limpar" = DESMARCAR todas as turmas; o usuário então marca só as que quer
  const limparTurmasDe = (codigo) => {
    const oferta = dados && dados[codigo];
    if (!oferta) return;
    const keys = oferta.turmas.map((t) => `${codigo}|${t.id}`);
    mudarPrefs({ turmasDesmarcadas: [...new Set([...prefs.turmasDesmarcadas, ...keys])] });
    setCombIdx(0);
  };

  const limparTudo = () => {
    const keys = [];
    for (const id of codigosBase) {
      const oferta = dados && dados[id];
      if (oferta) oferta.turmas.forEach((t) => keys.push(`${id}|${t.id}`));
    }
    mudarPrefs({ turmasDesmarcadas: [...new Set([...prefs.turmasDesmarcadas, ...keys])] });
    setCombIdx(0);
  };

  // Marca só esta turma (desmarca as demais); clicar de novo desfaz (remarca todas)
  const soEstaTurma = (codigo, turmaId) => {
    const oferta = dados && dados[codigo];
    if (!oferta) return;
    const isolada = oferta.turmas.every((t) =>
      t.id === turmaId
        ? !prefs.turmasDesmarcadas.includes(`${codigo}|${t.id}`)
        : prefs.turmasDesmarcadas.includes(`${codigo}|${t.id}`)
    );
    if (isolada) {
      mudarPrefs({ turmasDesmarcadas: prefs.turmasDesmarcadas.filter((k) => !k.startsWith(`${codigo}|`)) });
    } else {
      const outras = oferta.turmas.filter((t) => t.id !== turmaId).map((t) => `${codigo}|${t.id}`);
      mudarPrefs({
        turmasDesmarcadas: [...new Set([...prefs.turmasDesmarcadas.filter((k) => !k.startsWith(`${codigo}|`)), ...outras])],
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
    if (!isNaN(n)) setCombIdx(Math.max(0, Math.min(combinacoes.length - 1, n - 1)));
  };

  const algumaMarcada = materias.some((m) => !m.semOferta && m.grupos.length > 0);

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

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <IntroAba cor="#059669">
        <strong>Encaixe seus horários.</strong> Confira o campus e o semestre
        acima. As matérias que você confirmou no Planejar já estão aqui — clique
        em cada uma para escolher as turmas. O sistema testa as combinações sem
        conflito de horário e mostra os choques em vermelho.
      </IntroAba>
      {/* Controles */}
      <div style={{ ...cardStyle, marginBottom: "12px", display: "flex", gap: "15px", alignItems: "center", flexWrap: "wrap" }}>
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
        <div style={{ flex: 1, minWidth: "220px", fontSize: "0.75rem", color: "#666" }}>
          Dados de turmas do projeto{" "}
          <a href="https://matrufsc.github.io/" target="_blank" rel="noreferrer" style={{ color: "#1e3a8a", fontWeight: "bold" }}>
            MatrUFSC
          </a>
          {dataExtracao && <> (extraídos em {dataExtracao})</>}. Sem vínculo oficial com a UFSC — confira no CAGR.
        </div>
        <div style={{ fontSize: "0.85rem", color: "#374151" }}>
          Créditos: <strong style={{ color: "#db2777" }}>{credTotal}</strong>
        </div>
      </div>

      {erro && (
        <div style={{ ...cardStyle, marginBottom: "12px", borderLeft: "4px solid #dc2626", color: "#991b1b" }}>{erro}</div>
      )}
      {carregando && <div style={{ ...cardStyle, marginBottom: "12px", color: "#555" }}>Carregando turmas...</div>}

      {!carregando && dados && (
        <>
          {/* Busca de matérias */}
          <div style={{ position: "relative", marginBottom: "8px" }}>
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

          {/* Limpar seleção global */}
          {materias.length > 0 && (
            <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: "8px" }}>
              <button onClick={limparTudo} disabled={!algumaMarcada}
                title="Desmarca todas as turmas de todas as matérias — depois marque só as que quiser"
                style={{
                  padding: "6px 14px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: "bold",
                  border: "1px solid " + (algumaMarcada ? "#db2777" : "#ddd"),
                  color: algumaMarcada ? "#db2777" : "#aaa",
                  background: "white", cursor: algumaMarcada ? "pointer" : "default",
                }}>
                ✕ Limpar seleção de TODAS as turmas
              </button>
            </div>
          )}

          {/* Tabela de matérias */}
          <div style={{ ...cardStyle, marginBottom: "12px", padding: 0, overflow: "hidden" }}>
            {materias.length === 0 ? (
              <p style={{ padding: "15px", color: "#555", margin: 0, lineHeight: 1.6 }}>
                Nenhuma matéria na mesa. Confirme matérias na aba <strong>Planejar</strong> (elas entram aqui
                automaticamente) ou adicione pela busca acima.
              </p>
            ) : (
              materias.map((m) => {
                const cor = corDe[m.codigo];
                const focada = selecionada === m.codigo;
                // Conflito marca os DOIS lados: a matéria que ficou de fora e as que batem com ela
                const emConflito =
                  diagnostico && diagnostico.excluida &&
                  (diagnostico.excluida.codigo === m.codigo ||
                    (diagnostico.conflitaCom || []).includes(m.codigo));
                const pos = codigosOrdenados.indexOf(m.codigo);
                return (
                  <LinhaMateria
                    key={m.codigo}
                    m={m}
                    cor={cor}
                    focada={focada}
                    emConflito={emConflito}
                    arrastando={dragCodigo === m.codigo}
                    toque={isTouch}
                    podeSubir={pos > 0}
                    podeDescer={pos < codigosOrdenados.length - 1}
                    noPlano={plan.includes(m.codigo) || Boolean(m.noLugarDe)}
                    onSelecionar={() => setSelecionada(focada ? null : m.codigo)}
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
              })
            )}
          </div>

          {/* Aviso de conflito */}
          {diagnostico && diagnostico.excluida && (
            <div style={{ ...cardStyle, marginBottom: "12px", borderLeft: "4px solid #dc2626", fontSize: "0.85rem", color: "#7f1d1d", lineHeight: 1.5 }}>
              <strong>⚠ Conflito de horário:</strong> com as turmas marcadas, <strong>{diagnostico.excluida.codigo}</strong> não
              encaixa — bate com <strong>{diagnostico.conflitaCom.join(", ")}</strong> nas células vermelhas da grade.
              Clique nas matérias envolvidas para marcar outras turmas, ou desmarque uma delas na lista.
            </div>
          )}
          {diagnostico && diagnostico.impossivel && (
            <div style={{ ...cardStyle, marginBottom: "12px", borderLeft: "4px solid #dc2626", fontSize: "0.85rem", color: "#7f1d1d" }}>
              <strong>⚠ Conflito múltiplo:</strong> não há combinação possível nem removendo uma única matéria.
              Reveja as turmas marcadas.
            </div>
          )}

          {materias.some((m) => m.incluida && !m.semOferta) && (
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", flexWrap: "wrap" }}>
              {/* Grade semanal */}
              <div style={{ ...cardStyle, flex: "2 1 500px", overflowX: "auto" }}>
                <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "0.75rem" }}>
                  <thead>
                    <tr>
                      {/* Coluna de horas fixa (sticky) para não sumir no scroll horizontal */}
                      <th style={{ padding: "4px", width: "48px", position: "sticky", left: 0, background: "white", zIndex: 2 }}></th>
                      {DIAS.map((d) => (
                        <th key={d} style={{ padding: "6px 4px", color: "#444", border: "1px solid #e5e7eb", background: "#f8f9fa", fontWeight: "600" }}>
                          {isMobile ? DIA_NOME[d].slice(0, 3) : DIA_NOME[d]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SLOTS.map((s) => (
                      <tr key={s}>
                        <td style={{ padding: "3px 6px", color: "#666", textAlign: "right", whiteSpace: "nowrap", fontSize: "0.7rem", position: "sticky", left: 0, background: "white", zIndex: 1 }}>{fmtHora(s)}</td>
                        {DIAS.map((d) => {
                          const k = `${d}-${s}`;
                          const c = gradeCelulas[k];
                          const cor = c ? corDe[c.codigo] : null;
                          const focada = c && selecionada === c.codigo;
                          let estilo = {
                            border: "1px solid #e5e7eb", padding: "5px 3px", textAlign: "center",
                            minWidth: isMobile ? "58px" : "68px", height: "22px", background: "white", color: "black", fontWeight: "normal",
                          };
                          let conteudo = "";
                          if (c && c.conflito) {
                            estilo = { ...estilo, background: "#fecaca", color: "#7f1d1d", fontWeight: "bold", border: "2px solid #dc2626", fontSize: "0.62rem", lineHeight: 1.15 };
                            // Empilhado (um código por linha) para não estourar a célula
                            conteudo = c.codigo ? (
                              <span>{c.codigo}<br />× {c.conflito}</span>
                            ) : (
                              c.conflito
                            );
                          } else if (c && c.excluida) {
                            estilo = { ...estilo, background: corDe[c.codigo].bg, color: corDe[c.codigo].fg, fontWeight: "bold", border: `2px dashed ${corDe[c.codigo].fg}`, opacity: 0.8 };
                            conteudo = c.codigo;
                          } else if (c && c.preview) {
                            estilo = { ...estilo, background: cor.bg, color: cor.fg, fontWeight: "bold", border: `2px dashed ${cor.fg}` };
                            conteudo = c.codigo;
                          } else if (c) {
                            estilo = { ...estilo, background: cor.bg, color: cor.fg, fontWeight: "bold", border: focada ? `2px solid ${cor.fg}` : "1px solid #e5e7eb" };
                            conteudo = c.codigo;
                          }
                          return (
                            <td key={d} title={c ? `${c.codigo}${c.sala ? " — " + c.sala : ""}` : ""} style={estilo}>
                              {conteudo}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {combinacoes.length > 0 && (
                  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", marginTop: "12px" }}>
                    <button style={btnNav} onClick={() => setCombIdx(Math.max(0, idxSeguro - 1))} disabled={idxSeguro === 0}>‹</button>
                    <input value={combInput}
                      onChange={(e) => setCombInput(e.target.value)}
                      onBlur={(e) => irPara(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && irPara(e.currentTarget.value)}
                      style={{ width: "50px", textAlign: "center", padding: "4px", borderRadius: "5px", border: "1px solid #ccc" }} />
                    <span style={{ fontSize: "0.85rem", color: "#555" }}>
                      / {combinacoes.length}{combinacoes.length >= 5000 ? "+" : ""} combinações
                    </span>
                    <button style={btnNav} onClick={() => setCombIdx(Math.min(combinacoes.length - 1, idxSeguro + 1))}
                      disabled={idxSeguro >= combinacoes.length - 1}>›</button>
                  </div>
                )}
                <p style={{ textAlign: "center", marginTop: "10px", marginBottom: 0, fontSize: "0.72rem", color: "#6b7280", fontStyle: "italic" }}>
                  💾 Em breve: salvar e alternar entre várias versões da grade.
                </p>
              </div>

              {/* Painel de turmas da matéria selecionada */}
              <div style={{ ...cardStyle, flex: "1 1 340px", padding: 0, overflow: "hidden" }}>
                {!materiaFoco || materiaFoco.semOferta ? (
                  <p style={{ padding: "15px", color: "#666", margin: 0, fontSize: "0.85rem", lineHeight: 1.5 }}>
                    {isTouch ? "Toque" : "Clique"} numa matéria da lista para ver e escolher as turmas dela.
                    {isTouch
                      ? " Toque numa turma para pré-visualizar o horário dela (tracejado) na grade; toque de novo para sair."
                      : " Os horários possíveis aparecem tracejados na grade."}
                  </p>
                ) : (
                  <>
                    <div style={{ padding: "10px 12px", background: corDe[materiaFoco.codigo].bg, color: corDe[materiaFoco.codigo].fg, fontWeight: "bold", fontSize: "0.9rem" }}>
                      {materiaFoco.codigo} — {materiaFoco.nome}
                    </div>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem" }}>
                      <thead>
                        <tr style={{ background: "#f8f9fa", textAlign: "left", color: "#555" }}>
                          <th style={{ padding: "6px" }}></th>
                          <th style={{ padding: "6px" }}>Turma</th>
                          <th style={{ padding: "6px" }}>Vagas</th>
                          <th style={{ padding: "6px" }}>Horários / Professores</th>
                          <th style={{ padding: "6px", fontSize: "0.65rem", textAlign: "center" }}>Só esta</th>
                        </tr>
                      </thead>
                      <tbody>
                        {materiaFoco.gruposTodos.map((g) => {
                          const naGrade = comb.some((c) => c.codigo === materiaFoco.codigo && c.grupo.celulas.join() === g.celulas.join());
                          const horarioTxt = g.horarios
                            .map((h) => `${DIA_NOME[h.dia].slice(0, 3)} ${fmtHora(h.slots[0])} (${h.slots.length})`)
                            .join(" · ") || "sem horário definido";
                          return g.turmas.map((t, ti) => {
                            const key = `${materiaFoco.codigo}|${t.id}`;
                            const marcada = !prefs.turmasDesmarcadas.includes(key);
                            const lotada = t.vagasLivres <= 0;
                            const isolada = marcada && materiaFoco.gruposTodos.every((gg) =>
                              gg.turmas.every((tt) => tt.id === t.id || prefs.turmasDesmarcadas.includes(`${materiaFoco.codigo}|${tt.id}`))
                            );
                            // No touch, tocar na linha liga/desliga a pré-visualização (não há hover)
                            const previewAtiva =
                              hover && hover.codigo === materiaFoco.codigo &&
                              hover.grupo.celulas.join() === g.celulas.join();
                            return (
                              <tr key={t.id}
                                onMouseEnter={isTouch ? undefined : () => setHover({ codigo: materiaFoco.codigo, grupo: g })}
                                onMouseLeave={isTouch ? undefined : () => setHover(null)}
                                onClick={isTouch ? () => setHover(previewAtiva ? null : { codigo: materiaFoco.codigo, grupo: g }) : undefined}
                                style={{
                                  borderTop: ti === 0 ? "2px solid #d1d5db" : "1px dashed #eee",
                                  background: isTouch && previewAtiva ? "#fef9c3" : naGrade && marcada ? "#eff6ff" : "white",
                                  opacity: marcada ? 1 : 0.45,
                                }}>
                                <td style={{ padding: "5px 6px" }}>
                                  <input type="checkbox" checked={marcada}
                                    onClick={(e) => e.stopPropagation()}
                                    onChange={() => toggleTurma(materiaFoco.codigo, t.id)} />
                                </td>
                                <td style={{ padding: "5px 6px", fontWeight: "bold" }}>{t.id}</td>
                                <td style={{ padding: "5px 6px", whiteSpace: "nowrap", color: lotada ? "#dc2626" : "#059669" }}>
                                  {t.matriculados}/{t.vagasTotal}
                                </td>
                                <td style={{ padding: "5px 6px" }}>
                                  {ti === 0 && <div style={{ color: "#374151", fontWeight: "600" }}>{horarioTxt}</div>}
                                  <div style={{ color: "#888" }}>{t.professores.join(", ")}</div>
                                </td>
                                <td style={{ padding: "5px 6px", textAlign: "center" }}>
                                  <input type="checkbox" checked={isolada}
                                    onClick={(e) => e.stopPropagation()}
                                    onChange={() => soEstaTurma(materiaFoco.codigo, t.id)}
                                    title="Selecionar apenas esta turma" />
                                </td>
                              </tr>
                            );
                          });
                        })}
                      </tbody>
                    </table>
                    <div style={{ padding: "8px 12px", borderTop: "1px solid #eee", textAlign: "left", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
                      <button onClick={() => limparTurmasDe(materiaFoco.codigo)}
                        disabled={materiaFoco.grupos.length === 0}
                        title="Desmarca todas as turmas desta matéria"
                        style={{
                          border: "none", background: "transparent", fontSize: "0.75rem", fontWeight: "bold",
                          color: materiaFoco.grupos.length > 0 ? "#db2777" : "#bbb",
                          cursor: "pointer", padding: 0,
                        }}>
                        ✕ limpar turmas
                      </button>
                      <button onClick={() => marcarTodasDe(materiaFoco.codigo)}
                        disabled={!prefs.turmasDesmarcadas.some((k) => k.startsWith(`${materiaFoco.codigo}|`))}
                        title="Marca de volta todas as turmas desta matéria"
                        style={{
                          border: "none", background: "transparent", fontSize: "0.75rem", fontWeight: "bold",
                          color: prefs.turmasDesmarcadas.some((k) => k.startsWith(`${materiaFoco.codigo}|`)) ? "#2563eb" : "#bbb",
                          cursor: "pointer", padding: 0,
                        }}>
                        + adicionar todas as turmas
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Próximo passo: Relatório (só quando há matérias na mesa) */}
          {materias.length > 0 && onProxima && (
            <>
              <p style={{ textAlign: "center", color: "#374151", marginTop: "20px", marginBottom: "4px" }}>
                Grade fechada? Gere o resumo para a matrícula.
              </p>
              <BotaoProxima cor="#1e3a8a" onClick={onProxima}>
                Ver o Relatório →
              </BotaoProxima>
            </>
          )}
        </>
      )}
    </div>
  );
}
