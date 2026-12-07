// --- ARQUIVO: src/ConflitoRelatorio.js ---
// O Relatório quando a grade tem conflito de horário (07/12/2026, opção B do
// Gabriel): a aba abre, mas o resumo da matrícula fica bloqueado com um aviso
// que diz qual é o conflito e leva direto à Grade, no modo "só os conflitos".
// "Gerar mesmo assim" existe porque o CAGR aceita pedir turmas que batem
// (Gabriel, 07/12): aí o resumo sai com as duas, e o choque fica em laranja.
// Antes (06/12), o Relatório tirava uma matéria sem pedir; isso saiu.
//
// - BloqueioConflito: no lugar do resumo (o "O que falta" continua embaixo)
// - AvisoConflitoGrade: no topo da grade do resumo gerado mesmo assim
import s from "./ConflitoRelatorio.module.css";

const ALERTA = (
  <svg className={s.icone} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

// "1 conflito de horário" / "2 conflitos de horário"
export const tituloConflitos = (n) => (n === 1 ? "1 conflito de horário" : `${n} conflitos de horário`);

// conflito: { total, resumo: ["EMC5110 × EMC5506 (sex 08:20)", …] } do snapshot da
// Grade; sem `resumo` (grade salva antes de 07/12), só o texto geral e sem
// "Gerar mesmo assim" (aquele snapshot não tem as matérias que ficaram de fora).
export function BloqueioConflito({ conflito, compacta, onResolver, onMesmoAssim }) {
  const resumo = conflito.resumo || [];
  return (
    <section className={s.bloqueio} data-relatorio-bloqueado>
      <div className={s.topo}>
        {ALERTA}
        <div className={s.texto}>
          <h3 className={s.titulo}>
            {resumo.length > 0 ? `Sua grade tem ${tituloConflitos(conflito.total || resumo.length)}` : "Sua grade tem conflito de horário"}
          </h3>
          {resumo.length > 0 && (
            <ul className={s.lista}>
              {resumo.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          )}
          <p className={s.explica}>Resolva na Grade para gerar o resumo da matrícula.</p>
        </div>
      </div>
      <div className={`${s.botoes} ${compacta ? s.botoesCompactos : ""}`}>
        <button type="button" className={s.resolver} onClick={onResolver}>
          Resolver na Grade
        </button>
        {resumo.length > 0 && (
          <button type="button" className={s.mesmoAssim} onClick={onMesmoAssim}>
            Gerar mesmo assim
          </button>
        )}
      </div>
      {resumo.length > 0 && (
        <p className={s.nota}>“Gerar mesmo assim” mostra o resumo com as matérias que batem, marcadas em laranja.</p>
      )}
    </section>
  );
}

export function AvisoConflitoGrade({ conflito, onResolver }) {
  return (
    <div className={s.aviso} data-aviso-conflito-relatorio>
      <span>
        ⚠ Esta grade tem {tituloConflitos(conflito.total || conflito.resumo.length)}: <strong>{conflito.resumo.join("; ")}</strong>. Os
        horários que batem estão em laranja.
      </span>
      {onResolver && (
        <button type="button" className={s.link} onClick={onResolver}>
          Resolver na Grade
        </button>
      )}
    </div>
  );
}
