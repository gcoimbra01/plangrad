// CompromissosGrade.js — compromissos fixos na aba Grade (06/12/2026, rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 4, opção A).
// Nome diferente de compromissos.js (a lógica) de propósito: no Windows,
// arquivos que só mudam a maiúscula colidem.
//
// - BarraCompromissos: acima da grade, as etiquetas dos compromissos (tocar
//   edita) e o botão "+ Compromisso".
// - FormCompromisso: janela no PC, folha que sobe no celular (portal no
//   <body>); Esc, Cancelar e tocar fora fecham; o foco volta para quem abriu.
// - LinhaCompromisso: o compromisso como linha de um grupo no modo "só os
//   conflitos" (com "Editar", porque ele não sai pelo ×).
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "./CompromissosGrade.module.css";
import { fmtHora, validarCompromisso, textoAulasPegas } from "./compromissos";
import SeletorHora from "./SeletorHora";

const DIAS = [
  [2, "Seg"], [3, "Ter"], [4, "Qua"], [5, "Qui"], [6, "Sex"], [7, "Sáb"],
];

const Relogio = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const Lapis = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
  </svg>
);

// extra: o botão "Preferências de horário" (12/12/2026), ao lado de "+ Compromisso"
// semBotoes: no celular (12/12/2026) os botões ficam embaixo da lista; aqui só as etiquetas
export function BarraCompromissos({ compromissos, nomes, textos, compacta, onNovo, onEditar, extra = null, semBotoes = false }) {
  return (
    <div className={`${s.barra} ${compacta ? s.barraCompacta : ""}`} data-barra-compromissos>
      {compromissos.map((c) => (
        <button key={c.id} type="button" className={s.etiqueta} onClick={(e) => onEditar(c.id, e.currentTarget)} data-compromisso={c.id} aria-label={`Editar o compromisso ${nomes[c.id]}`}>
          <span className={s.listra} aria-hidden="true" />
          <strong>{nomes[c.id]}</strong>
          <span className={s.quando}>· {textos[c.id]}</span>
          <Lapis />
        </button>
      ))}
      {!compacta && <span className={s.espaco} />}
      {!semBotoes && (
        <button type="button" className={s.novo} onClick={(e) => onNovo(e.currentTarget)}>
          + Compromisso
        </button>
      )}
      {!semBotoes && extra}
    </div>
  );
}

export function LinhaCompromisso({ nome, texto, onEditar }) {
  return (
    <div className={s.linha} data-linha-compromisso={nome}>
      <span className={s.listra} aria-hidden="true" />
      <strong className={s.nomeLinha}>{nome}</strong>
      <span className={s.textoLinha}>Seu compromisso · {texto}</span>
      <button type="button" className={s.editarLinha} onClick={onEditar}>
        Editar
      </button>
    </div>
  );
}

const VAZIO = { nome: "", dias: [], inicio: "1330", fim: "1800", diaTodo: false };

// variante "evitar" (12/12/2026): o mesmo formulário para o "Horário que
// prefiro evitar" das preferências de horário (não é regra: só reordena)
const TEXTOS = {
  compromisso: { novo: "Novo compromisso", padrao: "Compromisso", exemplo: "Ex.: estágio, trabalho, academia" },
  evitar: { novo: "Horário que prefiro evitar", padrao: "Horário a evitar", exemplo: "Ex.: academia, almoço em casa, carona" },
};

