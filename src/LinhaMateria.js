// LinhaMateria.js — uma matéria na lista da aba Grade (saiu do Grade.js em
// 05/12/2026, já em CSS Modules). No celular vira duas linhas (código, créditos
// e × em cima; nome embaixo): numa linha só, o × ficava cortado.
//
// Matéria sem turma cuja equivalente tem turma (opção A do rascunho, seção 3:
// https://claude.ai/artifact/7t6tonRLCjnxQTHsC7sJdS): a linha pergunta, e o
// aluno toca "Usar a INE5421". A equivalente entra na grade "no lugar da
// INE5820"; o plano continua com a INE5820 (a vaga do currículo).
import s from "./LinhaMateria.module.css";

const turmasTxt = (n) => `${n} ${n === 1 ? "turma" : "turmas"}`;
const NUMERAIS = { 2: "duas", 3: "três", 4: "quatro" };
const textoBotao = (codigos) => (codigos.length === 1 ? `Usar a ${codigos[0]}` : `Usar as ${NUMERAIS[codigos.length] || codigos.length}`);
const MAX_ALTERNATIVAS = 4;

function Itens({ itens }) {
  return itens.map((it, i) => (
    <span key={it.codigo}>
      {i > 0 && (i === itens.length - 1 ? " e " : ", ")}
      <strong>
        {it.codigo} · {it.nome}
      </strong>
      {itens.length > 1 && ` (${turmasTxt(it.turmas)})`}
    </span>
  ));
}

// Caixa "↔ A INE5421 · … vale por ela e tem 2 turmas. [Usar a INE5421]"
function CaixaEquivalente({ alternativas, onUsar }) {
  const parar = (e) => e.stopPropagation();
  if (alternativas.length === 1) {
    const [a] = alternativas;
    const frase =
      a.itens.length === 1 ? (
        <>
          A <Itens itens={a.itens} /> vale por ela e tem {turmasTxt(a.itens[0].turmas)}.
        </>
      ) : (
        <>
          {a.itens.length === 2 ? "As duas juntas valem" : "Juntas, valem"} por ela: <Itens itens={a.itens} />.
        </>
      );
    return (
      <div className={s.caixa} onClick={parar} data-equivalente-com-turma>
        <span className={s.icone} aria-hidden="true">
          ↔
        </span>
        <span className={s.texto}>{frase}</span>
        <button type="button" className={s.usar} onClick={() => onUsar(a.codigos)}>
          {textoBotao(a.codigos)}
        </button>
      </div>
    );
  }
  const mostradas = alternativas.slice(0, MAX_ALTERNATIVAS);
  return (
    <div className={`${s.caixa} ${s.caixaLista}`} onClick={parar} data-equivalente-com-turma>
      <span className={s.texto}>
        <span className={s.icone} aria-hidden="true">
          ↔
        </span>{" "}
        Valem por ela e têm turma:
      </span>
      {mostradas.map((a) => (
        <div key={a.codigos.join("+")} className={s.opcao}>
          <span className={s.texto}>
            <Itens itens={a.itens} />
            {a.itens.length === 1 && ` (${turmasTxt(a.itens[0].turmas)})`}
          </span>
          <button type="button" className={s.usar} onClick={() => onUsar(a.codigos)}>
            {textoBotao(a.codigos)}
          </button>
        </div>
      ))}
      {alternativas.length > MAX_ALTERNATIVAS && (
        <span className={s.nota}>e mais {alternativas.length - MAX_ALTERNATIVAS} (busque pelo código para ver)</span>
      )}
    </div>
  );
}

export default function LinhaMateria({
  m,
  cor,
  focada,
  emConflito,
  arrastando,
  toque,
  podeSubir,
  podeDescer,
  noPlano,
  onSelecionar,
  onDragOver,
  onDrop,
  onDragStart,
  onDragEnd,
  onMover,
  onToggleIncluida,
  onRemover,
  onUsar,
  onDesfazer,
}) {
  const parar = (e) => e.stopPropagation();
  const apagada = !(m.incluida && !m.semOferta);
  const classes = [s.linha, focada && s.focada, arrastando && s.arrastando].filter(Boolean).join(" ");
  return (
    <div
      className={classes}
      style={{ "--cor-bg": cor.bg, "--cor-fg": cor.fg }}
      onClick={onSelecionar}
      onDragOver={onDragOver}
      onDrop={onDrop}
      data-linha-materia={m.codigo}
    >
      <div className={apagada ? `${s.topo} ${s.apagada}` : s.topo}>
        {toque ? (
          <span className={s.setas} onClick={parar}>
            <button type="button" className={s.seta} onClick={() => onMover(-1)} aria-label="Mover para cima" title="Mover para cima" disabled={!podeSubir}>
              ▲
            </button>
            <button type="button" className={s.seta} onClick={() => onMover(1)} aria-label="Mover para baixo" title="Mover para baixo" disabled={!podeDescer}>
              ▼
            </button>
          </span>
        ) : (
          <span className={s.alca} draggable onClick={parar} onDragStart={onDragStart} onDragEnd={onDragEnd} title="Arraste para reordenar">
            ⋮⋮
          </span>
        )}
        <input
          type="checkbox"
          className={s.marcar}
          aria-label={`Incluir ${m.codigo} na grade`}
          checked={m.incluida && !m.semOferta}
          disabled={m.semOferta}
          onClick={parar}
          onChange={onToggleIncluida}
        />
        <span className={s.quadrado} aria-hidden="true" />
        <strong className={s.codigo}>{m.codigo}</strong>
        <span className={s.nome}>
          {m.nome}
          {m.semOferta && <em className={s.semTurma}> — sem turmas neste semestre/campus</em>}
          {emConflito && <strong className={s.conflito}> ⚠ em conflito</strong>}
          {!m.semOferta && m.gruposTodos.length > 0 && m.grupos.length === 0 && <em className={s.nenhuma}> — nenhuma turma marcada</em>}
        </span>
        <span className={s.cred}>{m.cred > 0 ? `${m.cred} cr` : ""}</span>
        <button
          type="button"
          className={s.remover}
          onClick={(e) => {
            parar(e);
            onRemover();
          }}
          aria-label={noPlano ? `Remover ${m.codigo} da grade e do planejamento` : `Remover ${m.codigo} da grade`}
          title={noPlano ? "Remover da grade e do planejamento" : "Remover da grade"}
        >
          ×
        </button>
      </div>

      {m.noLugarDe && (
        <div className={s.troca} onClick={parar} data-no-lugar-de={m.noLugarDe}>
          <span className={s.etiqueta}>
            ↔ {m.junto.length > 0 ? `com a ${m.junto.join(" e a ")}, ` : ""}no lugar da {m.noLugarDe}
          </span>
          <button type="button" className={s.desfazer} onClick={onDesfazer}>
            Desfazer
          </button>
        </div>
      )}

      {m.semOferta && m.alternativas && m.alternativas.length > 0 && <CaixaEquivalente alternativas={m.alternativas} onUsar={onUsar} />}
      {m.semOferta && (!m.alternativas || m.alternativas.length === 0) && m.notaEquivalente && (
        <span className={s.notaLinha}>{m.notaEquivalente}</span>
      )}
    </div>
  );
}
