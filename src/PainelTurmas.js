// PainelTurmas.js — as turmas da matéria escolhida na aba Grade (saiu do
// Grade.js em 06/12/2026, já em CSS Modules). Rascunho:
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln (seção 2, opção B).
//
// Ordem: as turmas que servem primeiro; depois, em cinza, as que não cabem com
// as outras matérias ("Conflito com EMC5407 (ter 10:10)"); por último as
// lotadas e as sem vagas oferecidas, que ficam fora das combinações até o aluno
// marcar mesmo assim. Nada fica bloqueado: toda turma continua clicável.
import s from "./PainelTurmas.module.css";
import { situacaoVaga, textoVagas, turmaAtiva, assinatura } from "./conflitos";

const DIA_NOME = { 2: "Segunda", 3: "Terça", 4: "Quarta", 5: "Quinta", 6: "Sexta", 7: "Sábado" };
const fmtHora = (h) => `${h.slice(0, 2)}:${h.slice(2)}`;
const textoHorario = (g) =>
  g.horarios.map((h) => `${DIA_NOME[h.dia].slice(0, 3)} ${fmtHora(h.slots[0])} (${h.slots.length})`).join(" · ") ||
  "sem horário definido";

function motivoDaVaga(sit, marcada) {
  const nome = sit === "lotada" ? "Lotada" : "Sem vagas oferecidas";
  return marcada
    ? `${nome}: você marcou para tentar mesmo assim.`
    : `${nome}: fora das combinações. Marque se quiser tentar mesmo assim.`;
}

export default function PainelTurmas({
  materia,
  cor,
  prefs,
  situacoes,
  temConflito,
  naGrade,
  hover,
  toque,
  dataExtracao,
  onPreview,
  onToggleTurma,
  onSoEsta,
  onLimpar,
  onMarcarTodas,
}) {
  const codigo = materia.codigo;
  const todas = materia.gruposTodos.flatMap((g) => g.turmas.map((t) => ({ g, t })));
  const linhas = todas.map(({ g, t }) => {
    const vaga = situacaoVaga(t);
    const sit = situacoes[assinatura(g)] || { cabe: true, com: "" };
    const secao = vaga !== "ok" ? "vaga" : sit.cabe ? "cabe" : "naoCabe";
    return { g, t, vaga, sit, secao, marcada: turmaAtiva(codigo, t, prefs) };
  });
  const cabem = linhas.filter((l) => l.secao === "cabe");
  const naoCabem = linhas.filter((l) => l.secao === "naoCabe");
  const semVaga = linhas.filter((l) => l.secao === "vaga");
  const tituloVaga = semVaga.every((l) => l.vaga === "lotada")
    ? "Lotadas"
    : semVaga.every((l) => l.vaga === "semVagas")
    ? "Sem vagas oferecidas"
    : "Lotadas ou sem vagas";
  const algumaMarcada = linhas.some((l) => l.marcada);
  const algumaDesmarcada = (prefs.turmasDesmarcadas || []).some((k) => k.startsWith(`${codigo}|`));
  const parar = (e) => e.stopPropagation();

  const linha = (l) => {
    const { g, t, vaga, sit, marcada } = l;
    const isolada = marcada && linhas.every((o) => o.t.id === t.id || !o.marcada);
    const previewAtiva = hover && hover.codigo === codigo && assinatura(hover.grupo) === assinatura(g);
    const vagas = textoVagas(t);
    let motivo = null;
    if (vaga !== "ok") motivo = <span className={s.motivoVaga}>{motivoDaVaga(vaga, marcada)}</span>;
    else if (!sit.cabe) motivo = <span className={s.motivoConflito}>Conflito com {sit.com}</span>;
    else if (temConflito && !marcada) motivo = <span className={s.motivoCabe}>Cabe na grade. Você desmarcou esta turma.</span>;
    const classes = [
      s.turma,
      l.secao === "naoCabe" && s.naoCabe,
      !marcada && s.desmarcada,
      marcada && naGrade(g) && s.naGrade,
      toque && previewAtiva && s.previewAtiva,
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <tr
        key={t.id}
        className={classes}
        data-turma={t.id}
        data-secao={l.secao}
        onMouseEnter={toque ? undefined : () => onPreview({ codigo, grupo: g })}
        onMouseLeave={toque ? undefined : () => onPreview(null)}
        onClick={toque ? () => onPreview(previewAtiva ? null : { codigo, grupo: g }) : undefined}
      >
        <td className={s.caixa}>
          <input type="checkbox" checked={marcada} aria-label={`Marcar a turma ${t.id}`} onClick={parar} onChange={() => onToggleTurma(t)} />
        </td>
        <td className={s.id}>
          <span className={s.conteudo}>{t.id}</span>
        </td>
        <td className={`${s.vagas} ${s[vagas.tipo]}`} data-vagas={vagas.texto}>
          <span className={s.conteudo}>{vagas.texto}</span>
        </td>
        <td className={s.horario}>
          <span className={s.conteudo}>
            <span className={s.horas}>{textoHorario(g)}</span>
            {t.professores && t.professores.length > 0 && <span className={s.professores}>{t.professores.join(", ")}</span>}
          </span>
          {motivo}
        </td>
        <td className={s.caixa}>
          <input type="checkbox" checked={isolada} title="Selecionar apenas esta turma" aria-label={`Só a turma ${t.id}`} onClick={parar} onChange={() => onSoEsta(t)} />
        </td>
      </tr>
    );
  };

  const divisor = (texto) => (
    <tr className={s.divisor}>
      <td colSpan={5}>{texto}</td>
    </tr>
  );

  return (
    <div className={s.painel} data-painel-turmas={codigo}>
      <div className={s.titulo} style={{ background: cor.bg, color: cor.fg }}>
        {codigo} — {materia.nome}
      </div>
      <table className={s.tabela}>
        <thead>
          <tr>
            <th />
            <th>Turma</th>
            <th>Vagas</th>
            <th>Horários / Professores</th>
            <th className={s.soEsta}>Só esta</th>
          </tr>
        </thead>
        <tbody>
          {cabem.map(linha)}
          {naoCabem.length > 0 && divisor("Não cabem com as suas outras matérias")}
          {naoCabem.map(linha)}
          {semVaga.length > 0 && divisor(tituloVaga)}
          {semVaga.map(linha)}
        </tbody>
      </table>
      <div className={s.rodape}>
        <span className={s.nota}>
          {dataExtracao ? `Vagas de ${dataExtracao.replace(" - ", ", ")} (MatrUFSC).` : "Vagas do MatrUFSC."} Durante a matrícula elas
          mudam a toda hora: confira no CAGR.
        </span>
        <span className={s.acoes}>
          <button type="button" className={s.limpar} onClick={onLimpar} disabled={!algumaMarcada} title="Desmarca todas as turmas desta matéria">
            ✕ limpar turmas
          </button>
          <button type="button" className={s.marcarTodas} onClick={onMarcarTodas} disabled={!algumaDesmarcada} title="Marca de volta as turmas com vaga desta matéria">
            + adicionar todas as turmas
          </button>
        </span>
      </div>
    </div>
  );
}
