# 📚 Compilado da Sessão — PlanGrad (Facilitador de Matrículas)

> Sessão de 05-06/07/2026 com Claude (Cowork). Documento de referência para retomar o trabalho sem perder contexto. Substitui/complementa o `compilado_facilitador_matriculas.md` anterior.

---

## 1. Identidade do Projeto (decisões desta sessão)

| Item | Decisão |
|------|---------|
| Nome | **PlanGrad — Planejador de Grade UFSC** (pasta continua "Facilitador de Matrículas") |
| E-mail exibido no site | `ogabriel.coimbra@gmail.com` |
| Escopo desta fase | MVP publicável |
| Hospedagem | Ainda não decidida (Vercel/Netlify/GitHub Pages — build estático funciona em qualquer um) |

O app agora tem **5 abas**: 0. Início · 1. Histórico · 2. Planejar · **3. Grade (nova)** · 4. Relatório.

---

## 2. O Que Foi Feito Nesta Sessão ✅

### 2.1 Auditoria completa do sistema
- Bundle compila; sem IDs duplicados nem ciclos de pré-requisito; localStorage ok.
- **Bug crítico 1 (corrigido):** `horasFeitas` era acumulado no mesmo loop que verificava `horasOk` → 18-26 optativas com requisito de horas ficavam **permanentemente trancadas** (dependia da ordem do array). Corrigido com cálculo em duas passadas no `App.js`.
- **Bug crítico 2 (corrigido):** o modelo de dados não representava expressões **OU/E** do CAGR (ex: `FSC5002 exige (FSC5101 e MTM3110) ou (FSC5101 e MTM5161) ou ...`). O parser antigo achatava tudo em AND → 31 matérias impossíveis de destrancar em Mecânica Antigo.
- Outros: ~22 nomes truncados, equivalências 100% vazias, `index.html` com title "React App" e 404s de manifest/favicon, package.json poluído, limites de curso hardcoded errados (estágio de Produção é 216 H/A, não 324).

### 2.2 Parser v3 (`scripts/gerar_db_v3.js`) — reescrita completa
- Lê o **PDF diretamente via pdf2json com coordenadas x,y** (o v2 usava txt extraído, que perde as colunas e inverte a ordem visual das linhas).
- **Modelo DNF** para pré-requisitos e equivalências: `req`/`equivalentes` = array de grupos-E. Ex: `(A e B) ou C` → `[["A","B"],["C"]]`. Satisfeito se ALGUM grupo tiver TODOS os códigos cumpridos.
- Popula equivalências automaticamente (61 no total; antes 0), nomes completos (0 truncados), `reqHoras` da coluna real "Pré CH", limites da capa do PDF, optativas categorizadas por seção (`rol`) — antes pós-graduação/intercâmbio viravam optativas comuns.
- **Auto-calibra as colunas pelo cabeçalho de cada página** → preparado para outros cursos do CTC.
- Marcadores de seção variam por PDF: `Fase NN` / `Nª Fase`, "Rol de...", "Disciplinas Optativas...", "Área de...". Já tratados genericamente.
- Resultado: mec_novo 183 disciplinas, mec_antigo 245, prod_plena 95. Só restou 1 matéria sem caminho viável (EMC5520 exige disciplina extinta — fiel ao PDF oficial).
- Pipeline: `npm run db` (= gerar_db_v3 + merge_db). `merge_db.js` agora gera CENTROS dinamicamente.

### 2.3 App.js — lógica atualizada
- Avaliação DNF com **equivalência reversa** (fez Cálculo 1 novo → requisito pelo código antigo conta).
- Previsão de semestres inclui carga mínima de optativas do curso (`limites.cargaOptativas`).
- Busca de optativas por nome E código; `<ol>` fora de `<p>`; prop `limites` passada ao Planejador.

### 2.4 Aba Grade (`src/Grade.js`) — feature nova, UX estilo MatrUFSC
- **Fonte de dados:** JSON estático público do MatrUFSC — `https://matrufsc.github.io/data/index.json` (semestres) e `data/<ano>/<semestre>-<campus>.json`. Formato da turma: `[id, horasAula, vagasTotal, matriculados, _, vagasLivres, _, ["dia.HHMM-nAulas / SALA"], [professores]]`. Dia 2=Seg...7=Sáb. Crédito ao MatrUFSC visível na aba.
- Matérias confirmadas no Planejar entram automaticamente; busca adiciona qualquer matéria do semestre.
- Tabela de matérias: cores pastel estáveis, checkbox incluir/excluir, créditos, remover (×), **reordenação por arraste ao vivo** (handle ⋮⋮).
- Painel de turmas por matéria (clique na matéria): turmas com horário idêntico **agrupadas**, vagas coloridas, professores, **hover = pré-visualização** temporária na grade, coluna **"Só esta"** (isola uma turma; clicar de novo desfaz), **"✕ limpar turmas"** (desmarca todas da matéria) e **"+ adicionar todas as turmas"** (azul, remarca todas).
- Botão global **"✕ Limpar seleção de TODAS as turmas"** (alinhado à esquerda, entre busca e tabela).
- **Diagnóstico de conflito:** grade não some; mostra melhor combinação parcial, células vermelhas "A × B", badge "⚠ em conflito" e aviso explicando quem bate com quem.
- Combinações sem conflito geradas por grupo de horário (backtracking, limite 5000), paginador central editável.
- Preferências persistidas por `curso+semestre+campus` no localStorage.

