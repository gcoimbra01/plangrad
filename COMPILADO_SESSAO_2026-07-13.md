# COMPILADO — Sessão 13/07/2026 (Onboarding e fluxo guiado)

## Contexto
Gabriel assumiu o papel de cliente; Claude atuou como gerente de projeto (planejar → subagentes → verificar). Melhorias vindas de feedbacks de uso reais. Uma sessão anterior foi interrompida pelo limite de uso NO MEIO da implementação e deixou `src/App.js` **sem compilar** (usava `IntroAba`/`BotaoProxima` sem defini-los) — corrigido nesta sessão.

## O que foi entregue

### 1. Histórico sem verde
Aba 1: não-feita = branco (visual do "trancado"), concluída = cinza ao clicar. Condição `mode === "historico"` dentro do `cardMateria`; Planejar intocado (verde continua lá). Legenda do rodapé ajustada por aba.

### 2. Gate do Planejar
Aba 2 bloqueada (card no lugar do grid) enquanto o histórico estiver vazio. Card: "Antes de planejar, preencha o seu Histórico", com explicação para calouros (na UFSC o 1º semestre já vem montado) e caminho para reprovados: botão "Não concluí nenhuma matéria — continuar" → override em localStorage `ufsc_<curso>_planejar_sem_hist`. Desbloqueio automático com ≥1 matéria marcada. O antigo banner `dicaHistorico`/"Sou calouro, continuar aqui" foi substituído por esse mecanismo.

### 3. Grade auto-expande
Ao entrar na Grade com matérias do plano e nada selecionado, a 1ª matéria abre sozinha (useRef + useEffect, só na inicialização; não briga com o usuário depois).

### 4. Onboarding (spec de subagente designer, textos prontos)
- Helpers em App.js: `irParaAba` (troca de aba + scroll ao topo), `IntroAba` (faixa com borda colorida), `BotaoProxima`. Replicados inline em Grade.js/Relatorio.js (sem import circular). `GradeHoraria` ganhou prop `onProxima`.
- Aba 0 reestruturada: headline "PlanGrad — planeje sua grade na UFSC", subheadline, "para quem é", 4 passos em cards numerados nas cores das abas, bloco de credibilidade (CAGR/MatrUFSC + privacidade "dados só no navegador"), aviso amarelo encurtado, "Comece aqui: escolha seu curso", confirmação do curso ativo, botão "Começar pelo Histórico →".
- IntroAba no topo das abas 1–4 (Planejar com variante desktop/mobile) + botão "próxima etapa" no fim de cada aba (Relatório é o fim: mensagem "Boa sorte na matrícula!" + e-mail).
- Extras aprovados pelo gerente: legenda das cores do hover (#fef08a/#ffedd5/#fca5a5, só desktop+planejamento), separador "›" na nav (fluxo sequencial), estados vazios no grid, tooltip Mín/Esp/Máx. **Não feito (aguarda Gabriel): barra de progresso do curso** (proposta 6 da ideação — custo médio, dados já existem em `stats`).
- paddingBottom do container: 100→140px (BotaoProxima não fica atrás da legenda fixa).

## Números finais
- `src/App.js` 1455 linhas · `src/Grade.js` 890 · `src/Relatorio.js` 553.
- Testes: **35/35** — `teste_responsivo.js` 22 asserções (era 12; novas: histórico sem verde, gate + override, auto-expand, textos de intro) · `teste_relatorio.js` 13 (era 12; nova: intro + despedida). Verificados DUAS vezes (executor + verificação independente do gerente).
- `preview/bundle.js` regenerado: md5 `f0741dd8c3fe9598a7c1fda65b94d207` (1.467.928 bytes).

## Descoberta operacional importante (gotcha novo)
O mount do OneDrive no sandbox pode servir versões **estagnadas** de arquivos EXISTENTES editados via Read/Edit — a edição vai para o Windows real, mas o bash continua lendo a versão velha (App.js aparecia com 1089/1455 linhas). Arquivos **novos** aparecem frescos. Workaround: para compilar/testar, escrever cópias com nomes novos em /tmp (conteúdo vindo do Read) e compilar delas. **A verdade é sempre o Read.** Obs.: strings acentuadas ficam escapadas (\u) no bundle minificado — grep por substrings sem acento.

## Limpeza
Cópias auxiliares da sessão (`src/_bApp.js`, `_bGrade.js`, `_bRel.js`, `__mounttest.txt`, `__bigprobe.txt`, `scripts/_bresp.js`, `_brel.js`) movidas para `apagar/aux_sessao_1307/`. Gabriel deleta a pasta `apagar/` inteira no Windows quando quiser.

## Pendências do Gabriel (Windows)
1. Deletar a pasta `apagar/`.
2. `npm install` antes do próximo `npm start` (jspdf novo).
3. Testar o fluxo novo no navegador/celular (validação visual — os testes cobrem comportamento, não estética).
4. Subir pro GitHub (guia pronto) e depois deploy (Vercel).
5. Decidir: barra de progresso do curso (proposta pendente) + próximas sugestões de feedback.
