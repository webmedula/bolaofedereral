// Bolão Federal v1.0.0 — conferidor de bilhete (roda no navegador; o número não sai do aparelho)
import { buscarResultado } from './api.js';
import { conferir, bilhete, brl, esc, fmtInt, ORDINAL } from './federal.js';

const form = document.getElementById('conferidor');
const saida = document.getElementById('saida');
const campoB = document.getElementById('c-bilhete');
const campoC = document.getElementById('c-concurso');
const cache = new Map();

async function resultado(n) {
  const chave = n || 'ultimo';
  if (!cache.has(chave)) cache.set(chave, buscarResultado(n).catch((e) => { cache.delete(chave); throw e; }));
  return cache.get(chave);
}

function mostrar(num, r) {
  const b = bilhete(num);
  const achados = conferir(b, r);
  const cab = `<p class="muted">Bilhete <strong class="bilhete">${esc(b)}</strong> na extração ${fmtInt(r.concurso)} (${esc(r.data)})</p>`;
  const tabela = `<details class="mini-res"><summary>Ver os 5 bilhetes sorteados</summary><ol class="lista-bilhetes">${r.bilhetes.map((x, i) => `<li><span>${ORDINAL[i]}</span><strong>${esc(x)}</strong><em>${brl(r.premios[i])}</em></li>`).join('')}</ol></details>`;
  if (!achados.length) {
    saida.innerHTML = `<div class="veredito nao">${cab}<h2>Não foi premiado nesta extração</h2><p>O número não coincide com nenhum prêmio principal, nem com a aproximação, os finais ou a unidade do 1º prêmio (final ${esc(r.bilhetes[0].slice(-1))}).</p>${tabela}</div>`;
    return;
  }
  const principal = achados[0];
  saida.innerHTML = `<div class="veredito sim">${cab}<h2>${principal.tipo === 'principal' ? 'Parabéns! ' : ''}Seu bilhete foi premiado</h2>
<ul class="achados">${achados.map((a) => `<li><strong>${esc(a.titulo)}</strong>${a.valor ? ` · ${brl(a.valor)} (bilhete inteiro)` : ''}<br><span>${esc(a.detalhe)}</span></li>`).join('')}</ul>
<p class="small">Confira o valor de cada prêmio no verso do bilhete e confirme numa lotérica. O prazo para receber é de 90 dias após o sorteio. <a href="/guia/como-receber-premio-da-federal/">Como receber</a>.</p>${tabela}</div>`;
}

async function enviar(e) {
  e?.preventDefault();
  const num = campoB.value.replace(/\D/g, '');
  const n = campoC.value.replace(/\D/g, '');
  if (!num) { campoB.focus(); return; }
  saida.innerHTML = '<p class="carregando">Conferindo…</p>';
  try {
    mostrar(num, await resultado(n ? parseInt(n, 10) : null));
    const url = new URL(location.href);
    url.searchParams.set('bilhete', bilhete(num));
    if (n) url.searchParams.set('concurso', n); else url.searchParams.delete('concurso');
    history.replaceState(null, '', url);
  } catch {
    saida.innerHTML = `<p class="aviso">Não encontramos ${n ? `a extração ${esc(n)}` : 'o último resultado'} agora. Confira o número da extração no bilhete e tente de novo.</p>`;
  }
}

if (form) {
  form.addEventListener('submit', enviar);
  const q = new URLSearchParams(location.search);
  if (q.get('concurso')) campoC.value = q.get('concurso').replace(/\D/g, '');
  if (q.get('bilhete')) { campoB.value = q.get('bilhete').replace(/\D/g, ''); enviar(); }
}
