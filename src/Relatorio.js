// --- ARQUIVO: src/Relatorio.js ---
// Aba 4. Relatório: resumo do planejamento + turmas escolhidas na Grade.
// As turmas vêm do snapshot que Grade.js persiste no localStorage
// (ufsc_<curso>_grade_snapshot) — assim o Relatório funciona offline e sem
// repetir a lógica de combinações. Downloads: PDF (jsPDF + autotable,
// escolha do Gabriel) como ação principal e .txt como secundária; limpeza
// dos dados fica numa "zona de perigo" separada, com confirmação.
import React, { useEffect, useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { FaltaPorFase, ResumoFalta } from "./OQueFalta";
import { useIsMobile } from "./useMedia";
import { Instrucao } from "./AbasCelular";
import { EVENTOS, rastreio } from "./rastreio";
import { AvisoConflitoGrade, BloqueioConflito, tituloConflitos } from "./ConflitoRelatorio";

const DIA_ABREV = { 2: "Seg", 3: "Ter", 4: "Qua", 5: "Qui", 6: "Sex", 7: "Sáb" };
const DIAS = [2, 3, 4, 5, 6, 7];
const SLOTS = [
  "0730", "0820", "0910", "1010", "1100",
  "1330", "1420", "1510", "1620", "1710",
  "1830", "1920", "2020", "2110",
];
// Mesma paleta da Grade, para as cores das matérias baterem entre as abas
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

const fmtSlot = (s) => `${s.slice(0, 2)}:${s.slice(2)}`;
// Cada slot dura 50min; o fim do horário é o início do último slot + 50min
const fimSlot = (s) => {
  const min = parseInt(s.slice(0, 2), 10) * 60 + parseInt(s.slice(2), 10) + 50;
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
};
const fmtHorario = (h) =>
  `${DIA_ABREV[h.dia]} ${fmtSlot(h.slots[0])}–${fimSlot(h.slots[h.slots.length - 1])}${h.sala ? ` (${h.sala})` : ""}`;
const hexRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const professoresDe = (m) => [...new Set(m.turmas.flatMap((t) => t.professores))].join(", ") || "—";

// Onboarding local (mesmo padrão do App.js, replicado inline para evitar import
// circular): faixa de introdução no topo da aba.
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

// Cabeçalho de seção reutilizável: número em "pílula" colorida + título e
// subtítulo. Dá hierarquia visual e separa os blocos do relatório.
function SecaoTitulo({ num, cor, titulo, sub }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
      <div
        style={{
          flexShrink: 0,
          width: "32px",
          height: "32px",
          borderRadius: "8px",
          background: cor,
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
          fontSize: "1rem",
        }}
      >
        {num}
      </div>
      <div style={{ lineHeight: 1.25 }}>
        <div style={{ fontSize: "1.15rem", fontWeight: "bold", color: "#111827" }}>{titulo}</div>
        {sub && <div style={{ fontSize: "0.8rem", color: "#6b7280", marginTop: "2px" }}>{sub}</div>}
      </div>
    </div>
  );
}

// Cartão de destaque para um número (crédito, previsão, saldo). Grid de cards
// substitui a antiga lista de bullets da Análise — mais legível e "arejado".
function StatCard({ label, valor, sub, cor, bg }) {
  return (
    <div
      style={{
        flex: "1 1 140px",
        minWidth: "140px",
        background: bg || "#f9fafb",
        border: `1px solid ${cor}22`,
        borderRadius: "10px",
        padding: "14px 16px",
      }}
    >
      <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.04em", color: "#6b7280", fontWeight: "bold" }}>
        {label}
      </div>
      <div style={{ fontSize: "1.6rem", fontWeight: "bold", color: cor, marginTop: "4px", lineHeight: 1.1 }}>
        {valor}
      </div>
      {sub && <div style={{ fontSize: "0.75rem", color: "#9ca3af", marginTop: "2px" }}>{sub}</div>}
    </div>
  );
}

