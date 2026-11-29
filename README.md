# Bolão Federal — bolaofederal.com.br

Resultado da Loteria Federal, conferidor de bilhete, calendário e guia de bolões. Site estático + Cloudflare Worker, mesma arquitetura do [Pimba](https://github.com/webmedula/pimba).

> **Domínios (v1.1.0):** o endereço principal é **bolaofederal.com.br**. O **bolaofedereral.com.br** (com "re" a mais) e os `www` dos dois redirecionam (301) para ele, mantendo o caminho. Tudo roda num Worker só, `bolaofedereral` (o nome do repositório e do Worker ficou com a grafia antiga, e tudo bem). Os domínios ficam em `src/config.js` (`url` e `dominiosRedirecionados`).

## Estrutura

| Pasta/arquivo | O que é |
|---|---|
| `src/config.js` | **Configurações editáveis**: e-mail, chaves dos banners da Adsterra, Analytics |
| `assets/js/federal.js` | Regras da Federal: normalização da API da CAIXA, conferidor, calendário, análise de cada extração |
| `conteudo/artigos.mjs` | Artigos do guia (`/guia/<slug>/`) |
| `scripts/build.mjs` | Gera `dist/` (páginas, sitemap, robots, ads.txt) |
| `scripts/anuncios.mjs` | Banners da Adsterra |
| `worker/index.js` | Worker: `/api/resultado[/n]`, home e `/resultado/` renderizados no servidor |
| `test/` | Testes (`npm test`) e API falsa da CAIXA (`npm run mock`) |

## Rodar no computador

```bash
npm install
npm test
npm run mock            # em outro terminal: API falsa da CAIXA em 127.0.0.1:8788
echo "CAIXA_API_BASE=http://127.0.0.1:8788/api" > .dev.vars
npm run dev             # http://127.0.0.1:8787
```

## Colocar no ar (uma vez)

1. **Cloudflare > Workers & Pages > Create > Import a repository** e escolha `webmedula/bolaofedereral`. Build command: `npm run build`. Deploy command: `npx wrangler deploy`. O nome do Worker é `bolaofedereral`. **Um Worker só para os dois domínios.**
2. **Domínios no Cloudflare**: em **Add a domain**, adicione `bolaofederal.com.br` e depois `bolaofedereral.com.br` (plano Free nos dois). Para cada um, o Cloudflare mostra 2 nameservers. Na **Hostinger** (Domínios > o domínio > DNS / Nameservers > Alterar nameservers), cole os 2 nameservers daquele domínio. Leva de minutos a algumas horas.
3. No Worker, **Settings > Domains & Routes > Add > Custom domain**, adicione os 4 endereços: `bolaofederal.com.br`, `www.bolaofederal.com.br`, `bolaofedereral.com.br` e `www.bolaofedereral.com.br`. O Worker manda os três últimos para `bolaofederal.com.br`.
4. **E-mail**: Cloudflare > `bolaofederal.com.br` > **Email > Email Routing**: crie `contato@bolaofederal.com.br` encaminhando para a sua caixa.
5. **Google Search Console**: adicione a propriedade de domínio `bolaofederal.com.br` e envie `https://bolaofederal.com.br/sitemap.xml`. Se quiser, adicione também `bolaofedereral.com.br`, só para acompanhar o redirecionamento (não envie sitemap nele).

## Anúncios (Adsterra, só banners)

1. Crie a conta de publisher em adsterra.com e adicione o site `bolaofederal.com.br`.
2. Crie 3 unidades do tipo **Banner**: 728×90, 320×50 e 300×250. **Não** crie Popunder, Social Bar nem Direct Link.
3. Em cada uma, clique em **Get code** (formato IFRAME SYNC) e copie a `key` (o código depois de `'key' :`). **Não** é o token da API.
4. Cole as 3 chaves em `src/config.js` (`adsterra.banners`) e faça o deploy. Se o endereço do script (`src="..."`) mudar, atualize `adsterra.script`. Sem chave, o espaço simplesmente não aparece. (Configurado na v1.2.0.)
5. Se a Adsterra pedir linhas para o `ads.txt`, cole em `adsterra.adsTxt`.

Anúncio não aparece em: extrações antigas, Sobre, Contato, Privacidade, Termos, Jogo responsável e 404.

## Regras do conteúdo

- O site não vende bilhetes, frações ou cotas, e não promete aumentar a chance de ganhar.
- Extrações antigas ficam `noindex` e sem anúncio (o Pimba foi reprovado no AdSense por "conteúdo replicado").
- Sempre versionar entregas (`SITE.versao`, cabeçalho dos arquivos) e registrar no `CHANGELOG.md`.