### 2.5 Preparação para publicação
- `index.html`: título PlanGrad, `lang="pt-BR"`, meta description, favicon 🎓 inline (sem 404s).
- `package.json`: name correto, deps de pipeline em devDependencies, script `npm run db`.
- `preview/index.html` + `bundle.js`: versão estática que abre com clique duplo (gerada com esbuild; útil para testar sem npm). **Regenerar após mudanças no src** (ver §4).
- Backup do estado pré-mudanças: `backup_baseline_2026-07-05.zip` na pasta do projeto.

---

## 3. Plano de Ação (próximas sessões, em ordem)

1. **Cursos do CTC** (prioridade 2 do Gabriel)
   - Coletar PDFs de currículo dos demais cursos do CTC (CAGR → Currículo do curso → PDF; salvar em `public/curriculos/`).
   - Adicionar cada curso em `CURSOS_CONFIG` no `gerar_db_v3.js` → `npm run db`.
   - Validar por amostragem (o parser avisa sobre créditos 0 e expressões não parseadas).
   - Considerar mover os PDFs para fora de `public/` (hoje vão para o build; ~536KB, tolerável).
2. **Responsividade mobile** (prioridade 3)
   - Abas Histórico/Planejar: colunas de fase precisam de layout alternativo (accordion?).
   - Grade: tabela semanal precisa de scroll horizontal decente + painel de turmas empilhado.
3. **Deploy + GitHub**
   - Gabriel cria repo no GitHub; primeiro commit **na máquina dele** (git no sandbox não funciona bem na pasta OneDrive — ver §4).
   - Escolher host (Vercel recomendado: conecta no repo, framework CRA, build `npm run build`).
   - Risco a monitorar: dependência dos dados do MatrUFSC (site de terceiros). Plano B: copiar os JSONs para `public/data/` e usar como fallback.
4. **Ideias futuras (backlog, baixa prioridade)**
   - Integração otimizada de optativas na Grade (ideia do Gabriel, a detalhar).
   - Combinação escolhida da Grade entrar no Relatório (.txt).
   - Filtro "esconder turmas lotadas"; dark mode; componentizar mais o App.js; migrar CRA→Vite; lazy loading do database por curso; verificar EMC5959 (36cr) e EMC7000 (24cr) no PDF.

---

## 4. Notas Operacionais (armadilhas conhecidas)

- **Sandbox × OneDrive:** a visão do sandbox do Claude sobre a pasta fica defasada/truncada de forma intermitente. Os arquivos reais na máquina do Gabriel ficam corretos (verificar via Read). Validação de build deve ser feita numa cópia em `/tmp` do sandbox. Escritas via bash chegam ao disco normalmente.
- **Git dentro da pasta OneDrive via sandbox não funciona** (locks bloqueados). O repo git da sessão anterior era temporário e não confiável. Fazer git de verdade na máquina do Gabriel.
- **npm start:** rodar no PowerShell do Gabriel (não pedir a agentes que rodam em ambiente próprio). Porta 3000 pode estar ocupada por servidor zumbi → responder Y (usa 3001) ou `netstat -ano | findstr :3000` + `taskkill /PID <pid> /F`.
- **Preview estático:** regenerar com esbuild após mudanças (`npx esbuild src/index.js --bundle --loader:.js=jsx --jsx=automatic --minify --define:process.env.NODE_ENV='"production"' --outfile=preview/bundle.js`).
- **ESLint do CRA** não conhece a regra `react-hooks/exhaustive-deps` neste setup — não usar `eslint-disable` com ela.
- Testes usados nesta sessão: esbuild (compilação) + jsdom (render/interação simulada). Não há testes automatizados persistidos no repo ainda.

---

## 5. Arquivos-Chave

| Arquivo | Papel |
|---------|------|
| `src/App.js` | Componente principal (Planejador, ~1050 linhas) |
| `src/Grade.js` | Aba Grade (~730 linhas, componente novo) |
| `src/database.js` | Gerado — NÃO editar à mão (regenerar com `npm run db`) |
| `scripts/gerar_db_v3.js` | Parser posicional de PDFs (canônico) |
| `scripts/merge_db.js` | JSON → database.js |
| `public/curriculos/` | PDFs fonte |
| `preview/` | Build estático de teste (clique duplo) |
| `backup_baseline_2026-07-05.zip` | Estado antes desta sessão |

Scripts legados (`gerar_db.js`, `gerar_db_v2.js`, `leitor_pdf.js`, `debug_pdf.js`, `coletor_curriculos.js`) estão obsoletos para o fluxo atual — podem ser arquivados quando o repo git existir.
