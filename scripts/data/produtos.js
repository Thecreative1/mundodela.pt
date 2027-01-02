// Catálogo da loja. Uma só fonte para os cartões do guia e da loja.
// Regras: só factos publicados pela marca na Amazon.es (data em `fonte`), sem preços, sem estrelas,
// sem copiar texto da Amazon. "compraSe"/"evitaSe" são decisão nossa e têm de bater com os factos.
// Verificado a 2026-11-27: os 4 em stock, vendidos e enviados pela Amazon.
// 2026-11-30: entram 3 secadores, 3 protetores térmicos e 5 pranchas, verificados a 2026-11-29 (ver `fonte` de
// cada um e radar/2026-11-29-pesquisa-artigos.md, com o que ficou de fora e porquê).
// 2026-11-30: entram 5 escovas secadoras e modeladores de ar (guia das alternativas ao Airwrap), verificados a 30/11.
// 2026-11-30: entram 6 óleos de cabelo (guia dos óleos), verificados a 30/11.
// 2026-11-30: entram 5 máscaras de cabelo (guia das máscaras), verificadas a 30/11.
// 2026-11-30: entram 6 modeladores de caracóis e ondas (guia dos modeladores), verificados a 30/11.
// 2026-11-30: entram 5 vernizes efeito gel (1.º guia de unhas), verificados a 30/11. Só efeito gel: os vernizes gel
// com lâmpada, kits e lâmpadas mais comprados na Amazon.es são de vendedores terceiros (decisão do utilizador, 30/11).
// 2026-11-30: entram 4 produtos de retinol (1.º guia de pele), verificados a 30/11. Tema de saúde: só concentração,
// forma de uso e avisos publicados pela marca.
module.exports = [
  {
    slug: "nyx-epic-ink-liner-preto",
    asin: "B074Y8LM6T",
    nome: "NYX Professional Makeup Epic Ink Liner Preto",
    categoria: "delineadores-de-olhos",
    papel: "Para desenhar uma asa fina com pincel flexível",
    porque: "Para uma asa curta, usa só a ponta do pincel. Quando a direção estiver marcada, muda ligeiramente a inclinação da caneta para unir o traço à raiz das pestanas.",
    compraSe: "gostas de uma ponta flexível e queres variar a espessura do traço.",
    evitaSe: "preferes um lápis esfumável ou uma ponta rígida para marcar o canto.",
    factos: [["Tom", "Preto"], ["Aplicador", "Pincel flexível"]],
    fonte: {data: "2026-12-08", vendedor: "Amazon", marca: "https://www.nyxcosmetics.co.uk/eyes/eyeliner/epic-ink-liner/NYX_409.html?dwvar_NYX__409_color=Black"}
  },
  {
    slug: "essence-24ever-ink-liner-preto",
    asin: "B084GXC77H",
    nome: "Essence 24ever Ink Liner Intense Black",
    categoria: "delineadores-de-olhos",
    papel: "Para um traço preto de acabamento mate",
    porque: "A Essence descreve um delineador líquido preto de acabamento mate. Podes fazer pequenos traços desde o canto exterior até às pestanas e unir apenas os pontos que ainda precisarem de cor.",
    compraSe: "procuras um acabamento mate numa caneta de delineador líquido.",
    evitaSe: "costumas esbater o traço com um pincel ou preferes um acabamento castanho.",
    factos: [["Tom", "Intense Black"], ["Acabamento", "Mate"]],
    fonte: {data: "2026-12-08", vendedor: "Amazon", marca: "https://www.essence.eu/en-gb/p/925436/24ever-ink-liner"}
  },
  {
    slug: "rimmel-lasting-finish-cappuccino",
    asin: "B08CFSS35N",
    nome: "Rimmel Lasting Finish Lápis de Lábios 705 Cappuccino",
    categoria: "batons-e-lapis-de-labios",
    papel: "Para dar profundidade aos cantos",
    porque: "Quando queres um contorno castanho visível, aplica o Cappuccino em traços curtos e esbate a linha para dentro. Se a cor se destacar muito dos teus lábios, usa-a só nos cantos e leva o batom até perto do traço.",
    compraSe: "gostas de um contorno castanho esbatido e queres conjugá-lo com batom nude.",
    evitaSe: "preferes um lápis rosado ou queres um traço que se confunda com uma cor de lábios muito clara.",
    factos: [["Tom", "705 Cappuccino"], ["Formato", "Lápis de lábios"]],
    fonte: {data: "2026-12-08", vendedor: "Amazon", marca: "https://www.rimmellondon.com/en-au/lips/lip-pencils/lasting-finish-lip-liner?shade=705-cappuccino"}
  },
  {
    slug: "revlon-super-lustrous-blushing-nude",
    asin: "B07K5GGDDP",
    nome: "Revlon Super Lustrous 637 Blushing Nude",
    categoria: "batons-e-lapis-de-labios",
    papel: "Para preencher com uma camada de cor cremosa",
    porque: "O Blushing Nude é uma opção em barra cremosa para aplicar no centro e levar aos poucos na direção do contorno. Compara a cor junto a uma janela e experimenta a primeira camada antes de acrescentares gloss.",
    compraSe: "preferes um batom em barra para construir a cor em camadas.",
    evitaSe: "procuras um acabamento totalmente mate ou um nude mais claro do que esta referência.",
    factos: [["Tom", "637 Blushing Nude"], ["Formato", "Barra cremosa"], ["Peso", "4,2 g"]],
    fonte: {data: "2026-12-08", vendedor: "Amazon (título lido pela Creators API)", marca: "https://www.revlon.com/products/super-lustrous-lipstick-with-moisturizing-formula"}
  },
  {
    slug: "opi-funny-bunny-nail-lacquer",
    asin: "B004CA8TXE",
    nome: "OPI Nail Lacquer Funny Bunny",
    categoria: "vernizes-classicos",
    papel: "Para o branco leitoso com alguma transparência",
    porque: "Este branco suave deixa alguma transparência, segundo a OPI. Experimenta camadas finas para construir a cor. É a versão clássica do tom usado na manicura que inspirou o tutorial.",
    compraSe: "queres construir um branco leitoso com verniz que seca ao ar.",
    evitaSe: "preferes que o próprio verniz já tenha um reflexo perolado.",
    factos: [["Tom", "Funny Bunny"], ["Formato", "Nail Lacquer"]],
    fonte: {data: "2026-12-08", vendedor: "Amazon", marca: "https://www.opi.com/products/nail-lacquer-funny-bunny"}
  },
  {
    slug: "opi-kyoto-pearl-nail-lacquer",
    asin: "B004NMTO8K",
    nome: "OPI Nail Lacquer Kyoto Pearl",
    categoria: "vernizes-classicos",
    papel: "Para obter o reflexo perolado num só verniz",
    porque: "O Kyoto Pearl é um branco perolado. Podes usá-lo como cor principal. Experimenta primeiro numa unha e vê o reflexo de lado antes de decidir se queres outra camada.",
    compraSe: "queres um branco perolado sem acrescentar pó cromado.",
    evitaSe: "preferes o aspeto translúcido e uniforme de um branco leitoso sem pérola.",
    factos: [["Tom", "Kyoto Pearl"], ["Formato", "Nail Lacquer"]],
    fonte: {data: "2026-12-08", vendedor: "Amazon", marca: "https://www.opi.com/products/nail-colors/nail-lacquer-kyoto-pearl"}
  },
  {
    slug: "cecotec-bamba-ionicare-5200-aura",
    asin: "B07ZRR8LJF",
    nome: "Cecotec Bamba IoniCare 5200 Aura",
    categoria: "secadores",
    papel: "O que serve para tudo",
    porque: "Seca depressa, tem ar frio para fixar o penteado e traz difusor na caixa: serve tanto nos dias de liso como nos dias de caracóis. O secador para quem quer um só, sem complicar.",
    factos: [
      ["Potência", "2300 W"],
      ["Motor", "DC (segundo a Cecotec)"],
      ["Ajustes", "2 velocidades e 3 temperaturas, incluindo ar frio"],
      ["Acessórios", "concentrador e difusor"],
      ["Cabo", "1,8 m"],
      ["Filtro", "grelha de trás amovível, para limpar"]
    ],
    compraSe: "queres um secador para o dia a dia que seque depressa e te deixe usar o difusor nos dias de caracóis ou ondas.",
    evitaSe: "precisas de afinar muito o fluxo de ar: só tem duas velocidades.",
    fonte: { data: "2026-11-27", vendedor: "Amazon" }
  },
  {
    slug: "remington-proluxe",
    asin: "B01KLXFBVI",
    nome: "Remington PROluxe",
    categoria: "secadores",
    papel: "Para muito cabelo, todos os dias",
    porque: "Se secar o cabelo te rouba demasiado tempo de manhã, é este: o mais potente da lista, com três acessórios e um cabo comprido para te mexeres à vontade em frente ao espelho.",
    factos: [
      ["Potência", "2400 W"],
      ["Motor", "AC"],
      ["Tecnologia", "OPTIheat (a Remington diz que concentra o calor onde é preciso) e iónico"],
      ["Acessórios", "concentrador de 7 mm, concentrador híbrido e difusor"],
      ["Ar frio", "sim, botão de ar frio"],
      ["Cabo", "3 m"]
    ],
    compraSe: "tens cabelo comprido, grosso ou muito volume e queres um secador de tamanho \"de cabeleireiro\", com cabo comprido para não ficares colada à tomada.",
    evitaSe: "tens cabelo curto ou fino: é mais potência e mais volume do que precisas. Também não é para levar na mala.",
    fonte: { data: "2026-11-27", vendedor: "Amazon" }
  },
  {
    slug: "cecotec-drynova-3in1",
    asin: "B0FKT4NWH9",
    nome: "Cecotec DryNova 3in1",
    categoria: "secadores",
    papel: "Pequeno e leve, ao estilo Dyson",
    porque: "Compacto e leve na mão: a versão Berry pesa 430 g, segundo a Cecotec. Traz difusor, concentrador e uma escova para dar volume à raiz.",
    factos: [
      ["Potência", "1600 W"],
      ["Motor", "sem escovas (brushless), 110 000 rpm"],
      ["Ajustes", "2 velocidades e 4 temperaturas, incluindo ar frio"],
      ["Acessórios", "difusor, concentrador e escova de volume para a raiz"],
      ["Iões", "sim (gerador de iões)"],
      ["Peso", "430 g na versão Berry, segundo a Cecotec"],
      ["Tamanho", "compacto: cerca de 24 cm de altura, segundo a Cecotec"]
    ],
    compraSe: "queres um secador leve e pequeno, gostas da ideia dos secadores de alta velocidade e não queres pagar por um Dyson.",
    evitaSe: "queres cilindros que enrolem o cabelo para fazer caracóis. Os três acessórios servem para dirigir ou espalhar o ar e dar volume à raiz.",
    fonte: { data: "2026-11-27", vendedor: "Amazon" }
  },
  {
    // 30/12: no lugar do Remington D1500 (esgotado). Factos de taurus-home.com/pt-pt e do manual da marca, que
    // mostra o concentrador e o difusor, o seletor único de velocidade e temperatura e o de voltagem.
    slug: "taurus-studio-glow-1500",
    asin: "B0C82YH3DH",
    nome: "Taurus Studio Glow 1500",
    categoria: "secadores",
    papel: "Para a mala e o ginásio",
    porque: "Dobra-se e pesa 320 g, segundo a Taurus: cabe no saco do ginásio ou na mala de viagem e funciona fora da Europa. Mesmo pequeno, traz difusor e concentrador.",
    factos: [
      ["Potência", "1400 W"],
      ["Motor", "DC"],
      ["Peso", "320 g, segundo a Taurus"],
      ["Tamanho", "15,3 × 6,3 × 20 cm, com pega dobrável"],
      ["Voltagem", "dupla (110–240 V), num seletor que se muda à mão"],
      ["Ajustes", "2 velocidades; a temperatura muda no mesmo botão"],
      ["Acessórios", "difusor e concentrador"],
      ["Cabo", "1,8 m, com argola para pendurar"]
    ],
    compraSe: "viajas muito, vais ao ginásio ou tens pouco espaço na casa de banho e queres um segundo secador.",
    evitaSe: "vai ser o teu único secador e tens cabelo comprido e grosso: é pequeno de propósito, com 1400 W. Para isso, o [[remington-proluxe|Remington PROluxe]], de 2400 W.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://taurus-home.com/pt-pt/products/studio-glow-1500" }
  },
  {
    slug: "remington-ionic-dry-2200",
    asin: "B08DJ18C85",
    nome: "Remington Ionic Dry 2200 (D3198)",
    categoria: "secadores",
    papel: "Simples, com difusor e concentrador",
    porque: "Tem ajustes separados de temperatura e velocidade, botão de ar frio e dois acessórios na caixa. Podes alternar entre secar com difusor e trabalhar madeixa a madeixa.",
    factos: [
      ["Potência", "2200 W"],
      ["Ajustes", "3 temperaturas e 2 velocidades, com jato de ar frio"],
      ["Acessórios", "concentrador e difusor"],
      ["Iões", "sim"],
      ["Cabo", "1,8 m, com argola para pendurar"],
      ["Filtro", "grelha de trás amovível, para limpar"]
    ],
    compraSe: "queres um secador para o dia a dia, com controlo separado da temperatura e da velocidade e difusor para ondas ou caracóis.",
    evitaSe: "tens muito cabelo, comprido e grosso, e secas todos os dias: o [[remington-proluxe|PROluxe]] tem mais potência e um cabo mais comprido.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "remington-professional-one",
    asin: "B0CNS4SHT7",
    nome: "Remington Professional ONE (D6078)",
    categoria: "secadores",
    papel: "Para caracóis e ondas",
    porque: "Feito para quem vive de caracóis: dois difusores diferentes, um para secar com suavidade e outro para definir, e muitas combinações de calor e velocidade para acertares no teu cabelo.",
    factos: [
      ["Potência", "2000 W"],
      ["Ar", "até 120 km/h, segundo a Remington"],
      ["Ajustes", "8 combinações de temperatura e velocidade, com jato de ar frio"],
      ["Acessórios", "entre eles um difusor de secagem suave, um difusor para definir caracóis e um concentrador estreito"],
      ["Iões", "sistema iónico duplo"],
      ["Peso", "930 g"],
      ["Extras", "cabo giratório 360°, argola para pendurar e bolsa para guardar"]
    ],
    compraSe: "tens caracóis ou ondas, usas difusor quase sempre e queres afinar o calor e a velocidade em vez de secar no máximo.",
    evitaSe: "queres um secador leve: este pesa 930 g. E se usas só um difusor, ficas com acessórios a mais na gaveta.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "ghd-helios",
    asin: "B084QXY478",
    nome: "ghd Helios",
    categoria: "secadores",
    papel: "Para um brushing liso, de cabeleireiro",
    porque: "O secador da ghd, a marca das pranchas: ar concentrado para trabalhar madeixa a madeixa com a escova redonda e um acabamento liso e polido. A ghd diz que é também mais silencioso.",
    factos: [
      ["Potência", "2200 W"],
      ["Tecnologia", "Aeroprecis (fluxo de ar concentrado) e iónico"],
      ["Ajustes", "3 temperaturas e velocidade variável, com ar frio"],
      ["Ruído", "a ghd diz que reduz o ruído durante o uso"],
      ["Peso", "780 g, segundo a ghd"],
      ["Cabo", "3 m"]
    ],
    compraSe: "secas o cabelo liso com escova redonda quase todos os dias e queres um secador de marca profissional, preciso e mais silencioso.",
    evitaSe: "tens caracóis e secas com difusor: não é indicado para isso. É um secador de gama alta: se só precisas do essencial, o [[cecotec-bamba-ionicare-5200-aura|IoniCare 5200]] ou o [[remington-ionic-dry-2200|Ionic Dry 2200]] fazem-no.",
    fonte: { data: "2026-11-29", vendedor: "Amazon (ASIN trocado a 30/12, vendedor e stock pela Creators API)", marca: "https://www.ghdhair.com/ie/helios-hair-dryers/plum-helios" }
  },
  {
    slug: "rowenta-blumia",
    asin: "B0GSW2KHT2",
    nome: "Rowenta Blumia",
    categoria: "secadores",
    guia: "alternativas-secador-dyson",
    papel: "Leve, para o brushing de todos os dias",
    porque: "O concentrador é estreito e prende com um íman: aponta o ar à madeixa enquanto a outra mão trabalha com a escova. O primeiro nível de temperatura fica nos 40 °C, para acabares com calma.",
    factos: [
      ["Potência", "1100 a 1300 W"],
      ["Motor", "digital, sem escovas, 107 000 rpm"],
      ["Ajustes", "2 velocidades e 3 temperaturas, com jato de ar frio"],
      ["Acessórios", "concentrador magnético de 6 mm"],
      ["Peso", "350 g, segundo a Rowenta"],
      ["Voltagem", "220 a 240 V"],
      ["Reparação", "a Rowenta anuncia 15 anos de reparabilidade"]
    ],
    compraSe: "secas o cabelo liso ou ondulado com escova quase todos os dias e um secador normal te cansa o braço.",
    evitaSe: "usas difusor: este traz só o concentrador. Para caracóis, o [[babyliss-air-power-pro|BaByliss Air Power Pro]] ou o [[bellissima-ceramisonic|Bellissima Ceramisonic]].",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.rowenta.es/p/blumia-de-rowenta-secador-de-pelo-motor-digital-de-alta-velocidad-350-g-secado-rapido-compacto-rosa/1830009730" }
  },
  {
    slug: "bellissima-ceramisonic",
    asin: "B0GRWSNBVF",
    nome: "Bellissima Ceramisonic 21014",
    categoria: "secadores",
    guia: "alternativas-secador-dyson",
    papel: "Pequeno, com difusor e modo suave",
    porque: "Traz concentrador e difusor, presos por íman, e um modo que alterna ar quente e frio para uma secagem mais delicada. Guarda o último ajuste que usaste: de manhã, é só ligar.",
    factos: [
      ["Potência", "1700 W"],
      ["Motor", "digital, 110 000 rpm"],
      ["Ajustes", "3 velocidades e 3 temperaturas, com jato de ar frio e modo Gentle Dry (ar quente e frio alternados)"],
      ["Acessórios", "concentrador de 6 mm e difusor, magnéticos, e bolsa"],
      ["Peso", "300 g sem cabo nem acessórios, segundo a Bellissima"],
      ["Filtro", "grelha de trás amovível, para limpar"]
    ],
    compraSe: "tanto secas liso como deixas os caracóis e queres um secador pequeno, que se lembre do teu ajuste.",
    evitaSe: "queres só o essencial: o [[cecotec-drynova-3in1|Cecotec DryNova]] também traz difusor e concentrador e é mais simples de usar.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://es.bellissima.com/products/secador-digital-con-calor-suave-ceramisonic-r-21014" }
  },
  {
    slug: "cecotec-dryglam-waves",
    asin: "B0DYPJ9SHT",
    nome: "Cecotec DryGlam Waves",
    categoria: "secadores",
    guia: "alternativas-secador-dyson",
    papel: "Seca e, quando apetece, faz ondas",
    porque: "É um secador com quatro cabeças: concentrador, difusor, uma escova para dar volume e um cilindro que enrola a madeixa com o ar. O ecrã mostra a temperatura e o aparelho lembra-se da última que escolheste.",
    factos: [
      ["Potência", "1600 W"],
      ["Motor", "sem escovas (brushless), 110 000 rpm"],
      ["Acessórios", "concentrador, difusor, cilindro para ondas (efeito Coanda) e escova"],
      ["Ecrã", "digital, com memória da última temperatura e velocidade"],
      ["Iões", "positivos e negativos, a que a Cecotec chama tecnologia de plasma"]
    ],
    compraSe: "queres um só aparelho para secar todos os dias e fazer ondas de vez em quando.",
    evitaSe: "os caracóis são o teu penteado do dia a dia: traz um cilindro só. A [[cecotec-ceramiccare-14in1-airglisse|Cecotec CeramicCare 14 in1]] traz dois, um para cada lado.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://cecotec.es/es/secadores-de-pelo/dryglam-waves-champagne" }
  },
  {
    slug: "babyliss-air-power-pro",
    asin: "B0HGGDHMTQ",
    nome: "BaByliss Air Power Pro",
    categoria: "secadores",
    guia: "alternativas-secador-dyson",
    papel: "Para caracóis e para muito cabelo",
    porque: "Traz um difusor grande, para caracóis e ondas, e dois concentradores: o largo para cabelo comprido e grosso, o estreito para a franja e os comprimentos curtos. Com 2,5 m de cabo, chegas à nuca sem ginástica.",
    factos: [
      ["Potência", "1700 W"],
      ["Motor", "digital, de alta velocidade"],
      ["Ajustes", "3 velocidades e 4 temperaturas"],
      ["Acessórios", "difusor grande e 2 concentradores"],
      ["Peso", "396 g, segundo a BaByliss"],
      ["Cabo", "2,5 m"],
      ["Filtro", "magnético, sai para limpar"]
    ],
    compraSe: "secas quase sempre com difusor, ou tens cabelo comprido e grosso e queres escolher o concentrador.",
    evitaSe: "tens cabelo muito fino: a BaByliss diz que o ar é forte e aconselha começar pelos ajustes mais baixos. O [[rowenta-blumia|Rowenta Blumia]] é mais simples para isso.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.babyliss.com/uk-en/air-power-pro-D6555DU.html" }
  },
  {
    slug: "ghd-speed",
    asin: "B0GHSV4QGS",
    nome: "ghd Speed",
    categoria: "secadores",
    guia: "alternativas-secador-dyson",
    papel: "Gama alta, para volume na raiz",
    porque: "Uma camada de ar frio envolve o ar quente. Segundo a ghd, é isso que deixa o corpo e o concentrador frescos ao toque: podes segurar o secador pelo corpo, como no cabeleireiro, e chegar mais perto da raiz.",
    factos: [
      ["Motor", "sem escovas, 118 000 rpm na velocidade máxima"],
      ["Ar", "até 176 km/h, segundo a ghd"],
      ["Ajustes", "4 temperaturas e jato de ar frio, com memória do último ajuste"],
      ["Acessórios", "concentrador magnético; os outros vendem-se à parte"]
    ],
    compraSe: "fazes brushing quase todos os dias, gostas de volume na raiz e já estavas a pensar num secador de gama alta.",
    evitaSe: "secas com difusor, que aqui se compra à parte, ou usas o secador uma ou duas vezes por semana: o [[rowenta-blumia|Rowenta Blumia]] chega para um bom brushing.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.ghdhair.com/ie/hair-dryers/ghd-speed-black-p-743" }
  },
  {
    slug: "dyson-supersonic",
    asin: "B0DT4XSTRW",
    nome: "Dyson Supersonic, liso e ondulado",
    categoria: "secadores",
    guia: "alternativas-secador-dyson",
    papel: "O original",
    porque: "Esta edição traz três acessórios magnéticos para cabelo liso e ondulado: um concentrador fino, um para secar com suavidade e o Flyaway, que assenta os cabelos soltos no fim. A Dyson diz que mede a temperatura do ar mais de 40 vezes por segundo, para evitar calor a mais.",
    factos: [
      ["Potência", "1600 W"],
      ["Motor", "digital Dyson V9, até 110 000 rpm"],
      ["Ajustes", "3 velocidades e 4 ajustes de temperatura, incluindo ar frio"],
      ["Acessórios", "concentrador fino, secagem suave e Flyaway"],
      ["Peso", "650 g"],
      ["Cabo", "2,62 m"],
      ["Voltagem", "220 a 240 V"]
    ],
    compraSe: "é mesmo este que queres, secas o cabelo quase todos os dias e vais usar os acessórios.",
    evitaSe: "procuras sobretudo um secador pequeno e rápido: há outros com a mesma ideia, do [[cecotec-drynova-3in1|Cecotec DryNova]] ao [[ghd-speed|ghd Speed]]. Se tens caracóis, procura a edição para cabelo encaracolado.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.dyson.pt/cuidado-do-cabelo/secador-de-cabelo/supersonic/liso-ondulado-azul-prussia-cobre" }
  },
  {
    slug: "taurus-alize-2200-lite",
    asin: "B0F2WLS1YK",
    nome: "Taurus Alize 2200 Lite",
    categoria: "secadores",
    guia: "secador-leve-e-potente",
    papel: "O essencial, sem pesar",
    porque: "Pesa 325 g, segundo a Taurus, e chega aos 2200 W. É simples de propósito: duas velocidades, duas temperaturas e um botão de ar frio. Ligas, secas e arrumas.",
    factos: [
      ["Potência", "2200 W"],
      ["Motor", "DC"],
      ["Peso", "325 g, segundo a Taurus"],
      ["Ajustes", "2 velocidades e 2 temperaturas, com botão de ar frio"],
      ["Acessórios", "concentrador"],
      ["Filtro", "amovível, para limpar"],
      ["Cabo", "1,8 m, com argola para pendurar"]
    ],
    compraSe: "queres um secador leve para todos os dias, sem botões a mais, para cabelo liso, curto ou pelos ombros.",
    evitaSe: "secas caracóis com difusor: este vem só com concentrador. O [[cecotec-drynova-3in1|Cecotec DryNova]] traz os dois.",
    fonte: { data: "2027-01-01", vendedor: "Amazon (Creators API)", marca: "https://taurus-home.com/en/products/alize-2200-lite" }
  },
  {
    slug: "parlux-alyon",
    asin: "B087L5RH1R",
    nome: "Parlux Alyon, azul-noite",
    categoria: "secadores",
    guia: "secador-leve-e-potente",
    papel: "Para muito cabelo, como no salão",
    porque: "Um secador de cabeleireiro para ter em casa: 2250 W, muito ar e um cabo de mais de três metros. Quatro temperaturas deixam-te baixar o calor no fim, quando o cabelo já só precisa de forma.",
    factos: [
      ["Potência", "2250 W"],
      ["Motor", "AC profissional, feito para durar até 3000 horas, segundo a Parlux"],
      ["Ar", "84 m³ por hora"],
      ["Ajustes", "2 velocidades e 4 temperaturas, com botão de ar frio"],
      ["Acessórios", "dois concentradores de tamanhos diferentes"],
      ["Peso", "450 g, na ficha do produto na Amazon.es"],
      ["Limpeza", "peça na entrada de ar que apanha os cabelos e se limpa à mão"],
      ["Cabo", "3,30 m"]
    ],
    compraSe: "tens muito cabelo, secas com escova redonda e queres um aparelho de cabeleireiro para muitos anos.",
    evitaSe: "precisas de difusor ou secas o cabelo de vez em quando: é mais secador do que precisas. O [[cecotec-drynova-3in1|Cecotec DryNova]] traz difusor e ocupa menos espaço.",
    fonte: { data: "2027-01-01", vendedor: "Amazon (Creators API)", marca: "https://www.parlux.it/en/products/parlux-alyon" }
  },
  {
    slug: "valera-silent-jet-7500-light",
    asin: "B00PSFE4YK",
    nome: "Valera Swiss Silent Jet 7500 Light",
    categoria: "secadores",
    guia: "secador-leve-e-potente",
    papel: "Mais silencioso, com difusor",
    porque: "Para as manhãs em que a casa ainda dorme: a Valera desenhou-o para fazer menos barulho e anuncia 59 dB(A), com 2000 W. Traz difusor e um concentrador que não aquece por fora, para o poderes trocar a meio.",
    factos: [
      ["Potência", "2000 W"],
      ["Ruído", "59 dB(A), segundo a Valera"],
      ["Peso", "450 g sem o cabo, segundo a Valera"],
      ["Ajustes", "6 combinações de calor e ar, com botão de ar frio"],
      ["Acessórios", "dois concentradores (6 e 7,5 cm) e difusor"],
      ["Iões", "sim (gerador de iões)"],
      ["Filtro", "de metal, amovível"],
      ["Cabo", "3 m, com ponta giratória para não torcer"]
    ],
    compraSe: "secas o cabelo cedo ou tarde, não gostas de barulho ou alternas entre liso e caracóis.",
    evitaSe: "queres um secador pequeno para a mala: este tem tamanho de cabeleireiro e cabo de 3 m. Para viajar, o [[taurus-studio-glow-1500|Taurus Studio Glow 1500]].",
    fonte: { data: "2027-01-01", vendedor: "Amazon (Creators API)" }
  },
  {
    slug: "revlon-uniqone-all-in-one",
    asin: "B00M9B66BU",
    nome: "Revlon Professional UniqOne All in One",
    categoria: "protetores-termicos",
    papel: "Um só spray, menos passos",
    porque: "Protege do calor, amacia e ajuda a desembaraçar, tudo num spray sem enxaguar. Um só frasco antes do secador ou da prancha, em vez de três.",
    factos: [
      ["Formato", "spray sem enxaguar"],
      ["Quando", "em cabelo húmido ou seco, de meios a pontas, antes do secador ou da prancha"],
      ["Para", "todos os tipos de cabelo"],
      ["O que a marca diz", "junta 10 benefícios, entre eles proteção do calor, controlo do frizz e proteção da cor"]
    ],
    compraSe: "queres um só produto para desembaraçar e proteger antes do secador, sem uma rotina de cinco frascos.",
    evitaSe: "tens cabelo muito fino ou oleoso e ficas com ele pesado com facilidade: por ser também condicionador, usa pouco e só nas pontas, ou escolhe um spray mais leve como o [[ghd-bodyguard|ghd Bodyguard]].",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "ogx-bond-protein-repair-spray",
    asin: "B0FMF3H7LZ",
    nome: "OGX Bond Protein Repair (spray protetor térmico)",
    categoria: "protetores-termicos",
    papel: "Para domar o frizz",
    porque: "Para o cabelo seco que fica rebelde assim que o secas: a OGX diz que protege do calor até 230 °C e controla o frizz, num spray que não se enxagua e deixa um acabamento leve.",
    factos: [
      ["Formato", "spray sem enxaguar, 193 ml"],
      ["Calor", "protege até 230 °C, segundo a OGX"],
      ["Para", "todos os tipos de cabelo, incluindo seco e danificado pelo calor, segundo a OGX"],
      ["O que a marca diz", "controla o frizz, reduz a quebra e deixa o cabelo mais suave"]
    ],
    compraSe: "o teu cabelo é seco ou está castigado pelo calor e o frizz é o que mais te incomoda quando o secas.",
    evitaSe: "procuras sobretudo ajuda para desembaraçar: para isso, o [[revlon-uniqone-all-in-one|Revlon UniqOne]] junta as duas coisas.",
    fonte: { data: "2026-12-12", vendedor: "Amazon (Creators API)" }
  },
  {
    slug: "ghd-bodyguard",
    asin: "B0CYQ32KBN",
    nome: "ghd Bodyguard",
    categoria: "protetores-termicos",
    papel: "Leve, para cabelo fino",
    porque: "Protege do calor sem pesar: a ghd descreve-o como leve e invisível. Para o cabelo fino, que perde o volume com qualquer produto mais rico.",
    factos: [
      ["Formato", "spray"],
      ["Fórmula", "polímeros protetores e agentes condicionadores, segundo a ghd"],
      ["Como atua", "cria uma camada protetora à superfície do cabelo, segundo a marca"],
      ["Para", "todos os tipos de cabelo, segundo a ghd"]
    ],
    compraSe: "tens cabelo fino ou que pesa com facilidade e usas prancha ou secador quase todos os dias.",
    evitaSe: "queres um produto que também trate o frizz ou desembarace bem: este foca-se na proteção.",
    fonte: { data: "2026-11-29", vendedor: "Amazon (ASIN trocado a 30/12, vendedor e stock pela Creators API)" }
  },
  {
    slug: "remington-s8593-ecra-digital",
    asin: "B09RN8Q4CW",
    nome: "Remington prancha com ecrã digital (S8593)",
    categoria: "pranchas",
    papel: "Para alisar no dia a dia",
    porque: "Uma prancha que se adapta ao teu cabelo: temperatura mais baixa para cabelo fino, mais alta para cabelo grosso, à vista no ecrã. A Remington diz que um sensor regula a temperatura enquanto alisas.",
    factos: [
      ["Temperatura", "5 níveis, de 160 a 230 °C, com ecrã digital"],
      ["Aquecimento", "15 segundos, segundo a Remington"],
      ["Placas", "estreitas, 110 mm, com molas; revestimento cerâmico com queratina"],
      ["Sensor", "regula a temperatura, segundo a marca"],
      ["Peso", "560 g"],
      ["Extras", "cabo giratório e estojo resistente ao calor"]
    ],
    compraSe: "queres uma prancha para o dia a dia em que escolhes a temperatura certa no ecrã, e as placas estreitas também te deixam fazer ondas.",
    evitaSe: "tens cabelo muito comprido e grosso: as placas estreitas apanham menos cabelo de cada vez do que as largas da [[remington-pro-ceramic-extra-s5525|Remington Pro-Ceramic Extra]].",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "ghd-gold",
    asin: "B0CCYPDLCQ",
    nome: "ghd Gold",
    categoria: "pranchas",
    papel: "A prancha de cabeleireiro",
    porque: "A prancha profissional da ghd: sem temperaturas para escolher, liga e está pronta. Alisa, faz ondas e faz caracóis, e desliga sozinha se te esqueceres dela.",
    factos: [
      ["Temperatura", "fixa, 185 °C"],
      ["Sensores", "dois, um por placa (a ghd chama-lhe Dual-Zone)"],
      ["Placas", "basculantes, com contornos, em cerâmica"],
      ["Aquecimento", "30 segundos, segundo a ghd"],
      ["Segurança", "desliga sozinha após 30 minutos sem uso"],
      ["Peso e voltagem", "380 g; tensão universal, para viagens"]
    ],
    compraSe: "queres uma prancha de marca profissional sem pensar em temperaturas, para alisar, fazer ondas ou caracóis, e vais usá-la muitas vezes.",
    evitaSe: "gostas de escolher a temperatura (para cabelo muito fino, por exemplo): na ghd Gold não dá. É uma prancha de gama alta; se só a usas de vez em quando, as Remington fazem o essencial.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "remington-ceramic-slim",
    asin: "B005EFZUO2",
    nome: "Remington Ceramic Slim",
    categoria: "pranchas",
    papel: "Leve, para começar ou viajar",
    porque: "Leve e fácil de usar, é uma boa primeira prancha. As placas fecham para ir na mala, traz capa e funciona em qualquer país.",
    factos: [
      ["Temperatura", "8 níveis, de 150 a 230 °C"],
      ["Aquecimento", "15 segundos, segundo a Remington"],
      ["Placas", "flutuantes, finas, 110 mm; cerâmica com turmalina"],
      ["Peso", "272 g"],
      ["Segurança", "desliga sozinha após 60 minutos"],
      ["Viagem", "tensão universal, bloqueio das placas e capa resistente ao calor"]
    ],
    compraSe: "queres uma prancha leve e simples, para começar, para cabelo curto a médio ou para levar em viagem.",
    evitaSe: "tens muito cabelo e alisas todos os dias: as placas finas pedem mais passagens do que uma prancha de placas largas.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "babyliss-st393e",
    asin: "B07W864798",
    nome: "BaByliss ST393E",
    categoria: "pranchas",
    papel: "Para cabelo grosso ou difícil",
    porque: "Para o cabelo grosso ou ondulado que resiste à prancha: chega às temperaturas mais altas e tem função iónica contra o frizz. Traz um tapete para a pousares quente.",
    factos: [
      ["Temperatura", "6 níveis, de 140 a 235 °C"],
      ["Placas", "cerâmica com titânio"],
      ["Iões", "função iónica contra o frizz, segundo a BaByliss"],
      ["Extras", "tapete resistente ao calor"]
    ],
    compraSe: "tens cabelo grosso, ondulado ou com muito frizz e precisas de temperaturas altas para o alisar.",
    evitaSe: "tens cabelo fino ou pintado: vais usar só as temperaturas mais baixas.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "remington-pro-ceramic-extra-s5525",
    asin: "B00MCSW8X0",
    nome: "Remington Pro-Ceramic Extra (S5525)",
    categoria: "pranchas",
    papel: "Para cabelo comprido, mais depressa",
    porque: "Placas largas que apanham mais cabelo de cada vez: em cabelo comprido, alisas em menos passagens e acabas mais cedo. Tem ecrã para escolher a temperatura.",
    factos: [
      ["Temperatura", "10 níveis, de 150 a 230 °C, com ecrã digital e função Boost"],
      ["Aquecimento", "15 segundos, segundo a Remington"],
      ["Placas", "largas e flutuantes, 110 × 45 mm; revestimento Ultra Ceramic, segundo a marca"],
      ["Segurança", "desliga sozinha após 60 minutos; bloqueio da temperatura"],
      ["Viagem", "tensão universal, cabo giratório, fecho das placas e bolsa resistente ao calor"]
    ],
    compraSe: "tens cabelo comprido ou com muito volume e queres alisar em menos passagens.",
    evitaSe: "tens cabelo curto ou queres fazer ondas e caracóis: as placas largas são menos práticas para isso do que as estreitas.",
    fonte: { data: "2026-12-08", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  {
    slug: "cecotec-ceramiccare-14in1-airglisse",
    asin: "B0D79G6RDY",
    nome: "Cecotec CeramicCare 14 in1 AirGlisse",
    categoria: "escovas-secadoras",
    guia: "alternativas-dyson-airwrap",
    papel: "A mais completa, ao estilo Airwrap",
    porque: "A que mais se aproxima da ideia do Airwrap: dois cilindros que, segundo a Cecotec, enrolam o cabelo sozinhos, e 14 cabeças para secar, alisar, dar volume e fazer caracóis.",
    factos: [
      ["Potência", "1400 W"],
      ["Motor", "digital sem escovas (brushless), 110 000 rpm"],
      ["Caracóis", "dois cilindros com efeito Coanda, segundo a Cecotec"],
      ["Cabeças", "14, com revestimento de cerâmica e queratina"],
      ["Ajustes", "3 temperaturas e 3 velocidades"]
    ],
    compraSe: "queres o \"tipo Airwrap\" completo, com caracóis automáticos e muitas cabeças para experimentar, sem pagar um Dyson.",
    evitaSe: "só queres secar e dar volume: 14 cabeças é muito para guardar. Também não esperes o mesmo resultado do Dyson: a comparação é pela ideia, não pelo resultado.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "shark-flexstyle",
    asin: "B0DKP4JS8N",
    nome: "Shark FlexStyle 3 em 1",
    categoria: "escovas-secadoras",
    guia: "alternativas-dyson-airwrap",
    papel: "Secador e modelador num só",
    porque: "Um aparelho que faz duas coisas: secador normal quando tens pressa, modelador com caracóis automáticos quando tens tempo. Menos aparelhos na gaveta da casa de banho.",
    factos: [
      ["Potência", "1650 W"],
      ["Como funciona", "passa de secador a modelador"],
      ["Acessórios", "2 modeladores automáticos (Coanda), escova redonda e concentrador"],
      ["Calor", "a Shark diz que mede o calor 1000 vezes por segundo para evitar calor extremo"],
      ["Peso", "700 g"]
    ],
    compraSe: "queres trocar o secador e o modelador por um só aparelho, que também seque o cabelo todo de forma normal.",
    evitaSe: "queres muitas cabeças diferentes: traz quatro acessórios. Pesa 700 g, e isso nota-se se demoras a modelar o cabelo.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "babyliss-air-wand",
    asin: "B0D9YGG9QY",
    nome: "BaByliss Air Wand",
    categoria: "escovas-secadoras",
    guia: "alternativas-dyson-airwrap",
    papel: "Do banho ao liso, de uma vez",
    porque: "Sais do banho e usas logo com o cabelo molhado: seca, alisa e dá volume ao mesmo tempo. Leve na mão, com três acessórios: placas para alisar, escova oval para dar volume e escova plana.",
    factos: [
      ["Ar", "até 123 km/h, segundo a BaByliss"],
      ["Iões", "sistema iónico duplo"],
      ["Modo Ultra Care", "alterna ar quente e frio para regular a temperatura"],
      ["Ajustes", "3 velocidades e 4 temperaturas"],
      ["Acessórios", "placas para alisar, escova oval de volume e escova plana"],
      ["Modelo", "AS6553E"],
      ["Peso", "442 g"]
    ],
    compraSe: "queres sair do banho e secar e alisar de uma vez, com um aparelho leve e poucas peças para arrumar.",
    evitaSe: "queres caracóis automáticos como no Airwrap: esta não promete enrolar o cabelo sozinha.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.babyliss.com/uk-en/air-wand-with-smoothing-brush-AS6553U.html" }
  },
  {
    slug: "babyliss-smooth-finish-1200",
    asin: "B0DDCHNPBR",
    nome: "BaByliss Smooth Finish 1200",
    categoria: "escovas-secadoras",
    papel: "Brushing fácil, cabelo curto a médio",
    porque: "Seca e dá forma ao mesmo tempo, com três escovas, da mais larga para volume à mais fina para cabelo curto, e um acessório para alisar. Leve e fácil de usar.",
    factos: [
      ["Potência", "1200 W"],
      ["Escovas", "térmica de 38 mm (volume), de 25 mm e de 20 mm (cabelo curto), e acessório para alisar"],
      ["Ajustes", "3 níveis de calor e ar frio"],
      ["Revestimento", "cerâmica, com tecnologia iónica"],
      ["Peso", "426 g"]
    ],
    compraSe: "queres secar e dar forma com escova de forma simples, sobretudo em cabelo curto a médio, e não precisas de caracóis automáticos.",
    evitaSe: "tens cabelo muito comprido e grosso: as escovas desta são pensadas sobretudo para cabelo curto a médio; para comprido, a escova oval da [[revlon-salon-one-step|Revlon]] é maior.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "revlon-salon-one-step",
    asin: "B08C8HKBN1",
    nome: "Revlon Salon One-Step Edição Titânio",
    categoria: "escovas-secadoras",
    papel: "Volume de brushing, em casa",
    porque: "Uma escova oval que seca e dá volume num só passo, para um brushing liso em casa. Esta edição tem revestimento de titânio e traz uma bolsa para a guardares.",
    factos: [
      ["Escova", "oval, com revestimento de titânio"],
      ["Iões", "tecnologia iónica, para menos frizz e mais brilho, segundo a Revlon"],
      ["Extras", "bolsa e adaptador de ficha UK/UE"],
      ["Modelo", "RVDR5279UKE"]
    ],
    compraSe: "tens cabelo médio a comprido e queres um brushing com volume em casa, com um só formato de escova.",
    evitaSe: "tens cabelo curto (a escova oval é grande para isso) ou queres caracóis: é para liso com volume.",
    fonte: { data: "2026-12-08", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  // 2026-12-30: guia da escova secadora (melhor-escova-secadora.js). `guia` diz em que guia está o cartão principal do
  // produto quando não é o da categoria: estes três são os modeladores do guia das alternativas ao Airwrap.
  {
    slug: "cecotec-bamba-ceramiccare-unique",
    asin: "B0BPZT9BLL",
    nome: "Cecotec Bamba CeramicCare Unique",
    categoria: "escovas-secadoras",
    papel: "Para o brushing de todos os dias",
    porque: "Uma peça só, sem cabeças para trocar: ligas, escovas e o cabelo vai secando com volume na raiz e as pontas viradas. A ponta não aquece, por isso podes segurá-la com a outra mão para a guiares.",
    factos: [
      ["Potência", "1200 W"],
      ["Escova", "oval, com revestimento de cerâmica e ponta fria"],
      ["Ajustes", "3 temperaturas, 2 velocidades e ar frio"],
      ["Segurança", "proteção contra sobreaquecimento"],
      ["Cabo", "1,65 m, giratório, com argola para pendurar"]
    ],
    compraSe: "queres uma escova secadora simples para usar muitas vezes, com calor para escolher e ar frio para acabar.",
    evitaSe: "tens cabelo curto: a cabeça é uma só e é grande. A [[babyliss-smooth-finish-1200|BaByliss Smooth Finish]] traz escovas mais finas.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://cecotec.es/es/cepillos-de-aire/bamba-ceramiccare-unique" }
  },
  {
    slug: "cecotec-ceramiccare-2in1-gyro",
    asin: "B0FKT43T1G",
    nome: "Cecotec CeramicCare 2in1 Gyro",
    categoria: "escovas-secadoras",
    papel: "Rotativa, com duas escovas",
    porque: "Encostas a madeixa e a escova enrola-a por ti, sem torceres o pulso. Traz duas cabeças: a de 50 mm para dar volume e a de 38 mm para uma curva mais marcada nas pontas.",
    factos: [
      ["Potência", "1000 W"],
      ["Escovas", "redondas, de 38 e 50 mm, com revestimento de cerâmica"],
      ["Rotação", "nos dois sentidos"],
      ["Ajustes", "3 modos de temperatura e velocidade, com visor"],
      ["Iões", "tecnologia iónica contra o frizz, segundo a Cecotec"],
      ["Cabo", "giratório"]
    ],
    compraSe: "o brushing te cansa o braço, ou nunca apanhaste o jeito de rodar a escova, e queres volume ou pontas viradas.",
    evitaSe: "queres o cabelo liso, sem curva: para isso, a [[rowenta-powerstraight-air|Rowenta Powerstraight Air]].",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://cecotec.es/es/cepillos-de-aire/ceramiccare-2in1-gyro" }
  },
  {
    slug: "babyliss-dry-straighten-style",
    asin: "B0743BR42Y",
    nome: "BaByliss Dry, Straighten & Style",
    categoria: "escovas-secadoras",
    papel: "Rotativa e completa, do secar ao alisar",
    porque: "Quatro peças para um penteado inteiro: o bocal tira a água, a escova rotativa dá volume, a mais fina chega à franja e às pontas e o acessório para alisar faz o resto. No fim, arruma-se tudo no estojo.",
    factos: [
      ["Potência", "1000 W"],
      ["Escovas", "rotativa de 50 mm, que gira nos dois sentidos, e fixa de 20 mm"],
      ["Outras peças", "acessório para alisar e bocal de secagem"],
      ["Ajustes", "2 temperaturas, 2 velocidades e ar frio"],
      ["Filtro", "amovível, para limpar"],
      ["Extras", "estojo"],
      ["Modelo", "AS200E"]
    ],
    compraSe: "queres uma rotativa que também seque e alise, e gostas de ter uma peça para cada coisa.",
    evitaSe: "não queres trocar de peças a meio do penteado. Para uma rotativa mais simples, a [[cecotec-ceramiccare-2in1-gyro|Cecotec Gyro]].",
    fonte: { data: "2026-12-30", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  {
    slug: "rowenta-powerstraight-air",
    asin: "B0DF2XSTVR",
    nome: "Rowenta Powerstraight Air",
    categoria: "escovas-secadoras",
    papel: "Seca e alisa com o gesto de escovar",
    porque: "Escovas da raiz às pontas, como sempre fizeste, e o cabelo vai ficando seco e liso. Tem uma regulação para o cabelo molhado, outra para o húmido e uma terceira, só com as cerdas quentes, para retocar o cabelo seco no dia seguinte.",
    factos: [
      ["Potência", "500 W"],
      ["Ajustes", "para cabelo molhado, para cabelo ligeiramente húmido e, sem ar, para retoques em cabelo seco"],
      ["Revestimento", "cerâmica"],
      ["Iões", "menos eletricidade estática e menos frizz, segundo a Rowenta"],
      ["Cabo", "giratório"],
      ["Modelo", "UB5920F0"]
    ],
    compraSe: "queres um liso solto, com um só aparelho que também sirva para os retoques do segundo dia.",
    evitaSe: "queres ondas, caracóis ou pontas bem viradas: a própria Rowenta não a indica para modelar.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.rowenta.pt/p/powerstraight-air/1830009154" }
  },
  {
    slug: "rowenta-power-straight-karl-lagerfeld",
    asin: "B0B9HPWBVP",
    nome: "Rowenta Power Straight Karl Lagerfeld (CF582L)",
    categoria: "escovas-alisadoras",
    papel: "Para cabelo difícil de alisar",
    porque: "Três filas que trabalham por ordem: púas que seguram desde a raiz, uma malha que estica e cerdas aquecidas que alisam até às pontas. É a Power Straight na edição preta e vermelha da Karl Lagerfeld, e a Rowenta apresenta-a mesmo para cabelos difíceis de alisar.",
    factos: [
      ["Temperatura", "160, 180 ou 200 °C, com sensor"],
      ["Cerdas", "40 púas, uma malha com dois tipos de cerdas e 101 cerdas aquecidas"],
      ["Revestimento", "cerâmica"],
      ["Iões", "gerador de iões, contra o frizz e a eletricidade estática, segundo a Rowenta"]
    ],
    compraSe: "tens cabelo encaracolado, grosso ou rebelde e queres alisá-lo com o gesto de quem penteia, sem as madeixas finas que a prancha pede.",
    evitaSe: "o teu cabelo é muito fino ou pintado e alisa com pouco calor: esta começa nos 160 °C, e a [[cecotec-instantcare-lisse-iontech|Cecotec IonTech]] desce aos 130 °C.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.rowenta.pt/p/power-straight-karl-lagerfeld/1830008713" }
  },
  {
    slug: "cecotec-instantcare-lisse-iontech",
    asin: "B0FKTBPBJH",
    nome: "Cecotec InstantCare Lisse IonTech",
    categoria: "escovas-alisadoras",
    papel: "Mais temperaturas para escolher",
    porque: "Nove níveis de calor, a começar nos 130 °C, para acertares a temperatura ao teu cabelo. Desembaraça e alisa na mesma passagem, e traz luva térmica e molas para trabalhares por secções.",
    factos: [
      ["Temperatura", "9 níveis, de 130 a 210 °C"],
      ["Dentes", "23, com 22 pontos de aquecimento"],
      ["Aquecimento", "30 segundos, segundo a Cecotec"],
      ["Revestimento", "cerâmica, com emissores de iões"],
      ["Extras", "luva térmica e 2 molas para separar o cabelo"]
    ],
    compraSe: "o teu cabelo é fino, pintado ou com madeixas e precisas de começar com pouco calor, ou queres uma primeira escova alisadora para perceberes se o gesto é para ti.",
    evitaSe: "tens cabelo muito encaracolado e grosso: a [[rowenta-power-straight-karl-lagerfeld|Rowenta Power Straight]] é apresentada para cabelos difíceis de alisar, com três filas que seguram, esticam e alisam.",
    fonte: { data: "2026-12-17", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  {
    // 30/12: no lugar da Remington CB7480 (só com revendedor). A Philips BHH880 ficou de fora: a marca deixou de a produzir.
    slug: "cecotec-instantcare-lisse-isphere",
    asin: "B0GGRK7KPT",
    nome: "Cecotec InstantCare Lisse iSphere",
    categoria: "escovas-alisadoras",
    papel: "Lembra-se da tua temperatura",
    porque: "Escolhes entre três temperaturas e, da próxima vez, a escova lembra-se da tua. Podes bloqueá-la para não a mudares sem querer a meio, e desliga-se sozinha se a deixares esquecida.",
    factos: [
      ["Temperatura", "3 níveis: 140, 170 e 200 °C, com luzes que mostram o escolhido"],
      ["Memória", "guarda a temperatura que preferes, e podes bloqueá-la"],
      ["Tecnologia", "infravermelhos e iões, contra o frizz, segundo a Cecotec"],
      ["Segurança", "desliga-se sozinha depois de algum tempo sem uso"],
      ["Peso", "300 g"]
    ],
    compraSe: "usas sempre a mesma temperatura e queres pegar na escova e começar, sem voltar a escolher.",
    evitaSe: "gostas de afinar o calor ao pormenor ou precisas de menos de 140 °C: a [[cecotec-instantcare-lisse-iontech|IonTech]], da mesma marca, tem nove níveis, a partir dos 130 °C.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://cecotec.es/es/cepillos-alisadores/instantcare-lisse-isphere" }
  },
  {
    slug: "ghd-glide-plus",
    asin: "B0GYFFSSLV",
    nome: "ghd Glide+",
    categoria: "escovas-alisadoras",
    papel: "Sem temperaturas para escolher",
    porque: "Liga e trabalha sempre a 185 °C, como a prancha ghd Gold. Tem púas de duas alturas: as de fora alisam junto à raiz e as de dentro desembaraçam. É para cabelo já seco.",
    factos: [
      ["Temperatura", "fixa, 185 °C"],
      ["Púas", "duplas: ativas junto à borda, passivas escalonadas para desembaraçar"],
      ["Tecnologia", "cerâmica, com ionizador"],
      ["Segurança", "desliga-se ao fim de 60 minutos sem uso"],
      ["Cabo", "2,7 m"],
      ["Garantia", "3 anos, segundo a ghd"]
    ],
    compraSe: "queres retocar o liso de manhã sem pensar em níveis e o teu cabelo é curto a médio.",
    evitaSe: "o teu cabelo é muito fino ou pintado e pede menos calor: aqui a temperatura não se escolhe. É de gama alta: se a vais usar de vez em quando, a [[cecotec-instantcare-lisse-iontech|Cecotec IonTech]] faz o essencial.",
    fonte: { data: "2026-12-17", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  {
    slug: "ghd-glide-plus-max",
    asin: "B0GYFM8Z87",
    nome: "ghd Glide+ Max",
    categoria: "escovas-alisadoras",
    papel: "Para cabelo comprido e abundante",
    porque: "A mesma escova da ghd Glide+, com uma pala mais larga, pensada pela ghd para cabelo comprido, grosso e encaracolado: apanha madeixas maiores de cada vez.",
    factos: [
      ["Pala", "extragrande, para secções compridas e grossas"],
      ["Temperatura", "fixa, 185 °C"],
      ["Tecnologia", "cerâmica, com ionizador"],
      ["Segurança", "desliga-se ao fim de 60 minutos sem uso"],
      ["Cabo", "2,7 m"],
      ["Garantia", "3 anos, segundo a ghd"]
    ],
    compraSe: "tens cabelo comprido e muito, e as manhãs não chegam para trabalhar madeixas pequenas.",
    evitaSe: "tens cabelo curto ou pelos ombros: a pala larga é demais para isso, e a [[ghd-glide-plus|ghd Glide+]] chega. Também não escolhes a temperatura.",
    fonte: { data: "2026-12-17", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  {
    slug: "loreal-elvive-oleo-extraordinario",
    asin: "B00X9WCH9S",
    nome: "L'Oréal Paris Elvive Óleo Extraordinário",
    categoria: "oleos-de-cabelo",
    papel: "O óleo de todos os dias",
    porque: "Um clássico leve, com óleos de flores: umas gotas no cabelo húmido ou seco para brilho e para domar o frizz. Fácil de encontrar quando acabar.",
    factos: [
      ["Volume", "100 ml"],
      ["Para", "cabelo seco, segundo a L'Oréal"],
      ["Fórmula", "leve, com óleos de flores, segundo a marca"],
      ["Como se usa", "de meios a pontas, em cabelo húmido ou seco: depois de lavar, antes de pentear ou no fim"]
    ],
    compraSe: "queres um óleo simples e fácil de encontrar para dar brilho e disciplinar o frizz no dia a dia.",
    evitaSe: "o teu cabelo é muito fino e fica pesado com facilidade: usa uma gota, ou escolhe o [[moroccanoil-treatment-light|Moroccanoil Light]].",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "olaplex-n7-bonding-oil",
    asin: "B07ZHKTQL3",
    nome: "Olaplex Nº 7 Bonding Oil",
    categoria: "oleos-de-cabelo",
    papel: "Para cabelo pintado ou descolorado",
    porque: "O óleo da Olaplex, a marca dos tratamentos para cabelo pintado e descolorado. Para fechar a rotina de quem pinta, descolora ou faz madeixas.",
    factos: [
      ["Volume", "30 ml"],
      ["O que a marca diz", "óleo reparador de ligações capilares, que protege e cuida"],
      ["Proteção do calor", "até 232 °C, segundo a Olaplex"],
      ["Com", "vitamina E e óleo de semente de girassol, segundo a marca"]
    ],
    compraSe: "já usas a rotina Olaplex ou tens cabelo pintado, descolorado ou com madeixas e queres acabar com um óleo da mesma marca.",
    evitaSe: "queres um frasco grande para todos os dias: este traz 30 ml, para usar às gotas. Para brilho e frizz no dia a dia, o [[loreal-elvive-oleo-extraordinario|Elvive]] tem 100 ml.",
    fonte: { data: "2026-11-30", vendedor: "Amazon", marca: "https://fr.olaplex.com/en/products/olaplex-n-7-bonding-oil-eu" }
  },
  {
    slug: "kerastase-elixir-ultime-huile-originale",
    asin: "B0CY3GR4FS",
    nome: "Kérastase Elixir Ultime L'Huile Originale",
    categoria: "oleos-de-cabelo",
    papel: "Gama alta, antes e depois de secar",
    porque: "O óleo clássico da Kérastase: antes de secar, a marca diz que protege do calor; no fim, dá brilho. Um só frasco para os dois momentos.",
    factos: [
      ["Volume", "75 ml"],
      ["Proteção do calor", "a Kérastase descreve-o como termoprotetor"],
      ["Como se usa", "em cabelo húmido, antes de secar, ou em cabelo seco, como acabamento"],
      ["Para", "todos os tipos de cabelo, sobretudo baço ou danificado, segundo a marca"]
    ],
    compraSe: "queres um óleo de gama alta que sirva para antes do secador e para o brilho no fim.",
    evitaSe: "o orçamento conta: para brilho e frizz no dia a dia, o [[loreal-elvive-oleo-extraordinario|Elvive]] faz o essencial.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    // Kérastase (30/12): cinco produtos do guia kerastase-qual-escolher.js, vendidos pela Amazon e em stock a 30/12.
    slug: "kerastase-gloss-absolu-glaze-drops",
    asin: "B0DQV1FQ49",
    nome: "Kérastase Gloss Absolu Glaze Drops",
    categoria: "oleos-de-cabelo",
    guia: "kerastase-qual-escolher",
    papel: "Brilho leve, para cabelo comprido com frizz",
    porque: "Um óleo leve, com conta-gotas, para dar brilho e assentar o frizz sem deixar o cabelo pesado. Usa-se com o cabelo seco ou ainda húmido, só nos comprimentos e nas pontas.",
    factos: [
      ["Volume", "45 ml"],
      ["Para", "cabelo comprido com tendência ao frizz, segundo a Kérastase"],
      ["Com", "óleo de rosa silvestre"],
      ["Como se usa", "algumas gotas nos comprimentos e pontas, em cabelo seco ou seco com toalha"]
    ],
    compraSe: "tens cabelo comprido, com frizz, e os óleos costumam deixá-lo pesado.",
    evitaSe: "queres um óleo para proteger do secador ou da prancha: para isso, a Kérastase tem o [[kerastase-elixir-ultime-huile-originale|Elixir Ultime]].",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.kerastase.pt/produtos/gloss-absolu/glaze-drops/" }
  },
  {
    slug: "ogx-argan-oil-of-morocco",
    asin: "B084TLVKNP",
    nome: "OGX Argan Oil of Morocco Penetrating Oil",
    categoria: "oleos-de-cabelo",
    papel: "Óleo de argão, para cabelo seco",
    porque: "Óleo de argão para cabelo seco e danificado, sem parabenos nem sulfatos, segundo a OGX. Um frasco grande, que dura.",
    factos: [
      ["Volume", "100 ml"],
      ["Com", "óleo de argão"],
      ["Para", "cabelo seco e danificado, segundo a OGX"],
      ["Sem", "parabenos nem sulfatos, segundo a marca"]
    ],
    compraSe: "tens cabelo seco, ondulado ou com frizz e queres um óleo de argão com um frasco que dura.",
    evitaSe: "tens cabelo fino ou oleoso: um óleo pensado para cabelo seco e danificado pode deixá-lo pesado.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "moroccanoil-treatment-light",
    asin: "B004EFG4BG",
    nome: "Moroccanoil Treatment Light",
    categoria: "oleos-de-cabelo",
    papel: "Para cabelo fino ou claro",
    porque: "A versão leve do óleo da Moroccanoil, para cabelo fino ou claro: amacia e desembaraça sem deixar o cabelo pesado nem com aspeto oleoso.",
    factos: [
      ["Volume", "25 ml"],
      ["Para", "cabelo fino ou claro, segundo a Moroccanoil"],
      ["Com", "óleo e manteiga de argão"],
      ["O que a marca diz", "condiciona, desembaraça e suaviza o cabelo rebelde"]
    ],
    compraSe: "tens cabelo fino ou claro e os óleos costumam deixá-lo pesado ou com aspeto oleoso.",
    evitaSe: "tens cabelo grosso ou encaracolado: aí a Moroccanoil recomenda a versão Original. O frasco é pequeno (25 ml).",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "wella-oil-reflections",
    asin: "B07Y1T5YZ2",
    nome: "Wella Professionals Oil Reflections",
    categoria: "oleos-de-cabelo",
    papel: "Para brilho",
    porque: "Um óleo de marca de cabeleireiro feito para o brilho, com óleo de camélia e chá branco. Para o cabelo que está bem, mas baço.",
    factos: [
      ["Com", "óleo de camélia e extrato de chá branco, segundo a Wella"],
      ["Para", "brilho e suavidade"],
      ["O que a marca diz", "tem um purificador de metais que protege o cabelo"]
    ],
    compraSe: "o que mais te importa é o brilho e queres um óleo de marca de cabeleireiro.",
    evitaSe: "procuras sobretudo nutrição para cabelo muito seco: o [[ogx-argan-oil-of-morocco|OGX]] ou o [[loreal-elvive-oleo-extraordinario|Elvive]] são mais pensados para isso.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "loreal-professionnel-vitamino-color-spectrum-mascara",
    asin: "B0DSLK91GR",
    nome: "L'Oréal Professionnel Vitamino Color Spectrum (máscara)",
    categoria: "mascaras-de-cabelo",
    papel: "Para cabelo pintado",
    porque: "Uma máscara de cabeleireiro para usar em casa, pensada para cabelo pintado: a L'Oréal Professionnel diz que nutre, amacia e prolonga a cor. Bastam cinco minutos antes de enxaguar.",
    factos: [
      ["Volume", "250 ml"],
      ["Para", "cabelo pintado, segundo a marca"],
      ["Textura", "cremosa"],
      ["O que a marca diz", "prolonga a cor, amacia, ajuda a desembaraçar e dá brilho"],
      ["Como se usa", "no cabelo molhado, dos comprimentos às pontas, 5 minutos, e enxaguar"]
    ],
    compraSe: "pintas o cabelo e queres uma máscara de marca de cabeleireiro para cuidar da cor em casa.",
    evitaSe: "o teu cabelo é natural e só está um pouco seco: uma máscara de supermercado, como a [[pantene-repara-protege-mascara|Pantene]], faz o essencial.",
    fonte: { data: "2026-12-12", vendedor: "Amazon (Creators API)", marca: "https://www.lorealprofessionnel.es/todos-los-productos/tratamientos/vitamino-color-spectrum-mascarilla" }
  },
  {
    slug: "pantene-repara-protege-mascara",
    asin: "B0DGG9F59B",
    nome: "Pantene Pro-V Repara e Protege (máscara com queratina)",
    categoria: "mascaras-de-cabelo",
    papel: "Simples, para pontas secas",
    porque: "Uma máscara com queratina para cabelo seco e pontas maltratadas, de uma marca que encontras em qualquer supermercado. Para uma ou duas vezes por semana.",
    factos: [
      ["Embalagem", "3 frascos de 300 ml"],
      ["Com", "queratina, segundo a Pantene"],
      ["Para", "cabelo seco, com quebra ou pontas danificadas"],
      ["Textura", "cremosa"],
      ["Como se usa", "no cabelo molhado, massajar, deixar uns minutos e enxaguar"]
    ],
    compraSe: "queres uma máscara simples para usar uma ou duas vezes por semana, sem ir para as marcas de cabeleireiro.",
    evitaSe: "tens cabelo muito danificado por descolorações: aí faz mais sentido uma máscara pensada para cabelo pintado.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "ziaja-mascara-cabelo-proteinas-leite",
    asin: "B019OO1R0Y",
    nome: "Ziaja Máscara de Cabelo com leite de cabra",
    categoria: "mascaras-de-cabelo",
    papel: "Para cabelo baço e seco",
    porque: "Com queratina e leite de cabra, para o cabelo seco e sem brilho. Uma boa forma de começar a usar máscara sem gastar muito.",
    factos: [
      ["Volume", "200 ml"],
      ["Com", "queratina e leite de cabra, segundo a Ziaja"],
      ["Para", "cabelo baço e seco"]
    ],
    compraSe: "queres experimentar máscaras sem gastar muito e o teu cabelo está sobretudo seco e sem brilho.",
    evitaSe: "procuras uma máscara para cabelo pintado ou muito danificado: há opções mais específicas nesta lista.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "wella-fusion-mascara",
    asin: "B06Y2D2XVW",
    nome: "Wella Professionals Fusion (máscara de reparação intensa)",
    categoria: "mascaras-de-cabelo",
    papel: "Para cabelo que parte",
    porque: "Para o cabelo que parte quando o escovas: a Wella diz que o protege da quebra e dos metais da água. Também ajuda a desembaraçar.",
    factos: [
      ["Com", "aminoácidos de seda e lípidos, segundo a Wella"],
      ["Para", "cabelo seco e danificado"],
      ["O que a marca diz", "protege contra a quebra ao escovar e contra os metais da água"],
      ["Também", "ajuda a desembaraçar"]
    ],
    compraSe: "o teu cabelo parte com facilidade quando o escovas ou penteias e queres uma máscara de marca profissional.",
    evitaSe: "o teu problema é só falta de brilho: a [[ziaja-mascara-cabelo-proteinas-leite|Ziaja]] ou a [[pantene-repara-protege-mascara|Pantene]] chegam.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "kerastase-nutritive-masquintense",
    asin: "B0BZZK3R5S",
    nome: "Kérastase Nutritive Masquintense",
    categoria: "mascaras-de-cabelo",
    papel: "Nutrição de salão, para cabelo muito seco",
    porque: "A máscara nutritiva da Kérastase, para cabelo muito seco de fino a médio, com proteínas vegetais. Fica 3 a 5 minutos e enxagua-se.",
    factos: [
      ["Volume", "200 ml"],
      ["Para", "cabelo muito seco, de fino a médio, segundo a Kérastase"],
      ["Com", "proteínas de origem vegetal"],
      ["Como se usa", "depois do champô e da toalha, nos comprimentos e pontas, 3 a 5 minutos, e enxaguar"]
    ],
    compraSe: "tens cabelo muito seco, fino a médio, e queres uma máscara de gama alta que não pese.",
    evitaSe: "tens cabelo grosso: a Kérastase indica esta para cabelo fino a médio. Se o orçamento conta, a [[pantene-repara-protege-mascara|Pantene]] ou a [[ziaja-mascara-cabelo-proteinas-leite|Ziaja]] fazem o básico.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "kerastase-chroma-absolu-mascara",
    asin: "B09QH1RSSS",
    nome: "Kérastase Chroma Absolu Masque Chroma Filler",
    categoria: "mascaras-de-cabelo",
    guia: "kerastase-qual-escolher",
    papel: "Para cabelo pintado, médio a grosso",
    porque: "A máscara da linha para cabelo pintado: rica, para fios que ficaram ásperos e porosos com a coloração. Fica cinco minutos e enxagua-se.",
    factos: [
      ["Volume", "200 ml"],
      ["Para", "cabelo pintado, sensível ou danificado, sobretudo de fio médio a grosso, segundo a Kérastase"],
      ["Com", "aminoácido e Centella asiatica"],
      ["Como se usa", "depois do champô e da toalha, nos comprimentos e pontas, 5 minutos, e enxaguar"]
    ],
    compraSe: "pintas o cabelo, tens o fio médio ou grosso e sentes as pontas ásperas.",
    evitaSe: "tens o fio fino: para cabelo pintado, a [[loreal-professionnel-vitamino-color-spectrum-mascara|Vitamino Color Spectrum]] é outra opção de salão.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.kerastase.pt/produtos/chroma-absolu/masque-chroma-filler/" }
  },
  {
    slug: "kerastase-curl-manifesto-mascara",
    asin: "B094R8CJH9",
    nome: "Kérastase Curl Manifesto Masque Beurre Haute Nutrition",
    categoria: "mascaras-de-cabelo",
    guia: "kerastase-qual-escolher",
    papel: "Para caracóis apertados e cabelo crespo",
    porque: "Uma máscara muito rica, com mel de manuka e ceramida, para caracóis secos que partem com facilidade. Deixas cinco minutos num dia normal ou meia hora quando o cabelo pede mais.",
    factos: [
      ["Volume", "200 ml"],
      ["Para", "cabelo muito encaracolado e crespo, segundo a Kérastase"],
      ["Com", "mel de manuka e ceramida"],
      ["Como se usa", "em cabelo lavado e molhado, a desembaraçar com os dedos ou com um pente largo; 5 minutos ou 30, e enxaguar"],
      ["Frequência", "uma vez por semana ou depois de cada lavagem, segundo a Kérastase"]
    ],
    compraSe: "tens caracóis apertados ou cabelo crespo, seco, e queres uma máscara para lhes devolver a suavidade.",
    evitaSe: "tens ondas largas ou o fio fino: é uma textura rica. A [[kerastase-nutritive-masquintense|Masquintense]] é indicada para fio fino a médio.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.kerastase.pt/produtos/curl-manifesto/masque-beurre-haute-nutrition/" }
  },
  {
    slug: "kerastase-resistance-therapiste-mascara",
    asin: "B01KNWQW3I",
    nome: "Kérastase Résistance Masque Thérapiste",
    categoria: "mascaras-de-cabelo",
    guia: "kerastase-qual-escolher",
    papel: "Para cabelo muito danificado",
    porque: "Espessa e cremosa, para o cabelo que passou por demasiadas descolorações ou alisamentos e já perdeu a força. Fica cinco minutos e enxagua-se.",
    factos: [
      ["Volume", "200 ml"],
      ["Para", "cabelo muito danificado, sujeito a demasiados processos químicos, segundo a Kérastase"],
      ["Com", "aminoácidos e proteína de trigo hidrolisada"],
      ["Como se usa", "depois do champô e da toalha, nos comprimentos e pontas, 5 minutos, e enxaguar"]
    ],
    compraSe: "o teu cabelo parte, ficou áspero depois de descolorares ou alisares e queres uma máscara de reparação.",
    evitaSe: "o teu cabelo só está seco, sem química: a [[kerastase-nutritive-masquintense|Masquintense]] trata da secura.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.kerastase.pt/produtos/resistance/masque-therapiste/" }
  },
  {
    // 30/12: no lugar do Cecotec CurlClip 25 (envio em 1 a 3 meses).
    slug: "rowenta-precious-curls-25",
    asin: "B01K9O1B2M",
    nome: "Rowenta Precious Curls 25 mm (CF3460)",
    categoria: "modeladores",
    papel: "O primeiro modelador",
    porque: "Escolhes o programa para cabelo fino, normal ou grosso, enrolas a madeixa e ele avisa com um som quando o caracol está pronto. É de pinça, no tamanho que dá caracóis médios na maioria dos cabelos.",
    factos: [
      ["Diâmetro", "25 mm, com pinça"],
      ["Temperatura", "8 níveis, de 130 a 200 °C, com ecrã"],
      ["Programas", "3, para cabelo fino, normal ou grosso"],
      ["Temporizador", "5, 8 ou 10 segundos, com aviso sonoro"],
      ["Aquecimento", "45 segundos, segundo a Rowenta"],
      ["Segurança", "ponta fria, suporte para pousar e desliga-se sozinho"],
      ["Cabo e viagem", "giratório 360°; 110–240 V, para usar também fora da Europa"]
    ],
    compraSe: "queres o teu primeiro \"babyliss\": um modelador de pinça, para caracóis médios, que te diz quanto tempo esperar.",
    evitaSe: "queres caracóis muito largos e soltos em cabelo comprido: o [[babyliss-c332e-32|de 32 mm da BaByliss]] é mais indicado.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.rowenta.pt/p/premium-care-precious-curls/1830006015" }
  },
  {
    slug: "babyliss-c332e-32",
    asin: "B007BJEKIQ",
    nome: "BaByliss C332E 32 mm",
    categoria: "modeladores",
    papel: "Caracóis largos e ondas soltas",
    porque: "O modelador da BaByliss com um barril largo, para caracóis grandes e ondas soltas em cabelo médio a comprido. Tem muitas temperaturas para acertares no teu cabelo.",
    factos: [
      ["Diâmetro", "32 mm, com pinça"],
      ["Temperatura", "10 níveis, até 180 °C"],
      ["Segurança", "ponta fria e suporte para pousar"],
      ["Cabo", "giratório, 1,8 m"],
      ["Peso", "303 g"]
    ],
    compraSe: "tens cabelo médio a comprido e queres caracóis largos ou ondas soltas, com controlo fino da temperatura.",
    evitaSe: "tens cabelo curto: um barril de 32 mm faz pouco em cabelo curto. Para caracóis pequenos, o [[rowenta-cf2133-16|Rowenta de 16 mm]].",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "remington-pearl-conico-13-25",
    asin: "B09RNB4BHQ",
    nome: "Remington Pearl cónico 13–25 mm",
    categoria: "modeladores",
    papel: "Ondas com ar natural",
    porque: "Mais fino na ponta e mais largo na base: os caracóis ficam mais apertados em baixo e soltos em cima, com um ar mais natural. Traz luva resistente ao calor.",
    factos: [
      ["Diâmetro", "cónico, de 13 a 25 mm"],
      ["Temperatura", "9 níveis, de 130 a 210 °C, com ecrã"],
      ["Aquecimento", "30 segundos, segundo a Remington"],
      ["Revestimento", "cerâmica com pérolas, segundo a marca"],
      ["Segurança", "desliga sozinho após 60 minutos; luva resistente ao calor incluída"],
      ["Peso", "395 g"]
    ],
    compraSe: "queres ondas e caracóis com aspeto mais natural (a Remington indica-o para caracóis em espiral e ondas de praia) e já tens alguma prática.",
    evitaSe: "é o teu primeiro modelador e queres facilidade: os modeladores cónicos pedem mais jeito do que os de pinça. Aí, o [[rowenta-precious-curls-25|Rowenta de 25 mm]] ou o [[babyliss-curl-secret-lite|automático da BaByliss]].",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "babyliss-curl-secret-lite",
    asin: "B0D9HSFN4J",
    nome: "BaByliss Curl Secret Lite",
    categoria: "modeladores",
    papel: "Caracóis sem jeito nenhum",
    porque: "Põe a madeixa, ele puxa-a e enrola-a sozinho. Escolhes o sentido e o tempo do caracol, e pronto: caracóis certinhos mesmo para quem nunca se entendeu com o modelador.",
    factos: [
      ["Tipo", "automático (a BaByliss chama-lhe Auto-Curl)"],
      ["Barril", "19 mm, em cerâmica"],
      ["Temperatura", "5 níveis, de 150 a 210 °C"],
      ["Ajustes", "3 tempos e 3 sentidos do caracol (esquerda, direita ou alternado)"],
      ["Viagem", "voltagem para usar em todo o mundo, cabo rotativo de 1,8 m e tapete resistente ao calor"],
      ["Peso", "210 g"]
    ],
    compraSe: "nunca te entendeste com o modelador de pinça e queres caracóis certinhos sem teres de enrolar as madeixas à mão.",
    evitaSe: "queres caracóis muito largos: o barril é de 19 mm. Segue o manual na quantidade de cabelo de cada madeixa.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    // 30/12: no lugar do Cecotec Summer Waves (esgotado). Começa nos 180 °C: não se recomenda para cabelo fino ou pintado.
    slug: "cecotec-surfcare-multiwaves-5in1",
    asin: "B0HCVNMJQW",
    nome: "Cecotec SurfCare MultiWaves 5in1",
    categoria: "modeladores",
    papel: "Ondas de praia, e caracóis quando quiseres",
    porque: "A cabeça de três barris deixa o cabelo em ondas de praia, descontraídas e com movimento. E há mais quatro cabeças para os outros dias: de 19, 25 e 32 mm e uma cónica, dos caracóis marcados às ondas largas.",
    factos: [
      ["Diâmetro", "cabeças de 9 a 32 mm"],
      ["Cabeças", "três barris, 19 mm, 25 mm, 32 mm e uma cónica, de 19 a 9 mm"],
      ["Temperatura", "2 níveis: 180 e 210 °C"],
      ["Revestimento", "cerâmica"],
      ["Segurança", "ponta fria"],
      ["Cabo", "giratório 360°"]
    ],
    compraSe: "queres ondas de praia em cabelo médio a comprido e gostas da ideia de mudar de caracol sem comprar outro aparelho.",
    evitaSe: "o teu cabelo é fino, pintado ou descolorado: começa nos 180 °C. O [[remington-pearl-conico-13-25|Remington Pearl]] desce aos 130 °C e a marca também o indica para ondas de praia.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://cecotec.es/es/rizadores-de-pelo" }
  },
  {
    slug: "rowenta-cf2133-16",
    asin: "B0B9HT4MLL",
    nome: "Rowenta CF2133 16 mm",
    categoria: "modeladores",
    papel: "Caracóis pequenos e cabelo curto",
    porque: "Um modelador fino para caracóis pequenos e bem marcados, e para cabelo curto, onde os modeladores largos não pegam.",
    factos: [
      ["Diâmetro", "16 mm, com pinça"],
      ["Temperatura", "180 °C (a Rowenta indica esta temperatura)"],
      ["Revestimento", "cerâmica"],
      ["Segurança", "ponta fria e gancho para pendurar"],
      ["Peso", "360 g"]
    ],
    compraSe: "tens cabelo curto ou queres caracóis pequenos e marcados.",
    evitaSe: "tens cabelo muito fino ou pintado e queres baixar a temperatura: trabalha sempre a 180 °C.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "essie-gel-couture-top-coat",
    asin: "B07BBQ6K84",
    nome: "Essie Gel Couture Top Coat",
    categoria: "vernizes",
    papel: "Efeito gel em 2 passos",
    porque: "Unhas com brilho de gel sem lâmpada nem salão: a cor da linha Gel Couture e este top coat por cima. Tira-se como um verniz normal.",
    factos: [
      ["Volume", "13,5 ml"],
      ["Sistema", "2 passos: cor Gel Couture (sem base) e este top coat"],
      ["Lâmpada", "não precisa"],
      ["Tirar", "como um verniz normal, segundo a Essie"],
      ["Pincel", "torcido, para uma aplicação uniforme, segundo a marca"]
    ],
    compraSe: "queres o efeito gel mais simples possível, com uma marca fácil de encontrar e muitas cores na mesma linha.",
    evitaSe: "queres usar com os vernizes que já tens de outras marcas: o sistema é pensado para a cor Gel Couture.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "sally-hansen-miracle-gel-top-coat",
    asin: "B0F2B3J4LW",
    nome: "Sally Hansen Miracle Gel Super Shiny Shield (top coat)",
    categoria: "vernizes",
    papel: "O clássico do efeito gel",
    porque: "Um dos efeitos gel sem lâmpada mais conhecidos: a cor Miracle Gel e este top coat, e tira-se com o removedor que já tens em casa.",
    factos: [
      ["Volume", "14,7 ml"],
      ["Sistema", "2 passos: cor Miracle Gel e este top coat"],
      ["Lâmpada", "não precisa"],
      ["Duração", "a Sally Hansen diz que dura até 14 dias"],
      ["Reforço", "a marca aconselha outra camada de top coat por volta do 7.º dia"],
      ["Tirar", "com removedor de verniz comum"]
    ],
    compraSe: "queres um sistema de efeito gel conhecido, que se tira com o removedor que já tens em casa.",
    evitaSe: "contas com os 14 dias: a duração depende muito das tuas mãos e do que fazes com elas.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)" }
  },
  {
    slug: "opi-infinite-shine-base-top-coat",
    asin: "B0CRFV87H5",
    nome: "OPI Infinite Shine Top Coat",
    categoria: "vernizes",
    papel: "Manicure de salão, em casa",
    porque: "O top coat do efeito gel da OPI, a marca dos salões. O sistema tem três passos (base, cor e top coat): um passo a mais do que os outros, para quem gosta de uma manicure mais cuidada.",
    factos: [
      ["Volume", "15 ml"],
      ["Sistema", "3 passos: Infinite Shine Base Coat (vende-se à parte), duas camadas de cor e este top coat"],
      ["Lâmpada", "não precisa"],
      ["Duração", "a OPI diz que dura até 11 dias"]
    ],
    compraSe: "gostas de cores de marca de salão e não te importas de dar mais um passo para uma manicure mais cuidada.",
    evitaSe: "queres rapidez: os sistemas de dois passos ([[essie-gel-couture-top-coat|Essie]], [[sally-hansen-miracle-gel-top-coat|Sally Hansen]], [[rimmel-super-gel-top-coat|Rimmel]]) são mais rápidos.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "rimmel-super-gel-top-coat",
    asin: "B01BNK0VIG",
    nome: "Rimmel Super Gel Top Coat",
    categoria: "vernizes",
    papel: "Para experimentar o efeito gel",
    porque: "Duas camadas de cor Super Gel e este top coat, que seca à luz normal, sem lâmpada. Numa marca fácil de encontrar, para experimentares o efeito gel.",
    factos: [
      ["Volume", "12 ml"],
      ["Sistema", "2 passos: duas camadas de cor Super Gel e este top coat"],
      ["Lâmpada", "não precisa: seca à luz ambiente"],
      ["Tirar", "com removedor com acetona"]
    ],
    compraSe: "queres experimentar o efeito gel numa marca acessível e fácil de encontrar.",
    evitaSe: "não queres usar acetona: para tirar, a Rimmel indica removedor com acetona.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "essence-extreme-gel-top-coat",
    asin: "B0D6NF2TZD",
    nome: "Essence extreme GEL Top Coat",
    categoria: "vernizes",
    papel: "Para quem não tem tempo de esperar",
    porque: "O brilho de gel no fim da manicure, com secagem rápida e sem lâmpada UV, segundo a essence. É o frasco mais pequeno desta lista.",
    factos: [
      ["Volume", "8 ml"],
      ["Lâmpada", "não precisa"],
      ["Secagem", "rápida, segundo a essence"],
      ["Acabamento", "tipo salão, segundo a marca"]
    ],
    compraSe: "queres um top coat de efeito gel que seque depressa, sem lâmpada.",
    evitaSe: "queres um sistema com cor e top coat da mesma linha: aí, a [[essie-gel-couture-top-coat|Essie Gel Couture]] ou a [[sally-hansen-miracle-gel-top-coat|Sally Hansen Miracle Gel]].",
    fonte: { data: "2026-12-08", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  {
    slug: "loreal-revitalift-laser-retinol-puro",
    asin: "B08SS5TRP4",
    nome: "L'Oréal Paris Revitalift Laser Retinol Puro (sérum de noite)",
    categoria: "retinol",
    papel: "O primeiro retinol",
    porque: "Para quem nunca usou retinol: concentração baixa e instruções claras para começares devagar e a pele se habituar. Usa-se à noite, antes do creme.",
    factos: [
      ["Concentração", "0,2% de retinol puro, segundo a L'Oréal"],
      ["Volume", "30 ml, com 3 saquetas de sérum de ácido hialurónico"],
      ["Quando", "à noite, 3 a 4 gotas no rosto limpo e seco, antes do creme"],
      ["Começar", "2 vezes na primeira semana, depois noite sim, noite não (indicação da marca)"],
      ["De dia", "a L'Oréal indica creme com proteção solar SPF 20, no mínimo"],
      ["Evitar", "o contorno dos olhos"]
    ],
    compraSe: "nunca usaste retinol e queres um sérum de concentração baixa, com instruções claras para a pele se habituar.",
    evitaSe: "já usas retinol sem irritação e queres chegar aos 0,3%, o máximo permitido no rosto: aí faz mais sentido o [[the-ordinary-retinol-03-emulsao|The Ordinary 0,3%]].",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    // 30/12: no lugar do Retinol 1% em Esqualano. O Regulamento (UE) 2024/996 limita o retinol a 0,3% nos cosméticos de
    // rosto: acima disso não se vende a partir de 01/05/2027. Nada acima de 0,3% nesta categoria.
    slug: "the-ordinary-retinol-03-emulsao",
    asin: "B0GZXBLNPW",
    nome: "The Ordinary Retinol 0,3% (emulsão)",
    categoria: "retinol",
    papel: "O máximo permitido no rosto",
    porque: "Um sérum cremoso com 0,3% de retinol encapsulado, que se liberta aos poucos na pele, segundo a marca. A The Ordinary descreve-o como de força moderada, para todos os tipos de pele e também para quem começa.",
    factos: [
      ["Concentração", "0,3% de retinol encapsulado"],
      ["Volume", "30 ml"],
      ["Textura", "emulsão cremosa, segundo a marca"],
      ["Quando", "à noite, uma quantidade do tamanho de uma ervilha no rosto"],
      ["Avisos da marca", "usar proteção solar de dia; não usar com outros retinoides; evitar na gravidez e na amamentação"]
    ],
    compraSe: "queres saber exatamente a concentração que estás a usar e preferes uma textura cremosa a umas gotas.",
    evitaSe: "tens a pele sensível e nunca usaste retinol: os 0,2% do [[loreal-revitalift-laser-retinol-puro|Revitalift Laser]] são um começo mais suave.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://theordinary.com/en-pt/retinol-03-emulsion-100751.html" }
  },
  {
    slug: "olay-retinol-24-creme-noite",
    asin: "B0976Y9RLG",
    nome: "Olay Retinol 24 (creme de noite)",
    categoria: "retinol",
    papel: "Retinol e creme de noite num só",
    porque: "Em vez de sérum e creme, um só creme de noite com retinoide e hidratante: um passo a menos antes de dormir.",
    factos: [
      ["Formato", "creme de noite, 50 ml"],
      ["Com", "complexo retinoide e vitamina E, segundo a Olay"],
      ["Frasco", "de vidro, reutilizável com recarga, segundo a marca"]
    ],
    compraSe: "preferes um creme a um sérum e queres simplificar a rotina da noite.",
    evitaSe: "queres saber exatamente que concentração de retinol estás a usar: a Olay não a indica.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "cerave-serum-retinol",
    asin: "B0B913JC2W",
    nome: "CeraVe Sérum de Retinol (marcas e poros)",
    categoria: "retinol",
    papel: "Para poros e marcas de borbulhas",
    porque: "Um sérum leve para as marcas que as borbulhas deixam, os poros e a textura da pele, com retinol, niacinamida e ácido hialurónico. Sem óleo nem perfume.",
    factos: [
      ["Volume", "30 ml"],
      ["Com", "retinol, niacinamida e ácido hialurónico"],
      ["Textura", "leve; não comedogénico, sem óleo nem perfume, segundo a CeraVe"],
      ["Quando", "à noite, evitando os olhos"],
      ["De dia", "a CeraVe indica protetor solar enquanto usas este produto"]
    ],
    compraSe: "tens pele oleosa ou mista e o que te incomoda são os poros e as marcas que as borbulhas deixam.",
    evitaSe: "tens acne ativa ou inflamada: aí o caminho é um dermatologista, não um sérum.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  // 2026-12-01: entram 5 escovas de cabelo (guia das escovas), verificadas a 01/12: em stock, vendidas e enviadas pela
  // Amazon. Fora: Termix redonda (vendida por AVANDEZA), FRAMAR javali (Framar Store), Denman D3 (loja da Denman).
  {
    slug: "tangle-teezer-ultimate-detangler",
    asin: "B07D395945",
    nome: "Tangle Teezer The Ultimate Detangler",
    categoria: "escovas",
    papel: "Para desembaraçar sem puxões",
    porque: "A escova que passa pelos nós com menos puxões, com o cabelo seco ou acabado de lavar. Também serve para espalhar o amaciador ou a máscara.",
    factos: [
      ["Tipo", "desembaraçadora, para cabelo seco ou molhado"],
      ["Cerdas", "325, flexíveis, de duas alturas"],
      ["Cabelo", "liso, ondulado e encaracolado; também extensões e perucas, segundo a marca"],
      ["Comprimento", "24,3 cm"]
    ],
    compraSe: "o teu problema são os nós, sobretudo depois de lavar, e queres uma escova que também sirva para espalhar o amaciador ou a máscara.",
    evitaSe: "queres alisar ou dar volume enquanto secas: é uma escova para desembaraçar, não para modelar com o secador. Para isso, uma raquete ou uma redonda.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "beter-escova-esqueleto-fibras-trigo",
    asin: "B07PZ2H67L",
    nome: "Beter escova esqueleto antipuxões (fibras de trigo)",
    categoria: "escovas",
    papel: "Para caracóis, e para a mala",
    porque: "Pesa só 30 g e tem dentes espaçados que desembaraçam sem desfazer as ondas e os caracóis. Fácil de levar na mala.",
    factos: [
      ["Tipo", "esqueleto, desembaraçadora"],
      ["Palhetas", "20 mm, flexíveis e espaçadas"],
      ["Peso", "30 g"],
      ["Material", "fibras de trigo, casca de arroz e resina"],
      ["Cabelo", "húmido ou seco"]
    ],
    compraSe: "tens caracóis ou ondas e queres desembaraçar sem os desfazer, ou procuras uma escova leve e barata para levar na mala.",
    evitaSe: "queres usá-la com o secador: a própria Beter diz para não a usar com secador.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "olivia-garden-fingerbrush-care-iconic",
    asin: "B00N9506RA",
    nome: "Olivia Garden Fingerbrush Care Iconic",
    categoria: "escovas",
    papel: "Para um cabelo polido e com brilho",
    porque: "Mistura cerdas de javali, que alisam e dão brilho, com cerdas de nylon, que desembaraçam. A base flexível puxa menos: para escovar todos os dias.",
    factos: [
      ["Cerdas", "javali e nylon"],
      ["Base", "extra-flexível"],
      ["Cabelo", "liso ou ondulado, de fino a grosso, segundo a marca"],
      ["Extra", "ponta no cabo para separar madeixas"],
      ["Peso", "90 g"]
    ],
    compraSe: "tens cabelo liso ou ondulado e queres uma escova para o dia a dia que deixe o cabelo mais polido e com brilho.",
    evitaSe: "tens caracóis definidos: escovar caracóis secos desfaz a forma, e a marca indica-a para cabelo liso ou ondulado.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "ghd-the-all-rounder",
    asin: "B0C37FH3ZC",
    nome: "ghd The All Rounder (escova raquete)",
    categoria: "escovas",
    papel: "Liso polido sem prancha",
    porque: "A escova raquete da ghd para o fim da secagem: passa da raiz às pontas com o secador e deixa o cabelo liso e polido, sem precisares da prancha.",
    factos: [
      ["Tipo", "raquete (paddle)"],
      ["Cerdas", "resistentes, com efeito antiestático"],
      ["Uso", "com o secador, no fim da secagem"],
      ["Cabo", "antiderrapante"],
      ["Tamanho", "26,5 cm, 100 g"]
    ],
    compraSe: "secas o cabelo em casa e queres um resultado liso e polido sem passar a prancha, sobretudo se tens cabelo comprido.",
    evitaSe: "tens cabelo curto ou queres volume na raiz e pontas viradas: para isso, uma escova redonda.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "beter-escova-termica-ceramica-43",
    asin: "B00U8QX8IW",
    nome: "Beter escova térmica de cerâmica 43 mm",
    categoria: "escovas",
    papel: "Brushing com volume",
    porque: "A escova redonda do brushing: aquece com o ar do secador, dá volume à raiz e vira as pontas para dentro.",
    factos: [
      ["Tipo", "redonda térmica"],
      ["Diâmetro", "43 mm"],
      ["Tubo", "alumínio com cerâmica; segundo a Beter, espalha o calor por igual e reduz a eletricidade estática"],
      ["Cabelo", "húmido ou seco, com secador"]
    ],
    compraSe: "queres fazer brushing em casa, com volume na raiz e pontas para dentro, em cabelo médio ou comprido.",
    evitaSe: "tens cabelo muito curto (43 mm é grande para cabelo acima do queixo) ou nunca fizeste brushing: pede prática com as duas mãos, e uma [[cecotec-bamba-ceramiccare-unique|escova secadora]] é mais fácil.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  // 2026-12-01: entram 6 protetores solares de rosto (2.º guia de pele), verificados a 01/12: em stock, vendidos e
  // enviados pela Amazon. Fora: d'alba Waterfull (o mais comprado, 10 mil+, vendido pela loja da marca). Tema de saúde:
  // só SPF, filtros, textura e tipo de pele que a marca indica; nada de promessas (manchas, envelhecimento, ADN).
  {
    slug: "neutrogena-hydro-boost-fluido-spf50",
    asin: "B0DYVFQWM9",
    nome: "Neutrogena Hydro Boost Aqua Fluid SPF 50",
    categoria: "protetores-solares",
    papel: "Protege e hidrata, todos os dias",
    porque: "Proteção alta e hidratação no mesmo frasco, sem perfume: absorve depressa e fica bem como último passo da rotina da manhã.",
    factos: [
      ["Proteção", "SPF 50, UVA e UVB"],
      ["Com", "ácido hialurónico, provitamina B5, niacinamida e vitaminas C e E"],
      ["Textura", "absorção rápida, não gordurosa; sem perfume e não comedogénico, segundo a marca"],
      ["Pele", "todos os tipos"],
      ["Volume", "50 ml"]
    ],
    compraSe: "queres um protetor para todos os dias que também hidrate, sem perfume, e não gostas de texturas pesadas.",
    evitaSe: "vais para a praia ou fazer desporto: para isso, escolhe um resistente à água e ao suor, como o [[la-roche-posay-anthelios-uvmune-400-fluido|Anthelios UVMune 400]].",
    fonte: { data: "2026-12-12", vendedor: "Amazon (Creators API)" }
  },
  {
    slug: "cerave-locao-hidratante-rosto-spf50",
    asin: "B09XN22JBT",
    nome: "CeraVe Loção Hidratante de Rosto SPF 50",
    categoria: "protetores-solares",
    papel: "Creme de dia com proteção",
    porque: "O teu creme de dia, já com proteção alta: hidrata com ceramidas e niacinamida. Um só produto de manhã, para pele normal a seca.",
    factos: [
      ["Proteção", "SPF 50, UVA e UVB"],
      ["Com", "3 ceramidas, niacinamida e vitamina E"],
      ["Textura", "loção não oleosa; sem perfume e não comedogénica, segundo a marca"],
      ["Pele", "normal a seca"],
      ["Volume", "52 ml"]
    ],
    compraSe: "tens pele normal ou seca e queres trocar o creme hidratante da manhã por um que já traga proteção alta.",
    evitaSe: "vais estar muito tempo ao sol: a própria CeraVe diz que, para exposição solar intensa, deves usar um protetor solar.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "isdin-fusion-water-magic-spf50",
    asin: "B00Z72U6JQ",
    nome: "ISDIN Fusion Water MAGIC SPF 50",
    categoria: "protetores-solares",
    papel: "Leve como água, sem brilho",
    porque: "Uma textura que parece água: absorve logo e deixa a pele mate. E a ISDIN diz que não irrita os olhos.",
    factos: [
      ["Proteção", "SPF 50, UVA, UVB, luz azul e IR-A, segundo a marca"],
      ["Textura", "fluida, de base aquosa, com acabamento mate e sedoso"],
      ["Olhos", "não irrita os olhos, segundo a ISDIN (Safe Eye Tech)"],
      ["Com", "ácido hialurónico e vitamina E"],
      ["Volume", "50 ml"]
    ],
    compraSe: "tens pele mista ou oleosa, não suportas o brilho de alguns protetores e queres uma textura que desapareça logo.",
    evitaSe: "tens pele muito seca: o acabamento mate pode saber a pouco, e um protetor mais hidratante ([[cerave-locao-hidratante-rosto-spf50|CeraVe]], [[neutrogena-hydro-boost-fluido-spf50|Neutrogena]]) faz mais sentido.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "eucerin-oil-control-dry-touch-fps50",
    asin: "B0GXX9F3SJ",
    nome: "Eucerin Sun Gel-Creme Oil Control Dry Touch FPS 50+ (2 × 50 ml)",
    categoria: "protetores-solares",
    papel: "Para pele oleosa, sem brilho",
    porque: "Para quem fugia do protetor por ficar com a cara a brilhar: toque seco e acabamento mate, numa fórmula pensada para pele oleosa e com tendência para borbulhas. Vem em conjunto de dois.",
    factos: [
      ["Proteção", "FPS 50+, UVA, UVB e luz visível de alta energia, segundo a marca"],
      ["Textura", "gel-creme de toque seco, matificante; não comedogénica, segundo a marca"],
      ["Pele", "oleosa e com tendência acneica"],
      ["Formato", "conjunto de 2 × 50 ml"]
    ],
    compraSe: "tens pele oleosa ou borbulhas, fugias do protetor por te deixar a cara a brilhar e vais usá-lo todos os dias.",
    evitaSe: "preferes experimentar uma só embalagem primeiro: o [[isdin-fusion-water-magic-spf50|ISDIN Fusion Water MAGIC]] também tem acabamento mate. Se tens acne inflamada ou estás a fazer tratamento para a acne, escolhe o protetor com o dermatologista.",
    fonte: { data: "2026-12-12", vendedor: "Amazon (Creators API)" }
  },
  {
    slug: "la-roche-posay-anthelios-uvmune-400-fluido",
    asin: "B09SLGZDXH",
    nome: "La Roche-Posay Anthelios UVMune 400 Fluido com Cor SPF 50+",
    categoria: "protetores-solares",
    papel: "Para a praia e o desporto",
    porque: "Para quando estás mesmo ao sol: resiste à água, ao suor e à areia, e tem um toque de cor. Para a praia, a neve ou o treino.",
    factos: [
      ["Proteção", "SPF 50+, UVA (incluindo UVA ultralongos), UVB e IR-A, segundo a marca"],
      ["Resistência", "à água, ao suor e à areia"],
      ["Cor", "com cor, acabamento natural"],
      ["Textura", "fluido leve"],
      ["Pele", "também sensível ou com tendência a alergias solares, segundo a marca"],
      ["Volume", "50 ml"]
    ],
    compraSe: "precisas de um protetor de rosto para a praia, a piscina, a neve ou o desporto, que aguente o suor sem escorrer para os olhos.",
    evitaSe: "procuras um creme que também hidrate a pele seca no dia a dia (é um fluido de proteção, não um hidratante) ou queres um protetor sem cor.",
    fonte: { data: "2026-12-08", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  {
    slug: "isdin-fusion-water-magic-color-spf50",
    asin: "B07B9KD2JF",
    nome: "ISDIN Fusion Water MAGIC Color SPF 50",
    categoria: "protetores-solares",
    papel: "Protetor com cor, no lugar da base",
    porque: "A versão com cor do [[isdin-fusion-water-magic-spf50|Fusion Water]]: protege e uniformiza o tom num só passo, para os dias em que não te apetece base.",
    factos: [
      ["Proteção", "SPF 50, UVA, UVB, luz azul e IR-A, segundo a marca"],
      ["Cor", "3 tons, cobertura natural"],
      ["Textura", "ultraleve, acabamento sedoso"],
      ["Olhos", "não irrita os olhos, segundo a ISDIN (Safe Eye Tech)"],
      ["Volume", "50 ml"]
    ],
    compraSe: "queres proteção e um pouco de cor num só passo, nos dias em que não te apetece base.",
    evitaSe: "precisas de cobertura de base a sério ou tens pele muito clara ou muito escura: só há 3 tons, por isso confirma o tom antes de comprar.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  // 2026-12-02: cosmética coreana (guia "cosmetica-coreana"). Decisão do utilizador (02/12): nesta categoria entram
  // produtos vendidos pela LOJA OFICIAL da marca e enviados pela Amazon (a Amazon quase não vende cosmética coreana);
  // nunca revendedores (risco de contrafação e stock antigo). Fora por só haver revendedores a 02/12: Beauty of Joseon,
  // Dr. Althea 345 (creme), medicube, BIODANCE (máscara), Round Lab (protetor). Ver radar/2026-12-02-cosmetica-coreana.md.
  {
    slug: "anua-heartleaf-oleo-limpeza",
    asin: "B0DL8Y8N4G",
    nome: "Anua Heartleaf óleo de limpeza",
    categoria: "cosmetica-coreana",
    papel: "O primeiro passo da limpeza dupla",
    porque: "Ao fim do dia, desfaz a maquilhagem e o protetor solar; com um pouco de água fica leitoso e sai sem deixar a pele oleosa. Depois, só precisas do teu gel de limpeza habitual.",
    factos: [
      ["Remove", "maquilhagem, protetor solar, sebo e impurezas, segundo a Anua"],
      ["Ingredientes", "extrato de heartleaf (Houttuynia cordata); óleos de jojoba, girassol e grainha de uva; vitamina E"],
      ["Olhos", "pode usar-se à volta dos olhos, segundo testes de irritação ocular da marca"],
      ["Pele", "todos os tipos; testado como hipoalergénico e não comedogénico, segundo a marca"],
      ["Volume", "200 ml"]
    ],
    compraSe: "usas maquilhagem ou protetor solar todos os dias e queres tirá-los por completo antes de lavar o rosto.",
    evitaSe: "não usas maquilhagem nem protetor solar resistente à água: um gel de limpeza suave chega.",
    fonte: { data: "2026-12-02", vendedor: "Anua (loja oficial), enviado pela Amazon" }
  },
  {
    slug: "cosrx-snail-96-essence",
    asin: "B00PBX3L7K",
    nome: "COSRX Advanced Snail 96 Mucin Power Essence",
    categoria: "cosmetica-coreana",
    papel: "A hidratação leve, por baixo de tudo",
    porque: "Uma essência fluida de mucina de caracol que absorve depressa e deixa a pele hidratada sem peso. Entra depois da limpeza e antes do creme, de manhã ou à noite.",
    factos: [
      ["Ingredientes", "96,3% de secreção de caracol filtrada e hialuronato de sódio (1000 ppm), segundo a COSRX"],
      ["Para", "pele desidratada, segundo a marca"],
      ["Como", "depois de limpar e tonificar, em todo o rosto, com uma massagem leve"],
      ["Textura", "essência leve, de absorção rápida"],
      ["Volume", "100 ml"]
    ],
    compraSe: "a tua pele anda desidratada e queres um passo leve de hidratação que funcione por baixo de qualquer creme.",
    evitaSe: "preferes não usar ingredientes de origem animal: a base é secreção de caracol.",
    fonte: { data: "2026-12-02", vendedor: "COSRX Official, enviado pela Amazon" }
  },
  {
    slug: "anua-niacinamida-10-txa-4",
    asin: "B0DL92QM79",
    nome: "Anua Niacinamide 10 + TXA 4 sérum",
    categoria: "cosmetica-coreana",
    papel: "Para a pele baça e os poros",
    porque: "Um sérum leve com niacinamida, ácido tranexâmico e arbutina, que a Anua apresenta para a pele baça e os poros dilatados. Usa-se de manhã e à noite, antes do creme.",
    factos: [
      ["Ativos", "niacinamida 10%, ácido tranexâmico 4% e arbutina 2%, segundo a Anua"],
      ["Também", "ceramidas e ácido hialurónico"],
      ["Como", "umas gotas nas zonas a tratar, alargando aos poucos; de manhã e à noite, antes dos óleos e cremes"],
      ["Fórmula", "sem fragrância, textura aquosa"],
      ["Volume", "30 ml"]
    ],
    compraSe: "queres um sérum para a pele baça e os poros, para usar de manhã e à noite.",
    evitaSe: "tens a pele muito sensível e nunca usaste ativos: são três juntos, por isso começa por uma zona pequena, como a marca indica.",
    fonte: { data: "2026-12-02", vendedor: "Anua (loja oficial), enviado pela Amazon" }
  },
  {
    slug: "anua-acido-azelaico-10",
    asin: "B0DX122DHW",
    nome: "Anua Azelaic Acid 10 + Hyaluron sérum",
    categoria: "cosmetica-coreana",
    papel: "Para acalmar a vermelhidão",
    porque: "Ácido azelaico a 10% com três tipos de ácido hialurónico, que a Anua apresenta para acalmar a vermelhidão. Começa com uma ou duas gotas e vai subindo devagar.",
    factos: [
      ["Ativo", "ácido azelaico 10%, segundo a Anua"],
      ["Também", "três tipos de ácido hialurónico e extratos de trigo e cevada"],
      ["Como", "começar com 1 a 2 gotas e subir aos poucos até 5 (indicação da marca)"],
      ["Testes", "não comedogénico, segundo testes da marca"],
      ["Peso", "30 g"]
    ],
    compraSe: "a tua pele fica vermelha com facilidade e queres um sérum calmante para o dia a dia.",
    evitaSe: "a vermelhidão não passa, arde ou vem com borbulhas: pode ser rosácea, e aí quem decide o tratamento é o dermatologista.",
    fonte: { data: "2026-12-02", vendedor: "Anua (loja oficial), enviado pela Amazon" }
  },
  {
    slug: "cosrx-snail-92-creme",
    asin: "B01LEJ5MSK",
    nome: "COSRX Advanced Snail 92 All in One Cream",
    categoria: "cosmetica-coreana",
    papel: "O creme leve, de dia e de noite",
    porque: "Um creme em gel, leve, com mucina de caracol, ácido hialurónico e betaína: hidrata sem pesar e serve de manhã, por baixo do protetor, e à noite.",
    factos: [
      ["Ingredientes", "92% de mucina de caracol, ácido hialurónico e betaína, segundo a COSRX"],
      ["Textura", "creme leve, tipo gel"],
      ["Quando", "de dia e de noite"],
      ["Pele", "hipoalergénico e testado dermatologicamente, segundo a marca"],
      ["Peso", "100 g"]
    ],
    compraSe: "queres um creme hidratante leve, que sirva de manhã e à noite e não pese na pele.",
    evitaSe: "tens a pele muito seca e gostas de cremes ricos: este é leve, tipo gel.",
    fonte: { data: "2026-12-02", vendedor: "COSRX Official, enviado pela Amazon" }
  },
  {
    slug: "skin1004-hyalu-cica-sun-serum-spf50",
    asin: "B0F18RTV5B",
    nome: "SKIN1004 Madagascar Centella Hyalu-Cica Water-Fit Sun Serum SPF 50",
    categoria: "cosmetica-coreana",
    papel: "O protetor leve, em sérum",
    porque: "Um protetor solar com textura de sérum, ultraleve e sem sensação pegajosa, com centella asiática e ácido hialurónico. A SKIN1004 diz que não deixa marcas brancas. Fecha a rotina da manhã, por cima do creme.",
    factos: [
      ["Proteção", "SPF 50"],
      ["Textura", "sérum ultraleve, não pegajoso, segundo a marca"],
      ["Acabamento", "luminoso, sem marcas brancas, segundo a marca"],
      ["Ingredientes", "extrato de centella asiática e ácido hialurónico, entre outros"],
      ["Uso", "diário"],
      ["Volume", "50 ml"]
    ],
    compraSe: "queres um protetor de rosto leve para todos os dias, que não deixe a pele esbranquiçada.",
    evitaSe: "vais para a praia ou fazer desporto: aí, um protetor resistente à água e ao suor, como o [[la-roche-posay-anthelios-uvmune-400-fluido|La Roche-Posay UVMune 400]].",
    fonte: { data: "2026-12-08", vendedor: "Amazon (título e características lidos pela Creators API)" }
  },
  {
    slug: "dalba-waterfull-tone-up-spf50",
    asin: "B09D7QJP1M",
    nome: "d'Alba Waterfull Tone-up Sun Cream SPF50+",
    categoria: "cosmetica-coreana",
    papel: "Protetor que ilumina o tom",
    porque: "Um protetor solar com um tom rosado que dá luz à pele, com extrato de trufa branca. Para as manhãs em que queres proteção e bom ar num só passo.",
    factos: [
      ["Proteção", "SPF50+, PA++++"],
      ["Tom", "rosado, para iluminar (tone-up)"],
      ["Fórmula", "híbrida, com filtros físicos e químicos, segundo a d'Alba"],
      ["Também", "resistente ao suor, segundo a marca; vegano (certificação V-Label)"]
    ],
    compraSe: "queres que o protetor da manhã também dê luz ao tom, sem base.",
    evitaSe: "procuras cobertura ou um tom igual ao da tua pele: o tom rosado ilumina, não cobre; aí, o [[isdin-fusion-water-magic-color-spf50|ISDIN MAGIC Color]].",
    fonte: { data: "2026-12-02", vendedor: "d'Alba (loja oficial), enviado pela Amazon" }
  },
  // 2026-12-02: 5 cremes hidratantes de rosto (guia "melhor-creme-hidratante-rosto"), vendidos e enviados pela Amazon,
  // em stock a 02/12. Nutritic: factos do site da La Roche-Posay (laroche-posay.pt), a ficha da Amazon.es é curta.
  // Fora: Dr. Althea 345, medicube Jelly Cream e Neutrogena Retinol Boost (revendedores); Effaclar H (tratamento da acne).
  {
    slug: "neutrogena-hydro-boost-gel-agua",
    asin: "B01MF9YDQN",
    nome: "Neutrogena Hydro Boost Gel de Água",
    categoria: "cremes-hidratantes",
    papel: "Leve e fresco, para todos os dias",
    porque: "Um gel que hidrata sem deixar a pele oleosa: absorve depressa e deixa uma sensação fresca. É das escolhas mais simples para a pele normal a mista.",
    factos: [
      ["Ingredientes", "ácido hialurónico e trealose, segundo a Neutrogena"],
      ["Textura", "gel de água, leve e não oleoso"],
      ["Pele", "normal e mista, segundo a marca"],
      ["Volume", "50 ml"]
    ],
    compraSe: "a tua pele é normal ou mista e queres um hidratante leve que se sinta fresco na pele.",
    evitaSe: "tens a pele seca que repuxa: um gel leve pode saber a pouco; aí, o [[la-roche-posay-nutritic-intense-rico|Nutritic Intense Rico]].",
    fonte: { data: "2026-12-02", vendedor: "Amazon (ASIN trocado a 21/12, vendedor e stock pela Creators API)" }
  },
  {
    slug: "cerave-oil-control-gel",
    asin: "B0D3F5JXGR",
    nome: "CeraVe Oil Control Gel",
    categoria: "cremes-hidratantes",
    papel: "Para a pele que brilha",
    porque: "Um gel-creme para a pele mista a oleosa, que hidrata e, segundo a CeraVe, controla o brilho. A pele oleosa também precisa de hidratação, e este não a deixa pesada.",
    factos: [
      ["Ingredientes", "ceramidas essenciais e ácido hialurónico, com a tecnologia MVE da marca"],
      ["Pele", "mista a oleosa; adequado a pele sensível, segundo a CeraVe"],
      ["Promete", "controlar o brilho e reduzir o aspeto dos poros, segundo a marca"],
      ["Textura", "gel-creme"],
      ["Volume", "52 ml"]
    ],
    compraSe: "tens pele mista ou oleosa e o brilho a meio do dia incomoda-te.",
    evitaSe: "tens borbulhas que não passam ou estás a fazer tratamento para a acne: pergunta primeiro ao dermatologista que hidratante usar.",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  {
    slug: "cerave-locao-hidratante-pm",
    asin: "B07C5XYT19",
    nome: "CeraVe Loção Hidratante de Rosto PM",
    categoria: "cremes-hidratantes",
    papel: "O creme de noite",
    porque: "Uma loção leve para a noite, com ceramidas, niacinamida e ácido hialurónico, que a CeraVe apresenta para restaurar a barreira da pele. Rosto e pescoço limpos, antes de dormir.",
    factos: [
      ["Ingredientes", "ceramidas essenciais, niacinamida e ácido hialurónico, com a tecnologia MVE"],
      ["Quando", "à noite"],
      ["Pele", "normal a seca, segundo a CeraVe"],
      ["Como", "no rosto e no pescoço limpos e secos, até absorver"],
      ["Volume", "52 ml"]
    ],
    compraSe: "queres um hidratante simples para a noite, para pele normal a seca.",
    evitaSe: "procuras um creme para a manhã: não tem proteção solar; de dia, o [[cerave-locao-hidratante-rosto-spf50|CeraVe SPF 50]].",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  {
    slug: "la-roche-posay-nutritic-intense-rico",
    asin: "B00B5AN3M6",
    nome: "La Roche-Posay Nutritic Intense Rico",
    categoria: "cremes-hidratantes",
    papel: "Para a pele que repuxa",
    porque: "Um creme rico para a pele seca a muito seca, a que repuxa depois de lavar. Basta uma pequena avelã de manhã e à noite, no rosto, no pescoço e no decote.",
    factos: [
      ["Para", "pele seca a muito seca, que repuxa ou formigueja, segundo a La Roche-Posay"],
      ["Textura", "rica, suave e envolvente"],
      ["Quando", "de manhã e à noite, no rosto, pescoço e decote"],
      ["Quantidade", "uma pequena avelã de creme (indicação da marca)"],
      ["Pele", "dermatologicamente testado, fragrância hipoalergénica"],
      ["Volume", "50 ml"]
    ],
    compraSe: "a tua pele é seca a muito seca e os cremes leves não chegam.",
    evitaSe: "tens pele mista ou oleosa: é rico de mais para ti; aí, o [[cerave-oil-control-gel|CeraVe Oil Control]].",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  {
    slug: "loreal-revitalift-filler-dia-spf50",
    asin: "B094TYNC9T",
    nome: "L'Oréal Paris Revitalift Filler creme de dia SPF 50",
    categoria: "cremes-hidratantes",
    papel: "Antirrugas, já com proteção",
    porque: "Um creme de dia antirrugas com três tipos de ácido hialurónico e SPF 50: hidrata e protege do sol num só gesto, para quem quer simplificar a manhã.",
    factos: [
      ["Ingredientes", "três tipos de ácido hialurónico, segundo a L'Oréal"],
      ["Proteção", "SPF 50"],
      ["Para", "rugas e perda de volume, segundo a marca"],
      ["Quando", "de manhã"],
      ["Pele", "normal"]
    ],
    compraSe: "queres um creme de dia antirrugas que também proteja do sol, para simplificar a rotina da manhã.",
    evitaSe: "vais passar o dia ao sol, na praia ou a fazer desporto: aí, um protetor próprio e resistente à água, como o [[la-roche-posay-anthelios-uvmune-400-fluido|La Roche-Posay UVMune 400]].",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  {
    slug: "loreal-revitalift-filler-serum-olhos",
    asin: "B09R89BLYH",
    nome: "L'Oréal Paris Revitalift Filler sérum de olhos com cafeína",
    categoria: "contorno-de-olhos",
    papel: "Para as manhãs de olhos inchados",
    porque: "Um sérum com ácido hialurónico, cafeína e niacinamida, num aplicador de três bolas de aço que fica fresco na pele. Para as manhãs em que acordas com os olhos inchados e cansados.",
    factos: [
      ["Ingredientes", "ácido hialurónico, cafeína e niacinamida, segundo a L'Oréal"],
      ["Para", "rugas finas, olheiras e sinais de cansaço, segundo a marca"],
      ["Aplicador", "três bolas de aço inoxidável, para massajar"],
      ["Como", "de manhã e à noite, na pele limpa, com movimentos circulares do canto interno para a têmpora"],
      ["Pele", "adequado a pele sensível, segundo a marca"],
      ["Volume", "20 ml"]
    ],
    compraSe: "acordas com os olhos inchados e gostas de um gesto fresco de manhã, que também hidrate as rugas finas.",
    evitaSe: "procuras só um creme reparador e simples para pele sensível: aí, o [[cerave-creme-reparador-olhos|CeraVe reparador]].",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  {
    slug: "the-ordinary-caffeine-solution-5-egcg",
    asin: "B09N6Z61GL",
    nome: "The Ordinary Caffeine Solution 5% + EGCG",
    categoria: "contorno-de-olhos",
    papel: "Para papos e olheiras, sem complicar",
    porque: "Um sérum aquoso com cafeína a 5% e EGCG, do chá verde, para olhos cansados e papos. Uma gota de manhã e à noite, sozinho ou antes do creme.",
    factos: [
      ["Ingredientes", "cafeína a 5%, EGCG (extrato de chá verde), ácido hialurónico e extrato de soja, segundo a The Ordinary"],
      ["Para", "inchaço e olheiras, segundo a marca"],
      ["Textura", "sérum aquoso"],
      ["Como", "uma pequena quantidade no contorno dos olhos, de manhã e à noite"],
      ["Pele", "todos os tipos de pele"],
      ["Volume", "30 ml"]
    ],
    compraSe: "queres começar com uma fórmula simples para papos e olheiras, que podes usar sozinha ou por baixo de um creme.",
    evitaSe: "a pele à volta dos teus olhos é seca e pede creme: o sérum sozinho hidrata pouco; junta-lhe um creme, ou escolhe o [[cerave-creme-reparador-olhos|CeraVe reparador]]. A marca pede um teste numa pequena zona antes de usar.",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  {
    slug: "cerave-creme-reparador-olhos",
    asin: "B07C5T3DKW",
    nome: "CeraVe creme reparador de contorno de olhos",
    categoria: "contorno-de-olhos",
    papel: "Para a pele sensível, todos os dias",
    porque: "Um creme leve, sem perfume e de absorção rápida, com ceramidas, niacinamida e ácido hialurónico. Pensado para a pele que reage a tudo, de manhã por baixo da maquilhagem ou à noite.",
    factos: [
      ["Ingredientes", "ceramidas, niacinamida, ácido hialurónico e extratos marinhos e botânicos, segundo a CeraVe"],
      ["Para", "olheiras e bolsas, e reparar a barreira da pele, segundo a marca"],
      ["Pele", "todos os tipos; sem perfume e não comedogénico"],
      ["Como", "à volta dos olhos, de manhã e/ou à noite, a massajar até absorver"],
      ["Volume", "14 ml"]
    ],
    compraSe: "tens a pele sensível e queres um creme de olhos simples, sem perfume, para usar todos os dias.",
    evitaSe: "a tua prioridade são as rugas marcadas e a firmeza: aí, o [[eucerin-hyaluron-filler-elasticity-olhos|Eucerin Hyaluron-Filler + Elasticity]].",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  {
    slug: "eucerin-hyaluron-filler-elasticity-olhos",
    asin: "B0HC3NJWJY",
    nome: "Eucerin Hyaluron-Filler + Elasticity contorno de olhos SPF 20",
    categoria: "contorno-de-olhos",
    papel: "Para rugas e firmeza, depois dos 50",
    porque: "Um creme de olhos antienvelhecimento com ácido hialurónico, que a Eucerin apresenta para rugas profundas e para a perda de firmeza. Não tem perfume e a marca indica-o também para quem usa lentes de contacto.",
    factos: [
      ["Ingredientes", "ácido hialurónico de alto e baixo peso molecular e Arctiina, segundo a Eucerin"],
      ["Para", "rugas profundas, elasticidade e olheiras, segundo a marca"],
      ["Proteção", "SPF 20 e filtro UVA; de manhã, junta-lhe o protetor solar do rosto"],
      ["Pele", "madura; sem perfume e não comedogénico, segundo a marca"],
      ["Testes", "dermatológico e oftalmológico; adequado a quem usa lentes de contacto, segundo a marca"],
      ["Quando", "de dia e de noite, segundo a marca"],
      ["Volume", "15 ml"]
    ],
    compraSe: "passaste os 50, as rugas à volta dos olhos estão mais marcadas e queres um creme que trate também a firmeza.",
    evitaSe: "tens 20 e poucos anos e só queres hidratar: é mais do que precisas; o [[cerave-creme-reparador-olhos|CeraVe reparador]] chega.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.eucerin.pt/produtos/hyaluron-filler-elasticity/eye-care" }
  },
  {
    slug: "cerave-skin-renewing-olhos",
    asin: "B0FJLXQYDF",
    nome: "CeraVe Skin Renewing creme reafirmante de olhos",
    categoria: "contorno-de-olhos",
    papel: "Para as primeiras rugas",
    porque: "Um creme leve com um complexo de péptidos, que a CeraVe apresenta para os primeiros sinais de idade: linhas de expressão, firmeza e luminosidade à volta dos olhos.",
    factos: [
      ["Ingredientes", "complexo de péptidos, segundo a CeraVe"],
      ["Para", "primeiros sinais de envelhecimento, linhas de expressão e firmeza, segundo a marca"],
      ["Textura", "creme leve"],
      ["Pele", "desenvolvido com dermatologistas; repara a barreira da pele, segundo a marca"]
    ],
    compraSe: "começas a ver as primeiras linhas à volta dos olhos e queres um creme leve que trate disso desde já.",
    evitaSe: "o teu problema são os papos de manhã: um sérum com cafeína, como o [[the-ordinary-caffeine-solution-5-egcg|The Ordinary 5% + EGCG]], está mais pensado para isso.",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  {
    slug: "isdin-k-ox-eyes",
    asin: "B01BMLQ4JQ",
    nome: "ISDIN K-Ox Eyes",
    categoria: "contorno-de-olhos",
    papel: "Para olheiras roxas e bolsas",
    porque: "O creme de olhos da ISDIN com vitamina K oxidada e ácido hialurónico, que a marca indica para bolsas e para atenuar, aos poucos, a cor roxa ou pigmentada das olheiras.",
    factos: [
      ["Ingredientes", "óxido de vitamina K e ácido hialurónico, segundo a ISDIN"],
      ["Para", "bolsas e olheiras roxas ou pigmentadas, segundo a marca"],
      ["Pele", "todos os tipos; testado dermatológica e oftalmologicamente"],
      ["Volume", "15 g"]
    ],
    compraSe: "as tuas olheiras são arroxeadas ou escuras e queres um creme pensado sobretudo para elas e para as bolsas.",
    evitaSe: "procuras um creme antirrugas: a ISDIN apresenta-o sobretudo para olheiras e bolsas; para rugas, o [[eucerin-hyaluron-filler-elasticity-olhos|Eucerin Hyaluron-Filler]]. Olheiras de família ou muito fundas pedem mais do que um creme: fala com um dermatologista.",
    fonte: { data: "2026-12-02", vendedor: "Amazon" }
  },
  // Sérum de vitamina C (05/12): confirmados na Amazon.es a 05/12, em stock, vendidos e enviados pela Amazon.
  {
    slug: "garnier-vitamina-c-serum-antimanchas",
    asin: "B09BD7L35V",
    nome: "Garnier Vitamina C Sérum Anti-manchas",
    categoria: "serum-vitamina-c",
    papel: "Para manchas, em pele sensível",
    porque: "Para quando o que te incomoda são as manchas escuras: textura leve, que entra depressa e não atrasa a manhã. A Garnier apresenta-o para todos os tipos de pele, também as sensíveis.",
    factos: [
      ["Com", "niacinamida, um derivado de vitamina C e ácido salicílico (3,5% no total), segundo a Garnier"],
      ["Para", "todos os tipos de pele, incluindo sensível; testado dermatologicamente"],
      ["O que a marca diz", "reduz visivelmente as manchas escuras e dá luminosidade"],
      ["Como se usa", "no rosto limpo, massajando, sem tocar no contorno dos olhos"]
    ],
    compraSe: "o que te incomoda são manchas escuras e queres começar com uma marca fácil de encontrar e uma textura leve.",
    evitaSe: "queres vitamina C pura e em concentração alta: este usa um derivado; para isso, o [[loreal-serum-12-vitamina-c-pura|L'Oréal Paris 12%]].",
    fonte: { data: "2026-12-05", vendedor: "Amazon" }
  },
  {
    slug: "loreal-serum-12-vitamina-c-pura",
    asin: "B0BSH3Z6PQ",
    nome: "L'Oréal Paris Sérum 12% Vitamina C Pura",
    categoria: "serum-vitamina-c",
    papel: "Vitamina C pura, para mais luz",
    porque: "Para a pele baça e os poros que se notam ao espelho: duas a três gotas de manhã, antes do creme e do protetor solar.",
    factos: [
      ["Concentração", "12% de vitamina C pura, segundo a L'Oréal"],
      ["Volume", "30 ml"],
      ["O que a marca diz", "pele mais luminosa e poros menos visíveis, num teste da marca com 63 pessoas durante 8 semanas"],
      ["Para", "todos os tipos e tons de pele, incluindo sensíveis, segundo a marca"],
      ["Como se usa", "2 a 3 gotas no rosto e no pescoço limpos, longe dos olhos"],
      ["De dia", "a L'Oréal indica creme com proteção solar FPS 20, no mínimo"]
    ],
    compraSe: "queres vitamina C pura, numa concentração indicada pela marca, para mais luminosidade e poros menos visíveis.",
    evitaSe: "a tua pele reage com facilidade e nunca usaste vitamina C: começa por uma fórmula mais suave, como a [[garnier-vitamina-c-serum-antimanchas|Garnier]], e vê como a pele responde.",
    fonte: { data: "2026-12-05", vendedor: "Amazon" }
  },
  {
    slug: "la-roche-posay-serum-vitamina-c",
    asin: "B0DHS9NX45",
    nome: "La Roche-Posay Pure Vitamin C12 sérum antirrugas iluminador",
    categoria: "serum-vitamina-c",
    papel: "Vitamina C pura, para rugas e luz",
    porque: "Para quando as rugas já se notam e a pele perdeu viço: duas a três gotas de manhã, no rosto, no pescoço e no decote.",
    factos: [
      ["Concentração", "12% de vitamina C pura, segundo a La Roche-Posay"],
      ["Também com", "ácido salicílico e neurosensina, segundo a marca"],
      ["Volume", "30 ml"],
      ["O que a marca diz", "corrige as rugas, dá luminosidade e uniformiza o tom"],
      ["Para", "todos os tipos de pele, incluindo a sensível, segundo a marca"],
      ["Como se usa", "2 a 3 gotas de manhã, no rosto, pescoço e decote limpos, antes do creme"]
    ],
    compraSe: "queres tratar as rugas e a falta de luz com o mesmo sérum, de uma marca de farmácia, e usá-lo também no pescoço e no decote.",
    evitaSe: "o que procuras é sobretudo atenuar manchas: a [[garnier-vitamina-c-serum-antimanchas|Garnier]] é apresentada para isso.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.laroche-posay.es/vitamin-c/pure-vitamin-c12-serum" }
  },
  {
    slug: "cerave-skin-renewing-serum-vitamina-c",
    asin: "B0FHPZ4KGH",
    nome: "CeraVe Skin Renewing Sérum com Vitamina C",
    categoria: "serum-vitamina-c",
    papel: "Luminosidade, de uma marca de farmácia",
    porque: "Para quem já confia na CeraVe e quer juntar vitamina C à rotina sem mudar de marca: a CeraVe apresenta-o para iluminar a pele e dar proteção antioxidante.",
    factos: [
      ["Volume", "30 ml, em tubo"],
      ["O que a marca diz", "ilumina visivelmente a pele e dá proteção antioxidante"]
    ],
    compraSe: "já usas CeraVe (o [[cerave-serum-retinol|sérum de retinol]] ou a [[cerave-locao-hidratante-rosto-spf50|loção com SPF 50]]) e queres a vitamina C da mesma marca.",
    evitaSe: "queres saber a concentração exata de vitamina C antes de comprar: a [[loreal-serum-12-vitamina-c-pura|L'Oréal Paris]] indica os 12%.",
    fonte: { data: "2026-12-05", vendedor: "Amazon" }
  },
  {
    slug: "babaria-serum-vitamina-c",
    asin: "B07K6XHDB5",
    nome: "Babaria Sérum Facial Vitamina C",
    categoria: "serum-vitamina-c",
    papel: "Para experimentar, sem gastar muito",
    porque: "Para experimentar a vitamina C antes de decidir se fica na rotina: textura ultraleve, de absorção rápida, com ácido hialurónico e vitamina E na mesma fórmula.",
    factos: [
      ["Volume", "30 ml"],
      ["Com", "vitamina C, ácido hialurónico e vitamina E, segundo a Babaria"],
      ["O que a marca diz", "dá brilho à pele baça, atenua as manchas e melhora a firmeza"],
      ["Textura", "ultraleve, de absorção rápida"]
    ],
    compraSe: "queres experimentar um sérum de vitamina C numa marca acessível, com ácido hialurónico na mesma fórmula.",
    evitaSe: "procuras uma marca de farmácia: aí, a [[la-roche-posay-serum-vitamina-c|La Roche-Posay]] ou o [[cerave-skin-renewing-serum-vitamina-c|CeraVe]].",
    fonte: { data: "2026-12-05", vendedor: "Amazon" }
  },
  {
    slug: "maybelline-sky-high-preta",
    asin: "B08P4YPB8Q",
    nome: "Maybelline Lash Sensational Sky High Preta",
    categoria: "mascaras-de-pestanas",
    papel: "Para chegar às pestanas curtas",
    porque: "A ponta estreita da escova ajuda-te a trabalhar o canto interno do olho. A Maybelline combina essa forma cónica com uma haste flexível, para poderes acompanhar a linha das pestanas até ao canto exterior.",
    factos: [["Escova","cónica e flexível"],["Tom","preto"],["Efeito","comprimento e volume"]],
    compraSe: "costumas deixar por pintar as pestanas mais pequenas junto ao nariz.",
    evitaSe: "preferes uma escova densa para depositar bastante produto de uma vez.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://www.maybelline.es/todos-los-productos/maquillaje-de-ojos/mascara-de-pestanas/lash-sensational-sky-high-washable-mascara-makeup"}
  },
  {
    slug: "loreal-panorama-preta",
    asin: "B0CJ5GW8RY",
    nome: "L'Oréal Paris Panorama Preta",
    categoria: "mascaras-de-pestanas",
    papel: "Para abrir o olhar em leque",
    porque: "Quando queres dar destaque às pestanas do canto exterior, conta tanto a largura do leque como o comprimento das pontas. A Panorama privilegia o volume ao longo de toda a linha. Experimenta orientar a escova para fora na última passagem.",
    factos: [["Efeito","volume panorâmico"],["Tom","preto"]],
    compraSe: "gostas de um olhar marcado de uma ponta à outra da pálpebra.",
    evitaSe: "preferes um acabamento discreto que alongue sobretudo as pontas.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://www.loreal-paris.es/volume-million-lashes/mascara-de-pestanas-panorama"}
  },
  {
    slug: "maybelline-sky-tubes",
    asin: "B0G52CKKMT",
    nome: "Maybelline Lash Sensational Sky Tubes Very Black",
    categoria: "mascaras-de-pestanas",
    papel: "Para tirar a máscara com água morna",
    porque: "Ao secar, a fórmula envolve cada pestana numa pequena película. Ao fim do dia, a Maybelline indica que molhes bem as pestanas com água morna e deslizes os dedos suavemente para baixo. As películas soltam-se inteiras.",
    factos: [["Fórmula","tubular"],["Remoção","água morna"],["Tom","Very Black"]],
    compraSe: "preferes retirar o rímel no lavatório com água morna.",
    evitaSe: "procuras uma máscara para manter durante um banho quente.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://www.maybelline.com/eye-makeup/mascara/lash-sensational-sky-tubes-tubing-mascara"}
  },
  {
    slug: "loreal-telescopic-extensionist",
    asin: "B0FPX87BRC",
    nome: "L'Oréal Paris Telescopic Extensionist Preta",
    categoria: "mascaras-de-pestanas",
    papel: "Para alongar e separar",
    porque: "A escova curva acompanha a linha da pálpebra. A marca combina cerdas que penteiam as pestanas com uma fórmula com fibras, pensada para destacar as pontas. Faz sentido se gostas de ver cada pestana desenhada.",
    factos: [["Escova","curva"],["Fórmula","com fibras"],["Tom","preto"]],
    compraSe: "preferes comprimento visível e pestanas separadas.",
    evitaSe: "queres sobretudo espessura na base das pestanas.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://www.loreal-paris.es/telescopic/extensionist"}
  },
  {
    slug: "rimmel-scandaleyes-reloaded",
    asin: "B01J1A1KNK",
    nome: "Rimmel Scandaleyes Reloaded 001 Black",
    categoria: "mascaras-de-pestanas",
    papel: "Para carregar no volume",
    porque: "Esta escova de cerdas densas deposita produto ao longo das pestanas. É uma escolha para quem gosta da linha do olho bem marcada. Se tens pouco espaço entre as pestanas e a pálpebra, uma escova mais fina pode ser mais fácil de manobrar.",
    factos: [["Escova","cerdas densas"],["Tom","001 Black"],["Volume da embalagem","12 ml"]],
    compraSe: "gostas de uma escova cheia e de um acabamento intenso.",
    evitaSe: "preferes maquilhar as pestanas inferiores com uma ponta pequena.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://www.rimmellondon.com/en-au/eyes/mascaras/scandaleyes-reloaded-mascara"}
  },
  {
    slug: "hs-menthol-fresh-duo",
    asin: "B0CRHK7TVB",
    nome: "H&S Menthol Fresh 2 × 1 L",
    categoria: "champos-anticaspa",
    papel: "Para repor o champô que já usas",
    porque: "Dois frascos de um litro fazem sentido quando já conheces o aroma a mentol e sabes que usas o champô até ao fim. A H&S apresenta esta fórmula para uso diário. O tamanho do conjunto pesa na decisão se é a tua primeira experiência com a gama.",
    factos: [["Embalagem","2 frascos de 1 litro"],["Aroma","mentol"],["Utilização","uso diário, segundo a marca"]],
    compraSe: "já usas a fórmula e queres repor os dois frascos de uma vez.",
    evitaSe: "estás a experimentar champô anticaspa ou preferes evitar aromas mentolados.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://www.hys.es/es-es/productos-anticaspa/champu-anticaspa/menthol-fresh/"}
  },
  {
    slug: "vichy-dercos-ds-recarga",
    asin: "B0F1FXGTVJ",
    nome: "Vichy Dercos DS Recarga Normal a Oleoso",
    categoria: "champos-anticaspa",
    papel: "Para voltar a encher o frasco",
    porque: "Se já tens o frasco Dercos DS e a fórmula para cabelo normal a oleoso te convém, podes repô-la com esta bolsa de 390 ml. Confere a indicação de tipo de cabelo na frente da embalagem antes de encomendar. Há recargas da mesma gama para cabelo seco.",
    factos: [["Formato","recarga de 390 ml"],["Cabelo","normal a oleoso"]],
    compraSe: "queres continuar com o Dercos DS para cabelo normal a oleoso e reaproveitar o frasco.",
    evitaSe: "precisas do frasco com doseador ou procuras a versão para cabelo seco.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://www.vichy.pt/todos-os-produtos/cuidados-capilares/champos/caspa/dercos-recarga-champo-anticaspa-ds-cabelo-normal-a-oleoso"}
  },
  {
    slug: "sebamed-champo-anticaspa",
    asin: "B07ZRQDL76",
    nome: "Sebamed Champô Anticaspa",
    categoria: "champos-anticaspa",
    papel: "Para caspa com raízes oleosas",
    porque: "Se as raízes ganham oleosidade entre lavagens e tens descamação, a Sebamed aponta esta fórmula com piroctona olamina para esse perfil. Na lavagem, a marca aconselha a fazer espuma na mão, massajar suavemente o couro cabeludo e enxaguar bem.",
    factos: [["Ingrediente","piroctona olamina"],["pH","5,5"],["Perfume","presente na fórmula"]],
    compraSe: "queres um champô de frasco para cabelo oleoso com caspa.",
    evitaSe: "procuras especificamente uma fórmula sem perfume.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://sebamed.com/en/p/anti-dandruff-shampoo/"}
  },
  {
    slug: "isdin-zincation-anticaspa",
    asin: "B00GY25AH6",
    nome: "ISDIN Zincation Champô Anticaspa",
    categoria: "champos-anticaspa",
    papel: "Para quem alterna entre caspa seca e oleosa",
    porque: "A ISDIN indica o Zincation para caspa visível, tanto seca como oleosa, e para uso diário. Se lavas o cabelo com frequência, tens aqui um só frasco para a rotina, sem teres de escolher entre duas versões consoante o aspeto da descamação.",
    factos: [["Volume","400 ml"],["Indicação da marca","caspa seca e oleosa"],["Utilização","uso diário"]],
    compraSe: "lavas o cabelo com frequência e preferes uma fórmula indicada para os dois tipos de caspa.",
    evitaSe: "já tens uma rotina que resulta e só precisas de uma recarga para o teu frasco.",
    fonte: {"data":"2026-12-05","vendedor":"Amazon","marca":"https://www.isdin.com/es/p/zincation-champu-anticaspa-400-ml/3201"}
  },
  {
    slug: "neutrogena-cica-corpo",
    asin: "B00BN7XKOW",
    nome: "Neutrogena Fórmula Norueguesa CICA 400 ml",
    categoria: "cremes-de-corpo",
    papel: "Para as zonas que repuxam no inverno",
    porque: "As canelas a repuxar depois do banho pedem um cuidado diferente do resto do corpo. A Neutrogena indica a loção CICA para pele muito seca, com 10% de glicerina e centella asiática, e descreve uma textura não gordurosa que te deixa vestir logo a seguir. Começa pelas zonas que sentes mais desconfortáveis, como os cotovelos, os joelhos e as canelas, e repara em como ficam ao fim do dia. O frasco de 400 ml tem doseador e chega para perceberes se a textura te agrada, sem te comprometeres com litros de creme. Se depois disso ainda quiseres mais conforto nessas zonas, o passo seguinte é uma textura mais densa, em creme ou bálsamo, só aí.",
    factos: [
      ["Volume", "400 ml"],
      ["Textura", "loção não gordurosa, segundo a marca"],
      ["Com", "10% de glicerina e centella asiática"],
      ["Indicação da marca", "pele muito seca"]
    ],
    compraSe: "tens zonas muito secas, como as canelas ou os cotovelos, e queres uma loção que não deixe a pele gordurosa.",
    evitaSe: "a tua pele é normal a seca e só queres uma loção leve para todos os dias: a [[nivea-hidratacao-express-corpo|Nivea Express]] é indicada para isso.",
    fonte: { data: "2026-12-12", vendedor: "Amazon (Creators API)" }
  },
  {
    slug: "elizabeth-arden-green-tea-corpo",
    asin: "B002SSDHUW",
    nome: "Elizabeth Arden Green Tea Honey Drops 500 ml",
    categoria: "cremes-de-corpo",
    papel: "Para quem também escolhe pelo aroma",
    porque: "Há quem queira que o creme desapareça logo depois de o aplicar e há quem goste de continuar a sentir o aroma na pele. Este boião da Elizabeth Arden destina-se ao segundo grupo. A marca descreve uma textura rica com mel e extrato aromático de chá verde. Pensa na ocasião em que o usarias. Ao fim do dia, com tempo para espalhar o creme, o boião pode assentar bem na rotina. De manhã, se já usas um perfume cujo cheiro queres preservar, o aroma do creme pode competir com ele. O boião de 500 ml também pede mais espaço do que um frasco pequeno. Escolhe-o se é mesmo essa combinação de textura rica e fragrância que procuras.",
    factos: [["Formato","boião de 500 ml"],["Textura","creme rico"],["Com","mel e extrato de chá verde, segundo a marca"]],
    compraSe: "gostas do aroma Green Tea e procuras um creme rico que também faça parte do teu ritual de perfume.",
    evitaSe: "preferes cuidados corporais sem fragrância. Nesse caso, vê a [[cerave-locao-hidratante-corpo|loção sem perfume da CeraVe]].",
    fonte: {"data":"2026-12-06","vendedor":"Amazon","marca":"https://www.elizabetharden.com/products/green-tea-honey-drops-body-cream"}
  },
  {
    slug: "nivea-body-milk-corpo",
    asin: "B0DH595MYF",
    nome: "Nivea Body Milk Nutritivo 625 ml",
    categoria: "cremes-de-corpo",
    papel: "Para a pele seca de todos os dias",
    porque: "O Body Milk Nutritivo faz sentido quando a secura não se limita a um cotovelo ou a uma canela e preferes uma loção para aplicar nos braços e nas pernas todos os dias. A Nivea indica esta versão para pele seca a muito seca e destaca o óleo de amêndoas e o ácido hialurónico. O frasco de 625 ml é uma escolha prática se fazes a aplicação de corpo inteiro com regularidade. Se alternas produtos consoante a estação ou viajas só com bagagem de mão, é um volume menos conveniente. A decisão aqui é simples. Escolhe pelo conforto que pretendes ao longo da rotina e pela facilidade de acabar o frasco, sem te deixares guiar pelo tamanho apenas.",
    factos: [["Volume","625 ml"],["Indicação","pele seca a muito seca"],["Com","óleo de amêndoas e ácido hialurónico, segundo a marca"]],
    compraSe: "costumas hidratar braços e pernas depois do banho e queres um frasco individual de maior capacidade.",
    evitaSe: "precisas de um formato pequeno ou preferes uma textura declaradamente ultraleve para te vestires depressa.",
    fonte: {"data":"2026-12-06","vendedor":"Amazon","marca":"https://www.nivea.es/productos/body-milk-nutritivo-625ml-40060000859200244.html"}
  },
  {
    slug: "nivea-hidratacao-express-corpo",
    asin: "B0GD2L7SRV",
    nome: "Nivea Hidratação Express 400 ml",
    categoria: "cremes-de-corpo",
    papel: "Para aplicar e vestir logo a seguir",
    porque: "A tua rotina não tem de ter cinco minutos reservados para o creme. Às vezes a melhor escolha é aquela que usas mesmo, entre sair do duche e vestir as calças. A Nivea descreve a Express como uma loção ultraleve para pele normal a seca. O frasco individual de 400 ml também reduz o compromisso para quem está a experimentar. Observa como a pele se sente ao fim de um dia normal. Se a textura te agrada nos braços mas continuas a querer um cuidado mais rico nas canelas, podes usar a loção na maior parte do corpo e reservar uma fórmula mais rica só para onde a sentes necessária. É um modo simples de ajustar a rotina sem a tornar mais demorada.",
    factos: [["Volume","400 ml"],["Textura","loção ultraleve"],["Indicação","pele normal a seca"]],
    compraSe: "valorizas uma loção leve e tens pele normal a seca.",
    evitaSe: "preferes a sensação de um bálsamo nas zonas mais secas ou queres uma fórmula explicitamente sem perfume.",
    fonte: {"data":"2026-12-06","vendedor":"Amazon","marca":"https://www.nivea.es/productos/locion-corporal-hidratante-express-40059009585250244.html"}
  },
  {
    slug: "cerave-locao-hidratante-corpo",
    asin: "B07CG2TD9F",
    nome: "CeraVe Loção Hidratante 236 ml",
    categoria: "cremes-de-corpo",
    papel: "Para uma rotina sem perfume",
    porque: "Esta loção interessa a quem quer hidratar a pele sem acrescentar outro aroma ao banho. A CeraVe apresenta-a como sem perfume, de textura leve, com três ceramidas e ácido hialurónico. Se gostas de usar o teu perfume depois de te vestires, uma loção sem fragrância é mais fácil de encaixar. Serve para o rosto e para o corpo, o que dá jeito numa mala de fim de semana ou numa prateleira pequena. O frasco de 236 ml é bom para experimentar, mas acaba depressa se hidratas o corpo inteiro todos os dias. Sem perfume não quer dizer que sirva a toda a gente: se a tua pele reage a determinados ingredientes, lê a lista da embalagem antes de comprar.",
    factos: [
      ["Volume", "236 ml"],
      ["Textura", "loção leve"],
      ["Perfume", "sem perfume, segundo a marca"],
      ["Com", "três ceramidas e ácido hialurónico"],
      ["Onde", "rosto e corpo"]
    ],
    compraSe: "queres uma loção leve e sem perfume, num frasco pequeno, para o corpo e também para o rosto.",
    evitaSe: "hidratas o corpo inteiro todos os dias e queres um frasco que dure: o [[nivea-body-milk-corpo|Nivea Body Milk]] tem 625 ml.",
    fonte: { data: "2026-12-12", vendedor: "Amazon (Creators API)", marca: "https://www.cerave.pt/todos-os-produtos/locao-hidratante" }
  },
  {
    slug: "garnier-micelar-classica-700",
    asin: "B01MFA51IR",
    nome: "Garnier Água Micelar Clássica 700 ml",
    categoria: "agua-micelar",
    papel: "Para a limpeza e maquilhagem do dia a dia",
    porque: "O frasco rosa é a escolha mais direta se procuras uma água micelar que possas usar no rosto, nos olhos e nos lábios. A Garnier apresenta a fórmula Tudo em 1 como uma limpeza sem enxaguamento, adequada também a pele sensível. A versão de 700 ml é a que faz sentido deixar no lavatório se já usas este gesto quase todos os dias. Pensa sobretudo no tipo de maquilhagem que tiras. Para uma base leve ou um dia em que praticamente só usaste batom, começa com um disco humedecido e passa-o sem esfregar. Se usas máscara resistente à água e precisas de insistir junto às pestanas, vale a pena escolher uma fórmula com essa indicação expressa.",
    factos: [["Volume","700 ml"],["Zonas","rosto, olhos e lábios"],["Enxaguamento","dispensável segundo a Garnier"]],
    compraSe: "queres a versão clássica num frasco grande para uso regular em casa.",
    evitaSe: "procuras um frasco de viagem ou uma fórmula bifásica para retirar maquilhagem resistente à água.",
    fonte: {"data":"2026-12-06","vendedor":"Amazon","marca":"https://www.garnier.pt/as-nossas-marcas/skin-active/familia-micelar/agua-micelar-tudo-em-1"}
  },
  {
    slug: "nivea-micelar-skin-glow",
    asin: "B0D2XQ4VDX",
    nome: "Nivea Água Micelar Bifásica Skin Glow 400 ml",
    categoria: "agua-micelar",
    papel: "Para maquilhagem resistente à água",
    porque: "Quando o rímel fica no disco só depois da terceira passagem, convém resolver o problema na escolha do desmaquilhante, antes de começares a esfregar os olhos. A Nivea indica a Skin Glow bifásica para maquilhagem resistente à água. Como são duas fases, agita o frasco antes de molhares o disco para as misturar. A marca destaca também as vitaminas C e E na fórmula. Para decidir entre esta e uma água micelar clássica, daria mais peso ao tipo de maquilhagem que usas do que à lista de vitaminas. Se pintas as pestanas com frequência e a tua máscara é resistente à água, a diferença está na remoção. Para um dia sem maquilhagem, uma fórmula simples pode servir perfeitamente.",
    factos: [["Volume","400 ml"],["Fórmula","bifásica"],["Indicação da marca","maquilhagem resistente à água"]],
    compraSe: "usas frequentemente maquilhagem resistente à água e gostas de uma fórmula bifásica.",
    evitaSe: "só queres uma água micelar simples para retirar maquilhagem ligeira e preferes dispensar o gesto de agitar.",
    fonte: {"data":"2026-12-06","vendedor":"Amazon","marca":"https://www.nivea.es/productos/agua-micelar-con-serum-skin-glow-40060000731560244.html"}
  },
  {
    slug: "isdin-micellar-solution",
    asin: "B0771RDWY3",
    nome: "ISDIN Micellar Solution 400 ml",
    categoria: "agua-micelar",
    papel: "Para limpar rosto, olhos e lábios com o mesmo frasco",
    porque: "A ISDIN propõe uma solução para os três pontos onde costumamos retirar maquilhagem, rosto, olhos e lábios. A marca sugere mudar de disco entre zonas, um pormenor útil se queres evitar espalhar restos de batom ou rímel pelo resto do rosto. Esta é uma alternativa de 400 ml para quem quer um produto que já tem instruções claras para esse gesto. A marca apresenta-o como um cuidado sem enxaguamento. Se a tua rotina já funciona com uma água micelar clássica e preferes comprar em formato maior, compara primeiro o volume. Se o que te faz escolher é a limpeza das três zonas com poucos passos, o tamanho intermédio pode ser mais fácil de acabar e de guardar.",
    factos: [["Volume","400 ml"],["Zonas","rosto, olhos e lábios"],["Enxaguamento","dispensável segundo a ISDIN"]],
    compraSe: "já procuravas uma solução micelar da ISDIN para desmaquilhar rosto, olhos e lábios.",
    evitaSe: "preferes um frasco maior e a tua prioridade é uma fórmula clássica para usar todos os dias.",
    fonte: {"data":"2026-12-06","vendedor":"Amazon","marca":"https://www.isdin.com/pt/p/micellar-solution-400-ml/2970"}
  },
  {
    slug: "cerave-agua-micelar-hidratante",
    asin: "B07HB7G4JP",
    nome: "CeraVe Água Micelar Hidratante 295 ml",
    categoria: "agua-micelar",
    papel: "Para quem prefere desmaquilhar sem perfume",
    porque: "É uma escolha fácil de reconhecer pela indicação «sem perfume». A CeraVe lista também niacinamida, glicerina e três ceramidas na fórmula e apresenta-a para todos os tipos de pele. O frasco de 295 ml é o menor das quatro escolhas. Tem interesse se queres experimentar uma nova fórmula sem reservar grandes volumes no lavatório. Se costumas usar maquilhagem ligeira, o foco da decisão pode ser simplesmente o conforto da limpeza e a ausência de perfume. Quando o objetivo principal é tirar uma máscara resistente à água, começa pelas instruções de remoção do próprio rímel e escolhe o desmaquilhante por esse critério. A composição ajuda a decidir entre fórmulas parecidas depois de resolveres essa questão.",
    factos: [["Volume","295 ml"],["Perfume","sem perfume"],["Com","niacinamida e três ceramidas, segundo a CeraVe"]],
    compraSe: "procuras uma fórmula sem perfume e preferes começar por um frasco mais pequeno.",
    evitaSe: "o que te falta é um desmaquilhante especificamente bifásico para a tua maquilhagem resistente à água.",
    fonte: {"data":"2026-12-06","vendedor":"Amazon","marca":"https://www.cerave.pt/todos-os-produtos/agua-micelar"}
  },
  {
    slug: "maybelline-instant-anti-age-light",
    asin: "B00KLXFUW4",
    nome: "Maybelline Instant Anti-Age 01 Light",
    categoria: "corretores-de-olheiras",
    papel: "Para o canto interno, com um aplicador de esponja",
    porque: "A ponta de esponja é a razão para considerar este corretor se te maquilhas depressa e gostas de depositar o produto diretamente sob o olho. Dá uma volta ao aplicador de acordo com as instruções da marca e começa pela sombra junto ao nariz. No tom 01 Light, confirma a cor junto à tua pele antes de comprar. A referência 02 Nude pertence à mesma fórmula e oferece outra opção de tom.",
    compraSe: "preferes uma esponja integrada e o 01 Light encaixa no teu tom.",
    evitaSe: "queres controlar a quantidade com um pincel separado ou precisas primeiro de confirmar a cor.",
    factos: [["Tom","01 Light"],["Aplicador","esponja integrada"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.maybelline.pt/todos-os-produtos/maquilhagem-para-o-rosto/corretor/corretor-de-olheiras-instant-eraser"}
  },
  {
    slug: "catrice-true-skin-high-cover",
    asin: "B08HHFRLR1",
    nome: "Catrice True Skin High Cover",
    categoria: "corretores-de-olheiras",
    papel: "Para quando queres mais cobertura",
    porque: "Uma fórmula de cobertura alta dá-te margem para corrigir uma sombra mais marcada com pouco produto. A Catrice apresenta o True Skin com acabamento mate natural. Dispensa começar por um triângulo inteiro de corretor: aplica um ponto onde a cor mais te incomoda e difunde só o contorno. Se o teu corretor habitual acumula nas linhas, usa a quantidade como primeiro ajuste antes de mudares toda a rotina.",
    compraSe: "queres uma cobertura mais marcada e gostas de um acabamento mate.",
    evitaSe: "procuras um véu leve que deixe a pele visível em toda a zona.",
    factos: [["Cobertura","alta, segundo a Catrice"],["Volume","4,5 ml"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.catrice.eu/en-gb/p/928197/true-skin-high-cover-concealer"}
  },
  {
    slug: "rimmel-multi-tasker-fair",
    asin: "B08VG89SG6",
    nome: "Rimmel The Multi-Tasker 020 Fair",
    categoria: "corretores-de-olheiras",
    papel: "Para usar sob os olhos e em pontos do rosto",
    porque: "A Rimmel apresenta o The Multi-Tasker como corretor para várias zonas do rosto, com um aplicador largo. É uma escolha se queres levar um só tubo para a viagem ou para o saco do trabalho. A largura do aplicador facilita cobrir uma área maior, mas usa apenas a ponta se o objetivo é chegar à sombra mais estreita junto ao nariz. Nesta escolha, o tom é o 020 Fair.",
    compraSe: "queres um corretor que possas usar em vários pontos do rosto e o tom Fair corresponde à tua pele.",
    evitaSe: "preferes um aplicador pequeno ou procuras um corretor de cor para aplicar sob outro produto.",
    factos: [["Tom","020 Fair"],["Aplicador","largo, segundo a marca"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.rimmellondon.com/en-gb/face/concealers/the-multi-tasker-concealer"}
  },
  {
    slug: "essence-correct-conceal",
    asin: "B0D6NFJ5G1",
    nome: "Essence Correct & Conceal Iluminador de Olheiras",
    categoria: "corretores-de-olheiras",
    papel: "Para começar pela cor da sombra",
    porque: "Este corretor iluminador foi pensado para a zona das olheiras. A escolha depende de como a cor se funde com a tua pele. Testa uma pequena quantidade no ponto mais escuro e observa à luz do dia. Se a cor se distingue do resto do rosto, podes usar por cima uma camada muito fina de corretor do teu tom. O objetivo é suavizar a sombra com duas passagens pequenas.",
    compraSe: "queres experimentar um passo de correção localizado sob o olho.",
    evitaSe: "preferes um único produto que iguale o tom em várias zonas do rosto.",
    factos: [["Utilização","zona das olheiras"],["Volume","3,5 ml"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.essence.eu/en-gb/p/949034/correct-and-conceal-under-eye-brightening-concealer"}
  },
  {
    slug: "maybelline-fit-me-nude",
    asin: "B06XX4818M",
    nome: "Maybelline Fit Me 08 Nude",
    categoria: "corretores-de-olheiras",
    papel: "Para corrigir em pontos pequenos",
    porque: "Se te maquilhas pouco, pode chegar um corretor aplicado apenas nos pontos onde queres suavizar a diferença de cor. A Maybelline apresenta o Fit Me com cobertura natural e aplicação sob os olhos ou sobre imperfeições. Usa o aplicador para pousar pequenas quantidades e esbate sem levar o produto até à bochecha. Se também o queres para o rosto, escolhe um tom que acompanhe a pele nessa zona.",
    compraSe: "queres corrigir discretamente alguns pontos e o 08 Nude é compatível com a tua pele.",
    evitaSe: "procuras uma cobertura alta para uma sombra que continua visível com a primeira camada.",
    factos: [["Tom","08 Nude"],["Acabamento","natural, segundo a Maybelline"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.maybelline.pt/todos-os-produtos/maquilhagem-para-o-rosto/corretor/corretor-fit-me"}
  },
  {
    slug: "loreal-infaillible-fixador-75",
    asin: "B0CNQ4DJRV",
    nome: "L'Oréal Paris Infaillible Spray Fixador 75 ml",
    categoria: "fixadores-de-maquilhagem",
    papel: "Para fixar no fim da maquilhagem",
    porque: "O Infaillible interessa a quem já tem uma rotina de maquilhagem e quer acrescentar um passo de fixação antes de sair de casa. A marca apresenta-o como uma microbruma aplicada sobre a maquilhagem acabada. Confirma a distância e a forma de aplicação no rótulo, especialmente porque o frasco é um aerossol. Os 75 ml são convenientes para deixar junto dos pincéis sem ocupar muito espaço.",
    compraSe: "queres um spray de acabamento com aplicação em bruma fina.",
    evitaSe: "preferes um pulverizador com bomba ou procuras um fixador cujo foco seja um acabamento mate.",
    factos: [["Formato","aerossol de 75 ml"],["Utilização","sobre a maquilhagem acabada"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.lorealparis.pt/infaillible/spray-fixador"}
  },
  {
    slug: "nyx-matte-setting-spray",
    asin: "B00B4YVU4G",
    nome: "NYX Professional Makeup Matte Finish 60 ml",
    categoria: "fixadores-de-maquilhagem",
    papel: "Para quem prefere um acabamento mate",
    porque: "Se já sabes que gostas da testa e do nariz com pouco brilho, escolhe o fixador pelo acabamento descrito no frasco. A NYX identifica este como Matte Finish. Pensa na tua base atual: se a compraste pela luminosidade, talvez queiras preservá-la. Quando preferes reduzir o brilho visual, experimenta uma névoa ligeira e espera que seque antes de decidires se precisas de mais.",
    compraSe: "gostas de um acabamento mate e queres um fixador com essa indicação.",
    evitaSe: "compraste a base pelo efeito luminoso e é esse acabamento que queres ver ao espelho.",
    factos: [["Acabamento","mate"],["Volume","60 ml"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.nyxcosmetics.com/makeup-setting-spray-matte/NYX_094.html"}
  },
  {
    slug: "essence-keep-it-perfect",
    asin: "B0DLQBWB9F",
    nome: "Essence Fix & Last Keep It Perfect 50 ml",
    categoria: "fixadores-de-maquilhagem",
    papel: "Para conservar o aspeto natural da maquilhagem",
    porque: "O Keep It Perfect é a escolha para quem gosta do resultado que já vê ao espelho e só quer acrescentar um gesto no fim. A Essence descreve um acabamento natural. O frasco de 50 ml é pequeno, algo que convém saber se costumas partilhar produtos na preparação de uma festa ou se o vais usar todos os dias. Confere o nome completo: na mesma gama há opções de acabamento mate.",
    compraSe: "queres um fixador de acabamento natural num frasco pequeno.",
    evitaSe: "procuras reduzir visivelmente o brilho da maquilhagem no fim da aplicação.",
    factos: [["Acabamento","natural"],["Volume","50 ml"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.essence.eu/en-sa/c/1317923/face-make-up/primer-fixingsprays"}
  },
  {
    slug: "urban-decay-all-nighter",
    asin: "B0F75ZR6H9",
    nome: "Urban Decay All Nighter Spray Fixador",
    categoria: "fixadores-de-maquilhagem",
    papel: "Para dias que começam cedo e acabam tarde",
    porque: "É a opção que faz sentido ponderar antes de uma ocasião longa, quando sabes que vais ter pouco tempo para retocar. A Urban Decay apresenta All Nighter como um spray que prolonga o aspeto da maquilhagem. Antes de o guardar para o dia de um casamento ou de uma festa, experimenta-o com a base e o pó que tencionas usar. As camadas que estão por baixo também contam para o resultado.",
    compraSe: "queres um fixador para um dia longo e planeias experimentar a combinação antes da ocasião.",
    evitaSe: "só queres um acabamento mate e essa indicação é o fator decisivo da tua compra.",
    factos: [["Gama","All Nighter"],["Finalidade","fixação da maquilhagem"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.urbandecay.com/all-nighter-waterproof-makeup-setting-spray/ud1301.html"}
  },
  {
    slug: "revolution-fixador-hialuronico",
    asin: "B07CYJTTR6",
    nome: "Revolution Beauty Spray Fixador Hialurónico 100 ml",
    categoria: "fixadores-de-maquilhagem",
    papel: "Para quem prefere um acabamento fresco",
    porque: "Quando a maquilhagem já leva pó, talvez te apeteça manter alguma luminosidade em vez de procurar um acabamento completamente mate. A Revolution apresenta esta bruma com ácido hialurónico e um acabamento fresco. O frasco de 100 ml faz mais sentido para uso em casa do que para quem procura a embalagem mais pequena possível. Confirma a designação na embalagem, que pode variar na oferta.",
    compraSe: "gostas de um acabamento fresco e queres um frasco de 100 ml.",
    evitaSe: "procuras um fixador especificamente mate para terminar a maquilhagem.",
    factos: [["Volume","100 ml"],["Com","ácido hialurónico, segundo a marca"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.revolutionbeauty.com/products/revolution-hyaluronic-setting-spray"}
  },
  {
    slug: "nyx-buttermelt-feeling-butta",
    asin: "B0CZ5VPJ81",
    nome: "NYX Professional Makeup Buttermelt Feeling Butta",
    categoria: "blushes",
    papel: "Para quem gosta de cor visível",
    porque: "O Buttermelt é um blush em pó que a NYX descreve como pigmentado, com uma sensação suave ao espalhar. Se gostas de que o blush se veja mesmo quando tiras uma fotografia de perfil, vale a pena experimentar essa intensidade. Começa com pouco no pincel e pousa-o na parte da face que queres realçar. O tom Feeling Butta merece ser visto à luz do dia se ainda não o conheces.",
    compraSe: "gostas de aplicar blush com pincel e queres cor visível numa passagem inicial.",
    evitaSe: "preferes um stick para retocar com os dedos ou uma fórmula que deposite cor muito discretamente.",
    factos: [["Textura","pó"],["Tom","Feeling Butta"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.nyxcosmetics.com/face/blush/buttermelt-blush/NYX_1104.html"}
  },
  {
    slug: "essence-baby-got-blush-stick",
    asin: "B0B5RDHJLR",
    nome: "Essence Baby Got Blush em Stick",
    categoria: "blushes",
    papel: "Para a maquilhagem que levas contigo",
    porque: "Este Baby Got Blush é a versão em stick. Faz sentido se procuras algo que possas usar com a ponta dos dedos e guardar no nécessaire. Para teres mais controlo, apanha um pouco de cor com o dedo e pousa-a sobre a face. Assim consegues ver o efeito antes de acrescentar outra camada, especialmente se já há base por baixo.",
    compraSe: "preferes o formato em stick e queres poder esbater a cor sem pincel.",
    evitaSe: "habitualmente aplicas blush sobre uma camada de pó e gostas de trabalhar só com produtos em pó.",
    factos: [["Formato","stick"],["Quantidade","5,5 g"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.essence.eu/en-ie/p/949028/baby-got-blush"}
  },
  {
    slug: "kiko-smart-colour-blush-05",
    asin: "B077DKPXF7",
    nome: "KIKO Milano Smart Colour Blush 05 Coral",
    categoria: "blushes",
    papel: "Para experimentar o coral em camadas",
    porque: "O 05 Coral é um ponto de partida se já te vês a usar uma cor mais quente nas faces. A KIKO descreve o acabamento como modulável. Toca de leve no pó, sacode o excesso do pincel e olha de frente antes de acrescentares uma segunda camada. A cor que vês no estojo é só parte da decisão. O efeito final depende também da cor que já tens naturalmente nas faces.",
    compraSe: "procuras um blush em pó num tom coral e queres ajustar a intensidade aos poucos.",
    evitaSe: "costumas preferir rosa frio ou malva e sabes que os tons quentes ficam fora da tua rotina.",
    factos: [["Tom","05 Coral"],["Textura","pó modulável"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://us.kikocosmetics.com/products/smart-colour-blush-05-05-km0010400600544"}
  },
  {
    slug: "wet-n-wild-mega-glo-dusty-pink",
    asin: "B0BQX1FJXN",
    nome: "Wet n Wild Mega Glo Vitamin E Stick Dusty Pink",
    categoria: "blushes",
    papel: "Para repetir o mesmo rosa nas faces e nos lábios",
    porque: "O interesse deste stick é poder repetir a mesma família de cor em mais de uma zona. A Wet n Wild indica-o para faces, lábios e olhos. Se tens pouco tempo, começa por usar só nas faces e nos lábios. A quantidade que te agrada pode ser diferente em cada zona. O Dusty Pink é o tom desta escolha. Confirma sempre se queres o rosa do stick antes de escolher o formato multiusos.",
    compraSe: "gostas de coordenar a cor das faces com a dos lábios usando o mesmo stick.",
    evitaSe: "queres um blush exclusivamente em pó ou gostas de usar cores muito diferentes em cada zona.",
    factos: [["Tom","Dusty Pink"],["Formato","stick multiusos"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.wetnwildbeauty.com/collections/mega-glo-vitamin-e-makeup-sticks"}
  },
  {
    slug: "elf-camo-liquid-suave-mauve",
    asin: "B0CPFWZN2Y",
    nome: "e.l.f. Camo Liquid Blush Suave Mauve",
    categoria: "blushes",
    papel: "Para quem gosta de blush líquido e luminoso",
    porque: "A e.l.f. apresenta esta fórmula como pigmentada e de acabamento luminoso. Num blush líquido, a quantidade faz parte da escolha: começa com um ponto pequeno, esbate e vê como o malva se compara com a cor dos teus lábios. Se o aplicador trouxer demasiado produto, podes depositar um pouco no dorso da mão antes de o passar para o rosto. É uma opção para quem gosta de construir o acabamento com calma.",
    compraSe: "queres um blush líquido malva e gostas de um acabamento luminoso.",
    evitaSe: "preferes depositar pó com um pincel ou queres uma fórmula que deixe muito pouca cor.",
    factos: [["Tom","Suave Mauve"],["Textura","líquida"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.elfcosmetics.com/products/camo-liquid-blush?Color=Suave+Mauve+-+Mauve"}
  },
  {
    slug: "loreal-accord-parfait-base-3n",
    asin: "B07XNM2SWL",
    nome: "L'Oréal Paris Accord Parfait Base 3N",
    categoria: "bases-de-maquilhagem",
    papel: "Para começar por um acabamento natural",
    porque: "Se preferes que a base acompanhe o aspeto da tua pele, a Accord Parfait é uma opção de acabamento natural. O 3N é o tom desta referência e é apenas um ponto de partida. Na loja, passa uma risca fina junto ao maxilar e observa a transição para o pescoço à luz do dia. Espera que assente antes de comparar. Mesmo dentro de uma gama com muitos tons, compra só depois de escolheres o teu.",
    compraSe: "queres uma base líquida de acabamento natural e o 3N é o teu tom.",
    evitaSe: "procuras um acabamento assumidamente mate ou ainda não sabes como o 3N assenta junto ao pescoço.",
    factos: [["Tom","3N, neutro"],["Cobertura","média, que se constrói, segundo a L'Oréal"],["Volume","30 ml"]],
    fonte: {"data":"2026-12-30","vendedor":"Amazon (Creators API)","marca":"https://www.lorealparis.pt/maquilhagem-rosto/accord-parfait"}
  },
  {
    slug: "loreal-accord-parfait-serum-light",
    asin: "B097WL6QWT",
    nome: "L'Oréal Paris Accord Parfait Sérum com Cor Light 2–3",
    categoria: "bases-de-maquilhagem",
    papel: "Para uniformizar e continuar a ver a pele",
    porque: "Este sérum com cor interessa a quem quer suavizar diferenças no tom e gosta de ver sardas ou pequenas variações de cor depois de espalhar. A L’Oréal indica ácido hialurónico na fórmula. A referência Light 2–3 deve ser comparada com o maxilar como qualquer produto com cor. Se só queres cobertura extra debaixo dos olhos, podes acrescentá-la nesse ponto em vez de reforçar a camada em todo o rosto.",
    compraSe: "procuras um sérum com cor e gostas de uma maquilhagem com pouca cobertura geral.",
    evitaSe: "queres uma base de cobertura alta para usar sozinha ou o intervalo Light 2–3 fica distante do teu tom.",
    factos: [["Tom","Light 2–3"],["Volume","30 ml"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.lorealparis.pt/maquilhagem-rosto/accord-parfait/tinted-serum"}
  },
  {
    slug: "rimmel-lasting-finish-soft-beige",
    asin: "B0C7N36SRY",
    nome: "Rimmel Lasting Finish 200 Soft Beige",
    categoria: "bases-de-maquilhagem",
    papel: "Para quem prefere uma base de longa duração",
    porque: "A Lasting Finish é a escolha deste guia para quem dá prioridade à duração. Experimenta-a com o hidratante ou o protetor solar que já usas, pois o conjunto é o que vais ver ao espelho. Nesta escolha, o tom é o 200 Soft Beige. Se o resultado fica mais marcado do que gostas, começa por aplicar menos produto antes de decidir se a fórmula te serve.",
    compraSe: "já conheces o 200 Soft Beige e procuras uma base da gama de longa duração da Rimmel.",
    evitaSe: "gostas sobretudo de um véu de cor e não queres uma base de cobertura mais presente.",
    factos: [["Tom","200 Soft Beige"],["Volume","30 ml"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.rimmellondon.com/en-au/face/foundations/lasting-finish-35h-foundation-with-hyaluronic-acid"}
  },
  {
    slug: "isdin-coverage-spf50-base",
    asin: "B0G1L3JV1Q",
    nome: "ISDIN Coverage SPF 50+ Base de Maquilhagem",
    categoria: "bases-de-maquilhagem",
    papel: "Para quem quer uma base com proteção indicada no rótulo",
    porque: "A ISDIN apresenta Coverage como maquilhagem com proteção solar e acabamento natural. O fator indicado corresponde à aplicação segundo as instruções da marca. Se costumas usar apenas uma camada fina de base, mantém o protetor solar que já usas na tua rotina. Na ficha da Amazon, confirma o tom selecionado antes de encomendar. A cor junto ao pescoço continua a ser tão importante como o acabamento.",
    compraSe: "procuras uma base da ISDIN com proteção solar indicada e confirmaste o tom.",
    evitaSe: "costumas usar apenas alguns pontos de base e queres que essa quantidade faça todo o papel da proteção solar.",
    factos: [["Peso","30 g"],["Proteção","SPF 50+"],["Tom","2.0 Beige"],["Acabamento","natural, segundo a ISDIN"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.isdin.com/es/p/coverage-spf-50-30-sand/4916"}
  },
  {
    slug: "catrice-hd-liquid-coverage",
    asin: "B01LXJ0GF3",
    nome: "Catrice HD Liquid Coverage",
    categoria: "bases-de-maquilhagem",
    papel: "Para cobertura alta com acabamento mate",
    porque: "A Catrice apresenta esta base como uma fórmula fluida de cobertura alta e acabamento mate. Pensa no ponto onde queres trabalhar primeiro, por exemplo na zona junto ao nariz. Um pouco de produto aí ajuda-te a perceber quanta cobertura já tens antes de a estenderes para o resto do rosto. Na Amazon, confirma o tom ativo na ficha. O nome da gama mantém-se igual entre as variantes.",
    compraSe: "gostas de acabamento mate e queres mais cobertura do que um sérum com cor costuma dar.",
    evitaSe: "preferes um resultado luminoso ou queres ver a maior parte da textura da pele através da base.",
    factos: [["Volume","30 ml"],["Acabamento","mate"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.catrice.eu/en-sa/p/903438/hd-liquid-coverage-foundation"}
  },
  {
    slug: "maybelline-lifter-gloss-moon",
    asin: "B08HLSL2FV",
    nome: "Maybelline Lifter Gloss 03 Moon",
    categoria: "glosses-de-labios",
    papel: "Para um brilho com cor suave",
    porque: "O 03 Moon é um gloss com cor e brilho. A Maybelline destaca o ácido hialurónico e o aplicador largo. Passa uma vez no centro dos lábios e espalha antes de escolheres se queres acrescentar mais. A cor de base dos teus lábios muda o resultado de um gloss, por isso vale mais ver uma amostra sobre lábios parecidos com os teus do que olhar apenas para o tubo.",
    compraSe: "gostas de um brilho com cor suave e preferes um aplicador largo.",
    evitaSe: "queres um gloss transparente para manter exatamente a cor do teu batom.",
    factos: [["Tom","03 Moon"],["Com","ácido hialurónico, segundo a marca"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.maybelline.pt/todos-os-produtos/maquilhagem-para-labios/gloss-para-labios/gloss-para-labios-lifter-gloss-com-acido-hialuronico?variant=Moon"}
  },
  {
    slug: "essence-extreme-shine-volume",
    asin: "B092R1XSMD",
    nome: "Essence Extreme Shine Volume Lipgloss",
    categoria: "glosses-de-labios",
    papel: "Para quem quer que o brilho se veja",
    porque: "O Extreme Shine é um gloss de acabamento brilhante. A gama tem variantes, pelo que o nome do tom importa quando queres um efeito translúcido. Para perceber o que gostas de ver, prova primeiro o gloss sozinho ou por cima do mesmo lápis que já usas. Um pouco de brilho no centro pode chegar. Se quiseres um efeito mais visível, espalha até ao contorno sem ultrapassar a linha dos lábios.",
    compraSe: "procuras brilho bem visível e confirmaste o tom selecionado na ficha.",
    evitaSe: "preferes um efeito acetinado ou uma cor opaca que mude pouco com o teu tom natural.",
    factos: [["Volume","5 ml"],["Acabamento","brilhante"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.essence.eu/en-gb/p/940787/extreme-shine-volume-lipgloss"}
  },
  {
    slug: "essence-juicy-bomb-104",
    asin: "B0B8ZG7PR5",
    nome: "Essence Juicy Bomb 104 Poppin’ Pomegranate",
    categoria: "glosses-de-labios",
    papel: "Para ter um gloss de cor na mala",
    porque: "O 104 Poppin’ Pomegranate é o tom da linha Juicy Bomb que escolhemos para um retoque rápido com um toque de cor. O formato em tubo pede uma aplicação diferente da de um gloss com aplicador separado. Aperta de leve para controlar a quantidade e começa no centro. Se gostas de ver o contorno bem desenhado, podes usar primeiro um lápis que já seja do tom dos teus lábios.",
    compraSe: "gostas de um gloss com cor em tubo para usar fora de casa.",
    evitaSe: "preferes desenhar o contorno com um aplicador ou procuras brilho totalmente transparente.",
    factos: [["Tom","104 Poppin’ Pomegranate"],["Formato","tubo"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.essence.eu/en-gb/p/939517/juicy-bomb-shiny-lipgloss"}
  },
  {
    slug: "rimmel-oh-my-gloss-crystal-clear",
    asin: "B00UYJDB0S",
    nome: "Rimmel Oh My Gloss! 800 Crystal Clear",
    categoria: "glosses-de-labios",
    papel: "Para pôr brilho sobre o batom que já tens",
    porque: "O Crystal Clear é a escolha para quem gosta da cor que já tem nos lábios e quer só acrescentar brilho. Por cima de um batom, começa com uma pequena quantidade no centro e espalha-a com cuidado para preservar o contorno. Se preferes usar a mesma embalagem com várias cores, podes pousar um pouco no dorso da mão para evitar manchar o aplicador com o batom de baixo.",
    compraSe: "queres um gloss transparente para usar sozinho ou por cima de vários batons.",
    evitaSe: "procuras um gloss que, sozinho, acrescente cor aos lábios.",
    factos: [["Tom","800 Crystal Clear"],["Volume","6,5 ml"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.rimmellondon.com/en-au/lips/lip-gloss/oh-my-gloss"}
  },
  {
    slug: "loreal-lumi-glotion-medium",
    asin: "B0CPT5TB7K",
    nome: "L'Oréal Paris Lumi Glotion Medium",
    categoria: "iluminadores",
    papel: "Para dar um reflexo suave ao alto da face",
    porque: "Uma pequena quantidade deste iluminador líquido permite escolher onde a luz aparece. Pousa um ponto acima do blush e esbate a borda com a ponta do dedo. Na Amazon.es, vais vê-lo no tom Medium. Observa a cor de frente e de lado, sobretudo se costumas preferir reflexos mais claros ou mais profundos.",
    compraSe: "gostas de aplicar iluminador com os dedos e o tom Medium se funde com a tua pele.",
    evitaSe: "preferes um iluminador compacto em pó ou já tens um que te dá o reflexo que procuras.",
    factos: [["Formato","Iluminador líquido"],["Tom da referência","Medium"]],
    fonte: {data: "2026-12-07", vendedor: "Amazon", marca: "https://www.lorealparis.pt/maquilhagem-rosto/lumi-glotion"}
  },
  {
    slug: "essence-what-the-fake",
    asin: "B09ZBB9KGR",
    nome: "Essence What the Fake! Plumping Lip Filler",
    categoria: "glosses-de-labios",
    papel: "Para experimentar um efeito de volume",
    porque: "A Essence apresenta este gloss com efeito visual de volume e sensação refrescante. A pergunta que vale a pena fazer antes de comprar é se te agrada sentir o produto nos lábios. Para quem quer apenas brilho, o transparente da Rimmel é uma escolha mais direta. Se queres experimentar o efeito de volume, usa o gloss conforme as instruções e observa o acabamento à luz natural, com e sem lápis.",
    compraSe: "queres experimentar um gloss com efeito visual de volume e gostas de uma sensação refrescante.",
    evitaSe: "os teus lábios reagem com facilidade ou queres um gloss com o gesto mais simples possível.",
    factos: [["Volume","4,2 ml"],["Indicação da marca","efeito visual de volume"]],
    fonte: {"data":"2026-12-07","vendedor":"Amazon","marca":"https://www.essence.eu/en-qa/c/152025/lips-make-up/lip-gloss"}
  },
  // Guia Olaplex (09/12, aprovado pelo utilizador: "Sim, avança"). Factos do título de cada página na Amazon.es
  // (Creators API, 09/12) e do site da Olaplex: https://olaplex.com/blogs/news/no3-vs-no3plus e
  // https://olaplex.com/blogs/news/how-to-olaplex-no-4-no-5 (lidos a 09/12). Todos vendidos e enviados pela Amazon.
  {
    slug: "olaplex-n3plus",
    asin: "B0GHSXYY3Z",
    nome: "Olaplex Nº 3PLUS",
    categoria: "tratamentos-reparadores",
    papel: "O tratamento de 3 minutos antes do champô",
    porque: "É o antigo Nº 3, renovado: aplicas no cabelo molhado antes de lavar, esperas 3 minutos e enxaguas. Segundo a Olaplex, serve todos os tipos de cabelo e repara os danos da coloração, da descoloração e do calor.",
    compraSe: "pintas, descoloras ou usas calor muitas vezes e queres o passo de reparação da Olaplex, com 3 minutos antes do duche, uma vez a cada uma a três lavagens.",
    evitaSe: "procuras um tratamento que fique no cabelo: este enxagua-se antes do champô.",
    factos: [
      ["Volume", "100 ml"],
      ["Como se usa", "no cabelo molhado, antes do champô, 3 minutos, e enxaguar (segundo a Olaplex)"],
      ["Quando", "a cada 1 a 3 lavagens, ou todos os dias, se quiseres"],
      ["O que a marca diz", "cabelo 3 vezes mais forte e 3 vezes mais macio em 3 minutos"],
      ["Fórmula", "sem proteínas, segura para cabelo pintado"]
    ],
    fonte: { data: "2026-12-09", vendedor: "Amazon", marca: "https://olaplex.com/blogs/news/no3-vs-no3plus" }
  },
  {
    slug: "olaplex-n4-champo",
    asin: "B07D37PQGL",
    nome: "Olaplex Nº 4 Champô",
    categoria: "tratamentos-reparadores",
    papel: "O champô de todos os dias",
    porque: "O passo diário da rotina, com ou sem o 3PLUS. A Olaplex diz que lava sem secar o cabelo e indica-o para cabelo médio a grosso; não tem sulfatos e é seguro para cabelo pintado.",
    compraSe: "queres um champô sem sulfatos para cabelo pintado, médio a grosso, para usar sempre que lavas.",
    evitaSe: "tens cabelo fino: para isso a Olaplex indica o Nº 4FINE, mais leve.",
    factos: [
      ["Volume", "250 ml"],
      ["Para", "cabelo médio a grosso (segundo a Olaplex)"],
      ["Fórmula", "sem sulfatos (SLS e SLES) nem parabenos, vegan e segura para cabelo pintado, segundo a Olaplex"]
    ],
    fonte: { data: "2026-12-09", vendedor: "Amazon", marca: "https://olaplex.com/blogs/news/how-to-olaplex-no-4-no-5" }
  },
  {
    slug: "olaplex-n5-condicionador",
    asin: "B07D37SBHF",
    nome: "Olaplex Nº 5 Condicionador",
    categoria: "tratamentos-reparadores",
    papel: "O condicionador que fecha a lavagem",
    porque: "Depois do champô, aplicas nos meios e nas pontas, deixas 1 a 3 minutos e enxaguas. A Olaplex diz que reduz a quebra e deixa o cabelo mais suave, com mais brilho e mais fácil de pentear.",
    compraSe: "já usas o [[olaplex-n4-champo|Nº 4]] ou queres um condicionador sem sulfatos e seguro para cabelo pintado, médio a grosso.",
    evitaSe: "tens cabelo fino: a Olaplex indica o Nº 5FINE, que não pesa. Nos dias de máscara, a máscara entra no lugar do condicionador.",
    factos: [
      ["Volume", "250 ml"],
      ["Para", "cabelo médio a grosso"],
      ["Como se usa", "nos meios e nas pontas, 1 a 3 minutos, e enxaguar (segundo a Olaplex)"],
      ["Fórmula", "sem sulfatos (SLS e SLES) nem parabenos, vegan e segura para cabelo pintado, segundo a Olaplex"]
    ],
    fonte: { data: "2026-12-09", vendedor: "Amazon", marca: "https://olaplex.com/blogs/news/how-to-olaplex-no-4-no-5" }
  },
  {
    slug: "olaplex-n6-bond-smoother",
    asin: "B09WX6PPK5",
    nome: "Olaplex Nº 6 Bond Smoother",
    categoria: "tratamentos-reparadores",
    papel: "Contra o frizz, sem enxaguar",
    porque: "Um creme que fica no cabelo depois de lavar. Segundo a Olaplex, controla o frizz e a humidade até 72 horas e protege do calor até 232 °C, por isso entra antes do secador ou da prancha.",
    compraSe: "o teu maior problema é o frizz, sobretudo com humidade, e secas ou alisas o cabelo com calor.",
    evitaSe: "o teu cabelo é fino e pesa com facilidade: começa com muito pouco, ou prefere o sérum [[olaplex-n9-bond-protector|Nº 9]], que a Olaplex descreve como leve.",
    factos: [
      ["Volume", "100 ml"],
      ["Tipo", "creme sem enxaguar"],
      ["O que a marca diz", "controlo do frizz e da humidade até 72 horas"],
      ["Proteção do calor", "até 232 °C (450 °F)"]
    ],
    fonte: { data: "2026-12-09", vendedor: "Amazon" }
  },
  {
    slug: "olaplex-n9-bond-protector",
    asin: "B09XBZMG71",
    nome: "Olaplex Nº 9 Sérum",
    categoria: "tratamentos-reparadores",
    papel: "Sérum leve que protege do calor",
    porque: "Para quem quer proteger o cabelo do calor sem a textura de um creme. Segundo a Olaplex, suaviza e nutre sem pesar e reduz os nós e a eletricidade estática.",
    compraSe: "o teu cabelo se embaraça ou fica com eletricidade estática e queres proteção do calor num produto leve.",
    evitaSe: "o frizz é o que mais te incomoda: para isso a Olaplex tem o [[olaplex-n6-bond-smoother|Nº 6]].",
    factos: [
      ["Volume", "90 ml"],
      ["O que a marca diz", "protege do calor, suaviza e nutre sem pesar, reduz os nós e a eletricidade estática"],
      ["Fórmula", "sem sulfatos nem parabenos"]
    ],
    fonte: { data: "2026-12-09", vendedor: "Amazon" }
  },
  {
    slug: "kerastase-8h-magic-night-serum",
    asin: "B0BZZJWGPQ",
    nome: "Kérastase Nutritive 8H Magic Night Serum",
    categoria: "tratamentos-reparadores",
    guia: "kerastase-qual-escolher",
    papel: "Sérum de noite, para cabelo seco",
    porque: "Pões antes de te deitares e de manhã não precisas de enxaguar. Segundo a Kérastase, hidrata enquanto dormes, protege da fricção da almofada e não deixa sensação de óleo.",
    factos: [
      ["Volume", "90 ml"],
      ["Para", "cabelo seco"],
      ["Com", "niacinamida, glicerina e proteínas de origem vegetal"],
      ["Como se usa", "uma dose nos comprimentos e pontas, em cabelo seco ou húmido, antes de dormir; não se enxagua"]
    ],
    compraSe: "tens o cabelo seco e não te apetece esperar pela máscara no duche.",
    evitaSe: "queres um produto para antes do secador: o [[kerastase-elixir-ultime-huile-originale|Elixir Ultime]] é apresentado como protetor térmico.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.kerastase.pt/produtos/nutritive/8h-night-repair/" }
  },
  {
    // Depiladoras (30/12): categoria nova, com o guia melhor-depiladora.js. Vendidas pela Amazon e em stock a 30/12.
    slug: "braun-silk-epil-7",
    asin: "B0G4CNQBVG",
    nome: "Braun Silk·épil 7",
    categoria: "depiladoras",
    papel: "Arranca sem fio, até no duche",
    porque: "A cabeça larga apanha mais pelo em cada passagem do que a da Silk·épil 5, segundo a Braun. Podes usá-la em seco, no banho ou no duche, e o rolo de massagem ajuda a suavizar a sensação de puxar.",
    factos: [
      ["Método", "arranca o pelo pela raiz"],
      ["Pelo mais curto", "0,5 mm"],
      ["Duração", "até 1 mês de pele lisa, segundo a Braun"],
      ["Uso", "sem fio, em seco ou na água"],
      ["Bateria", "até 40 minutos na gama Silk·épil 7, segundo a Braun"],
      ["Na caixa", "cabeça larga com rolo de massagem e escova de limpeza"],
      ["Modelo", "7-011"]
    ],
    compraSe: "queres depilar as pernas em casa, à tua hora, e gostas da ideia de o fazer no duche.",
    evitaSe: "também queres rapar ou aparar com o mesmo aparelho: a [[braun-silk-epil-9|Silk·épil 9]] traz as peças para isso.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://uk.braun.com/en-gb/female-hair-removal/epilators/silk-epil-7" }
  },
  {
    slug: "philips-depiladora-2000",
    asin: "B0F5GV7BSQ",
    nome: "Philips Série 2000 BRE229",
    categoria: "depiladoras",
    papel: "A primeira, só para as pernas",
    porque: "Tem uma só velocidade: ligas e começas. É pequena, cabe na palma da mão e trabalha com cabo, por isso nunca fica sem bateria a meio de uma perna.",
    factos: [
      ["Método", "arranca o pelo pela raiz"],
      ["Zonas", "pernas"],
      ["Pelo mais curto", "0,5 mm"],
      ["Duração", "até 4 semanas de pele lisa, segundo a Philips"],
      ["Uso", "com cabo de 1,8 m"],
      ["Peso", "cerca de 150 g"],
      ["Na caixa", "escova de limpeza"],
      ["Materiais", "pega com 50% de materiais reciclados, segundo a Philips"]
    ],
    compraSe: "nunca usaste uma depiladora de arranque e queres perceber se te dás bem com ela.",
    evitaSe: "a queres para as axilas ou virilhas, ou para usar no duche: a [[braun-silk-epil-7|Braun Silk·épil 7]] funciona na água e sem fio.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.philips.pt/c-p/BRE229_00/epilator-series-2000-corded-epilator" }
  },
  {
    slug: "braun-silk-epil-9",
    asin: "B0FZW7VT6J",
    nome: "Braun Silk·épil 9",
    categoria: "depiladoras",
    papel: "Arranca, rapa e apara",
    porque: "A cabeça larga inclina-se e acompanha as curvas do corpo, como o joelho e o tornozelo. A pega foi desenhada para não te fugir da mão molhada, e as peças a mais servem para a linha do biquíni.",
    factos: [
      ["Método", "arranca o pelo pela raiz; também rapa e apara"],
      ["Pelo mais curto", "0,5 mm"],
      ["Duração", "até 1 mês de pele lisa, segundo a Braun"],
      ["Uso", "sem fio, em seco ou na água"],
      ["Bateria", "até 50 minutos na gama Silk·épil 9, segundo a Braun"],
      ["Na caixa", "cabeça com rolo de massagem, aparador para a zona do biquíni, pente aparador e bolsa"],
      ["Modelo", "9-041"]
    ],
    compraSe: "queres um só aparelho para as pernas e para as zonas mais pequenas, com a opção de aparar em vez de arrancar.",
    evitaSe: "só vais depilar as pernas: a [[braun-silk-epil-7|Silk·épil 7]] tem a cabeça larga e menos peças para arrumar.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://uk.braun.com/en-gb/female-hair-removal/epilators/silk-epil-9" }
  },
  {
    slug: "braun-silk-expert-pro-5",
    asin: "B0CQRVCNMQ",
    nome: "Braun Silk·expert Pro 5",
    categoria: "depiladoras",
    papel: "Luz pulsada que se ajusta sozinha",
    porque: "O sensor lê o tom da pele e acerta a intensidade a cada disparo. Tens ainda três modos, do sensível ao potente. O plano da Braun é fácil de decorar: seis sessões, uma de duas em duas semanas, e depois retoques.",
    factos: [
      ["Método", "luz pulsada (IPL)"],
      ["Para", "pelo escuro em pele clara a média; confirma a tabela de tons no manual"],
      ["Modos", "sensível, equilibrado e potente"],
      ["Disparos", "400 000, segundo a Braun"],
      ["Plano", "6 sessões, uma de 2 em 2 semanas, e retoques"],
      ["Uso", "com cabo"],
      ["Na caixa", "2 cabeças, para corpo e rosto, e bolsa"],
      ["Modelo", "PL5140"]
    ],
    compraSe: "queres reduzir o pelo aos poucos e preferes que o aparelho escolha a intensidade por ti.",
    evitaSe: "tens o pelo louro-claro, ruivo, grisalho ou branco, a pele escura ou bronzeada, ou estás grávida ou a amamentar. Nesses casos, a luz pulsada não é para ti.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://uk.braun.com/en-gb/female-hair-removal/silk-expert-pro-ipl" }
  },
  {
    slug: "philips-lumea-9000",
    asin: "B08RB6C5GP",
    nome: "Philips Lumea 9000",
    categoria: "depiladoras",
    papel: "Luz pulsada com ou sem fio",
    porque: "Traz quatro cabeças curvas, para corpo, rosto, axilas e linha do biquíni, e cada uma muda o programa para a zona. O sensor diz-te que nível de luz podes usar e a aplicação guia-te de sessão em sessão.",
    factos: [
      ["Método", "luz pulsada (IPL)"],
      ["Para", "pelo escuro em pele clara a média; confirma a tabela de tons no manual"],
      ["Níveis", "5 níveis de luz, com sensor do tom da pele"],
      ["Plano", "de 2 em 2 semanas nas primeiras 6 semanas e depois uma vez por mês, segundo a Philips"],
      ["Tempo", "8,5 minutos para as duas meias-pernas, segundo a Philips"],
      ["Uso", "com ou sem fio"],
      ["Na caixa", "4 cabeças, bolsa, adaptador e pano de limpeza"],
      ["Modelo", "BRI957"]
    ],
    compraSe: "queres tratar várias zonas, cada uma com a sua cabeça, e sentar-te onde te apetecer, sem procurar a tomada.",
    evitaSe: "tens o pelo louro-claro, ruivo, grisalho ou branco, a pele escura ou bronzeada, ou estás grávida ou a amamentar. Nesses casos, a luz pulsada não é para ti.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.philips.pt/c-p/BRI957_00/dispositivo-para-remocao-de-pelos-atraves-de-ipl-com-senseiq-lumea-ipl-serie-9000" }
  },
  {
    slug: "cecotec-ipl-quartz",
    asin: "B08TX4KLCD",
    nome: "Cecotec SkinCare IPL Quartz",
    categoria: "depiladoras",
    papel: "Luz pulsada simples, sem extras",
    porque: "Uma cabeça só, para pernas, axilas, linha do biquíni e rosto, menos as sobrancelhas. Tem cinco níveis de luz e um sensor que lê o tom da pele. Quando os disparos acabam, trocas a cabeça e continuas.",
    factos: [
      ["Método", "luz pulsada (IPL)"],
      ["Para", "pelo escuro em pele clara a média; confirma a tabela de tons no manual"],
      ["Níveis", "5, com sensor do tom da pele e sensor de contacto"],
      ["Disparos", "120 000 por cabeça, segundo a Cecotec"],
      ["Modos", "disparo único ou seguido"],
      ["Segurança", "desliga-se ao fim de 10 minutos sem uso"],
      ["Peso", "cerca de 600 g"]
    ],
    compraSe: "queres experimentar a luz pulsada com um aparelho compacto e não fazes questão de aplicação nem de cabeças diferentes.",
    evitaSe: "queres o ajuste mais automático e mais disparos: a [[braun-silk-expert-pro-5|Braun Silk·expert Pro 5]] tem mais do triplo. Como toda a luz pulsada, também não é para pelo claro ou branco, pele escura ou gravidez.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://cecotec.es/es/depiladoras-ipl/skincare-ipl-quartz" }
  },
  {
    slug: "philips-facial-5000",
    asin: "B0B9RQB3NQ",
    nome: "Philips Série 5000 BRR454",
    categoria: "depiladoras",
    papel: "Rosto: corta, sem puxar",
    porque: "Chama-se depiladora, mas não arranca: as lâminas cortam a penugem rente à pele, por isso não puxa. Tem espelho, uma luz à volta da cabeça e o tamanho certo para andar na bolsa.",
    factos: [
      ["Método", "corta o pelo rente à pele"],
      ["Zonas", "buço, queixo, bochechas e linha do maxilar"],
      ["Cabeça", "hipoalergénica, segundo a Philips"],
      ["Extras", "espelho e luz LED"],
      ["Alimentação", "1 pilha AA, incluída"],
      ["Garantia", "2 anos, segundo a Philips"],
      ["Na caixa", "escova de limpeza e pilha"]
    ],
    compraSe: "queres um retoque rápido e sem puxões, por exemplo antes da maquilhagem.",
    evitaSe: "preferes ficar semanas sem pensar nisso: a [[braun-facespa-851|Braun FaceSpa]] arranca o pelo pela raiz.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://www.philips.pt/c-p/BRR454_00/removedor-pelos-faciais-serie-5000" }
  },
  {
    slug: "braun-facespa-851",
    asin: "B0H1Y9XVTF",
    nome: "Braun FaceSpa 851V",
    categoria: "depiladoras",
    papel: "Rosto: arranca, para durar mais",
    porque: "A cabeça é fina, feita para o buço e o queixo, e arranca pelos curtos demais para a cera. Trocas a peça e tens uma escova para lavar o rosto.",
    factos: [
      ["Método", "arranca o pelo pela raiz"],
      ["Zonas", "rosto"],
      ["Pelo mais curto", "0,2 mm"],
      ["Duração", "até 4 semanas, segundo a Braun"],
      ["Uso", "sem fio, pode ir ao duche"],
      ["Na caixa", "cabeça de depilação, escova de limpeza do rosto e outros acessórios"]
    ],
    compraSe: "já arrancas o buço com cera ou linha e queres fazê-lo em casa.",
    evitaSe: "a tua pele fica irritada com facilidade ou fazes um tratamento para o acne. Fala com o dermatologista ou fica pela [[philips-facial-5000|Philips Série 5000]], que só corta.",
    fonte: { data: "2026-12-30", vendedor: "Amazon (Creators API)", marca: "https://au.braun.com/en-au/skin-care/facespa-pro/braun-facespa-851v-facial-epilator-cleansing-brush-skin-vitalizing-system" }
  }
];
