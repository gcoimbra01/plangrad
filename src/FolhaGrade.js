// FolhaGrade.js — a Grade no celular (revisão do celular, 12/12/2026, rascunho
// https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr, aprovado pelo Gabriel).
// Só no celular: o PC continua com o painel de turmas ao lado da grade.
//
// Evidência (teste numa tela de 390×844): tocar numa matéria abria as turmas
// ~1 tela abaixo, sem rolar ("toquei e nada aconteceu"), a semana ficava
// cortada (sexta e sábado escondidos) e a aba tinha 3,4 telas.
//
// - FolhaTurmas: tocar numa matéria abre as turmas numa folha que sobe de baixo,
//   em "Cabe na sua grade", "Bate com outra matéria" (com o choque escrito na
//   turma: "Conflito com X (ter 10:10)", o mesmo texto da lista, que o Gabriel
//   escolheu em 06/12) e "Lotadas". No topo, o que antes ficava na linha (escolha do
//   Gabriel): subir/descer na lista, usar nas combinações e tirar da grade.
//   No fim, "Marcar todas" / "Desmarcar todas" (o "Só esta" do PC saiu: dá no
//   mesmo) e "Pronto".
// - FolhaBusca: "+ Matéria" abre a busca numa folha, com "Sugerir matérias".
// - AcoesGrade: "+ Matéria", "+ Compromisso" e "Horários", embaixo da lista.
// - RodapeConflito: o aviso de conflito com "Resolver", fixo no rodapé.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "./FolhaGrade.module.css";
import { situacaoVaga, textoVagas, turmaAtiva, assinatura, textoCelulas } from "./conflitos";
import ResultadosBusca from "./ResultadosBusca";
import { quem } from "./ConflitosGrade";

const plural = (n, um, varios) => (n === 1 ? um : varios);

// A casca: fundo escuro, folha que sobe, Esc e tocar fora fecham, o foco vai
// para a folha e volta para quem abriu (mesmo padrão do ExplicaTrancada)
export function Folha({ idTitulo, onFechar, rodape, children, ...dados }) {
  const caixa = useRef(null);
  const fechar = useRef(onFechar);
  fechar.current = onFechar;
  useEffect(() => {
    const antes = document.activeElement;
    if (caixa.current) caixa.current.focus();
    const tecla = (e) => e.key === "Escape" && fechar.current();
    document.addEventListener("keydown", tecla);
    // Sem rolar a página por trás da folha
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
      if (antes && antes.focus && document.contains(antes)) antes.focus();
    };
  }, []);
  return createPortal(
    <>
      <div className={s.fundo} onClick={onFechar} aria-hidden="true" />
      <section ref={caixa} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={idTitulo} className={s.folha} {...dados}>
        <span className={s.alca} aria-hidden="true" />
        <div className={s.corpo}>{children}</div>
        {rodape && <div className={s.rodape}>{rodape}</div>}
      </section>
    </>,
    document.body
  );
}

function Fechar({ onClick, rotulo }) {
  return (
    <button type="button" className={s.fechar} onClick={onClick} aria-label={rotulo}>
      ×
    </button>
  );
}

function motivoDaVaga(sit, marcada) {
  const nome = sit === "lotada" ? "Lotada" : "Sem vagas oferecidas";
  return marcada ? `${nome}: você marcou para tentar mesmo assim.` : `${nome}: fora das combinações. Marque se quiser tentar mesmo assim.`;
}

