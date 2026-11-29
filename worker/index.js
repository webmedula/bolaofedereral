// Bolão Federal v1.1.0 — Cloudflare Worker
// - v1.1.0: bolaofederal.com.br é o endereço principal; bolaofedereral.com.br e os www redirecionam (301) para ele
// - Serve os arquivos estáticos de dist/ (binding ASSETS)
// - /api/resultado[/:concurso] → resultado da Loteria Federal (API da CAIXA), normalizado e com cache
// - / → home com o último resultado já no HTML
// - /resultado/ → último resultado + análise, renderizado no servidor (bom para SEO)
// - /resultado/:concurso/ → extração antiga: mesma página, fora do Google (noindex) e sem anúncio
// Base copiada do Pimba (pimba.com.br): servicebus3 da CAIXA com servicebus2 de reserva, timeout de 8 s,
// última cópia boa guardada por 30 dias e histórico das últimas extrações para a análise.

import { SITE } from '../src/config.js';
import { normalizar, compactar, renderResultado, renderAnalise, renderCard, seo } from '../assets/js/federal.js';

const CAIXA_BASES = [
  'https://servicebus3.caixa.gov.br/portaldeloterias/api',
  'https://servicebus2.caixa.gov.br/portaldeloterias/api',
];
const basesCaixa = (env) => (env.CAIXA_API_BASE ? [env.CAIXA_API_BASE] : CAIXA_BASES);
const TTL_ULTIMO = 300; // 5 min
const TTL_ANTIGO = 60 * 60 * 24 * 30; // extrações já apuradas não mudam
const TTL_RESERVA = 60 * 60 * 24 * 30;
const TEMPO_MAX_CAIXA = 8000;
const HIST_TAMANHO = 30; // extrações guardadas para a comparação da análise
const HIST_BUSCAS = 8; // no máximo 8 extrações antigas buscadas por requisição (limite de 50 subrequests do plano grátis)
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function baixarCaixa(concurso, env, base) {
  const resp = await fetch(`${base}/federal${concurso ? `/${concurso}` : ''}`, {
    headers: { Accept: 'application/json', 'User-Agent': 'Mozilla/5.0 (compatible; BolaoFederalBot/1.0; +https://bolaofederal.com.br)' },
    cf: { cacheTtl: 60 },
    signal: AbortSignal.timeout(TEMPO_MAX_CAIXA),
  });
  if (!resp.ok) throw new Error(`CAIXA respondeu ${resp.status}`);
  return JSON.parse(await resp.text());
}

async function baixarComRetentativa(concurso, env) {
  const bases = basesCaixa(env);
  try {
    return await baixarCaixa(concurso, env, bases[0]);
  } catch {
    await esperar(400);
    return baixarCaixa(concurso, env, bases[1] || bases[0]);
  }
}

const chaveCache = (nome) => new Request(`https://cache.bolaofedereral/v1/${nome}`);
const lerCache = async (nome) => {
  const r = await caches.default.match(chaveCache(nome)).catch(() => null);
  return r ? r.json().catch(() => null) : null;
};
const gravarCache = (ctx, nome, obj, ttl) =>
  ctx.waitUntil(caches.default.put(chaveCache(nome), new Response(JSON.stringify(obj), { headers: { 'Cache-Control': `public, max-age=${ttl}` } })).catch(() => {}));

// Último resultado: até 5 min direto do cache; depois busca na CAIXA. Se a CAIXA falhar, devolve a última cópia boa
// marcada `desatualizado: true` (em vez de "indisponível"); sem cópia, usa a extração mais nova do histórico.
async function buscarUltimo(env, ctx) {
  const salvo = await lerCache('ultimo');
  if (salvo?.dados && Date.now() - salvo.em < TTL_ULTIMO * 1000) return salvo.dados;
  try {
    const dados = normalizar(await baixarComRetentativa(null, env));
    if (salvo?.dados && salvo.dados.concurso > dados.concurso) return salvo.dados; // nunca volta para a anterior
    gravarCache(ctx, 'ultimo', { em: Date.now(), dados }, TTL_RESERVA);
    return dados;
  } catch (e) {
    if (salvo?.dados) return { ...salvo.dados, desatualizado: true };
    const hist = (await lerCache('hist')) || [];
    if (hist[0]) return { concurso: hist[0].c, data: hist[0].d, bilhetes: hist[0].b, premios: [null, null, null, null, null], local: '', ultimo: true, proximo: { concurso: hist[0].c + 1, data: '' }, desatualizado: true };
    throw e;
  }
}

