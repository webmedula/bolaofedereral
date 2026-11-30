// Bolão Federal — configurações do site. Edite aqui e rode `npm run build` (o deploy no Cloudflare faz isso sozinho).

export const SITE = {
  nome: 'Bolão Federal',
  // v1.1.0: endereço principal é bolaofederal.com.br (grafia correta). Tudo que for gerado (links, sitemap, canonical)
  // usa este endereço.
  url: 'https://bolaofederal.com.br',
  // Domínios que redirecionam (301) para o principal, com o mesmo caminho. O www de todos também redireciona.
  // Cada um precisa estar ligado ao Worker em Settings > Domains & Routes > Custom domain.
  dominiosRedirecionados: ['bolaofedereral.com.br'],
  versao: '1.3.0',
  slogan: 'Resultado da Loteria Federal, conferidor de bilhete e tudo sobre bolões, em linguagem simples.',
  // E-mail de contato. Precisa receber mensagens de verdade: no Cloudflare, Email > Email Routing,
  // encaminhe contato@bolaofederal.com.br para a sua caixa pessoal.
  email: 'contato@bolaofederal.com.br',

  // ---------- Anúncios (Adsterra, só banners) ----------
  // No painel da Adsterra: Websites > Add website > depois "Add ad unit" do tipo Banner, um para cada tamanho abaixo.
  // Em "Get code", a Adsterra mostra algo assim:
  //   atOptions = { 'key' : 'abc123...', 'format' : 'iframe', 'height' : 90, 'width' : 728, 'params' : {} };
  //   <script data-cfasync="false" src="https://bicea.org/22/abc123..."></script>
  // Cole aqui só a `key` de cada tamanho. Se a Adsterra mudar o endereço do script, troque `script`
  // ({key} é trocado pela chave de cada banner).
  // Vazio = o espaço não aparece (nada de caixa vazia na página).
  // Regra: só banners. Nada de Popunder, Social Bar ou Direct Link (atrapalham o visitante e o Google).
  adsterra: {
    script: 'https://bicea.org/22/{key}', // v1.2.0: endereço do código "IFRAME SYNC" da conta (29/11/2026)
    banners: {
      '728x90': '6967207ca1946cc9d672925b2fedbd32', // topo das páginas, no computador (728x90_1)
      '320x50': '0e81ba5c52325e9ccd6ff13c6f213fbd', // topo das páginas, no celular (320x50_1)
      '300x250': 'eab9d020d485f8b3850f0b8347023b4f', // no meio do conteúdo: resultado, artigos e bolões (300x250_1)
    },
    // Linhas que a Adsterra pedir para o arquivo /ads.txt (se pedir). Uma por item.
    adsTxt: [],
  },

  // ---------- Federal de Natal (página /federal-de-natal/, v1.3.0) ----------
  // Preencha quando a CAIXA divulgar a extração especial do ano (portal Loterias CAIXA ou bilhete impresso).
  // Campo vazio/null = a página mostra "a CAIXA ainda não divulgou" naquele item. Nunca preencha com estimativa.
  natal: {
    ano: 2026,
    concurso: null, // ex.: 6145
    data: '', // AAAA-MM-DD, ex.: '2026-12-23'
    hora: '', // ex.: '20h'
    precoInteiro: null, // em reais, ex.: 100
    precoFracao: null, // ex.: 10
    premio1: null, // 1º prêmio do bilhete inteiro, ex.: 1350000
    premioTotal: null, // soma de todos os prêmios divulgada pela CAIXA
    fonte: '', // de onde veio (ex.: 'Loterias CAIXA, 10/12/2026')
    // Edição anterior: dados divulgados pela CAIXA à imprensa em 11/12/2025 (bnldata.com.br, Diário do Pará).
    // O resultado em si é buscado ao vivo na API da CAIXA pelo número do concurso.
    anterior: { ano: 2025, concurso: 6029, data: '2025-12-27', dia: 'sábado', precoInteiro: 100, precoFracao: 10, premioTotal: '6,9 milhões', local: 'Espaço da Sorte, Avenida Paulista, em São Paulo' },
  },

  googleAnalyticsId: '', // ex.: G-XXXXXXXXXX (opcional)

  // Site irmão (links no rodapé)
  irmao: { nome: 'Pimba', url: 'https://pimba.com.br', texto: 'resultados de todas as loterias da CAIXA' },
};
