// Bolão Federal v1.0.0 — dados, conferência e textos da Loteria Federal (usado no Worker, no build e no navegador)

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const brl = (v) =>
  typeof v === 'number' && !Number.isNaN(v) && v > 0
    ? v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: v % 1 ? 2 : 0 })
    : '—';

export const fmtInt = (n) => (typeof n === 'number' ? n.toLocaleString('pt-BR') : '—');

export const ORDINAL = ['1º', '2º', '3º', '4º', '5º'];

// O bilhete da Federal tem 5 algarismos (00000 a 99999). A API da CAIXA às vezes manda com um zero a mais à esquerda.
export function bilhete(v) {
  const s = String(v ?? '').replace(/\D/g, '');
  if (!s) return '';
  return s.slice(-5).padStart(5, '0');
}

/** Converte o JSON da API da CAIXA (/portaldeloterias/api/federal[/n]) num formato estável. */
export function normalizar(raw) {
  if (!raw || typeof raw !== 'object' || !raw.numero) throw new Error('Resposta inválida da CAIXA');
  const bilhetes = (raw.listaDezenas || []).map(bilhete).filter(Boolean).slice(0, 5);
  if (bilhetes.length < 5) throw new Error('Resultado incompleto');
  const rateio = raw.listaRateioPremio || [];
  return {
    concurso: raw.numero,
    data: raw.dataApuracao || '',
    bilhetes,
    premios: bilhetes.map((_, i) => {
      const p = rateio.find((r) => r.faixa === i + 1) || rateio[i] || {};
      return typeof p.valorPremio === 'number' ? p.valorPremio : null;
    }),
    local: [raw.localSorteio, raw.nomeMunicipioUFSorteio].filter(Boolean).join(' — '),
    ultimo: raw.ultimoConcurso !== false,
    proximo: { concurso: raw.numeroConcursoProximo || raw.numero + 1, data: raw.dataProximoConcurso || '' },
  };
}

// Forma curta para o histórico guardado em cache: { c, d, b }
export const compactar = (r) => ({ c: r.concurso, d: r.data, b: r.bilhetes });

// ---------- conferência ----------
// Critérios divulgados pela CAIXA para a Federal: os 5 prêmios principais; aproximação (número logo antes ou logo
// depois do 1º prêmio); milhar, centena e dezena dos prêmios principais; e a unidade (último algarismo) do 1º prêmio,
// que devolve o valor pago. O valor de cada prêmio secundário vem no verso do bilhete e no resultado oficial.
const vizinho = (b, passo) => String((parseInt(b, 10) + passo + 100000) % 100000).padStart(5, '0');

export function conferir(numero, r) {
  const b = bilhete(numero);
  if (!b || !r?.bilhetes?.length) return [];
  const achados = [];
  r.bilhetes.forEach((p, i) => {
    if (b === p) achados.push({ tipo: 'principal', peso: 100 - i, titulo: `${ORDINAL[i]} prêmio`, detalhe: `Seu bilhete é exatamente o ${ORDINAL[i]} prêmio.`, valor: r.premios?.[i] ?? null });
  });
  const p1 = r.bilhetes[0];
  if (b === vizinho(p1, -1) || b === vizinho(p1, 1)) {
    achados.push({ tipo: 'aproximacao', peso: 60, titulo: 'Aproximação do 1º prêmio', detalhe: `Seu número vem logo ${b === vizinho(p1, -1) ? 'antes' : 'depois'} do 1º prêmio (${p1}).` });
  }
  if (!achados.some((a) => a.tipo === 'principal')) {
    for (const [tam, nome, peso] of [[4, 'Milhar', 50], [3, 'Centena', 40], [2, 'Dezena', 30]]) {
      const iguais = r.bilhetes.map((p, i) => (p.slice(-tam) === b.slice(-tam) ? i : -1)).filter((i) => i >= 0);
      if (iguais.length) {
        achados.push({
          tipo: nome.toLowerCase(), peso,
          titulo: `${nome} (${b.slice(-tam)})`,
          detalhe: `Os ${tam} últimos algarismos são iguais aos do ${iguais.map((i) => ORDINAL[i]).join(' e do ')} prêmio.`,
        });
        break; // mostra só a coincidência mais longa
      }
    }
  }
  if (b !== p1 && b.slice(-1) === p1.slice(-1)) {
    achados.push({ tipo: 'unidade', peso: 10, titulo: `Unidade do 1º prêmio (final ${p1.slice(-1)})`, detalhe: 'O último algarismo é igual ao do 1º prêmio. Esse prêmio devolve o valor que você pagou pela fração ou bilhete.' });
  }
  return achados.sort((a, b2) => b2.peso - a.peso);
}

