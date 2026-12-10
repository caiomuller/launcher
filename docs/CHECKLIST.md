# Checklist

A seção "manual do Caio" é só dele. A seção "feito pelo Cursor" é o trabalho desta fase no repositório.

Não colar no git o resultado dos itens manuais: Client ID, chave, token, senha, IP, hostname de DDNS, nem as respostas da enquete (versão do Windows, RAM, estado do Smart App Control).

## manual do Caio

- [ ] Registrar o aplicativo no Azure e enviar o formulário de revisão da Mojang para obter o Client ID do login Microsoft. O Client ID não entra no repositório nesta fase.
- [ ] Enviar aos 7 amigos a enquete abaixo: estado do Smart App Control (Ligado, Desligado ou Avaliação), versão do Windows e quantidade de RAM.
- [ ] Quem responder Smart App Control Ligado desliga antes de instalar o launcher. Religar sem reinstalar o Windows é possível nas versões recentes.
- [ ] Gerar as chaves Ed25519 de produção e de reserva, fora do clone, e guardar a reserva offline. O procedimento está em [RUNBOOK.md](RUNBOOK.md).
- [ ] Definir o DDNS do servidor de casa (nome e provedor). IP, senha e hostname ficam fora deste repositório.
- [ ] Ao rodar o spike nos dois zips reais, confirmar que cada um tem os jars em `mods/` e `minecraftinstance.json` na raiz.

### Modelo da enquete

Texto para copiar e enviar aos amigos:

> Oi! Antes do launcher, preciso de três coisas do seu PC:
>
> 1. Smart App Control: Ligado, Desligado ou Avaliação? O caminho é Configurações, Privacidade e segurança, Segurança do Windows, Controle de aplicativo e navegador, Configurações do Smart App Control.
> 2. Versão do Windows: Configurações, Sistema, Sobre.
> 3. Quanta memória RAM aparece nessa mesma tela?
>
> Se o Smart App Control estiver Ligado, precisa desligar antes de instalar. Nas versões recentes do Windows dá para ligar de novo depois, sem formatar o PC.
>
> Pode responder neste chat. Não precisa mandar print.

As respostas ficam na conversa. Não voltam para o repositório.

## feito pelo Cursor

- [x] README, ROADMAP, CHECKLIST, RUNBOOK e LICENSE
- [x] Spike descartável, testes e Node 24 no `.nvmrc` (`engines` `>=24`, sem trava rígida nesta fase)
- [x] Branch `fase-0-preparacao` e PR para a `main`
