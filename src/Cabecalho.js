// --- ARQUIVO: src/Cabecalho.js ---
// Título do curso e abas do site. Sem curso escolhido, as abas 1 a 4 ficam
// travadas: ninguém marca o histórico no curso errado sem perceber.
import React from "react";
import s from "./Cabecalho.module.css";

export const ABAS = [
  ["detalhes", "0. Início", "#1e3a8a"],
  ["historico", "1. Histórico", "#374151"],
  ["planejamento", "2. Planejar", "#db2777"],
  ["grade", "3. Grade", "#059669"],
  ["relatorio", "4. Relatório", "#1e3a8a"],
];

export default function Cabecalho({ titulo, subtitulo, mode, onAba, habilitado = true }) {
  return (
    <div className={s.cabecalho}>
      <h1 className={s.titulo}>
        {titulo}
        {subtitulo && <span className={s.subtitulo}> · {subtitulo}</span>}
      </h1>
      <nav className={s.abas} aria-label="Abas">
        {ABAS.map(([m, rotulo, cor], i) => {
          const ativa = mode === m;
          const travada = !habilitado && m !== "detalhes";
          return (
            <React.Fragment key={m}>
              {i > 0 && (
                <span className={s.seta} aria-hidden="true">
                  ›
                </span>
              )}
              <button
                type="button"
                className={ativa ? `${s.aba} ${s.ativa}` : s.aba}
                onClick={() => onAba(m)}
                disabled={travada}
                title={travada ? "Escolha o seu curso primeiro" : undefined}
                aria-current={ativa ? "page" : undefined}
                // a cor de cada aba vem da tabela ABAS; o CSS só a lê (var)
                style={{ "--cor-aba": cor }}
              >
                {rotulo}
              </button>
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
}
