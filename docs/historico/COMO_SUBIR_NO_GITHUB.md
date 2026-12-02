# Como subir / manter este projeto no GitHub

> **Status (14/07, 5ª sessão):** projeto **fora do OneDrive** (`C:\Projetos Dev\Antigravity\Facilitador de Matrículas`) e **repo privado no ar**.
> O git roda na **máquina do Gabriel (Windows)** — **não** pelo sandbox/Cowork (o mount ainda bloqueia as operações de unlink/lock/rename do git). Todo comando abaixo é no **PowerShell**, na pasta do projeto.

## O que já está feito

- `git init` + primeiro commit (`af7cf5e`) na branch `main`.
- Repo **privado** `plangrad-dev` criado (via GitHub CLI `gh`) e conectado como `origin`.
- `origin` fixado como destino padrão (`git push -u origin main`) → um `git push` pelado sempre vai pro privado.

## Convenção dos dois remotes (decisão do Gabriel)

| Comando | Vai para |
|---|---|
| `git push` | **privado** (`origin` = `plangrad-dev`) — o padrão |
| `git push public main` | **público** (`public` = `plangrad`) — só quando você quiser publicar |

Regra combinada: **"push" = privado**; só publica no público quando você mandar explicitamente ("push público").

## Dia a dia — sincronizar desktop ↔ notebook

Nos dois PCs, sempre pela pasta do projeto:

```powershell
git pull        # ao começar a trabalhar
# ... trabalha ...
git add -A
git commit -m "descreva o que mudou"
git push        # ao terminar (vai pro privado)
```

No **notebook**, a primeira vez é um clone:

```powershell
git clone https://github.com/gcoimbra01/plangrad-dev.git
```

Antes de rodar `npm start` numa máquina que acabou de dar `git pull` (ou no clone novo): rode **`npm install`** (ou `npm ci`) — o `node_modules` não vai pro git.

Se editar qualquer coisa em `src/`, regenere o preview de teste:

```powershell
npx esbuild src/index.js --bundle --loader:.js=jsx --jsx=automatic --minify --define:process.env.NODE_ENV='"production"' --outfile=preview/bundle.js
```

## Publicar (quando quiser tornar público)

Cria o repo público `plangrad` e sobe a `main`. Com o `gh`:

```powershell
gh repo create plangrad --public --source=. --remote=public --push
```

Ou pelo site: crie um repo vazio `plangrad` (Public, sem README) em https://github.com/new e:

```powershell
git remote add public https://github.com/gcoimbra01/plangrad.git
git push public main
```

Depois, atualizar o público é só `git push public main` quando você quiser.

> Nota: ao publicar, o público recebe **todo o histórico** da `main` até ali (não só um "print"). Se um dia quiser esconder o WIP, dá pra migrar o trabalho pra uma branch `dev` (só no privado) e publicar apenas a `main` — sem refazer nada.

## Depois: deploy

Vercel é o caminho recomendado (build de CRA). O fetch de horários do MatrUFSC é client-side (`matrufsc.github.io/data`, CORS aberto), então funciona em qualquer host sem backend — inclusive a partir de **repo privado**.
