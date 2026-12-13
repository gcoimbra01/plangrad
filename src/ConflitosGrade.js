// ConflitosGrade.js — conflitos de horário na aba Grade (06/12/2026, rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 1).
//
// - BarraConflitos: aviso laranja acima da lista, com "Resolver os conflitos"
//   (era "Mostrar só os conflitos" até 11/12/2026).
//   A lista não muda de ordem (a ordem é do aluno); cada linha diz "Conflito
//   com X (ter 10:10)".
// - ModoConflitos: só as matérias em conflito, agrupadas por quem bate com
//   quem, numa área tracejada, com a saída por outra turma quando existe.
//   Quando o último conflito sai, o Grade.js sai do modo sozinho e mostra
//   AvisoResolvido.
//   Sem outra turma, a 2ª saída é "Trocar de matéria" (07/12/2026): a caixa diz
//   quem sai e quem entra, e "Ver a troca" abre a janela de ConfirmarTroca.js.
//   Desde 11/12/2026 (opção 1 do rascunho, escolhida pelo Gabriel depois de
//   testar com uma grade sua): UM conflito por vez ("Conflito 1 de 2", Anterior
//   e Próximo), o site sempre diz qual matéria deixar para depois, com o botão
//   que tira ela, e a troca tem "Mostrar outra opção". Os textos ficaram mais
//   diretos ("vai ter que ficar para o próximo semestre").
// Laranja, não vermelho: o vermelho ficava parecido com o rosa das sugestões
// (decisão do Gabriel, 06/12).
import s from "./ConflitosGrade.module.css";
import { juntarE } from "./conflitos";
import { textoCaixaTroca, textoRecomendacao } from "./trocarMateria";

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

const plural = (n, um, varios) => (n === 1 ? um : varios);
const nenhum = () => false;

// "4 matérias", "1 matéria e o Estágio", "2 matérias e os seus compromissos"
// (também no rodapé do celular, FolhaGrade.js)
export function quem(membros, ehCompromisso) {
  const mats = membros.filter((c) => !ehCompromisso(c)).length;
  const comps = membros.filter((c) => ehCompromisso(c));
  const partes = [`${mats} ${plural(mats, "matéria", "matérias")}`];
  if (comps.length === 1) partes.push(`o ${comps[0]}`);
  else if (comps.length > 1) partes.push("os seus compromissos");
  return juntarE(partes);
}

export function BarraConflitos({ analise, compacta, onMostrar, ehCompromisso = nenhum }) {
  // Conta por grupo, como o modo ("Conflito 1 de 2"), desde 11/12/2026: uma
  // matéria que bate com duas é UM conflito (antes a barra dizia 3 e o modo 2)
  const n = analise.grupos.length;
  const membros = [...new Set(analise.grupos.flatMap((g) => g.membros))];
  // No PC a barra diz quem bate com quem quando todos são pares simples; senão resume
  const soPares = analise.grupos.every((g) => g.tipo === "pares" && g.membros.length === 2);
  compacta = compacta || !soPares;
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
        Resolver os conflitos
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
        <strong>Conflitos resolvidos.</strong> Sua grade cabe inteira. Voltamos para a lista toda.
      </span>
    </div>
  );
}

// "a EMC5417" / "o compromisso “Estágio”"
const nomeDo = (c, ehCompromisso) => (ehCompromisso(c) ? `o compromisso “${c}”` : `a ${c}`);

// O título do conflito em uma frase:
//   uma que bate com várias: "A EMC5417 bate com a EMC5505 (seg 10:10) e com a EMC5507 (qua 10:10)."
//   par: "A EMC5361 e a EMC5407 batem (ter 10:10)."
//   juntas: "A X, a Y e a Z não cabem as três juntas (qui 13:30)."
export function fraseDoConflito(g, ehCompromisso = nenhum) {
  const n = (c) => nomeDo(c, ehCompromisso);
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  if (g.tipo === "juntas") {
    return `${cap(juntarE(g.membros.map(n)))} não cabem ${g.membros.length === 3 ? "as três" : "todas"} juntas${g.onde ? ` (${g.onde})` : ""}.`;
  }
  const pares = g.pares || [];
  if (pares.length === 1) {
    const p = pares[0];
    if (ehCompromisso(p.b)) return `${cap(n(p.a))} bate com ${n(p.b)} (${p.onde}).`;
    if (ehCompromisso(p.a)) return `${cap(n(p.b))} bate com ${n(p.a)} (${p.onde}).`;
    return `${cap(n(p.a))} e ${n(p.b)} batem (${p.onde}).`;
  }
  // Uma que bate com todas as outras?
  const centro = g.membros.find((c) => pares.every((p) => p.a === c || p.b === c));
  if (centro) {
    const outras = pares.map((p) => `${n(p.a === centro ? p.b : p.a)} (${p.onde})`);
    return `${cap(n(centro))} bate com ${outras.join(" e com ")}.`;
  }
  return `${pares.map((p) => `${n(p.a)} bate com ${n(p.b)} (${p.onde})`).map((t, i) => (i === 0 ? cap(t) : t)).join("; ")}.`;
}

