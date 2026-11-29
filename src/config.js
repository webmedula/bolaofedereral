// Bolão Federal — configurações do site. Edite aqui e rode `npm run build` (o deploy no Cloudflare faz isso sozinho).

export const SITE = {
  nome: 'Bolão Federal',
  // v1.1.0: endereço principal é bolaofederal.com.br (grafia correta). Tudo que for gerado (links, sitemap, canonical)
  // usa este endereço.
  url: 'https://bolaofederal.com.br',
  // Domínios que redirecionam (301) para o principal, com o mesmo caminho. O www de todos também redireciona.
  // Cada um precisa estar ligado ao Worker em Settings > Domains & Routes > Custom domain.
  dominiosRedirecionados: ['bolaofedereral.com.br'],
  versao: '1.1.0',
  slogan: 'Resultado da Loteria Federal, conferidor de bilhete e tudo sobre bolões, em linguagem simples.',
  // E-mail de contato. Precisa receber mensagens de verdade: no Cloudflare, Email > Email Routing,
  // encaminhe contato@bolaofederal.com.br para a sua caixa pessoal.
  email: 'contato@bolaofederal.com.br',

  // ---------- Anúncios (Adsterra, só banners) ----------
  // No painel da Adsterra: Websites > Add website > depois "Add ad unit" do tipo Banner, um para cada tamanho abaixo.
  // Em "Get code", a Adsterra mostra algo assim:
  //   atOptions = { 'key' : 'abc123...', 'format' : 'iframe', 'height' : 90, 'width' : 728, 'params' : {} };
  //   <script src="//www.highperformanceformat.com/abc123.../invoke.js"></script>
  // Cole aqui só a `key` de cada tamanho. Se o endereço do script for outro domínio, troque `dominio`.
  // Vazio = o espaço não aparece (nada de caixa vazia na página).
  // Regra: só banners. Nada de Popunder, Social Bar ou Direct Link (atrapalham o visitante e o Google).
  adsterra: {
    dominio: 'www.highperformanceformat.com',
    banners: {
      '728x90': '', // topo das páginas, no computador
      '320x50': '', // topo das páginas, no celular
      '300x250': '', // no meio do conteúdo (resultado e artigos)
    },
    // Linhas que a Adsterra pedir para o arquivo /ads.txt (se pedir). Uma por item.
    adsTxt: [],
  },

  googleAnalyticsId: '', // ex.: G-XXXXXXXXXX (opcional)

  // Site irmão (links no rodapé)
  irmao: { nome: 'Pimba', url: 'https://pimba.com.br', texto: 'resultados de todas as loterias da CAIXA' },
};
