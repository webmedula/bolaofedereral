// Bolão Federal — gerador do site estático. Uso: node scripts/build.mjs  → gera dist/
import { mkdirSync, rmSync, writeFileSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/config.js';
import { esc, EXTRACOES } from '../assets/js/federal.js';
import { ARTIGOS, REVISADO } from '../conteudo/artigos.mjs';
import { anuncio as anuncioDe, adsTxt } from './anuncios.mjs';
import { versionarImports } from './versionar.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const V = SITE.versao;
const ANO = new Date().getFullYear();
const hojeISO = new Date().toISOString().slice(0, 10);

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync(join(ROOT, 'assets'), join(DIST, 'assets'), { recursive: true });
versionarImports(join(DIST, 'assets/js'), V);

const paginas = [];
function salvar(rota, html, { sitemap = true, prioridade = '0.6' } = {}) {
  const arq = rota === '/404' ? join(DIST, '404.html') : join(DIST, rota, 'index.html');
  mkdirSync(dirname(arq), { recursive: true });
  writeFileSync(arq, html);
  if (sitemap) paginas.push({ rota, prioridade });
}

const anuncio = (pos) => anuncioDe(SITE, pos);

const NAV = [
  ['/resultado/', 'Resultado'],
  ['/conferir/', 'Conferir bilhete'],
  ['/calendario/', 'Calendário'],
  ['/boloes/', 'Bolões'],
  ['/guia/', 'Guia'],
];

const LOGO = `<span class="logo-ico" aria-hidden="true"><svg viewBox="0 0 32 32" width="30" height="30"><rect x="2" y="7" width="28" height="18" rx="3" fill="#F5B700"/><circle cx="2" cy="16" r="3.2" fill="var(--fundo-topo)"/><circle cx="30" cy="16" r="3.2" fill="var(--fundo-topo)"/><path d="M10 7v18" stroke="#0B2559" stroke-width="1.6" stroke-dasharray="2 2"/><text x="20" y="20.5" font-size="10" font-weight="800" text-anchor="middle" fill="#0B2559" font-family="system-ui,sans-serif">F</text></svg></span><span class="logo-txt">Bolão<b>Federal</b></span>`;

// anuncios: false → página sem banner (institucionais, 404, extrações antigas)
function layout({ titulo, descricao, rota, corpo, scripts = [], extraHead = '', robots = 'index,follow', ogTipo = 'website', anuncios = true }) {
  const canonical = `${SITE.url}${rota}`;
  const navHtml = NAV.map(([href, txt]) => `<a href="${href}"${rota.startsWith(href) ? ' aria-current="page"' : ''}>${txt}</a>`).join('');
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${ogTipo}">
<meta property="og:site_name" content="${esc(SITE.nome)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/img/og.png">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0B2559">
<meta name="generator" content="Bolão Federal v${V}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/style.css?v=${V}">
${SITE.googleAnalyticsId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.googleAnalyticsId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.googleAnalyticsId}');</script>` : ''}
${extraHead}
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
  <div class="wrap topo-in">
    <a class="logo" href="/" aria-label="${esc(SITE.nome)}, página inicial">${LOGO}</a>
    <button class="menu-btn" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu"><span></span><span></span><span></span></button>
    <nav id="menu" class="menu" aria-label="Principal">${navHtml}</nav>
  </div>
</header>
${anuncios ? anuncio('topo') : ''}
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="wrap rodape-grid">
    <div>
      <a class="logo" href="/">${LOGO}</a>
      <p>${esc(SITE.slogan)}</p>
      <p class="aviso-18"><strong>18+</strong> Jogue com responsabilidade.</p>
    </div>
    <div>
      <h2>Ferramentas</h2>
      <ul>
        <li><a href="/resultado/">Resultado da Federal</a></li>
        <li><a href="/conferir/">Conferir bilhete</a></li>
        <li><a href="/calendario/">Calendário de extrações</a></li>
        <li><a href="/boloes/">Bolões</a></li>
        <li><a href="/federal-de-natal/">Federal de Natal ${SITE.natal.ano}</a></li>
      </ul>
    </div>
    <div>
      <h2>Guia</h2>
      <ul>${ARTIGOS.slice(0, 6).map((a) => `<li><a href="/guia/${a.slug}/">${esc(a.titulo.split(/[:,(?]/)[0].trim())}</a></li>`).join('')}<li><a href="/guia/">Todos os artigos</a></li></ul>
    </div>
    <div>
      <h2>${esc(SITE.nome)}</h2>
      <ul>
        <li><a href="/sobre/">Sobre</a></li>
        <li><a href="/contato/">Contato</a></li>
        <li><a href="/jogo-responsavel/">Jogo responsável</a></li>
        <li><a href="/privacidade/">Privacidade e cookies</a></li>
        <li><a href="/termos/">Termos de uso</a></li>
        ${SITE.irmao ? `<li><a href="${esc(SITE.irmao.url)}" rel="noopener">${esc(SITE.irmao.nome)}: ${esc(SITE.irmao.texto)}</a></li>` : ''}
      </ul>
    </div>
  </div>
  <div class="wrap rodape-legal">
    <p>O ${esc(SITE.nome)} é um site independente de informação. <strong>Não é a CAIXA, não vende bilhetes nem cotas e não tem vínculo com as Loterias CAIXA.</strong> Os resultados vêm da fonte oficial; confira sempre na lotérica antes de descartar o seu bilhete.</p>
    <p>© ${ANO} ${esc(SITE.nome)} · v${V}</p>
  </div>
</footer>
<script type="module" src="/assets/js/app.js?v=${V}"></script>
${scripts.map((s) => `<script type="module" src="/assets/js/${s}?v=${V}"></script>`).join('\n')}
</body>
</html>`;
}

const migalhas = (itens) => {
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: itens.map(([nome, rota], i) => ({ '@type': 'ListItem', position: i + 1, name: nome, item: `${SITE.url}${rota}` })) };
  return `<nav class="migalhas" aria-label="Você está em"><ol>${itens.map(([nome, rota], i) => (i < itens.length - 1 ? `<li><a href="${rota}">${esc(nome)}</a></li>` : `<li aria-current="page">${esc(nome)}</li>`)).join('')}</ol></nav><script type="application/ld+json">${JSON.stringify(ld)}</script>`;
};

const cardArtigo = (a, h = 'h3') => `<a class="card-guia" href="/guia/${a.slug}/"><span class="card-cat">${esc(a.categoria)}</span><${h}>${esc(a.titulo)}</${h}><p>${esc(a.descricao)}</p><span class="card-meta">${a.leitura} min de leitura</span></a>`;
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
const faqLd = (faq) => ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
const faqHtml = (faq) => faq.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${a}</p></details>`).join('');
const formConferir = (id = 'form-rapido') => `<form class="form-conferir" id="${id}" action="/conferir/" method="get"><label for="${id}-n">Número do bilhete</label><div class="linha"><input id="${id}-n" name="bilhete" inputmode="numeric" pattern="[0-9]{1,6}" maxlength="6" placeholder="Ex.: 04512" autocomplete="off" required><button class="btn" type="submit">Conferir</button></div></form>`;

// ---------- HOME ----------
const faqHome = [
  ['Que horas sai o resultado da Loteria Federal?', 'As extrações regulares acontecem às quartas-feiras às 20h e aos domingos às 11h, no horário de Brasília. O resultado aparece aqui poucos minutos depois da divulgação oficial da CAIXA.'],
  ['Quanto custa o bilhete da Federal?', 'Nas extrações comuns de 2026, a fração custa R$ 4 e o bilhete inteiro (10 frações), R$ 40. Extrações especiais, como a de Natal, custam mais e pagam prêmios maiores.'],
  ['Como sei se o meu bilhete foi premiado?', 'Compare com os 5 números sorteados e veja também os finais: milhar, centena e dezena dos prêmios principais, a aproximação do 1º prêmio e a unidade. O <a href="/conferir/">conferidor</a> faz isso de uma vez.'],
  ['O Bolão Federal vende bilhetes ou cotas?', 'Não. Somos um site de informação. Bilhetes da Federal são vendidos nas casas lotéricas, e cotas de bolão oficiais, nas lotéricas e nos canais da CAIXA.'],
];
salvar('/', layout({
  titulo: 'Resultado da Loteria Federal de hoje, conferidor de bilhete e bolões — Bolão Federal',
  descricao: 'Resultado da Loteria Federal atualizado, finais premiados de cada extração, conferidor de bilhete e guia completo para fazer bolão da Federal com segurança.',
  rota: '/',
  scripts: ['home.js'],
  extraHead: ld({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.nome, url: SITE.url, inLanguage: 'pt-BR' }) + faqLd(faqHome),
  corpo: `
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-txt">
      <h1>Resultado da Loteria Federal, conferido do jeito certo</h1>
      <p class="lead">Os cinco bilhetes premiados, os finais que também ganham e uma análise de cada extração. Digite o número do seu bilhete e veja na hora se ele deu prêmio.</p>
      ${formConferir()}
      <p class="muted small">Muita gente confere só o 1º prêmio e joga fora bilhete premiado. A cada 5 bilhetes, 1 ganha alguma coisa.</p>
    </div>
    <div class="hero-res">
      <h2 class="h-card">Último resultado</h2>
      <div id="ultimo" aria-live="polite"><p class="carregando">Carregando o último resultado…</p></div>
    </div>
  </div>
</section>
<section class="wrap secao">
  <h2>Próximas extrações</h2>
  <ul class="proximas" id="proximas"></ul>
  <p class="muted small">Horário de Brasília. Feriados e extrações especiais podem mudar a data. <a href="/calendario/">Ver calendário completo</a>.</p>
</section>
<section class="wrap secao">
  <a class="destaque-natal" href="/federal-de-natal/"><span class="card-cat">Extração especial</span><strong>Federal de Natal ${SITE.natal.ano}</strong><span>Data, preço do bilhete, prêmios, bolão em família e como foi a edição de ${SITE.natal.anterior.ano}.</span><span class="destaque-seta" aria-hidden="true">→</span></a>
</section>
<section class="wrap secao">
  <h2>Comece por aqui</h2>
  <div class="grade-3">${ARTIGOS.slice(0, 6).map((a) => cardArtigo(a)).join('')}</div>
</section>
<section class="wrap secao texto">
  <h2>Por que a Federal é diferente das outras loterias</h2>
  <p>Na Loteria Federal você não escolhe números. Compra um bilhete já impresso, com um número de cinco algarismos entre 00000 e 99999, inteiro ou em frações. Em cada extração são sorteados cinco números, e o prêmio de cada um é fixo, impresso no bilhete antes do sorteio. Ela não acumula: o dinheiro sai sempre.</p>
  <p>Isso faz da Federal a loteria com a maior chance de "ganhar alguma coisa". A chance do 1º prêmio é de 1 em 100 mil, quinhentas vezes maior que a da sena na Mega-Sena. E um em cada dez bilhetes recebe de volta o valor pago, só por terminar no mesmo algarismo do 1º prêmio. <a href="/guia/chances-de-ganhar-na-federal/">Veja as contas de cada prêmio</a>.</p>
  <p>É também a loteria mais fácil para jogar em grupo: o bilhete já vem dividido em 10 frações iguais. <a href="/guia/como-fazer-bolao-da-federal/">Veja como organizar um bolão sem confusão</a>.</p>
</section>
<section class="wrap secao">
  <h2>Perguntas frequentes</h2>
  ${faqHtml(faqHome)}
</section>`,
}), { prioridade: '1.0' });

// ---------- RESULTADO ----------
salvar('/resultado/', layout({
  titulo: 'Resultado da Loteria Federal de hoje — último resultado e finais premiados',
  descricao: 'Último resultado da Loteria Federal: os 5 bilhetes premiados, valores, finais premiados (milhar, centena, dezena, unidade), aproximação e análise da extração.',
  rota: '/resultado/',
  scripts: ['resultado.js'],
  corpo: `
<div class="wrap">
  ${migalhas([['Início', '/'], ['Resultado', '/resultado/']])}
  <h1>Resultado da Loteria Federal<span class="h1-extracao"></span></h1>
  <section id="resultado" class="resultado" aria-live="polite"><p class="carregando">Carregando o resultado…</p></section>
  <div class="cta-conferir"><p><strong>Tem um bilhete?</strong> Confira todos os prêmios de uma vez.</p>${formConferir('form-res')}</div>
  ${anuncio('meio')}
  <section id="analise" class="texto analise"></section>
  <nav class="navegar" id="navegar" aria-label="Outras extrações"></nav>
  <section class="texto">
    <h2>Como ler o resultado da Federal</h2>
    <p>A tabela traz os cinco números sorteados e quanto cada um paga para o bilhete inteiro. Se você tem uma fração, divida por 10. Os valores são brutos: prêmios acima do limite de isenção têm 30% de imposto de renda retido na fonte.</p>
    <p>Não pare no 1º prêmio. Bilhetes com o mesmo final de um prêmio principal (milhar, centena ou dezena), o número logo antes e logo depois do 1º prêmio e os bilhetes que terminam no mesmo algarismo do 1º prêmio também ganham. A tabela de finais acima mostra exatamente o que procurar. Para entender cada prêmio, leia <a href="/guia/como-conferir-bilhete-da-federal/">como conferir o bilhete da Federal</a>.</p>
    <p class="muted small">Fonte: CAIXA. Este site não tem vínculo com a CAIXA. Em caso de divergência, vale o resultado oficial.</p>
  </section>
</div>`,
}), { prioridade: '0.9' });

// ---------- CONFERIR ----------
salvar('/conferir/', layout({
  titulo: 'Conferir bilhete da Loteria Federal — todos os prêmios de uma vez',
  descricao: 'Digite o número do seu bilhete da Federal e veja se ganhou: 5 prêmios principais, aproximação, milhar, centena, dezena e unidade. Funciona com qualquer extração.',
  rota: '/conferir/',
  scripts: ['conferir.js'],
  corpo: `
<div class="wrap estreito">
  ${migalhas([['Início', '/'], ['Conferir bilhete', '/conferir/']])}
  <h1>Conferir bilhete da Federal</h1>
  <p class="lead">Digite o número do bilhete e escolha a extração. O conferidor olha todos os prêmios: os cinco principais, a aproximação, os finais e a unidade.</p>
  <form class="form-conferir grande" id="conferidor">
    <div class="campos">
      <div><label for="c-bilhete">Número do bilhete</label><input id="c-bilhete" name="bilhete" inputmode="numeric" pattern="[0-9]{1,6}" maxlength="6" placeholder="Ex.: 04512" autocomplete="off" required></div>
      <div><label for="c-concurso">Extração</label><input id="c-concurso" name="concurso" inputmode="numeric" pattern="[0-9]{1,5}" maxlength="5" placeholder="Última"></div>
    </div>
    <button class="btn" type="submit">Conferir</button>
  </form>
  <section id="saida" aria-live="polite"></section>
  <section class="texto">
    <h2>O que o conferidor verifica</h2>
    <ol>
      <li><strong>Prêmios principais:</strong> se o número é exatamente igual a um dos cinco bilhetes sorteados.</li>
      <li><strong>Aproximação:</strong> se o número vem logo antes ou logo depois do 1º prêmio.</li>
      <li><strong>Milhar, centena ou dezena:</strong> se os últimos 4, 3 ou 2 algarismos coincidem com os de um prêmio principal. Mostramos a coincidência mais longa.</li>
      <li><strong>Unidade:</strong> se o último algarismo é igual ao do 1º prêmio. Esse prêmio devolve o valor pago.</li>
    </ol>
    <p>O número da extração está impresso no bilhete. Se você deixar o campo em branco, conferimos com a extração mais recente.</p>
    <p class="muted small">O conferidor é uma ajuda e não substitui a conferência oficial. O valor dos prêmios secundários vem no verso do bilhete. Antes de jogar um bilhete fora, confira também numa lotérica, onde a conferência é gratuita.</p>
  </section>
</div>`,
}), { prioridade: '0.9' });

// ---------- CALENDÁRIO ----------
const faqCal = [
  ['A Federal tem sorteio no sábado?', 'Desde julho de 2026, as extrações regulares de fim de semana acontecem no domingo, às 11h. A extração do meio da semana continua na quarta-feira, às 20h.'],
  ['Onde assistir ao sorteio?', 'A CAIXA transmite as extrações ao vivo pelas redes sociais oficiais das Loterias CAIXA.'],
  ['Em feriado tem extração?', 'Depende. A CAIXA pode mudar a data de uma extração por causa de feriado. Quando isso acontece, a data nova aparece no bilhete e no resultado oficial da extração anterior.'],
];
salvar('/calendario/', layout({
  titulo: 'Calendário da Loteria Federal — dias e horários das extrações',
  descricao: 'Quando é o próximo sorteio da Loteria Federal? Veja os dias e horários das extrações regulares, as próximas datas e o que muda nas extrações especiais.',
  rota: '/calendario/',
  scripts: ['home.js'],
  extraHead: faqLd(faqCal),
  corpo: `
<div class="wrap estreito">
  ${migalhas([['Início', '/'], ['Calendário', '/calendario/']])}
  <h1>Calendário da Loteria Federal</h1>
  <p class="lead">A Federal tem duas extrações regulares por semana:</p>
  <ul class="dias-fixos">${EXTRACOES.map((e) => `<li><strong>${e.nome}</strong><span>horário de Brasília</span></li>`).join('')}</ul>
  <h2>Próximas datas</h2>
  <ul class="proximas" id="proximas" data-qtd="8"></ul>
  <p class="muted small">Datas calculadas pela regra regular. Feriados e extrações especiais podem mudar o calendário; a data oficial da próxima extração vem impressa no bilhete.</p>
  <section class="texto">
    <h2>Extrações especiais</h2>
    <p>Algumas extrações do ano pagam prêmios maiores e custam mais, como a Federal de Natal, em dezembro. Elas têm data própria, divulgada pela CAIXA com antecedência. Saiba mais em <a href="/guia/extracoes-especiais-da-federal/">extrações especiais da Federal</a> e na página da <a href="/federal-de-natal/">Federal de Natal ${SITE.natal.ano}</a>.</p>
    <h2>Até quando comprar</h2>
    <p>Os bilhetes ficam à venda nas lotéricas até pouco antes do sorteio, enquanto houver estoque. Em extrações procuradas, os números podem esgotar antes. O resultado aparece na nossa página de <a href="/resultado/">resultado</a> minutos depois da divulgação oficial.</p>
    <h2>Perguntas frequentes</h2>
    ${faqHtml(faqCal)}
  </section>
</div>`,
}), { prioridade: '0.7' });

// ---------- BOLÕES ----------
salvar('/boloes/', layout({
  titulo: 'Bolão da Loteria Federal: como funciona e como participar com segurança',
  descricao: 'Bolão entre amigos ou bolão oficial de lotérica: como funciona o bolão da Federal, como dividir o prêmio e como evitar golpes de cota falsa.',
  rota: '/boloes/',
  corpo: `
<div class="wrap estreito">
  ${migalhas([['Início', '/'], ['Bolões', '/boloes/']])}
  <h1>Bolão da Loteria Federal</h1>
  <p class="lead">A Federal foi feita para jogar em grupo: cada bilhete já vem dividido em 10 frações iguais. Há dois jeitos seguros de participar de um bolão.</p>
  <div class="grade-2">
    <div class="caixa"><h2>Bolão entre conhecidos</h2><p>Família, amigos ou colegas dividem um ou mais bilhetes inteiros. Cada pessoa fica com uma ou mais frações. É barato, simples e o prêmio é dividido exatamente pelas frações.</p><p><a href="/guia/como-fazer-bolao-da-federal/">Passo a passo para organizar →</a></p></div>
    <div class="caixa"><h2>Bolão oficial da lotérica</h2><p>Lotéricas montam bolões e vendem cotas com recibo emitido pelo terminal da CAIXA. Nas loterias de números, como a Mega-Sena, as cotas também são vendidas no portal e no aplicativo Loterias CAIXA.</p><p><a href="#oficial">Como funciona →</a></p></div>
  </div>
  ${anuncio('meio')}
  <section class="texto">
    <h2>Como dividir o prêmio</h2>
    <p>Na Federal a conta é direta: cada fração vale 10% do prêmio do bilhete inteiro. Num bolão de 10 pessoas com um bilhete inteiro, se sair o 2º prêmio de R$ 40 mil, cada pessoa leva R$ 4 mil (antes do imposto, se houver). Se o grupo tem dois bilhetes de números diferentes e 20 pessoas, o prêmio de um bilhete é dividido pelas 20.</p>
    <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Grupo</th><th>Compra</th><th>Cada um paga</th><th>Cada um recebe se sair um prêmio de R$ 500 mil</th></tr></thead><tbody>
      <tr><td>10 pessoas</td><td>1 bilhete inteiro</td><td>R$ 4</td><td>R$ 50 mil</td></tr>
      <tr><td>5 pessoas</td><td>1 bilhete inteiro</td><td>R$ 8</td><td>R$ 100 mil</td></tr>
      <tr><td>20 pessoas</td><td>2 bilhetes inteiros</td><td>R$ 4</td><td>R$ 25 mil</td></tr>
    </tbody></table></div>
    <p class="muted small">Preços das extrações comuns de 2026, prêmios antes do imposto de renda.</p>
    <h2 id="oficial">Bolão oficial: o que é e como reconhecer</h2>
    <p>O bolão oficial é montado por uma casa lotérica credenciada pela CAIXA. Cada cota é registrada no sistema e vem com um <strong>recibo próprio</strong>, que é o que garante o seu direito ao prêmio. A lotérica pode cobrar uma tarifa de serviço sobre a cota.</p>
    <ul>
      <li>Peça sempre o recibo da cota, impresso pelo terminal ou emitido pelo app Loterias CAIXA.</li>
      <li>No portal e no aplicativo Loterias CAIXA, as cotas de bolão das lotéricas aparecem na área de bolões, com o nome da lotérica.</li>
      <li>Compra por mensagem, com pagamento por Pix para pessoa física e sem recibo, não é bolão oficial.</li>
    </ul>
    <h2>Sinais de golpe</h2>
    <ul>
      <li>"Bolão garantido", "números que sempre saem" ou "grupo VIP": não existe garantia em loteria.</li>
      <li>Perfis que pedem cota por Pix e somem depois do sorteio.</li>
      <li>Oferta de "bilhete premiado" com desconto. Leia sobre o <a href="/guia/golpe-do-bilhete-premiado/">golpe do bilhete premiado</a>.</li>
    </ul>
    <p class="aviso">O ${esc(SITE.nome)} não vende bilhetes, frações ou cotas, e não organiza bolões. Aqui você encontra informação para jogar com segurança.</p>
  </section>
</div>`,
}), { prioridade: '0.8' });

// ---------- FEDERAL DE NATAL (v1.3.0) ----------
// Página fixa (/federal-de-natal/) que vale para todo ano: os dados do ano vêm de SITE.natal. O que a CAIXA ainda
// não divulgou aparece como "a confirmar", nunca como estimativa.
const NT = SITE.natal;
const NA = NT.anterior;
const reais = (v) => (typeof v === 'number' ? v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: v % 1 ? 2 : 0 }) : null);
const dataLonga = (iso) => {
  if (!iso) return null;
  const [a, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(a, m - 1, d));
  const dias = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  return `${dias[dt.getUTCDay()]}, ${d} de ${meses[m - 1]} de ${a}`;
};
const aConfirmar = '<span class="a-confirmar">a CAIXA ainda não divulgou</span>';
const natalDivulgada = Boolean(NT.data);
const fichaNatal = [
  ['Data do sorteio', dataLonga(NT.data) ? `${dataLonga(NT.data)}${NT.hora ? `, às ${esc(NT.hora)} (Brasília)` : ''}` : null],
  ['Número da extração', NT.concurso ? String(NT.concurso) : null],
  ['Bilhete inteiro', reais(NT.precoInteiro)],
  ['Fração', reais(NT.precoFracao)],
  ['1º prêmio (bilhete inteiro)', reais(NT.premio1)],
  ['Total em prêmios', reais(NT.premioTotal)],
];
const faqNatal = [
  [`Quando é a Federal de Natal ${NT.ano}?`, natalDivulgada ? `A extração especial de Natal ${NT.ano} está marcada para ${dataLonga(NT.data)}${NT.hora ? `, às ${NT.hora} (horário de Brasília)` : ''}.` : `A CAIXA ainda não divulgou a data da extração especial de Natal ${NT.ano}. Em ${NA.ano}, ela foi sorteada em ${dataLonga(NA.data)}, e a divulgação oficial saiu cerca de duas semanas antes. Esta página é atualizada assim que a data sair.`],
  ['Quanto custa o bilhete da Federal de Natal?', NT.precoInteiro ? `Em ${NT.ano}, o bilhete inteiro custa ${reais(NT.precoInteiro)}${NT.precoFracao ? ` e a fração, ${reais(NT.precoFracao)}` : ''}.` : `O preço de ${NT.ano} ainda não foi divulgado. Em ${NA.ano}, o bilhete inteiro custou ${reais(NA.precoInteiro)} e a fração, ${reais(NA.precoFracao)}, contra R$ 40 e R$ 4 numa extração comum.`],
  ['A chance de ganhar é maior na extração de Natal?', 'Não. O prêmio é maior porque o bilhete custa mais, mas cada série continua tendo 100 mil números possíveis. A chance de um bilhete acertar o 1º prêmio é a mesma de uma extração comum.'],
  ['Posso comprar o bilhete de Natal pela internet?', 'A Federal é vendida nas casas lotéricas, em bilhete impresso. Desconfie de quem oferece "bilhete de Natal" por mensagem, com pagamento por Pix para pessoa física.'],
  ['Dá para dar uma fração de presente de Natal?', 'Dá, e é um presente comum. O bilhete é ao portador: quem está com ele recebe o prêmio. Entregue a fração inteira, sem recortar, e avise a data do sorteio para a pessoa conferir.'],
  ['Até quando posso receber um prêmio da Federal de Natal?', 'O prazo é de 90 dias corridos a partir da data do sorteio, como em qualquer extração. Depois disso, o valor vai para o Fundo de Financiamento Estudantil (Fies).'],
];
salvar('/federal-de-natal/', layout({
  titulo: `Federal de Natal ${NT.ano}: data, prêmio, preço do bilhete e resultado`,
  descricao: `Tudo sobre a extração especial de Natal da Loteria Federal ${NT.ano}: data do sorteio, preço do bilhete e da fração, prêmios, como fazer bolão em família e como conferir o bilhete.`,
  rota: '/federal-de-natal/',
  scripts: ['natal.js'],
  ogTipo: 'article',
  extraHead: ld({ '@context': 'https://schema.org', '@type': 'Article', headline: `Federal de Natal ${NT.ano}`, inLanguage: 'pt-BR', dateModified: hojeISO, author: { '@type': 'Organization', name: SITE.nome, url: SITE.url }, publisher: { '@type': 'Organization', name: SITE.nome }, mainEntityOfPage: `${SITE.url}/federal-de-natal/` }) + faqLd(faqNatal),
  corpo: `
<div class="wrap estreito">
  ${migalhas([['Início', '/'], ['Federal de Natal', '/federal-de-natal/']])}
  <h1>Federal de Natal ${NT.ano}</h1>
  <p class="lead">A extração especial de dezembro é a mais procurada do ano na Loteria Federal: o bilhete custa mais, o prêmio é bem maior e muita gente aproveita para jogar com a família ou com os colegas de trabalho. Aqui você encontra o que já foi divulgado, como foi a edição de ${NA.ano} e como se organizar.</p>

  <section class="ficha-natal" aria-labelledby="ficha-t">
    <h2 id="ficha-t">Extração de Natal ${NT.ano}: o que já se sabe</h2>
    ${natalDivulgada ? `<p class="contagem" id="contagem" data-quando="${esc(NT.data)}T${String(parseInt(NT.hora, 10) || 20).padStart(2, '0')}:00:00-03:00"></p>` : ''}
    <dl>${fichaNatal.map(([k, v]) => `<div><dt>${k}</dt><dd>${v ?? aConfirmar}</dd></div>`).join('')}</dl>
    <p class="muted small">${NT.fonte ? `Fonte: ${esc(NT.fonte)}.` : `Os campos em branco ainda não foram anunciados oficialmente. Não publicamos estimativas: atualizamos esta página quando a CAIXA divulgar.`} A data e os prêmios também vêm impressos no bilhete.</p>
  </section>

  <section class="texto">
    <h2>O que muda na extração de Natal</h2>
    <p>Na mecânica, quase nada. Continuam sendo cinco números sorteados, cada bilhete continua dividido em 10 frações e os mesmos finais que premiam numa extração comum premiam aqui: milhar, centena e dezena dos cinco prêmios, a aproximação do 1º prêmio e a unidade. O que muda é a escala:</p>
    <ul>
      <li><strong>Preço:</strong> em ${NA.ano}, a fração custou ${reais(NA.precoFracao)} e o bilhete inteiro, ${reais(NA.precoInteiro)}. Numa extração comum de 2026, são R$ 4 e R$ 40.</li>
      <li><strong>Prêmios:</strong> a edição de ${NA.ano} distribuiu mais de R$ ${NA.premioTotal} somando todos os prêmios, segundo a CAIXA.</li>
      <li><strong>Procura:</strong> os bilhetes costumam acabar antes nas lotéricas, principalmente na última semana. Quem quer um número com um final específico deve comprar cedo.</li>
      <li><strong>Data:</strong> a especial ocupa o lugar de uma extração regular de fim de ano e tem data própria, anunciada pela CAIXA em dezembro.</li>
    </ul>
    <p>A chance não muda: a fração de R$ ${NA.precoFracao} tem exatamente a mesma probabilidade de acertar o 1º prêmio que a de R$ 4. O que você compra a mais é o tamanho do prêmio, não a chance. As contas de cada prêmio estão em <a href="/guia/chances-de-ganhar-na-federal/">chances de ganhar na Federal</a>.</p>
  </section>

  <section class="texto">
    <h2>Como foi a Federal de Natal ${NA.ano}</h2>
    <p>A extração especial de Natal de ${NA.ano} foi a de número ${NA.concurso}, sorteada em ${dataLonga(NA.data)}, no ${esc(NA.local)}. O bilhete inteiro custava ${reais(NA.precoInteiro)}, e a premiação total passou de R$ ${NA.premioTotal}. Abaixo, o resultado oficial, carregado direto da CAIXA:</p>
    <div id="natal-anterior" class="resultado" data-concurso="${NA.concurso}" aria-live="polite"><p class="carregando">Carregando o resultado da extração ${NA.concurso}…</p></div>
    <p class="muted small">Ainda tem um bilhete de ${NA.ano} guardado? O prazo para receber é de 90 dias a partir do sorteio, então os prêmios dessa extração já não podem ser resgatados.</p>
  </section>

  ${anuncio('meio')}

  <section class="texto">
    <h2>Bolão de Natal: família, amigos e trabalho</h2>
    <p>A extração de Natal é a que mais vira bolão, e a Federal facilita: o bilhete já vem dividido em 10 frações iguais, então ninguém precisa fazer conta de cota. Com os preços de ${NA.ano} como referência:</p>
    <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Grupo</th><th>Compra</th><th>Cada um paga</th><th>Cada um fica com</th></tr></thead><tbody>
      <tr><td>10 pessoas</td><td>1 bilhete inteiro</td><td>${reais(NA.precoInteiro / 10)}</td><td>1 fração (10% do prêmio)</td></tr>
      <tr><td>5 pessoas</td><td>1 bilhete inteiro</td><td>${reais(NA.precoInteiro / 5)}</td><td>2 frações (20% do prêmio)</td></tr>
      <tr><td>20 pessoas</td><td>2 bilhetes de números diferentes</td><td>${reais(NA.precoInteiro / 10)}</td><td>1/20 de cada prêmio dos dois bilhetes</td></tr>
    </tbody></table></div>
    <p>Para não ter briga em janeiro:</p>
    <ol>
      <li><strong>Uma pessoa guarda os bilhetes</strong> e manda foto de frente e verso para o grupo no dia da compra, com o número e a extração bem visíveis.</li>
      <li><strong>Anote quem pagou o quê</strong> numa lista que todos possam ver. Se um bilhete é dividido entre muitas pessoas, a lista é a única prova de quem tem direito a quanto.</li>
      <li><strong>Combine antes</strong> o que acontece com prêmios pequenos, como a unidade: em vez de dividir R$ 10 por dez, muitos grupos usam o valor para comprar o bilhete do ano seguinte.</li>
      <li><strong>Prêmio grande vai para o banco:</strong> acima do limite pago na lotérica, o resgate é numa agência da CAIXA. Leia <a href="/guia/como-receber-premio-da-federal/">como receber o prêmio</a>.</li>
    </ol>
    <p>Prefere não organizar nada? As lotéricas também montam bolões oficiais, com recibo de cota emitido pelo sistema da CAIXA. Veja <a href="/boloes/">como reconhecer um bolão oficial</a> e o passo a passo completo de <a href="/guia/como-fazer-bolao-da-federal/">como fazer um bolão da Federal</a>.</p>
  </section>

  <section class="texto">
    <h2>Fração de presente</h2>
    <p>Dar uma fração da Federal de Natal no amigo secreto ou junto do cartão de fim de ano é uma tradição antiga. Três cuidados:</p>
    <ul>
      <li>O bilhete é <strong>ao portador</strong>. Quem estiver com ele recebe, então entregue em mãos e peça para a pessoa guardar como se fosse dinheiro. Veja <a href="/guia/como-guardar-o-bilhete/">como guardar o bilhete</a>.</li>
      <li>Entregue a fração <strong>inteira e sem rasuras</strong>. Bilhete rasgado, recortado ou ilegível pode ter o pagamento recusado.</li>
      <li>Anote para a pessoa <strong>a data do sorteio</strong> e este endereço para conferir. Bilhete de presente é o que mais fica esquecido na gaveta.</li>
    </ul>
  </section>

  <div class="cta-conferir" id="conferir-natal">
    <p><strong>Já tem o seu bilhete de Natal?</strong> Depois do sorteio, confira todos os prêmios de uma vez.</p>
    <form class="form-conferir" action="/conferir/" method="get"><label for="natal-n">Número do bilhete</label><div class="linha"><input id="natal-n" name="bilhete" inputmode="numeric" pattern="[0-9]{1,6}" maxlength="6" placeholder="Ex.: 04512" autocomplete="off" required>${NT.concurso ? `<input type="hidden" name="concurso" value="${NT.concurso}">` : ''}<button class="btn" type="submit">Conferir</button></div></form>
    ${NT.concurso ? '' : '<p class="muted small">Enquanto a extração de Natal não acontece, o conferidor usa a extração mais recente. No dia, informe o número da extração impresso no bilhete.</p>'}
  </div>

  <section class="texto">
    <h2>Calendário de fim de ano</h2>
    <p>Em ${NT.ano}, o dia 24 de dezembro cai numa quinta-feira e o Natal, numa sexta. A CAIXA não faz sorteios no dia 25 e costuma antecipar os horários na véspera. As extrações regulares da Federal seguem às quartas, 20h, e aos domingos, 11h, salvo aviso da CAIXA. As próximas datas estão no <a href="/calendario/">calendário da Federal</a>.</p>
    <p>A Mega da Virada não tem relação com a Federal: é um sorteio da Mega-Sena, no dia 1º de janeiro. Para os resultados das outras loterias da CAIXA, use o <a href="${esc(SITE.irmao.url)}" rel="noopener">${esc(SITE.irmao.nome)}</a>.</p>
  </section>

  <section class="texto">
    <h2>Golpes comuns em dezembro</h2>
    <ul>
      <li><strong>"Bilhete premiado da Federal de Natal" à venda com desconto:</strong> é o golpe mais antigo da loteria. Ninguém vende bilhete premiado. Leia sobre o <a href="/guia/golpe-do-bilhete-premiado/">golpe do bilhete premiado</a>.</li>
      <li><strong>Cota de bolão de Natal por Pix para pessoa física,</strong> sem recibo da lotérica: não é bolão oficial.</li>
      <li><strong>Sites que "vendem" a Federal:</strong> a Federal é vendida em bilhete impresso, nas lotéricas.</li>
    </ul>
  </section>

  <section class="texto">
    <h2>Perguntas frequentes</h2>
    ${faqHtml(faqNatal)}
    <p class="muted small">Este site não tem vínculo com a CAIXA. Datas, preços e prêmios oficiais são os divulgados pela CAIXA e impressos no bilhete. Jogos de loteria são proibidos para menores de 18 anos.</p>
  </section>
</div>`,
}), { prioridade: '0.9' });

