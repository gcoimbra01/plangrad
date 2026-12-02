# COMPILADO — Sessão 14/07/2026 (Relatório: bug Grade→Relatório + redesign)

> Segunda sessão do dia 14/07. A primeira (fix do Esp/previsão) já está no `CLAUDE.md`.
> Gabriel como cliente; foco em dois pedidos: (1) bug de matéria da Grade não
> aparecer no Relatório; (2) deixar o Relatório mais estético/organizado.

## Pedidos do Gabriel

1. **Bug:** matéria selecionada pela aba **3.Grade** não aparecia no Relatório.
   (Ele primeiro disse "Planejar", depois corrigiu para **Grade**.)
2. **Estética:** Relatório tem informação útil mas "espremida" — quer mais
   estético, com títulos e o que mais fizer sentido.

## Diagnóstico do bug (em duas camadas)

**Camada 1 — extras da Grade não iam para o plano.**
`adicionarMateria` (Grade.js) só gravava em `prefs.extras` (local da Grade),
nunca no `plan`. O Relatório listava disciplinas com `db.filter(m => plan.includes(m.id))`,
então a matéria adicionada na Grade aparecia na seção "Grade de Horários"
(que vem do snapshot) mas sumia da lista de disciplinas e do total de créditos.

**Decisão do Gabriel (perguntei antes de corrigir):** matérias selecionadas na
Grade devem ser **iguais** às selecionadas no Planejar — plano unificado. Ou seja,
adicionar na Grade passa a confirmar no plano (fica rosa no Planejar também).

**Camada 2 (relatada por ele depois do 1º fix) — matérias fora do currículo.**
Mesmo já entrando no `plan`, matérias adicionadas na Grade que **não existem no
currículo (`db`)** continuavam sumindo da lista, porque `materiasPlan` filtrava
por `db`. Essas matérias (busca do MatrUFSC, ex.: optativa de outro curso) só têm
nome/créditos no snapshot da Grade, não no `db`. Também **não** eram contadas no
`stats.credPlan` do App (que só itera o `db`).

## O que foi implementado

### 1. Unificação Grade↔Planejar (fix camada 1)
- **`src/App.js`** — `GradeHoraria` ganhou prop `onAdicionarAoPlan={(id) => setPlan(p => p.includes(id) ? p : [...p, id])}` (ao lado do já existente `onRemoverDoPlan`).
- **`src/Grade.js`** — destructure de `onAdicionarAoPlan`; `adicionarMateria` agora chama `onAdicionarAoPlan(codigo)` (fallback ao antigo `prefs.extras` se o pai não passar o callback).
- **`src/Grade.js`** — effect de **migração** (`migrouExtras` via `useRef`): extras antigos que ficaram só na Grade (localStorage de sessões anteriores) são movidos para o `plan` uma única vez, e `prefs.extras` é zerado. Assim nada fica órfão.
- `removerMateria` já sincronizava com o plano (`onRemoverDoPlan`) — inalterado.

### 2. Relatório passa a listar TODO o plano (fix camada 2)
- **`src/Relatorio.js`** — `materiasPlan` reescrito: `plan.map(id => db match ?? snapshot match ?? {id, nome:id, cred:0, fase:null, foraCurriculo:true})`. Precisou reordenar: `snapshot` e novo `snapInfo` (índice por código do snapshot) são definidos ANTES de `materiasPlan`.
- **`src/Relatorio.js`** — novo `credPlanTotal` = soma dos créditos das disciplinas listadas (inclui fora do currículo). Substitui `stats.credPlan` em: total da tabela (página e PDF), sub do título da seção 1, card "Selecionado" da Análise e linha "Créditos Selecionados" do .txt. **`stats.*` continua alimentando "Faltam"/previsões** (base curricular).

