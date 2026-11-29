// Bolão Federal v1.0.0 — página de resultado quando o servidor não conseguiu preencher (a CAIXA demorou)
import { buscarResultado, erroHtml } from './api.js';
import { renderResultado, renderAnalise } from './federal.js';

const alvo = document.getElementById('resultado');
if (alvo && !alvo.dataset.ssr) {
  const n = alvo.dataset.concurso || (location.pathname.match(/^\/resultado\/(\d+)\//) || [])[1];
  buscarResultado(n)
    .then((d) => {
      alvo.innerHTML = renderResultado(d);
      const an = document.getElementById('analise');
      if (an) an.innerHTML = renderAnalise(d, []);
      const h = document.querySelector('h1 .h1-extracao');
      if (h) h.textContent = ` ${d.concurso}`;
    })
    .catch(() => { alvo.innerHTML = erroHtml(); });
}
