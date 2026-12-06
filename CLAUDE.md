# CLAUDE.md — PlanGrad (Planejador de Grade UFSC)

> Decisões com data: `DECISOES.md`. Backlog: issues do GitHub. Regras de integralização dos 20 currículos (optativas, extensão, estágio, TCC, atividades complementares), lidas dos PDFs: `docs/regras_integralizacao.md`. Histórico das sessões de julho/2026 (quando o projeto rodava no Cowork): `docs/historico/`, só para consulta.

## O que é

App React (Create React App) que lê os currículos oficiais do CAGR (PDF), deixa o aluno marcar o histórico, planejar o semestre, montar a grade com as turmas do MatrUFSC e gerar um relatório em PDF. **16 cursos do CTC, 20 currículos** (alguns cursos têm a versão dos alunos atuais e a de quem entra em 2027.1). Projeto solo do Gabriel, com dois objetivos: produto útil e aprender programação.

- **No ar:** https://www.plangrad.com.br (desde 03/12/2026). A Vercel publica sozinha a cada push na `main` do repositório público `gcoimbra01/plangrad`.
  - **Domínio:** `plangrad.com.br`, registrado no Registro.br no nome do Gabriel (vence em 03/12/2027). DNS do próprio Registro.br, em **modo avançado**: `A plangrad.com.br → 216.198.79.1` e `CNAME www → b35c5087c31b1e35.vercel-dns-017.com` (valores dados pela Vercel). Mudança na zona leva alguns minutos para sair.
  - **Na Vercel:** `www.plangrad.com.br` é o endereço principal; `plangrad.com.br` e `plangrad.vercel.app` redirecionam para ele (308, mantendo caminho e `?`). O `index.html` declara o `canonical`; `robots.txt` e `sitemap.xml` apontam para o www.
  - **Endereço oficial no código:** `ENDERECOS_OFICIAIS` em `src/rastreio.js` (é o que marca o evento como `producao`). Domínio novo = atualizar essa lista, senão o uso real vira "teste" e some dos gráficos do PostHog.