// ---------- GUIA ----------
salvar('/guia/', layout({
  titulo: 'Guia da Loteria Federal — como funciona, prêmios, chances e bolões',
  descricao: 'Tudo sobre a Loteria Federal em linguagem simples: como funciona o bilhete, como conferir, chances de cada prêmio, como receber e como fazer bolão.',
  rota: '/guia/',
  corpo: `
<div class="wrap">
  ${migalhas([['Início', '/'], ['Guia', '/guia/']])}
  <h1>Guia da Loteria Federal</h1>
  <p class="lead">Artigos curtos e diretos, escritos e revisados por nós, para você entender a Federal antes de comprar o bilhete e saber o que fazer depois do sorteio.</p>
  <div class="grade-3">${ARTIGOS.map((a) => cardArtigo(a, 'h2')).join('')}</div>
</div>`,
}), { prioridade: '0.7' });

const dataBR = (iso) => iso.split('-').reverse().join('/');
for (const a of ARTIGOS) {
  // anúncio do meio entra depois do segundo intertítulo, se houver
  let n = 0;
  const corpo = a.html.replace(/<h2>/g, (m) => (++n === 2 && anuncio('meio') ? `${anuncio('meio')}${m}` : m));
  const outros = ARTIGOS.filter((b) => b.slug !== a.slug).sort((x, y) => (x.categoria === a.categoria ? -1 : 0) - (y.categoria === a.categoria ? -1 : 0)).slice(0, 3);
  salvar(`/guia/${a.slug}/`, layout({
    titulo: `${a.titulo} — ${SITE.nome}`,
    descricao: a.descricao,
    rota: `/guia/${a.slug}/`,
    ogTipo: 'article',
    extraHead: ld({ '@context': 'https://schema.org', '@type': 'Article', headline: a.titulo, description: a.descricao, inLanguage: 'pt-BR', dateModified: REVISADO, author: { '@type': 'Organization', name: SITE.nome, url: SITE.url }, publisher: { '@type': 'Organization', name: SITE.nome }, mainEntityOfPage: `${SITE.url}/guia/${a.slug}/` }),
    corpo: `
<div class="wrap estreito">
  ${migalhas([['Início', '/'], ['Guia', '/guia/'], [a.titulo, `/guia/${a.slug}/`]])}
  <article class="texto artigo">
    <p class="card-cat">${esc(a.categoria)}</p>
    <h1>${esc(a.titulo)}</h1>
    <p class="muted small">Atualizado em ${dataBR(REVISADO)} · ${a.leitura} min de leitura</p>
    ${corpo}
  </article>
  <aside class="relacionados"><h2>Leia também</h2><div class="grade-3">${outros.map((b) => cardArtigo(b)).join('')}</div></aside>
</div>`,
  }), { prioridade: '0.6' });
}

