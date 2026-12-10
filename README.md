# Launcher

Launcher de Minecraft para o Caio e 7 amigos. O código é público, licença MIT, sem assinatura de código.

**Status: Fase 0 (preparação).** O aplicativo ainda não existe. Esta fase entrega a documentação e um spike descartável que conta quantos jars de um zip do CurseForge o Modrinth reconhece.

## Documentação

- [Roadmap](docs/ROADMAP.md)
- [Checklist](docs/CHECKLIST.md)
- [Runbook das chaves](docs/RUNBOOK.md)
- [Spike descartável](spikes/modrinth-match/README.md)

## Node.js

O `.nvmrc` registra o Node **24**. É a versão que o aplicativo Electron vai usar.

Nesta fase não há `.npmrc` e não há `engine-strict`. O `package.json` declara `"engines": { "node": ">=24" }`. O spike roda no Node 24 e também no Node 26 que já está instalado no Windows. A trava rígida de versão entra quando o app Electron chegar.

Conferir a versão:

```powershell
node -v
```

Se for 24 ou mais novo, inclusive o 26, dá para seguir. Se for anterior à 24, instalar o Node 24 ou mais novo. O `.nvmrc` só registra a versão; ele não troca o Node sozinho.

## Rodar o spike no PowerShell

Os comandos abaixo funcionam no Windows PowerShell 5.1 e no PowerShell 7. Cada um vai numa linha própria. Usar `npm.cmd` e `npx.cmd`: o PowerShell pode pegar `npm.ps1` e parar na política de execução de scripts.

Na raiz do clone, com o caminho do zip exportado pelo CurseForge (Share Profile, Export as .zip, com `mods` e `config`):

```powershell
npm.cmd install --ignore-scripts
npm.cmd test
npx.cmd tsc --noEmit
npx.cmd tsx spikes/modrinth-match/src/cli.ts C:\caminho\para\perfil.zip
```

O mesmo spike pelo script do pacote:

```powershell
npm.cmd run spike -- C:\caminho\para\perfil.zip
```

Rodar uma vez para cada zip real (Minecraft 1.21.1 e 26.3). Os zips ficam no PC e não entram no git. A saída mostra a versão do Minecraft, o loader, o total de jars, quantos o Modrinth encontrou e o nome dos que faltaram. Um número de "não encontrados" maior que zero é um resultado válido.

## pnpm

O gerenciador das fases seguintes é o pnpm. Não é necessário para este spike. Para ativar sem script de instalação:

```powershell
corepack enable
corepack prepare pnpm@10.34.10 --activate
pnpm --version
```

## Segredos

Não commitar chave privada, token, senha, Client ID nem dado pessoal. As chaves Ed25519 ficam fora deste clone. O procedimento está no [runbook](docs/RUNBOOK.md).