// "Ou troque a X pela W · … (3 cr, da sua 5ª fase), que cabe na sua grade. [Ver a troca]"
// e, com mais de uma matéria que cabe, "‹ Opção 1 de 4 ›" (ideia do Gabriel,
// 11/12/2026: no lugar do "Mostrar outra opção", que não dizia quantas havia
// nem deixava voltar)
function CaixaTroca({ troca, nomeDe, onVerTroca, onOpcao }) {
  const t = textoCaixaTroca(troca, nomeDe);
  const n = troca.opcoes || 1;
  const i = troca.opcao || 0;
  return (
    <div className={s.saida} data-troca={`${troca.saem.map((x) => x.codigo).join("+")}>${troca.entram.map((e) => e.id).join("+")}`}>
      {SETAS}
      <span className={s.saidaTexto}>
        <strong>Ou troque</strong> {t.sai} {troca.entram.length === 1 ? "pela" : "pelas"} <strong>{t.entra.replace(/^as? /, "")}</strong> ({t.detalhe}),{" "}
        {troca.entram.length === 1 ? "que cabe na sua grade" : "que cabem na sua grade"}.
      </span>
      <span className={s.botoesTroca}>
        {n > 1 && (
          <span className={s.opcoes} data-opcoes-troca={`${i + 1}/${n}`}>
            <button type="button" className={s.setaOpcao} onClick={() => onOpcao(i - 1)} disabled={i === 0} aria-label="Opção anterior">
              ‹
            </button>
            <span className={s.textoOpcao}>
              Opção {i + 1} de {n}
            </span>
            <button type="button" className={s.setaOpcao} onClick={() => onOpcao(i + 1)} disabled={i >= n - 1} aria-label="Próxima opção">
              ›
            </button>
          </span>
        )}
        <button type="button" className={s.verTroca} onClick={onVerTroca}>
          Ver a troca
        </button>
      </span>
    </div>
  );
}

// celular (12/12/2026): o × saiu da linha e foi para a folha das turmas ("Tirar da grade")
function Saida({ grupo, saida, troca, importancia, nomeDe, onVerTroca, onOpcao, onDeixar, onUsarTurma, ehCompromisso, celular = false }) {
  const comoTirar = celular ? "toque nela e em “Tirar da grade”" : "use o × dela";
  const materias = grupo.membros.filter((c) => !ehCompromisso(c));
  const comps = grupo.membros.filter((c) => ehCompromisso(c));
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
  const avisoLotada = lot && (
    <p className={s.nota} data-lotada-caberia>
      A turma {lot.turma} da {lot.codigo} ({lot.onde}) caberia, mas está {lot.tipo === "lotada" ? "lotada" : "sem vagas oferecidas"}.
    </p>
  );
  if (!troca || !troca.saem || troca.saem.length === 0) {
    // Ninguém para sair (não acontece na prática: só compromissos no grupo)
    return (
      <>
        {avisoLotada}
        <p className={s.recomendaFrase} data-sem-saida>
          {comps.length > 0 ? `Para caber, mude o compromisso “${comps[0]}”.` : celular
            ? "Para caber, uma delas vai ter que ficar para o próximo semestre: toque na que você prefere deixar e em “Tirar da grade”."
            : "Para caber, uma delas vai ter que ficar para o próximo semestre: use o × na que você prefere deixar."}
        </p>
      </>
    );
  }
  const saem = troca.saem.map((x) => x.codigo);
  const rec = textoRecomendacao({ grupo, saem, importancia, ehCompromisso, decisao: troca.decisao || null });
  const quem = juntarE(saem.map((c) => `a ${c}`));
  return (
    <>
      <div className={s.recomenda} data-recomenda={saem.join("+")}>
        <p className={s.recomendaFrase}>{rec.frase}</p>
        {rec.porque && <p className={s.recomendaPorque}>{rec.porque}</p>}
        {avisoLotada}
        <span>
          <button type="button" className={s.usar} onClick={() => onDeixar(saem)} data-deixar={saem.join("+")}>
            Deixar {quem} para depois
          </button>
        </span>
      </div>
      {troca.entram.length > 0 && <CaixaTroca troca={troca} nomeDe={nomeDe} onVerTroca={onVerTroca} onOpcao={onOpcao} />}
      {materias.length > 1 && <p className={s.nota}>Prefere deixar outra para depois? {comoTirar.charAt(0).toUpperCase() + comoTirar.slice(1)}.</p>}
      {comps.length > 0 && <p className={s.nota}>Se o compromisso “{comps[0]}” puder mudar, toque em Editar na linha dele.</p>}
    </>
  );
}

