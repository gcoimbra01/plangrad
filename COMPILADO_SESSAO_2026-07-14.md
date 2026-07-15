# Compilado de Sessão — 14/07/2026: Fix da Previsão de Conclusão (Esp data-driven)

> Continuação direta da sessão de 13/07 (features horas + sugestão), mesmo modelo: **Gabriel = cliente, Claude = gerente**, execução por subagentes com verificação independente do gerente. Sessão curta e focada num único bug reportado pelo Gabriel.

## O bug reportado

"Meu curso tem 10 semestres e a previsão está em 11 — mesmo já tendo feito matérias e pegando acima do ritmo padrão."

## Diagnóstico (gerente, antes de despachar)

- A fórmula da previsão estava certa: `restante ÷ ritmo`, com `restante` = obrigatórias que faltam + carga mínima de optativas que falta.
- A **régua** estava errada: `espCred={18}` **hardcoded** no wrapper `App()` (comentário "valor padrao de creditos"). Nenhum curso do CTC tem média de 18 cr/fase — cálculo com o database real deu médias de **20,0 a 25,6**:

| Curso | Total (obrig + opt mín) | Média/fase | Previsão do zero @18 |
|---|---|---|---|
| prod_plena | 230 cr | 23,0 | 13 semestres |
| prod_mecanica | 249 cr | 24,9 | 14 semestres |
| mec_novo | 236 cr | 23,6 | 14 semestres |
| cco (8 fases) | 200 cr | 25,0 | 12 semestres |

- Agravante: `ESP_CRED` também é o alvo do greedy da sugestão de matérias e aparece no tooltip Mín/Esp/Máx — a régua errada contaminava três lugares.

## Correção (escolhida pelo Gabriel entre 3 alternativas)

**Esp real por curso**: `espCredDoCurso(db, limites)` em `src/sugestao.js` =
`ceil((credObrigTotal + ceil(cargaOptativas/18)) / nFases)`

- `credObrigTotal` = soma dos créditos das obrigatórias; `credOptAlvo` usa a MESMA fórmula do `restante` (18h = 1 crédito) para não divergir de semântica; `nFases` = maior fase entre as obrigatórias (8/9/10 conforme o curso, sem hardcode); fallback 18 para db vazio.
- Calculado por `useMemo` no wrapper `App()`, recalcula ao trocar de curso; previsão, tooltip e sugestão herdam automaticamente via prop. `MIN_CRED=14` e `MAX_CRED=31` seguem fixos.
- Resultados: prod_plena **23**, prod_mecanica **25**, mec_novo **24**, cco **25**.

**Sanidade** (prod_plena, 40 cr feitos, plano de 26): restante 190 → semPadrao **9**, semRitmo **8**, saldo **+3**. Antes: 11. Coerente com 10 fases.

**Efeito colateral consciente:** a sugestão de matérias agora mira ~23-25 cr (fiel ao currículo), não 18.

## Execução em dois agentes (interrupção por limite)

1. **Agente Opus #1**: implementou tudo (sugestao.js +função, App.js wrapper, teste_sugestao.js seção 8 com 7 asserções) e foi **cortado pelo limite da sessão** antes do build. O gerente auditou via Read e confirmou as edições completas e corretas.
2. **Agente Opus #2**: recebeu o estado exato (tabela mount×Read) e fez só build+testes+verificação.
3. **Gerente**: re-executou a suíte de sugestão de forma independente na cópia fresca e conferiu md5 do bundle no mount antes de aprovar.

## Estado final

- App.js = 1722 linhas · sugestao.js = 276 · teste_sugestao.js = 285
- Testes **71/71**: 28 responsivo + 13 relatório + 30 sugestão (23 + 7 novas do Esp)
- Bundle: md5 `bffac8d9626ae53346f35ad9b49d418d` (idêntico /tmp e mount)
- CLAUDE.md atualizado (comando, regra de domínio "não voltar ao 18 hardcoded", estado atual)

## Gotchas (variante NOVA do mount)

- Mount estagnado de novo em TODOS os arquivos editados recentemente (App.js 1077 de 1722 etc.), resolvido com splice prefixo-mount + cauda-Read.
- **Variante nova**: `teste_relatorio.js` truncava **no meio da linha 101** (sem newline) — splice ingênuo concatenou lixo e gerou SyntaxError. Lição registrada: **sempre validar a fronteira do splice linha a linha** antes de concatenar.
- Nenhum lixo novo no OneDrive nesta sessão (trabalho todo em /tmp; único write no mount foi o bundle).

## Pendências (inalteradas + novas)

- Gabriel (Windows): deletar `apagar/`; `npm install`; **testar a previsão corrigida com seus dados reais** (se ainda parecer errada, trazer créditos feitos + plano para auditoria da conta exata); testar sugestão com MatrUFSC real; subir pro GitHub (guia em `COMO_SUBIR_NO_GITHUB.md`).
- Backlog segue: tunar pesos do score com histórico real, sugestão multi-semestre (v2), barra de progresso do curso, deploy (Vercel).