// ---------- INSTITUCIONAIS (sem anúncio) ----------
const inst = (rota, titulo, descricao, html) => salvar(rota, layout({
  titulo: `${titulo} — ${SITE.nome}`, descricao, rota, anuncios: false,
  corpo: `<div class="wrap estreito">${migalhas([['Início', '/'], [titulo, rota]])}<article class="texto"><h1>${esc(titulo)}</h1>${html}</article></div>`,
}), { prioridade: '0.3' });

const mail = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;
inst('/sobre/', 'Sobre o Bolão Federal', 'Quem somos, de onde vêm os resultados e como o Bolão Federal se mantém.', `
<p>O ${esc(SITE.nome)} é um site independente, feito para quem joga na Loteria Federal e quer conferir o bilhete com calma, entender os prêmios e organizar bolões sem confusão.</p>
<h2>O que você encontra aqui</h2>
<ul><li>O resultado de cada extração, com a tabela de finais premiados e uma análise dos números.</li><li>Um conferidor que verifica todos os prêmios do bilhete, não só o primeiro.</li><li>O calendário das extrações.</li><li>Um guia escrito em linguagem simples, com as regras, as chances e os cuidados para jogar em grupo.</li></ul>
<h2>De onde vêm os resultados</h2>
<p>Os números são obtidos automaticamente da fonte oficial da CAIXA, minutos depois da divulgação. A análise de cada extração é calculada a partir desses números. Em caso de diferença, vale sempre o resultado oficial.</p>
<h2>O que não fazemos</h2>
<p>Não somos a CAIXA nem uma casa lotérica. Não vendemos bilhetes, frações ou cotas, não organizamos bolões e não prometemos aumentar a sua chance de ganhar. Ninguém pode prometer isso.</p>
<h2>Como o site se mantém</h2>
<p>O site é gratuito e exibe anúncios identificados como "Publicidade". Os anúncios não influenciam o conteúdo.</p>
<p>O ${esc(SITE.nome)} é mantido pela mesma equipe do <a href="${esc(SITE.irmao.url)}">${esc(SITE.irmao.nome)}</a>, site de resultados de todas as loterias da CAIXA. Fale com a gente pelo e-mail ${mail}.</p>`);

