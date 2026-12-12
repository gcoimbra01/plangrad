// --- ARQUIVO: src/useMedia.js ---
// Hooks de responsividade: acompanham media queries do CSS via JavaScript.
//
// Por que JS e não @media no styles.css? O styling do app é todo inline
// (style={{...}}), que não suporta media queries — e as adaptações mobile são
// ESTRUTURAIS (accordion no lugar de colunas, botões ↑↓ no lugar de arraste),
// coisa que CSS puro não consegue fazer. O hook re-renderiza o componente
// quando a media query muda (ex: girar o celular ou redimensionar a janela).
import { useState, useEffect } from "react";

function useMediaQuery(query) {
  const [match, setMatch] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia(query).matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return; // ambientes de teste (jsdom) não têm matchMedia
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatch(e.matches);
    // addEventListener é o padrão atual; addListener é fallback p/ browsers antigos
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
    setMatch(mq.matches);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, [query]);

  return match;
}

// Tela estreita (celular / metade de tela). 760px cobre os celulares em
// retrato e paisagem sem capturar tablets deitados.
export const useIsMobile = () => useMediaQuery("(max-width: 760px)");

// Dispositivo de toque (dedo = ponteiro "grosso"). Diferente de tela pequena:
// um notebook com touchscreen é coarse+largo; um celular é coarse+estreito.
export const useIsTouch = () => useMediaQuery("(pointer: coarse)");

// Tela larga o bastante para pôr o conflito ao lado da grade (11/12/2026).
// Abaixo de ~1100 px a coluna do conflito ficava espremida e quebrava cada linha.
export const useIsLargo = () => useMediaQuery("(min-width: 1100px)");
