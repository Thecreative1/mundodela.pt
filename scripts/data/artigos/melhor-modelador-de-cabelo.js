// Guia: os 6 melhores modeladores de cabelo (aprovado a 2026-11-30).
// Procura: Trends PT 12 meses (secador de cabelo = 46): "babyliss" 49,4 (marca e nome comum do modelador em PT),
// "modelador de cabelo" 15,5, "modelador de caracóis" 0,3, "ferro de caracóis" ~0. Por isso o slug e o título usam
// "modelador de cabelo" e o texto explica o "babyliss" (é uma marca: nunca a usar como se fosse genérica sem o dizer).
// Amazon.es (12 primeiros, compras/mês, 30/11, Black Friday): "rizador de pelo" 5 800, "ondulador pelo" 4 700,
// "rizador automatico" 2 350.
// Sugestões do Google PT: babyliss caracóis (largos, pequenos, worten, pluricosmética), para cabelo curto / curto e fino /
// longos / ondulado, automático, melhor babyliss (do mercado, para cabelo longo, curto, fino, para iniciantes),
// modelador de ondas (automático), ferro de caracóis (como usar), modelador de cabelo (ondas, profissional, rowenta, cecotec).
// Ignoradas (Brasil): cacheado, crespo, taiff, philco, polishop, ricca, mq, juba, widi care.
module.exports = {
  slug: "melhor-modelador-de-cabelo",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-protetor-termico", "alternativas-dyson-airwrap", "melhor-prancha-de-cabelo"],
  tema: "cabelo",
  titulo: "Os 6 melhores modeladores de cabelo para caracóis e ondas",
  description: "Os 6 melhores modeladores de cabelo (o «babyliss») à venda na Amazon.es: de pinça, cónico, automático e de ondas, para cabelo curto ou comprido, e como fazer caracóis.",
  h1: "Os 6 melhores modeladores de cabelo: qual é o certo para ti?",
  migalha: "Modelador de cabelo",
  botaoHome: "Ler o guia: os 6 melhores modeladores",
  eyebrow: "Guia de compra · Aparelhos",
  lead: "Em Portugal, muita gente chama «babyliss» a qualquer modelador de caracóis. Há vários tipos, e o certo depende do caracol que queres e do comprimento do teu cabelo. Escolhemos a dedo seis modeladores, um para cada situação, e explicamos que diâmetro escolher e como fazer caracóis sem estragar o cabelo.",
  publicado: "2026-11-30",
  modificado: "2026-12-30", // 30/12: Rowenta Precious Curls e Cecotec MultiWaves 5in1 no lugar do CurlClip e do Summer Waves
  leitura: "8 min",
  capa: {
    src: "imagens/revista/caracois-modelador-salao.jpg",
    largura: 1200,
    altura: 675,
    alt: "Cabeleireira a fazer caracóis com um modelador no cabelo de uma cliente, num salão",
    credito: "Foto: Giorgio Trovato / Unsplash" // https://unsplash.com/photos/wSpkThmoZQc, licença confirmada a 30/11; cortada para 16:9
  },
  escolhas: [
    "rowenta-precious-curls-25",
    "babyliss-c332e-32",
    "remington-pearl-conico-13-25",
    "babyliss-curl-secret-lite",
    "cecotec-surfcare-multiwaves-5in1",
    "rowenta-cf2133-16"
  ],
  respostaRapida: [
    ["É o teu primeiro modelador", "rowenta-precious-curls-25"],
    ["Queres caracóis largos em cabelo comprido", "babyliss-c332e-32"],
    ["Queres caracóis com aspeto natural", "remington-pearl-conico-13-25"],
    ["Não tens jeito e queres que ele enrole sozinho", "babyliss-curl-secret-lite"],
    ["Queres ondas de praia", "cecotec-surfcare-multiwaves-5in1"],
    ["Tens cabelo curto ou queres caracóis pequenos", "rowenta-cf2133-16"]
  ],
  // Teste de 2 perguntas (03/12, pedido do utilizador, como nos guias do óleo, do secador e das pranchas). Cada
  // resposta sai do que o guia já diz: "Compra este se" / "Evita este se", factos da ficha e as secções ("Que
  // diâmetro escolher": 16 a 25 mm em cabelo curto; "Fino": temperaturas baixas e madeixas pequenas). A primeira
  // regra que bate ganha; o build confirma que as 15 combinações têm resposta.
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre o teu modelador",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "cabelo", texto: "Como é o teu cabelo?", opcoes: [
        ["curto", "Curto"],
        ["comprido", "Médio a comprido"],
        ["fino", "Fino, pintado ou descolorado"]
      ] },
      { id: "quero", texto: "O que procuras num modelador?", opcoes: [
        ["primeiro", "É o meu primeiro: quero simples"],
        ["sozinho", "Que enrole sozinho: não tenho jeito"],
        ["largos", "Caracóis largos ou ondas soltas"],
        ["natural", "Caracóis com ar natural"],
        ["praia", "Ondas de praia, depressa"]
      ] }
    ],
    regras: [
      // Primeiro modelador: de pinça ("o mais fácil para começar"); em cabelo curto, o de 16 mm.
      { se: { quero: "primeiro", cabelo: "curto" }, produto: "rowenta-cf2133-16",
        porque: "É de pinça, o tipo mais fácil para começar, e tem 16 mm, um diâmetro que pega bem em cabelo curto. Nem tens temperaturas para escolher: trabalha sempre a 180 °C, segundo a Rowenta." },
      { se: { quero: "primeiro", cabelo: "comprido" }, produto: "rowenta-precious-curls-25",
        porque: "É de pinça, o tipo mais fácil para começar, e avisa-te com um som quando o caracol está pronto. Os 25 mm dão caracóis médios, que duram mais em cabelo comprido. Se os queres largos e soltos, o [[babyliss-c332e-32|BaByliss de 32 mm]] é mais indicado." },
      { se: { quero: "primeiro" }, produto: "rowenta-precious-curls-25",
        porque: "É de pinça, o tipo mais fácil para começar, e avisa-te com um som quando o caracol está pronto. Tem um programa para cabelo fino e 8 temperaturas, a partir de 130 °C: em cabelo fino ou pintado, começa pela mais baixa e trabalha com madeixas pequenas." },
      // Enrolar sozinho: o automático (barril de 19 mm).
      { se: { quero: "sozinho", cabelo: "comprido" }, produto: "babyliss-curl-secret-lite",
        porque: "Pões a madeixa e ele enrola-a sozinho; escolhes o sentido e o tempo do caracol. O barril é de 19 mm: dá caracóis certinhos, não largos. Em cabelo comprido e pesado os caracóis abrem com as horas, e um cilindro mais fino ajuda-os a durar." },
      { se: { quero: "sozinho", cabelo: "fino" }, produto: "babyliss-curl-secret-lite",
        porque: "Pões a madeixa e ele enrola-a sozinho; escolhes o sentido e o tempo do caracol. Tem 5 temperaturas, de 150 a 210 °C: em cabelo fino ou pintado, fica-te pelas mais baixas. Segue o manual na quantidade de cabelo de cada madeixa." },
      { se: { quero: "sozinho" }, produto: "babyliss-curl-secret-lite",
        porque: "Pões a madeixa e ele enrola-a sozinho; escolhes o sentido e o tempo do caracol. O barril de 19 mm está entre os diâmetros que melhor funcionam em cabelo curto. Segue o manual na quantidade de cabelo de cada madeixa." },
      // Caracóis largos: o de 32 mm, menos em cabelo curto ("com 32 mm, o cabelo curto mal dá uma volta").
      { se: { quero: "largos", cabelo: "curto" }, produto: "rowenta-precious-curls-25",
        porque: "Em cabelo curto, um modelador de 32 mm mal dá uma volta: fica-te entre os 16 e os 25 mm. Este tem 25 mm, o mais largo desse intervalo, e dá caracóis médios. É de pinça e avisa-te com um som quando o caracol está pronto." },
      { se: { quero: "largos", cabelo: "fino" }, produto: "babyliss-c332e-32",
        porque: "Barril de 32 mm para caracóis largos e ondas soltas, e 10 temperaturas, até 180 °C, para acertares no teu cabelo: em cabelo fino ou pintado, começa pelas mais baixas. Um pouco de laca no fim ajuda os caracóis a durar." },
      { se: { quero: "largos" }, produto: "babyliss-c332e-32",
        porque: "Barril de 32 mm, para caracóis largos e ondas soltas em cabelo médio a comprido, e 10 temperaturas para acertares no teu cabelo. Em cabelo comprido e pesado os caracóis abrem com as horas: se os queres a durar, o [[rowenta-precious-curls-25|Rowenta de 25 mm]] ajuda." },
      // Ar natural: o cónico (pede mais jeito do que um de pinça).
      { se: { quero: "natural", cabelo: "fino" }, produto: "remington-pearl-conico-13-25",
        porque: "Mais fino na ponta e largo na base (13 a 25 mm): os caracóis ficam com um ar mais natural. Tem 9 temperaturas, a partir de 130 °C, com ecrã: em cabelo fino ou pintado, começa pelas mais baixas. Pede mais jeito do que um de pinça." },
      { se: { quero: "natural" }, produto: "remington-pearl-conico-13-25",
        porque: "Mais fino na ponta e largo na base (13 a 25 mm): os caracóis ficam mais apertados em baixo e soltos em cima, com um ar mais natural. A Remington diz que serve para caracóis em espiral e ondas de praia. Pede mais jeito do que um de pinça." },
      // Ondas de praia: a cabeça de três barris (cabelo médio a comprido); em cabelo curto ou fino, o cónico (a Cecotec começa nos 180 °C).
      { se: { quero: "praia", cabelo: "curto" }, produto: "remington-pearl-conico-13-25",
        porque: "A cabeça de três barris da Cecotec é mais indicada para cabelo médio a comprido. Em cabelo curto, este cónico de 13 a 25 mm faz ondas com ar natural: a Remington diz que serve para ondas de praia. Pede mais jeito do que um de pinça." },
      { se: { quero: "praia", cabelo: "fino" }, produto: "remington-pearl-conico-13-25",
        porque: "Cabelo fino ou pintado pede pouco calor, e este começa nos 130 °C. É cónico, de 13 a 25 mm, e a Remington diz que serve para ondas de praia. Pede mais jeito do que um de pinça: experimenta primeiro numa madeixa de trás." },
      { se: { quero: "praia" }, produto: "cecotec-surfcare-multiwaves-5in1",
        porque: "A cabeça de três barris foi feita para isto: ondas de praia, descontraídas e com movimento. E traz mais quatro cabeças, de 9 a 32 mm, para os dias em que queres caracóis. Trabalha a 180 ou a 210 °C: não te esqueças do protetor térmico." }
    ]
  },
  // Lado a lado (03/12): "Escolhes a temperatura" sai da ficha; nas outras colunas, um ponto é o nosso "Compra este
  // se". Medida: o diâmetro da ficha (no automático, o barril; no MultiWaves, da cabeça mais fina à mais larga).
  comparar: {
    titulo: "Os seis lado a lado",
    intro: "As características de cada modelador e o cabelo para que o recomendamos. Toca no nome para saberes mais.",
    cabecalho: "Modelador",
    colunas: [["temperatura", "Escolhes a temperatura"], ["comecar", "Fácil para começar"], ["ondas", "Ondas"], ["curto", "Cabelo curto"], ["comprido", "Cabelo comprido"]],
    marcas: {
      "rowenta-precious-curls-25": ["temperatura", "comecar"],
      "babyliss-c332e-32": ["temperatura", "ondas", "comprido"],
      "remington-pearl-conico-13-25": ["temperatura", "ondas"],
      "babyliss-curl-secret-lite": ["temperatura", "comecar"],
      "cecotec-surfcare-multiwaves-5in1": ["temperatura", "ondas", "comprido"],
      "rowenta-cf2133-16": ["curto"]
    },
    medida: { chave: "Diâmetro", chaves: ["Diâmetro", "Barril"], unidade: "mm", curto: true, fonte: "Diâmetros indicados na página de cada modelador na Amazon.es" },
    nota: "A escolha da temperatura segue as indicações da marca; nas outras colunas, o ponto assinala os usos para que recomendamos cada modelador. O Rowenta trabalha sempre a 180 °C. Quanto mais fino o cilindro, mais pequeno o caracol; no Cecotec, a medida vai da cabeça mais fina à mais larga."
  },
  seccoes: [
    {
      id: "tipos",
      titulo: "«Babyliss», modelador ou ferro de caracóis?",
      html: `
<p>BaByliss é uma marca, mas em Portugal o nome ficou para qualquer modelador de caracóis. Nesta lista há modeladores da BaByliss e de outras marcas. O que interessa é o tipo:</p>
<ul>
<li><strong>De pinça</strong>: um cilindro com uma mola que prende a ponta da madeixa. É o mais fácil para começar ([[rowenta-precious-curls-25|Rowenta Precious Curls]], [[babyliss-c332e-32|BaByliss C332E]], [[rowenta-cf2133-16|Rowenta CF2133]]).</li>
<li><strong>Cónico</strong>: mais fino na ponta e largo na base; dá caracóis com ar mais natural, mas pede mais jeito ([[remington-pearl-conico-13-25|Remington Pearl]]).</li>
<li><strong>Automático</strong>: puxa a madeixa para dentro e enrola-a sozinho ([[babyliss-curl-secret-lite|BaByliss Curl Secret Lite]]).</li>
<li><strong>Ondulador</strong>: dois ou três cilindros lado a lado, que fazem ondas em vez de caracóis. O [[cecotec-surfcare-multiwaves-5in1|Cecotec MultiWaves 5in1]] traz uma cabeça destas e outras quatro para caracóis.</li>
</ul>
<p>Se o que queres é secar e modelar com ar, sem placas quentes, vê as <a href="../alternativas-dyson-airwrap/">alternativas ao Dyson Airwrap</a>.</p>`
    },
    {
      id: "diametro",
      titulo: "Que diâmetro escolher",
      html: `
<p>Quanto mais fino o cilindro, mais pequeno e marcado o caracol:</p>
<ul>
<li><strong>16 a 19 mm</strong>: caracóis pequenos e definidos; o que funciona melhor em cabelo curto.</li>
<li><strong>25 mm</strong>: caracóis médios; o tamanho mais versátil, para cabelo curto a comprido.</li>
<li><strong>32 mm</strong>: caracóis largos e ondas soltas; para cabelo médio a comprido.</li>
<li><strong>Cónico</strong> (por exemplo de 13 a 25 mm): mistura tamanhos na mesma madeixa.</li>
</ul>
<p>Em cabelo comprido e pesado, os caracóis abrem com as horas: um cilindro um pouco mais fino do que o resultado que queres ajuda a que durem.</p>`
    },
    {
      id: "como-fazer",
      titulo: "Como fazer caracóis com o modelador",
      html: `
<ol>
<li>Começa com o cabelo <strong>bem seco</strong> e aplica um <a href="../melhor-protetor-termico/">protetor térmico</a>.</li>
<li>Escolhe a temperatura: mais baixa em cabelo fino, pintado ou descolorado; mais alta em cabelo grosso.</li>
<li>Divide o cabelo em <strong>madeixas pequenas</strong>, de baixo para cima.</li>
<li>Enrola a madeixa à volta do cilindro, afastando-o da raiz, e segura alguns segundos (o manual do teu indica quanto).</li>
<li>Solta e deixa o caracol <strong>arrefecer sem mexer</strong>. Só no fim os abres com os dedos.</li>
</ol>
<p>Usa a luva quando o modelador a traz e pousa-o sempre no suporte ou no tapete. Nos automáticos, segue o manual na quantidade de cabelo de cada madeixa.</p>`
    },
    {
      id: "cabelo-curto-comprido",
      titulo: "Para cabelo curto, fino ou comprido",
      html: `
<h3>Curto</h3>
<p>Cilindros finos (16 a 25 mm). Com 32 mm, o cabelo curto mal dá uma volta.</p>
<h3>Fino</h3>
<p>Temperaturas baixas e madeixas pequenas; um pouco de laca no fim ajuda os caracóis a durar.</p>
<h3>Comprido</h3>
<p>25 mm para caracóis que durem, 32 mm ou ondulador para ondas soltas. O ondulador apanha muito cabelo de cada vez.</p>`
    }
  ],
  faq: [
    ["Qual é o melhor «babyliss» para começar?", "Um modelador de pinça de 25 mm, como o [[rowenta-precious-curls-25|Rowenta Precious Curls]], que tem programas para cabelo fino, normal ou grosso e avisa quando o caracol está pronto. Se não te entendes com a pinça, um automático como o [[babyliss-curl-secret-lite|BaByliss Curl Secret Lite]]."],
    ["Qual é o melhor modelador para cabelo curto?", "Um de cilindro fino, entre 16 e 25 mm. Nesta lista, o [[rowenta-cf2133-16|Rowenta CF2133]] de 16 mm."],
    ["Qual é o melhor modelador para cabelo comprido?", "Para caracóis largos e ondas soltas, um de 32 mm como o [[babyliss-c332e-32|BaByliss C332E]]; para ondas de praia, a cabeça de três barris do [[cecotec-surfcare-multiwaves-5in1|Cecotec MultiWaves 5in1]]."],
    ["Qual é a diferença entre modelador de pinça e cónico?", "O de pinça prende a ponta da madeixa e é mais fácil de usar. O cónico é mais fino na ponta e largo na base: dá caracóis mais naturais, mas pede mais jeito."],
    ["Que temperatura devo usar no modelador?", "Mais baixa em cabelo fino, pintado ou descolorado, e mais alta em cabelo grosso. Começa baixo e sobe só se o caracol não pegar."],
    ["Como faço os caracóis durar mais?", "Cabelo bem seco, madeixas pequenas e deixa cada caracol arrefecer sem mexer. Um pouco de laca no fim ajuda."],
    ["Qual é o modelador de cabelo mais vendido?", "A 30 de dezembro de 2026, o [[cecotec-surfcare-multiwaves-5in1|Cecotec SurfCare MultiWaves]] estava em 2.º lugar entre os modeladores mais vendidos da Amazon.es, o mais alto dos seis deste guia. Mais vendido não quer dizer certo para ti: vê primeiro que caracol queres e o comprimento do teu cabelo."]
  ]
};
