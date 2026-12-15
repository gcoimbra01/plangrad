// SeletorHora.js — seletor de horário de rolagem, em 24 h, com os minutos de
// 5 em 5 (15/12/2026, rascunho https://claude.ai/artifact/95PoSoRNtoAaFMF9NQACga,
// opção A do Gabriel). Usado pelo FormCompromisso (compromisso e "horário que
// prefiro evitar").
//
// Duas colunas (hora e minutos) que se arrastam com o mouse ou o dedo: seguem
// o movimento, continuam deslizando num "peteleco" e param encaixadas num
// número. A rodinha do mouse, as setas ▲▼, o teclado (↑ ↓) e tocar num número
// também andam, com a mesma animação. ✓ confirma; × cancela.
//
// Minutos de 5 em 5 e não de 15: com 15 não dava para marcar 08:20, 11:50 ou
// 17:10, que são horários da UFSC.
import { useEffect, useRef, useState } from "react";
import s from "./SeletorHora.module.css";

const ALT = 40; // altura de um número (px)
const VISIVEIS = 7; // números à mostra em cada coluna (o do meio é o escolhido)
const MEIO = Math.floor(VISIVEIS / 2) * ALT;
const p2 = (n) => String(n).padStart(2, "0");
const mod = (a, n) => ((a % n) + n) % n;

export const HORAS = Array.from({ length: 24 }, (_, i) => i);
export const MINUTOS = Array.from({ length: 12 }, (_, i) => i * 5);