// ---------- calendário ----------
// Extrações regulares (conferido em nov/2026): quarta-feira às 20h e domingo às 11h, horário de Brasília (UTC−3,
// sem horário de verão). Há extrações especiais (ex.: Natal) com data própria; a data oficial da próxima vem da CAIXA.
export const EXTRACOES = [
  { dia: 3, hora: 20, nome: 'Quarta-feira, 20h' },
  { dia: 0, hora: 11, nome: 'Domingo, 11h' },
];
export const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const BR = -3 * 3600e3;

/** Próximas `qtd` extrações regulares a partir de `agora` (Date). Devolve [{ quando: Date (UTC), dia, hora, texto }]. */
export function proximasExtracoes(agora = new Date(), qtd = 6) {
  const out = [];
  const base = new Date(agora.getTime() + BR); // "relógio de Brasília" lido com getUTC*
  for (let d = 0; out.length < qtd && d < 60; d++) {
    const dia = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate() + d));
    for (const e of EXTRACOES) {
      if (dia.getUTCDay() !== e.dia) continue;
      const quando = new Date(dia.getTime() + e.hora * 3600e3 - BR);
      if (quando > agora) out.push({ quando, dia: dia.getUTCDay(), hora: e.hora, texto: `${DIAS[dia.getUTCDay()]}, ${dia.getUTCDate()} de ${MESES[dia.getUTCMonth()]}, às ${e.hora}h` });
    }
  }
  return out.sort((a, b) => a.quando - b.quando).slice(0, qtd);
}

// ---------- página de resultado ----------
export function renderResultado(r) {
  const linhas = r.bilhetes
    .map((b, i) => `<tr${i === 0 ? ' class="destaque"' : ''}><td>${ORDINAL[i]} prêmio</td><td class="bilhete">${esc(b)}</td><td>${brl(r.premios[i])}</td></tr>`)
    .join('');
  return `<p class="res-meta">Extração <strong>${fmtInt(r.concurso)}</strong> · ${esc(r.data)}${r.local ? ` · ${esc(r.local)}` : ''}</p>
<div class="primeiro"><span>1º prêmio</span><strong class="bilhete-grande">${esc(r.bilhetes[0])}</strong>${r.premios[0] ? `<em>${brl(r.premios[0])}</em>` : ''}</div>
<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Prêmio</th><th>Bilhete</th><th>Valor (bilhete inteiro)</th></tr></thead><tbody>${linhas}</tbody></table></div>
${r.desatualizado ? '<p class="aviso">Não conseguimos confirmar agora se já saiu uma extração mais nova. Este é o último resultado que recebemos da CAIXA.</p>' : ''}
<p class="muted small">Valores para o bilhete inteiro (10 frações). Quem tem uma fração recebe um décimo. Próxima extração: ${r.proximo.data ? esc(r.proximo.data) : 'confira o calendário'} (nº ${fmtInt(r.proximo.concurso)}).</p>`;
}

