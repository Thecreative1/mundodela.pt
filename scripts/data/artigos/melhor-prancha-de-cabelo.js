// Guia: as 5 melhores pranchas de cabelo (aprovado a 2026-11-30).
// Procura (radar/2026-11-29-pesquisa-artigos.md): Trends PT "prancha de cabelo" 13 + "alisador de cabelo" 6
// (secador = 46), picos no Natal; Amazon.es "plancha de pelo" 14 500 compras/mês nos 12 primeiros (Black Friday).
// Sugestões do Google PT: melhores pranchas de cabelo, deco, profissional, que não danifica, a vapor, 2026,
// para uso doméstico, qualidade preço. Ignoradas (Brasil): progressiva, custo benefício.
module.exports = {
  slug: "melhor-prancha-de-cabelo",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-protetor-termico", "melhor-secador-de-cabelo", "alternativas-dyson-airwrap"],
  tema: "cabelo", // assinado por Sofia Almeida (autora do tema); reescrito na voz dela a 02/12
  titulo: "As 5 melhores pranchas de cabelo de 2027: qual escolher",
  resumo: "Cabelo fino, grosso ou comprido? Compara cinco pranchas e vê que temperatura usar em cada caso.", // só na homepage
  description: "As 5 melhores pranchas de cabelo à venda na Amazon.es: para que cabelo serve cada uma, o que não faz e como escolher (temperatura, placas, largura) sem estragar o cabelo.",
  h1: "As 5 melhores pranchas de cabelo: qual é a certa para ti?",
  migalha: "Prancha de cabelo",
  botaoHome: "Ler o guia: as 5 melhores pranchas",
  eyebrow: "Guia de compra · Aparelhos",
  lead: "Cabelo fino que pede pouco calor, cabelo grosso que não se rende à primeira, cabelo comprido que parece nunca mais acabar: cada um pede uma prancha diferente. Escolhemos a dedo cinco, uma para cada caso. Depois, as temperaturas, as placas e os gestos que poupam o teu cabelo.",
  publicado: "2026-11-30",
  modificado: "2026-12-02",
  confirmado: "2026-12-30", // vendedor e stock de todas as escolhas, pela Creators API
  leitura: "9 min",
  capa: {
    src: "imagens/revista/prancha-alisar-salao.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mãos a alisar cabelo escuro com uma prancha, num salão",
    credito: "Foto: Amari Shutters / Unsplash" // https://unsplash.com/photos/pP-PLW7x2mA, licença Unsplash confirmada a 29/11
  },
  escolhas: [
    "remington-s8593-ecra-digital",
    "ghd-gold",
    "remington-ceramic-slim",
    "babyliss-st393e",
    "remington-pro-ceramic-extra-s5525"
  ],
  respostaRapida: [
    ["Queres uma para todos os dias, com a temperatura à vista", "remington-s8593-ecra-digital"],
    ["Queres ligar e alisar, sem escolher temperaturas", "ghd-gold"],
    ["É a tua primeira prancha, ou vai contigo na mala", "remington-ceramic-slim"],
    ["O teu cabelo é grosso ou tem muito frizz", "babyliss-st393e"],
    ["Tens cabelo comprido e as manhãs são curtas", "remington-pro-ceramic-extra-s5525"]
  ],
  // Teste de 2 perguntas (03/12, pedido do utilizador, como nos guias do óleo e do secador). Cada resposta sai do
  // que o guia já diz: "Compra este se" / "Evita este se", factos da ficha e as secções ("Vale a pena uma ghd?":
  // para cabelo muito fino, melhor uma prancha em que escolhes a temperatura). A primeira regra que bate ganha;
  // o build confirma que as 16 combinações têm resposta.
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre a tua prancha",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "cabelo", texto: "Como é o teu cabelo?", opcoes: [
        ["fino", "Fino, pintado ou com madeixas"],
        ["grosso", "Grosso, ondulado ou com muito frizz"],
        ["comprido", "Comprido ou com muito volume"],
        ["normal", "Curto a médio, sem nada de especial"]
      ] },
      { id: "quero", texto: "O que procuras numa prancha?", opcoes: [
        ["dia", "Alisar no dia a dia"],
        ["ondas", "Fazer também ondas ou caracóis"],
        ["simples", "Ligar e alisar, sem escolher temperaturas"],
        ["viagem", "Uma leve, para começar ou viajar"]
      ] }
    ],
    regras: [
      // Sem temperaturas para escolher só há a ghd Gold (185 °C fixos); para cabelo fino o guia prefere escolher.
      { se: { quero: "simples", cabelo: "fino" }, produto: "remington-s8593-ecra-digital",
        porque: "Para cabelo fino, uma prancha em que escolhes a temperatura serve-te melhor do que uma fixa nos 185 °C, como a [[ghd-gold|ghd Gold]]. Nesta vês o nível no ecrã, a partir de 160 °C, e um sensor regula a temperatura, segundo a Remington." },
      { se: { quero: "simples", cabelo: "grosso" }, produto: "ghd-gold",
        porque: "É a única das cinco sem temperaturas para escolher: liga e trabalha sempre a 185 °C. Se o teu cabelo só alisa com as temperaturas mais altas, a [[babyliss-st393e|BaByliss ST393E]] chega aos 235 °C, mas aí escolhes o nível." },
      { se: { quero: "simples" }, produto: "ghd-gold",
        porque: "Nada de temperaturas para escolher: liga e, ao fim de 30 segundos segundo a ghd, está pronta a 185 °C. Desliga sozinha ao fim de 30 minutos sem uso. É de gama alta: se só a usas de vez em quando, as Remington fazem o essencial." },
      // Ondas: placas estreitas ou com contornos (S8593, ghd Gold); a Pro-Ceramic Extra, de placas largas, não.
      { se: { quero: "ondas", cabelo: "fino" }, produto: "remington-s8593-ecra-digital",
        porque: "Placas estreitas, que rodam com facilidade e dão para fazer ondas, e a temperatura à vista no ecrã, a partir de 160 °C. Em cabelo fino, começa no nível mais baixo e só sobes se não resultar." },
      { se: { quero: "ondas" }, produto: "ghd-gold",
        porque: "Placas com contornos, pensadas para alisar mas também para ondas e caracóis, sempre a 185 °C. É de gama alta: se não a vais usar muitas vezes, a [[remington-s8593-ecra-digital|Remington S8593]], de placas estreitas, também faz ondas." },
      // Leve, para começar ou viajar: a Ceramic Slim; com muito cabelo, o aviso do "Evita este se" dela.
      { se: { quero: "viagem", cabelo: "comprido" }, produto: "remington-ceramic-slim",
        porque: "Pesa 272 g, tem tensão universal e as placas fecham para ir na mala. Para alisar muito cabelo todos os dias, as placas finas pedem mais passagens: a [[remington-pro-ceramic-extra-s5525|Remington Pro-Ceramic Extra]], de placas largas, também tem tensão universal." },
      { se: { quero: "viagem", cabelo: "grosso" }, produto: "remington-ceramic-slim",
        porque: "Pesa 272 g, tem tensão universal e as placas fecham para ir na mala. Se alisas cabelo grosso todos os dias, as placas finas pedem mais passagens; em casa, a [[babyliss-st393e|BaByliss ST393E]] é a pensada para isso." },
      { se: { quero: "viagem" }, produto: "remington-ceramic-slim",
        porque: "Leve (272 g) e simples, é uma boa primeira prancha. As placas fecham para ir na mala, traz capa resistente ao calor e tem tensão universal para usares em qualquer país." },
      // Dia a dia: grosso → BaByliss; comprido → Pro-Ceramic Extra; o resto → S8593.
      { se: { cabelo: "grosso" }, produto: "babyliss-st393e",
        porque: "Para o cabelo que resiste à prancha: chega aos 235 °C e tem função iónica contra o frizz, segundo a BaByliss. Traz um tapete para a pousares ainda quente." },
      { se: { cabelo: "comprido" }, produto: "remington-pro-ceramic-extra-s5525",
        porque: "Placas largas que apanham mais cabelo de cada vez: em cabelo comprido, alisas em menos passagens. Tem ecrã com 10 níveis de temperatura e desliga sozinha ao fim de 60 minutos." },
      { se: {}, produto: "remington-s8593-ecra-digital",
        porque: "Escolhes a temperatura no ecrã, de 160 a 230 °C, e um sensor regula a temperatura, segundo a Remington. As placas estreitas também te deixam fazer ondas." }
    ]
  },
  // Lado a lado (03/12): "Escolhes a temperatura" e "Tensão universal" saem da ficha; nas outras colunas, um ponto
  // é o nosso "Compra este se". Peso da ficha (a da BaByliss não o diz: fica "—").
  comparar: {
    titulo: "As cinco lado a lado",
    intro: "As características de cada prancha e o cabelo para que a recomendamos. Toca no nome para saberes mais.",
    cabecalho: "Prancha",
    colunas: [["temperatura", "Escolhes a temperatura"], ["ondas", "Ondas e caracóis"], ["grosso", "Cabelo grosso"], ["comprido", "Cabelo comprido"], ["viagem", "Tensão universal"]],
    marcas: {
      "remington-s8593-ecra-digital": ["temperatura", "ondas"],
      "ghd-gold": ["ondas", "viagem"],
      "remington-ceramic-slim": ["temperatura", "viagem"],
      "babyliss-st393e": ["temperatura", "grosso"],
      "remington-pro-ceramic-extra-s5525": ["temperatura", "comprido", "viagem"]
    },
    medida: { chave: "Peso", chaves: ["Peso", "Peso e voltagem"], unidade: "g", curto: true, fonte: "Pesos indicados na página de cada prancha na Amazon.es" },
    nota: "A escolha da temperatura e a tensão universal seguem as indicações da marca; nas outras colunas, o ponto assinala os usos para que recomendamos cada prancha. A ghd Gold trabalha sempre a 185 °C."
  },
  seccoes: [
    {
      id: "como-escolher",
      titulo: "Como escolher uma prancha",
      html: `
<p>Antes da marca, olha para o teu cabelo. São três perguntas: quanto calor aguenta, quanto cabelo tens e o que queres fazer com ele além de alisar.</p>
<h3>Temperatura: quanto menos, melhor</h3>
<p>Cabelo fino, pintado ou com madeixas alisa com pouco calor; cabelo grosso ou com muito frizz pede as temperaturas mais altas. Por isso vale a pena poderes escolher, e veres no ecrã em que nível estás. A [[remington-pro-ceramic-extra-s5525|Remington Pro-Ceramic Extra]] tem dez níveis, a [[remington-ceramic-slim|Ceramic Slim]] oito e a [[remington-s8593-ecra-digital|Remington S8593]] cinco. A exceção é a [[ghd-gold|ghd Gold]]: trabalha sempre a 185 °C e não há nada para regular.</p>
<h3>Placas: o revestimento conta menos do que parece</h3>
<p>Cerâmica, turmalina, titânio, queratina: as cinco desta lista têm placas de cerâmica, cada uma com o seu acrescento. As marcas dizem que estes revestimentos espalham o calor por igual e ajudam a placa a deslizar. No dia a dia, pesa mais a temperatura que escolhes e quantas vezes passas a prancha na mesma madeixa.</p>
<h3>Largura: estreitas para ondas, largas para cabelo comprido</h3>
<ul>
<li><strong>Estreitas</strong> (como na [[remington-s8593-ecra-digital|Remington S8593]] e na [[remington-ceramic-slim|Ceramic Slim]]): chegam perto da raiz, rodam com facilidade e dão para fazer ondas.</li>
<li><strong>Largas</strong> (como na [[remington-pro-ceramic-extra-s5525|Remington Pro-Ceramic Extra]]): apanham mais cabelo de cada vez. Em cabelo comprido, são menos passagens e menos tempo ao espelho.</li>
</ul>
<h3>Os pormenores que fazem diferença</h3>
<p>Um <strong>desligar automático</strong> tira-te a dúvida de ter deixado a prancha ligada ao sair de casa: a ghd Gold desliga ao fim de 30 minutos sem uso, a Ceramic Slim e a Pro-Ceramic Extra ao fim de 60. O <strong>cabo giratório</strong> evita que o fio se enrole enquanto alisas. E, se viajas para fora da Europa, procura <strong>tensão universal</strong>: têm-na a ghd Gold, a Ceramic Slim e a Pro-Ceramic Extra.</p>`
    },
    {
      id: "vale-a-pena-ghd",
      titulo: "Vale a pena uma ghd?",
      html: `
<p>É a pergunta de quem vê a [[ghd-gold|ghd Gold]] ao lado das Remington. A resposta depende de quantas vezes pegas na prancha.</p>
<p>A ghd Gold é uma prancha profissional, de gama alta. O que a distingue, segundo a ghd: dois sensores, um em cada placa, a manter os 185 °C; placas com contornos, pensadas para alisar mas também para ondas e caracóis; e um corpo de 380 g com tensão universal. Se a usas quase todos os dias e não queres pensar em níveis, faz sentido.</p>
<p>Se a prancha sai da gaveta ao fim de semana ou para uma ocasião, a [[remington-s8593-ecra-digital|Remington S8593]] ou a [[remington-ceramic-slim|Ceramic Slim]] fazem o essencial. E se o teu cabelo é muito fino, uma prancha em que escolhes a temperatura serve-te melhor do que uma fixa nos 185 °C.</p>`
    },
    {
      id: "sem-estragar",
      titulo: "Prancha que não danifica: existe?",
      html: `
<p>É uma das perguntas mais frequentes, e a resposta honesta é não: nenhuma prancha é inofensiva. Calor alto, todos os dias, acaba por se notar no cabelo. O que conta mais do que o aparelho são os gestos:</p>
<ul>
<li><strong>cabelo bem seco</strong>, sempre (e confirma no manual da tua prancha);</li>
<li>um <a href="../melhor-protetor-termico/">protetor térmico</a> antes de começar;</li>
<li><strong>a temperatura mais baixa</strong> que resulte no teu cabelo: começa em baixo e só sobes se não alisar;</li>
<li><strong>madeixas finas e uma passagem lenta</strong>, em vez de várias rápidas;</li>
<li><strong>dias de folga</strong> sempre que puderes.</li>
</ul>
<p>Os sensores da [[remington-s8593-ecra-digital|Remington S8593]] e da [[ghd-gold|ghd Gold]] servem, segundo as marcas, para regular a temperatura. Ajudam, mas não fazem o trabalho por ti. Se o cabelo começar a partir ou a ficar áspero, fala com o teu cabeleireiro.</p>`
    },
    {
      id: "vapor",
      titulo: "E as pranchas a vapor?",
      html: `
<p>As pranchas a vapor têm um pequeno depósito de água e soltam vapor enquanto alisam; as marcas dizem que assim o cabelo precisa de menos calor. Ficaram fora desta lista porque nenhuma está entre as mais compradas na Amazon.es. Se te apetece experimentar uma, vê duas coisas antes: a temperatura mínima e se o depósito é fácil de encher e de limpar.</p>`
    },
    {
      id: "deco",
      titulo: "E os testes da DECO?",
      html: `
<p>A DECO PROteste testa pranchas em laboratório e publica os resultados no site, parte deles só para assinantes. Se queres números de laboratório, é lá que os encontras.</p>
<p>Este guia faz outra coisa: parte das pranchas mais vendidas, escolhe a dedo, lê o que cada marca publica e diz-te, sem rodeios, para que cabelo serve cada uma e onde fica aquém.</p>`
    }
  ],
  faq: [
    ["Qual é a melhor temperatura para a prancha de cabelo?", "Depende do teu cabelo. Regra geral, cabelo fino ou pintado pede temperaturas mais baixas e cabelo grosso ou com muito frizz as mais altas. Começa em baixo e sobe só se o cabelo não alisar numa passagem."],
    ["A prancha estraga o cabelo?", "O calor a mais estraga. Usa a prancha só no cabelo bem seco, com protetor térmico, na temperatura mais baixa que resulte e com uma passagem lenta por madeixa. E dá-lhe dias de folga."],
    ["Prancha de cerâmica ou de titânio?", "As marcas dizem que os dois revestimentos espalham bem o calor. No dia a dia, pesa mais a temperatura que usas e o número de passagens do que o nome do revestimento."],
    ["Posso usar a prancha no cabelo molhado?", "Não, a não ser que o manual da tua prancha diga o contrário: as pranchas comuns são para cabelo bem seco."],
    ["Placas largas ou estreitas?", "Estreitas para cabelo curto a médio e para fazer ondas; largas para cabelo comprido, porque apanham mais cabelo de cada vez e acabas mais depressa."],
    ["Qual é a prancha de cabelo mais vendida?", "Nas pesquisas de pranchas da Amazon.es, as duas com mais compras no último mês eram, a 29 de novembro de 2026, a [[remington-s8593-ecra-digital|Remington com ecrã digital (S8593)]] e a [[ghd-gold|ghd Gold]], ambas com mais de 3 mil compras."]
  ]
};