### 3. Redesign do Relatório (página + PDF)
- Componentes novos em `Relatorio.js`: `SecaoTitulo` (nº em pílula colorida + título + subtítulo) e `StatCard` (label + número grande + sub).
- **Página:** cabeçalho com nome do curso e data; seções numeradas ("1. Disciplinas selecionadas", "2. Grade de Horários", "3. Análise do plano"); a Análise virou grid de 4 cards (Selecionado / Faltam / Ritmo padrão / Seu ritmo) em vez de bullets; container mais largo/arejado (maxWidth 860, mais padding).
- **PDF:** faixa de cabeçalho azul preenchida; linha de 4 cards de resumo no topo (roundedRect); helper `secao(num,titulo,cor,y)` com barra de acento; tabela de disciplinas com `alternateRowStyles`; removida a tabela "Análise" duplicada do fim (virou os cards do topo). Rodapé por página mantido.

### 4. Fix de ESLint (apareceu no `npm start` do Gabriel)
Depois do `npm install`, o CRA passou a acusar `Definition for rule 'react-hooks/exhaustive-deps' was not found` (regra não registrada no ambiente dele) em `Grade.js:408` e `Relatorio.js:138`. Troquei os `// eslint-disable-next-line react-hooks/exhaustive-deps` por `// eslint-disable-next-line` genéricos (não citam a regra ausente → não quebram; e ainda suprimem se a regra voltar). São os únicos 2 disables do `src`.

## Estado da verificação — IMPORTANTE

- **NÃO rodei os testes automáticos (71 asserções) e NÃO regenerei `preview/bundle.js`.** O sandbox Linux caiu no meio da sessão e não voltou: `RPC error -1: ensure user: useradd failed ... input/output error`. Ficou fora o resto da sessão.
- Consequência: **o `preview/bundle.js` está DESATUALIZADO** (o preview por clique-duplo mostra a versão antiga). A validação desta sessão foi feita pelo Gabriel via **`npm start`** (que lê o `src/` direto) — ele confirmou funcionando ("Perfeito!").
- **Pendente para a próxima sessão (quando o sandbox voltar):** regenerar o bundle e rodar as 3 suítes (responsivo + relatório + sugestão). Comando do bundle no `CLAUDE.md`. Provável ajuste no `teste_relatorio.js`: com a unificação, a matéria adicionada na Grade agora também aparece na seção "1. Disciplinas" — os asserts atuais checam a seção da Grade, então devem seguir passando, mas vale conferir.

## Decisão de domínio em aberto (aguardando Gabriel)

Matéria fora do currículo agora é **listada** e soma em "Selecionado", mas **não
altera a previsão de conclusão nem o "Faltam"** (esses vêm do `stats` do App, que
conta só o currículo). Deixei assim de propósito (optativa de outro curso não
deveria reduzir o que falta pra formar). Se ele quiser que contem na previsão
também, é mexer na lógica do `App.js` — não fiz por conta própria.

## Efeito colateral consciente da unificação

Como qualquer matéria adicionada na Grade entra no plano, se ele adicionar lá uma
matéria **sem os pré-requisitos**, ela aparece como "planejada" (rosa) no Planejar
e conta créditos/previsão. É coerente com "Grade = Planejar". Avisei; ele topou.

## Infra / próximos passos combinados

- **Gabriel vai tirar o projeto do OneDrive** numa próxima sessão (ex.: `C:\Projetos\PlanGrad`) para acabar de vez com as armadilhas do mount (arquivos truncados/cloud-only, git que não roda aqui, zips que falham) — e aproveitar para subir no GitHub (guia em `COMO_SUBIR_NO_GITHUB.md`). Depois de mover, precisa **reconectar a nova pasta no Cowork**. Ofereci ajuda no processo.
- Gotcha do mount reconfirmado nesta sessão: `cp` pelo bash trouxe App.js/Grade.js/Relatorio.js **truncados** (cloud-only). As ferramentas Read/Edit veem a versão completa (fonte da verdade). Não deu pra contornar via `/tmp` porque o sandbox caiu antes.

## Arquivos alterados nesta sessão
- `src/App.js` — prop `onAdicionarAoPlan` no `GradeHoraria`.
- `src/Grade.js` — prop nova; `adicionarMateria`→plano; effect de migração de extras; eslint genérico.
- `src/Relatorio.js` — redesign (SecaoTitulo/StatCard, cabeçalho, seções, cards, PDF); `materiasPlan`/`snapInfo`/`credPlanTotal`; eslint genérico.
- (Contagens de linha não remedidas — sandbox fora do ar.)