// As turmas da matéria tocada
export function FolhaTurmas({
  materia,
  cor,
  prefs,
  situacoes,
  temConflito,
  posicao,
  total,
  noPlano,
  dataExtracao,
  onToggleTurma,
  onMarcarTodas,
  onDesmarcarTodas,
  onMover,
  onToggleIncluida,
  onRemover,
  onFechar,
}) {
  const codigo = materia.codigo;
  const idTitulo = `folha-turmas-${codigo}`;
  // Teste do Gabriel (12/12): "Tirar da grade e do plano" era fácil demais de
  // tocar sem querer e sem aviso. Agora pede confirmação na própria folha.
  const [confirmando, setConfirmando] = useState(false);
  const textoTirar = noPlano ? "Tirar da grade e do plano" : "Tirar da grade";
  const incluida = materia.incluida && !materia.semOferta;
  const linhas = (materia.gruposTodos || []).flatMap((g) =>
    g.turmas.map((t) => {
      const vaga = situacaoVaga(t);
      const sit = situacoes[assinatura(g)] || { cabe: true, com: "" };
      const secao = vaga !== "ok" ? "vaga" : sit.cabe ? "cabe" : "naoCabe";
      return { g, t, vaga, sit, secao, marcada: turmaAtiva(codigo, t, prefs) };
    })
  );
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

  const cartao = (l) => {
    const { g, t, vaga, sit, marcada, secao } = l;
    const vagas = textoVagas(t);
    let motivo = null;
    if (vaga !== "ok") motivo = <span className={s.motivoVaga}>{motivoDaVaga(vaga, marcada)}</span>;
    else if (!sit.cabe) motivo = <span className={s.motivoConflito}>Conflito com {sit.com}</span>;
    else if (temConflito && !marcada) motivo = <span className={s.motivoCabe}>Cabe na grade. Você desmarcou esta turma.</span>;
    const classes = [s.turma, marcada && s.marcada, secao === "naoCabe" && s.bate, secao === "vaga" && s.semVaga].filter(Boolean).join(" ");
    const profs = t.professores && t.professores.length > 0 ? t.professores.join(", ") : "";
    return (
      <label key={t.id} className={classes} data-turma={t.id} data-secao={secao}>
        <input type="checkbox" checked={marcada} onChange={() => onToggleTurma(t)} aria-label={`Marcar a turma ${t.id}`} />
        <span className={s.turmaTexto}>
          <strong className={s.turmaTitulo}>
            Turma {t.id} · {g.celulas && g.celulas.length > 0 ? textoCelulas(g.celulas) : "sem horário definido"}
          </strong>
          <span className={s.turmaDetalhes}>
            {profs && `${profs} · `}
            <span data-vagas={vagas.texto}>{vagas.texto}</span>
          </span>
          {motivo}
        </span>
      </label>
    );
  };
  const secao = (titulo, classe, itens, chave) =>
    itens.length > 0 && (
      <div className={s.secao} data-secao-turmas={chave}>
        <h3 className={`${s.tituloSecao} ${classe}`}>{titulo}</h3>
        {itens.map(cartao)}
      </div>
    );

  const rodape = (
    <>
      {!materia.semOferta && linhas.length > 0 && (
        <div className={s.todas}>
          <button type="button" className={s.link} onClick={onMarcarTodas} disabled={!algumaDesmarcada}>
            Marcar todas
          </button>
          <button type="button" className={s.link} onClick={onDesmarcarTodas} disabled={!algumaMarcada}>
            Desmarcar todas
          </button>
        </div>
      )}
      <button type="button" className={s.pronto} onClick={onFechar}>
        Pronto
      </button>
    </>
  );

  return (
    <Folha idTitulo={idTitulo} onFechar={onFechar} rodape={rodape} data-folha-turmas={codigo}>
      <div className={s.topo}>
        <div className={s.cabeca}>
          <span className={s.codigo}>
            <span className={s.quadrado} style={{ background: cor.bg, borderColor: cor.fg }} aria-hidden="true" />
            {codigo}
            {materia.cred > 0 ? ` · ${materia.cred} ${plural(materia.cred, "crédito", "créditos")}` : ""}
          </span>
          <h2 id={idTitulo} className={s.nome}>
            {materia.nome}
          </h2>
        </div>
        <Fechar onClick={onFechar} rotulo="Fechar as turmas" />
      </div>

      {/* O que ficava na linha (escolha do Gabriel, 12/12/2026) */}
      <div className={s.controles} data-controles-materia>
        <span className={s.ordem}>
          <button type="button" className={s.seta} onClick={() => onMover(-1)} disabled={posicao <= 0} aria-label="Mover para cima na lista">
            ▲
          </button>
          <button type="button" className={s.seta} onClick={() => onMover(1)} disabled={posicao >= total - 1} aria-label="Mover para baixo na lista">
            ▼
          </button>
          <span className={s.textoOrdem}>
            {posicao + 1}ª de {total} na lista
          </span>
        </span>
        {!materia.semOferta && (
          <label className={s.incluir}>
            <input type="checkbox" checked={incluida} onChange={onToggleIncluida} aria-label={`Incluir ${codigo} na grade`} />
            Usar nas combinações
          </label>
        )}
        {!confirmando && (
          <button type="button" className={s.tirar} onClick={() => setConfirmando(true)}>
            {textoTirar}
          </button>
        )}
        {confirmando && (
          <div className={s.confirmar} role="alert" data-confirmar-tirar>
            <p className={s.confirmarTexto}>
              <strong>{textoTirar.replace("Tirar", "Tirar a " + codigo)}?</strong> Para pôr de volta, use “+ Matéria”
              {noPlano ? " ou o Planejar" : ""}.
            </p>
            <div className={s.confirmarBotoes}>
              <button type="button" className={s.cancelar} onClick={() => setConfirmando(false)}>
                Cancelar
              </button>
              <button type="button" className={s.simTirar} onClick={onRemover}>
                Sim, tirar
              </button>
            </div>
          </div>
        )}
      </div>

      {materia.semOferta ? (
        <p className={s.aviso}>Sem turmas neste semestre/campus.</p>
      ) : (
        <>
          <p className={s.dica}>Marque as turmas que servem para você. O site testa as combinações com as outras matérias.</p>
          {!incluida && <p className={s.aviso}>Esta matéria está fora das combinações. Marque "Usar nas combinações" para ela voltar.</p>}
          {secao("Cabe na sua grade", s.verde, cabem, "cabe")}
          {secao("Bate com outra matéria", s.laranja, naoCabem, "naoCabe")}
          {secao(tituloVaga, s.cinza, semVaga, "vaga")}
          <p className={s.nota}>
            {dataExtracao ? `Vagas de ${dataExtracao.replace(" - ", ", ")} (MatrUFSC).` : "Vagas do MatrUFSC."} Durante a matrícula elas mudam
            a toda hora: confira no CAGR.
          </p>
        </>
      )}
    </Folha>
  );
}

