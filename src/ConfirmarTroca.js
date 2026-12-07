// --- ARQUIVO: src/ConfirmarTroca.js ---
// Janela "Trocar de matéria?" do modo "só os conflitos" da Grade (07/12/2026;
// rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, "Ver a troca").
// Janela no PC, folha que sobe no celular, num portal no <body> (como o
// formulário do compromisso). Esc, Cancelar e tocar fora fecham; ao fechar, o
// foco volta para quem abriu. Nada muda sem "Trocar".
// A lógica de quem sai e quem entra fica em src/trocarMateria.js.
import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { textoCreditosTroca, textoTurmasEntrada } from "./trocarMateria";
import s from "./ConfirmarTroca.module.css";

export function ConfirmarTroca({ troca, nomeDe = (c) => c, compacta, onConfirmar, onFechar }) {
  const caixa = useRef(null);
  const fechar = useRef(onFechar);
  fechar.current = onFechar;

  // Só ao abrir: foco na janela, Esc fecha; ao fechar, o foco volta
  useEffect(() => {
    const anterior = document.activeElement;
    if (caixa.current) caixa.current.focus();
    const tecla = (e) => {
      if (e.key === "Escape") fechar.current();
    };
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("keydown", tecla);
      if (anterior && anterior.focus && document.contains(anterior)) anterior.focus();
    };
  }, []);

  const variasSaem = troca.saem.length > 1;
  return createPortal(
    <div className={`${s.fundo} ${compacta ? s.fundoCompacto : ""}`} onMouseDown={(e) => e.target === e.currentTarget && onFechar()}>
      <div
        ref={caixa}
        tabIndex={-1}
        className={`${s.janela} ${compacta ? s.folha : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-troca"
        data-confirmar-troca={compacta ? "folha" : "janela"}
      >
        <h2 id="titulo-troca" className={s.titulo}>
          Trocar de matéria?
        </h2>
        <div className={s.caixaSai} data-troca-sai>
          <span className={s.rotulo}>Sai do seu plano</span>
          {troca.saem.map((x) => (
            <span key={x.codigo} className={s.materia}>
              <strong>{x.codigo}</strong> · {nomeDe(x.codigo)} · {x.cred} cr
            </span>
          ))}
          <span className={s.nota}>{variasSaem ? "Ficam" : "Fica"} para outro semestre.</span>
        </div>
        <div className={s.caixaEntra} data-troca-entra>
          <span className={s.rotulo}>Entra no plano</span>
          {troca.entram.map((e) => (
            <span key={e.id} className={s.item}>
              <span className={s.materia}>
                <strong>{e.id}</strong> · {nomeDe(e.id)} · {e.cred} cr
              </span>
              {textoTurmasEntrada(e) && <span className={s.nota}>{textoTurmasEntrada(e)}</span>}
            </span>
          ))}
        </div>
        <p className={s.creditos} data-troca-creditos>
          {textoCreditosTroca(troca)}
        </p>
        <div className={s.botoes}>
          <button type="button" className={s.cancelar} onClick={onFechar}>
            Cancelar
          </button>
          <button type="button" className={s.trocar} onClick={onConfirmar} data-confirmar>
            Trocar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
