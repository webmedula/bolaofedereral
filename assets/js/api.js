// Bolão Federal v1.0.0 — busca o resultado no Worker (/api/resultado[/n])
export async function buscarResultado(concurso) {
  const r = await fetch(`/api/resultado${concurso ? `/${concurso}` : ''}`);
  const d = await r.json().catch(() => null);
  if (!r.ok || !d || d.erro) throw new Error(d?.erro || 'Resultado indisponível');
  return d;
}
export const erroHtml = (msg = 'Não conseguimos falar com a CAIXA agora.') =>
  `<p class="aviso">${msg} <button type="button" class="btn btn-sec btn-peq" onclick="location.reload()">Tentar de novo</button></p>`;
