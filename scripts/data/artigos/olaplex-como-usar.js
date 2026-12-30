// Guia: Olaplex número a número (aprovado pelo utilizador a 2026-12-09: "Olaplex", depois "Sim, avança").
// Procura (radar/2026-12-09-proximo-guia.md): Trends PT 12 meses, "olaplex" 22 contra "secador de cabelo" 37;
// Amazon.es "olaplex" 17 450 compras/mês nos 12 primeiros (02/12). Sugestões do Google PT: olaplex 3, n3, 7,
// shampoo, 6, óleo, 4, "olaplex 3 como usar", "para que serve", "3 plus", "antes e depois", "olaplex 3 vs k18".
// Ranking de vendas na Amazon.es (09/12): 3PLUS 4.º em máscaras, Nº 6 2.º em cremes, Nº 7 2.º em óleos,
// Nº 9 6.º em séruns, Nº 4 17.º em champôs, Nº 5 13.º em condicionadores. Todos vendidos e enviados pela Amazon.
// Fontes da marca (lidas a 09/12): https://olaplex.com/blogs/news/no3-vs-no3plus (o 3PLUS substitui o Nº 3; com
// ele o Nº 0 não é preciso; modo de usar e frequência) e https://olaplex.com/blogs/news/how-to-olaplex-no-4-no-5
// (passos, tempos, FINE para cabelo fino, fórmulas). Fora: Nº 0 (a própria Olaplex diz que não é preciso com o
// 3PLUS) e K18 (vendido pela K18 International e por revendedores, não pela Amazon; descrição da máscara em
// https://www.k18hair.com/products/leave-in-molecular-repair-hair-mask, lida a 10/12: "4-minute leave-in treatment").
module.exports = {
  slug: "olaplex-como-usar",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-mascara-de-cabelo", "melhor-oleo-de-cabelo", "melhor-protetor-termico"],
  tema: "cabelo",
  titulo: "Olaplex: como usar o Nº 3 e que número escolher (4, 5, 6, 7 e 9)",
  description: "Como usar o Olaplex Nº 3, agora 3PLUS, para que serve cada número e por que ordem se usam: champô Nº 4, condicionador Nº 5, Nº 6 contra o frizz, óleo Nº 7 e sérum Nº 9.",
  h1: "Olaplex: que número usar e como usar cada um",
  migalha: "Olaplex",
  botaoHome: "Ler o guia: Olaplex número a número",
  eyebrow: "Guia de compra · Cuidados",
  lead: "A Olaplex dá números aos produtos, e é fácil perderes-te: o Nº 3 já não é o Nº 3, o Nº 0 deixou de fazer falta e há três números para usar depois de lavar. Explicamos, com o que diz a própria marca, o que faz cada um, por que ordem se usam e quais podes dispensar.",
  publicado: "2026-12-10",
  modificado: "2026-12-10",
  leitura: "6 min",
  capa: {
    src: "imagens/revista/cabelo-molhado-olhos-fechados.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mulher de olhos fechados com o cabelo molhado e penteado para trás, ao sol",
    credito: "Foto: Fleur Kaan / Unsplash" // https://unsplash.com/photos/w4Dj3MshHQ0, licença Unsplash confirmada a 10/12; cortada para 16:9
  },
  escolhas: [
    "olaplex-n3plus",
    "olaplex-n4-champo",
    "olaplex-n5-condicionador",
    "olaplex-n6-bond-smoother",
    "olaplex-n7-bonding-oil",
    "olaplex-n9-bond-protector"
  ],
  respostaRapida: [
    ["Queres reparar cabelo pintado, descolorado ou com muito calor", "olaplex-n3plus"],
    ["Procuras um champô sem sulfatos para todos os dias", "olaplex-n4-champo"],
    ["Precisas de um condicionador para cabelo médio a grosso", "olaplex-n5-condicionador"],
    ["O teu problema é o frizz", "olaplex-n6-bond-smoother"],
    ["Queres acabar com um óleo, para brilho", "olaplex-n7-bonding-oil"],
    ["Queres um sérum leve que proteja do calor", "olaplex-n9-bond-protector"]
  ],
  seccoes: [
    {
      id: "numeros",
      titulo: "O que faz cada número",
      html: `
<p>Na Olaplex, cada número é um passo da rotina. A marca diz que a tecnologia dela repara as ligações que se partem dentro do fio quando pintas, descoloras ou usas calor. Em casa, os números que contam são estes:</p>
<ul>
<li><strong>[[olaplex-n3plus|Nº 3PLUS]]</strong>: o tratamento antes do champô. Fica 3 minutos e enxagua-se.</li>
<li><strong>[[olaplex-n4-champo|Nº 4]]</strong>: o champô.</li>
<li><strong>[[olaplex-n5-condicionador|Nº 5]]</strong>: o condicionador.</li>
<li><strong>[[olaplex-n6-bond-smoother|Nº 6]]</strong>: um creme sem enxaguar, contra o frizz.</li>
<li><strong>[[olaplex-n7-bonding-oil|Nº 7]]</strong>: o óleo, para o fim.</li>
<li><strong>[[olaplex-n9-bond-protector|Nº 9]]</strong>: um sérum leve que protege do calor.</li>
</ul>
<p>Para cabelo fino, a Olaplex tem o Nº 4FINE e o Nº 5FINE, mais leves; para caracóis e ondas, o Nº 4CURL e o Nº 5CURL.</p>`
    },
    {
      id: "ordem",
      titulo: "Por que ordem se usam",
      html: `
<ol class="m-list-no">
<li><strong>Antes do champô, se quiseres:</strong> o 3PLUS no cabelo molhado, 3 minutos, e enxaguas.</li>
<li><strong>Lavar:</strong> o Nº 4, massajado no couro cabeludo e espalhado até às pontas.</li>
<li><strong>Condicionar:</strong> o Nº 5 nos meios e nas pontas, 1 a 3 minutos, e enxaguas. Nos dias de máscara, a Olaplex diz para trocares o Nº 5 pela máscara.</li>
<li><strong>Antes de secar:</strong> o Nº 6 se o problema é o frizz, ou o Nº 9 se queres algo mais leve. Os dois protegem do calor, segundo a Olaplex.</li>
<li><strong>No fim:</strong> o Nº 7, o óleo que fecha a rotina.</li>
</ol>
<p>Não precisas de tudo. A própria Olaplex diz que o Nº 4 e o Nº 5 servem sozinhos para o dia a dia e que o 3PLUS é o passo ocasional.</p>`,
      destaque: "O Nº 4 e o Nº 5 servem sozinhos para o dia a dia; o 3PLUS é o passo ocasional."
    },
    {
      id: "como-usar-o-3",
      titulo: "Como usar o Olaplex Nº 3 (agora Nº 3PLUS)",
      html: `
<p>A Olaplex substituiu o Nº 3 Hair Perfector pelo <strong>[[olaplex-n3plus|Nº 3PLUS]]</strong>. Usa-se assim, segundo a marca:</p>
<ol class="m-list-no">
<li>Aplica no <strong>cabelo molhado, antes do champô</strong>.</li>
<li>Deixa atuar <strong>3 minutos</strong>.</li>
<li>Enxagua, lava e condiciona como de costume.</li>
</ol>
<p>Repete <strong>uma vez a cada uma a três lavagens</strong>. Segundo a Olaplex, também o podes usar todos os dias, se quiseres.</p>
<h3>Nº 3 ou Nº 3PLUS: o que mudou</h3>
<p>Segundo a Olaplex, o Nº 3 deixava-se 3 a 10 minutos e era pensado sobretudo para cabelo pintado ou descolorado. O 3PLUS fica só 3 minutos, é para todos os tipos de cabelo e, além de reparar, protege dos danos seguintes. Se ainda tens um Nº 3 em casa, usa-o até ao fim, como antes.</p>`
    },
    {
      id: "numero-0",
      titulo: "E o Nº 0? Já não faz falta",
      html: `
<p>O Nº 0 foi pensado para usar antes do antigo Nº 3, como reforço. Com o 3PLUS, a Olaplex diz que <strong>o Nº 0 não é preciso</strong>: a fórmula nova já faz esse trabalho. Por isso não está nesta lista.</p>`
    },
    {
      id: "vale-a-pena",
      titulo: "Vale a pena para o teu cabelo?",
      html: `
<p>A Olaplex diz que serve todos os tipos de cabelo. Faz mais sentido se <strong>pintas, descoloras, fazes madeixas ou usas calor quase todos os dias</strong>: é para esses danos que a marca a pensa.</p>
<p>Se o teu cabelo não tem química e quase não vê o secador, não precisas da rotina toda. A própria Olaplex diz que o Nº 4 e o Nº 5 chegam para o dia a dia e fala de uma <a href="../melhor-mascara-de-cabelo/">máscara de cabelo</a> uma a duas vezes por semana, no lugar do condicionador. E, se só queres experimentar, começa pelo 3PLUS, que é o passo de reparação.</p>
<p>Se o que procuras é nutrição, brilho ou cuidado para caracóis, vê antes <a href="../kerastase-qual-escolher/">que Kérastase escolher</a>.</p>`
    },
    {
      id: "olaplex-ou-k18",
      titulo: "Olaplex ou K18?",
      html: `
<p>As duas prometem reparar cabelo danificado pela coloração, pela descoloração e pelo calor, mas usam-se de forma diferente. O <strong>3PLUS</strong> aplica-se antes do champô e enxagua-se. A <strong>máscara K18</strong>, segundo a K18, é um tratamento de 4 minutos sem enxaguar.</p>
<p>A escolha depende do teu ritual: se preferes um passo antes do duche, o 3PLUS; se preferes um produto que fica no cabelo, a K18. Na Amazon.es, a K18 é vendida pela K18 International e por revendedores, e não pela Amazon, por isso não entra nesta seleção.</p>`
    }
  ],
  faq: [
    ["Como se usa o Olaplex Nº 3?", "Hoje o Nº 3 é o Nº 3PLUS. Segundo a Olaplex, aplicas no cabelo molhado antes do champô, deixas 3 minutos, enxaguas e depois lavas e condicionas como de costume. Repete a cada uma a três lavagens."],
    ["O Olaplex Nº 3 lava-se?", "Sim. Não é um produto sem enxaguar: fica 3 minutos no cabelo molhado e enxagua-se antes do champô."],
    ["Qual é a diferença entre o Olaplex Nº 3 e o Nº 3PLUS?", "O 3PLUS substitui o Nº 3, segundo a Olaplex. Fica 3 minutos em vez de 3 a 10, é para todos os tipos de cabelo e, além de reparar, protege dos danos seguintes."],
    ["Preciso do Olaplex Nº 0?", "Com o 3PLUS, não. A Olaplex diz que o Nº 0 foi pensado para usar com o antigo Nº 3 e que a fórmula nova já não precisa dele."],
    ["Posso usar o Nº 4 e o Nº 5 sem o Nº 3?", "Podes. A Olaplex diz que o champô Nº 4 e o condicionador Nº 5 servem sozinhos para o dia a dia, e que o 3PLUS é o passo ocasional para reparar mais."],
    ["A Olaplex serve para cabelo pintado?", "Sim. A Olaplex indica o Nº 3PLUS, o Nº 4 e o Nº 5 como seguros para cabelo pintado."],
    ["Que Olaplex escolher para o frizz?", "O [[olaplex-n6-bond-smoother|Nº 6]], um creme sem enxaguar que, segundo a Olaplex, controla o frizz e a humidade até 72 horas. Se o teu cabelo é fino, o [[olaplex-n9-bond-protector|Nº 9]] é mais leve."]
  ]
};
