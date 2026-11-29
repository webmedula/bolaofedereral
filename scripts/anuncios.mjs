// Bolão Federal v1.0.0 — espaços de anúncio da Adsterra (só banners).
// Cada banner roda dentro de um <iframe srcdoc>: o código da Adsterra usa uma variável global (atOptions), e o
// iframe isola um banner do outro e do resto da página. Sem chave configurada, o espaço não aparece.
// Regra: nada de Popunder, Social Bar, Direct Link ou anúncio que cubra a página.

const CHAVE_OK = /^[a-z0-9]{16,64}$/i;
const DOMINIO_OK = /^[a-z0-9.-]+\.[a-z]{2,}$/i;
const TAMANHOS = { '728x90': [728, 90], '320x50': [320, 50], '300x250': [300, 250] };

export function chaveDe(site, tamanho) {
  const k = String(site.adsterra?.banners?.[tamanho] || '').trim();
  return CHAVE_OK.test(k) ? k : '';
}

export const adsterraAtivo = (site) => Object.keys(TAMANHOS).some((t) => chaveDe(site, t));

function iframe(site, tamanho) {
  const chave = chaveDe(site, tamanho);
  if (!chave) return '';
  const [w, h] = TAMANHOS[tamanho];
  const dominio = DOMINIO_OK.test(site.adsterra?.dominio || '') ? site.adsterra.dominio : 'www.highperformanceformat.com';
  const codigo = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body><script>atOptions={'key':'${chave}','format':'iframe','height':${h},'width':${w},'params':{}};<\/script><script src="https://${dominio}/${chave}/invoke.js"><\/script></body></html>`;
  const srcdoc = codigo.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<iframe class="ad-${tamanho}" width="${w}" height="${h}" loading="lazy" title="Publicidade" scrolling="no" srcdoc="${srcdoc}"></iframe>`;
}

/**
 * posicao 'topo': 728x90 no computador e 320x50 no celular (o CSS mostra um ou outro).
 * posicao 'meio': 300x250 no meio do conteúdo.
 */
export function anuncio(site, posicao) {
  const partes = posicao === 'topo' ? [iframe(site, '728x90'), iframe(site, '320x50')] : [iframe(site, '300x250')];
  const html = partes.filter(Boolean).join('');
  if (!html) return '';
  return `<aside class="ad-slot ad-${posicao}" aria-label="Publicidade"><p class="ad-rotulo">Publicidade</p>${html}</aside>`;
}

export function adsTxt(site) {
  const linhas = (site.adsterra?.adsTxt || []).map((l) => String(l).trim()).filter(Boolean);
  return linhas.length ? `${linhas.join('\n')}\n` : '';
}
