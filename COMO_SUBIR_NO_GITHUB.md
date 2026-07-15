# Como subir este projeto no GitHub

> **Por que não sai daqui (Cowork):** o git não roda dentro de uma pasta sincronizada pelo
> OneDrive por este ambiente (o mount bloqueia as operações de lock/rename/unlink do git),
> não há repositório nem token configurado, e não existe um conector de GitHub conectado.
> **O push tem que ser feito da sua máquina (Windows/notebook), onde o git funciona.**
> Nenhum trabalho foi perdido — todo o código está salvo nesta pasta (e no seu OneDrive),
> os avisos de MVP foram adicionados, os testes rodaram 71/71 e o `preview/bundle.js` está
> sincronizado (md5 `e3b533778abf5b79092e318b52d12732`).

## 1. Limpar o lixo antes de commitar

Apague manualmente no Explorer do Windows (o `.gitignore` **não** pega estes):

- pasta **`apagar/`** (todo o lixo já foi isolado aqui — `.git` corrompido, `build/`, zips quebrados, probes)
- decida sobre **`backup_baseline_2026-07-05.zip`** na raiz (~500KB) — se não quiser versionar, apague ou mova pra fora da pasta

(Se a pasta `.git` aparecer solta na raiz, ative "Itens ocultos" no Explorer e apague.)

## 2. Subir para o GitHub (a partir do seu PC, onde o git funciona)

Abra o PowerShell ou Git Bash **nesta pasta** e rode:

```bash
git init
git add -A
git commit -m "feat: avisos de MVP (optativas V0, roadmap, versoes de grade) + bundle sincronizado"
git branch -M main
```

Crie um repositório vazio em https://github.com/new (ex.: `plangrad` ou `facilitador-matriculas`),
**sem** README/.gitignore, copie a URL e:

```bash
git remote add origin https://github.com/SEU_USUARIO/plangrad.git
git push -u origin main
```

Na primeira vez o GitHub pede login/token: use um **Personal Access Token** como senha
(GitHub → Settings → Developer settings → Tokens), ou `gh auth login` se tiver o GitHub CLI.

## 3. Antes do próximo `npm start` / build

- Rode **`npm install`** (dependências novas de sessões anteriores, ex. jspdf).
- Se editar qualquer coisa em `src/`, regenere o preview:

```bash
npx esbuild src/index.js --bundle --loader:.js=jsx --jsx=automatic --minify --define:process.env.NODE_ENV='"production"' --outfile=preview/bundle.js
```

## 4. Depois: deploy

Vercel é o caminho recomendado (CRA build). O fetch de horários do MatrUFSC é client-side
(`matrufsc.github.io/data`, CORS aberto), então funciona em qualquer host sem backend.

## Resumo das mudanças desta sessão (14/07)

- 4 avisos de "versão de testes (MVP)", todos texto:
  - Bloco roadmap na aba **Início** (optativas V0, planejador do curso inteiro, salvar versões da grade, só CTC por ora).
  - Nota "⚠ V0" nas **optativas** (Planejar, mobile e desktop).
  - Linha "💾 Em breve: salvar/alternar versões da grade" na aba **Grade**.
- `preview/bundle.js` regenerado e sincronizado; **testes 71/71** passando.
- Nenhuma feature nova de código — a de versões da grade fica para uma próxima sessão.
