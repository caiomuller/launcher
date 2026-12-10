# Runbook

## Chaves Ed25519

O launcher, nas fases seguintes, confere o índice de conteúdo com assinatura Ed25519 e sha512. Existem duas chaves: produção e reserva. Este arquivo só explica como gerá-las e onde guardá-las. Não há chave neste repositório, e esta fase não gera nenhuma.

As duas chaves nascem numa pasta fora do clone. Não usar um caminho dentro do repositório.

```powershell
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\launcher-chaves"
ssh-keygen -t ed25519 -f "$env:USERPROFILE\launcher-chaves\producao" -N ""
ssh-keygen -t ed25519 -f "$env:USERPROFILE\launcher-chaves\reserva"
```

Cada comando vai na própria linha. A de produção fica sem senha porque o GitHub Actions precisa usá-la sem interação; a proteção é o secret do CI. A de reserva pede senha. Essa senha fica junto da cópia offline, no papel ou no meio físico, nunca no repositório.

### Onde guardar

- Produção, chave privada: secret do CI do futuro repositório `launcher-conteudo`. Esse repositório e esse secret ainda não existem. Nome sugerido do secret, só como documentação: `ED25519_PRODUCTION_KEY`.
- Reserva, chave privada: uma cópia em mídia offline, desconectada no dia a dia. Não fica no PC que também guarda a de produção. Não vai para issue, pull request, chat que possa ser commitado, nem para o secret do CI.
- Chaves públicas: a Fase 2 é que embute as duas no cliente. Esta fase não copia nem o arquivo `.pub` para o clone.

### Se uma chave for perdida ou vazada

Se a chave de produção vazar: parar de usá-la, passar a assinar com a reserva (que vira a produção), gerar uma reserva nova offline e publicar a chave pública nova numa atualização do launcher. Não colar a chave vazada no repositório durante a troca.

Se a de produção se perder e a reserva existir: a reserva assume o lugar da produção e nasce outra reserva.

Se só a reserva se perder: gerar outra reserva offline. A de produção continua valendo.

Se as duas se perderem: gerar um par novo. Índices já assinados não ganham continuidade com a chave antiga. Isso é uma ruptura. O índice não usa `expiresAt`.