- **Abas:** 0 Início · 1 Histórico · 2 Planejar · 3 Grade · 4 Relatório.
- **E-mail exibido no site:** `ogabriel.coimbra@gmail.com`.
- **Analytics:** PostHog (projeto 512973, host US). Chave em `REACT_APP_PUBLIC_POSTHOG_KEY` / `_HOST`: configurada na Vercel **só em produção** (os links de teste rodam sem PostHog) e no `.env` local (fora do git). Sem a chave, o app funciona sem analytics.
  - **Eventos próprios (#25)** em `src/rastreio.js`: `curso_escolhido` (curso, currículo e situação: ok/falta/incompleto), `aba_aberta`, `historico_marcado`, `sugestao_usada` (com `pela_equivalente`), `plano_confirmado`, `grade_montada` (com `equivalentes`: quantas usadas no lugar de matéria sem turma), `pdf_baixado`, `txt_baixado`, `curriculo_pedido` (clicou para pedir um currículo que falta), `historico_importado` e `historico_importacao_erro` (importar pelo PDF), `fase_marcada_inteira` (fase, marcar/desmarcar, quantas), `optativa_marcada` (de onde veio: lista, equivalente, outro curso, manual, vaga de pós), `falta_aberta` (abriu o painel da faixa "Falta para se formar", com a aba), `optativas_abertas` (abriu a gaveta das optativas: pelo quadro do topo, `cartao`, ou pela `faixa`), `trancada_explicada` (tocou/clicou numa trancada no Planejar; `motivo`: horas, materias ou ambos), `optativa_planejada` (pôs uma optativa no plano pela gaveta do Planejar; `origem`: lista, sugerida, busca, outro_curso). `optativas_abertas` tem também a origem `planejar`. Na Grade (06/12): `conflitos_mostrados` (tocou em "Mostrar só os conflitos"; quantos), `outra_turma_usada` (usou a turma sugerida para resolver um conflito), `conflito_resolvido` (o modo "só os conflitos" terminou sem conflito); `grade_montada` ganhou `conflitos` e `compromissos` (quantos); `compromisso_criado` (criou um compromisso fixo; quantos tem agora). Só contagens e o código do curso, **nunca códigos de matérias**. Histórico, plano e grade saem 4 s depois do último clique (ou na hora, se a aba do navegador for escondida).
  - Todo evento leva `curso`, `ambiente` (`producao` / `teste` / `local`) e, nos navegadores marcados com `?interno=1`, `interno: true` (`?interno=0` desmarca).
  - **Filtro de tráfego interno ligado no PostHog (02/12)**, padrão dos gráficos novos: lista "Internal / Test users" + `ambiente` diferente de teste/local + `interno` não definido. Conferido: os dados antigos (sem `ambiente`) continuam contando.
  - Conferir sem PostHog: no console, `localStorage.setItem("plangrad_debug_eventos", "1")` e recarregar. Cada evento aparece como `[PlanGrad evento]`.

## Como trabalhamos (desde 02/12/2026)

- **Papéis:** Gabriel decide o produto e aprova cada entrega. Claude implementa, testa e explica as decisões técnicas no PR (por que X e não Y), sem tutorial.
- **Fluxo:** Claude trabalha numa cópia na nuvem, **uma branch por melhoria**. Push → a Vercel gera um link de teste da branch → PR com o que mudou e como testar → Gabriel testa no PC e no celular → merge na `main` → site atualizado. **Nada vai direto para a `main`.**
  - Os links de teste da Vercel exigem login na Vercel (proteção padrão do projeto). O painel do navegador do app desktop do Gabriel está logado na Vercel, então **Claude testa o link antes de pedir aprovação**.
  - Esse navegador está fora das estatísticas do PostHog (opt-out gravado no localStorage do site; no www.plangrad.com.br, marcado com `?interno=1` em 03/12), para os testes não sujarem os dados.
  - **Exceção:** PR **só de documentação** (sem mudar o site) Claude mesmo faz o merge e avisa o Gabriel. PR que mexe no site sempre espera o teste e a aprovação dele.
- **Cada melhoria segue:**
  1. Problema e evidência (feedback, dado do PostHog, rodada de teste).
  2. Critério de pronto escrito do ponto de vista do estudante que **não lê** nada.
  3. Para mudança de tela: rascunho visual antes de programar.
  4. Implementação, testes, build.
  5. Link de teste, aprovação, merge.
- **Pronto = bem feito:**
  - Funciona no celular e no PC (metade dos usuários está no celular).
  - Estados vazio e de erro tratados.
  - Buscas ignoram acento, maiúscula e espaço no código.
  - Teste automático novo para a mudança.
  - Nada depende de ler instrução.
- **Backlog:** issues do GitHub. Etiquetas de tipo (`bug`, `feedback`, `funcionalidade`, `técnico`) e de área (`P3 · optativas` … `P7 · campi`). Cada PR fecha a(s) issue(s) que resolve.
- **Plano:** issue **#31** ("Plano da v2.0") + um milestone por entrega. Sem prazo por semana: objetivos e tarefas, com uma **revisão e replanejamento ao fim de cada entrega**.
- **Dados pessoais:** o repositório é público. **Nunca** colocar histórico, notas ou dados reais de aluno em código, testes, issues ou PRs: testes só com dados inventados. Documento pessoal enviado pelo Gabriel serve só para entender o formato e não é guardado.
- **Decisões:** uma ou duas linhas com data no `DECISOES.md`.
- **Mensagens para o Gabriel:** em português simples, dizendo o que mudou e o que testar, **sem depender de números de issue/PR** (eles o confundem). Ele aprova o merge com uma frase ("pode fazer o merge"). Ele usa ditado por voz: "dar margem" = "dar merge".
- **Rascunhos visuais:** canvas de Design no claude.ai do Gabriel (privados). Página inicial: https://claude.ai/artifact/7RhNsEiT97L9xKApJyMLaV · importação: https://claude.ai/artifact/BBCbvZ24CEUeXMUBuGumTz · ícone: https://claude.ai/artifact/V9jRHTj8FDse3eVKBvWQWv · optativas e "o que falta": https://claude.ai/artifact/7k3SV4HEf5zBCfF5nnkGXG · equivalências, estágio e Grade: https://claude.ai/artifact/7t6tonRLCjnxQTHsC7sJdS · horas de pré-requisito e optativas no Planejar: https://claude.ai/artifact/P7AniE7vgUKvt9XBWvoHuH · Grade: conflitos, turmas que não cabem, vagas e "Sugerir matérias": https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln (gerado por script: as telas foram montadas em Python numa pasta da sessão; para mudar, editar o canvas direto). Exemplos sempre inventados, nunca parecidos com o histórico dele.
- **Ajuste pequeno de tela já aprovada** (texto, tamanho, destaque) pode ir direto para o link de teste, que serve de rascunho.
- **Estilo (CSS):** migração **gradual** para CSS Modules (`Componente.module.css`). Componente novo ou mexido migra **inteiro**: estilo inline sempre ganha do CSS, e misturar os dois no mesmo elemento gera conflito. O resto continua inline até ser mexido. Testado em 02/12: funciona no CRA, no esbuild do preview e no Vite.
- **Repositórios:** hoje se trabalha no público (`plangrad`). O privado (`plangrad-dev`) está parado em 14/07 e fica guardado. Com o site em uso pleno (2027.1), a ideia é copiar a `main` para o privado, ligar a Vercel ao privado e deixar o público como vitrine, atualizado a cada lançamento.
- **Máquina do Gabriel:**
  - O projeto está em `C:\Projetos Dev\Antigravity\Facilitador de Matrículas`, ainda aninhado no repositório do Antigravity, que ele não usa mais. Separar numa pasta própria quando formatar o PC.
  - Lá, a `main` acompanha o remoto `public`; para atualizar, `git pull`.
  - `npm start` só roda lá.

## Comandos (na cópia da nuvem)

| Comando | O quê |
|---|---|
| `npm ci` | instala as dependências do lock |
| `CI=true npm run build` | build igual ao da Vercel (warning do ESLint vira erro) |
| `npm run db` | regenera o database (`gerar_db_v3` + `merge_db`) |
| `node scripts/teste_sugestao.js` | 43 asserções da lógica pura de `src/sugestao.js` (inclui o Esp de cursos reais e a sugestão pelas turmas da equivalente) |
| `node scripts/teste_responsivo.js` | 52 asserções jsdom contra `preview/bundle.js` (inclui as buscas no celular e no PC e as matérias de mesmo nome na Grade) |
| `node scripts/teste_busca.js` | 49 asserções da busca tolerante (`src/busca.js`), com casos da rodada de testes, o database real e a marca do currículo |
| `node scripts/teste_relatorio.js` | 13 asserções do Relatório contra `preview/bundle.js` |
| `node scripts/teste_database.js` | 125 asserções de sanidade do `database.js` gerado: optativas na fase 0, fases sem buraco, código e currículo lidos da capa, inalcançáveis, fatos da última atualização dos PDFs, carga de optativas e de onde veio, regra do que conta como optativa, nomes inteiros (de 3 linhas ou quebrados na virada da página), estágio de caminhos (exceções documentadas no próprio teste) |
| `node scripts/teste_optativas.js` | 44 asserções da lógica das optativas (`src/optativas.js`) com o database real: separar optativas, vagas de pós e atividades; contar horas com as regras de cada currículo; busca na lista e em outros cursos (com equivalência); estágio e TCC |
| `node scripts/teste_cartoes_historico.js` | 104 asserções jsdom do quadro "Optativas" no topo (horas, onde fica no celular e no PC) e da gaveta (abrir, fechar pelo × e pelo Esc, foco, some fora do Histórico, ordem enxuta, lista e requisitos fechados por padrão, texto da busca conforme a regra do currículo) e dos cartões de optativas e de outros requisitos no celular e no PC (SIN, Produção, Mecânica 2025.1, Arquitetura), com o gancho `window.__plangradMatrufscTeste` no lugar do MatrUFSC |
| `node scripts/teste_cursos.js` | 47 asserções do catálogo da página inicial (`src/cursos.js`): faixas de entrada de cada curso, escolha salva, e-mail, curso a partir do histórico |
| `node scripts/teste_historico.js` | 41 asserções da leitura do Histórico Síntese (`src/historico.js`) com um histórico INVENTADO (`scripts/historico_falso.js`): colunas, quebra de página, pedaços colados, regra de aprovação, e um PDF falso gerado pelo jsPDF e lido pelo pdf.js de verdade |
| `node scripts/teste_importacao.js` | 31 asserções da importação (`src/importacao.js`): o que marcar e o código que fica salvo (o feito, não o do currículo), equivalências, gêmeas (Automação), "Confira", fora do currículo, troca de curso, currículo que falta, erros |
| `node scripts/teste_importar.js` | 80 asserções jsdom do fluxo de importar no celular e no PC (página inicial, mesmo curso, outro curso, arrastar no PC, erros), com o gancho `window.__plangradLerPdfTeste` no lugar do pdf.js |
| `node scripts/teste_marcar_fase.js` | 15 asserções jsdom do botão "Marcar a fase inteira" no Histórico, no celular e no PC (marca só a fase, desmarca sem mexer nas outras, some no Planejar) |
| `node scripts/teste_trancada.js` | 47 asserções do pré-requisito de horas e do "por que está trancada" (`src/porQueTrancada.js` com o database real e, em jsdom no celular e no PC, um aluno inventado de Alimentos): selo "Faltam Nh de curso" com barrinha só no Planejar, trancada sem transparência, folha/janelinha (horas, plano que libera, matérias que faltam), Esc, "Entendi", clicar fora, evento, optativa de outro curso somando nas horas |
| `node scripts/teste_optativas_planejar.js` | 75 asserções das optativas no Planejar: lógica de `src/planoOptativas.js` (motivos, situação de cada optativa, horas contando o plano, catálogo do semestre) e, em jsdom no celular e no PC, com um aluno inventado de Alimentos e turmas inventadas (`window.__plangradTurmasTeste`): lista antiga fora, quadro do topo, gaveta, "Dá para cursar em 2027.1" (sugeridas primeiro, depois a ordem do currículo), lista toda com as acinzentadas no fim e o motivo de cada uma, "Pôr no plano", "No seu plano", "Tirar", matéria de outro curso no plano, eventos, Esc e troca de aba |
| `node scripts/teste_atividades.js` | 32 asserções das atividades que contam como optativa: a regra no database (Civil, Mecânica 2025.1, Elétrica sem o intercâmbio de 0 créditos, Automação; nenhum outro currículo), a conta de `contarOptativas` (dentro da lista ou junto com as livres, com o limite) e, em jsdom no celular e no PC, a dica no cartão, a etiqueta em "Outros requisitos", o quadro mudando ao marcar a ECV2905 e o aviso de Elétrica com outros cursos + atividades |
| `node scripts/teste_equivalencias.js` | 67 asserções da lógica das equivalências (`src/equivalencias.js`) com o database real: as gêmeas dos 20 currículos (e as que não são), cumprida pela gêmea ou por código de fora, etiqueta normal/negrito, desmarcar, pré-requisito nos dois sentidos, optativa usada por obrigatória, contas por vaga (obrigatórias, "Falta", Esp), estágio de Elétrica e Eletrônica, busca da gaveta, equivalentes com turma (Grade) |
| `node scripts/teste_equivalencias_tela.js` | 60 asserções jsdom no celular e no PC: Automação (DAS5332 some, EAS5332 com "Equivalente (DAS5332)", clique desmarca o código que cumpria, faixa por vaga), Elétrica (caixa do estágio, "Não precisa", "Marcar a fase inteira" sem o estágio), Eletrônica (EEL7013 destrava a EEL7093 no Planejar, estágio marcado na gaveta), gaveta (EEL7521 vale pela EEL7522) |
| `node scripts/teste_grade_equivalente.js` | 50 asserções jsdom da Grade no celular e no PC, com turmas inventadas de Computação 2027.1: pergunta na linha ("Trocar para a INE5421", "Trocar para as duas"; só a matéria apagada, o "sem turmas" não), aviso quando a equivalente também não tem turma ou já está na grade, troca guardada, plano intacto, grade montada e Relatório com a matrícula na equivalente, Desfazer e × |
| `node scripts/teste_conflitos.js` | 47 asserções da lógica dos conflitos (`src/conflitos.js`) com turmas inventadas de Mecânica 2025.1: horários em texto ("seg e qua 08:20"), vagas ("40 vagas", "12 livres", "Lotada", "0 vagas"), lotada fora das combinações, dois conflitos em pares, três que só não cabem juntas, saída por outra turma (e a lotada que caberia), turmas que não cabem com e sem conflito, quem fica de fora no Relatório (a mais de baixo) |
| `node scripts/teste_grade_conflitos.js` | 110 asserções jsdom da Grade no celular e no PC, com o aluno inventado do rascunho: barra laranja, "Conflito com X (ter 10:10)" na linha sem mudar a ordem, choques na grade, Relatório com quem ficou de fora, modo "só os conflitos" (grupos, outra turma, lotada que caberia, ×, "✓ Conflito resolvido", Voltar), painel de turmas (ordem, cinza, lotada desmarcada e "mesmo assim", "limpar turmas"), antes da matrícula ("40 vagas", "sem vagas oferecidas"), três juntas |
| `node scripts/teste_compromissos.js` | 22 asserções da lógica dos compromissos fixos (`src/compromissos.js`): aulas ocupadas, "o dia todo", textos ("seg, qua e sex, 13:30–18:00"), formulário (sem dia, fim antes do início), nomes ("Compromisso 2"), e o compromisso no motor de conflitos ("EPS5229 × Estágio", turma cinza, quem sai no Relatório é a matéria) |
| `node scripts/teste_grade_compromissos.js` | 58 asserções jsdom no celular e no PC (aluno inventado de Mecânica 2025.1): criar (aviso sem dia, foco no nome, dias com `aria-pressed`), etiqueta, grade listrada, choque "EPS5229 × Estágio", barra, linha e turma cinza, modo "só os conflitos" com a linha do compromisso e "mude o compromisso", editar pelo grupo resolve o conflito, Esc, Relatório e remover |
| `node scripts/teste_plano_cumpridas.js` | 21 asserções jsdom no celular e no PC (aluno inventado de Produção): matéria marcada no Histórico, pela fase inteira ou já feita nos dados salvos sai do plano, da Grade e da grade do Relatório; desmarcar não devolve ao plano |
| `node scripts/teste_falta.js` | 51 asserções do "o que falta para se formar": a conta de `src/falta.js` com um aluno inventado de Produção (obrigatórias, optativas, estágio e TCC, atividades, textos da faixa) e, em jsdom no celular e no PC, a faixa em todas as abas menos o Início, o painel, os eventos, as linhas que abrem a gaveta das optativas e a seção do Relatório com e sem plano |
| `node scripts/comparar_curriculos.js <pasta>` | compara PDFs recém-baixados do CAGR com os do repositório (curso e versão lidos da capa) e diz o que mudou. Só informa |
| `node scripts/teste_rastreio.js` | 31 asserções da lógica pura dos eventos (`src/rastreio.js`) |
| `node scripts/teste_eventos.js` | 28 asserções jsdom do funil de eventos com um PostHog falso (gera um bundle próprio com o esbuild) |
| `node scripts/teste_inicio.js` | 44 asserções jsdom da página inicial contra `preview/bundle.js` (1ª visita, faixas, volta ao site, currículo que falta, Produção antes de 2023.1, ícone e abas do cabeçalho) |
| `node scripts/teste_icones.js` | 40 asserções do ícone do site: links do `public/index.html` apontam para arquivos que existem, tamanhos do ICO e dos PNGs, manifest, SVG só com formas (sem fonte nem emoji) |
| Regenerar preview | `npx esbuild src/index.js --bundle --loader:.js=jsx --jsx=automatic --minify --define:process.env.NODE_ENV='"production"' --define:process.env.REACT_APP_PUBLIC_POSTHOG_KEY='""' --define:process.env.REACT_APP_PUBLIC_POSTHOG_HOST='""' --external:pdfjs-dist --log-override:empty-import-meta=silent --outfile=preview/bundle.js` |

- O jsdom não está no `package.json`. Instale à parte e aponte o `NODE_PATH` para ele.
- **Sempre regenerar `preview/bundle.js` depois de mudar o `src` e rodar todas as suítes.** Depois de `npm run db`, o `teste_database.js` é obrigatório.
- Sem `--jsx=automatic` dá "React is not defined". Sem os `--define` do PostHog dá "process is not defined". `--external:pdfjs-dist` deixa o pdf.js fora do preview (os testes jsdom usam o gancho; sem a flag o bundle cresce ~530 KB); o aviso de `import.meta` é só do `lerPdf.js`, que não roda no preview.
- O "Not implemented: navigation" do jsdom no teste do relatório é ruído conhecido.
- As suítes jsdom antigas gravam `plangrad_curso` = Produção Plena antes de montar o app (o site não tem mais curso padrão).
- CSS Modules no preview: o esbuild gera `preview/bundle.css` sozinho; o jsdom ignora o CSS.
- **Testar a importação no link de teste com o pdf.js de verdade:** gerar um PDF inventado com `scripts/historico_falso.js` + jsPDF (`compress: true`, ~5 KB em base64) e, no navegador embutido, entregar ao último `input[data-importar-historico]` com `DataTransfer` + evento `change`. Nunca usar histórico real em teste.

## Arquitetura

| Arquivo | Papel |
|---|---|
| `src/App.js` | Componente principal: Histórico/Planejar, accordion no celular, navegação, sugestão (orquestração) |
| `src/Grade.js` | Aba Grade: turmas do MatrUFSC, combinações (backtracking ≤5000, em `conflitos.js`), conflitos e modo "só os conflitos", snapshot para o Relatório, troca pela equivalente com turma (`prefs.trocas`), lotada marcada mesmo assim (`prefs.turmasForcadas`) |
| `src/LinhaMateria.js` + `.module.css` | Uma matéria da lista da Grade (saiu do `Grade.js` em 05/12): no celular em duas linhas (o × ficava cortado); caixa "A X é equivalente. Gostaria de trocar para ela? · Trocar para a X" e etiqueta "↔ no lugar da Y · Desfazer"; em conflito, laranja claro com "· Conflito com X (ter 10:10)"; sem turma que conte, diz por quê ("todas as turmas estão lotadas", "sem vagas oferecidas") |
| `src/conflitos.js` | Conflitos e turmas que não cabem, lógica pura sem import: `gerarCombinacoes` (saiu do `Grade.js`), `analisarConflitos` (pares que não cabem de jeito nenhum + grupos de três ou mais que só não cabem juntas; textos, resumo da barra, um horário para cada matéria em conflito), `outraTurmaResolve`, `situacaoDosHorarios` (cabe ou "Conflito com X"), `combinacaoParcial` (Relatório), `situacaoVaga`/`textoVagas`/`turmaAtiva` (lotada e sem vagas fora, a não ser forçada), `textoCelulas` ("seg e qua 08:20") |
| `src/compromissos.js` | Compromissos fixos, lógica pura sem import: `aulasDoCompromisso`, `textoCompromisso`, `validarCompromisso`, `nomesDosCompromissos`, `compromissoComoMateria` (o compromisso como "matéria" de um horário só para `conflitos.js`), `novoId`, `INICIOS`/`FINS` (horários de aula da UFSC) |
| `src/CompromissosGrade.js` + `.module.css` | `BarraCompromissos` (etiquetas + "+ Compromisso", acima da grade), `FormCompromisso` (janela no PC, folha no celular, portal no `<body>`; Esc/Cancelar/tocar fora fecham), `LinhaCompromisso` (no modo "só os conflitos"). Nome diferente de `compromissos.js` de propósito (Windows) |
| `src/ConflitosGrade.js` + `.module.css` | `BarraConflitos` (laranja, "Mostrar só os conflitos"; no celular, resumida), `ModoConflitos` (grupos tracejados, saída por outra turma ou "tire uma das duas pelo ×"), `AvisoResolvido` |
| `src/GradeSemana.js` + `.module.css` | A grade da semana (saiu do `Grade.js` em 06/12): choques em laranja (`data-conflito`), pré-visualização tracejada (`data-preview`), coluna de horas fixa (`data-hora`) |
| `src/PainelTurmas.js` + `.module.css` | As turmas da matéria escolhida (saiu do `Grade.js` em 06/12): as que cabem primeiro, as que não cabem em cinza no fim, depois as lotadas/sem vagas; vagas "12 livres"; rodapé com a data das vagas |
| `src/Relatorio.js` | Aba Relatório: página, PDF (jsPDF/autotable), .txt, limpar dados. Seção "O que falta para se formar" na página, no PDF e no .txt |
| `src/falta.js` | "O que falta para se formar", lógica pura: `oQueFalta` (obrigatórias por fase, horas de optativas do cartão, estágio e TCC das fases, atividades), `textoFaixa`, `linhasResumo` (cada linha diz para onde leva no Histórico). Uma conta só para a faixa, o Relatório, o PDF e o .txt |
| `src/OQueFalta.js` + `.module.css` | `FaixaFalta` (faixa abaixo do cabeçalho em todas as abas menos o Início; no PC abre um painel embaixo, no celular uma folha por baixo, via portal no `<body>` para ficar acima da legenda fixa), `ResumoFalta` e `FaltaPorFase` (lista recolhida) |
| `src/sugestao.js` | Lógica pura, sem React: sugestão de matérias, Esp por curso e **leitura do JSON do MatrUFSC** (`lerDisciplinaMatrufsc`, `formatoMatrufscValido`, `extrairTurmas`) |
| `src/useMedia.js` | Hooks `useIsMobile()` (≤760px) e `useIsTouch()`. O estilo ainda é quase todo inline (ver "Estilo" acima) |
| `src/Inicio.js` + `.module.css` | Aba 0: escolher curso e faixa de entrada, cartão "Continuar", rodapé. `PaginaSemCurso` = 1ª visita, sem Planejador |
| `src/Cabecalho.js` + `.module.css` | Ícone do site (o "P de grade" desenhado em SVG no próprio componente: mudou o `favicon.svg`, mude aqui), título (curso · currículo) e abas; travadas sem curso. No celular as abas viram uma barra de 5 botões iguais, número em cima e nome embaixo (`aria-label` com o nome completo) |
| `src/cursos.js` | Catálogo da página inicial, lógica pura: cursos como o aluno conhece, versões do database, faixas de entrada, escolha salva, e-mail de currículo |
| `src/busca.js` | Busca tolerante, lógica pura: **toda busca do site passa por `filtrarBusca`** (optativas nas gavetas, "adicionar matéria" na Grade). `indiceDoCurriculo` marca o que é do currículo ou equivalente. `src/ResultadosBusca.js` + `.module.css`: lista da busca da Grade. `src/SemResultado.js` + `.module.css`: aviso de busca sem resultado |
| `src/historico.js` | Leitura do Histórico Síntese do CAGR, lógica pura sem import: itens de texto com posição → curso, currículo, matérias por semestre; aprovação; `marcarNoCurriculo` (direto e por equivalência) |
| `src/importacao.js` | Importar o histórico, lógica pura: junta leitura + catálogo + currículo e diz o que marcar (`prepararImportacao`, `idsParaMarcar`, `juntarFeitas`) |
| `src/lerPdf.js` | Lê o PDF no navegador com o pdf.js (`pdfjs-dist`, build legacy), carregado só quando alguém importa; o worker vai como asset via `new URL(..., import.meta.url)`. Gancho de teste: `window.__plangradLerPdfTeste` |
| `src/ImportarHistorico.js` + `.module.css` | Tela de importar: `useImportacao`, `ZonaImportar` (área pontilhada "Opcional"; no PC aceita o PDF arrastado; `lado` = ao lado da instrução), `PainelImportacao` (lendo, erros, conferência) |
| `src/optativas.js` | Optativas do Histórico, lógica pura: `classificarOptativas` (escolhas / vagas genéricas de pós → contador / atividades, pelo **rol** do PDF), `contarOptativas` (horas da lista + de outros cursos, com `livreMax` e `rolMin`), `montarCatalogo` (database inteiro + MatrUFSC), `buscarOptativas` (dois blocos; matéria de fora equivalente a uma optativa marca a do currículo), `requisitosDoCurso` (estágio e TCC das fases, atividades por grupo), `lerLivres` |
| `src/CartoesHistorico.js` + `.module.css` | Cartão de optativas, cartão "Outros requisitos", `QuadroOptativas` (o quadro do topo do Histórico) e `GavetaOptativas` (gaveta da direita no PC / tela que sobe no celular, via portal no `<body>`; Esc, × e tocar fora fecham, o foco volta para quem abriu). Carrega o MatrUFSC (último semestre, FLO) só na primeira busca; gancho de teste `window.__plangradMatrufscTeste` |
| `src/equivalencias.js` | Equivalências e vagas, lógica pura: `analisarCurriculo` (gêmeas, `visiveis` = o que a tela mostra, `contagem` = cada vaga uma vez e o estágio de caminhos como o item `__estagio`), `avaliarFeitas` (o que está cumprido a partir dos códigos salvos: `ok`, `por`, `consumidas`, `naoPrecisa`, `codigoOk` para pré-requisito nos dois sentidos), `rotuloEquivalente`, `alternarFeita`, `codigosParaDesmarcar`, `creditosCumpridos`, `situacaoEstagio`, `planoSemGemeas` |
| `src/MarcasEquivalencia.js` + `.module.css` | Tela das equivalências: `EtiquetaEquivalente` ("Equivalente (X)", negrito quando usada), `EtiquetaNaoPrecisa` e `GrupoEstagio` (caixa "Estágio: 1 longo ou 2 curtos", na fase e na gaveta). Nome diferente de `equivalencias.js` de propósito: no Windows, arquivos que só mudam a maiúscula colidem |
| `src/planoOptativas.js` | Optativas no Planejar, lógica pura (nome diferente de `OptativasPlanejar.js` de propósito: no Windows, só a maiúscula colide): `situacaoDasOptativas` (no plano / dá para cursar / sem turma / trancada, com o motivo), `textoMotivo`, `contagemComPlano` (horas contando o plano, com as regras do cartão), `catalogoDoSemestre`, `formatarSemestre` |
| `src/OptativasPlanejar.js` + `.module.css` | `CartaoOptativasPlanejar` (o conteúdo da gaveta no Planejar; usa também as classes de `CartoesHistorico.module.css`) e `useTurmasDoSemestre` (turmas do semestre da Grade, ou do mais novo do MatrUFSC, carregadas só quando a gaveta abre; gancho `window.__plangradTurmasTeste`) |
| `src/porQueTrancada.js` | Pré-requisito de horas e "por que está trancada", lógica pura: `horasDeCurso` (créditos cumpridos × 18 + horas de outros cursos que contam), `faltaDeHoras`, `textoSelo`, `porQueTrancada` (horas e/ou o caminho de pré-requisitos com menos matérias faltando), `textoRodapeHoras` |
| `src/ExplicaTrancada.js` + `.module.css` | `SeloHoras` ("Faltam Nh de curso" + barrinha, no cartão do Planejar) e `ExplicaTrancada` (folha que sobe no celular / janelinha ao lado do cartão no PC, via portal no `<body>`; Esc, ×, "Entendi" e clicar fora fecham; no PC, rolar também) |
| `src/MarcarFase.js` + `.module.css` | Botão "Marcar a fase inteira" / "Desmarcar a fase" de cada fase da aba Histórico (no celular, dentro da fase aberta) |
| `src/rastreio.js` | Eventos do PostHog, lógica pura sem import (o `index.js` conecta o PostHog). `src/useRastreio.js`: hook dos eventos de "parou de mexer" |
| `src/database.js` | **Gerado, nunca editar à mão** (~840 KB, 20 currículos; cada um com `codigoCurso` e `curriculo` lidos da capa). Regenerar com `npm run db` |
| `scripts/gerar_db_v3.js` | Parser dos PDFs do CAGR (pdf2json com coordenadas x,y; calibra as colunas pelo cabeçalho). `CURSOS_CONFIG` lista os cursos |
| `scripts/regras_curriculos.js` | Regras de integralização que estão em texto livre no PDF, cada número com o trecho de onde saiu. O `gerar_db_v3` só aplica se achar o trecho no PDF (senão avisa e cai na capa / em "não informado"). Hoje: carga de optativas (Materiais, três Produções de 2007.1, Automação), o que conta como optativa (`curso.regras.optativas`: livre permitido/proibido, `livreMax`, `rolMin`, `confirmar` + `aviso`, e desde 06/12 `atividades`, com trecho próprio) e o estágio de caminhos (`curso.regras.estagio`: `rotulo`, `caminhos: [{ids, nome}]`, Elétrica e Eletrônica) |
| `scripts/merge_db.js` | JSON → `database.js` (gera os CENTROS) |
| `public/curriculos/` | PDFs-fonte + `baixar_curriculos_ctc.html` (links do CAGR para baixar de novo) |
| `public/favicon.svg` e cia. | Ícone "P de grade" (B3 do canvas do ícone). O `favicon.svg` é o desenho-mestre, alinhado ao pixel em 32 px. O `favicon.ico` (16/32/48) é a reserva para Safari e buscadores; o 16 e o 32 são desenhados à mão no pixel. `apple-touch-icon.png` (180) e `icon-maskable-512.png` são de fundo inteiro, sem cantos, com o P dentro da zona segura (o iOS e o Android arredondam). `icon-192/512.png` e `manifest.webmanifest` (sem `display`: o site continua abrindo no navegador). Para mudar: redesenhar o SVG e gerar de novo os PNGs e o ICO |

Scripts obsoletos: `gerar_db.js`, `gerar_db_v2.js`, `leitor_pdf.js`, `debug_pdf.js`, `coletor_curriculos.js`.

## Regras de domínio (não reaprender do zero)

- **Pré-requisitos e equivalências em DNF:** `req`/`equivalentes` são listas de grupos-E: `(A e B) ou C` → `[["A","B"],["C"]]`. Está satisfeito se ALGUM grupo tiver TODOS cumpridos. Desde 04/12 a avaliação usa a equivalência **nos dois sentidos** (`codigoOk` de `src/equivalencias.js`).
- **Equivalências no Histórico (04/12, rascunho https://claude.ai/artifact/7t6tonRLCjnxQTHsC7sJdS):**
  - `ufsc_<curso>_done` guarda **o código que o aluno fez** (pode ser de fora do currículo: importado, escolhido na gaveta, ou de antes de o CAGR trocar o código). O cumprido é calculado por `avaliarFeitas`: direto, pela gêmea, ou por um grupo de `equivalentes` todo salvo (obrigatória: código de fora ou optativa da lista, que deixa de contar como optativa; optativa: só código de fora).
  - **Gêmeas** = a mesma vaga listada duas vezes (pelo menos uma obrigatória, mesmos créditos, só uma à outra como equivalente 1:1). A antiga some da tela; a oficial mostra "Equivalente (antiga)". Pré-requisito que citava a antiga passa a citar a oficial em `visiveis`. Plano antigo com a antiga vira a oficial.
  - **Etiqueta "Equivalente (X)":** normal na oficial que esconde uma gêmea; **negrito** quando a matéria foi cumprida pelo código X (dois juntos: "X + Y"), com o código e o nome da matéria em cinza mais claro (05/12). Matéria com equivalência só no PDF não ganha etiqueta.
  - Clicar numa matéria cumprida desmarca ela, as gêmeas e os códigos que a cumpriam; "Desmarcar a fase" também.
  - **Estágio de caminhos** (`curso.regras.estagio`, Elétrica e Eletrônica): "1 longo ou 2 curtos", uma vaga (20 créditos). Caixa com os caminhos separados por "ou"; o outro caminho fica tracejado, "Não precisa: fez o Longo". "Marcar a fase inteira" não marca os estágios. Em Eletrônica (estágios na seção de optativas), o estágio sai das atividades e é marcado na gaveta, em "Outros requisitos".
  - **Contas por vaga:** obrigatórias, "Falta", Esp, previsão e pré-requisito de horas usam `analise.contagem` + `cumpridas.ok`. A tela e a sugestão usam `analise.visiveis`.
- **Grade: matéria sem turma cuja equivalente tem turma (05/12, opção A do rascunho):**
  - Em 2027.1/FLO, **119 matérias** dos currículos estavam assim (89 obrigatórias): Produções de 2007.1 (38), Computação 2027.1 (22), Arquitetura (16), Mecânica 2025.1 (6)…
  - A linha da matéria sem turma pergunta: "A INE5421 · … é equivalente. Gostaria de trocar para ela? [Trocar para a INE5421]"; duas juntas: "A INE5412 … e a INE5424 …, juntas, são equivalentes. Gostaria de trocar para elas? [Trocar para as duas]"; várias opções: uma lista com um botão cada (até 4). "Equivalente" é a palavra que o aluno usa (Gabriel, 05/12). Só a matéria fica apagada; "sem turmas neste semestre/campus" fica em vermelho cheio. Equivalentes vêm de `equivalentesComTurma` (grupos do `equivalentes` + quem lista a matéria como equivalente 1:1, com o currículo inteiro, gêmea incluída).
  - "Trocar" guarda `trocas: { INE5820: ["INE5421"] }` nas preferências da Grade do semestre e campus. **O plano continua com a matéria do currículo** (a vaga); a equivalente entra na grade com "↔ no lugar da INE5820 · Desfazer". O × dela tira a do plano. O snapshot leva `noLugarDe`, e o Relatório (página, PDF e .txt) diz "matrícula na INE5421 (equivalente)".
  - Sem equivalente com turma: "A equivalente (X) também não tem turma." Equivalente já na grade: "A equivalente (X) já está na sua grade."
  - Sem a linha "confira no CAGR": segundo o Gabriel, dá para se matricular na equivalente.
  - **Sugestão do Planejar** usa as turmas da equivalente (`turmasPelasEquivalentes`; duas juntas = combinações sem choque) e mostra "sem turma: pela INE5421".
- **Grade: conflitos, turmas que não cabem e vagas (06/12, rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln):**
  - Laranja é a cor do conflito (o vermelho parecia o rosa das sugestões). A paleta das matérias não tem laranja nem vermelho.
  - A lista **não muda de ordem**. Cada linha em conflito fica laranja clara com "· Conflito com EMC5407 (ter 10:10)". Acima da lista, ao lado de "Limpar seleção", a barra "2 conflitos de horário: EMC5361 × EMC5407 (ter 10:10) e …" com "Mostrar só os conflitos" (no celular a barra vem antes e resume "entre 4 matérias").
  - **Conflito** = par de matérias sem nenhum par de horários que caiba (`compativeis`), agrupado por quem bate com quem; e, entre as outras, três ou mais que cabem duas a duas mas não juntas (um grupo só: "não cabem as três juntas"; achado por eliminação). Conta um conflito por par e um por grupo de juntas.
  - Na grade, com conflito: as matérias fora do conflito numa combinação + um horário para cada matéria em conflito (o de menos choque); as células com duas matérias ficam laranja "A × B".
  - **Modo "só os conflitos":** a lista mostra só os grupos (área tracejada laranja, dois por linha no PC) e a grade só essas matérias. Saída: turma desmarcada que resolve ("Outra turma resolve: a turma 05215B da EMC5361 (seg e qua 13:30) cabe. Você tinha desmarcado ela. [Usar a turma 05215B]"); senão "Nenhuma outra turma resolve." (+ a lotada que caberia) e "tire uma das duas pelo ×". Quando o último conflito sai, a tela volta sozinha e mostra "✓ Conflito resolvido" por 8 s. "← Voltar para a lista toda" sai sem aviso. "Trocar de matéria" vem na 2ª etapa, com o motor do "Sugerir matérias".
  - **Painel de turmas:** sem conflito na grade, uma turma cabe se existe combinação das outras matérias com ela; com conflito, é comparada matéria por matéria (senão tudo ficaria cinza). Ordem: as que cabem → "Não cabem com as suas outras matérias" (cinza, "Conflito com X (…)", continuam clicáveis) → "Lotadas"/"Sem vagas oferecidas".
  - **Vagas:** "12 livres" durante a matrícula; antes dela (ninguém matriculado), "40 vagas". Lotada (`vagasLivres` ≤ 0) e sem vagas oferecidas (`vagasTotal` 0) ficam **fora das combinações**, desmarcadas, até o aluno marcar mesmo assim (`turmasForcadas`). "Limpar turmas" esquece as forçadas; "+ adicionar todas" não marca as lotadas. Rodapé: "Vagas de 05/12/26, 15:26 (MatrUFSC). Durante a matrícula elas mudam a toda hora: confira no CAGR."
  - **Relatório com conflito:** encaixa as matérias na ordem da lista; a que não cabe fica de fora (sai a mais de baixo). O snapshot leva `parcial` ("EMC5407 e EMC5506") e `foraDaGrade`.
- **Compromissos fixos (06/12, rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seção 4, opção A):**
  - Compromisso é **regra**: nenhuma turma entra no horário. Para `conflitos.js` ele é uma "matéria" fixa com um horário só (`compromissoComoMateria`), que entra em `ativas` **antes** das matérias: nas combinações, nos conflitos ("Conflito com Estágio (seg 13:30)"; a matéria vem antes no texto) e no painel de turmas (turma cinza). No Relatório com conflito, quem sai é sempre a matéria.
  - Acima da grade: etiquetas "Estágio · seg, qua e sex, 13:30–18:00" (tocar edita) e "+ Compromisso". Formulário: nome (opcional; sem nome vira "Compromisso", repetido ganha número), dias, das/às (horários de aula da UFSC: início 07:30…21:10, fim 08:20…22:00), "o dia todo". Na grade: cinza listrado com o nome; o choque fica laranja "EPS5229 × Estágio".
  - Modo "só os conflitos": o compromisso aparece como linha do grupo, com "Editar" (não tem ×); o texto diz "tire a EPS5229 pelo × … ou mude o compromisso “Estágio”".
  - **Vale só para o semestre** em que foi criado (fica em `compromissos` nas preferências da Grade do semestre e campus) e **aparece na grade do Relatório** (página e PDF em cinza; no .txt, uma linha "Compromissos: …"). Decisões do Gabriel, 06/12.
  - Ainda não: o "Sugerir matérias" do Planejar não conhece os compromissos (vai conhecer na Etapa 2, com o motor da Grade). Preferências de horário (opção C, só reordenam) e a preferência personalizada ("+ Outro horário que prefiro evitar") vêm depois, com os filtros.
- **Página inicial e currículo (02/12):**
  - Sem curso padrão. Escolher o curso é a primeira coisa da tela; as abas 1 a 4 ficam travadas até lá. A escolha fica em `plangrad_curso`; quem já usava o site e tem dados em **um** curso só cai nele direto.
  - O currículo vem de "Quando você entrou no curso?", com só as faixas que mudam algo (regra: vale o currículo mais novo que começou até a entrada). Curso com um currículo antigo e único não pergunta nada.
  - Currículo que começou depois de `LIMITE_ENTRADA` (2018.1) gera a faixa "Antes de X". O site não tem esse currículo: aviso, "Usar o X mesmo" e e-mail pronto para o Gabriel. Hoje: Arquitetura (antes de 2026.1), Automação (antes de 2024.1), Civil (antes de 2020.1).
  - Produção (plena) antes de 2023.1: era três cursos; a tela oferece Produção Civil, Elétrica e Mecânica.
  - Elétrica e Química 2027.1 aparecem como faixa "incompleto no CAGR", usando o currículo atual por enquanto.
  - Onde o aluno confere: CAGR (cagr.sistemas.ufsc.br/modules/aluno) → **Currículo do Curso**.
- **Buscas (02/12):** ignoram acento, maiúscula e espaços; no código também espaço, hífen e ponto ("eps 0523"); no nome, as palavras valem em qualquer ordem e o fim de gênero/número não importa ("logistica" acha "Logísticos", "material" acha "Materiais"). Resultado por relevância (código > nome que começa > palavra do nome; no empate pelo nome, menos palavras primeiro e depois ordem alfabética com número como número, senão a Grade, que mostra 12, escondia o Cálculo 2 ou a Física I). Sem resultado, sempre há aviso; na Grade, matéria que já está na grade avisa "Já está na sua grade".
  - **Matérias de mesmo nome não são juntadas** (133 nomes repetidos em 2027.1/FLO, ex.: "Gestão Ambiental" em EPS, ENS e CAD, com cargas diferentes). Na Grade, o que é do currículo vem primeiro (logo depois de um código digitado) com "✓ Do seu currículo · Nª fase"; o que o campo `equivalentes` diz que vale por uma matéria do currículo vem em seguida, com "↔ Vale pela X"; cada linha mostra créditos e turmas. Busca nova usa `filtrarBusca`, nunca `toLowerCase().includes`.
- **Importar o histórico pelo PDF (02/12):**
  - É um **atalho opcional**: uma área pontilhada compacta com a etiqueta "Opcional" e um botão de contorno "Escolher o PDF" (no PC, também dá para arrastar o arquivo). Na aba Histórico, ao lado do texto da aba no PC e embaixo dele no celular (some enquanto a conferência está aberta); na página inicial, dentro do cartão do curso. O Gabriel testou três versões em 02/12: quadro grande (parecia obrigatório), linha de texto (escondida demais) e esta.
  - O PDF é lido **no aparelho** (pdf.js), nunca enviado. Do cabeçalho só se lê curso e currículo; o resto tem dados pessoais e é ignorado.
  - Formato: título "HISTÓRICO SÍNTESE DE GRADUAÇÃO", "Curso: NNN …", "Currículo: AAAA/S", blocos "Semestre AAAA/S" (código, nome, nota, H/A, FS/FI, Ob/Op/Ex, marcas) e fechamento "H/A (total = N aprov = M)", com M acumulado. Leitura por posição (página → coluna → linha): o texto copiado sai em blocos e fora de ordem.
  - Aprovada = FS e nota ≥ 6 (legenda do documento), em qualquer tentativa. As horas aprovadas são conferidas com o "aprov" do CAGR: se não bater, aviso na conferência.
  - Marca o que é do currículo, direto ou por `equivalentes`. **Só acrescenta**, nunca desmarca. Fora do currículo, reprovadas e incompletas (I) aparecem na conferência, sem sumir.
  - (V) atividade complementar, (R) dispensa e (S) abandono com aproveitamento: ninguém sabe ao certo se contam, então ficam em "Confira", **desmarcadas**.
  - O curso vem de `escolhaDoHistorico` (código do curso + currículo): ok, falta (usa o mais novo anterior) ou incompleto. Histórico de outro curso: avisa e troca, sem perder o que estava marcado no anterior.
  - Aplicar grava `ufsc_<curso>_done` e recria o Planejador (chave `curso#versão`) já no Histórico. **Sem aviso verde de pronto** desde 04/12, a pedido do Gabriel: a conferência já mostrou o que seria marcado.
- **Optativas no Histórico (04/12):**
  - **Quadro no topo + gaveta (opção C do rascunho, seção 4, 04/12):** no topo da aba Histórico, um quadro "Optativas · 72h de 378h · Marcar as que já fiz ›": no PC ao lado da instrução e da importação (grade de 3 colunas, 1280 px), no celular logo depois da instrução. Tocar abre a gaveta (400 px da direita no PC, tela que sobe de baixo no celular) com o cartão de optativas e o de outros requisitos. As linhas "optativas" e "estágio e TCC" do painel "Falta" também abrem a gaveta, no cartão certo. Histórico do desenho: cartão depois das fases + coluna fixa no PC (o Gabriel não gostou do cartão) → alça presa na borda da tela, opção A (escondida demais, texto em pé estranho) → esta.
  - **Gaveta enxuta (04/12, o Gabriel achou que abria com informação demais):** de cima para baixo, horas feitas/exigidas com a barra e "Faltam Xh"; a busca ("Marcar uma optativa que já fiz"); "Já fiz" (só quando há alguma); "Ver a lista do seu currículo" (um bloco só, **fechado**, com as áreas separadas por título e o contador das vagas genéricas de pós-graduação no fim); "Outros requisitos para se formar" (**fechado**, com um resumo do que tem dentro; o painel "Falta" abre já aberto). A legenda de duas cores (lista do curso / outros cursos, com mínimo e limite) só aparece quando há matéria de outro curso.
  - Embaixo de "Marcar uma optativa que já fiz", um texto apagadinho (`dicaDaBusca`, pedido do Gabriel): "Vale até matéria de outro curso, desde que você já tenha feito." + "Contam até Nh." (com `livreMax`) ou "Confirme com a coordenação se ela conta." (não informado). Onde é proibido, diz "só contam as optativas da lista do curso".
  - A busca tem dois blocos ("Da lista do seu curso" e "De outros cursos", títulos maiores a pedido do Gabriel) e "Não achou? Informar nome e horas". A lista antiga "Optativas Extras" saiu do Planejar em 06/12 (ver "Optativas no Planejar").
  - Matéria de outro curso fica em `ufsc_<curso>_livres` (fora do `done`, que só tem códigos do currículo) e conta até o `livreMax` da regra. Proibido (Mecânica 2025.1, Civil 2020.1): o bloco some e uma frase explica. Não informado (8 currículos): aparece com "confirme com a coordenação". Matéria de fora que é equivalente a uma optativa da lista aparece no bloco de cima com "↔ Vale pela X" e marca a do currículo.
  - **Atividades** (seções do PDF de atividades complementares, extensão e estágio curricular) não contam como optativa: vão para o cartão "Outros requisitos", junto com estágio e TCC lidos das fases (só leitura: marca-se na fase).
  - **Atividades que contam como optativa (06/12)**, `curso.regras.optativas.atividades = { ids, max, comoLivre }`, com o trecho do PDF em `regras_curriculos.js`: Civil 2020.1 (ECV2905, até 54h, dentro da lista), Mecânica 2025.1 (monitoria EMC5031 a 5033, 18h cada, até 54h), Elétrica 2005.1 (as 15 atividades de monitoria, pesquisa e extensão, até 144h, **junto com as de outros cursos** no limite das livres) e Automação 2024.1 (DAS5200, 36h, junto com as livres). Continuam sendo marcadas em "Outros requisitos", com a etiqueta "Conta como optativa, até Nh"; o cartão de optativas ganha uma dica ("Até 54h de atividades complementares contam aqui. Marque em “Outros requisitos”, mais abaixo.") e soma as horas (na barra da lista, ou na das livres quando `comoLivre`). Ainda não conferido: o limite de 72h do Bloco Especial da Mecânica 2025.1 (matérias EPS + monitoria) e as 288h em 4 das 6 áreas de Elétrica.
  - O "restante" da previsão de formatura usa as horas do cartão (`contagemOpt`), não mais todos os créditos da fase 0.
- **Optativas no Planejar (06/12, opção A do rascunho https://claude.ai/artifact/P7AniE7vgUKvt9XBWvoHuH):**
  - A lista antiga "Optativas Extras" (coluna no PC, seção no celular, com o aviso "Versão inicial (V0)") saiu. No topo do Planejar, o mesmo quadro do Histórico: "Optativas · 54h de 108h · +54h no plano · Escolher optativas para o semestre ›" (no PC ao lado da instrução, no celular embaixo dela), e, quando a sugestão escolheu optativas, "N optativas sugeridas para o seu semestre".
  - Abre a mesma gaveta, com: placar (feitas + no plano, barra azul e rosa, "Com as do plano, as optativas fecham ✓"); "No seu plano" (com "Tirar"); a busca "Pôr uma optativa no plano" (lista do curso e outros cursos **com turma no semestre**); "Dá para cursar em 2027.1" (pré-requisito ok e com turma; as sugeridas primeiro e o resto na ordem do currículo, porque por nº de turmas Libras ficava sempre no topo; 4 e "Ver mais"; intercâmbio de 0 créditos fica de fora); "Ver a lista toda do currículo" (fechada): as que dá para cursar primeiro e depois as **acinzentadas**, sem botão, com o motivo ("Faltam 546h de curso", "Falta fazer antes a EQA5318", "Sem turma em 2027.1").
  - Acinzentado e não verde (desempate deixado para o Claude pelo Gabriel): o apagado já quer dizer "não dá" no Planejar e na Grade, e verde em toda linha de uma lista viraria ruído.
  - O Gabriel aceitou perder o "o que destrava" do mouse nas optativas: optativa raramente destrava matéria, e quem está tão adiantado precisa de menos apoio.
  - Optativa de outro curso posta no plano: o código vai para o plano (como matéria adicionada na Grade) e nome e créditos ficam em `ufsc_<curso>_plano_extras` (só os que estão no plano). "Selecionado" soma os créditos dela; as horas contam até o limite da regra.
  - Turmas: semestre e campus da Grade (`inferirSemestreCampus`), senão o mais novo do MatrUFSC + FLO. Sem turmas (erro), "Dá para cursar" mostra o que o histórico libera, com aviso.
- **O que falta para se formar (04/12):**
  - É informação, sem nada para marcar: o aluno marca no Histórico (fases, cartão de optativas). Estágio e TCC vêm das próprias matérias das fases, então marcar a matéria já tira da lista.
  - Seção no Relatório **sempre** (página, PDF e .txt; com o número 1 quando ainda não há plano). Faixa "Falta para se formar: …" em todas as abas menos o Início (opção C do rascunho), aprovada pelo Gabriel em 04/12.
  - A faixa é **discreta de propósito** (uma linha de texto cinza, sem caixa, "Ver detalhes ›" em azul): na 1ª versão, com caixa azul, ela chamava mais atenção que o cabeçalho, e o Gabriel pediu o contrário (04/12). O cabeçalho ganhou o ícone, título maior e abas maiores com borda.
  - Cada linha do painel leva ao Histórico: obrigatórias às fases; optativas e estágio/TCC abrem a gaveta das optativas no cartão certo. Atividades complementares e extensão: o site não sabe as horas de cada uma, então só diz "você marca" e manda conferir no currículo.
  - Previsão: (créditos obrigatórios que faltam + horas de optativas/18) ÷ Esp, arredondada para cima ("uns N semestres").
- **O plano é a fonte única de verdade** entre Planejar, Grade e Relatório. Adicionar uma matéria na Grade põe ela no plano. Matéria que passa a contar como feita (clique no Histórico, fase inteira, gaveta, importação, equivalente, estágio que "não precisa") **sai do plano e da seleção** (efeito em `App.js`, desde 06/12; antes só saía ao desmarcar, e ficava na Grade); desmarcar não devolve.
- **Histórico:** não feita = branco, concluída = cinza, troca no clique. Cada fase tem um botão discreto "Marcar a fase inteira" (vira "Desmarcar a fase" quando a fase está toda marcada; desmarcar tira também da seleção e do plano, como o clique); não existe nas optativas nem no Planejar. O Planejar fica bloqueado enquanto o histórico está vazio (mensagem para calouro + botão "continuar", que fica salvo em `ufsc_<curso>_planejar_sem_hist`).
- **Cores do Planejar:**
  - Estados: concluído (cinza), planejado (rosa), disponível (verde), trancado (branco, texto cinza, sem transparência desde 06/12). No celular existe ainda o selecionado (azul) como etapa intermediária: dois toques.
  - Tocar (celular) ou clicar (PC) numa trancada abre a explicação (ver "Pré-requisito de horas").
  - Preview no hover (só desktop): amarelo = destrava direto, laranja = destrava depois, vermelho = pré-requisito que falta. O preview nunca recolore concluído ou planejado.
  - No desktop, confirma com 1 clique.
- **Pré-requisito de horas:**
  - O parser lê "Pré CH" → `reqHoras` (108 matérias).
  - A matéria só fica disponível com `horasFeitas >= reqHoras`. `horasFeitas` = créditos cumpridos (por vaga) × 18 + horas de optativas de outros cursos que contam (até o limite da regra; antes de 06/12 ficavam de fora).
  - **Desde 06/12 (rascunho https://claude.ai/artifact/P7AniE7vgUKvt9XBWvoHuH, mistura do Gabriel):** no Planejar, selo "Faltam 146h de curso" com barrinha (do que o aluno tem até o que a matéria pede); no Histórico não aparece. Rodapé do hover no PC: "EPS5211 pede 2000h de curso. Você tem 1854h: faltam 146h."
  - Tocar/clicar numa trancada explica: horas (pede, tem, falta, barra e "com as matérias do seu plano, ela libera no semestre seguinte" quando o plano basta) e/ou "Falta fazer antes" (o grupo de pré-requisitos com menos matérias faltando; "no seu plano" em cada uma, ou "As duas estão no seu plano"). Antes, no celular, tocar numa trancada não fazia nada.
- **Esp (créditos esperados por semestre) é calculado por curso:** `ceil((créditos obrigatórios + ceil(carga de optativas/18)) / nº de fases)`, com 18 como reserva. **Não voltar ao 18 fixo**: os valores reais vão de 20 a 25,6. O Esp alimenta a previsão de formatura, o Mín/Esp/Máx (Mín 14 e Máx 31 são fixos) e o alvo da sugestão.
- **Sugestão de matérias:**
  - Pontuação (pesos nomeados em `sugestao.js`): destrava direto +3 por matéria, destrava depois +1, atraso de fase +2 × (faseEstimada − fase), obrigatória +2. `faseEstimada` = maior fase com mais de 50% das obrigatórias concluídas.
  - O algoritmo vai completando até atingir o Esp.
  - Matérias **100%** incompatíveis (toda turma × toda turma) são cortadas com aviso "incompatível com X". Transparência é exigência do Gabriel: nada some em silêncio.
  - Sem turmas no semestre = não sugere (mostra o motivo). Se o MatrUFSC falhar, sugere só pela pontuação, com aviso.
  - Semestre e campus: das preferências da Grade → do snapshot → padrão (semestre mais novo do `index.json` + FLO).
- **Dados de turmas (MatrUFSC):**
  - Fonte: JSON estático em `https://matrufsc.github.io/data/index.json` e `data/<ano>/<semestre>-<campus>.json`, por exemplo `data/2027/20271-FLO.json`. Topo: `{campus, cursos, data_extracao, disciplinas}`.
  - **Disciplina mudou de formato:** `[codigo, ?, nome, turmas]` (até meados de 2026) → `[codigo, nome, turmas]` (dez/2026). Toda leitura passa por `lerDisciplinaMatrufsc`. Se nenhuma turma for lida, é formato desconhecido e vira **erro visível**, nunca "sem turmas".
  - Turma: `[id, horasAula, vagasTotal, matriculados, _, vagasLivres, _, ["dia.HHMM-nAulas / SALA"], [profs], ?, status]`. `status` "Cancelada" é descartado. Dias: 2 = segunda … 7 = sábado.
  - É dependência de terceiro: ter dados próprios é prioridade do Gabriel, depois da UX.
- **PDFs do CAGR:** `https://cagr.sistemas.ufsc.br/relatorios/curriculoCurso?curso=NNN[&curriculo=YYYYS]`. A nuvem não alcança (403), então o download é manual, na máquina do Gabriel (usar o HTML de links).
  - O título da seção de optativas varia por curso ("Rol de…", "Disciplinas Optativas", "Atividades…"). Nos currículos de 2027.1 (SIN, Civil 20271) é só **"Outras"**, na posição de "Fase NN" (#26).
  - **O CAGR muda o conteúdo sem mudar o número da versão** (em 02/12, 8 cursos tinham mudado desde julho). Antes de cada matrícula: baixar tudo pela página de links e rodar `comparar_curriculos.js`.
  - O link sem `&curriculo=` traz a versão que o CAGR mostra por padrão, nem sempre a mais nova (SIN trouxe 2011.1).
  - **Versões no site (02/12):** a dos alunos atuais e, onde existe completa, a de quem entra em 2027.1: `cco_2027`, `civil_2027`, `sin_2027` (a página inicial escolhe pela faixa de entrada). Mecânica tem `mec_antigo` (2006.1) e `mec_novo` (2025.1). Elétrica 2027.1 e Química 2027.1 ainda incompletos no CAGR (PDFs guardados, fora do site).
  - **Carga de optativas** (`limites.cargaOptativas`, com `limites.fonteCargaOptativas`): texto do PDF via `regras_curriculos.js` > "Optativas Profissionais: N H/A" da capa > **288** (palpite). Desde 04/12: Materiais 474, Produção Civil 108, Produção Elétrica 198 e Produção Mecânica 126 vêm do texto (na Mecânica a capa diz 270; o texto bate com as vagas de optativa nas fases e com o total da capa, por isso vence). Os três currículos de 2027.1 não informam a carga em lugar nenhum e ficam no palpite. Computação 2007.1 segue com a capa (432): o texto tem uma regra por ano de entrada, para a tabela de regras.
  - Fase que no PDF só tem vagas de optativa, sem código (Automação, fase 9), fica vazia e o app a esconde.
- **localStorage:**
  - `plangrad_curso` (escolha da página inicial: `{key, situacao, faixa}`);
  - `ufsc_<curso>_done` (códigos feitos, inclusive os de fora do currículo que valem por uma matéria dele) e `_plan`; `ufsc_<curso>_livres` (optativas de outros cursos: `{id, nome, cred, manual?}`); `ufsc_<curso>_plano_extras` (optativas de outros cursos postas no plano pela gaveta do Planejar: `{id, nome, cred}`);
  - preferências da Grade por curso + semestre + campus (`extras`, `excluidas`, `turmasDesmarcadas`, `turmasForcadas`, `ordem`, `trocas`, `compromissos`);
  - `ufsc_<curso>_grade_snapshot`, `_dica_hist` e `_planejar_sem_hist`.
- **Matérias inalcançáveis (fiéis aos PDFs, não é bug, conferidas pelo `teste_database.js`):** EMC5520 (mec_antigo), ENS5182 (sanitária), ECV5229/ECV5260/ECV5308/EPS7067 (prod_civil; as duas primeiras desde que o CAGR tirou uma equivalência em dez/2026), EMC5321 (prod_mecânica), DAS5306 (eletrônica), EGC5017/EGC5038/INE5628/INE5640 (sin_2027).

## Estado atual (06/12/2026, Entrega 3 em andamento)

### Próxima sessão começa por aqui

A **Entrega 3** (milestone "Entrega 3 · Clareza e Grade") está andando pela Grade, com o rascunho https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln e as escolhas do Gabriel em `DECISOES.md` (06/12).

1. **No ar em 06/12, conferidos em produção:** Etapa 1 da Grade (conflitos, turmas que não cabem, vagas; PR #72), a correção do plano (matéria marcada como feita sai do plano e da Grade; PR #73) e os compromissos fixos (opção A da #74; PR #76). A #74 continua aberta pela parte das preferências.
2. **Próximo: Etapa 2 — "Sugerir matérias" na Grade (#65) e "Trocar de matéria" no modo conflitos (resto da #64).** Mesmo motor. O rascunho já está aprovado (a parte do "Sugerir matérias" no canvas da Grade; escolhas em `DECISOES.md`, 06/12), então dá para ir direto à implementação. Primeiro separar a orquestração da sugestão que hoje está no `App.js` (`sugerirMaterias`) numa função pura usada pelo Planejar e pela Grade (e coberta por teste antes de mudar o comportamento); na Grade, checar a grade inteira (pares não bastam), usar só turmas com vaga, respeitar os compromissos (o Planejar passa a respeitar também) e as escolhas (opção C para o botão, opção A para as sugeridas tracejadas na grade, empate sai a mais de baixo na lista). Com o motor separado, o Relatório com conflito também passa a tirar a menos importante (hoje tira só pela ordem da lista, a mais de baixo; `DECISOES.md` já pede a importância primeiro). É uma mudança grande: começar numa sessão nova.
3. **Depois: preferências de horário (#74, opção C) junto com os filtros nas combinações (#15).** Só reordenam, nunca tiram turma. Inclui a preferência personalizada ("+ Outro horário que prefiro evitar", mesma janela do compromisso, título "Horário que prefiro evitar", contorno tracejado claro), que ainda precisa ser desenhada no canvas.
4. Por fim, replanejar o resto da Entrega 3 com ele (cores, jargão, fases concluídas, rolagem, Relatório, compartilhar, Google Agenda).

**Pendente com o Gabriel:**
- Confirmar com o coordenador de Produção se as 108h de optativas livres ainda valem (hoje o site mostra com "confirme com a coordenação").
- Testar o site com 2 ou 3 colegas de cursos diferentes (a Revisão 2 que ficou para depois).

**Anotado, sem issue:** o limite de 72h do Bloco Especial (Mecânica 2025.1) e as 288h em 4 das 6 áreas (Elétrica).

**Lição dos merges empilhados (05 e 06/12):** com merge "squash", depois de cada merge a branch seguinte vai para cima da `main` com `git rebase --onto origin/main <último commit da anterior> <branch>`, push com `--force-with-lease` e a base do PR trocada para `main`. Conferir com `git diff` zero contra o commit testado e esperar o check da Vercel antes de cada merge. Em 06/12 os três entraram sem conflito.

### Entrega 2, o que entrou

1. Carga de optativas certa (Materiais, Produções de 2007.1, Automação) e regras dos 20 currículos (`docs/regras_integralizacao.md`).
2. Optativas no Histórico + "Outros requisitos", numa gaveta enxuta aberta pelo quadro "Optativas" no topo do Histórico.
3. "O que falta para se formar": seção no Relatório, no PDF e no .txt + faixa discreta em todas as abas; cabeçalho com o ícone e abas maiores.
4. Equivalências, estágio de caminhos e Grade com a equivalente que tem turma (05/12).
5. Pré-requisito de horas: "Faltam Nh de curso" com barrinha e tocar na trancada explica; optativas no Planejar (quadro + gaveta com "Pôr no plano"); atividades que contam como optativa (06/12).

### O que está no ar

- **Entrega 1 (fechada em 02/12, conferida em produção):**
  - Eventos próprios no PostHog (PR #34), com filtro de tráfego interno.
  - Optativas de SIN na seção certa (PR #33).
  - Currículos com os PDFs do CAGR de 02/12, SIN de volta ao 2011.1, versões 2027.1 de Computação, Civil e SIN, e `comparar_curriculos.js` (PR #37).
  - Página inicial com o curso primeiro e o currículo pela data de entrada, aviso e e-mail pronto quando falta o currículo do aluno (PR #39).
  - Buscas tolerantes (PR #41) e, na Grade, matéria do currículo do aluno primeiro e marcada, com créditos (PR #43).
  - Importar o histórico pelo PDF do CAGR, atalho opcional numa área pontilhada "Opcional" (PR #45). Conferido em produção: o worker do pdf.js sai como `application/javascript`.
  - Botão "Marcar a fase inteira" no Histórico (PR #48).
- **Entrega 2 (fechada em 06/12, conferida em produção):** carga de optativas certa (PR #53); optativas no Histórico com matérias de outros cursos e cartão "Outros requisitos" (PR #56); "O que falta para se formar" no Relatório e na faixa, cabeçalho novo e topo do Histórico (PR #58); optativas na gaveta aberta pelo quadro do topo (PR #59); nomes inteiros (PR #61), equivalências no Histórico e estágio de caminhos (PR #62) e Grade com a equivalente que tem turma (PR #63), em 05/12; pré-requisito de horas com a explicação da trancada (PR #68), optativas no Planejar (PR #69) e atividades que contam como optativa (PR #70), em 06/12.
- **Entrega 3 (em andamento):** Grade com conflitos ("Conflito com X (ter 10:10)", modo "só os conflitos", saída por outra turma), turmas que não cabem em cinza no fim, vagas e lotada fora das combinações (PR #72); matéria marcada como feita sai do plano e da Grade (PR #73); compromissos fixos na Grade e na grade do Relatório (PR #76). Em 06/12.
- **Fora das entregas:** ícone do site, o "P de grade" (no lugar do emoji 🎓), com ícone da tela inicial no celular.
- **Antes:** Grade e sugestão consertadas depois da mudança de formato do MatrUFSC (PR #1).

### Pendências e o que monitorar

- **Aguardando o Gabriel:** ano do currículo de Automação de quem entrou antes de 2024.1 (perguntando a colegas), para baixar o PDF com `&curriculo=`.
- **Janeiro, antes do relançamento:** baixar de novo os PDFs do CAGR e rodar `comparar_curriculos.js` (o Gabriel marcou na agenda). Elétrica e Química 2027.1 seguem incompletos no CAGR; o site usa 2005.1 e 1991.1.
- **Importação:** o layout de duas colunas e de várias páginas só foi testado com PDF inventado (o histórico real analisado tinha uma coluna). Se alguém reclamar de leitura errada, pedir o PDF ao Gabriel, só para entender, sem guardar.

### Uso (PostHog, 15/07 a 01/12)

- 130 pessoas no total, ~100 delas na semana do lançamento (matrícula de 2026.2). Depois, poucas por semana: o uso se concentra na época de matrícula.
- **Cuidado ao ler:** o lançamento foi divulgado como projeto em desenvolvimento, pedindo feedback. Muitos acessos devem ter sido curiosidade, o que infla a fatia do celular e as desistências. O relançamento de 2027.1 vai ser oficial (Jornal da UFSC e fóruns): comparar com cautela.
- Metade no celular. Só ~12 pessoas baixaram o PDF.
- Daqui para a frente, medir pelos eventos próprios (inclusive `historico_importado` e `historico_importacao_erro`).

### Plano da v2.0 (issue #31)

No ar até meados de janeiro de 2027, antes da matrícula de 2027.1:

1. Entrega 1, primeiros minutos: **fechada em 02/12**.
2. Entrega 2, optativas e "o que falta para formar": **fechada em 06/12** (o teste com colegas ficou para depois).
3. Entrega 3, clareza e Grade: **em andamento**. No ar: conflitos, turmas que não cabem, vagas e compromissos fixos (06/12). Próximo: "Sugerir matérias", preferências de horário com os filtros, cores, jargão, fases concluídas, compartilhar, Google Agenda.
4. Entrega 4, mais cursos: com o database carregado por curso.

Depois do relançamento: SisACAD, campi, dados próprios de turmas, Vite.

## Fim de sessão

Atualizar o "Estado atual", registrar decisões novas no `DECISOES.md` e fechar ou abrir issues.
