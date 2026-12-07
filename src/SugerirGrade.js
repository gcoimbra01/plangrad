// SugerirGrade.js — "Sugerir matérias" na aba Grade (Entrega 3, Etapa 2,
// 06/12/2026, rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln,
// seção 3). Só a tela: quem sugere é o motor único (src/motorSugestao.js).
//
// Escolhas do Gabriel:
// - O botão fica sempre ao lado da busca, discreto; com a grade leve (abaixo
//   do normal do curso), ganha um cartão (opção C).
// - As sugeridas aparecem na lista em rosa tracejado, com "Manter" e ×, e
//   tracejadas na grade da semana (opção A). Nada entra no plano sem "Manter".
// - Elas ficam até ele decidir ou trocar de semestre; ao fechar o site, somem.
import s from "./SugerirGrade.module.css";

export function BotaoSugerir({ onClick, compacta }) {
  return (
    <button type="button" className={`${s.botao} ${compacta ? s.botaoCompacto : ""}`} onClick={onClick} data-sugerir-materias>
      ✨ Sugerir matérias
    </button>
  );
}

// Grade leve (ou vazia): o cartão que chama a sugestão. Sai de vez com
// "Estou ciente" (PC) ou × (celular, para ocupar menos tela); aí volta o
// botão discreto ao lado da busca.
export function CartaoGradeLeve({ cred, esp, compacta, onSugerir, onDispensar }) {
  return (
    <div className={`${s.cartao} ${compacta ? s.cartaoCompacto : ""}`} data-cartao-grade-leve>
      {compacta && (
        <button type="button" className={s.fecharCartao} onClick={onDispensar} aria-label="Fechar o aviso de poucos créditos" title="Fechar">
          ×
        </button>
      )}
      <span className={s.cartaoTexto}>
        {cred > 0 ? (
          <>
            Sua grade tem <strong>{cred} créditos</strong>.
          </>
        ) : (
          <>Sua grade ainda está vazia.</>
        )}{" "}
        No seu curso, o normal é uns <strong>{esp}</strong> por semestre.
      </span>
      <span className={s.cartaoBotoes}>
        <button type="button" className={s.cartaoBotao} onClick={onSugerir} data-sugerir-materias>
          ✨ Sugerir matérias
        </button>
        {!compacta && (
          <button type="button" className={s.ciente} onClick={onDispensar}>
            Estou ciente
          </button>
        )}
      </span>
    </div>
  );
}

// Acima da lista, enquanto há sugeridas esperando
export function BarraSugeridas({ qtd, cred, todasCabem, compacta, onTirar }) {
  return (
    <div className={`${s.barra} ${compacta ? s.barraCompacta : ""}`} role="status" data-barra-sugeridas>
      <span>
        <strong>
          {qtd} sugerida{qtd > 1 ? "s" : ""} ({cred} cr)
        </strong>
        {todasCabem ? `, ${qtd > 1 ? "todas cabem" : "cabe"} na sua grade.` : "."} Toque em “Manter” nas que quiser; só
        essas entram no seu plano.
      </span>
      <button type="button" className={s.tirar} onClick={onTirar}>
        Tirar as sugestões
      </button>
    </div>
  );
}

// Uma sugerida na lista. `invalida`: deixou de caber (a grade mudou depois)
export function LinhaSugerida({ codigo, nome, cred, motivo, cor, invalida, compacta, onManter, onTirar }) {
  return (
    <div
      className={`${s.linha} ${invalida ? s.invalida : ""}`}
      style={{ "--cor-bg": cor.bg, "--cor-fg": cor.fg }}
      data-linha-sugerida={codigo}
      data-invalida={invalida || undefined}
    >
      <div className={s.topo}>
        {!compacta && <span className={s.quadrado} aria-hidden="true" />}
        <strong className={s.codigo}>{codigo}</strong>
        <span className={s.nome}>
          {nome}
          {!compacta && (
            <span className={s.motivo}>
              {invalida ? "Não cabe mais na sua grade" : `Sugerida · ${motivo}`}
            </span>
          )}
        </span>
        {!compacta && <span className={s.cred}>{cred} cr</span>}
        {!invalida && !compacta && (
          <button type="button" className={s.manter} onClick={onManter}>
            Manter
          </button>
        )}
        <button type="button" className={s.remover} onClick={onTirar} aria-label={`Tirar a sugestão ${codigo}`} title="Tirar a sugestão">
          ×
        </button>
      </div>
      {compacta && (
        <div className={s.rodape}>
          <span className={s.motivo}>{invalida ? `${cred} cr · não cabe mais na sua grade` : `${cred} cr · ${motivo}`}</span>
          {!invalida && (
            <button type="button" className={s.manter} onClick={onManter}>
              Manter
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// "Ficou de fora: …" e avisos de quando nada foi sugerido
export function NotaSugestao({ linhas, onFechar }) {
  if (!linhas || linhas.length === 0) return null;
  return (
    <div className={s.nota} data-nota-sugestao>
      <div className={s.notaTexto}>
        {linhas.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      {onFechar && (
        <button type="button" className={s.fecharNota} onClick={onFechar} aria-label="Fechar o aviso" title="Fechar">
          ×
        </button>
      )}
    </div>
  );
}
