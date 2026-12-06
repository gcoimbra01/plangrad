// ConflitosGrade.js — conflitos de horário na aba Grade (06/12/2026, rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 1).
//
// - BarraConflitos: aviso laranja acima da lista, com "Mostrar só os conflitos".
//   A lista não muda de ordem (a ordem é do aluno); cada linha diz "Conflito
//   com X (ter 10:10)".
// - ModoConflitos: só as matérias em conflito, agrupadas por quem bate com
//   quem, numa área tracejada, com a saída por outra turma quando existe.
//   Quando o último conflito sai, o Grade.js sai do modo sozinho e mostra
//   AvisoResolvido.
// Laranja, não vermelho: o vermelho ficava parecido com o rosa das sugestões
// (decisão do Gabriel, 06/12).
import s from "./ConflitosGrade.module.css";
import { juntarE } from "./conflitos";

const ALERTA = (
  <svg className={s.icone} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

const NUMERAL = { 2: "duas", 3: "três", 4: "quatro", 5: "cinco" };
const plural = (n, um, varios) => (n === 1 ? um : varios);

export function BarraConflitos({ analise, compacta, onMostrar }) {
  const n = analise.total;
  const materias = new Set(analise.grupos.flatMap((g) => g.membros)).size;
  return (
    <div className={`${s.barra} ${compacta ? s.barraCompacta : ""}`} role="status" data-barra-conflitos>
      <span className={s.barraTexto}>
        {ALERTA}
        <span>
          <strong>
            {n} {plural(n, "conflito", "conflitos")} de horário
          </strong>
          {compacta ? ` entre ${materias} matérias.` : <>: {juntarE(analise.resumo)}.</>}
        </span>
      </span>
      <button type="button" className={s.mostrar} onClick={onMostrar}>
        Mostrar só os conflitos
      </button>
    </div>
  );
}

export function AvisoResolvido() {
  return (
    <div className={s.resolvido} role="status" data-conflito-resolvido>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <span>
        <strong>Conflito resolvido.</strong> Voltamos para a lista toda.
      </span>
    </div>
  );
}

function SaidaDoGrupo({ grupo, saida, onUsarTurma }) {
  const qtd = NUMERAL[grupo.membros.length] || grupo.membros.length;
  if (saida && saida.solucao) {
    const { codigo, turma, onde } = saida.solucao;
    return (
      <div className={s.saida} data-saida-turma={`${codigo}|${turma}`}>
        <span className={s.saidaTexto}>
          <strong>Outra turma resolve:</strong> a turma {turma} da {codigo} ({onde}) cabe. Você tinha desmarcado ela.
        </span>
        <button type="button" className={s.usar} onClick={() => onUsarTurma(codigo, turma)}>
          Usar a turma {turma}
        </button>
      </div>
    );
  }
  const lot = saida && saida.lotada;
  return (
    <>
      <p className={s.nota} data-sem-saida>
        Nenhuma outra turma resolve.
        {lot && ` A ${lot.turma} da ${lot.codigo} (${lot.onde}) caberia, mas está ${lot.tipo === "lotada" ? "lotada" : "sem vagas oferecidas"}.`}
      </p>
      <p className={s.nota}>
        Para resolver, tire uma das {qtd} pelo ×. Ela continua disponível no Planejar para outro semestre.
      </p>
    </>
  );
}

export function ModoConflitos({ analise, saidas, renderLinha, onSair, onUsarTurma }) {
  const emConflito = new Set(analise.grupos.flatMap((g) => g.membros)).size;
  const fora = analise.fora.length;
  return (
    <div className={s.modo} data-modo-conflitos>
      <div className={s.topoModo}>
        <button type="button" className={s.sair} onClick={onSair}>
          ← Voltar para a lista toda
        </button>
        <span className={s.contagem}>
          Mostrando só as <strong>{emConflito} matérias em conflito</strong>.
          {fora > 0 && ` ${plural(fora, "A outra continua", `As outras ${fora} continuam`)} na grade.`}
        </span>
      </div>
      <div className={`${s.grupos} ${analise.grupos.length > 1 ? s.gruposDois : ""}`}>
        {analise.grupos.map((g, i) => (
          <section key={g.membros.join("+")} className={s.grupo} data-grupo-conflito={g.membros.join("+")}>
            <h3 className={s.tituloGrupo}>Conflito: {g.titulo}</h3>
            {g.tipo === "juntas" && <p className={s.nota}>Duas a duas elas cabem, mas não todas juntas.</p>}
            <div className={s.linhas}>{g.membros.map((c) => renderLinha(c))}</div>
            <SaidaDoGrupo grupo={g} saida={saidas[i]} onUsarTurma={onUsarTurma} />
          </section>
        ))}
      </div>
    </div>
  );
}
