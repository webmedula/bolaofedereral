// Bolão Federal v1.3.0 — página da Federal de Natal: resultado da edição anterior (ao vivo da CAIXA) e contagem regressiva
import { buscarResultado, erroHtml } from './api.js';
import { renderResultado } from './federal.js';

const ant = document.getElementById('natal-anterior');
if (ant) {
  buscarResultado(ant.dataset.concurso)
    .then((d) => {
      // a frase "Próxima extração" do resultado não faz sentido para uma extração antiga
      ant.innerHTML = renderResultado({ ...d, desatualizado: false }).replace(/<p class="muted small">[^]*?<\/p>\s*$/, '<p class="muted small">Valores para o bilhete inteiro (10 frações). Quem tinha uma fração recebia um décimo.</p>');
    })
    .catch(() => { ant.innerHTML = erroHtml('Não conseguimos carregar esse resultado da CAIXA agora.'); });
}

const cont = document.getElementById('contagem');
if (cont && cont.dataset.quando) {
  const alvo = new Date(cont.dataset.quando);
  const tick = () => {
    const ms = alvo - Date.now();
    if (Number.isNaN(ms)) return;
    if (ms <= 0) { cont.innerHTML = 'O sorteio já aconteceu. <a href="/resultado/">Veja o resultado</a>.'; return; }
    const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4);
    cont.textContent = `Faltam ${d ? `${d} dia${d > 1 ? 's' : ''}, ` : ''}${h}h ${String(m).padStart(2, '0')}min para o sorteio`;
    setTimeout(tick, 30000);
  };
  tick();
}
