# Roadmap

Cada fase sai de uma branch própria a partir da `main`. O Caio testa no Windows, faz o merge na `main` com `--no-ff` e marca `[x]` aqui. Todas nascem desmarcadas, inclusive a Fase 0.

- [ ] Fase 0, preparação
- [ ] Fase 1, esqueleto
- [ ] Fase 2, conteúdo e sync (import zip CF/.mrpack, manifests TOML, resolução no Modrinth, sync 3 vias, verificador Ed25519)
- [ ] Fase 3, servidores
- [ ] Fase 4, pipeline de conteúdo
- [ ] Fase 4b, mod de servidor (contas mistas)
- [ ] Fase 5, login Microsoft
- [ ] Fase 6, admin e fallbacks
- [ ] Fase 7, polimento
- [ ] Fase 8, operação do servidor (Crafty + Empty Server Stopper; sem código no launcher)

A Fase 8 antiga (agente local, bot do Discord, Worker, botão remoto e Wake-on-LAN) foi cancelada. A Fase 8 deste roadmap é só operação: Crafty na rede local e o mod Empty Server Stopper. Não há código de launcher nessa fase.