// onResolverNaGrade: "Resolver na Grade" (o App abre a Grade no modo "só os conflitos")
export default function Relatorio({ cursoKey, cursoNome, db, plan, stats, espCred, falta, linhasFalta, onLimpar, onResolverNaGrade = () => {} }) {
  const isMobile = useIsMobile();

  // Lido a cada entrada na aba (o componente desmonta ao trocar de aba);
  // o nonce força a releitura após "Limpar dados", senão a grade antiga
  // continuaria na tela até sair e voltar
  const [nonce, setNonce] = useState(0);
  const snapshot = useMemo(() => {
    try {
      const s = JSON.parse(localStorage.getItem(`ufsc_${cursoKey}_grade_snapshot`));
      return s && Array.isArray(s.materias) && s.materias.length > 0 ? s : null;
    } catch {
      return null;
    }
    // eslint-disable-next-line
  }, [cursoKey, nonce]);

  // Grade com conflito (07/12/2026, opção B do Gabriel): o resumo fica bloqueado
  // até resolver na Grade ou escolher "Gerar mesmo assim", que vale enquanto o
  // conflito for o mesmo (a assinatura muda com ele). Grade salva antes de 07/12
  // (com `parcial`): bloqueia sem detalhes; abrir a Grade regrava.
  const conflito = useMemo(() => {
    if (!snapshot) return null;
    if (snapshot.conflito) return snapshot.conflito;
    if (snapshot.parcial) return { total: 0, resumo: [], assinatura: null };
    return null;
  }, [snapshot]);
  const chaveMesmoAssim = `ufsc_${cursoKey}_relatorio_mesmo_assim`;
  const [assinaturaAceita, setAssinaturaAceita] = useState(() => {
    try {
      return localStorage.getItem(chaveMesmoAssim);
    } catch {
      return null;
    }
  });
  const mesmoAssim = Boolean(conflito && conflito.assinatura && assinaturaAceita === conflito.assinatura);
  const bloqueado = Boolean(conflito && !mesmoAssim);
  const gerarMesmoAssim = () => {
    try {
      localStorage.setItem(chaveMesmoAssim, conflito.assinatura);
    } catch {
      // sem localStorage: vale só até sair da aba
    }
    setAssinaturaAceita(conflito.assinatura);
    rastreio.registrar(EVENTOS.RELATORIO_MESMO_ASSIM, { conflitos: conflito.total || 0 });
  };
  // Uma vez por entrada na aba (o componente desmonta ao trocar de aba)
  useEffect(() => {
    if (bloqueado) rastreio.registrar(EVENTOS.RELATORIO_BLOQUEADO, { conflitos: conflito.total || 0 });
    // eslint-disable-next-line
  }, []);

  // Info das matérias do snapshot da Grade, indexada por código — usada como
  // fonte de nome/créditos para matérias do plano que NÃO estão no currículo
  // (db), como as adicionadas direto na busca da Grade (dados do MatrUFSC).
  const snapInfo = useMemo(() => {
    const m = {};
    ((snapshot && snapshot.materias) || []).forEach((s) => (m[s.codigo] = s));
    return m;
  }, [snapshot]);

  // Toda matéria do plano entra na lista. Se estiver no currículo, usa o db;
  // senão, cai no snapshot da Grade; por último, mostra ao menos o código.
  // `matricula`: equivalente usada na Grade no lugar dela (sem turma no semestre).
  const materiasPlan = useMemo(() => {
    const matriculaDe = {};
    ((snapshot && snapshot.materias) || []).forEach((s) => {
      if (s.noLugarDe) matriculaDe[s.noLugarDe] = [...(matriculaDe[s.noLugarDe] || []), s.codigo];
    });
    return plan.map((id) => {
      const noDb = db.find((m) => m.id === id);
      const s = snapInfo[id];
      const base = noDb || { id, nome: (s && s.nome) || id, cred: (s && s.cred) || 0, fase: null, foraCurriculo: true };
      return matriculaDe[id] ? { ...base, matricula: matriculaDe[id] } : base;
    });
  }, [db, plan, snapInfo, snapshot]);
  const textoMatricula = (m) => `matrícula na ${m.matricula.join(" + ")} (${m.matricula.length > 1 ? "equivalentes" : "equivalente"})`;

  // Total de créditos das disciplinas listadas (inclui as de fora do currículo).
  // O `stats.credPlan` do App conta só matérias do currículo — por isso o total
  // da tabela é calculado aqui, para bater com as linhas mostradas.
  const credPlanTotal = useMemo(
    () => materiasPlan.reduce((soma, m) => soma + (m.cred || 0), 0),
    [materiasPlan]
  );

  const corDe = useMemo(() => {
    const cores = {};
    ((snapshot && snapshot.materias) || []).forEach((m, i) => (cores[m.codigo] = PALETA[i % PALETA.length]));
    return cores;
  }, [snapshot]);

  // célula "dia-slot" -> { codigo, sala, compromisso?, conflito? } para a mini-grade
  // semanal. Os compromissos fixos do semestre (06/12/2026) entram primeiro e
  // listrados. Gerado mesmo assim com conflito (07/12): duas matérias no mesmo
  // horário, ou matéria no horário do compromisso, viram "A × B" em laranja.
  const celulas = useMemo(() => {
    const cel = {};
    ((snapshot && snapshot.compromissos) || []).forEach((c) =>
      c.horarios.forEach((h) => h.slots.forEach((s) => (cel[`${h.dia}-${s}`] = { codigo: c.nome, compromisso: true })))
    );
    ((snapshot && snapshot.materias) || []).forEach((m) =>
      m.horarios.forEach((h) =>
        h.slots.forEach((s) => {
          const k = `${h.dia}-${s}`;
          const atual = cel[k];
          if (atual && (atual.compromisso || atual.codigo !== m.codigo) && snapshot.conflito)
            cel[k] = atual.compromisso
              ? { codigo: m.codigo, sala: h.sala, conflito: atual.codigo }
              : { ...atual, conflito: atual.conflito ? `${atual.conflito} × ${m.codigo}` : m.codigo };
          else cel[k] = { codigo: m.codigo, sala: h.sala };
        })
      )
    );
    return cel;
  }, [snapshot]);
  const textoCelula = (c) => (c.conflito ? `${c.codigo} × ${c.conflito}` : c.codigo);

  // Faixa contínua do primeiro ao último slot usado (grade compacta sem "buracos escondidos")
  const slotsGrade = useMemo(() => {
    const usados = SLOTS.map((s, i) => (DIAS.some((d) => celulas[`${d}-${s}`]) ? i : -1)).filter((i) => i >= 0);
    if (usados.length === 0) return [];
    return SLOTS.slice(usados[0], usados[usados.length - 1] + 1);
  }, [celulas]);

  const temSabado = slotsGrade.some((s) => celulas[`7-${s}`]);
  const diasGrade = temSabado ? DIAS : DIAS.slice(0, 5);

  const hoje = new Date().toLocaleDateString("pt-BR");

  // ---------- Downloads ----------
  // Evento do funil (#25): só contagens, nunca os códigos das matérias
  const resumoDownload = () => ({
    materias: materiasPlan.length,
    creditos: credPlanTotal,
    com_grade: !!snapshot,
    com_conflito: Boolean(conflito),
  });

  const baixarBlob = (conteudo, nomeArq, tipo) => {
    const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    const a = document.createElement("a");
    a.href = url;
    a.download = nomeArq;
    a.click();
    URL.revokeObjectURL(url);
  };

  const baixarTxt = () => {
    let txt =
      `PLANEJAMENTO - ${cursoNome.toUpperCase()}\n` +
      `Gerado em ${hoje} pelo PlanGrad\n\n` +
      `Créditos Selecionados: ${credPlanTotal}\n` +
      `Saldo Esperado: ${stats.saldo > 0 ? "+" : ""}${stats.saldo}\n` +
      `Previsão (Ritmo Padrão - ${espCred}cr): ${stats.semPadrao} semestres\n` +
      `Previsão (Ritmo Atual): ${stats.semRitmo} semestres\n\n` +
      `DISCIPLINAS ESCOLHIDAS:\n` +
      materiasPlan.map((m) => `[${m.id}] ${m.nome} (${m.cred} créditos)${m.matricula ? ` — ${textoMatricula(m)}` : ""}`).join("\n");

    if (snapshot) {
      txt += `\n\nGRADE DE HORÁRIOS (${snapshot.semestre} - ${snapshot.campus}` +
        `${snapshot.totalCombinacoes > 1 ? `, combinação ${snapshot.combinacao}/${snapshot.totalCombinacoes}` : ""}):\n`;
      if (conflito && conflito.resumo.length > 0)
        txt += `ATENÇÃO: esta grade tem ${tituloConflitos(conflito.total || conflito.resumo.length)} — ${conflito.resumo.join("; ")}.\n`;
      if ((snapshot.compromissos || []).length > 0)
        txt += `Compromissos: ${snapshot.compromissos.map((c) => `${c.nome} (${c.texto})`).join("; ")}\n`;
      txt += snapshot.materias
        .map(
          (m) =>
            `[${m.codigo}] ${m.nome}${m.noLugarDe ? ` (no lugar da ${m.noLugarDe})` : ""}\n` +
            `  Turma(s): ${m.turmas.map((t) => t.id).join(" / ")} — Prof.: ${professoresDe(m)}\n` +
            `  Horários: ${m.horarios.map(fmtHorario).join("; ")}`
        )
        .join("\n");
    }
    if (falta) {
      txt += `\n\nO QUE FALTA PARA SE FORMAR (${falta.pct}% do curso feito):\n`;
      txt += (linhasFalta || []).map((l) => `- ${l.titulo}: ${l.detalhe}`).join("\n");
      falta.obrigatorias.porFase.forEach((g) => {
        txt += `\n${g.fase}ª fase: ` + g.materias.map((m) => `[${m.id}] ${m.nome} (${m.cred} cr)`).join("; ");
      });
    }
    baixarBlob(txt, `planejamento-${cursoKey}.txt`, "text/plain");
    rastreio.registrar(EVENTOS.TXT_BAIXADO, resumoDownload());
  };

  const baixarPDF = () => {
    const doc = new jsPDF();
    const azul = [30, 58, 138];
    const verde = [5, 150, 105];
    const pageW = doc.internal.pageSize.getWidth();

    // --- Faixa de cabeçalho ---
    doc.setFillColor(...azul);
    doc.rect(0, 0, pageW, 28, "F");
    doc.setFontSize(17).setFont(undefined, "bold").setTextColor(255, 255, 255);
    doc.text("Planejamento de Matrícula", 14, 14);
    doc.setFontSize(10).setFont(undefined, "normal").setTextColor(191, 219, 254);
    doc.text(`${cursoNome} — gerado em ${hoje}`, 14, 22);

    // --- Cards de resumo ---
    const cards = [
      { label: "SELECIONADO", val: `${credPlanTotal} cr`, cor: [219, 39, 119], bg: [253, 242, 248] },
      { label: "FALTAM", val: `${stats.restante} cr`, cor: [30, 58, 138], bg: [239, 246, 255] },
      { label: "RITMO PADRAO", val: `${stats.semPadrao} sem`, cor: [5, 150, 105], bg: [236, 253, 245] },
      { label: "SEU RITMO", val: `${stats.semRitmo} sem`, cor: [124, 58, 237], bg: [245, 243, 255] },
    ];
    const mx = 14, gap = 4, cy = 35, ch = 20;
    const cw = (pageW - 2 * mx - gap * 3) / 4;
    cards.forEach((c, i) => {
      const cx = mx + i * (cw + gap);
      doc.setFillColor(...c.bg);
      doc.roundedRect(cx, cy, cw, ch, 2, 2, "F");
      doc.setFontSize(7).setFont(undefined, "bold").setTextColor(120, 120, 120);
      doc.text(c.label, cx + 4, cy + 6.5);
      doc.setFontSize(13).setFont(undefined, "bold").setTextColor(...c.cor);
      doc.text(c.val, cx + 4, cy + 15);
    });

    // Cabeçalho de seção: barra de acento + "N. Título"
    const secao = (num, titulo, cor, y) => {
      doc.setFillColor(...cor);
      doc.rect(14, y - 4.2, 2.4, 6, "F");
      doc.setFontSize(12).setFont(undefined, "bold").setTextColor(...cor);
      doc.text(`${num}. ${titulo}`, 19, y);
      return y;
    };

    // --- Seção 1: Disciplinas ---
    secao(1, "Disciplinas selecionadas", azul, cy + ch + 12);
    autoTable(doc, {
      startY: cy + ch + 16,
      head: [["Código", "Disciplina", "Fase", "Créditos"]],
      body: materiasPlan.map((m) => [m.id, m.matricula ? `${m.nome}\n→ ${textoMatricula(m)}` : m.nome, m.fase || "—", m.cred]),
      foot: [[{ content: "TOTAL", colSpan: 3, styles: { halign: "right" } }, String(credPlanTotal)]],
      headStyles: { fillColor: azul },
      footStyles: { fillColor: [253, 242, 248], textColor: [219, 39, 119], fontStyle: "bold" },
      styles: { fontSize: 9, cellPadding: 3 },
      alternateRowStyles: { fillColor: [249, 250, 251] },
    });

    // --- Seção 2: Turmas e grade semanal (se houver snapshot da aba Grade) ---
    if (snapshot) {
      let y = doc.lastAutoTable.finalY + 12;
      secao(2, `Grade de Horários — ${snapshot.semestre} (${snapshot.campus})`, verde, y);
      if (snapshot.totalCombinacoes > 1) {
        doc.setFontSize(9).setFont(undefined, "normal").setTextColor(90);
        doc.text(`Combinação ${snapshot.combinacao} de ${snapshot.totalCombinacoes} sem conflito`, 19, y + 5);
        y += 5;
      }
      if (conflito && conflito.resumo.length > 0) {
        doc.setFontSize(9).setFont(undefined, "bold").setTextColor(194, 65, 12);
        const linhas = doc.splitTextToSize(
          `Atenção: esta grade tem ${tituloConflitos(conflito.total || conflito.resumo.length)} — ${conflito.resumo.join("; ")}. Os horários que batem estão em laranja.`,
          pageW - 33
        );
        doc.text(linhas, 19, y + 5);
        y += 5 * linhas.length;
      }
      autoTable(doc, {
        startY: y + 4,
        head: [["Código", "Turma", "Professores", "Horários", "Vagas livres"]],
        body: snapshot.materias.map((m) => [
          m.noLugarDe ? `${m.codigo}\n(no lugar da ${m.noLugarDe})` : m.codigo,
          m.turmas.map((t) => t.id).join(" / "),
          professoresDe(m),
          m.horarios.map(fmtHorario).join("\n"),
          m.turmas.map((t) => (t.vagasLivres == null ? "?" : t.vagasLivres)).join(" / "),
        ]),
        headStyles: { fillColor: [5, 150, 105] },
        styles: { fontSize: 8, valign: "middle" },
      });

      if (slotsGrade.length > 0) {
        autoTable(doc, {
          startY: doc.lastAutoTable.finalY + 8,
          head: [["Hora", ...diasGrade.map((d) => DIA_ABREV[d])]],
          body: slotsGrade.map((s) => [
            fmtSlot(s),
            ...diasGrade.map((d) => {
              const c = celulas[`${d}-${s}`];
              if (c && c.conflito) return textoCelula(c);
              return c ? `${c.codigo}${c.sala ? `\n${c.sala}` : ""}` : "";
            }),
          ]),
          headStyles: { fillColor: azul, halign: "center" },
          styles: { fontSize: 6.5, halign: "center", cellPadding: 1.5 },
          columnStyles: { 0: { fontStyle: "bold", fillColor: [243, 244, 246] } },
          didParseCell: (data) => {
            if (data.section !== "body" || data.column.index === 0 || !data.cell.raw) return;
            const nome = String(data.cell.raw).split("\n")[0];
            const cel = celulas[`${diasGrade[data.column.index - 1]}-${slotsGrade[data.row.index]}`];
            if (cel && cel.conflito) {
              data.cell.styles.fillColor = [254, 215, 170];
              data.cell.styles.textColor = [124, 45, 18];
              data.cell.styles.fontStyle = "bold";
              return;
            }
            if (cel && cel.compromisso) {
              data.cell.styles.fillColor = [229, 231, 235];
              data.cell.styles.textColor = [55, 65, 81];
              data.cell.styles.fontStyle = "italic";
              return;
            }
            const cor = corDe[nome];
            if (cor) {
              data.cell.styles.fillColor = hexRgb(cor.bg);
              data.cell.styles.textColor = hexRgb(cor.fg);
            }
          },
        });
      }
    }

    // (A antiga tabela "Análise" virou os cards de resumo do topo — evita repetir
    // a mesma informação no fim do PDF.)

    // --- Seção final: o que falta para se formar ---
    if (falta) {
      const semMarca = (t) => String(t).replace(/\s*✓/g, "").trim(); // a fonte padrão do jsPDF não tem ✓
      let y = (doc.lastAutoTable && doc.lastAutoTable.finalY ? doc.lastAutoTable.finalY : 60) + 14;
      if (y > 245) {
        doc.addPage();
        y = 20;
      }
      secao(snapshot ? 3 : 2, "O que falta para se formar", azul, y);
      autoTable(doc, {
        startY: y + 4,
        head: [["Item", "Situação"]],
        body: [
          ["Curso feito", `${falta.pct}%`],
          ...(linhasFalta || []).map((l) => [semMarca(l.titulo), semMarca(l.detalhe)]),
          ...(falta.tudoCalculadoFeito ? [] : [["Previsão", `uns ${stats.semPadrao} semestres no ritmo de ${espCred} créditos`]]),
        ],
        headStyles: { fillColor: azul },
        styles: { fontSize: 9, cellPadding: 2.5 },
        columnStyles: { 0: { fontStyle: "bold", cellWidth: 70 } },
      });
      const linhasFase = falta.obrigatorias.porFase.flatMap((g) => g.materias.map((m) => [`${g.fase}ª`, m.id, m.nome, m.cred]));
      if (linhasFase.length > 0)
        autoTable(doc, {
          startY: doc.lastAutoTable.finalY + 6,
          head: [["Fase", "Código", "Obrigatória que falta", "Créditos"]],
          body: linhasFase,
          headStyles: { fillColor: [75, 85, 99] },
          styles: { fontSize: 8, cellPadding: 2 },
          alternateRowStyles: { fillColor: [249, 250, 251] },
        });
      doc.setFontSize(7.5).setFont(undefined, "normal").setTextColor(110);
      doc.text(
        "Atividades complementares e extensão: confira as horas exigidas no currículo do curso (CAGR).",
        14,
        Math.min(doc.lastAutoTable.finalY + 6, 284)
      );
    }

    // Rodapé em todas as páginas
    const paginas = doc.getNumberOfPages();
    for (let p = 1; p <= paginas; p++) {
      doc.setPage(p);
      doc.setFontSize(8).setFont(undefined, "normal").setTextColor(150);
      doc.text("Gerado pelo PlanGrad — Planejador de Grade UFSC", 14, 290);
      doc.text(`${p}/${paginas}`, 196, 290, { align: "right" });
    }

    doc.save(`planejamento-${cursoKey}.pdf`);
    rastreio.registrar(EVENTOS.PDF_BAIXADO, resumoDownload());
  };

  const limpar = () => {
    if (
      window.confirm(
        "Isso apaga TODO o progresso deste curso: histórico, planejamento e grade de horários.\n\nDica: baixe o PDF antes, se quiser guardar. Continuar?"
      )
    ) {
      onLimpar();
      setNonce((n) => n + 1);
      alert("Dados limpos com sucesso!");
    }
  };

  // ---------- Página ----------
  const vazio = materiasPlan.length === 0 && !snapshot;
  const th = { padding: "10px", textAlign: "left" };
  const td = { padding: "10px" };

  return (
    <div
      style={{
        maxWidth: "860px",
        margin: "0 auto",
        background: "white",
        padding: isMobile ? "18px" : "34px 38px",
        borderRadius: "12px",
        boxShadow: "0 2px 14px rgba(0,0,0,0.08)",
      }}
    >
      {/* Cabeçalho */}
      <div
        style={{
          borderBottom: "3px solid #1e3a8a",
          paddingBottom: "14px",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ color: "#1e3a8a", margin: 0, fontSize: "1.6rem", letterSpacing: "-0.01em" }}>
          Resumo para Matrícula
        </h2>
        <div style={{ marginTop: "6px", color: "#6b7280", fontSize: "0.9rem" }}>
          {cursoNome} · gerado em {hoje}
        </div>
      </div>

      {/* Bloqueado pelo conflito: o aviso laranja vem logo abaixo do título (no
          celular, a instrução empurrava o aviso para o fim da tela) */}
      {!bloqueado && (
        isMobile ? (
          // Celular (13/12, etapa 4): uma linha + "Como funciona?"
          <Instrucao aba="relatorio" cor="#1e3a8a" resumo="Seu resumo para a matrícula: baixe em PDF ou .txt.">
            <strong>Seu plano, pronto para a matrícula.</strong> Aqui está o resumo
            do que você selecionou, com turmas e horários. Baixe em PDF ou .txt para
            consultar na hora de se matricular. Quando quiser recomeçar do zero, use
            "Recomeçar do zero" no Início ou "Limpar dados" no fim desta página.
          </Instrucao>
        ) : (
        <IntroAba cor="#1e3a8a">
          <strong>Seu plano, pronto para a matrícula.</strong> Aqui está o resumo
          do que você selecionou, com turmas e horários. Baixe em PDF ou .txt para
          consultar na hora de se matricular. Quando quiser recomeçar do zero, use
          "Limpar dados" no fim da página.
        </IntroAba>
        )
      )}

      {vazio ? (
        <p style={{ color: "#666" }}>
          Nenhuma matéria selecionada. Confirme matérias na aba <strong>2. Planejar</strong> e escolha turmas na aba{" "}
          <strong>3. Grade</strong>.
        </p>
      ) : null}
      {!vazio && bloqueado && (
        <BloqueioConflito conflito={conflito} compacta={isMobile} onResolver={onResolverNaGrade} onMesmoAssim={gerarMesmoAssim} />
      )}
      {(vazio || bloqueado) && falta && (
        <section style={{ marginTop: "28px" }} data-secao-falta>
          <SecaoTitulo num="1" cor="#1e3a8a" titulo="O que falta para se formar" sub="Obrigatórias, optativas, estágio e TCC" />
          <ResumoFalta falta={falta} linhas={linhasFalta || []} esp={espCred} semestres={stats.semPadrao} />
          <FaltaPorFase falta={falta} />
        </section>
      )}
      {vazio || bloqueado ? null : (
        <>
          {/* Disciplinas do plano */}
          {materiasPlan.length > 0 && (
            <section style={{ marginTop: "28px" }}>
            <SecaoTitulo
              num="1"
              cor="#1e3a8a"
              titulo="Disciplinas selecionadas"
              sub={`${materiasPlan.length} ${materiasPlan.length === 1 ? "disciplina" : "disciplinas"} · ${credPlanTotal} créditos`}
            />
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
              <thead>
                <tr style={{ background: "#f3f4f6" }}>
                  <th style={th}>Código</th>
                  <th style={th}>Nome</th>
                  {!isMobile && <th style={th}>Fase</th>}
                  <th style={th}>Créditos</th>
                </tr>
              </thead>
              <tbody>
                {materiasPlan.map((m) => (
                  <tr key={m.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ ...td, fontWeight: "bold" }}>{m.id}</td>
                    <td style={td}>
                      {m.nome}
                      {m.matricula && (
                        <span style={{ display: "block", fontSize: "0.8rem", color: "#1e3a8a", fontWeight: 600 }} data-matricula-em>
                          → {textoMatricula(m)}
                        </span>
                      )}
                    </td>
                    {!isMobile && <td style={td}>{m.fase || "—"}</td>}
                    <td style={td}>{m.cred}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ background: "#fdf2f8" }}>
                  <td colSpan={isMobile ? 2 : 3} style={{ ...td, fontWeight: "bold", textAlign: "right" }}>
                    TOTAL:
                  </td>
                  <td style={{ ...td, fontWeight: "bold", color: "#db2777" }}>{credPlanTotal}</td>
                </tr>
              </tfoot>
            </table>
            </section>
          )}

          {/* Turmas escolhidas na Grade */}
          {snapshot ? (
            <section style={{ marginTop: "34px" }}>
              <SecaoTitulo
                num="2"
                cor="#059669"
                titulo="Grade de Horários"
                sub={`${snapshot.semestre} · ${snapshot.campus}`}
              />
              {snapshot.totalCombinacoes > 1 && (
                <div style={{ fontSize: "0.8rem", color: "#666", marginTop: "-6px", marginBottom: "6px" }}>
                  Combinação {snapshot.combinacao} de {snapshot.totalCombinacoes} sem conflito (escolhida na aba Grade).
                </div>
              )}
              {conflito && conflito.resumo.length > 0 && <AvisoConflitoGrade conflito={conflito} onResolver={onResolverNaGrade} />}

              <div style={{ overflowX: "auto", marginTop: "10px" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                  <thead>
                    <tr style={{ background: "#ecfdf5" }}>
                      <th style={th}>Código</th>
                      <th style={th}>Turma</th>
                      <th style={th}>Professores</th>
                      <th style={th}>Horários</th>
                    </tr>
                  </thead>
                  <tbody>
                    {snapshot.materias.map((m) => (
                      <tr key={m.codigo} style={{ borderBottom: "1px solid #eee", verticalAlign: "top" }}>
                        <td style={{ ...td, whiteSpace: "nowrap" }}>
                          <span
                            style={{
                              background: (corDe[m.codigo] || {}).bg,
                              color: (corDe[m.codigo] || {}).fg,
                              padding: "2px 6px",
                              borderRadius: "4px",
                              fontWeight: "bold",
                            }}
                          >
                            {m.codigo}
                          </span>
                          {m.noLugarDe && (
                            <span style={{ display: "block", fontSize: "0.75rem", color: "#4b5563", marginTop: "4px" }}>
                              no lugar da {m.noLugarDe}
                            </span>
                          )}
                        </td>
                        <td style={td}>{m.turmas.map((t) => t.id).join(" / ")}</td>
                        <td style={td}>{professoresDe(m)}</td>
                        <td style={td}>
                          {m.horarios.map((h, i) => (
                            <div key={i} style={{ whiteSpace: "nowrap" }}>
                              {fmtHorario(h)}
                            </div>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mini-grade semanal */}
              {slotsGrade.length > 0 && (
                <div style={{ overflowX: "auto", marginTop: "15px" }}>
                  <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "0.7rem", textAlign: "center" }}>
                    <thead>
                      <tr>
                        <th style={{ padding: "4px", background: "#f3f4f6" }}></th>
                        {diasGrade.map((d) => (
                          <th key={d} style={{ padding: "4px", background: "#f3f4f6" }}>
                            {DIA_ABREV[d]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {slotsGrade.map((s) => (
                        <tr key={s}>
                          <td style={{ padding: "3px 5px", background: "#f3f4f6", fontWeight: "bold", whiteSpace: "nowrap" }}>
                            {fmtSlot(s)}
                          </td>
                          {diasGrade.map((d) => {
                            const c = celulas[`${d}-${s}`];
                            const choque = Boolean(c && c.conflito);
                            const cor = c && !c.compromisso && !choque ? corDe[c.codigo] : null;
                            const listra = "repeating-linear-gradient(135deg, #e5e7eb 0 6px, #f9fafb 6px 12px)";
                            return (
                              <td
                                key={d}
                                data-compromisso={c && c.compromisso ? c.codigo : undefined}
                                data-conflito={choque ? textoCelula(c) : undefined}
                                style={{
                                  border: choque ? "2px solid #ea580c" : "1px solid #e5e7eb",
                                  padding: "3px 2px",
                                  minWidth: "52px",
                                  background: choque ? "#fed7aa" : c && c.compromisso ? listra : cor ? cor.bg : "white",
                                  color: choque ? "#7c2d12" : c && c.compromisso ? "#374151" : cor ? cor.fg : undefined,
                                  fontWeight: c ? "bold" : undefined,
                                }}
                              >
                                {c ? textoCelula(c) : ""}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ) : (
            <div style={{ marginTop: "25px", padding: "12px", background: "#f9fafb", borderRadius: "8px", fontSize: "0.85rem", color: "#666" }}>
              💡 Escolha turmas na aba <strong>3. Grade</strong> para incluir horários e professores neste relatório.
            </div>
          )}

          {/* Análise */}
          <section style={{ marginTop: "34px" }}>
            <SecaoTitulo
              num="3"
              cor="#1e40af"
              titulo="Análise do plano"
              sub="Créditos e previsão de conclusão"
            />
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <StatCard
                label="Selecionado"
                valor={credPlanTotal}
                sub="créditos neste semestre"
                cor="#db2777"
                bg="#fdf2f8"
              />
              <StatCard
                label="Faltam"
                valor={stats.restante}
                sub="créditos para se formar"
                cor="#1e3a8a"
                bg="#eff6ff"
              />
              <StatCard
                label="Ritmo padrão"
                valor={stats.semPadrao}
                sub={`${espCred} cr/semestre`}
                cor="#059669"
                bg="#ecfdf5"
              />
              <StatCard
                label="Seu ritmo"
                valor={stats.semRitmo}
                sub="semestres restantes"
                cor="#7c3aed"
                bg="#f5f3ff"
              />
            </div>
          </section>

          {falta && (
            <section style={{ marginTop: "34px" }} data-secao-falta>
              <SecaoTitulo num="4" cor="#1e3a8a" titulo="O que falta para se formar" sub="Obrigatórias, optativas, estágio e TCC" />
              <ResumoFalta falta={falta} linhas={linhasFalta || []} esp={espCred} semestres={stats.semPadrao} />
              <FaltaPorFase falta={falta} />
            </section>
          )}

          {/* Ações */}
          <div style={{ marginTop: "30px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
              <button
                onClick={baixarPDF}
                style={{
                  background: "#1e3a8a",
                  color: "white",
                  border: "none",
                  padding: "15px 30px",
                  borderRadius: "8px",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  cursor: "pointer",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                }}
              >
                📄 Baixar PDF
              </button>
              <button
                onClick={baixarTxt}
                style={{
                  background: "white",
                  color: "#1e3a8a",
                  border: "2px solid #1e3a8a",
                  padding: "15px 20px",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Baixar .txt
              </button>
            </div>
            <p
              style={{
                marginTop: "18px",
                marginBottom: 0,
                textAlign: "center",
                color: "#444",
                fontSize: "0.9rem",
                lineHeight: "1.6",
              }}
            >
              Boa sorte na matrícula! Se algo aqui te ajudou (ou se achou um
              erro), conta pra mim: ogabriel.coimbra@gmail.com
            </p>
            <div
              style={{
                marginTop: "10px",
                padding: "12px 16px",
                border: "1px solid #fecaca",
                background: "#fef2f2",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: "0.8rem", color: "#991b1b" }}>
                Apaga histórico, planejamento e grade deste curso.
              </span>
              <button
                onClick={limpar}
                style={{
                  background: "white",
                  color: "#dc2626",
                  border: "2px solid #dc2626",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                🗑️ Limpar dados
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
