# Bolão Federal — bolaofedereral.com.br

Resultado da Loteria Federal, conferidor de bilhete, calendário e guia de bolões. Site estático + Cloudflare Worker, mesma arquitetura do [Pimba](https://github.com/webmedula/pimba).

> O domínio é escrito assim mesmo: **bolaofede*re*ral**.com.br.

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

1. **Cloudflare > Workers & Pages > Create > Import a repository** e escolha `webmedula/bolaofedereral`. Build command: `npm run build`. Deploy command: `npx wrangler deploy`. O nome do Worker é `bolaofedereral`.
2. **Domínio**: o domínio precisa estar no Cloudflare. Em **Add a domain**, digite `bolaofedereral.com.br`, escolha o plano Free e copie os 2 nameservers que o Cloudflare mostrar. Na **Hostinger** (Domínios > bolaofedereral.com.br > DNS / Nameservers > Alterar nameservers), cole os 2 nameservers. Leva de minutos a algumas horas.
3. No Worker, **Settings > Domains & Routes > Add > Custom domain**: `bolaofedereral.com.br` e `www.bolaofedereral.com.br` (o `www` é redirecionado sozinho).
4. **E-mail**: Cloudflare > o domínio > **Email > Email Routing**: crie `contato@bolaofedereral.com.br` encaminhando para a sua caixa.
5. **Google Search Console**: adicione a propriedade de domínio e envie `https://bolaofedereral.com.br/sitemap.xml`.

## Anúncios (Adsterra, só banners)

1. Crie a conta de publisher em adsterra.com e adicione o site `bolaofedereral.com.br`.
2. Crie 3 unidades do tipo **Banner**: 728×90, 320×50 e 300×250. **Não** crie Popunder, Social Bar nem Direct Link.
3. Em cada uma, clique em **Get code** e copie a `key` (o código grande depois de `'key' :`).
4. Cole as 3 chaves em `src/config.js` (`adsterra.banners`) e faça o deploy. Sem chave, o espaço simplesmente não aparece.
5. Se a Adsterra pedir linhas para o `ads.txt`, cole em `adsterra.adsTxt`.

Anúncio não aparece em: extrações antigas, Sobre, Contato, Privacidade, Termos, Jogo responsável e 404.

## Regras do conteúdo

- O site não vende bilhetes, frações ou cotas, e não promete aumentar a chance de ganhar.
- Extrações antigas ficam `noindex` e sem anúncio (o Pimba foi reprovado no AdSense por "conteúdo replicado").
- Sempre versionar entregas (`SITE.versao`, cabeçalho dos arquivos) e registrar no `CHANGELOG.md`.
