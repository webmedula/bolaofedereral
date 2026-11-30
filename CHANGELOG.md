# Changelog — Bolão Federal (bolaofederal.com.br)

## v1.3.0 — 30/11/2026
- **Nova página Federal de Natal** (`/federal-de-natal/`), endereço fixo que serve para todo ano:
  - ficha da extração especial do ano (data, número, preço do bilhete e da fração, 1º prêmio, total). O que a CAIXA ainda não divulgou aparece como "a CAIXA ainda não divulgou", sem estimativa. Os dados ficam em `SITE.natal` (`src/config.js`); preenchendo `data`, aparece uma contagem regressiva e o conferidor da página passa a usar o número da extração;
  - como foi a edição de 2025 (extração 6029, 27/12/2025, bilhete R$ 100, fração R$ 10, mais de R$ 6,9 milhões em prêmios, conforme divulgado pela CAIXA) e o resultado oficial dela carregado ao vivo da CAIXA;
  - o que muda numa extração especial (preço e prêmio, não a chance), bolão de Natal em família e no trabalho com tabela de divisão, fração de presente, calendário de fim de ano, golpes de dezembro e perguntas frequentes (com dados estruturados FAQ e Article).
- Link para a página na home (destaque logo abaixo das próximas extrações), no rodapé, no calendário e no artigo de extrações especiais. Entra no sitemap com prioridade 0.9.
- Banner 300×250 no meio da página, como nos outros conteúdos.

## v1.2.0 — 29/11/2026
- **Banners da Adsterra ligados** (código "IFRAME SYNC" da conta): 728×90 no topo no computador, 320×50 no topo no celular e 300×250 no meio do conteúdo (resultado, artigos do guia e bolões).
- O endereço do script da Adsterra agora é configurável como modelo (`adsterra.script`, hoje `https://bicea.org/22/{key}`), no lugar do antigo `invoke.js`. O script leva `data-cfasync="false"`, como no código da Adsterra.
- Sem anúncio em: Sobre, Contato, Privacidade, Termos, Jogo responsável, 404 e extrações antigas.

## v1.1.0 — 29/11/2026
- **Endereço principal agora é bolaofederal.com.br** (grafia correta). Links, canonical, sitemap, robots, imagem de compartilhamento e e-mail (`contato@bolaofederal.com.br`) usam esse endereço.
- **bolaofedereral.com.br**, `www.bolaofedereral.com.br` e `www.bolaofederal.com.br` redirecionam (301) para `bolaofederal.com.br`, mantendo o caminho e os parâmetros. Tudo no mesmo Worker `bolaofedereral`. Endereços de teste (`*.workers.dev`, localhost) continuam sem redirecionar.
- Domínios configuráveis em `src/config.js` (`url` e `dominiosRedirecionados`). README com o passo a passo dos dois domínios. Novo teste do redirecionamento (10 testes).

## v1.0.0 — 29/11/2026
Primeira versão do site, com a base técnica do Pimba (pimba.com.br) e foco só na Loteria Federal e em bolões.

- **Resultado** (`/resultado/`): os 5 bilhetes e valores, renderizados no servidor (bom para o Google), com:
  - tabela de **finais premiados** de cada extração (milhar, centena, dezena, aproximação e unidade);
  - **análise própria** gerada a partir dos números (algarismos, pares/ímpares, faixas, total pago) e comparação com as últimas 30 extrações.
- **Extrações antigas** (`/resultado/<n>/`): mesma página, mas `noindex` e **sem anúncio** (lição da reprovação do Pimba por conteúdo replicado).
- **Conferidor de bilhete** (`/conferir/`): prêmios principais, aproximação, milhar/centena/dezena e unidade, para qualquer extração. Roda no navegador; o número não é guardado.
- **Calendário** (`/calendario/`): quarta 20h e domingo 11h (Brasília), próximas datas calculadas.
- **Bolões** (`/boloes/`): bolão entre conhecidos, bolão oficial da lotérica, como dividir o prêmio e sinais de golpe.
- **Guia** (`/guia/`) com 10 artigos próprios: como funciona, inteiro x fração, como conferir, chances (com as contas), como fazer bolão, como receber, Federal x Mega-Sena, golpe do bilhete premiado, como guardar o bilhete, extrações especiais.
- Sobre, Contato, Jogo responsável, Privacidade (LGPD) e Termos, sem anúncio.
- **Anúncios Adsterra, só banners**: 728×90 (computador) / 320×50 (celular) no topo e 300×250 no meio do conteúdo. Cada banner roda num iframe isolado. Sem chave em `src/config.js`, o espaço não aparece.
- Worker: CAIXA servicebus3 com servicebus2 de reserva, timeout de 8 s, cache de 5 min, última cópia boa por 30 dias.
- Build com imports versionados (`?v=`), sitemap, robots, ads.txt (se configurado), 9 testes (`npm test`) e API falsa da CAIXA (`npm run mock`).
