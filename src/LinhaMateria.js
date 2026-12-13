// LinhaMateria.js — uma matéria na lista da aba Grade (saiu do Grade.js em
// 05/12/2026, já em CSS Modules). No celular vira duas linhas (código, créditos
// e × em cima; nome embaixo): numa linha só, o × ficava cortado.
//
// Matéria sem turma cuja equivalente tem turma (opção A do rascunho, seção 3:
// https://claude.ai/artifact/7t6tonRLCjnxQTHsC7sJdS): a linha pergunta "A
// INE5421 · … é equivalente. Gostaria de trocar para ela?" e o aluno toca
// "Trocar para a INE5421" ("equivalente" é a palavra que o aluno da UFSC usa).
// A equivalente entra na grade "no lugar da INE5820"; o plano continua com a
// INE5820 (a vaga do currículo).
//
// Conflito de horário (06/12/2026): a linha fica no lugar (a ordem é do aluno),
// em laranja claro, com "Conflito com EMC5407 (ter 10:10)".
import s from "./LinhaMateria.module.css";

// Por que a matéria tem turma mas nenhuma conta nas combinações
const SEM_TURMA_ATIVA = {
  nenhumaMarcada: "nenhuma turma marcada",
  lotadas: "todas as turmas estão lotadas",
  semVagas: "sem vagas oferecidas",
  semVaga: "nenhuma turma com vaga",
};

const turmasTxt = (n) => `${n} ${n === 1 ? "turma" : "turmas"}`;
const NUMERAIS = { 2: "duas", 3: "três", 4: "quatro" };
const textoBotao = (codigos) =>
  codigos.length === 1 ? `Trocar para a ${codigos[0]}` : `Trocar para as ${NUMERAIS[codigos.length] || codigos.length}`;
const MAX_ALTERNATIVAS = 4;

// "INE5412 · Sistemas Operacionais I (1 turma) e a INE5424 · …"
function Itens({ itens }) {
  return itens.map((it, i) => (
    <span key={it.codigo}>
      {i > 0 && (i === itens.length - 1 ? " e a " : ", a ")}
      <strong>
        {it.codigo} · {it.nome}
      </strong>
      {itens.length > 1 && ` (${turmasTxt(it.turmas)})`}
    </span>
  ));
}

