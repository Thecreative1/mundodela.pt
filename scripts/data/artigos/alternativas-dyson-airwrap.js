// Guia: alternativas ao Dyson Airwrap (aprovado a 2026-11-30).
// Procura (radar/2026-11-29-pesquisa-artigos.md + 30/11): Trends PT 12 meses (secador de cabelo = 46): "airwrap" 26,5,
// "dyson airwrap" 23 (pico 86 na Black Friday de 2025), "escova secadora" 8,5, "escova rotativa" 2,3,
// "shark flexstyle" 2,1; "escova de ar", "modelador de ar" e "dupe airwrap" ~0 (não usar como palavras principais).
// Sugestões do Google PT: melhor alternativa ao dyson airwrap, alternativa económica, melhor dupe, melhor imitação;
// melhor escova secadora (e alisadora, rotativa, para cabelo fino, cabelo curto, e modeladora).
// Amazon.es (12 primeiros, compras/mês, Black Friday): "airwrap" 5 200, "moldeador de aire pelo" 6 500,
// "cepillo secador" 6 700. O Dyson Airwrap i.d. tem mil+ compras nas pesquisas de "airwrap".
module.exports = {
  slug: "alternativas-dyson-airwrap",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-secador-de-cabelo", "melhor-modelador-de-cabelo", "melhor-protetor-termico"],
  tema: "cabelo",
  titulo: "Alternativas ao Dyson Airwrap: 5 modeladores e escovas tipo Dyson",
  description: "Modeladores e escovas tipo Dyson: 5 alternativas ao Airwrap na Amazon.es, do Shark FlexStyle à Cecotec com caracóis automáticos, e para que cabelo serve cada uma.",
  h1: "Alternativas ao Dyson Airwrap: qual escolher?",
  migalha: "Alternativas ao Airwrap",
  botaoHome: "Ler o guia: alternativas ao Airwrap",
  eyebrow: "Guia de compra · Aparelhos",
  lead: "O Airwrap seca e modela o cabelo com ar, mas não é a única forma de lá chegar. Escolhemos a dedo cinco alternativas, das que fazem caracóis sozinhas às escovas secadoras simples, com o que cada uma faz bem e onde fica aquém.",
  publicado: "2026-11-30",
  modificado: "2026-11-30",
  leitura: "8 min",
  capa: {
    src: "imagens/revista/ondas-parede-rosa.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mulher de cabelo comprido com ondas largas, encostada a uma parede rosa",
    credito: "Foto: averie woodard / Unsplash" // https://unsplash.com/photos/4nulm-JUYFo, licença confirmada a 30/11; cortada para 16:9
  },
  escolhas: [
    "cecotec-ceramiccare-14in1-airglisse",
    "shark-flexstyle",
    "babyliss-air-wand",
    "babyliss-smooth-finish-1200",
    "revlon-salon-one-step"
  ],
  respostaRapida: [
    ["Queres o \"tipo Airwrap\" completo, com caracóis automáticos", "cecotec-ceramiccare-14in1-airglisse"],
    ["Queres secador e modelador num só aparelho", "shark-flexstyle"],
    ["Queres secar e alisar logo do cabelo molhado", "babyliss-air-wand"],
    ["Queres uma escova secadora simples e leve", "babyliss-smooth-finish-1200"],
    ["Queres volume com escova oval", "revlon-salon-one-step"]
  ],
  // Teste de 2 perguntas (03/12, pedido do utilizador, como nos guias do óleo, do secador, das pranchas e dos
  // modeladores). Cada resposta sai do que o guia já diz: "Compra este se" / "Evita este se", factos da ficha e a
  // secção "Como escolher" (fino ou curto: escovas pequenas e temperaturas baixas; comprido e grosso: escovas
  // grandes, como a oval da Revlon; caracóis: cilindros Coanda). A primeira regra que bate ganha; o build confirma
  // que as 12 combinações têm resposta.
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre a tua alternativa",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "cabelo", texto: "Como é o teu cabelo?", opcoes: [
        ["curto", "Curto ou fino"],
        ["medio", "Médio"],
        ["comprido", "Comprido ou grosso"]
      ] },
      { id: "quero", texto: "O que queres fazer?", opcoes: [
        ["caracois", "Caracóis que se enrolam sozinhos"],
        ["umso", "Secador e modelador num só"],
        ["molhado", "Secar e alisar logo do banho"],
        ["volume", "Um brushing liso com volume"]
      ] }
    ],
    regras: [
      // Caracóis automáticos: os cilindros Coanda da Cecotec (a mais completa).
      { se: { quero: "caracois", cabelo: "curto" }, produto: "cecotec-ceramiccare-14in1-airglisse",
        porque: "Para caracóis sem pinças nem placas, precisas de cilindros com efeito Coanda: esta traz dois que, segundo a Cecotec, enrolam o cabelo sozinhos, e 14 cabeças para secar, alisar e dar volume. Em cabelo curto ou fino, começa pela mais baixa das 3 temperaturas." },
      { se: { quero: "caracois" }, produto: "cecotec-ceramiccare-14in1-airglisse",
        porque: "A que mais se aproxima da ideia do Airwrap: dois cilindros que, segundo a Cecotec, enrolam o cabelo sozinhos, e 14 cabeças para secar, alisar e dar volume. Usa-os com o cabelo húmido, não encharcado. A comparação com o Dyson é pela ideia, não pelo resultado." },
      // Um só aparelho: o Shark, que também seca o cabelo todo como um secador.
      { se: { quero: "umso" }, produto: "shark-flexstyle",
        porque: "Seca o cabelo todo como um secador normal quando tens pressa e passa a modelador quando tens tempo, com dois cilindros de caracóis automáticos (Coanda), escova redonda e concentrador. Se queres muitas cabeças diferentes, a [[cecotec-ceramiccare-14in1-airglisse|Cecotec]] traz 14." },
      // Do banho ao liso: a Air Wand, pensada para começar no molhado.
      { se: { quero: "molhado", cabelo: "curto" }, produto: "babyliss-air-wand",
        porque: "Usas logo com o cabelo molhado: seca, alisa e dá volume ao mesmo tempo, sem trocar de cabeças. Em cabelo curto ou fino, usa pouco calor: o modo Ultra Care alterna ar quente e frio para regular a temperatura." },
      { se: { quero: "molhado" }, produto: "babyliss-air-wand",
        porque: "Sais do banho e usas logo com o cabelo molhado: seca, alisa e dá volume ao mesmo tempo, sem trocar de cabeças. Leve na mão (442 g), com um modo que alterna ar quente e frio para regular a temperatura." },
      // Brushing com volume: cabelo curto → escovas pequenas da Smooth Finish; médio a comprido → a oval da Revlon.
      { se: { quero: "volume", cabelo: "curto" }, produto: "babyliss-smooth-finish-1200",
        porque: "Para cabelo curto, escovas pequenas: esta traz de 20 e de 25 mm, além de uma térmica de 38 mm para dar volume, e 3 níveis de calor. A escova oval da [[revlon-salon-one-step|Revlon]] é grande para cabelo curto." },
      { se: { quero: "volume", cabelo: "medio" }, produto: "revlon-salon-one-step",
        porque: "A escova oval que seca e dá volume num só passo, num brushing liso. Se preferes um aparelho leve, a [[babyliss-smooth-finish-1200|BaByliss Smooth Finish]] pesa 426 g e traz três escovas de tamanhos diferentes e um acessório para alisar." },
      { se: { quero: "volume" }, produto: "revlon-salon-one-step",
        porque: "Cabelo comprido e grosso pede uma escova grande, como esta oval: seca e dá volume num só passo, num brushing liso. Esta edição traz uma bolsa para a guardares." }
    ]
  },
  // Lado a lado (03/12): "Caracóis automáticos" e "Também é secador" saem da ficha; nas outras colunas, um ponto é o
  // nosso "Compra este se". Peso da ficha ("Como escolher" fala dele: segura-se com o braço levantado).
  comparar: {
    titulo: "As cinco lado a lado",
    intro: "O que diz a ficha de cada aparelho e para que cabelo escolhemos cada um. Toca no nome para ver a ficha.",
    cabecalho: "Aparelho",
    colunas: [["caracois", "Caracóis automáticos"], ["secador", "Também é secador"], ["molhado", "Do cabelo molhado"], ["liso", "Liso com volume"], ["curto", "Cabelo curto"]],
    marcas: {
      "cecotec-ceramiccare-14in1-airglisse": ["caracois"],
      "shark-flexstyle": ["caracois", "secador"],
      "babyliss-air-wand": ["molhado", "liso"],
      "babyliss-smooth-finish-1200": ["curto"],
      "revlon-salon-one-step": ["liso"]
    },
    medida: { chave: "Peso", unidade: "g", curto: true, fonte: "Peso da página de cada aparelho na Amazon.es" },
    nota: "Os caracóis automáticos e o modo secador vêm da ficha de cada aparelho; nas outras colunas, um ponto quer dizer que é para isso que o escolhemos. O peso conta: vais segurar o aparelho com o braço levantado."
  },
  seccoes: [
    {
      id: "o-que-faz",
      titulo: "O que faz o Airwrap (e o que procurar numa alternativa)",
      html: `
<p>O Dyson Airwrap seca e modela só com ar. Para os caracóis, a Dyson diz que usa o <strong>efeito Coanda</strong>: o ar a passar à volta do cilindro puxa o cabelo e enrola-o sozinho, sem pinças nem placas.</p>
<p>Há dois tipos de alternativas, e convém saber qual queres antes de comprar:</p>
<ul>
<li><strong>Modeladores multifunções "tipo Airwrap"</strong>: várias cabeças, incluindo cilindros que, segundo as marcas, enrolam o cabelo com o mesmo efeito. Nesta lista, a [[cecotec-ceramiccare-14in1-airglisse|Cecotec CeramicCare 14 in1]] e o [[shark-flexstyle|Shark FlexStyle]].</li>
<li><strong>Escovas secadoras</strong>: uma escova com ar quente que seca e dá forma ao mesmo tempo. Não fazem caracóis sozinhas, mas são mais simples e leves. Nesta lista, a [[babyliss-air-wand|BaByliss Air Wand]], a [[babyliss-smooth-finish-1200|BaByliss Smooth Finish]] e a [[revlon-salon-one-step|Revlon One-Step]].</li>
</ul>
<p>Se o que queres é sobretudo um <strong>brushing liso com volume</strong>, uma escova secadora chega. Se queres <strong>caracóis e ondas</strong> sem modelador de placas, procura cilindros "Coanda".</p>`
    },
    {
      id: "como-escolher",
      titulo: "Como escolher",
      html: `
<h3>Motor e potência</h3>
<p>Os modeladores "tipo Airwrap" usam motores sem escovas, que rodam muito depressa (a Cecotec indica 110 000 rpm) e empurram muito ar com menos calor. Por isso os watts não se comparam diretamente com os de um secador: 1400 W num destes não é "fraco".</p>
<h3>Cabeças e acessórios</h3>
<p>Mais cabeças dão mais opções, mas também mais coisas para guardar. Pensa no que vais usar de facto: para a maioria, um cilindro de caracóis, uma escova redonda e uma de alisar chegam.</p>
<h3>Peso</h3>
<p>Vais segurar o aparelho com o braço levantado. A [[babyliss-smooth-finish-1200|BaByliss Smooth Finish]] pesa 426 g e a [[babyliss-air-wand|BaByliss Air Wand]] 442 g; a [[shark-flexstyle|Shark FlexStyle]] chega aos 700 g.</p>
<h3>Para o teu tipo de cabelo</h3>
<ul>
<li><strong>Fino ou curto</strong>: escovas mais pequenas e temperaturas baixas. A Smooth Finish traz escovas de 20 e 25 mm.</li>
<li><strong>Comprido e grosso</strong>: escovas grandes, como a escova oval da Revlon.</li>
<li><strong>Para caracóis e ondas</strong>: cilindros com efeito Coanda ([[cecotec-ceramiccare-14in1-airglisse|Cecotec]] ou [[shark-flexstyle|Shark]]), com o cabelo húmido e não encharcado.</li>
</ul>`
    },
    {
      id: "vale-a-pena-dyson",
      titulo: "E o Dyson Airwrap, vale a pena?",
      html: `
<p>Continua a ser o mais procurado: nas pesquisas de "airwrap" da Amazon.es, o Airwrap i.d. tinha mais de mil compras no último mês, a 30 de novembro de 2026. Se o orçamento chega e queres a marca, é a referência.</p>
<p>As alternativas fazem o mesmo tipo de trabalho e algumas usam a mesma ideia (ar e efeito Coanda), mas não esperes resultados iguais só porque a tecnologia tem o mesmo nome. Compara pelo que precisas: caracóis automáticos, secar do molhado ou só um brushing com volume.</p>`
    },
    {
      id: "como-usar",
      titulo: "Como usar sem estragar o cabelo",
      html: `
<ul>
<li>tira o excesso de água com a toalha: a maioria funciona melhor com o cabelo húmido do que encharcado (a [[babyliss-air-wand|Air Wand]] é pensada para começar no molhado; confirma no manual do teu);</li>
<li>aplica um <a href="../melhor-protetor-termico/">protetor térmico</a> antes;</li>
<li>começa com a temperatura média e só sobe se for preciso;</li>
<li>faz madeixas pequenas e acaba com ar frio para fixar.</li>
</ul>
<p>Se o cabelo começar a partir ou a ficar muito seco, dá-lhe uns dias de folga e fala com o teu cabeleireiro.</p>`
    }
  ],
  faq: [
    ["Qual é a melhor alternativa ao Dyson Airwrap?", "Depende do que queres. Para o \"tipo Airwrap\" completo, com caracóis automáticos, a [[cecotec-ceramiccare-14in1-airglisse|Cecotec CeramicCare 14 in1]] é a mais comprada na Amazon.es. Para secador e modelador num só, o [[shark-flexstyle|Shark FlexStyle]]. Se só queres secar e dar forma, uma escova secadora como a [[babyliss-smooth-finish-1200|BaByliss Smooth Finish]] chega."],
    ["O que é o efeito Coanda?", "É a tendência de um fluxo de ar para seguir uma superfície curva. A Dyson e algumas alternativas usam-no para o ar enrolar o cabelo à volta do cilindro sozinho, sem pinças nem placas."],
    ["Uma escova secadora estraga o cabelo?", "Como qualquer aparelho de calor, pode estragar se usares muito calor todos os dias. Usa protetor térmico, temperatura média e acaba com ar frio."],
    ["Escova secadora ou secador?", "O secador seca mais depressa o cabelo todo; a escova secadora seca e dá forma ao mesmo tempo, o que poupa um passo se gostas de brushing. Há quem use os dois: secador até quase seco, escova no fim."],
    ["Posso usar uma escova secadora no cabelo molhado?", "Algumas, como a [[babyliss-air-wand|BaByliss Air Wand]], são pensadas para começar no molhado. A maioria funciona melhor com o cabelo húmido, depois da toalha. Confirma no manual da tua."],
    ["Qual é a escova secadora mais vendida?", "Nas pesquisas da Amazon.es a 30 de novembro de 2026, as alternativas ao Airwrap com mais compras no último mês eram a [[cecotec-ceramiccare-14in1-airglisse|Cecotec CeramicCare 14 in1]] e a [[babyliss-smooth-finish-1200|BaByliss Smooth Finish 1200]], ambas com mais de mil compras."],
    ["Existe uma imitação do Dyson Airwrap?", "Nesta lista não há imitações: há aparelhos de outras marcas com a mesma ideia. A [[cecotec-ceramiccare-14in1-airglisse|Cecotec CeramicCare 14 in1]] e o [[shark-flexstyle|Shark FlexStyle]] trazem cilindros que, segundo as marcas, enrolam o cabelo com o efeito Coanda, como o Airwrap. A comparação é pela ideia, não pelo resultado: não esperes resultados iguais só porque a tecnologia tem o mesmo nome."],
    ["Qual é o melhor secador tipo Dyson?", "Se queres um só aparelho que seque como um secador e modele como o Airwrap, o [[shark-flexstyle|Shark FlexStyle]]: passa de secador a modelador, com dois cilindros de caracóis automáticos (Coanda), uma escova redonda e um concentrador. Se procuras só um secador, o nosso guia dos secadores tem sete escolhas, uma para cada situação."]
  ]
};