// "+ Matéria": a busca numa folha, com "Sugerir matérias"
export function FolhaBusca({ busca, onBusca, buscaAtiva, resultados, jaNaGrade, onEscolher, onSugerir, onFechar }) {
  const campo = useRef(null);
  useEffect(() => {
    if (campo.current) campo.current.focus();
  }, []);
  return (
    <Folha idTitulo="folha-busca-titulo" onFechar={onFechar} data-folha-busca>
      <div className={s.topo}>
        <h2 id="folha-busca-titulo" className={`${s.nome} ${s.cabeca}`}>
          Adicionar matéria
        </h2>
        <Fechar onClick={onFechar} rotulo="Fechar a busca" />
      </div>
      <input
        ref={campo}
        type="text"
        className={s.busca}
        placeholder="Código ou nome (ex.: FSC5002, Cálculo)"
        value={busca}
        onChange={(e) => onBusca(e.target.value)}
        aria-label="Buscar matéria por código ou nome"
      />
      {buscaAtiva ? (
        <ResultadosBusca busca={busca} resultados={resultados} jaNaGrade={jaNaGrade} onEscolher={onEscolher} estatica />
      ) : (
        <>
          <p className={s.dica}>Digite pelo menos 2 letras. Ou deixe o site escolher pelo seu histórico:</p>
          <button type="button" className={s.sugerir} onClick={onSugerir} data-sugerir-materias>
            ✨ Sugerir matérias
          </button>
        </>
      )}
    </Folha>
  );
}

// Os três botões embaixo da lista (rascunho)
export function AcoesGrade({ onMateria, onCompromisso, onHorarios, preferencias }) {
  return (
    <div className={s.acoes} data-acoes-grade>
      <button type="button" className={s.acao} onClick={onMateria} data-mais-materia>
        + Matéria
      </button>
      <button type="button" className={s.acao} onClick={(e) => onCompromisso(e.currentTarget)}>
        + Compromisso
      </button>
      <button type="button" className={s.acao} onClick={onHorarios} data-botao-horarios aria-label={`Preferências de horário${preferencias ? ` (${preferencias} marcadas)` : ""}`}>
        Horários{preferencias > 0 ? ` · ${preferencias}` : ""}
      </button>
    </div>
  );
}

// Espaço no fim da página para o rodapé fixo não cobrir nada
export const EspacoRodape = () => <div className={s.espacoRodape} aria-hidden="true" />;

// O aviso de conflito fixo no rodapé, com "Resolver" (no lugar da barra laranja de cima)
export function RodapeConflito({ analise, onResolver, ehCompromisso = () => false }) {
  const n = analise.grupos.length;
  const membros = [...new Set(analise.grupos.flatMap((g) => g.membros))];
  const detalhe = n === 1 && analise.resumo.length === 1 ? analise.resumo[0] : `entre ${quem(membros, ehCompromisso)}`;
  return (
    <div className={s.rodapeConflito} role="status" data-rodape-conflito>
      <span className={s.rodapeTexto}>
        <strong>
          {n} {plural(n, "conflito", "conflitos")} de horário
        </strong>
        <span className={s.rodapeDetalhe}>{detalhe}</span>
      </span>
      <button type="button" className={s.resolver} onClick={onResolver}>
        Resolver
      </button>
    </div>
  );
}
