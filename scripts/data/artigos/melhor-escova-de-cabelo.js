// Guia: escovas de cabelo (2026-12-01, escrito em trabalho autónomo; aprovado pelo utilizador a 2026-12-01).
// Procura: Trends PT 12 meses (29/11; secador de cabelo = 46): "escova de cabelo" 25, com pico no Natal.
// Sugestões do Google PT (01/12): melhor escova de cabelo (do mundo, para desembaraçar, anti frizz, elétrica, rotativa,
// para alisar, secadora, profissional, para cabelo liso e fino); escova de cabelo (elétrica, tangle teezer,
// profissional, caracóis, bebé, cerdas de javali, coreana anti frizz, dyson); escova de cabelo para (cachos, alisar
// com secador, queda, viagem); tangle teezer (mini, fine & fragile, wet detangler, ultimate detangler, wells);
// escova raquete; escova de javali (benefícios, la bonne brosse, marco boni, fidalga).
// Amazon.es "cepillo pelo" (01/12, compras no último mês): Beter esqueleto 2 mil+, Olivia Garden Fingerbrush 1 mil+
// (e 900+ noutra cor), Tangle Teezer Ultimate Detangler 900+, ghd All Rounder 400+, FRAMAR javali 400+ (vendedor
// terceiro), Termix pneumática 300+; "cepillo redondo": Beter cerâmica 43 mm 200+, Termix 200+ (vendedor terceiro).
// As elétricas (escova secadora, escova alisadora) ficam para os guias que já existem.
module.exports = {
  slug: "melhor-escova-de-cabelo",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-secador-de-cabelo", "alternativas-dyson-airwrap", "melhor-protetor-termico"],
  tema: "cabelo",
  titulo: "Escova de cabelo: qual escolher e as 5 melhores de 2027",
  description: "Desembaraçadora, esqueleto, javali, raquete ou redonda: que escova de cabelo serve para o teu cabelo e 5 escovas vendidas pela Amazon.es, cada uma para um uso.",
  h1: "Que escova de cabelo escolher?",
  migalha: "Escova de cabelo",
  eyebrow: "Guia de compra · Acessórios",
  lead: "Há escovas para desembaraçar, para caracóis, para dar brilho, para alisar com o secador e para o brushing, e usar a errada é meio caminho para cabelo partido ou sem forma. Explicamos para que serve cada tipo, qual combina com o teu cabelo e como escovar sem partir, com cinco escovas, uma para cada uso.",
  publicado: "2026-12-01",
  modificado: "2026-12-01",
  confirmado: "2026-12-30", // vendedor e stock de todas as escolhas, pela Creators API
  leitura: "7 min",
  capa: {
    src: "imagens/revista/cerdas-escova-cabelo.jpg",
    largura: 1200,
    altura: 675,
    alt: "Grande plano das cerdas de uma escova de cabelo, com as pontas arredondadas",
    credito: "Foto: Eva Kristensen / Unsplash" // https://unsplash.com/photos/kOZKSihm25I, licença confirmada a 01/12; cortada para 16:9
  },
  escolhas: [
    "tangle-teezer-ultimate-detangler",
    "beter-escova-esqueleto-fibras-trigo",
    "olivia-garden-fingerbrush-care-iconic",
    "ghd-the-all-rounder",
    "beter-escova-termica-ceramica-43"
  ],
  respostaRapida: [
    ["Tens muitos nós, sobretudo depois de lavar", "tangle-teezer-ultimate-detangler"],
    ["Tens caracóis ou ondas", "beter-escova-esqueleto-fibras-trigo"],
    ["Queres cabelo liso mais polido e com brilho", "olivia-garden-fingerbrush-care-iconic"],
    ["Secas liso com o secador", "ghd-the-all-rounder"],
    ["Queres volume e pontas viradas (brushing)", "beter-escova-termica-ceramica-43"]
  ],
  // Teste de 2 perguntas (03/12, pedido do utilizador, como nos outros guias de aparelhos). Cada resposta sai do que
  // o guia já diz: "Compra este se" / "Evita este se", factos da ficha e as secções ("Que escova para o teu tipo de
  // cabelo": caracóis só se desembaraçam molhados, com amaciador; javali para brilho em liso ou ondulado). A primeira
  // regra que bate ganha; o build confirma que as 20 combinações têm resposta.
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre a tua escova",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "cabelo", texto: "Como é o teu cabelo?", opcoes: [
        ["liso", "Liso"],
        ["ondulado", "Ondulado"],
        ["caracois", "Com caracóis"],
        ["fino", "Fino"]
      ] },
      { id: "quero", texto: "O que procuras numa escova?", opcoes: [
        ["nos", "Desembaraçar os nós"],
        ["brilho", "Brilho no dia a dia"],
        ["secar", "Secar liso com o secador"],
        ["brushing", "Volume e pontas viradas"],
        ["mala", "Uma leve, para a mala"]
      ] }
    ],
    regras: [
      // Nós: a desembaraçadora; em caracóis, a esqueleto (desembaraça sem desfazer os caracóis).
      { se: { quero: "nos", cabelo: "caracois" }, produto: "beter-escova-esqueleto-fibras-trigo",
        porque: "Dentes espaçados que desembaraçam sem desfazer os caracóis. Usa-a só com o cabelo molhado e com amaciador: escovar caracóis secos desfaz a forma. Se tens mesmo muitos nós, a [[tangle-teezer-ultimate-detangler|Tangle Teezer]] também serve para cabelo encaracolado, segundo a marca." },
      { se: { quero: "nos", cabelo: "fino" }, produto: "tangle-teezer-ultimate-detangler",
        porque: "Em cabelo fino, uma desembaraçadora, para não partir: as cerdas flexíveis passam pelos nós com menos puxões. Molhado, o cabelo parte mais facilmente: usa amaciador e começa pelas pontas." },
      { se: { quero: "nos" }, produto: "tangle-teezer-ultimate-detangler",
        porque: "Passa pelos nós com menos puxões, com o cabelo seco ou acabado de lavar, e também ajuda a espalhar o amaciador ou a máscara. Começa pelas pontas e vai subindo aos poucos até à raiz." },
      // Brilho: javali e nylon, para liso ou ondulado; em caracóis, não (desfaz a forma).
      { se: { quero: "brilho", cabelo: "caracois" }, produto: "beter-escova-esqueleto-fibras-trigo",
        porque: "As escovas de javali, que dão brilho, são para cabelo liso ou ondulado: em caracóis, escovar a seco desfaz a forma e deixa frizz. Para caracóis, o melhor é desembaraçar só com o cabelo molhado e amaciador, com uma esqueleto como esta." },
      { se: { quero: "brilho", cabelo: "fino" }, produto: "olivia-garden-fingerbrush-care-iconic",
        porque: "Javali para o brilho e nylon para desembaraçar, numa base flexível que puxa menos. A marca indica-a para cabelo liso ou ondulado, de fino a grosso." },
      { se: { quero: "brilho" }, produto: "olivia-garden-fingerbrush-care-iconic",
        porque: "As cerdas de javali alisam a superfície do cabelo e dão-lhe brilho; as de nylon desembaraçam. A base flexível puxa menos: é uma escova para todos os dias." },
      // Secar liso: a raquete; volume e pontas: a redonda térmica; para a mala: a esqueleto (30 g).
      { se: { quero: "secar" }, produto: "ghd-the-all-rounder",
        porque: "A raquete para o fim da secagem: passas da raiz às pontas com o secador e o cabelo fica liso e polido, sem precisares da prancha. Usa protetor térmico antes e não pares muito tempo no mesmo sítio." },
      { se: { quero: "brushing" }, produto: "beter-escova-termica-ceramica-43",
        porque: "A escova redonda do brushing: aquece com o ar do secador, dá volume à raiz e vira as pontas para dentro. Os 43 mm são para cabelo médio ou comprido, e pede prática com as duas mãos: se nunca fizeste brushing, uma escova secadora é mais fácil." },
      { se: { quero: "mala" }, produto: "beter-escova-esqueleto-fibras-trigo",
        porque: "Pesa só 30 g e tem dentes espaçados que desembaraçam sem desfazer ondas e caracóis, com o cabelo húmido ou seco. Só não a uses com o secador: a própria Beter diz para não o fazer." }
    ]
  },
  // Lado a lado (03/12): "Com o secador" sai da ficha; nas outras colunas, um ponto é o nosso "Compra este se".
  // Sem medida: o peso e o tamanho não vêm em todas as fichas, e numa escova dizem pouco.
  comparar: {
    titulo: "As cinco lado a lado",
    intro: "Para que serve cada escova e quais se usam com o secador. Toca no nome para saberes mais.",
    cabecalho: "Escova",
    colunas: [["nos", "Muitos nós"], ["caracois", "Ondas e caracóis"], ["polido", "Liso e polido"], ["volume", "Volume"], ["secador", "Com o secador"], ["mala", "Para a mala"]],
    marcas: {
      "tangle-teezer-ultimate-detangler": ["nos"],
      "beter-escova-esqueleto-fibras-trigo": ["caracois", "mala"],
      "olivia-garden-fingerbrush-care-iconic": ["polido"],
      "ghd-the-all-rounder": ["polido", "secador"],
      "beter-escova-termica-ceramica-43": ["volume", "secador"]
    },
    nota: "«Com o secador» segue as indicações da marca; nas outras colunas, o ponto assinala os usos para que recomendamos cada escova. A esqueleto da Beter não é para usar com o secador, segundo a própria marca."
  },
  seccoes: [
    {
      id: "tipos",
      titulo: "Os tipos de escova e para que serve cada um",
      html: `
<ul>
<li><strong>Desembaraçadora</strong> (a da [[tangle-teezer-ultimate-detangler|Tangle Teezer]], por exemplo): cerdas flexíveis, de plástico, que passam pelos nós com menos puxões. Serve com o cabelo seco ou molhado.</li>
<li><strong>Esqueleto</strong>: palhetas espaçadas e base aberta. Desembaraça sem apertar o cabelo, por isso serve bem em ondas e caracóis.</li>
<li><strong>Javali</strong> (ou javali e nylon): as cerdas naturais alisam a superfície do cabelo e dão-lhe brilho. Funciona melhor em cabelo liso ou ondulado.</li>
<li><strong>Raquete</strong>: base larga e plana. Para desembaraçar cabelo comprido e para alisar no fim da secagem, com o secador.</li>
<li><strong>Redonda</strong> (térmica): tubo de metal ou cerâmica que aquece com o ar do secador. É a escova do brushing: volume na raiz e pontas viradas.</li>
</ul>
<p>As <strong>escovas elétricas</strong> são outra conversa: as escovas secadoras secam e dão forma ao mesmo tempo (vê as <a href="../alternativas-dyson-airwrap/">alternativas ao Dyson Airwrap</a>) e as escovas alisadoras aquecem como uma prancha (vê o guia da <a href="../melhor-escova-alisadora/">escova alisadora</a>).</p>`
    },
    {
      id: "por-cabelo",
      titulo: "Que escova para o teu tipo de cabelo",
      html: `
<ul>
<li><strong>Fino</strong>: uma desembaraçadora ou uma esqueleto leve, para não partir; javali, se queres brilho.</li>
<li><strong>Grosso ou comprido</strong>: uma raquete para desembaraçar e para alisar com o secador.</li>
<li><strong>Ondulado ou com caracóis</strong>: desembaraça só com o cabelo molhado e com amaciador, com uma esqueleto ou uma desembaraçadora. Escovar caracóis secos desfaz a forma e deixa frizz.</li>
<li><strong>Liso</strong>: qualquer uma desembaraça; javali para brilho, raquete para secar liso, redonda para volume.</li>
</ul>`
    },
    {
      id: "como-escovar",
      titulo: "Como escovar sem partir o cabelo",
      html: `
<ol>
<li><strong>Começa pelas pontas</strong> e vai subindo aos poucos até à raiz. Escovar de cima para baixo logo de início empurra os nós para baixo e parte o cabelo.</li>
<li><strong>Com o cabelo molhado, mais cuidado</strong>: molhado, o cabelo estica mais e parte mais facilmente. Usa uma escova desembaraçadora e amaciador.</li>
<li><strong>Segura o cabelo acima do nó</strong> com a outra mão, para a escova não puxar a raiz.</li>
<li><strong>Com o secador e escova</strong>, usa protetor térmico antes (vê o <a href="../melhor-protetor-termico/">guia do protetor térmico</a>) e não pares muito tempo no mesmo sítio.</li>
</ol>`
    },
    {
      id: "javali",
      titulo: "Escova de javali: vale a pena?",
      html: `
<p>As cerdas de javali são naturais e mais macias do que as de plástico. Ajudam a alisar a superfície do cabelo e a espalhar a oleosidade natural da raiz às pontas, por isso o cabelo fica mais polido e com brilho.</p>
<p>Em troca, desembaraçam pior os nós fortes e não são para caracóis secos. É por isso que muitas escovas, como a [[olivia-garden-fingerbrush-care-iconic|Olivia Garden]] desta lista, misturam javali com nylon: o nylon desembaraça, o javali dá o brilho.</p>`
    },
    {
      id: "limpar",
      titulo: "Como limpar a escova",
      html: `
<p>Tira os cabelos presos depois de cada uso (um pente de cauda ajuda). De vez em quando, lava as cerdas com água morna e um pouco de champô, passa por água e deixa secar com as cerdas para baixo. Nas escovas de madeira ou de javali, não as deixes de molho. Quando as cerdas estiverem tortas, partidas ou sem as pontas, está na hora de trocar.</p>`
    },
    {
      id: "queda",
      titulo: "E as escovas \"para a queda\"?",
      html: `
<p>Uma escova que puxa menos parte menos cabelo ao escovar, mas nenhuma escova trata a queda. Se notas que cai muito mais cabelo do que é normal para ti, fala com um médico ou dermatologista.</p>`
    }
  ],
  faq: [
    ["Qual é a melhor escova de cabelo?", "Depende do uso: para desembaraçar, uma desembaraçadora como a [[tangle-teezer-ultimate-detangler|Tangle Teezer]]; para caracóis, uma esqueleto; para brilho, javali; para alisar com o secador, uma raquete; e para brushing, uma redonda térmica."],
    ["Qual é a melhor escova para desembaraçar?", "Uma desembaraçadora de cerdas flexíveis, como a [[tangle-teezer-ultimate-detangler|Tangle Teezer The Ultimate Detangler]], que serve com o cabelo seco ou molhado. Começa sempre pelas pontas."],
    ["Posso escovar o cabelo molhado?", "Podes, com cuidado: o cabelo molhado parte mais facilmente. Usa uma escova desembaraçadora, amaciador e começa pelas pontas."],
    ["Que escova usar em cabelo com caracóis?", "Uma escova esqueleto ou uma desembaraçadora, só com o cabelo molhado e com amaciador. Escovar caracóis secos desfaz a forma."],
    ["A escova de javali serve para todos os cabelos?", "Serve sobretudo para cabelo liso ou ondulado, para dar brilho. Em nós fortes ou em caracóis secos não é a melhor escolha."],
    ["Que escova usar para alisar com o secador?", "Uma escova raquete, no fim da secagem, para liso e polido; ou uma escova redonda térmica, se também queres volume e pontas viradas."],
    ["Qual é a escova de cabelo mais vendida?", "Nas pesquisas de escovas da Amazon.es, a 1 de dezembro de 2026, a mais comprada era a [[beter-escova-esqueleto-fibras-trigo|escova esqueleto de fibras de trigo da Beter]], seguida da [[olivia-garden-fingerbrush-care-iconic|Olivia Garden Fingerbrush]] e da [[tangle-teezer-ultimate-detangler|Tangle Teezer]]."],
    ["Quando devo trocar de escova?", "Quando as cerdas estiverem tortas, partidas ou sem as pontas: nessa altura puxam e partem mais o cabelo."]
  ]
};
