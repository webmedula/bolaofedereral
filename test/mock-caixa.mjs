// Bolão Federal — API falsa da CAIXA para testar sem internet: npm run mock  → http://127.0.0.1:8788/api/federal[/n]
import { createServer } from 'node:http';

export const ULTIMO = 6121;
function rng(seed) { let s = seed % 2147483647; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

export function fixture(numero) {
  const r = rng(numero * 7919);
  const bilhetes = Array.from({ length: 5 }, () => String(Math.floor(r() * 100000)).padStart(6, '0')); // a CAIXA manda com 6 casas
  return {
    numero, dataApuracao: '29/11/2026', dataProximoConcurso: '02/12/2026', numeroConcursoProximo: numero + 1,
    ultimoConcurso: numero === ULTIMO, localSorteio: 'ESPAÇO DA SORTE', nomeMunicipioUFSorteio: 'SÃO PAULO, SP',
    listaDezenas: bilhetes,
    listaRateioPremio: [500000, 40000, 30000, 20000, 17339].map((v, i) => ({ faixa: i + 1, descricaoFaixa: `${i + 1}º Prêmio`, numeroDeGanhadores: 1, valorPremio: v })),
  };
}

if (process.argv[1]?.endsWith('mock-caixa.mjs')) {
  createServer((req, res) => {
    const [, lot, n] = req.url.split('?')[0].split('/').filter(Boolean);
    const numero = n ? parseInt(n, 10) : ULTIMO;
    const data = lot === 'federal' && numero > 0 && numero <= ULTIMO ? fixture(numero) : null;
    res.writeHead(data ? 200 : 404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data || { erro: 'não encontrado' }));
  }).listen(8788, () => console.log('Mock da CAIXA em http://127.0.0.1:8788/api'));
}
