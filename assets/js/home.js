// Bolão Federal v1.0.0 — home e calendário: último resultado (se não veio do servidor) e próximas extrações
import { buscarResultado, erroHtml } from './api.js';
import { renderCard, proximasExtracoes, esc } from './federal.js';

const ultimo = document.getElementById('ultimo');
if (ultimo && !ultimo.dataset.ssr) {
  buscarResultado().then((d) => { ultimo.innerHTML = renderCard(d); }).catch(() => { ultimo.innerHTML = erroHtml(); });
}

const lista = document.getElementById('proximas');
if (lista) {
  const qtd = parseInt(lista.dataset.qtd || '4', 10);
  lista.innerHTML = proximasExtracoes(new Date(), qtd)
    .map((e, i) => `<li${i === 0 ? ' class="proxima"' : ''}><span>${i === 0 ? 'Próxima' : ''}</span><strong>${esc(e.texto)}</strong></li>`)
    .join('');
}
