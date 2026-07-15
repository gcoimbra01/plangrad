# 📚 Compilado da Sessão — PlanGrad (Facilitador de Matrículas)

> Sessão de 06/07/2026 com Claude (Cowork). Complementa o `COMPILADO_SESSAO_2026-07-05.md` (identidade do projeto, arquitetura do parser v3 e da aba Grade estão lá — este documento cobre só o que mudou).

---

## 1. O Que Foi Feito Nesta Sessão ✅

### 1.1 Cursos do CTC — prioridade 2 concluída (17 cursos no app)

- **Descoberta chave:** o CAGR tem endpoint público que devolve o PDF direto, sem login:
  `https://cagr.sistemas.ufsc.br/relatorios/curriculoCurso?curso=NNN` — e aceita `&curriculo=YYYYS` para versões antigas (ex.: `?curso=202&curriculo=20051`).
- Sandbox **não** alcança esse domínio (proxy 403) e o web-fetch só extrai texto (inútil para o parser posicional) → **download de PDFs é sempre manual, na máquina do Gabriel**. Gerada a página `public/curriculos/baixar_curriculos_ctc.html` com os links (reutilizável).
- Cursos no app (key → currículo usado):

| Key | Curso | Currículo |
|---|---|---|
| mec_novo / mec_antigo | Eng. Mecânica | (sessão anterior) |
| prod_plena | Eng. de Produção Plena | 20231 |
| civil | Eng. Civil | **20201** (20271 incompleto) |
| eletrica | Eng. Elétrica | **20051** (20271 só tem Fase 01!) |
| arq | Arquitetura e Urbanismo | 20261 |
| cco | Ciências da Computação | 20071 |
| sanitaria | Eng. Sanitária e Ambiental | 20151 |
| prod_civil / prod_eletrica / prod_mecanica | Eng. Produção C/E/M | 20071 |
| alimentos | Eng. de Alimentos | 19911 |
| quimica | Eng. Química | **19911** (20271 incompleto) |
| automacao | Eng. Controle e Automação | 20241 |
| eletronica | Eng. Eletrônica | 20092 |
| materiais | Eng. de Materiais | 20181 |
| sin | Sistemas de Informação (noturno) | 20271 |

- Códigos CAGR dos cursos CTC: 201 Civil, 202 Elétrica, 203 Mecânica, 207 Arq, 208 CCO, 211 Sanitária, 212/213/214 Produção C/E/M, 215 Alimentos, 216 Química, 220 Automação, 235 Eletrônica, 236 Materiais, 238 SIN.
- **Pendência monitorável:** os currículos 20271 (Civil, Elétrica, Química) ainda estão sendo cadastrados pela UFSC. Os PDFs 20271 ficaram guardados em `public/curriculos/`; quando completarem, trocar de volta no `CURSOS_CONFIG` (comentário no código marca o ponto).
- O parser v3 engoliu todos os 17 PDFs **sem nenhuma alteração de código** (a autocalibração por cabeçalho funcionou). Warnings de créditos 0 são só "Programa de Intercâmbio"/Atividades Complementares — fiéis aos PDFs.
- **Validação por fixpoint** (destrancabilidade com equivalência reversa): inalcançáveis conhecidos e fiéis aos PDFs (pré-reqs extintos que a UFSC deixou referenciados): EMC5520 (mec_antigo), ENS5182 (sanitária), ECV5308+EPS7067 (prod_civil), EMC5321 (prod_mecanica), DAS5306 (eletronica), EGC5017+EGC5038+INE5628+INE5640 (sin — o 20271 removeu INE5625/EGC5015 mas deixou optativas apontando para elas).

### 1.2 Três correções de UX (achados do teste do Gabriel)

