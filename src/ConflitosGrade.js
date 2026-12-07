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
//   Sem outra turma, a 2ª saída é "Trocar de matéria" (07/12/2026): a caixa diz
//   quem sai e quem entra, e "Ver a troca" abre a janela de ConfirmarTroca.js.
// Laranja, não vermelho: o vermelho ficava parecido com o rosa das sugestões
// (decisão do Gabriel, 06/12).
import s from "./ConflitosGrade.module.css";
import { juntarE } from "./conflitos";
import { textoCaixaTroca } from "./trocarMateria";

const SETAS = (
  <svg className={s.iconeTroca} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 3l4 4-4 4" />
    <path d="M3 7h18" />
    <path d="M7 21l-4-4 4-4" />
    <path d="M21 17H3" />
  </svg>
);

const ALERTA = (
  <svg className={s.icone} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

const NUMERAL = { 2: "duas", 3: "três", 4: "quatro", 5: "cinco" };
const plural = (n, um, varios) => (n === 1 ? um : varios);
const nenhum = () => false;

// "4 matérias", "1 matéria e o Estágio", "2 matérias e os seus compromissos"
function quem(membros, ehCompromisso) {
  const mats = membros.filter((c) => !ehCompromisso(c)).length;
  const comps = membros.filter((c) => ehCompromisso(c));
  const partes = [`${mats} ${plural(mats, "matéria", "matérias")}`];
  if (comps.length === 1) partes.push(`o ${comps[0]}`);
  else if (comps.length > 1) partes.push("os seus compromissos");
  return juntarE(partes);
}

export function BarraConflitos({ analise, compacta, onMostrar, ehCompromisso = nenhum }) {
  const n = analise.total;
  const membros = [...new Set(analise.grupos.flatMap((g) => g.membros))];
  return (
    <div className={`${s.barra} ${compacta ? s.barraCompacta : ""}`} role="status" data-barra-conflitos>
      <span className={s.barraTexto}>
        {ALERTA}
        <span>
          <strong>
            {n} {plural(n, "conflito", "conflitos")} de horário
          </strong>
          {compacta ? ` entre ${quem(membros, ehCompromisso)}.` : <>: {juntarE(analise.resumo)}.</>}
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

// "Trocar de matéria: tirar a X · … e pôr a W · … (3 cr, da sua 5ª fase), que cabe na grade. [Ver a troca]"
function CaixaTroca({ troca, nomeDe, onVerTroca }) {
  const t = textoCaixaTroca(troca, nomeDe);
  return (
    <div className={s.saida} data-troca={`${troca.saem.map((x) => x.codigo).join("+")}>${troca.entram.map((e) => e.id).join("+")}`}>
      {SETAS}
      <span className={s.saidaTexto}>
        <strong>Trocar de matéria:</strong> tirar {t.sai} e pôr <strong>{t.entra}</strong> ({t.detalhe}), {t.cabe}.
      </span>
      <button type="button" className={s.verTroca} onClick={onVerTroca}>
        Ver a troca
      </button>
    </div>
  );
}

function SaidaDoGrupo({ grupo, saida, troca, nomeDe, onVerTroca, onUsarTurma, ehCompromisso }) {
  const materias = grupo.membros.filter((c) => !ehCompromisso(c));
  const comps = grupo.membros.filter((c) => ehCompromisso(c));
  const qtd = NUMERAL[materias.length] || materias.length;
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
  const comTroca = Boolean(troca && troca.entram.length > 0);
  const inicio = comTroca ? "Ou tire" : "Para resolver, tire";
  return (
    <>
      <p className={s.nota} data-sem-saida>
        Nenhuma outra turma resolve.
        {lot && ` A ${lot.turma} da ${lot.codigo} (${lot.onde}) caberia, mas está ${lot.tipo === "lotada" ? "lotada" : "sem vagas oferecidas"}.`}
      </p>
      {comTroca && <CaixaTroca troca={troca} nomeDe={nomeDe} onVerTroca={onVerTroca} />}
      {comps.length > 0 ? (
        <p className={s.nota}>
          {inicio} {materias.length === 1 ? `a ${materias[0]}` : `uma das ${qtd}`} pelo × (ela continua disponível no
          Planejar para outro semestre) ou mude o compromisso “{comps[0]}”.
        </p>
      ) : (
        <p className={s.nota}>
          {inicio} uma das {qtd} pelo ×. Ela continua disponível no Planejar para outro semestre.
        </p>
      )}
    </>
  );
}

// trocas: uma por grupo (src/trocarMateria.js → montarTrocas), ou null
export function ModoConflitos({
  analise, saidas, trocas = [], nomeDe = (c) => c, renderLinha, onSair, onUsarTurma, onVerTroca = () => {}, ehCompromisso = nenhum,
}) {
  const emConflito = [...new Set(analise.grupos.flatMap((g) => g.membros))].filter((c) => !ehCompromisso(c)).length;
  const fora = analise.fora.filter((c) => !ehCompromisso(c)).length;
  return (
    <div className={s.modo} data-modo-conflitos>
      <div className={s.topoModo}>
        <button type="button" className={s.sair} onClick={onSair}>
          ← Voltar para a lista toda
        </button>
        <span className={s.contagem}>
          Mostrando só {plural(emConflito, "a ", `as ${emConflito} `)}
          <strong>{plural(emConflito, "matéria em conflito", "matérias em conflito")}</strong>.
          {fora > 0 && ` ${plural(fora, "A outra continua", `As outras ${fora} continuam`)} na grade.`}
        </span>
      </div>
      <div className={`${s.grupos} ${analise.grupos.length > 1 ? s.gruposDois : ""}`}>
        {analise.grupos.map((g, i) => (
          <section key={g.membros.join("+")} className={s.grupo} data-grupo-conflito={g.membros.join("+")}>
            <h3 className={s.tituloGrupo}>Conflito: {g.titulo}</h3>
            {g.tipo === "juntas" && <p className={s.nota}>Duas a duas elas cabem, mas não todas juntas.</p>}
            <div className={s.linhas}>{g.membros.map((c) => renderLinha(c))}</div>
            <SaidaDoGrupo
              grupo={g}
              saida={saidas[i]}
              troca={trocas[i] || null}
              nomeDe={nomeDe}
              onVerTroca={() => onVerTroca(i)}
              onUsarTurma={onUsarTurma}
              ehCompromisso={ehCompromisso}
            />
          </section>
        ))}
      </div>
    </div>
  );
}
