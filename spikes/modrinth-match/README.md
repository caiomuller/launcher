DESCARTÁVEL. Este script não é o `pack:import`. O importador definitivo é da Fase 2.

Conta quantos jars de um zip exportado do CurseForge (com `minecraftinstance.json` na raiz e os jars em `mods/`) o Modrinth reconhece pelo sha1. Calcula também o sha512. Não grava resposta de API, não envia o jar e não gera TOML.

No PowerShell, na raiz do repositório:

```powershell
npm.cmd install --ignore-scripts
npx.cmd tsx spikes/modrinth-match/src/cli.ts C:\caminho\para\perfil.zip
```

O relatório sai na stdout. Código 0 quando o relatório foi impresso, inclusive se algum jar não existir no Modrinth. Código diferente de 0 se o zip não existir, for inválido, não tiver `minecraftinstance.json` ou se a consulta ao Modrinth falhar.