async function buscar(concurso, env, ctx) {
  if (!concurso) return buscarUltimo(env, ctx);
  const salvo = await lerCache(`c/${concurso}`);
  if (salvo) return salvo;
  const raw = await baixarComRetentativa(concurso, env);
  const dados = normalizar(raw);
  gravarCache(ctx, `c/${concurso}`, dados, raw.ultimoConcurso ? TTL_ULTIMO : TTL_ANTIGO);
  return dados;
}

// Histórico das últimas HIST_TAMANHO extrações, completado aos poucos (normalmente só 1 busca: a extração nova).
async function historico(ultimo, env, ctx) {
  const salvo = (await lerCache('hist')) || [];
  const mapa = new Map(salvo.map((h) => [h.c, h]));
  mapa.set(ultimo.concurso, compactar(ultimo));
  const menor = Math.max(1, ultimo.concurso - HIST_TAMANHO + 1);
  const faltam = [];
  for (let c = ultimo.concurso - 1; c >= menor; c--) if (!mapa.has(c)) faltam.push(c);
  const lote = faltam.slice(0, HIST_BUSCAS);
  for (let i = 0; i < lote.length; i += 4) {
    const grupo = await Promise.all(lote.slice(i, i + 4).map((c) => baixarCaixa(c, env, basesCaixa(env)[0]).then(normalizar).catch(() => null)));
    for (const r of grupo) if (r) mapa.set(r.concurso, compactar(r));
  }
  const hist = [...mapa.values()].filter((h) => h.c >= menor).sort((a, b) => b.c - a.c);
  if (hist.length !== salvo.length || hist[0]?.c !== salvo[0]?.c) gravarCache(ctx, 'hist', hist, TTL_RESERVA);
  return hist;
}

const json = (obj, status = 200, maxAge = 60) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': status === 200 && maxAge > 0 ? `public, max-age=${maxAge}` : 'no-store',
      'Access-Control-Allow-Origin': '*',
    },
  });

async function api(url, env, ctx) {
  const m = url.pathname.match(/^\/api\/resultado(?:\/(\d+))?\/?$/);
  if (!m) return json({ erro: 'Rota não encontrada' }, 404);
  const n = m[1] ? parseInt(m[1], 10) : null;
  if (m[1] && !(n > 0)) return json({ erro: 'Extração inválida' }, 400);
  try {
    const d = await buscar(n, env, ctx);
    return json(d, 200, n && !d.ultimo ? 86400 : d.desatualizado ? 0 : 60);
  } catch (e) {
    return json({ erro: 'Não foi possível consultar a CAIXA agora.', detalhe: String(e.message || e) }, 502);
  }
}

// Tira os banners da página (extrações antigas não levam anúncio).
const semAnuncio = (rw) => rw.on('.ad-slot', { element: (el) => el.remove() });

function comCabecalhos(resp, cache) {
  const headers = new Headers(resp.headers);
  headers.set('Cache-Control', cache);
  return new Response(resp.body, { status: 200, headers });
}

async function home(req, env, ctx) {
  const template = await env.ASSETS.fetch(req);
  if (!template.ok) return template;
  const dados = await Promise.race([buscar(null, env, ctx).catch(() => null), esperar(3000).then(() => null)]);
  if (!dados) return template;
  const resp = new HTMLRewriter()
    .on('#ultimo', { element: (el) => { el.setAttribute('data-ssr', '1'); el.setInnerContent(renderCard(dados), { html: true }); } })
    .transform(template);
  return comCabecalhos(resp, dados.desatualizado ? 'no-store' : 'public, max-age=60');
}

