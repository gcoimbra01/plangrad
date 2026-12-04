// MarcasEquivalencia.js — pedaços de tela das equivalências (a lógica fica em
// equivalencias.js). Rascunho aprovado em 04/12/2026, seção 1 (opção B, com o
// texto "Equivalente (código)" do Gabriel) e seção 2 (estágio de caminhos):
// https://claude.ai/artifact/7t6tonRLCjnxQTHsC7sJdS
import s from "./MarcasEquivalencia.module.css";
import { situacaoEstagio } from "./equivalencias";

// "Equivalente (DAS5332)": normal quando é só a gêmea escondida; em negrito
// quando a matéria foi cumprida pelo código de fora.
export function EtiquetaEquivalente({ rotulo }) {
  if (!rotulo) return null;
  return (
    <span className={rotulo.forte ? s.etiquetaForte : s.etiqueta} data-equivalente={rotulo.forte ? "usada" : "gemea"}>
      {rotulo.texto}
    </span>
  );
}

// Estágio de outro caminho, que já não precisa (Elétrica: fez o Longo)
export function EtiquetaNaoPrecisa({ caminho }) {
  if (!caminho) return null;
  return (
    <span className={s.etiqueta} data-nao-precisa>
      ↔ Não precisa: fez {caminho}
    </span>
  );
}

// Caixa "Estágio: 1 longo ou 2 curtos" com os caminhos separados por "ou".
// renderItem(id) desenha cada matéria (o cartão da fase ou a linha da gaveta).
export function GrupoEstagio({ analise, cumpridas, renderItem, compacto = false }) {
  const est = analise.estagio;
  if (!est) return null;
  // Caminho de uma matéria só (o Longo) por último, como no rascunho: os curtos, "ou", o longo
  const caminhos = [...est.caminhos].sort((a, b) => b.ids.length - a.ids.length);
  return (
    <div className={compacto ? `${s.grupo} ${s.compacto}` : s.grupo} role="group" aria-label={`Estágio: ${est.rotulo}`} data-grupo-estagio>
      <div className={s.cabeca}>
        <strong className={s.titulo}>Estágio: {est.rotulo}</strong>
        <span className={s.situacao} data-situacao-estagio>
          {situacaoEstagio(analise, cumpridas)}
        </span>
      </div>
      {caminhos.map((c, i) => (
        <div key={c.ids.join("+")} className={s.caminhoBloco}>
          {i > 0 && (
            <div className={s.ou} aria-hidden="true">
              <i />
              ou
              <i />
            </div>
          )}
          <div className={c.ids.length > 1 && !compacto ? s.caminhoDuplo : s.caminho}>{c.ids.map((id) => renderItem(id))}</div>
        </div>
      ))}
    </div>
  );
}
