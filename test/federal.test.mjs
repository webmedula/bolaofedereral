import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bilhete, normalizar, conferir, proximasExtracoes, renderAnalise, renderResultado, compactar } from '../assets/js/federal.js';
import { fixture } from './mock-caixa.mjs';
import { anuncio, adsTxt } from '../scripts/anuncios.mjs';
import { versionarImportsTexto } from '../scripts/versionar.mjs';

const R = { concurso: 6121, data: '29/11/2026', bilhetes: ['38270', '04512', '91370', '55555', '12345'], premios: [500000, 40000, 30000, 20000, 17339], proximo: { concurso: 6122, data: '' } };
const tipos = (n) => conferir(n, R).map((a) => a.tipo);

test('bilhete: 5 algarismos, corta o zero extra da CAIXA', () => {
  assert.equal(bilhete('064383'), '64383');
  assert.equal(bilhete('4512'), '04512');
  assert.equal(bilhete('04.512'), '04512');
  assert.equal(bilhete(''), '');
});

test('normalizar o JSON da CAIXA', () => {
  const d = normalizar(fixture(6121));
  assert.equal(d.concurso, 6121);
  assert.equal(d.bilhetes.length, 5);
  assert.ok(d.bilhetes.every((b) => /^\d{5}$/.test(b)));
  assert.deepEqual(d.premios, [500000, 40000, 30000, 20000, 17339]);
  assert.throws(() => normalizar({}));
});

test('conferir: prêmios principais', () => {
  assert.deepEqual(conferir('38270', R).map((a) => a.titulo), ['1º prêmio']);
  assert.equal(conferir('4512', R)[0].titulo, '2º prêmio');
  assert.equal(conferir('04512', R)[0].valor, 40000);
});

test('conferir: aproximação do 1º prêmio, com a volta 99999 → 00000', () => {
  assert.deepEqual(tipos('38269'), ['aproximacao']);
  assert.ok(tipos('38271').includes('aproximacao'));
  const r2 = { ...R, bilhetes: ['99999', ...R.bilhetes.slice(1)] };
  assert.equal(conferir('00000', r2)[0].tipo, 'aproximacao');
});

test('conferir: milhar, centena, dezena (só a mais longa) e unidade', () => {
  assert.deepEqual(tipos('18270'), ['milhar', 'unidade']);
  assert.deepEqual(tipos('55270'), ['centena', 'unidade']);
  assert.deepEqual(tipos('00045'), ['dezena']); // 12345 (5º prêmio) termina em 45
  assert.deepEqual(tipos('77770'), ['dezena', 'unidade']); // 38270 e 91370 terminam em 70
  assert.deepEqual(tipos('00001'), []);
  assert.deepEqual(tipos('11110'), ['unidade']);
});

test('calendário: quarta 20h e domingo 11h em Brasília', () => {
  const agora = new Date('2026-11-29T12:00:00Z'); // domingo 9h em Brasília
  const p = proximasExtracoes(agora, 3);
  assert.equal(p[0].quando.toISOString(), '2026-11-29T14:00:00.000Z');
  assert.equal(p[1].quando.toISOString(), '2026-12-02T23:00:00.000Z');
  assert.equal(p[2].quando.toISOString(), '2026-12-06T14:00:00.000Z');
  assert.match(p[1].texto, /quarta-feira, 2 de dezembro, às 20h/);
});

test('análise: finais, leitura e comparação com o histórico', () => {
  const hist = Array.from({ length: 12 }, (_, i) => compactar(normalizar(fixture(6120 - i))));
  const html = renderAnalise(R, hist);
  assert.match(html, /Finais premiados da extração 6.121/);
  assert.match(html, /38269 e 38271/);
  assert.match(html, /terminado em <strong>0<\/strong>/);
  assert.match(html, /Comparação com as extrações anteriores/);
  assert.doesNotMatch(renderAnalise(R, []), /Comparação/);
  assert.match(renderResultado(R), /38270/);
});

test('anúncios: sem chave não aparece nada; com chave vira iframe isolado', () => {
  assert.equal(anuncio({ adsterra: { banners: {} } }, 'topo'), '');
  const site = { adsterra: { script: 'https://bicea.org/22/{key}', banners: { '728x90': 'a'.repeat(32), '300x250': 'b'.repeat(32) }, adsTxt: ['linha1'] } };
  const topo = anuncio(site, 'topo');
  assert.match(topo, /<iframe class="ad-728x90"/);
  assert.doesNotMatch(topo, /ad-320x50/);
  assert.match(anuncio(site, 'meio'), /src=&quot;https:\/\/bicea\.org\/22\/b{32}&quot;/);
  assert.match(anuncio(site, 'meio'), /data-cfasync=&quot;false&quot;/);
  assert.match(anuncio({ adsterra: { script: 'javascript:alert(1)/{key}', banners: { '300x250': 'b'.repeat(32) } } }, 'meio'), /bicea\.org\/22\//);
  assert.equal(anuncio({ adsterra: { banners: { '300x250': 'x"><script>' } } }, 'meio'), '');
  assert.equal(adsTxt(site), 'linha1\n');
});

test('build versiona imports', () => {
  assert.equal(versionarImportsTexto("import { a } from './federal.js';", '1.0.0'), "import { a } from './federal.js?v=1.0.0';");
});

test('v1.1.0: bolaofedereral e www redirecionam para bolaofederal.com.br', async () => {
  const { redirecionarPara } = await import('../worker/index.js');
  assert.equal(redirecionarPara('https://bolaofedereral.com.br/resultado/6120/?x=1'), 'https://bolaofederal.com.br/resultado/6120/?x=1');
  assert.equal(redirecionarPara('https://www.bolaofedereral.com.br/'), 'https://bolaofederal.com.br/');
  assert.equal(redirecionarPara('https://www.bolaofederal.com.br/guia/'), 'https://bolaofederal.com.br/guia/');
  assert.equal(redirecionarPara('https://bolaofederal.com.br/conferir/'), null);
  assert.equal(redirecionarPara('https://bolaofedereral.webmedula.workers.dev/'), null);
  assert.equal(redirecionarPara('http://127.0.0.1:8787/'), null);
});