// Caixa "↔ A INE5421 · … é equivalente. Gostaria de trocar para ela? [Trocar para a INE5421]"
function CaixaEquivalente({ alternativas, onUsar }) {
  const parar = (e) => e.stopPropagation();
  if (alternativas.length === 1) {
    const [a] = alternativas;
    const frase =
      a.itens.length === 1 ? (
        <>
          A <Itens itens={a.itens} /> é equivalente. Gostaria de trocar para ela?
        </>
      ) : (
        <>
          A <Itens itens={a.itens} />, juntas, são equivalentes. Gostaria de trocar para elas?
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
        Estas são equivalentes e têm turma. Gostaria de trocar para uma delas?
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

// Celular (revisão do celular, 12/12/2026, rascunho
// https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr): a linha enxuta é um botão
// que abre a folha das turmas. Embaixo do nome, a turma da grade ou o motivo
// (conflito, sem turma, fora das combinações). Setas, a caixinha de usar nas
// combinações e o × foram para dentro da folha (escolha do Gabriel).
// vista: o aluno já abriu as turmas dela (pedido do Gabriel, 12/12): fundo cinza
// bem claro, com o texto na cor normal para não parecer desativada; o laranja
// do conflito vale mais.
function LinhaEnxuta({ m, cor, focada, conflito, resumo, vista, onSelecionar, onUsar, onDesfazer }) {
  const parar = (e) => e.stopPropagation();
  const apagada = !(m.incluida && !m.semOferta);
  let segunda = <span className={s.resumo}>{resumo}</span>;
  if (m.semOferta) segunda = <span className={s.semTurma}>Sem turmas neste semestre/campus</span>;
  else if (conflito) segunda = <span className={s.conflito}>Conflito com {conflito}</span>;
  else if (!m.incluida) segunda = <span className={s.nenhuma}>Fora das combinações</span>;
  else if (m.gruposTodos.length > 0 && m.grupos.length === 0)
    segunda = <span className={s.nenhuma}>{SEM_TURMA_ATIVA[m.motivoSemTurma] || SEM_TURMA_ATIVA.nenhumaMarcada}</span>;
  const classes = [s.linha, s.enxuta, vista && !conflito && !focada && s.vista, focada && s.focada, conflito && s.emConflito].filter(Boolean).join(" ");
  return (
    <div className={classes} style={{ "--cor-bg": cor.bg, "--cor-fg": cor.fg }} data-linha-materia={m.codigo} data-conflito={conflito || undefined} data-vista={vista || undefined}>
      <button type="button" className={s.abrir} onClick={onSelecionar} aria-label={`Ver as turmas da ${m.codigo} · ${m.nome}`} data-apagada={apagada || undefined}>
        <span className={apagada ? `${s.quadrado} ${s.apagada}` : s.quadrado} aria-hidden="true" />
        <span className={s.textos}>
          <span className={s.primeira}>
            <strong className={apagada ? s.apagada : undefined}>{m.codigo}</strong>{" "}
            <span className={apagada ? `${s.nomeTexto} ${s.apagada}` : s.nomeTexto}>{m.nome}</span>
          </span>
          {segunda}
        </span>
        <span className={s.chevron} aria-hidden="true">
          ›
        </span>
      </button>
      <Extras m={m} parar={parar} onUsar={onUsar} onDesfazer={onDesfazer} />
    </div>
  );
}

// A troca pela equivalente ("↔ no lugar da INE5820 · Desfazer") e a pergunta
// da matéria sem turma: iguais no PC e no celular
function Extras({ m, parar, onUsar, onDesfazer }) {
  return (
    <>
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
    </>
  );
}

export default function LinhaMateria({
  m,
  cor,
  focada,
  conflito,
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
  enxuta = false,
  resumo = "",
  vista = false,
}) {
  const parar = (e) => e.stopPropagation();
  if (enxuta) return <LinhaEnxuta m={m} cor={cor} focada={focada} conflito={conflito} resumo={resumo} vista={vista} onSelecionar={onSelecionar} onUsar={onUsar} onDesfazer={onDesfazer} />;
  // Fora da conta (sem turma ou desmarcada): só a matéria fica apagada (caixa,
  // cor, código, nome, créditos). O motivo ("sem turmas…"), as setas e o ×
  // continuam com a cor normal: o apagado diz que não dá para marcar, o texto
  // diz por quê.
  const apagada = !(m.incluida && !m.semOferta);
  const ap = (classe) => (apagada ? `${classe} ${s.apagada}` : classe);
  const classes = [s.linha, focada && s.focada, conflito && s.emConflito, arrastando && s.arrastando].filter(Boolean).join(" ");
  return (
    <div
      className={classes}
      style={{ "--cor-bg": cor.bg, "--cor-fg": cor.fg }}
      onClick={onSelecionar}
      onDragOver={onDragOver}
      onDrop={onDrop}
      data-linha-materia={m.codigo}
      data-conflito={conflito || undefined}
    >
      <div className={s.topo} data-apagada={apagada || undefined}>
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
          className={ap(s.marcar)}
          aria-label={`Incluir ${m.codigo} na grade`}
          checked={m.incluida && !m.semOferta}
          disabled={m.semOferta}
          onClick={parar}
          onChange={onToggleIncluida}
        />
        <span className={ap(s.quadrado)} aria-hidden="true" />
        <strong className={ap(s.codigo)}>{m.codigo}</strong>
        <span className={s.nome}>
          <span className={ap(s.nomeTexto)}>{m.nome}</span>
          {m.semOferta && <em className={s.semTurma}> — sem turmas neste semestre/campus</em>}
          {conflito && <span className={s.conflito}> · Conflito com {conflito}</span>}
          {!m.semOferta && m.gruposTodos.length > 0 && m.grupos.length === 0 && (
            <em className={s.nenhuma}> — {SEM_TURMA_ATIVA[m.motivoSemTurma] || SEM_TURMA_ATIVA.nenhumaMarcada}</em>
          )}
        </span>
        <span className={ap(s.cred)}>{m.cred > 0 ? `${m.cred} cr` : ""}</span>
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

      <Extras m={m} parar={parar} onUsar={onUsar} onDesfazer={onDesfazer} />
    </div>
  );
}