inst('/contato/', 'Contato', 'Fale com a equipe do Bolão Federal: correções, sugestões e parcerias.', `
<p>Encontrou um erro, tem uma sugestão ou quer falar sobre parceria? Escreva para ${mail}. Respondemos em até 3 dias úteis.</p>
<h2>Antes de escrever</h2>
<ul><li><strong>Dúvidas sobre um prêmio:</strong> leve o bilhete a uma casa lotérica, onde a conferência é oficial e gratuita. Não conseguimos confirmar prêmios nem pagar nada.</li><li><strong>Compra de bilhetes ou cotas:</strong> não vendemos. Procure uma lotérica.</li><li><strong>Resultado diferente do oficial:</strong> mande o número da extração, que corrigimos com prioridade.</li></ul>`);

inst('/jogo-responsavel/', 'Jogo responsável', 'Loteria é diversão, não investimento. Dicas para jogar com responsabilidade e onde buscar ajuda.', `
<p>Loteria é para maiores de 18 anos e deve ser diversão. Nenhuma loteria é forma de ganhar dinheiro: no longo prazo, quem joga sempre gasta mais do que recebe.</p>
<h2>Dicas</h2>
<ul><li>Defina um valor por mês que não faça falta e não passe dele.</li><li>Não jogue para recuperar o que perdeu.</li><li>Não pegue dinheiro emprestado para jogar.</li><li>Desconfie de qualquer promessa de "método" ou "jogo garantido".</li></ul>
<h2>Precisa de ajuda?</h2>
<p>Se o jogo está causando problemas para você ou para alguém próximo, procure o CAPS (Centro de Atenção Psicossocial) da sua cidade, pelo SUS, ou grupos como os Jogadores Anônimos. Em momentos de angústia, o CVV atende de graça, 24 horas, pelo telefone 188.</p>`);