export function FormCompromisso({ inicial, nomeAtual, compacta, onSalvar, onRemover, onFechar, variante = "compromisso" }) {
  const t = TEXTOS[variante] || TEXTOS.compromisso;
  const editando = Boolean(inicial);
  const [c, setC] = useState(() => ({ ...VAZIO, ...(inicial || {}) }));
  const [erro, setErro] = useState(null);
  // Horário livre (15/12/2026): qual campo está com o seletor aberto ("inicio" | "fim" | null)
  const [seletor, setSeletor] = useState(null);
  const seletorRef = useRef(null);
  seletorRef.current = seletor;
  const caixa = useRef(null);
  const nomeRef = useRef(null);
  const fechar = useRef(onFechar);
  fechar.current = onFechar;

  // Só ao abrir: foco no nome, Esc fecha; ao fechar, o foco volta para quem abriu
  useEffect(() => {
    const anterior = document.activeElement;
    if (nomeRef.current) nomeRef.current.focus();
    // Esc com o seletor de horário aberto fecha só o seletor
    const tecla = (e) => {
      if (e.key !== "Escape") return;
      if (seletorRef.current) setSeletor(null);
      else fechar.current();
    };
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("keydown", tecla);
      if (anterior && anterior.focus && document.contains(anterior)) anterior.focus();
    };
  }, []);

  const mudar = (campo) => (v) => {
    setErro(null);
    setC((x) => ({ ...x, [campo]: v }));
  };
  // A partir do estado mais recente: toques seguidos não se perdem
  const alternarDia = (d) => {
    setErro(null);
    setC((x) => ({ ...x, dias: x.dias.includes(d) ? x.dias.filter((y) => y !== d) : [...x.dias, d].sort((p, q) => p - q) }));
  };
  const salvar = () => {
    setSeletor(null);
    const e = validarCompromisso(c);
    if (e) {
      setErro(e);
      return;
    }
    onSalvar({ ...c, nome: c.nome.trim() });
  };
  const titulo = editando ? nomeAtual || t.padrao : t.novo;

  return createPortal(
    <div className={`${s.fundo} ${compacta ? s.fundoCompacto : s.fundoTopo}`} onMouseDown={(e) => e.target === e.currentTarget && onFechar()}>
      <div ref={caixa} className={`${s.janela} ${compacta ? s.folha : ""}`} role="dialog" aria-modal="true" aria-labelledby="titulo-compromisso" data-form-compromisso={variante === "compromisso" ? true : undefined} data-form-evitar={variante === "evitar" ? true : undefined}>
        <h2 id="titulo-compromisso" className={s.titulo}>
          {titulo}
        </h2>
        <label className={s.campo}>
          <span className={s.rotulo}>
            Nome <span className={s.opcional}>(opcional)</span>
          </span>
          <input ref={nomeRef} type="text" className={s.texto} value={c.nome} maxLength={30} placeholder={t.exemplo} onChange={(e) => mudar("nome")(e.target.value)} />
        </label>
        <div className={s.campo} role="group" aria-labelledby="rotulo-dias">
          <span id="rotulo-dias" className={s.rotulo}>
            Dias
          </span>
          <div className={s.dias}>
            {DIAS.map(([d, nome]) => (
              <button key={d} type="button" className={`${s.dia} ${c.dias.includes(d) ? s.diaLigado : ""}`} aria-pressed={c.dias.includes(d)} onClick={() => alternarDia(d)}>
                {nome}
              </button>
            ))}
          </div>
        </div>
        <div className={s.campo}>
          <span className={s.rotulo}>Horário</span>
          <div className={s.horario}>
            {[
              ["inicio", "das", "Início"],
              ["fim", "às", "Fim"],
            ].map(([campo, palavra, rotulo]) => (
              <div key={campo} className={s.hora}>
                {palavra}
                <button
                  type="button"
                  className={`${s.campoHora} ${seletor === campo ? s.campoHoraAberto : ""}`}
                  disabled={c.diaTodo}
                  aria-expanded={seletor === campo}
                  aria-label={`${rotulo}: ${fmtHora(c[campo])}. Escolher o horário`}
                  data-campo-hora={campo}
                  onClick={() => setSeletor(seletor === campo ? null : campo)}
                >
                  <span>{fmtHora(c[campo])}</span>
                  <Relogio />
                </button>
              </div>
            ))}
          </div>
          {seletor && !c.diaTodo && (
            <div className={`${s.lugarSeletor} ${seletor === "fim" ? s.lugarSeletorFim : ""}`}>
              <SeletorHora
                key={seletor}
                rotulo={seletor === "inicio" ? "Início" : "Fim"}
                valor={c[seletor]}
                onConfirmar={(h) => {
                  mudar(seletor)(h);
                  setSeletor(null);
                }}
                onCancelar={() => setSeletor(null)}
              />
            </div>
          )}
          <label className={s.diaTodo}>
            <input type="checkbox" checked={c.diaTodo} onChange={(e) => mudar("diaTodo")(e.target.checked)} />O dia todo
          </label>
        </div>
        {!c.diaTodo && textoAulasPegas(c, variante) && (
          <p className={s.pega} data-aulas-pegas>
            {textoAulasPegas(c, variante)}
          </p>
        )}
        <p className={s.dica}>
          {variante === "evitar"
            ? "Não tira nenhuma turma: as combinações sem aula nesse horário vêm primeiro. Na grade, ele fica com contorno tracejado."
            : `Nesse horário nenhuma turma entra nas combinações, mesmo que encoste só alguns minutos. Turma que bater aparece como “Conflito com ${c.nome.trim() || "Compromisso"}”.`}
        </p>
        {erro && (
          <p className={s.erro} role="alert">
            {erro}
          </p>
        )}
        <div className={s.botoes}>
          {editando && (
            <button type="button" className={s.remover} onClick={onRemover}>
              Remover
            </button>
          )}
          <span className={s.espaco} />
          <button type="button" className={s.cancelar} onClick={onFechar}>
            Cancelar
          </button>
          <button type="button" className={s.salvar} onClick={salvar}>
            {editando ? "Salvar" : "Adicionar"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