// Uma coluna. valores: a lista (circular); indice: o escolhido; onIndice(i)
function Coluna({ rotulo, valores, indice, onIndice, onConfirmar, focoInicial = false }) {
  const n = valores.length;
  // off: deslocamento na tela (px); anim: com transição; ms: duração
  const [mov, setMov] = useState({ off: 0, anim: false, ms: 200 });
  const arrasto = useRef(null);
  const raiz = useRef(null);
  const espera = useRef(null);

  useEffect(() => {
    if (focoInicial && raiz.current) raiz.current.focus();
    return () => clearTimeout(espera.current);
  }, [focoInicial]);

  // Anda k posições a partir de um deslocamento já na tela e anima até o centro
  const andar = (k, offAtual = 0, ms = 200) => {
    if (k !== 0) onIndice((i) => mod(i + k, n));
    setMov({ off: offAtual + k * ALT, anim: false, ms });
    clearTimeout(espera.current);
    espera.current = setTimeout(() => setMov({ off: 0, anim: true, ms }), 20);
  };

  const baixo = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    try {
      el.setPointerCapture(e.pointerId);
    } catch (x) {
      // navegador sem captura: o arrasto funciona enquanto o dedo estiver em cima
    }
    clearTimeout(espera.current);
    arrasto.current = { y0: e.clientY, escala: r.height ? r.height / (VISIVEIS * ALT) : 1, topo: r.top, ultY: e.clientY, ultT: Date.now(), vel: 0, moveu: false, off0: mov.off };
    setMov((m) => ({ ...m, anim: false }));
  };
  const mover = (e) => {
    const a = arrasto.current;
    if (!a) return;
    const off = a.off0 + (e.clientY - a.y0) / a.escala;
    if (Math.abs(off - a.off0) > 4) a.moveu = true;
    const agora = Date.now();
    const dt = Math.max(1, agora - a.ultT);
    a.vel = 0.7 * a.vel + (0.3 * (e.clientY - a.ultY)) / a.escala / dt;
    a.ultY = e.clientY;
    a.ultT = agora;
    setMov({ off, anim: false, ms: 200 });
  };
  const soltar = (e) => {
    const a = arrasto.current;
    if (!a) return;
    arrasto.current = null;
    if (!a.moveu) {
      // toque: desliza até o número tocado
      const y = (e.clientY - a.topo) / a.escala;
      const k = Math.round((y - MEIO - ALT / 2) / ALT);
      if (k !== 0 && Math.abs(k) <= Math.floor(VISIVEIS / 2)) andar(k, a.off0, 220);
      else andar(0, a.off0, 150);
      return;
    }
    const off = a.off0 + (e.clientY - a.y0) / a.escala;
    // Peteleco: continua um pouco na velocidade do dedo (limitada a 3 px/ms, até 12 números)
    const vel = Math.max(-3, Math.min(3, a.vel));
    const inercia = Date.now() - a.ultT < 80 ? vel * 160 : 0;
    const k = Math.max(-12, Math.min(12, -Math.round((off + inercia) / ALT)));
    andar(k, off, Math.min(520, 180 + Math.abs(k) * 50));
  };
  // Rodinha: ouvinte nativo, não passivo, para a janela de fora não rolar junto
  const andarRef = useRef(andar);
  andarRef.current = andar;
  useEffect(() => {
    const el = raiz.current;
    if (!el) return undefined;
    const roda = (e) => {
      e.preventDefault();
      andarRef.current(e.deltaY > 0 ? 1 : -1, 0, 160);
    };
    el.addEventListener("wheel", roda, { passive: false });
    return () => el.removeEventListener("wheel", roda);
  }, []);
  const tecla = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      andar(1, 0, 160);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      andar(-1, 0, 160);
    } else if (e.key === "Enter") {
      e.preventDefault();
      onConfirmar();
    }
  };

  const meia = Math.floor(VISIVEIS / 2) + 2;
  const itens = [];
  for (let o = -meia; o <= meia; o++) {
    const v = valores[mod(indice + o, n)];
    const y = o * ALT + mov.off;
    itens.push(
      <span
        key={o}
        className={`${s.item} ${Math.abs(y) < ALT / 2 ? s.itemMeio : Math.abs(y) > 2.5 * ALT ? s.itemLonge : ""}`}
        style={{ top: MEIO + o * ALT }}
        aria-hidden="true"
      >
        {p2(v)}
      </span>
    );
  }

  return (
    <div className={s.coluna}>
      <button type="button" className={s.seta} aria-label={`${rotulo}: anterior`} onClick={() => andar(-1, 0, 180)}>
        ▲
      </button>
      <div
        ref={raiz}
        className={s.janela}
        role="spinbutton"
        tabIndex={0}
        aria-label={rotulo}
        aria-valuenow={valores[indice]}
        aria-valuetext={p2(valores[indice])}
        data-coluna-hora={rotulo}
        onPointerDown={baixo}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        onKeyDown={tecla}
      >
        <span className={s.faixa} aria-hidden="true" />
        <span
          className={s.trilho}
          style={{ transform: `translateY(${mov.off}px)`, transition: mov.anim ? `transform ${mov.ms}ms cubic-bezier(0.2, 0.8, 0.3, 1)` : "none" }}
        >
          {itens}
        </span>
        <span className={s.esmaeceCima} aria-hidden="true" />
        <span className={s.esmaeceBaixo} aria-hidden="true" />
      </div>
      <button type="button" className={s.seta} aria-label={`${rotulo}: próximo`} onClick={() => andar(1, 0, 180)}>
        ▼
      </button>
    </div>
  );
}

// valor: "HHMM". onConfirmar("HHMM"); onCancelar()
export default function SeletorHora({ rotulo, valor, onConfirmar, onCancelar }) {
  const h0 = Number(valor.slice(0, 2));
  const m0 = Number(valor.slice(2));
  // Horário antigo fora dos 5 em 5 (não deveria existir): vai para o mais perto abaixo
  const [ih, setIh] = useState(Math.min(23, Math.max(0, h0)));
  const [im, setIm] = useState(Math.max(0, Math.min(11, Math.floor(m0 / 5))));
  const confirmar = () => onConfirmar(`${p2(HORAS[ih])}${p2(MINUTOS[im])}`);
  return (
    <div className={s.seletor} role="group" aria-label={rotulo} data-seletor-hora>
      <div className={s.colunas}>
        <Coluna rotulo="Hora" valores={HORAS} indice={ih} onIndice={setIh} onConfirmar={confirmar} focoInicial />
        <Coluna rotulo="Minutos" valores={MINUTOS} indice={im} onIndice={setIm} onConfirmar={confirmar} />
      </div>
      <div className={s.acoes}>
        <button type="button" className={s.confirmar} aria-label="Confirmar o horário" onClick={confirmar} data-confirmar-hora>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </button>
        <button type="button" className={s.cancelar} aria-label="Cancelar" onClick={onCancelar} data-cancelar-hora>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