inst('/privacidade/', 'Privacidade e cookies', 'Como o Bolão Federal trata os seus dados, cookies e anúncios.', `
<p>Respeitamos a sua privacidade e seguimos a Lei Geral de Proteção de Dados (LGPD). Atualizado em ${dataBR(REVISADO)}.</p>
<h2>O que coletamos</h2>
<p>Não pedimos cadastro. O número de bilhete digitado no conferidor é processado no seu próprio navegador e não é guardado por nós. Como todo site, nosso servidor (Cloudflare) registra dados técnicos de acesso, como endereço IP e navegador, para segurança e estatísticas.</p>
<h2>Anúncios e cookies de terceiros</h2>
<p>Exibimos anúncios de parceiros de publicidade, como a Adsterra. Esses parceiros podem usar cookies e identificadores para mostrar anúncios e medir resultados, conforme as políticas de privacidade deles. Você pode bloquear ou apagar cookies nas configurações do navegador.</p>
${SITE.googleAnalyticsId ? '<h2>Estatísticas</h2><p>Usamos o Google Analytics para saber quantas pessoas visitam o site e quais páginas são mais lidas, de forma agregada.</p>' : ''}
<h2>Seus direitos</h2>
<p>Você pode pedir informações sobre dados ligados a você ou a exclusão deles pelo e-mail ${mail}.</p>`);

