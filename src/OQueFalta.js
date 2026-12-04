// OQueFalta.js — "o que falta para se formar" na tela:
// - FaixaFalta: faixa fina embaixo das abas, em todas as abas (opção C do
//   rascunho de 04/12; em teste), que abre um painel com o resumo. No celular
//   o painel sobe de baixo; no PC abre embaixo da faixa, à direita.
// - ResumoFalta: o resumo em si (painel da faixa e seção do Relatório).
// - FaltaPorFase: lista das obrigatórias que faltam, por fase (Relatório).
// A conta fica em falta.js; as linhas, em linhasResumo.
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "./OQueFalta.module.css";
import { textoFaixa } from "./falta";

export function ResumoFalta({ falta, linhas, esp, semestres, onIr }) {
  return (
    <div className={s.resumo}>
      <div className={s.barra} role="img" aria-label={`${falta.pct}% do curso feito`}>
        <div className={s.barraFeita} style={{ width: `${falta.pct}%` }} />
      </div>
      <span className={s.pct}>{falta.pct}% do curso feito</span>
      <ul className={s.linhas}>
        {linhas.map((l) => {
          const conteudo = (
            <>
              <span>
                <strong className={l.feito ? s.tituloFeito : undefined}>{l.titulo}</strong>
                <span className={s.detalhe}> · {l.detalhe}</span>
              </span>
              {onIr && <span aria-hidden="true" className={s.seta}>›</span>}
            </>
          );
          return (
            <li key={l.chave}>
              {onIr ? (
                <button type="button" className={s.linhaBotao} onClick={() => onIr(l.destino)} data-linha-falta={l.chave}>
                  {conteudo}
                </button>
              ) : (
                <span className={s.linha} data-linha-falta={l.chave}>
                  {conteudo}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {!falta.tudoCalculadoFeito && semestres > 0 && (
        <span className={s.previsao}>
          No ritmo de {esp} créditos por semestre: <strong>uns {semestres} {semestres === 1 ? "semestre" : "semestres"}</strong>.
        </span>
      )}
      <span className={s.nota}>
        Atividades complementares e extensão: o site não sabe as horas de cada uma. Confira no currículo do curso.
      </span>
    </div>
  );
}

export function FaltaPorFase({ falta }) {
  if (falta.obrigatorias.porFase.length === 0) return null;
  const n = falta.obrigatorias.faltam;
  return (
    <details className={s.detalhes} data-falta-por-fase>
      <summary className={s.resumoDetalhes}>
        Ver {n === 1 ? "a obrigatória que falta" : `as ${n} obrigatórias que faltam`}, por fase
      </summary>
      <div className={s.porFase}>
      {falta.obrigatorias.porFase.map((g) => (
        <div key={g.fase} className={s.fase}>
          <strong className={s.faseTitulo}>
            {g.fase}ª fase <span className={s.detalhe}>· {g.materias.length === 1 ? "falta 1" : `faltam ${g.materias.length}`}</span>
          </strong>
          <ul className={s.faseLista}>
            {g.materias.map((m) => (
              <li key={m.id}>
                <span className={s.codigo}>{m.id}</span> {m.nome} <span className={s.detalhe}>· {m.cred} cr</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      </div>
    </details>
  );
}

export function FaixaFalta({ falta, linhas, esp, semestres, mobile, onIr, onAbrir }) {
  const [aberto, setAberto] = useState(false);
  const raiz = useRef(null);
  // No PC, clicar fora fecha o painel
  useEffect(() => {
    if (!aberto || mobile) return;
    const fora = (e) => raiz.current && !raiz.current.contains(e.target) && setAberto(false);
    document.addEventListener("mousedown", fora);
    return () => document.removeEventListener("mousedown", fora);
  }, [aberto, mobile]);

  const alternar = () => {
    if (!aberto && onAbrir) onAbrir();
    setAberto(!aberto);
  };
  const ir = (destino) => {
    setAberto(false);
    onIr(destino);
  };
  const painel = (
    <section id="painel-falta" role="dialog" aria-labelledby="painel-falta-titulo" className={mobile ? s.folha : s.painel} data-painel-falta>
      {mobile && <span className={s.alca} aria-hidden="true" />}
      <div className={s.painelTopo}>
        <h2 id="painel-falta-titulo" className={s.painelTitulo}>
          Para se formar, falta
        </h2>
        <button type="button" className={s.fechar} onClick={() => setAberto(false)} aria-label="Fechar">
          ×
        </button>
      </div>
      <ResumoFalta falta={falta} linhas={linhas} esp={esp} semestres={semestres} onIr={ir} />
    </section>
  );

  return (
    <div className={s.faixaRaiz} ref={raiz} data-faixa-falta>
      <button type="button" className={s.faixa} aria-expanded={aberto} aria-controls="painel-falta" onClick={alternar}>
        <span className={s.faixaTexto}>
          {!falta.tudoCalculadoFeito && <span className={s.faixaRotulo}>Falta para se formar: </span>}
          {textoFaixa(falta)}
        </span>
        <span className={s.faixaAcao}>
          {aberto ? "Fechar" : "Ver detalhes"} <span aria-hidden="true">{aberto ? "▲" : "›"}</span>
        </span>
      </button>
      {aberto && !mobile && painel}
      {/* No celular a folha vai para o <body>: dentro do cabeçalho fixo ela
          ficaria atrás da legenda do rodapé (z-index de outro contexto) */}
      {aberto && mobile && createPortal(
        <>
          <div className={s.fundo} onClick={() => setAberto(false)} aria-hidden="true" />
          {painel}
        </>,
        document.body
      )}
    </div>
  );
}
