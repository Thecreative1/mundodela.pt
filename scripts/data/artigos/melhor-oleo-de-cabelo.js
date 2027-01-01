// Guia: os 6 melhores óleos de cabelo (aprovado a 2026-11-30).
// Procura: Trends PT 12 meses (secador de cabelo = 46): "óleo de cabelo" 10,4, "óleo para cabelo" 4,3 (por isso o
// slug e o título usam "óleo de cabelo"), "óleo de alecrim" 0,9, "olaplex 7" 0,4. Amazon.es "aceite pelo" 19 000
// compras/mês nos 12 primeiros (30/11, Black Friday).
// Sugestões do Google PT: óleo de cabelo kerastase / mercadona / continente / pingo doce / lidl / l'oréal / garnier;
// para cabelo seco, ondulado, liso, cacheado, crescer; melhor óleo para frizz, para pontas ressecadas, para loiras;
// óleo para pontas secas / espigadas / duplas; como usar óleo no cabelo (liso, para hidratar); olaplex 7 para que serve.
// Ignoradas (Brasil): cacheado, ressecadas, custo beneficio, elseve, boticário.
// Saúde: "crescer" e "alecrim" respondem-se só com o que se sabe e remetem para dermatologista (regra do site).
module.exports = {
  slug: "melhor-oleo-de-cabelo",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-mascara-de-cabelo", "melhor-protetor-termico", "melhor-secador-de-cabelo"],
  tema: "cabelo",
  titulo: "Os 6 melhores óleos de cabelo de 2027: qual escolher e como usar",
  resumo: "Descobre que óleo usar no cabelo fino, seco, ondulado ou pintado e como aplicá-lo sem deixar o cabelo pesado.", // só na homepage
  description: "Os 6 melhores óleos de cabelo na Amazon.es, do Elvive ao Kérastase: que óleo capilar para o cabelo seco, ondulado, fino ou pintado, e como se usa.",
  h1: "Os 6 melhores óleos de cabelo: qual é o certo para ti?",
  migalha: "Óleo de cabelo",
  botaoHome: "Ler o guia: os 6 melhores óleos",
  eyebrow: "Guia de compra · Cuidados",
  lead: "Um óleo bem escolhido dá brilho, disciplina o frizz e deixa as pontas mais macias; mal escolhido, deixa o cabelo pesado. Escolhemos a dedo seis óleos, um para cada tipo de cabelo, e explicamos como se usa e o que um óleo não faz.",
  publicado: "2026-11-30",
  modificado: "2026-11-30",
  confirmado: "2026-12-30", // vendedor e stock de todas as escolhas, pela Creators API
  leitura: "7 min",
  capa: {
    src: "imagens/revista/pente-cabelo-castanho.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mão a pentear cabelo castanho comprido e brilhante com um pente de madeira",
    credito: "Foto: Mariia Horobets / Unsplash" // https://unsplash.com/photos/RWd48SbHYLk, licença confirmada a 30/11; cortada para 16:9
  },
  escolhas: [
    "loreal-elvive-oleo-extraordinario",
    "olaplex-n7-bonding-oil",
    "kerastase-elixir-ultime-huile-originale",
    "ogx-argan-oil-of-morocco",
    "moroccanoil-treatment-light",
    "wella-oil-reflections"
  ],
  respostaRapida: [
    ["Queres um para todos os dias, fácil de encontrar", "loreal-elvive-oleo-extraordinario"],
    ["Tens cabelo pintado, descolorado ou danificado", "olaplex-n7-bonding-oil"],
    ["Queres gama alta e usar antes do secador", "kerastase-elixir-ultime-huile-originale"],
    ["Tens cabelo seco e queres óleo de argão", "ogx-argan-oil-of-morocco"],
    ["Tens cabelo fino ou claro", "moroccanoil-treatment-light"],
    ["Queres sobretudo brilho", "wella-oil-reflections"]
  ],
  // Teste de 2 perguntas (02/12, template editorial). Cada resposta sai do que o guia já diz: "Para cada tipo de
  // cabelo", o "Compra este se" e os factos da marca. A primeira regra que bate ganha; a última apanha o resto.
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre o teu óleo",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "cabelo", texto: "Como é o teu cabelo?", opcoes: [
        ["fino", "Fino ou claro"],
        ["seco", "Seco, ondulado ou com frizz"],
        ["pintado", "Pintado, descolorado ou com madeixas"],
        ["oleoso", "Fica oleoso depressa"],
        ["normal", "Sem queixas de maior"]
      ] },
      { id: "quero", texto: "O que mais queres de um óleo?", opcoes: [
        ["brilho", "Mais brilho"],
        ["frizz", "Menos frizz"],
        ["calor", "Usar antes do secador"],
        ["simples", "Algo simples, para todos os dias"]
      ] }
    ],
    regras: [
      // Dizem que protegem do calor a Kérastase (Elixir Ultime) e a Olaplex (Nº 7, até 232 °C; site da marca, 01/01/2027).
      { se: { quero: "calor" }, produto: "kerastase-elixir-ultime-huile-originale",
        porque: "Usa-se no cabelo húmido, antes de secar, e no seco, como acabamento, e a Kérastase descreve-o como termoprotetor. Se tens o cabelo pintado ou descolorado, o [[olaplex-n7-bonding-oil|Olaplex Nº 7]] também protege do calor, segundo a marca." },
      { se: { cabelo: "fino" }, produto: "moroccanoil-treatment-light",
        porque: "É a versão leve do óleo da Moroccanoil, pensada para cabelo fino ou claro, sem o peso da versão original. Usa muito pouco." },
      { se: { cabelo: "oleoso" }, produto: "moroccanoil-treatment-light",
        porque: "Um óleo leve, em pouca quantidade e só nas pontas. Se o cabelo fica oleoso logo no dia seguinte, usa menos." },
      { se: { cabelo: "pintado" }, produto: "olaplex-n7-bonding-oil",
        porque: "Dá brilho e controla o frizz, e a Olaplex diz que é adequado a cabelo pintado ou com tratamentos químicos. Bastam duas ou três gotas, no cabelo húmido ou seco." },
      { se: { cabelo: "seco", quero: "simples" }, produto: "loreal-elvive-oleo-extraordinario",
        porque: "Um óleo leve e fácil de encontrar, que a L'Oréal indica para cabelo seco: serve para brilho e frizz no dia a dia." },
      { se: { cabelo: "seco" }, produto: "ogx-argan-oil-of-morocco",
        porque: "Óleo de argão que a OGX indica para cabelo seco e danificado, num frasco de 100 ml que dura. Em caracóis, aplica no cabelo húmido e amarrota." },
      { se: { quero: "brilho" }, produto: "wella-oil-reflections",
        porque: "Um óleo de marca de cabeleireiro focado no brilho, com óleo de camélia e extrato de chá branco." },
      { se: {}, produto: "loreal-elvive-oleo-extraordinario",
        porque: "Um clássico leve e fácil de encontrar quando acabar: umas gotas no cabelo húmido ou seco, para brilho e frizz no dia a dia." }
    ]
  },
  // Lado a lado (02/12): só se marca o que a marca indica ou o que diz o nosso "Compra este se" de cada óleo.
  comparar: {
    titulo: "Os seis lado a lado",
    intro: "O cabelo para que recomendamos cada óleo e os que podes usar antes do secador. Toca no nome para saberes mais.",
    cabecalho: "Óleo",
    colunas: [["fino", "Fino ou claro"], ["seco", "Seco ou com frizz"], ["danificado", "Pintado ou danificado"], ["brilho", "Sobretudo brilho"], ["calor", "Antes do secador"]],
    marcas: {
      "loreal-elvive-oleo-extraordinario": ["seco", "brilho"],
      "olaplex-n7-bonding-oil": ["danificado", "calor"],
      "kerastase-elixir-ultime-huile-originale": ["danificado", "calor"],
      "ogx-argan-oil-of-morocco": ["seco", "danificado"],
      "moroccanoil-treatment-light": ["fino"],
      "wella-oil-reflections": ["brilho"]
    },
    medida: { chave: "Volume", unidade: "ml", fonte: "Volumes indicados na página de cada óleo na Amazon.es" },
    nota: "O ponto assinala os usos indicados pela marca ou aqueles para que recomendamos cada óleo."
  },
  seccoes: [
    {
      id: "para-que-serve",
      titulo: "Para que serve um óleo de cabelo (e o que não faz)",
      // Fotos editoriais (02/12, escolhidas pelo utilizador): Unsplash License confirmada na página a 02/12; cortadas
      // para 3:2 (1200 e 600 px). Não repetir noutros artigos.
      foto: {
        src: "imagens/revista/ondas-acobreadas-grande-plano.jpg",
        src600: "imagens/revista/ondas-acobreadas-grande-plano-600.jpg",
        largura: 1200,
        altura: 800,
        alt: "Pontas de cabelo castanho acobreado e ondulado, em grande plano",
        credito: "Foto: Paul Siewert / Unsplash" // https://unsplash.com/photos/dnpa8k6TGRE
      },
      html: `
<p>Os óleos de cabelo assentam na superfície do fio. É por isso que dão <strong>brilho</strong>, ajudam a <strong>disciplinar o frizz</strong>, facilitam o pentear e deixam as pontas com melhor aspeto.</p>
<p>O que não fazem:</p>
<ul class="m-list-no">
<li><strong>Colar pontas espigadas.</strong> Uma ponta aberta não volta a fechar: o óleo disfarça, mas só o corte resolve.</li>
<li><strong>Fazer crescer o cabelo.</strong> Nenhum dos óleos desta lista o promete (ver mais abaixo, sobre o alecrim).</li>
<li><strong>Substituir um protetor térmico</strong>, a não ser que a marca diga que protege do calor, como a Kérastase no [[kerastase-elixir-ultime-huile-originale|Elixir Ultime]] e a Olaplex no [[olaplex-n7-bonding-oil|Nº 7]].</li>
</ul>`,
      // Frase do próprio texto, repetida em grande (02/12).
      destaque: "Uma ponta aberta não volta a fechar: o óleo disfarça, mas só o corte resolve."
    },
    {
      id: "como-usar",
      titulo: "Como se usa",
      foto: {
        src: "imagens/revista/frasco-conta-gotas-ambar.jpg",
        src600: "imagens/revista/frasco-conta-gotas-ambar-600.jpg",
        largura: 1200,
        altura: 800,
        alt: "Frasco de vidro âmbar com conta-gotas, pousado num pé de madeira, com sombras de folhas na parede",
        credito: "Foto: Kadarius Seegars / Unsplash" // https://unsplash.com/photos/0FHNXqyqgg4
      },
      html: `
<ul class="m-tips">
<li><strong>Pouco</strong>: começa com uma ou duas gotas, esfrega nas mãos e só depois põe no cabelo. É mais fácil juntar do que tirar.</li>
<li><strong>Meios e pontas</strong>, longe da raiz, sobretudo se o teu cabelo fica oleoso depressa.</li>
<li><strong>No cabelo húmido</strong>, antes de secar, ajuda a desembaraçar e a controlar o frizz.</li>
<li><strong>No cabelo seco</strong>, no fim, dá brilho e assenta os cabelos soltos.</li>
</ul>
<aside class="m-tip"><p><strong>Dica</strong> Se vais usar secador ou prancha, aplica antes um <a href="../melhor-protetor-termico/">protetor térmico</a>, a não ser que o teu óleo diga que também protege do calor.</p></aside>`
    },
    {
      id: "por-tipo",
      titulo: "Que óleo para cada tipo de cabelo: seco, ondulado, fino ou pintado",
      foto: {
        src: "imagens/revista/caracois-compridos-costas.jpg",
        src600: "imagens/revista/caracois-compridos-costas-600.jpg",
        largura: 1200,
        altura: 800,
        alt: "Cabelo comprido com caracóis definidos, visto de costas, contra uma parede clara",
        credito: "Foto: Irina Chishkova / Unsplash" // https://unsplash.com/photos/u9A65nCgA9Y
      },
      html: `
<div class="m-types">
<div class="m-type"><h3>Fino ou claro</h3>
<p>Óleos leves e muito pouca quantidade. O <a href="#moroccanoil-treatment-light">Moroccanoil Light</a> é pensado para isto.</p></div>
<div class="m-type"><h3>Seco, ondulado ou com frizz</h3>
<p>Aqui um óleo mais rico faz sentido, como o <a href="#ogx-argan-oil-of-morocco">OGX de argão</a>. O <a href="#loreal-elvive-oleo-extraordinario">Elvive</a> também é para cabelo seco, segundo a L'Oréal, com uma fórmula mais leve. Em caracóis, aplica no cabelo húmido e amarrota em vez de pentear.</p></div>
<div class="m-type"><h3>Pintado, descolorado ou com madeixas</h3>
<p>Cabelo que passou por químicos costuma ficar mais seco e baço. A <a href="#olaplex-n7-bonding-oil">Olaplex</a> e a <a href="#kerastase-elixir-ultime-huile-originale">Kérastase</a> têm óleos pensados para cabelo danificado. Para cuidados de cor específicos, pergunta ao teu cabeleireiro.</p></div>
<div class="m-type"><h3>Oleoso</h3>
<p>Pode usar óleo, mas só nas pontas e em pouca quantidade. Se o cabelo fica oleoso logo no dia seguinte, usa menos.</p></div>
</div>`
    },
    {
      id: "crescer",
      estilo: "nota",
      titulo: "Óleo para o cabelo crescer? E o alecrim?",
      html: `
<p>O óleo de alecrim e o de rícino têm fama de fazer crescer o cabelo. Nenhum dos óleos desta lista o promete: um óleo melhora o aspeto do cabelo que já tens, não é um tratamento.</p>
<p>Se notas queda de cabelo fora do normal, zonas com menos cabelo ou o couro cabeludo irritado, fala com um dermatologista: pode haver uma causa que se trata.</p>`
    },
    {
      id: "oleo-ou-serum",
      titulo: "Óleo ou sérum?",
      html: `
<p>Os nomes misturam-se (o [[loreal-elvive-oleo-extraordinario|Elvive]] chama-se "óleo" mas a L'Oréal descreve-o como sérum). Em geral, os <strong>óleos</strong> são mais nutritivos e pensados para brilho e pontas secas; os <strong>séruns</strong> são mais leves e focados no frizz e no acabamento. Para escolher, olha para o tipo de cabelo indicado pela marca, não para o nome.</p>`
    }
  ],
  faq: [
    ["Para que serve o óleo de cabelo?", "Dá brilho, ajuda a controlar o frizz, facilita o pentear e melhora o aspeto das pontas. Não cola pontas espigadas nem faz crescer o cabelo."],
    ["Como se aplica o óleo no cabelo?", "Uma ou duas gotas, esfregadas nas mãos, de meios a pontas e longe da raiz. No cabelo húmido antes de secar, ou no seco como acabamento."],
    ["O óleo põe-se no cabelo molhado ou seco?", "Nos dois. No húmido ajuda a desembaraçar e a controlar o frizz antes de secar; no seco dá brilho no fim. Confirma no rótulo do teu."],
    ["O óleo deixa o cabelo oleoso?", "Em excesso, sim. Usa pouco, só nas pontas, e escolhe um óleo leve se tens cabelo fino ou oleoso."],
    ["O óleo de alecrim faz crescer o cabelo?", "Nenhum óleo desta lista o promete: um óleo melhora o aspeto do cabelo que já tens, não é um tratamento. Se te preocupa a queda de cabelo, fala com um dermatologista."],
    ["Para que serve o Olaplex Nº 7?", "Para dar brilho e controlar o frizz. A Olaplex diz que serve todos os tipos de cabelo, incluindo o pintado, e que protege do calor até 232 °C. Usam-se duas ou três gotas no cabelo húmido ou seco, antes do secador ou no fim."],
    ["Qual é o óleo de cabelo mais vendido?", "Nas pesquisas de óleos de cabelo da Amazon.es, a 30 de novembro de 2026, o mais comprado no último mês era o [[loreal-elvive-oleo-extraordinario|L'Oréal Elvive Óleo Extraordinário]], com mais de 6 mil compras, seguido do [[olaplex-n7-bonding-oil|Olaplex Nº 7]]."],
    // 09/12: consultas do Search Console ("melhor óleo para cabelo ondulado", "óleo para cabelo seco", "óleos para cabelo oleoso").
    ["Qual é o melhor óleo para cabelo ondulado ou seco?", "Um óleo mais rico, como o [[ogx-argan-oil-of-morocco|OGX de argão]], que a OGX indica para cabelo seco e danificado. Se preferes uma fórmula mais leve, o [[loreal-elvive-oleo-extraordinario|Elvive]] também é para cabelo seco, segundo a L'Oréal. Em caracóis e ondas, aplica-o no cabelo húmido e amarrota em vez de pentear."],
    ["Que óleo usar se o cabelo é oleoso?", "Um óleo leve, como o [[moroccanoil-treatment-light|Moroccanoil Light]], em muito pouca quantidade e só nas pontas, longe da raiz. Se o cabelo fica oleoso logo no dia seguinte, usa menos."]
  ]
};
