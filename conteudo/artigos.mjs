// Bolão Federal v1.0.0 — artigos do guia (/guia/<slug>/). Texto próprio; revisado em 29/11/2026.
// Regra editorial: nada de "método para ganhar". Números e regras conferidos com a CAIXA e com a imprensa em nov/2026;
// o que varia (preço, valor do prêmio, limite de pagamento na lotérica) é dito como aproximado e com data.

export const REVISADO = '2026-11-29';

export const ARTIGOS = [
  {
    slug: 'como-funciona-a-loteria-federal',
    titulo: 'Como funciona a Loteria Federal, explicado sem complicação',
    descricao: 'Bilhete, fração, extração, os 5 prêmios e os prêmios menores: entenda a Loteria Federal antes de comprar seu primeiro bilhete.',
    categoria: 'Básico',
    leitura: 5,
    html: `
<p>A Loteria Federal é uma das loterias mais tradicionais do Brasil e também a mais diferente das outras. Na Mega-Sena ou na Lotofácil você escolhe números num volante. Na Federal, não: você compra um <strong>bilhete já numerado</strong>, e o sorteio diz quais números ganharam.</p>
<h2>O bilhete e as frações</h2>
<p>Cada bilhete tem um número de cinco algarismos, de 00000 a 99999. Ou seja, existem 100 mil números possíveis em cada extração (é assim que a Federal chama cada sorteio). O bilhete inteiro é dividido em <strong>10 frações</strong>, e você pode comprar só uma fração ou várias.</p>
<p>A fração não muda a sua chance de ganhar. O que ela muda é <strong>quanto você recebe</strong>: com uma fração, você leva um décimo do prêmio; com o bilhete inteiro, leva o prêmio todo. Nas extrações comuns de 2026, a fração custa R$ 4 e o bilhete inteiro, R$ 40. Extrações especiais, como a de Natal, custam mais e pagam mais.</p>
<h2>Os cinco prêmios principais</h2>
<p>Em cada extração são sorteados cinco números: o 1º, o 2º, o 3º, o 4º e o 5º prêmio. O valor de cada um é fixo e vem impresso no bilhete antes do sorteio. Numa extração comum, o 1º prêmio costuma ficar em torno de R$ 500 mil para o bilhete inteiro, e os outros quatro ficam na casa das dezenas de milhares de reais. Algumas extrações do ano pagam mais de R$ 1 milhão no 1º prêmio.</p>
<p>Diferente da Mega-Sena, <strong>a Federal não acumula</strong>. Os bilhetes são impressos e vendidos antes, e o prêmio sai sempre para o número sorteado, mesmo que aquele bilhete não tenha sido vendido.</p>
<h2>Os prêmios menores</h2>
<p>É aqui que muita gente perde dinheiro sem saber. Além dos cinco números principais, a Federal paga prêmios para bilhetes que <strong>terminam igual</strong> a um número sorteado, ou que ficam colados no 1º prêmio:</p>
<ul>
<li><strong>Aproximação:</strong> o número logo antes e o logo depois do 1º prêmio.</li>
<li><strong>Milhar, centena e dezena:</strong> bilhetes cujos últimos 4, 3 ou 2 algarismos são iguais aos de um prêmio principal.</li>
<li><strong>Unidade:</strong> bilhetes que terminam no mesmo algarismo do 1º prêmio. Esse prêmio devolve o valor que você pagou.</li>
</ul>
<p>Os detalhes e as chances de cada um estão no guia <a href="/guia/como-conferir-bilhete-da-federal/">como conferir o bilhete da Federal</a>. Se quiser fazer isso agora, use o nosso <a href="/conferir/">conferidor</a>: você digita o número e ele mostra tudo o que o bilhete ganhou.</p>
<h2>Quando são os sorteios</h2>
<p>As extrações regulares acontecem duas vezes por semana, às quartas-feiras às 20h e aos domingos às 11h (horário de Brasília). Os horários e dias podem mudar em feriados e nas extrações especiais. O <a href="/calendario/">calendário</a> mostra as próximas datas.</p>
<h2>Onde comprar</h2>
<p>O bilhete da Federal é vendido nas casas lotéricas, de forma física. Até o fim de 2026, a compra on-line no portal Loterias CAIXA ainda não estava disponível para a Federal. Desconfie de sites e perfis que vendem "bilhetes da Federal" por mensagem ou Pix.</p>`,
  },
  {
    slug: 'bilhete-inteiro-ou-fracao',
    titulo: 'Bilhete inteiro ou fração: o que vale mais a pena na Federal?',
    descricao: 'A fração custa um décimo e paga um décimo. Veja quando comprar o bilhete inteiro, quando dividir com amigos e o que muda no prêmio.',
    categoria: 'Básico',
    leitura: 4,
    html: `
<p>A dúvida mais comum de quem vai pela primeira vez à lotérica para jogar na Federal é: compro uma fração ou o bilhete inteiro? A resposta curta é que <strong>a chance é a mesma</strong>. O que muda é quanto você gasta e quanto recebe.</p>
<h2>A conta é proporcional</h2>
<p>O bilhete inteiro tem 10 frações. Cada fração custa 10% do bilhete e paga 10% do prêmio. Se o 1º prêmio de uma extração é R$ 500 mil para o bilhete inteiro:</p>
<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Você tem</th><th>Paga (extração comum)</th><th>Recebe se sair o 1º prêmio</th></tr></thead><tbody>
<tr><td>1 fração</td><td>R$ 4</td><td>R$ 50 mil</td></tr>
<tr><td>5 frações</td><td>R$ 20</td><td>R$ 250 mil</td></tr>
<tr><td>Bilhete inteiro (10 frações)</td><td>R$ 40</td><td>R$ 500 mil</td></tr>
</tbody></table></div>
<p class="muted small">Valores de referência das extrações comuns de 2026, antes de impostos. O valor exato de cada prêmio vem impresso no bilhete.</p>
<h2>Duas frações do mesmo número ou de números diferentes?</h2>
<p>Com R$ 8, você pode comprar duas frações do mesmo número ou uma fração de dois números diferentes. A matemática diz:</p>
<ul>
<li><strong>Mesmo número:</strong> a chance continua 1 em 100 mil para o 1º prêmio, mas se sair, você leva o dobro.</li>
<li><strong>Números diferentes:</strong> a chance dobra (2 em 100 mil), mas cada acerto paga a metade.</li>
</ul>
<p>O valor esperado é o mesmo nos dois casos. A escolha é de gosto: prefere mais chance de um prêmio menor ou menos chance de um prêmio maior? Para os prêmios pequenos, como a unidade, números diferentes com finais diferentes aumentam a chance de pelo menos recuperar parte do valor.</p>
<h2>Quando o bilhete inteiro faz sentido</h2>
<p>O bilhete inteiro é a escolha natural para quem joga em grupo. Dez pessoas pagam R$ 4 cada, o grupo compra o bilhete inteiro, e se sair um prêmio, cada um recebe exatamente o que receberia com a sua fração. A vantagem é organizar o jogo num número só. Explicamos o passo a passo em <a href="/guia/como-fazer-bolao-da-federal/">como fazer um bolão da Federal</a>.</p>
<h2>Cuidado com a fração solta</h2>
<p>Cada fração é um papel separado, e o prêmio é pago a quem apresentar o papel. Se você dividir o bilhete com amigos, quem fica com cada fração precisa guardar a sua. Perdeu, molhou ou rasgou, perdeu o prêmio daquela parte. Veja <a href="/guia/como-guardar-o-bilhete/">como guardar o bilhete</a>.</p>`,
  },
  {
    slug: 'como-conferir-bilhete-da-federal',
    titulo: 'Como conferir o bilhete da Federal (e não jogar fora um prêmio)',
    descricao: 'Os 5 prêmios, aproximação, milhar, centena, dezena e unidade: o passo a passo para conferir o bilhete da Loteria Federal.',
    categoria: 'Conferir',
    leitura: 6,
    html: `
<p>Na Loteria Federal, muita gente olha só o 1º prêmio, vê que não bateu e joga o bilhete fora. É um erro caro: a CAIXA divulga que, a cada cinco bilhetes, um é premiado. A maioria desses prêmios é pequena, mas alguns valem bem mais do que o bilhete custou.</p>
<h2>Passo 1: confira os cinco números principais</h2>
<p>Compare o número do seu bilhete com os cinco bilhetes sorteados. Tem que ser igual nos cinco algarismos, inclusive os zeros à esquerda: o bilhete 04512 não é o mesmo que 45120. Se bater com qualquer um, você ganhou aquele prêmio.</p>
<h2>Passo 2: veja se o seu número está colado no 1º prêmio</h2>
<p>É a <strong>aproximação</strong>. Se o 1º prêmio foi 38270, os bilhetes 38269 e 38271 também são premiados. Repare que só vale para o 1º prêmio, e só para o número imediatamente antes ou depois.</p>
<h2>Passo 3: compare o final do número</h2>
<p>Olhe os últimos algarismos do seu bilhete e compare com os finais dos cinco prêmios principais:</p>
<ul>
<li><strong>Milhar:</strong> os 4 últimos algarismos iguais (ex.: bilhete 18270 com prêmio 38270).</li>
<li><strong>Centena:</strong> os 3 últimos iguais (ex.: 55270 com 38270).</li>
<li><strong>Dezena:</strong> os 2 últimos iguais (ex.: 91370 com 38270).</li>
</ul>
<p>O valor desses prêmios é bem menor que o dos principais, e vem impresso no verso do bilhete. Se o seu número bate na milhar, conta o prêmio da milhar, que é o maior dos três.</p>
<h2>Passo 4: o último algarismo</h2>
<p>Se o seu bilhete termina no mesmo algarismo do 1º prêmio, você ganhou a <strong>unidade</strong>. Esse prêmio devolve o valor que você pagou. Como há 10 finais possíveis, um em cada 10 bilhetes ganha a unidade em toda extração.</p>
<h2>Há outros prêmios?</h2>
<p>A CAIXA também paga, em algumas regras de extração, prêmios por <strong>dezena final</strong> próxima à do 1º prêmio. As regras de cada extração, incluindo os valores, ficam no verso do bilhete. Na dúvida, leve o bilhete a qualquer lotérica: o terminal confere tudo na hora, sem custo.</p>
<h2>O jeito mais rápido</h2>
<p>O nosso <a href="/conferir/">conferidor de bilhete</a> faz os quatro passos de uma vez: você digita o número, escolhe a extração e ele mostra tudo o que o bilhete ganhou e por quê. A página de <a href="/resultado/">resultado</a> também traz a tabela de finais premiados de cada extração.</p>
<h2>Não espere demais</h2>
<p>O prazo para receber é de 90 dias corridos depois do sorteio. Depois disso, o dinheiro vai para o governo e não volta. Veja <a href="/guia/como-receber-premio-da-federal/">onde e como receber o prêmio</a>.</p>`,
  },
  {
    slug: 'chances-de-ganhar-na-federal',
    titulo: 'Quais são as chances de ganhar na Loteria Federal? As contas, uma por uma',
    descricao: 'De 1 em 10 na unidade a 1 em 100 mil no 1º prêmio: as probabilidades reais da Loteria Federal, com a conta explicada.',
    categoria: 'Chances',
    leitura: 5,
    html: `
<p>A Federal tem fama de ser "a loteria em que é mais fácil ganhar alguma coisa". A fama é justa, e dá para provar com contas simples, porque o sorteio é feito sobre um conjunto fixo de 100 mil números (00000 a 99999).</p>
<h2>A tabela</h2>
<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Prêmio</th><th>Quantos números ganham</th><th>Chance por bilhete</th></tr></thead><tbody>
<tr><td>1º prêmio</td><td>1</td><td>1 em 100.000</td></tr>
<tr><td>Qualquer um dos 5 principais</td><td>5</td><td>1 em 20.000</td></tr>
<tr><td>Aproximação do 1º prêmio</td><td>2</td><td>1 em 50.000</td></tr>
<tr><td>Milhar de um dos 5 prêmios</td><td>até 45</td><td>cerca de 1 em 2.200</td></tr>
<tr><td>Centena de um dos 5 prêmios</td><td>até 450</td><td>cerca de 1 em 220</td></tr>
<tr><td>Dezena de um dos 5 prêmios</td><td>até 4.500</td><td>cerca de 1 em 22</td></tr>
<tr><td>Unidade do 1º prêmio</td><td>9.999</td><td>1 em 10</td></tr>
</tbody></table></div>
<h2>De onde vêm esses números</h2>
<p><strong>Milhar:</strong> para cada prêmio principal, existem 10 números com os mesmos 4 últimos algarismos (mudando só o primeiro). Tirando o próprio número premiado, sobram 9. Com cinco prêmios, são até 45 números, ou 45 em 100 mil.</p>
<p><strong>Centena:</strong> 100 números terminam com os mesmos 3 algarismos. Tirando os 10 que já ganham a milhar, sobram 90 por prêmio, até 450 no total.</p>
<p><strong>Dezena:</strong> 1.000 números terminam com os mesmos 2 algarismos. Tirando os 100 da centena, sobram 900 por prêmio, até 4.500 no total. Quando dois prêmios principais têm a mesma dezena final, o número de bilhetes premiados é menor, por isso escrevemos "até".</p>
<p><strong>Unidade:</strong> um décimo de todos os números termina no mesmo algarismo do 1º prêmio.</p>
<h2>Comparando com as outras loterias</h2>
<p>Ganhar o 1º prêmio da Federal (1 em 100 mil) é 500 vezes mais provável do que acertar a Mega-Sena com uma aposta simples (1 em 50 milhões). Em troca, o prêmio é menor e fixo. Escrevemos uma comparação completa em <a href="/guia/federal-ou-mega-sena/">Federal ou Mega-Sena</a>.</p>
<h2>O que não muda a chance</h2>
<ul>
<li><strong>Comprar o bilhete inteiro em vez da fração:</strong> muda o valor, não a chance.</li>
<li><strong>Escolher um final "atrasado":</strong> cada extração é independente. Um final que não sai há semanas tem exatamente a mesma chance de qualquer outro.</li>
<li><strong>Comprar na lotérica "que mais premia":</strong> lotéricas grandes vendem mais bilhetes, por isso aparecem mais nas listas de ganhadores. A chance de cada bilhete é a mesma.</li>
</ul>
<p>O que aumenta a chance é só uma coisa: ter mais números diferentes. E isso custa proporcionalmente mais. Jogue um valor que não faça falta.</p>`,
  },
  {
    slug: 'como-fazer-bolao-da-federal',
    titulo: 'Como fazer um bolão da Federal com amigos, família ou colegas de trabalho',
    descricao: 'Passo a passo para organizar um bolão da Loteria Federal com segurança: quantas pessoas, quem guarda o bilhete e como dividir o prêmio.',
    categoria: 'Bolões',
    leitura: 6,
    html: `
<p>A Federal é a loteria mais fácil de jogar em grupo, porque o bilhete já vem dividido em 10 frações iguais. Um bolão de 10 pessoas, cada uma com R$ 4, compra um bilhete inteiro de uma extração comum. Simples assim. O que dá trabalho, e briga, é a organização. Este guia é para evitar isso.</p>
<h2>1. Defina o grupo e o valor</h2>
<p>O jeito mais limpo é cada participante ficar com uma ou mais frações inteiras. Exemplos:</p>
<ul>
<li>10 pessoas × 1 fração = 1 bilhete inteiro.</li>
<li>5 pessoas × 2 frações = 1 bilhete inteiro.</li>
<li>20 pessoas × 1 fração = 2 bilhetes inteiros de números diferentes (mais chance, cada acerto rende metade por pessoa).</li>
</ul>
<p>Evite dividir uma fração entre duas pessoas: o prêmio é pago a quem apresenta o papel, e meia fração não existe.</p>
<h2>2. Escolha um organizador e anote tudo</h2>
<p>Uma pessoa recolhe o dinheiro e compra o bilhete. Antes do sorteio, ela manda no grupo:</p>
<ul>
<li>A <strong>foto da frente e do verso</strong> de cada bilhete comprado, com número e extração legíveis.</li>
<li>A <strong>lista de participantes</strong> com quantas frações cada um tem.</li>
<li>Onde os bilhetes vão ficar guardados até o sorteio.</li>
</ul>
<p>Essa mensagem vale como registro do combinado. Para valores maiores, vale um documento simples assinado por todos, dizendo quem participa e com quanto.</p>
<h2>3. Entregar as frações ou guardar tudo junto?</h2>
<p>Há dois jeitos. No primeiro, cada pessoa recebe a sua fração física. Ninguém depende de ninguém para receber, mas aumenta o risco de alguém perder o papel. No segundo, o organizador guarda o bilhete inteiro e, se ganhar, recebe e divide. É mais prático, mas exige confiança, e prêmios altos são pagos em nome de quem apresenta o bilhete, o que pode gerar imposto e burocracia para essa pessoa.</p>
<p>Para grupos de colegas de trabalho, entregar as frações é o mais seguro. Para família, guardar junto costuma funcionar.</p>
<h2>4. Confira juntos</h2>
<p>Depois da extração, mande o link do <a href="/resultado/">resultado</a> no grupo e confira cada número no <a href="/conferir/">conferidor</a>. Lembre que até a unidade conta: um bilhete inteiro que ganha a unidade devolve os R$ 40 do grupo, e dá para jogar a próxima de graça.</p>
<h2>5. Bolão oficial na lotérica</h2>
<p>Muitas lotéricas montam bolões próprios, inclusive da Federal, e vendem cotas com recibo. Nas outras loterias, como a Mega-Sena, a CAIXA vende cotas de bolões das lotéricas pelo portal e aplicativo Loterias CAIXA, com recibo individual. Leia <a href="/boloes/">como funciona o bolão oficial</a> antes de comprar de qualquer pessoa.</p>
<h2>O que nunca fazer</h2>
<ul>
<li>Pagar cota para alguém que você não conhece, por Pix, sem bilhete ou recibo.</li>
<li>Aceitar "bolão garantido" ou "bolão com números da sorte": não existe garantia na loteria.</li>
<li>Deixar o combinado só de boca.</li>
</ul>`,
  },
  {
    slug: 'como-receber-premio-da-federal',
    titulo: 'Ganhei na Federal: onde receber, prazo, documentos e imposto',
    descricao: 'Prazo de 90 dias, lotérica ou agência, documentos e imposto de renda: o que fazer quando o bilhete da Federal é premiado.',
    categoria: 'Prêmios',
    leitura: 4,
    html: `
<p>O bilhete deu prêmio. E agora? O caminho depende do valor, mas algumas regras valem para todos.</p>
<h2>Prazo: 90 dias</h2>
<p>Você tem <strong>90 dias corridos</strong> a partir da data do sorteio para receber. Depois disso, o prêmio prescreve e o dinheiro vai para o governo federal. Não deixe para a última semana: feriados e filas podem atrapalhar.</p>
<h2>Prêmios pequenos: qualquer lotérica</h2>
<p>Prêmios de valor menor, como a unidade, a dezena e muitas vezes a centena, podem ser recebidos em qualquer casa lotérica do país. O limite para pagamento na lotérica é corrigido de tempos em tempos e fica na casa dos R$ 2 mil. Basta levar o bilhete original.</p>
<h2>Prêmios maiores: agência da CAIXA</h2>
<p>Acima do limite da lotérica, o pagamento é feito em agência da CAIXA. Leve:</p>
<ul>
<li>O <strong>bilhete original</strong>, inteiro e legível (foto não vale).</li>
<li>Documento oficial com foto.</li>
<li>CPF.</li>
</ul>
<p>Para valores altos, a agência pode levar alguns dias úteis para liberar o dinheiro, que é depositado em conta. Se quiser, a CAIXA oferece atendimento reservado para grandes prêmios.</p>
<h2>Imposto de renda</h2>
<p>Prêmios de loteria acima do limite de isenção têm <strong>30% de imposto de renda retido na fonte</strong>. A retenção é feita pela própria CAIXA no pagamento, então você não precisa pagar nada à parte. O valor que você recebe já é líquido. Mesmo assim, o prêmio deve ser informado na declaração anual, na ficha de rendimentos sujeitos à tributação exclusiva.</p>
<h2>Bilhete de bolão</h2>
<p>Se o bilhete premiado é de um bolão entre amigos, quem apresenta o bilhete recebe o prêmio inteiro em seu nome e depois divide. Para prêmios altos, converse com um contador antes de transferir: a divisão bem documentada evita que a transferência seja vista como doação.</p>
<h2>Bilhete danificado</h2>
<p>A CAIXA só paga bilhete que permita conferir o número, a extração e os elementos de segurança. Bilhete rasgado ou molhado pode ser recusado. Por isso, guarde bem, como explicamos em <a href="/guia/como-guardar-o-bilhete/">como guardar o bilhete</a>.</p>`,
  },
  {
    slug: 'federal-ou-mega-sena',
    titulo: 'Federal ou Mega-Sena: qual vale mais a pena para quem joga pouco?',
    descricao: 'Chance, prêmio, preço e como cada uma funciona: uma comparação honesta entre a Loteria Federal e a Mega-Sena.',
    categoria: 'Chances',
    leitura: 4,
    html: `
<p>Federal e Mega-Sena são as duas loterias mais conhecidas da CAIXA, mas funcionam de jeitos opostos. Qual escolher depende do que você espera do jogo.</p>
<div class="tabela-rolagem"><table class="tabela"><thead><tr><th></th><th>Loteria Federal</th><th>Mega-Sena</th></tr></thead><tbody>
<tr><td>Como joga</td><td>Compra um bilhete já numerado</td><td>Escolhe de 6 a 20 números entre 1 e 60</td></tr>
<tr><td>Preço mínimo (2026)</td><td>R$ 4 (fração, extração comum)</td><td>R$ 6 (aposta simples)</td></tr>
<tr><td>Chance do prêmio principal</td><td>1 em 100 mil</td><td>1 em 50 milhões</td></tr>
<tr><td>Prêmio principal</td><td>Fixo, cerca de R$ 500 mil (bilhete inteiro)</td><td>Variável, de milhões a centenas de milhões</td></tr>
<tr><td>Acumula?</td><td>Não</td><td>Sim</td></tr>
<tr><td>Chance de ganhar algo</td><td>Cerca de 1 em 5, segundo a CAIXA</td><td>Cerca de 1 em 2.300 (quadra)</td></tr>
<tr><td>Compra on-line</td><td>Não (só lotérica)</td><td>Sim</td></tr>
</tbody></table></div>
<h2>A Federal é para quem quer "ganhar alguma coisa"</h2>
<p>Com uma chance de 1 em 10 de recuperar o valor pela unidade e de cerca de 1 em 22 de levar a dezena, a Federal entrega pequenos prêmios com frequência. E o 1º prêmio, embora não mude a vida de ninguém como uma Mega acumulada, é 500 vezes mais provável.</p>
<h2>A Mega-Sena é para quem sonha alto</h2>
<p>A chance de ganhar a sena é minúscula, mas o prêmio pode passar de R$ 100 milhões. A maioria dos apostadores nunca ganha nada, nem a quadra.</p>
<h2>E o valor esperado?</h2>
<p>Em todas as loterias, a soma de todos os prêmios é menor do que a arrecadação, porque parte do dinheiro vai para programas sociais, para a seguridade e para os custos de operação. Nenhuma loteria é investimento. Escolha pela diversão que o jogo traz e jogue só o que não faz falta.</p>
<p>Quer ver as chances de cada prêmio da Federal com a conta explicada? Leia <a href="/guia/chances-de-ganhar-na-federal/">quais são as chances de ganhar na Federal</a>.</p>`,
  },
  {
    slug: 'golpe-do-bilhete-premiado',
    titulo: 'Golpe do bilhete premiado: como funciona e como não cair',
    descricao: 'O golpe mais antigo envolvendo a Loteria Federal ainda faz vítimas, agora também pelo WhatsApp. Veja como reconhecer e se proteger.',
    categoria: 'Segurança',
    leitura: 4,
    html: `
<p>O golpe do bilhete premiado é tão antigo quanto a própria Federal, e continua funcionando porque mexe com duas coisas: a vontade de ajudar e a vontade de ganhar fácil.</p>
<h2>Como é o golpe na rua</h2>
<ol>
<li>Uma pessoa simpática, às vezes com sotaque ou jeito de quem "não é daqui", aborda a vítima com um bilhete da Federal na mão.</li>
<li>Ela diz que o bilhete foi premiado, mas que não pode receber: não tem documento, vai viajar, não sabe ler, tem medo de banco.</li>
<li>Um segundo golpista "aparece por acaso", confere o bilhete num jornal ou celular e confirma o prêmio.</li>
<li>A proposta: a vítima dá um valor em dinheiro (ou faz um Pix) e fica com o bilhete, que valeria muito mais.</li>
</ol>
<p>O bilhete é falso, adulterado ou simplesmente não foi premiado. O "resultado" mostrado foi forjado.</p>
<h2>A versão digital</h2>
<p>Hoje o golpe também chega por mensagem: perfis oferecendo "bilhete premiado com desconto", "cota de bolão garantido" ou "resultado antecipado". Todos pedem Pix. Não existe resultado antecipado, e ninguém vende bilhete premiado com desconto.</p>
<h2>Como se proteger</h2>
<ul>
<li><strong>Nunca compre bilhete de desconhecidos.</strong> Bilhete da Federal se compra em lotérica.</li>
<li><strong>Confira você mesmo,</strong> numa fonte que você escolheu: uma lotérica, o site da CAIXA ou o nosso <a href="/conferir/">conferidor</a>. Nunca no celular de quem está oferecendo.</li>
<li><strong>Desconfie da pressa.</strong> Golpe sempre tem urgência: "tenho que ir agora", "só hoje".</li>
<li><strong>Bilhete premiado não precisa de intermediário.</strong> Qualquer pessoa pode receber o prêmio com documento, inclusive estrangeiros.</li>
</ul>
<h2>Caí no golpe. E agora?</h2>
<p>Registre um boletim de ocorrência (pode ser on-line na maioria dos estados), guarde mensagens e comprovantes, e avise o seu banco imediatamente se fez Pix: o Mecanismo Especial de Devolução (MED) permite pedir a devolução em casos de fraude.</p>`,
  },
  {
    slug: 'como-guardar-o-bilhete',
    titulo: 'Como guardar o bilhete da Federal para não perder o prêmio',
    descricao: 'O prêmio é de quem apresenta o bilhete. Veja cuidados simples para guardar, identificar e proteger o seu bilhete da Loteria Federal.',
    categoria: 'Prêmios',
    leitura: 3,
    html: `
<p>Na Federal, o bilhete é o prêmio. A CAIXA paga a quem apresentar o papel original, em bom estado. Não existe "segunda via". Por isso, alguns cuidados simples fazem diferença.</p>
<h2>Logo depois de comprar</h2>
<ul>
<li><strong>Confira na hora</strong> o número e a data da extração impressos no bilhete.</li>
<li><strong>Tire uma foto</strong> da frente e do verso. A foto não serve para receber, mas ajuda a provar a compra num bolão e a lembrar o número.</li>
<li>Se a lotérica oferecer, peça o comprovante de venda e guarde junto.</li>
</ul>
<h2>Onde guardar</h2>
<ul>
<li>Num envelope ou plástico, longe de umidade, calor e luz direta.</li>
<li>Sem dobrar em cima do número ou do código de barras.</li>
<li>Fora da carteira, se você costuma molhar ou amassar papéis nela.</li>
</ul>
<h2>Vale assinar o verso?</h2>
<p>Alguns apostadores escrevem nome e CPF no verso para dificultar que outra pessoa receba, caso o bilhete seja perdido ou roubado. Não é obrigatório, mas é uma proteção a mais. Use caneta e escreva sem cobrir o número nem os elementos de segurança.</p>
<h2>Depois do sorteio</h2>
<p>Confira com calma, olhando todos os prêmios, não só o primeiro. Lembre que o bilhete terminado no mesmo algarismo do 1º prêmio já ganha a unidade. Use o <a href="/conferir/">conferidor</a> e só descarte o bilhete depois de ter certeza. Se ganhou, você tem 90 dias para receber: veja <a href="/guia/como-receber-premio-da-federal/">como receber o prêmio</a>.</p>`,
  },
  {
    slug: 'extracoes-especiais-da-federal',
    titulo: 'Extrações especiais da Federal: Natal e outras edições com prêmio maior',
    descricao: 'Algumas extrações da Loteria Federal pagam bem mais que as comuns. Entenda como funcionam, quanto custam e o que muda.',
    categoria: 'Básico',
    leitura: 3,
    html: `
<p>Além das extrações das quartas e dos domingos, a CAIXA faz ao longo do ano extrações com prêmios maiores. A mais famosa é a <strong>Federal de Natal</strong>, realizada em dezembro. Data, preço e como foi a última edição estão na página da <a href="/federal-de-natal/">Federal de Natal</a>.</p>
<h2>O que muda numa extração especial</h2>
<ul>
<li><strong>Preço:</strong> o bilhete e a fração custam mais que numa extração comum.</li>
<li><strong>Prêmio:</strong> o 1º prêmio e os demais são proporcionalmente maiores. Os valores vêm impressos no bilhete.</li>
<li><strong>Procura:</strong> os bilhetes costumam esgotar mais rápido nas lotéricas, principalmente perto da data.</li>
</ul>
<p>A regra da chance não muda: continuam sendo 100 mil números possíveis, e a fração continua pagando um décimo do bilhete inteiro.</p>
<h2>Outras extrações com prêmio maior</h2>
<p>Em 2026, várias extrações regulares também pagaram mais de R$ 1 milhão no 1º prêmio. A CAIXA divulga o valor de cada extração com antecedência, e ele aparece no bilhete. Desde 2023, os bilhetes trazem impressos o valor dos prêmios, a data e um QR Code que leva ao resultado.</p>
<h2>Vale a pena?</h2>
<p>A matemática é a mesma de qualquer extração: o preço maior compra um prêmio maior, com a mesma chance. Muita gente aproveita a Federal de Natal para fazer bolão com a família ou com os colegas de trabalho. Se for o seu caso, siga o passo a passo de <a href="/guia/como-fazer-bolao-da-federal/">como fazer um bolão da Federal</a>.</p>
<p>As datas das próximas extrações estão no <a href="/calendario/">calendário</a>.</p>`,
  },
];

export const POR_SLUG = Object.fromEntries(ARTIGOS.map((a) => [a.slug, a]));