inst('/termos/', 'Termos de uso', 'Condições de uso do Bolão Federal.', `
<p>Ao usar o ${esc(SITE.nome)}, você concorda com estes termos. Atualizado em ${dataBR(REVISADO)}.</p>
<h2>Natureza do site</h2>
<p>O ${esc(SITE.nome)} é um site de informação, sem vínculo com a CAIXA. Não vendemos bilhetes, frações ou cotas, não intermediamos apostas e não pagamos prêmios.</p>
<h2>Resultados e conferidor</h2>
<p>Os resultados vêm da fonte oficial, mas podem conter atrasos ou falhas. O conferidor é uma ferramenta de apoio. O resultado oficial da CAIXA e a conferência na lotérica sempre prevalecem. Não nos responsabilizamos por decisões tomadas só com base neste site, como descartar um bilhete.</p>
<h2>Conteúdo</h2>
<p>Os textos do guia são informativos e não são aconselhamento jurídico, financeiro ou tributário. Podem ser citados com link para a página original.</p>
<h2>Idade</h2>
<p>Jogos de loteria são proibidos para menores de 18 anos.</p>
<h2>Contato</h2>
<p>${mail}</p>`);

salvar('/404', layout({
  titulo: 'Página não encontrada — Bolão Federal', descricao: 'Página não encontrada.', rota: '/404', robots: 'noindex,follow', anuncios: false,
  corpo: `<div class="wrap estreito texto"><h1>Página não encontrada</h1><p>O endereço pode ter mudado. Que tal ver o <a href="/resultado/">último resultado</a> ou <a href="/conferir/">conferir o seu bilhete</a>?</p></div>`,
}), { sitemap: false });

// ---------- arquivos de apoio ----------
const hoje = new Date().toISOString().slice(0, 10);
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${SITE.url}${p.rota}</loc><lastmod>${hoje}</lastmod><priority>${p.prioridade}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
const ads = adsTxt(SITE);
if (ads) writeFileSync(join(DIST, 'ads.txt'), ads);
writeFileSync(join(DIST, '_headers'), `/assets/*
  Cache-Control: public, max-age=3600
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
`);
console.log(`Bolão Federal v${V}: ${paginas.length} páginas no sitemap → dist/`);
