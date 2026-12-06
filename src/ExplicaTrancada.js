// Planejar: o selo de horas do cartão ("Faltam 146h de curso" + barrinha) e a
// explicação de uma matéria trancada (folha que sobe no celular, janelinha ao
// lado do cartão no PC). A conta vem de src/porQueTrancada.js.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "./ExplicaTrancada.module.css";
import { textoSelo } from "./porQueTrancada";

function Relogio() {
  return (
    <svg className={s.relogio} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2.5M9 2h6" />
    </svg>
  );
}

// Barra de horas: quanto o aluno já tem do que a matéria pede
function Barra({ tem, pede, classe }) {
  const pct = pede > 0 ? Math.max(0, Math.min(100, (tem / pede) * 100)) : 0;
  return (
    <span className={classe} aria-hidden="true">
      <span style={{ width: `${pct}%` }} />
    </span>
  );
}

export function SeloHoras({ falta, pede }) {
  return (
    <span className={s.selo} title={`Pede ${pede}h de curso. Você tem ${pede - falta}h.`} data-selo-horas>
      <span className={s.seloTexto}>
        <Relogio />
        {textoSelo(falta)}
      </span>
      <Barra tem={pede - falta} pede={pede} classe={s.seloBarra} />
    </span>
  );
}

const nomeDe = (m) => (m.nome ? `${m.id} · ${m.nome}` : m.id);

function Conteudo({ materia, info, mobile, idTitulo, onFechar }) {
  const { horas, faltam, outrosCaminhos } = info;
  const todasNoPlano = faltam.length > 0 && faltam.every((m) => m.noPlano);
  return (
    <>
      <div className={s.topo}>
        <div className={s.cabeca}>
          <strong className={s.codigo}>
            {materia.id}
            {materia.fase > 0 ? ` · ${materia.fase}ª fase` : " · optativa"}
          </strong>
          <h2 id={idTitulo} className={s.nome}>
            {materia.nome}
          </h2>
        </div>
        <button type="button" className={s.fechar} onClick={onFechar} aria-label="Fechar a explicação">
          ×
        </button>
      </div>
      <strong className={s.titulo}>Ainda não dá para cursar</strong>

      {horas && (
        <div className={s.bloco} data-explica-horas>
          <span>
            Ela pede <strong>{horas.pede}h de curso</strong>. Você tem <strong>{horas.tem}h</strong>.
          </span>
          <Barra tem={horas.tem} pede={horas.pede} classe={s.barra} />
          <span className={s.legendaBarra}>
            <span>{horas.tem}h</span>
            <span>faltam {horas.falta}h</span>
            <span>{horas.pede}h</span>
          </span>
          {horas.liberaComPlano && (
            <p className={s.destaque}>Com as matérias do seu plano ({horas.horasPlano}h), ela libera no semestre seguinte.</p>
          )}
          <p className={s.nota}>Contam todas as matérias que você marcou no Histórico, inclusive optativas e matérias de outros cursos.</p>
        </div>
      )}

      {faltam.length > 0 && (
        <div className={s.bloco} data-explica-materias>
          <strong>Falta fazer antes:</strong>
          <ul className={s.lista}>
            {faltam.map((m) => (
              <li key={m.id}>
                {nomeDe(m)}
                {m.fase > 0 ? ` (${m.fase}ª fase)` : ""}
                {m.noPlano && !todasNoPlano && <span className={s.noPlano}> · no seu plano</span>}
              </li>
            ))}
          </ul>
          {todasNoPlano && (
            <p className={s.destaque}>
              {faltam.length === 1 ? "Ela está no seu plano" : `As ${faltam.length === 2 ? "duas" : faltam.length} estão no seu plano`}: depois deste
              semestre, ela libera.
            </p>
          )}
          {outrosCaminhos > 0 && <p className={s.nota}>O currículo aceita outro caminho de pré-requisitos; este é o mais curto para você.</p>}
        </div>
      )}

      {mobile && (
        <button type="button" className={s.entendi} onClick={onFechar}>
          Entendi
        </button>
      )}
    </>
  );
}

// ancora: o retângulo do cartão clicado (PC). A janelinha fica à direita dele
// (ou à esquerda, se não couber) e fecha com Esc, clique fora, rolagem ou ×.
export function ExplicaTrancada({ materia, info, mobile, ancora, onFechar }) {
  const caixa = useRef(null);
  const fechar = useRef(onFechar);
  fechar.current = onFechar;
  const [pos, setPos] = useState(null);
  const idTitulo = `trancada-${materia.id}`;

  useEffect(() => {
    const el = caixa.current;
    if (el) el.focus();
    const tecla = (e) => e.key === "Escape" && fechar.current();
    document.addEventListener("keydown", tecla);
    let fora = null;
    let rolou = null;
    if (!mobile) {
      fora = (e) => {
        if (caixa.current && !caixa.current.contains(e.target)) fechar.current();
      };
      rolou = (e) => {
        if (caixa.current && caixa.current.contains(e.target)) return;
        fechar.current();
      };
      // No próximo ciclo: o clique que abriu não pode fechar
      setTimeout(() => document.addEventListener("mousedown", fora), 0);
      window.addEventListener("scroll", rolou, true);
      window.addEventListener("resize", rolou);
    }
    return () => {
      document.removeEventListener("keydown", tecla);
      if (fora) document.removeEventListener("mousedown", fora);
      if (rolou) {
        window.removeEventListener("scroll", rolou, true);
        window.removeEventListener("resize", rolou);
      }
    };
  }, [mobile, materia.id]);

  // PC: posiciona ao lado do cartão, sem sair da tela
  useLayoutEffect(() => {
    if (mobile || !ancora || !caixa.current) return;
    const larg = caixa.current.offsetWidth || 280;
    const alt = caixa.current.offsetHeight || 200;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    let left = ancora.right + 10;
    if (left + larg > vw - 8) left = ancora.left - larg - 10;
    left = Math.max(8, Math.min(left, vw - larg - 8));
    const top = Math.max(8, Math.min(ancora.top, vh - alt - 8));
    setPos({ left, top });
  }, [mobile, ancora, materia.id]);

  if (mobile)
    return createPortal(
      <>
        <div className={s.fundo} onClick={onFechar} aria-hidden="true" />
        <section ref={caixa} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={idTitulo} className={s.folha} data-explica-trancada>
          <span className={s.alca} aria-hidden="true" />
          <Conteudo materia={materia} info={info} mobile idTitulo={idTitulo} onFechar={onFechar} />
        </section>
      </>,
      document.body
    );

  return createPortal(
    <section
      ref={caixa}
      tabIndex={-1}
      role="dialog"
      aria-labelledby={idTitulo}
      className={s.janela}
      style={pos ? { left: pos.left, top: pos.top } : { left: -9999, top: 0 }}
      data-explica-trancada
    >
      <Conteudo materia={materia} info={info} idTitulo={idTitulo} onFechar={onFechar} />
    </section>,
    document.body
  );
}

