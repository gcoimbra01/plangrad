# 📚 Compilado da Sessão — PlanGrad (Responsividade Mobile)

> Sessão de 06/07/2026 (tarde) com Claude (Cowork). Complementa os compilados de 05/07 e 06/07 (manhã). Cobre a prioridade 3 do plano: responsividade mobile + interações touch.

---

## 1. O Que Foi Feito ✅

### 1.1 Abordagem técnica (decisão)
- Styling do app é 100% inline (sem media queries possíveis) → adotado **hook JS via `matchMedia`** + estilos inline condicionais. Alternativa "migrar tudo para CSS/classes" descartada nesta fase (refatoração grande com risco de regressão pré-deploy); fica no backlog junto com dark mode.
- Novo arquivo **`src/useMedia.js`**: `useIsMobile()` (max-width 760px) e `useIsTouch()` (pointer: coarse). Distinção importante: tela estreita ≠ touch (notebook touchscreen é coarse+largo).

### 1.2 Histórico/Planejar mobile (App.js)
- **Accordion vertical** substitui as colunas de fase em tela estreita: cada fase é uma seção expansível com progresso "x/y feitas" (verde quando completa). Abre por padrão a 1ª fase pendente, congelada no mount (não pula sozinha ao marcar matérias). Optativas Extras viram seção própria com a busca dentro.
- Cards dentro da seção em grid auto-fill minmax(150px, 1fr).
- Refatorações de apoio: card de matéria virou função `cardMateria` (era JSX duplicado 2×); os 5 botões de navegação viraram `.map` (compactos no mobile, com wrap); legenda do rodapé compactada no mobile.
- Desktop permanece idêntico (colunas horizontais).

### 1.3 Grade mobile/touch (Grade.js)
- Dias da semana **abreviados** (Seg, Ter...) no mobile; células minWidth 58px (68px desktop).
- **Coluna de horas sticky** no scroll horizontal (desktop também).
- Célula de conflito "A × B" agora **empilha os códigos** (não estoura mais a célula).
- **Touch — pré-visualização:** tocar na linha da turma liga/desliga o preview tracejado na grade (linha fica amarela enquanto ativo); hover continua no desktop. Checkboxes com stopPropagation para não disparar o preview.
- **Touch — reordenação:** botões ▲▼ substituem o arraste ⋮⋮ (HTML5 drag não funciona em touchscreen); função `moverMateria` troca com a vizinha.
- Painel de turmas já empilhava abaixo da grade via flexWrap (sem mudança).

### 1.4 Testes + preview
- **`scripts/teste_responsivo.js`** — primeiro teste persistido no repo. jsdom com `matchMedia` mockado + fetch MatrUFSC fake; 12 asserções cobrindo desktop e mobile (accordion, dias abreviados, ▲▼, preview por toque, sticky, marcação no histórico). Rodar: `node scripts/teste_responsivo.js` (usa `preview/bundle.js`; precisa de jsdom instalado). **Todos passando.**
- `preview/bundle.js` regenerado (602KB).

---

## 2. ⚠ Problema novo: ENOSPC nas gravações

- Gravações pelas ferramentas de arquivo (Edit/Write) falharam intermitentemente com **`ENOSPC: no space left on device`** — primeiro só na pasta do OneDrive, no fim da sessão também no AppData. `cp`/heredoc via bash funcionou nas mesmas janelas.
- **Ação para o Gabriel:** conferir espaço livre do C: e cota do OneDrive. Se recorrente, considerar mover o projeto para fora do OneDrive (também resolveria o truncamento da montagem — §3).
- Contorno usado: espelhar fontes via Write fora do OneDrive → build/teste em /tmp do sandbox → artefatos de volta com `cp` via bash.

## 3. Notas Operacionais

- Truncamento OneDrive continua: após Edits, a montagem servia o conteúdo NOVO cortado no tamanho ANTIGO do arquivo. Arquivos reais no disco corretos (confirmado por build+teste dos espelhos). Regra: **ler com Read, nunca cat na montagem**; arquivos novos via Write chegam íntegros.
- `/tmp` do sandbox guarda diretórios de sessões anteriores com dono `nobody` (inacessíveis) → criar diretório novo com nome único por sessão.
- `npm install` pode ser cortado pelo timeout de 45s da chamada e deixar node_modules pela metade (esbuild sem .bin) → rodar de novo (cache deixa rápido) e conferir.

## 4. Plano de Ação (próximas sessões)

1. **Validação real no celular** (Gabriel): `npm start` no PowerShell + abrir no celular na mesma rede (`http://<ip-do-pc>:3000`), ou abrir `preview/index.html`. Checar: accordion, grade com scroll, toque nas turmas, ▲▼.
2. **Deploy + GitHub** (prioridade seguinte): git na máquina do Gabriel, Vercel recomendado, plano B dos JSONs do MatrUFSC.
3. **Backlog** (inalterado): optativas otimizadas na Grade, combinação no Relatório .txt, filtro turmas lotadas, dark mode (mais fácil se migrar p/ CSS classes), CRA→Vite, lazy loading do database (~740KB), verificar EMC5959/EMC7000.
4. **Monitorar**: currículos 20271 (Civil/Elétrica/Química) no CAGR; espaço em disco/cota OneDrive.

## 5. Arquivos-Chave (mudanças)

| Arquivo | Mudança |
|---------|--------|
| `src/useMedia.js` | **novo** — hooks useIsMobile/useIsTouch |
| `src/App.js` | accordion mobile, cardMateria, nav compacta, legenda compacta |
| `src/Grade.js` | dias abreviados, sticky, conflito empilhado, preview por toque, ▲▼ |
| `scripts/teste_responsivo.js` | **novo** — 12 asserções jsdom desktop+mobile |
| `preview/bundle.js` | regenerado (602KB) |