1. **Badge de conflito nos dois lados** (`Grade.js`): antes só a matéria "excluída" da combinação recebia "⚠ em conflito"; agora as parceiras (`diagnostico.conflitaCom`) também.
2. **Sincronização Planejar ↔ Grade** (decisão: bidirecional): o plano é fonte única de verdade. A lista `removidas` das prefs da Grade foi **aposentada** (valores antigos no localStorage são ignorados — matérias removidas no modelo antigo reaparecem uma vez). O × na Grade em matéria confirmada chama `onRemoverDoPlan` (novo prop, vindo do `App.js`) e desconfirma no Planejar. Extras da busca continuam locais da Grade.
3. **Banner-guia** (`App.js`): ao abrir o Planejar com histórico vazio → aviso com [Ir para o Histórico] e [Sou calouro, continuar aqui]; dispensa persistida em `ufsc_<curso>_dica_hist`. (Alternativa "bloquear páginas em sequência" foi descartada por punir calouros.)

---

## 2. Plano de Ação (próximas sessões)

1. **Responsividade mobile** (prioridade 3 do plano original)
   - Histórico/Planejar: colunas de fase precisam de layout alternativo (accordion?).
   - Grade: scroll horizontal decente + painel de turmas empilhado.
2. **Deploy + GitHub**
   - Git na máquina do Gabriel (não no sandbox). Vercel recomendado.
   - Plano B para dependência do MatrUFSC: copiar JSONs para `public/data/`.
3. **Backlog** (inalterado): optativas otimizadas na Grade, combinação da Grade no Relatório .txt, filtro turmas lotadas, dark mode, CRA→Vite, lazy loading do database por curso (agora mais relevante: database.js tem ~630KB com 17 cursos), verificar EMC5959/EMC7000.
4. **Monitorar**: currículos 20271 de Civil/Elétrica/Química no CAGR (trocar quando completos).

---

## 3. Notas Operacionais (novidades desta sessão)

- **Truncamento OneDrive piorou:** a visão do sandbox truncou `gerar_db_v3.js`, `merge_db.js`, `App.js` e `package.json` (lixo no fim). Os arquivos reais no disco ficam sempre corretos.
  - **Leitura confiável:** ferramenta Read (acesso direto ao disco), nunca `cat` na montagem.
  - **Ponte para o sandbox:** arquivos **novos** criados via Write chegam íntegros na montagem → escrever cópia-espelho com outro nome, copiar para `/tmp`, apagar a ponte.
  - **Builds:** sempre em `/tmp` com fontes verificados; artefatos voltam via `cp` (escritas chegam ao disco normalmente).
- **npm no sandbox:** `npm install --no-save X` **remove** pacotes --no-save anteriores (react sumiu ao instalar jsdom → bundle desatualizado silencioso; sempre reinstalar tudo junto e conferir tamanho/conteúdo do bundle). Processos em background **não sobrevivem** entre chamadas bash; usar `--prefer-offline` (cache torna reinstalação ~2s).
- Deleção de arquivos na pasta requer permissão explícita (há ferramenta para pedir).
- Testes usados: esbuild (compilação), jsdom (render + interação simulada — inclusive cliques nos botões do banner). Ainda não há testes persistidos no repo.

---

## 4. Arquivos-Chave (mudanças)

| Arquivo | Mudança |
|---------|--------|
| `scripts/gerar_db_v3.js` | `CURSOS_CONFIG` com 17 cursos (nomes de arquivo = padrão CAGR) |
| `src/database.js` | Regenerado, ~630KB, 17 cursos |
| `src/App.js` | Banner-guia; prop `onRemoverDoPlan` para a Grade |
| `src/Grade.js` | Badge de conflito bilateral; prefs sem `removidas`; remoção sincronizada |
| `public/curriculos/` | +17 PDFs (14 CTC + 3 currículos anteriores); 20271 incompletos guardados |
| `public/curriculos/baixar_curriculos_ctc.html` | Página de links para recoletar PDFs do CAGR |
| `preview/bundle.js` | Regenerado (599KB) — reflete tudo acima |