async function paginaResultado(req, url, env, ctx) {
  const m = url.pathname.match(/^\/resultado\/(?:(\d+)\/?)?$/);
  if (!m) return env.ASSETS.fetch(req);
  if (!url.pathname.endsWith('/')) return Response.redirect(`${url.origin}${url.pathname}/`, 301);
  const n = m[1] ? parseInt(m[1], 10) : null;
  const template = await env.ASSETS.fetch(new Request(new URL('/resultado/', url.origin)));
  if (!template.ok) return template;

  let dados;
  try {
    dados = await buscar(n, env, ctx);
  } catch {
    // Sem dados: entrega a página e o navegador tenta buscar sozinho.
    if (!n) return template;
    return semAnuncio(new HTMLRewriter()
      .on('#resultado', { element: (el) => el.setAttribute('data-concurso', String(n)) })
      .on('meta[name="robots"]', { element: (el) => el.setAttribute('content', 'noindex,follow') }))
      .transform(template);
  }
  let hist = [];
  try {
    hist = n ? (await lerCache('hist')) || [] : await historico(dados, env, ctx);
  } catch { /* análise sai sem a comparação */ }

  const meta = seo(dados);
  let rw = new HTMLRewriter()
    .on('title', { element: (el) => el.setInnerContent(meta.title) })
    .on('meta[name="description"]', { element: (el) => el.setAttribute('content', meta.description) })
    .on('meta[property="og:title"]', { element: (el) => el.setAttribute('content', meta.title) })
    .on('meta[property="og:description"]', { element: (el) => el.setAttribute('content', meta.description) })
    .on('link[rel="canonical"]', { element: (el) => el.setAttribute('href', `${url.origin}/resultado/${n ? `${dados.concurso}/` : ''}`) })
    .on('h1 .h1-extracao', { element: (el) => el.setInnerContent(` ${dados.concurso}`) })
    .on('#resultado', { element: (el) => { el.setAttribute('data-ssr', '1'); el.setInnerContent(renderResultado(dados), { html: true }); } })
    .on('#analise', { element: (el) => { el.setAttribute('data-ssr', '1'); el.setInnerContent(renderAnalise(dados, hist), { html: true }); } })
    .on('#navegar', {
      element: (el) => el.setInnerContent(
        `${dados.concurso > 1 ? `<a href="/resultado/${dados.concurso - 1}/">← Extração ${dados.concurso - 1}</a>` : ''}${!dados.ultimo ? `<a href="/resultado/${dados.concurso + 1}/">Extração ${dados.concurso + 1} →</a>` : ''}`,
        { html: true },
      ),
    });
  // Extração antiga: o conteúdo repete o formato da página principal. Fica fora do Google e sem anúncio.
  if (n) rw = semAnuncio(rw.on('meta[name="robots"]', { element: (el) => el.setAttribute('content', 'noindex,follow') }));
  return comCabecalhos(rw.transform(template), n && !dados.ultimo ? 'public, max-age=86400' : dados.desatualizado ? 'no-store' : 'public, max-age=60');
}

// v1.1.0 — endereço para onde redirecionar, ou null se o pedido já está no domínio certo (ou é um endereço de teste,
// como *.workers.dev e localhost, que continuam funcionando sem redirecionar).
export function redirecionarPara(urlTexto, site = SITE) {
  const url = new URL(urlTexto);
  const principal = new URL(site.url).hostname;
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  const semWww = host.replace(/^www\./, '');
  const nossos = [principal, ...(site.dominiosRedirecionados || [])];
  if (host === principal || !nossos.includes(semWww)) return null;
  return `https://${principal}${url.pathname}${url.search}`;
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const destino = redirecionarPara(req.url);
    if (destino) return Response.redirect(destino, 301);
    if (url.pathname.startsWith('/api/')) return api(url, env, ctx);
    if (url.pathname === '/') return home(req, env, ctx);
    if (url.pathname === '/resultado' || url.pathname.startsWith('/resultado/')) return paginaResultado(req, url, env, ctx);
    return env.ASSETS.fetch(req);
  },
};
