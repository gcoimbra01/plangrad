// AbasCelular.js — peças comuns às abas no celular (revisão do celular, etapa 4,
// 13/12/2026; rascunho https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr).
// Só no celular: o PC continua com a instrução inteira e o botão no fim.
//
// - Instrucao: a instrução da aba numa linha + "Como funciona?". O texto longo
//   vem aberto só na 1ª visita de cada aba (escolha do Gabriel, 13/12) e depois
//   fica recolhido. Evidência: no Planejar, topo + instrução ocupavam 42% da tela.
// - RodapeSeguir: barra fixa embaixo com um resumo e o botão de seguir
//   (Histórico: "Planejar →"; Grade sem conflito: "Relatório →"). Cada aba tem
//   uma barra fixa só (opção A do Gabriel): no Planejar é o "Seu plano"; na
//   Grade com conflito, o aviso com "Resolver".
import { useEffect, useState } from "react";
import s from "./AbasCelular.module.css";

// Abas cuja instrução já foi vista (vale para qualquer curso)
export const CHAVE_INSTRUCOES = "plangrad_instrucoes_vistas";

function lerVistas() {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE_INSTRUCOES));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}

function marcarVista(aba) {
  try {
    const v = lerVistas();
    if (!v.includes(aba)) localStorage.setItem(CHAVE_INSTRUCOES, JSON.stringify([...v, aba]));
  } catch (e) {
    // localStorage bloqueado: a instrução vem aberta de novo na próxima visita
  }
}

// aba: "historico" | "planejar" | "grade" | "relatorio". cor: a cor da aba.
// resumo: a linha curta. children: o texto longo de sempre.
export function Instrucao({ aba, cor, resumo, children }) {
  const [aberta, setAberta] = useState(() => !lerVistas().includes(aba));
  useEffect(() => {
    marcarVista(aba);
  }, [aba]);
  const id = `instrucao-${aba}`;
  return (
    <div className={s.instrucao} style={{ "--cor-aba": cor }} data-instrucao={aba} data-aberta={aberta ? "sim" : "nao"}>
      {aberta ? (
        <>
          <div id={id} className={s.texto}>
            {children}
          </div>
          <button type="button" className={s.link} onClick={() => setAberta(false)} aria-expanded="true" aria-controls={id}>
            Recolher <span aria-hidden="true">▴</span>
          </button>
        </>
      ) : (
        <p className={s.linha}>
          {resumo}{" "}
          <button type="button" className={s.link} onClick={() => setAberta(true)} aria-expanded="false" aria-controls={id}>
            Como funciona?
          </button>
        </p>
      )}
    </div>
  );
}

// Legenda de cores do Planejar, dentro do "Como funciona?" (a legenda fixa
// saiu no celular na etapa 2)
export function CoresPlanejar() {
  const itens = [
    ["verde", "Liberada: dá para cursar agora"],
    ["rosa", "No seu plano (segue para a Grade)"],
    ["branca", "Trancada: toque para ver o que falta"],
    ["cinza", "Já feita (fases completas ficam no botão com ✓)"],
  ];
  return (
    <ul className={s.cores} data-cores-planejar>
      {itens.map(([cor, texto]) => (
        <li key={cor}>
          <span className={`${s.amostra} ${s[cor]}`} aria-hidden="true" />
          {texto}
        </li>
      ))}
    </ul>
  );
}

// titulo: a linha em negrito. detalhe: a linha de baixo (texto ou um botão,
// como as optativas no Histórico). cor: a cor da aba de destino.
export function RodapeSeguir({ titulo, detalhe, onDetalhe, rotuloDetalhe, rotulo, cor, onSeguir, ...dados }) {
  return (
    <div className={s.rodape} {...dados}>
      <div className={s.resumo}>
        <strong>{titulo}</strong>
        {detalhe &&
          (onDetalhe ? (
            <button type="button" className={s.detalheBotao} onClick={onDetalhe} aria-label={rotuloDetalhe}>
              {detalhe} <span aria-hidden="true">›</span>
            </button>
          ) : (
            <span className={s.detalhe}>{detalhe}</span>
          ))}
      </div>
      <button type="button" className={s.seguir} style={{ "--cor-botao": cor }} onClick={onSeguir}>
        {rotulo}
      </button>
    </div>
  );
}

// Espaço no fim da página para a barra fixa não cobrir nada
export const EspacoRodapeSeguir = () => <div className={s.espaco} aria-hidden="true" />;