export function renderCard(r) {
  return `<div class="card-ultimo">
  <p class="muted">Extração ${fmtInt(r.concurso)} · ${esc(r.data)}</p>
  <ol class="lista-bilhetes">${r.bilhetes.map((b, i) => `<li><span>${ORDINAL[i]}</span><strong>${esc(b)}</strong><em>${brl(r.premios[i])}</em></li>`).join('')}</ol>
  <a class="btn" href="/resultado/">Ver análise completa</a>
</div>`;
}

export function seo(r) {
  return {
    title: `Resultado da Loteria Federal ${r.concurso} (${r.data}) — 1º prêmio ${r.bilhetes[0]}`,
    description: `Bilhetes premiados da extração ${r.concurso} da Loteria Federal, de ${r.data}: 1º prêmio ${r.bilhetes[0]}, 2º ${r.bilhetes[1]}, 3º ${r.bilhetes[2]}. Finais premiados, aproximação e como conferir seu bilhete.`,
  };
}

// ---------- análise da extração (texto próprio, gerado a partir dos números) ----------
const contar = (arr) => arr.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
const lista = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);

/**
 * hist: extrações anteriores no formato compacto { c, d, b } (as que estiverem em cache; pode ser []).
 * Devolve HTML com: finais premiados (o que todo mundo procura), leitura dos números e comparação com extrações recentes.
 */
