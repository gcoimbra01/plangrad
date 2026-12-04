// --- ARQUIVO: src/Cabecalho.js ---
// Ícone do site, título do curso e abas. Sem curso escolhido, as abas 1 a 4
// ficam travadas: ninguém marca o histórico no curso errado sem perceber.
import React from "react";
import s from "./Cabecalho.module.css";

export const ABAS = [
  ["detalhes", "0. Início", "#1e3a8a"],
  ["historico", "1. Histórico", "#374151"],
  ["planejamento", "2. Planejar", "#db2777"],
  ["grade", "3. Grade", "#059669"],
  ["relatorio", "4. Relatório", "#1e3a8a"],
];

// O "P de grade" do public/favicon.svg, desenhado aqui para aparecer na hora
// (sem pedir arquivo) e também no preview. Mudou o favicon? Mude aqui também.
const QUADRADOS = [
  [12, 6], [26, 6], [40, 6], [12, 20], [40, 20], [12, 34], [26, 34], [40, 34], [12, 48],
];
function Marca() {
  return (
    <svg className={s.marca} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#1e3a8a" />
      <rect x="26" y="48" width="12" height="12" rx="2.5" fill="#fff" fillOpacity=".16" />
      <rect x="40" y="48" width="12" height="12" rx="2.5" fill="#fff" fillOpacity=".16" />
      {QUADRADOS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="12" height="12" rx="2.5" fill="#fff" />
      ))}
      <rect x="26" y="20" width="12" height="12" rx="2.5" fill="#ec4899" />
    </svg>
  );
}

export default function Cabecalho({ titulo, subtitulo, mode, onAba, habilitado = true }) {
  return (
    <div className={s.cabecalho}>
      <div className={s.marcaTitulo}>
        <Marca />
        <h1 className={s.titulo}>
          {titulo}
          {subtitulo && <span className={s.subtitulo}> · {subtitulo}</span>}
        </h1>
      </div>
      <nav className={s.abas} aria-label="Abas">
        {ABAS.map(([m, rotulo, cor], i) => {
          const ativa = mode === m;
          // "1. Histórico": no celular, o número fica em cima e o nome embaixo
          // (o texto do botão continua "1. Histórico" para quem lê a tela)
          const [num, nome] = rotulo.split(". ");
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
                aria-label={rotulo}
                // a cor de cada aba vem da tabela ABAS; o CSS só a lê (var)
                style={{ "--cor-aba": cor }}
              >
                <span className={s.num}>{num}</span>
                <span className={s.ponto}>.</span> <span className={s.nome}>{nome}</span>
              </button>
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
}
