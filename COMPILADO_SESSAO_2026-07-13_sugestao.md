# Compilado de Sessão — 13/07/2026 (3ª sessão do dia): Horas + Sugestão de Matérias

> Sessão com modelo novo de trabalho: **Gabriel = cliente, Claude = gerente de projeto**, execução por subagentes (feature 1: Opus; feature 2: Fable). Gerente verificou cada entrega de forma independente (re-rodou testes, conferiu diffs e md5).

## Feature 1 — "Bug" dos pré-requisitos de horas

**Veredito da investigação: o sistema JÁ contava horas.** A cadeia funciona de ponta a ponta: `gerar_db_v3.js` lê a coluna "Pré CH" do PDF → 108 matérias com `reqHoras > 0` no database → `App.js` só marca `disponivel` se `horasFeitas >= reqHoras` (`horasFeitas` = créditos concluídos × 18). A impressão de bug vinha de **zero feedback visual**: matéria bloqueada só por horas ficava branca sem explicação, e o hover vermelho ignorava horas.

**Entregue (minimalista, escolha do Gabriel):**
- Selo discreto `⏱ Nh` (stone `#78716c`, 0.65rem) no card de matéria não concluída/planejada com horas insuficientes, com `title` completo. Desktop + mobile.
- Linha dinâmica no rodapé do hover (desktop): "⏱ requer Nh de curso — você tem Mh".
- `stats` agora expõe `horasFeitas`.
- +3 asserções no `teste_responsivo.js`.

## Feature 2 — Sugestão inteligente de matérias

Motivação: o sistema de sugestão da UFSC é ruim. Especificação fechada com o Gabriel via perguntas estruturadas.

**Arquitetura:** lógica pura em `src/sugestao.js` (247 linhas, sem React) + orquestração no App.js (fetch, estado, render). Testada isoladamente por `scripts/teste_sugestao.js` (23 asserções, roda com node puro, sem jsdom — funciona direto no mount).

**Score** (pesos em constantes: `PESO_DESTRAVA_DIRETO=3`, `PESO_DESTRAVA_INDIRETO=1`, `PESO_ATRASO_FASE=2`, `PESO_OBRIGATORIA=2`):
- +3 por matéria não concluída que a tem como pré-requisito direto; +1 por descendente indireto recursivo (quem é direto por um caminho conta só como direto — mesmo critério do hoverPreview)
- +2 × (faseEstimada − fase); `faseEstimada` = maior fase com >50% das obrigatórias concluídas (mín. 1); optativas (fase 0) sem esse bônus
- +2 se obrigatória

**Seleção greedy:** complementa `credPlan` até atingir/ultrapassar `ESP_CRED` (para na primeira que atinge — "focar no mínimo desde que ≥ esperado", palavras do Gabriel).

**Horários (MatrUFSC):** duas matérias são 100% incompatíveis se toda turma de A conflita com toda turma de B. Cortadas aparecem marcadas "incompatível com X" (transparência foi exigência explícita — nada some silenciosamente). Sem turmas no semestre = não sugere, com motivo. Fetch falhou = sugere só por score, com aviso. Semestre/campus: chave de prefs mais nova da Grade → snapshot (campus por extenso → sigla) → default (index.json[0] + FLO).

**UX:** botão "✨ Sugerir matérias" na barra sticky do Planejar (loading "Buscando turmas..."); sugeridas ganham contorno rosa `#db2777` + motivo curto no card (ex: "destrava 27 · fase atrasada"); confirmação é o clique normal (o destaque some ao virar rosa); confirmar não limpa a lista, mexer no Histórico limpa; 2º clique no botão limpa; nada persiste em localStorage; chip "Sugerida" na legenda.

**Sanidade validada** (Eng. Produção, fases 1-2 concluídas, plano vazio): faseEstimada=2, sugere EPS7000 (destrava 27, score 39), EPS2330 (destrava 22), EMC5201, FSC5113, EPS7060, EMC5405 = 21 cr para Esp 18.

## Estado final

- App.js = 1712 linhas · sugestao.js = 247 (novo) · teste_sugestao.js = 242 (novo)
- Testes **64/64**: 28 responsivo + 13 relatório + 23 sugestão (gerente re-executou a suíte de sugestão de forma independente)
- Bundle regenerado: md5 `9dabf148fedb6b3f1524670463dde1eb` (mount = /tmp)
- Feature 1 confirmada intacta após as edições da feature 2

## Gotchas reconfirmados (2×)

- Mount serviu App.js/Grade.js/Relatorio.js/testes **truncados/estagnados no bash mesmo sem edição**. Workaround que funcionou nas duas execuções: splice validado por fronteira (prefixo íntegro do mount via `head -N` + cauda obtida via Read escrita em arquivos NOVOS via heredoc), compilação a partir de /tmp, `cp` (nunca rename) para o mount.
- `rm` no mount pode falhar → lixo movido com `mv` para `apagar/build_horas_temp/`.
- DNS do sandbox bloqueou `matrufsc.github.io` no node (EAI_AGAIN) — caminho de horários coberto por testes unitários com fixtures.

## Pendências

- Gabriel (Windows): deletar `apagar/`; `npm install`; testar as duas features no navegador (`npm start`); subir pro GitHub.
- Decisão futura: tunar pesos do score com o histórico real do Gabriel; v2 da sugestão em múltiplos semestres (ideia dele, adiada); barra de progresso do curso (backlog).