export function renderAnalise(r, hist = []) {
  const [p1] = r.bilhetes;
  const ant = vizinho(p1, -1);
  const pos = vizinho(p1, 1);
  const milhares = r.bilhetes.map((b) => b.slice(-4));
  const centenas = r.bilhetes.map((b) => b.slice(-3));
  const dezenas = r.bilhetes.map((b) => b.slice(-2));

  const finais = `<h2>Finais premiados da extração ${fmtInt(r.concurso)}</h2>
<p>Além dos cinco bilhetes principais, a Federal paga prêmios menores por coincidência no final do número. Pelos números desta extração, confira se o seu bilhete termina assim:</p>
<div class="tabela-rolagem"><table class="tabela finais"><thead><tr><th>Prêmio</th><th>Milhar</th><th>Centena</th><th>Dezena</th></tr></thead><tbody>${r.bilhetes
    .map((b, i) => `<tr><td>${ORDINAL[i]}</td><td>${milhares[i]}</td><td>${centenas[i]}</td><td>${dezenas[i]}</td></tr>`)
    .join('')}</tbody></table></div>
<ul class="lista-finais">
  <li><strong>Aproximação:</strong> bilhetes ${ant} e ${pos} (logo antes e logo depois do 1º prêmio).</li>
  <li><strong>Unidade:</strong> todo bilhete terminado em <strong>${p1.slice(-1)}</strong> recebe de volta o valor pago.</li>
</ul>
<p class="muted small">O valor de cada prêmio secundário vem impresso no verso do bilhete e no resultado oficial da CAIXA. Tem um bilhete em mãos? Use o <a href="/conferir/?concurso=${r.concurso}">conferidor</a>.</p>`;

  // leitura dos números
  const digitos = r.bilhetes.join('').split('');
  const freq = contar(digitos);
  const max = Math.max(...freq.values());
  const maisVistos = [...freq].filter(([, n]) => n === max).map(([d]) => d).sort();
  const ausentes = '0123456789'.split('').filter((d) => !freq.has(d));
  const pares = r.bilhetes.filter((b) => +b % 2 === 0).length;
  const ordenados = [...r.bilhetes].sort();
  const faixas = contar(r.bilhetes.map((b) => b[0]));
  const faixaRep = [...faixas].filter(([, n]) => n > 1).map(([f]) => `${f}0.000 a ${f}9.999`);
  const unidadesRep = [...contar(r.bilhetes.map((b) => b.slice(-1)))].filter(([, n]) => n > 1).map(([u]) => u);
  const total = r.premios.reduce((s, v) => s + (v || 0), 0);
  const frases = [];
  frases.push(`Os cinco bilhetes somam 25 algarismos. O mais repetido foi ${maisVistos.length > 1 ? `um empate entre ${lista(maisVistos)}, com ${max} aparições cada` : `o ${maisVistos[0]}, com ${max} aparições`}${ausentes.length ? `, e ${ausentes.length === 1 ? `o ${ausentes[0]} não apareceu em nenhum bilhete` : `${lista(ausentes)} não apareceram em nenhum bilhete`}` : ', e todos os algarismos de 0 a 9 apareceram pelo menos uma vez'}.`);
  frases.push(`${pares === 0 ? 'Nenhum bilhete é par' : pares === 5 ? 'Todos os bilhetes são pares' : `${pares} ${pares === 1 ? 'bilhete é par' : 'bilhetes são pares'} e ${5 - pares} ${5 - pares === 1 ? 'é ímpar' : 'são ímpares'}`}. O menor número premiado foi ${ordenados[0]} e o maior, ${ordenados[4]}.`);
  frases.push(faixaRep.length ? `Mais de um bilhete saiu na mesma faixa (${lista(faixaRep)}), o que acontece com frequência: com 5 bilhetes e 10 faixas, a chance de pelo menos uma repetição passa de 69%.` : 'Cada bilhete saiu numa faixa diferente de dezena de milhar (o primeiro algarismo não se repetiu), o que acontece em cerca de 30% das extrações.');
  if (unidadesRep.length) frases.push(`O final ${lista(unidadesRep)} aparece em mais de um bilhete premiado.`);
  if (total) frases.push(`Somados, os cinco prêmios principais pagam ${brl(total)} por bilhete inteiro, e o 1º prêmio responde por ${Math.round((r.premios[0] / total) * 100)}% desse total.`);
  const leitura = `<h2>O que os números desta extração mostram</h2>${frases.map((f) => `<p>${f}</p>`).join('')}`;

  // comparação com extrações recentes
  const antes = hist.filter((h) => h.c < r.concurso).sort((a, b) => b.c - a.c);
  let recentes = '';
  if (antes.length >= 3) {
    const u = p1.slice(-1);
    const ultimaU = antes.find((h) => h.b[0].slice(-1) === u);
    const dz = p1.slice(-2);
    const ultimaDz = antes.find((h) => h.b.some((b) => b.slice(-2) === dz));
    const contU = contar(antes.slice(0, 20).map((h) => h.b[0].slice(-1)));
    const frio = '0123456789'.split('').filter((d) => !contU.has(d));
    const p = [];
    p.push(ultimaU
      ? `A unidade ${u} no 1º prêmio ${ultimaU.c === r.concurso - 1 ? 'repetiu a da extração anterior' : `não aparecia desde a extração ${fmtInt(ultimaU.c)} (${esc(ultimaU.d)}), ${r.concurso - ultimaU.c} extrações atrás`}.`
      : `A unidade ${u} não tinha saído no 1º prêmio em nenhuma das ${antes.length} extrações anteriores que acompanhamos.`);
    p.push(ultimaDz
      ? `A dezena ${dz} do 1º prêmio já tinha aparecido entre os cinco bilhetes na extração ${fmtInt(ultimaDz.c)}.`
      : `A dezena ${dz} não tinha aparecido em nenhum dos bilhetes premiados das ${antes.length} extrações anteriores.`);
    if (frio.length && antes.length >= 10) p.push(`Nas últimas ${Math.min(20, antes.length)} extrações, ${frio.length === 1 ? `o final ${frio[0]} não saiu` : `os finais ${lista(frio)} não saíram`} nenhuma vez no 1º prêmio.`);
    p.push('Isso é só curiosidade: cada extração é independente, e nenhum final "está para sair". Todos os 100 mil números têm a mesma chance em cada sorteio.');
    recentes = `<h2>Comparação com as extrações anteriores</h2>${p.map((f) => `<p>${f}</p>`).join('')}`;
  }
  return finais + leitura + recentes;
}
