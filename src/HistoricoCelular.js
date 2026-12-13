// HistoricoCelular.js — o Histórico no celular, uma fase por vez (revisão do
// celular, etapa 3, 13/12/2026; opção B do rascunho
// https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr, aprovada pelo Gabriel em
// 12/12). Só no celular: o PC continua com as colunas por fase.
//
// Evidência: no Histórico em sanfona, quem tem o curso salteado abre e fecha
// fases o tempo todo, e cada fase aberta empurra as outras para baixo.
//
// Escolhas do Gabriel (13/12) para o que o rascunho não mostrava:
// - abre na primeira fase que ainda tem matéria para marcar;
// - as fases já todas marcadas ficam escondidas num botão "1ª–4ª ✓", como no
//   Planejar (tocar mostra uma por uma);
// - deslizar troca de fase só com um gesto bem horizontal e longe da borda da
//   tela (deslizar da borda volta a página no navegador do celular), e no fim
//   da fase há "‹ 3ª fase" / "5ª fase ›".
import { useEffect, useRef, useState } from "react";
import { rotuloFeitas } from "./PlanejarCelular";
import s from "./HistoricoCelular.module.css";

// Gesto de deslizar: quanto andar e quão horizontal precisa ser
const DESLIZE_MIN = 60; // px
const DESLIZE_RAZAO = 2; // |dx| > 2 × |dy|
const BORDA = 28; // px: começar perto da borda é o "voltar" do navegador

const completa = (f) => f.total > 0 && f.feitas === f.total;

