// --- ARQUIVO: src/useRastreio.js ---
// Hook que liga um valor do React a um evento de "parou de mexer" (#25).
import { useEffect, useRef } from "react";
import { rastreio } from "./rastreio";

// Agenda `evento` quando o conteúdo (`chave`, em texto) muda por ação da
// pessoa e para de mudar.
// - Comparação por conteúdo, não por referência: desmarcar no Histórico recria
//   a lista do plano mesmo sem mudar nada nela, e isso não é "mexer no plano".
// - Conteúdo igual ao que já estava salvo no navegador não é ação (ou a ação
//   foi desfeita): cancela o agendado. Também protege do efeito duplo do StrictMode.
// - `montarProps()` devolve as propriedades do evento, ou null para cancelar
//   (ex.: a pessoa desmarcou tudo).
export function useEventoAoParar(evento, chave, montarProps) {
  const inicial = useRef(chave);
  const montar = useRef(montarProps);
  montar.current = montarProps;

  useEffect(() => {
    const props = chave === inicial.current ? null : montar.current();
    if (props) rastreio.registrarQuandoParar(evento, props);
    else rastreio.descartar(evento);
  }, [evento, chave]);
}