const PONTO = (cor, i) => <span key={i} className={s.ponto} style={{ background: cor }} />;

// Um conflito por vez (opção 1, 11/12/2026).
//   grupos: os grupos de analisarConflitos na ordem da tela (estável: um grupo
//   não troca de lugar quando perde uma matéria); atual: índice do que está na
//   tela; trocas/saidas: na mesma ordem de `grupos`; aviso: { tipo:
//   "resolvido" | "parcial", resta } depois de uma mudança.
export function ModoConflitos({
  grupos, atual = 0, saidas = [], trocas = [], aviso = null, importancia = () => 0, nomeDe = (c) => c, renderLinha,
  onSair, onUsarTurma, onVerTroca = () => {}, onOpcao = () => {}, onDeixar = () => {},
  onIr = () => {}, ehCompromisso = nenhum, celular = false,
}) {
  const total = grupos.length;
  const i = Math.min(atual, total - 1);
  const g = grupos[i];
  if (!g) return null;
  return (
    <section className={s.modo} data-modo-conflitos aria-labelledby="titulo-conflito">
      <div className={s.cabecaModo}>
        {ALERTA}
        <strong className={s.contaModo} data-conflito-atual={`${i + 1}/${total}`}>
          {total === 1 ? "1 conflito de horário" : `Conflito ${i + 1} de ${total}`}
        </strong>
        {total > 1 && (
          <span className={s.pontos} aria-hidden="true">
            {grupos.map((_, k) => PONTO(k === i ? "#ea580c" : "#fdba74", k))}
          </span>
        )}
        <button type="button" className={s.sairLink} onClick={onSair}>
          ← Voltar para a lista toda
        </button>
      </div>
      {aviso && (
        <div className={s.avisoModo} role="status" data-aviso-modo={aviso.tipo}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span>
            {aviso.tipo === "parcial" ? (
              <>
                <strong>Um dos choques foi resolvido.</strong> Ainda falta este:
              </>
            ) : (
              <>
                <strong>Conflito resolvido.</strong> {aviso.resta === 1 ? "Falta 1." : `Faltam ${aviso.resta}.`}
              </>
            )}
          </span>
        </div>
      )}
      <div className={s.corpoModo} data-grupo-conflito={g.membros.join("+")}>
        <h2 id="titulo-conflito" className={s.fraseConflito}>
          {fraseDoConflito(g, ehCompromisso)}
        </h2>
        <div className={s.linhas}>{g.membros.map((c) => renderLinha(c))}</div>
        <Saida
          grupo={g}
          saida={saidas[i]}
          troca={trocas[i] || null}
          importancia={importancia}
          nomeDe={nomeDe}
          onVerTroca={() => onVerTroca(i)}
          onOpcao={(k) => onOpcao(i, k)}
          onDeixar={onDeixar}
          onUsarTurma={onUsarTurma}
          ehCompromisso={ehCompromisso}
          celular={celular}
        />
      </div>
      {total > 1 && (
        <div className={s.rodapeModo}>
          <button type="button" className={s.navModo} onClick={() => onIr(i - 1)} disabled={i === 0}>
            ‹ Anterior
          </button>
          <span className={s.restam}>{i === total - 1 ? "Este é o último" : `Depois deste, ${total - i - 1 === 1 ? "falta 1" : `faltam ${total - i - 1}`}`}</span>
          <button type="button" className={s.navModo} onClick={() => onIr(i + 1)} disabled={i === total - 1}>
            Próximo conflito ›
          </button>
        </div>
      )}
    </section>
  );
}