export default function HistoricoCelular({ fases, renderCartoes, renderMarcar }) {
  // fases: [{ fase, mats, feitas, total }]
  // A fase da tela só muda pelo aluno (não pula sozinha ao terminar de marcar)
  const [atual, setAtual] = useState(() => {
    const pendente = fases.find((f) => !completa(f));
    return pendente ? pendente.fase : fases.length ? fases[fases.length - 1].fase : null;
  });
  const [verFeitas, setVerFeitas] = useState(false);
  const raizRef = useRef(null);
  const fileiraRef = useRef(null);
  const toqueRef = useRef(null);
  const trocouRef = useRef(false);

  const doAtual = fases.find((f) => f.fase === atual) || fases[0];
  const completas = fases.filter(completa).map((f) => f.fase);
  // Os botões e a ordem do deslizar: as fases por marcar, a da tela e, com
  // "1ª–4ª ✓" aberto, as já marcadas
  const navegaveis = fases.filter((f) => !completa(f) || f.fase === doAtual?.fase || verFeitas);
  const i = navegaveis.findIndex((f) => f.fase === doAtual?.fase);
  const anterior = i > 0 ? navegaveis[i - 1] : null;
  const proxima = i >= 0 && i < navegaveis.length - 1 ? navegaveis[i + 1] : null;

  const irPara = (fase) => {
    if (fase == null || fase === doAtual?.fase) return;
    trocouRef.current = true;
    setAtual(fase);
  };

  // Trocou de fase: o botão da fase aparece na fileira e, se o topo da fase
  // ficou para cima (veio do "5ª fase ›" lá embaixo), a tela volta até ele
  useEffect(() => {
    const fileira = fileiraRef.current;
    const chip = fileira && fileira.querySelector(`[data-chip-fase-hist="${atual}"]`);
    if (chip && typeof fileira.scrollTo === "function") {
      fileira.scrollTo({ left: Math.max(0, chip.offsetLeft - fileira.clientWidth / 2 + chip.offsetWidth / 2), behavior: "smooth" });
    }
    if (!trocouRef.current) return;
    trocouRef.current = false;
    const raiz = raizRef.current;
    if (!raiz || typeof window.scrollBy !== "function") return;
    const cab = document.querySelector("[data-cabecalho-fixo]");
    const limite = cab ? cab.getBoundingClientRect().bottom : 0;
    const topo = raiz.getBoundingClientRect().top;
    if (topo < limite) {
      try {
        window.scrollBy({ top: topo - limite - 8, behavior: "smooth" });
      } catch {
        /* navegador sem scrollBy suave: deixa como está */
      }
    }
  }, [atual]);

  if (!doAtual) return null;

  const inicioToque = (e) => {
    const t = e.touches && e.touches[0];
    if (!t || e.touches.length > 1) {
      toqueRef.current = null;
      return;
    }
    const largura = window.innerWidth || 0;
    if (t.clientX < BORDA || (largura && t.clientX > largura - BORDA)) {
      toqueRef.current = null;
      return;
    }
    toqueRef.current = { x: t.clientX, y: t.clientY };
  };
  const fimToque = (e) => {
    const ini = toqueRef.current;
    toqueRef.current = null;
    const t = e.changedTouches && e.changedTouches[0];
    if (!ini || !t) return;
    const dx = t.clientX - ini.x;
    const dy = t.clientY - ini.y;
    if (Math.abs(dx) < DESLIZE_MIN || Math.abs(dx) <= DESLIZE_RAZAO * Math.abs(dy)) return;
    if (dx < 0 && proxima) irPara(proxima.fase);
    else if (dx > 0 && anterior) irPara(anterior.fase);
  };

  const feita = completa(doAtual);
  return (
    <div className={s.raiz} ref={raizRef} data-historico-celular>
      <nav className={s.fileira} aria-label="Escolher a fase" ref={fileiraRef} data-fileira-fases-hist>
        {completas.length > 0 && (
          <button
            type="button"
            className={verFeitas ? `${s.chip} ${s.chipFeitas} ${s.chipAberto}` : `${s.chip} ${s.chipFeitas}`}
            onClick={() => setVerFeitas((v) => !v)}
            aria-pressed={verFeitas}
            aria-label={verFeitas ? "Esconder as fases que você já marcou inteiras" : "Mostrar as fases que você já marcou inteiras"}
            data-chip-feitas-hist
          >
            {rotuloFeitas(completas)}
          </button>
        )}
        {navegaveis.map((f) => {
          const ativa = f.fase === doAtual.fase;
          const cls = [s.chip, ativa ? s.chipAtivo : "", completa(f) && !ativa ? s.chipCompleta : ""].join(" ").trim();
          return (
            <button
              key={f.fase}
              type="button"
              className={cls}
              onClick={() => irPara(f.fase)}
              aria-current={ativa ? "true" : undefined}
              aria-label={`${f.fase}ª fase, ${f.feitas} de ${f.total} marcadas`}
              data-chip-fase-hist={f.fase}
            >
              {f.fase}ª{" "}
              <span className={s.conta}>{completa(f) ? "✓" : `${f.feitas}/${f.total}`}</span>
            </button>
          );
        })}
      </nav>

      <section
        className={s.fase}
        onTouchStart={inicioToque}
        onTouchEnd={fimToque}
        onTouchCancel={() => (toqueRef.current = null)}
        aria-label={`${doAtual.fase}ª fase`}
        data-fase-hist={doAtual.fase}
      >
        <h3 className={s.titulo}>
          {doAtual.fase}ª fase{" "}
          <span className={feita ? `${s.resumo} ${s.resumoOk}` : s.resumo}>
            · {feita ? "todas marcadas ✓" : `${doAtual.feitas} de ${doAtual.total} marcadas`}
          </span>
        </h3>
        {renderMarcar && <div className={s.marcar}>{renderMarcar(doAtual)}</div>}
        <div className={s.grade}>{renderCartoes(doAtual.mats)}</div>
      </section>

      {(anterior || proxima) && (
        <div className={s.navegar}>
          {anterior ? (
            <button type="button" className={s.navBotao} onClick={() => irPara(anterior.fase)} data-nav-fase="anterior">
              ‹ {anterior.fase}ª fase
            </button>
          ) : (
            <span />
          )}
          {proxima && (
            <button
              type="button"
              className={feita ? `${s.navBotao} ${s.navProxima}` : s.navBotao}
              onClick={() => irPara(proxima.fase)}
              data-nav-fase="proxima"
            >
              {proxima.fase}ª fase ›
            </button>
          )}
        </div>
      )}
    </div>
  );
}
