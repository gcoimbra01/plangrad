// PreferenciasHorario.js — preferências de horário na aba Grade (12/12/2026,
// rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seções 4C e 6).
// Lógica em src/preferencias.js (nome diferente de propósito: no Windows,
// arquivos que só mudam a maiúscula colidem).
//
// - BotaoPreferencias: "Preferências de horário · 2", ao lado de "+ Compromisso".
// - JanelaPreferencias: janela no PC, folha que sobe no celular (portal no
//   <body>); as quatro de marcar, os horários que o aluno prefere evitar
//   (tocar edita), "+ Outro horário que prefiro evitar", o quadro azul com
//   quantas combinações respeitam e "Pronto". Esc, "Pronto" e tocar fora fecham.
// - LinhaPreferencias: a linha embaixo de "‹ 1 / 48 combinações ›".
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import c from "./CompromissosGrade.module.css";
import s from "./PreferenciasHorario.module.css";
import { OPCOES } from "./preferencias";

const Relogio = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const Lapis = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
  </svg>
);

export function BotaoPreferencias({ ativas, onAbrir }) {
  return (
    <button type="button" className={`${s.botao} ${ativas > 0 ? s.botaoLigado : ""}`} onClick={(e) => onAbrir(e.currentTarget)} data-botao-preferencias>
      <Relogio />
      Preferências de horário{ativas > 0 ? ` · ${ativas}` : ""}
    </button>
  );
}

export function JanelaPreferencias({ prefs, nomesEvitar, textosEvitar, resumo, compacta, onMudar, onNovoEvitar, onEditarEvitar, onFechar }) {
  const fechar = useRef(onFechar);
  fechar.current = onFechar;
  const primeiro = useRef(null);

  // Só ao abrir: foco na primeira opção, Esc fecha; ao fechar, o foco volta para quem abriu
  useEffect(() => {
    const anterior = document.activeElement;
    if (primeiro.current) primeiro.current.focus();
    const tecla = (e) => {
      if (e.key === "Escape") fechar.current();
    };
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("keydown", tecla);
      if (anterior && anterior.focus && document.contains(anterior)) anterior.focus();
    };
  }, []);

  return createPortal(
    <div className={`${c.fundo} ${compacta ? c.fundoCompacto : ""}`} onMouseDown={(e) => e.target === e.currentTarget && onFechar()}>
      <div className={`${c.janela} ${compacta ? c.folha : ""} ${s.janela}`} role="dialog" aria-modal="true" aria-labelledby="titulo-preferencias" data-janela-preferencias>
        <h2 id="titulo-preferencias" className={c.titulo}>
          Preferências de horário
        </h2>
        <p className={s.intro}>Não tiram nenhuma turma: só põem primeiro as combinações que você prefere. Valem para todos os semestres.</p>
        <div className={s.opcoes}>
          {OPCOES.map((o, i) => (
            <label key={o.chave} className={s.opcao}>
              <input ref={i === 0 ? primeiro : undefined} type="checkbox" checked={Boolean(prefs[o.chave])} onChange={(e) => onMudar(o.chave, e.target.checked)} data-pref={o.chave} />
              <span className={s.textos}>
                <span className={s.tituloOpcao}>{o.titulo}</span>
                <span className={s.nota}>{o.nota}</span>
              </span>
            </label>
          ))}
        </div>
        <div className={s.evitar}>
          {(prefs.evitar || []).map((e) => (
            <button key={e.id} type="button" className={s.etiquetaEvitar} onClick={(ev) => onEditarEvitar(e.id, ev.currentTarget)} data-evitar={e.id} aria-label={`Editar o horário que prefere evitar: ${nomesEvitar[e.id]}`}>
              <strong>{nomesEvitar[e.id]}</strong>
              <span className={s.quando}>· {textosEvitar[e.id]}</span>
              <span className={s.espaco} />
              <Lapis />
            </button>
          ))}
          <button type="button" className={s.novoEvitar} onClick={(ev) => onNovoEvitar(ev.currentTarget)} data-novo-evitar>
            + Outro horário que prefiro evitar
          </button>
        </div>
        {resumo && (
          <p className={s.resumo} data-resumo-preferencias>
            {resumo}
          </p>
        )}
        <div className={c.botoes}>
          <span className={c.espaco} />
          <button type="button" className={c.salvar} onClick={onFechar}>
            Pronto
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function LinhaPreferencias({ linha }) {
  if (!linha) return null;
  return (
    <div className={s.linha} data-linha-preferencias={linha.tom}>
      <p className={linha.tom === "ok" ? s.linhaOk : s.linhaAviso}>
        {linha.tom === "ok" ? "✓ " : ""}
        {linha.texto}
      </p>
      {linha.nota && <p className={s.linhaNota}>{linha.nota}</p>}
    </div>
  );
}
