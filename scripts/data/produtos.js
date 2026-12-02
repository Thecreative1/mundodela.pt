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
    slug: "cecotec-bamba-ionicare-5200-aura",
    asin: "B07ZRR8LJF",
    nome: "Cecotec Bamba IoniCare 5200 Aura",
    categoria: "secadores",
    papel: "O mais equilibrado, com difusor",
    porque: "É o secador mais comprado nas pesquisas de secadores da Amazon.es e traz o que a maioria precisa: potência alta, ar frio e difusor na caixa, por isso serve para liso e para caracóis.",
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
    papel: "Para cabelo comprido e grosso",
    porque: "Motor AC de 2400 W, o mais potente dos sete, e três acessórios (dois concentradores e um difusor). É o que faz mais sentido se secas muito cabelo todos os dias.",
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
    papel: "Leve e de alta velocidade (o \"tipo Dyson\")",
    porque: "É a resposta a quem pesquisa \"secador tipo Dyson\": motor sem escovas a 110 000 rpm, compacto e com três acessórios. Aposta na velocidade do ar em vez de mais calor.",
    factos: [
      ["Potência", "1600 W"],
      ["Motor", "sem escovas (brushless), 110 000 rpm"],
      ["Ajustes", "2 velocidades e 4 temperaturas, incluindo ar frio"],
      ["Acessórios", "difusor, concentrador e escova de volume para a raiz"],
      ["Iões", "sim (gerador de iões)"],
      ["Tamanho", "compacto: cerca de 24 cm de altura, segundo a Cecotec"]
    ],
    compraSe: "queres um secador leve e pequeno, gostas da ideia dos secadores de alta velocidade e não queres pagar por um Dyson.",
    evitaSe: "esperas o mesmo que um Dyson: a semelhança é a tecnologia, não o resultado. Com 1600 W aquece menos do que os de 2300–2400 W, por isso em cabelo muito grosso pode demorar mais.",
    fonte: { data: "2026-11-27", vendedor: "Amazon" }
  },
  {
    slug: "remington-secador-viagem-d1500",
    asin: "B01N39SZ87",
    nome: "Remington secador de viagem compacto (D1500)",
    categoria: "secadores",
    papel: "Para viagem e ginásio",
    porque: "Pega dobrável, 0,43 kg e dupla voltagem: é o que se leva para fora sem ocupar a mala, e ainda traz difusor e concentrador.",
    factos: [
      ["Potência", "2000 W"],
      ["Peso", "0,43 kg"],
      ["Pega", "dobrável"],
      ["Voltagem", "dupla (120 V e 220–240 V), para usar fora da Europa"],
      ["Acessórios", "difusor compacto e concentrador"],
      ["Cabo", "1,8 m, com argola para pendurar"]
    ],
    compraSe: "viajas muito, vais ao ginásio ou tens pouco espaço na casa de banho e queres um segundo secador.",
    evitaSe: "vai ser o teu único secador e tens cabelo comprido e grosso: é pequeno de propósito e tem poucos ajustes.",
    fonte: { data: "2026-11-27", vendedor: "Amazon" }
  },
  {
    slug: "remington-ionic-dry-2200",
    asin: "B08DJ18C85",
    nome: "Remington Ionic Dry 2200 (D3198)",
    categoria: "secadores",
    papel: "O mais simples e leve, entre os mais comprados",
    porque: "Com o [[cecotec-bamba-ionicare-5200-aura|IoniCare 5200]], é o secador com mais compras nas pesquisas de secadores da Amazon.es. Faz o essencial sem extras: 2200 W, iões, ar frio, concentrador e difusor, num corpo de 580 g.",
    factos: [
      ["Potência", "2200 W"],
      ["Ajustes", "3 temperaturas e 2 velocidades, com jato de ar frio"],
      ["Acessórios", "concentrador e difusor"],
      ["Iões", "sim"],
      ["Peso", "580 g, segundo a ficha técnica"],
      ["Cabo", "1,8 m, com argola para pendurar"],
      ["Filtro", "grelha de trás amovível, para limpar"]
    ],
    compraSe: "queres um secador leve e sem complicações para o dia a dia, com difusor para os dias de ondas ou caracóis.",
    evitaSe: "tens muito cabelo, comprido e grosso, e secas todos os dias: o [[remington-proluxe|PROluxe]] tem mais potência e um cabo mais comprido.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "remington-professional-one",
    asin: "B0CNS4SHT7",
    nome: "Remington Professional ONE (D6078)",
    categoria: "secadores",
    papel: "Para caracóis, com sensor de calor",
    porque: "É o que traz mais opções para caracóis e ondas: dois difusores diferentes, 8 combinações de temperatura e velocidade e um sensor (Thermacare) que, segundo a Remington, regula a temperatura para proteger o cabelo do calor.",
    factos: [
      ["Potência", "2000 W"],
      ["Ar", "até 120 km/h, segundo a Remington"],
      ["Ajustes", "8 combinações de temperatura e velocidade, com jato de ar frio"],
      ["Acessórios", "entre eles um difusor de secagem suave, um difusor para definir caracóis e um concentrador estreito"],
      ["Iões", "sistema iónico duplo"],
      ["Peso", "930 g, segundo a ficha técnica"],
      ["Extras", "cabo giratório 360°, argola para pendurar e bolsa para guardar"]
    ],
    compraSe: "tens caracóis ou ondas, usas difusor quase sempre e queres afinar o calor e a velocidade em vez de secar no máximo.",
    evitaSe: "queres um secador leve: a ficha técnica indica 930 g, bem mais do que os 580 g do [[remington-ionic-dry-2200|Ionic Dry 2200]]. Se só secas e pronto, os acessórios a mais ficam na gaveta.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "ghd-helios",
    asin: "B084QXY478",
    nome: "ghd Helios",
    categoria: "secadores",
    papel: "Gama alta, para secar liso com escova",
    porque: "É o secador profissional da ghd, a marca das pranchas: fluxo de ar concentrado (a que a marca chama Aeroprecis), iões e, segundo a ghd, tecnologia para trabalhar com menos ruído. Pensado para quem seca com escova redonda e quer um acabamento liso.",
    factos: [
      ["Potência", "2200 W"],
      ["Tecnologia", "Aeroprecis (fluxo de ar concentrado) e iónico"],
      ["Ajustes", "3 temperaturas e velocidade variável, com ar frio"],
      ["Ruído", "a ghd diz que reduz o ruído durante o uso"],
      ["Peso", "750 g, segundo a ficha técnica"],
      ["Cabo", "3 m"]
    ],
    compraSe: "secas o cabelo liso com escova redonda quase todos os dias e queres um secador de marca profissional, preciso e mais silencioso.",
    evitaSe: "tens caracóis e secas com difusor: não é indicado para isso. É um secador de gama alta: se só precisas do essencial, o [[cecotec-bamba-ionicare-5200-aura|IoniCare 5200]] ou o [[remington-ionic-dry-2200|Ionic Dry 2200]] fazem-no.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "revlon-uniqone-all-in-one",
    asin: "B00M9B66BU",
    nome: "Revlon Professional UniqOne All in One",
    categoria: "protetores-termicos",
    papel: "O mais comprado, tudo num spray",
    porque: "É o protetor térmico com mais compras nas pesquisas da Amazon.es. É um spray sem enxaguar que, além de proteger do calor, condiciona e ajuda a desembaraçar: um passo a menos na rotina.",
    factos: [
      ["Formato", "spray sem enxaguar"],
      ["Quando", "em cabelo húmido ou seco, de meios a pontas, antes do secador ou da prancha"],
      ["Para", "todos os tipos de cabelo, segundo a ficha"],
      ["O que a marca diz", "junta 10 benefícios, entre eles proteção do calor, controlo do frizz e proteção da cor"]
    ],
    compraSe: "queres um só produto para desembaraçar e proteger antes do secador, sem uma rotina de cinco frascos.",
    evitaSe: "tens cabelo muito fino ou oleoso e ficas com ele pesado com facilidade: por ser também condicionador, usa pouco e só nas pontas, ou escolhe um spray mais leve como o [[ghd-bodyguard|ghd Bodyguard]].",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "redken-one-united",
    asin: "B00YO38G4Q",
    nome: "Redken One United",
    categoria: "protetores-termicos",
    papel: "Para frizz e cabelo rebelde",
    porque: "Spray sem enxaguar da Redken que junta proteção do calor e controlo do frizz e facilita o pentear. Está entre os mais comprados da categoria na Amazon.es.",
    factos: [
      ["Formato", "spray sem enxaguar, 150 ml"],
      ["Quando", "no cabelo lavado, de meios a pontas"],
      ["Para", "cabelo seco ou rebelde, com frizz"],
      ["O que a marca diz", "fala em 25 benefícios num spray, entre eles anti-frizz e desembaraçar"]
    ],
    compraSe: "o teu cabelo é seco ou rebelde e o frizz é o que mais te incomoda quando secas.",
    evitaSe: "queres só proteção do calor, sem efeito condicionador: para cabelo fino ou oleoso há opções mais leves.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "ghd-bodyguard",
    asin: "B017NHI25M",
    nome: "ghd Bodyguard",
    categoria: "protetores-termicos",
    papel: "Leve, para cabelo fino",
    porque: "Da ghd, a marca das pranchas: um spray pensado só para preparar o cabelo para o calor, que a marca descreve como leve e invisível. É o que faz sentido para quem não quer peso no cabelo.",
    factos: [
      ["Formato", "spray"],
      ["Fórmula", "polímeros protetores e agentes condicionadores, segundo a ghd"],
      ["Como atua", "cria uma camada protetora à superfície do cabelo, segundo a marca"],
      ["Para", "todos os tipos de cabelo, segundo a ghd"]
    ],
    compraSe: "tens cabelo fino ou que pesa com facilidade e usas prancha ou secador quase todos os dias.",
    evitaSe: "queres um produto que também trate o frizz ou desembarace bem: este foca-se na proteção.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "remington-s8593-ecra-digital",
    asin: "B09RN8Q4CW",
    nome: "Remington prancha com ecrã digital (S8593)",
    categoria: "pranchas",
    papel: "A mais comprada, com sensor de calor",
    porque: "É uma das duas pranchas com mais compras nas pesquisas da Amazon.es. Tem ecrã digital com 5 temperaturas e um sensor que, segundo a Remington, regula o calor para reduzir os danos no cabelo.",
    factos: [
      ["Temperatura", "5 níveis, de 160 a 230 °C, com ecrã digital"],
      ["Aquecimento", "15 segundos, segundo a Remington"],
      ["Placas", "estreitas, 110 mm, com molas; revestimento cerâmico com queratina"],
      ["Sensor", "regula a temperatura, segundo a marca"],
      ["Peso", "560 g, segundo a ficha técnica"],
      ["Extras", "cabo giratório e estojo resistente ao calor"]
    ],
    compraSe: "queres uma prancha para o dia a dia em que escolhes a temperatura certa no ecrã, e as placas estreitas também te deixam fazer ondas.",
    evitaSe: "tens cabelo muito comprido e grosso: as placas estreitas apanham menos cabelo de cada vez do que as largas da [[remington-shine-therapy-s8550|Shine Therapy]].",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "ghd-gold",
    asin: "B0CCYPDLCQ",
    nome: "ghd Gold",
    categoria: "pranchas",
    papel: "Gama alta, uma só temperatura",
    porque: "A prancha profissional da ghd e a outra mais comprada nas pesquisas da Amazon.es. Não tem botões de temperatura: trabalha a uma temperatura fixa, com um sensor em cada placa para a manter.",
    factos: [
      ["Temperatura", "fixa, 185 °C, segundo a ficha técnica"],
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
    papel: "Leve, para começar e para viajar",
    porque: "A mais leve desta lista (272 g) e com o essencial: 8 temperaturas, aquecimento rápido, bloqueio das placas e tensão universal. Boa primeira prancha ou segunda para a mala.",
    factos: [
      ["Temperatura", "8 níveis, de 150 a 230 °C"],
      ["Aquecimento", "15 segundos, segundo a Remington"],
      ["Placas", "flutuantes, finas, 110 mm; cerâmica com turmalina"],
      ["Peso", "272 g, segundo a ficha técnica"],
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
    papel: "Para cabelo grosso, até 235 °C",
    porque: "Placas de cerâmica com titânio, função iónica e temperatura até 235 °C: é a que faz sentido para cabelo grosso ou difícil de alisar. Traz tapete resistente ao calor.",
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
    slug: "remington-shine-therapy-s8550",
    asin: "B07N7T9HXF",
    nome: "Remington Shine Therapy (S8550)",
    categoria: "pranchas",
    papel: "Placas largas, para cabelo comprido",
    porque: "Placas largas (110 × 50 mm) que apanham mais cabelo de cada vez, ecrã digital com 10 temperaturas e função Boost. É a que poupa mais tempo em cabelo comprido.",
    factos: [
      ["Temperatura", "10 níveis, de 150 a 235 °C, com ecrã digital e função Boost"],
      ["Aquecimento", "15 segundos, segundo a Remington"],
      ["Placas", "largas e flutuantes, 110 × 50 mm; cerâmica com óleo de argão, segundo a marca"],
      ["Peso", "472 g, segundo a ficha técnica"],
      ["Segurança", "desliga sozinha após 60 minutos; bloqueio dos botões"],
      ["Viagem", "tensão universal e cabo rotativo"]
    ],
    compraSe: "tens cabelo comprido ou com muito volume e queres alisar em menos passagens.",
    evitaSe: "tens cabelo curto ou queres fazer ondas e caracóis: as placas largas são menos práticas para isso do que as estreitas.",
    fonte: { data: "2026-11-29", vendedor: "Amazon" }
  },
  {
    slug: "cecotec-ceramiccare-14in1-airglisse",
    asin: "B0D79G6RDY",
    nome: "Cecotec CeramicCare 14 in1 AirGlisse",
    categoria: "escovas-secadoras",
    papel: "A mais parecida e a mais comprada",
    porque: "É a alternativa ao Airwrap com mais compras na Amazon.es e a que mais se aproxima da ideia: motor sem escovas de alta velocidade e dois cilindros de caracóis que, segundo a Cecotec, usam o efeito Coanda para enrolar o cabelo sozinhos. Traz 14 cabeças.",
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
    papel: "Secador e modelador num só",
    porque: "A alternativa mais conhecida: o corpo roda e passa de secador a modelador, com dois modeladores automáticos que, segundo a Shark, usam o efeito Coanda para fazer caracóis. Serve também como secador normal.",
    factos: [
      ["Potência", "1650 W"],
      ["Como funciona", "passa de secador a modelador"],
      ["Acessórios", "2 modeladores automáticos (Coanda), escova redonda e concentrador"],
      ["Calor", "a Shark diz que mede o calor 1000 vezes por segundo para evitar calor extremo"],
      ["Peso", "700 g"]
    ],
    compraSe: "queres trocar o secador e o modelador por um só aparelho, que também seque o cabelo todo de forma normal.",
    evitaSe: "queres muitas cabeças diferentes: traz quatro acessórios. Vende pouco na Amazon.es, por isso há menos experiência de quem o comprou cá.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "babyliss-air-wand",
    asin: "B0D9YGG9QY",
    nome: "BaByliss Air Wand",
    categoria: "escovas-secadoras",
    papel: "Do molhado ao liso, sem trocar de cabeças",
    porque: "Pensada para usar logo com o cabelo molhado: seca, alisa e dá volume com um fluxo de ar até 123 km/h, segundo a BaByliss. Tem um modo que alterna ar quente e frio para controlar a temperatura.",
    factos: [
      ["Potência", "1600 W"],
      ["Ar", "até 123 km/h, segundo a BaByliss"],
      ["Ajustes", "4 temperaturas e 3 fluxos de ar"],
      ["Iões", "sistema iónico duplo"],
      ["Modo Ultra Care", "alterna ar quente e frio para regular a temperatura"],
      ["Peso", "442 g"]
    ],
    compraSe: "queres sair do banho e secar e alisar de uma vez, com um aparelho leve e sem uma caixa de cabeças.",
    evitaSe: "queres caracóis automáticos como no Airwrap: esta não promete enrolar o cabelo sozinha.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "babyliss-smooth-finish-1200",
    asin: "B0DDCHNPBR",
    nome: "BaByliss Smooth Finish 1200",
    categoria: "escovas-secadoras",
    papel: "Escova secadora leve, com 4 escovas",
    porque: "A escova secadora mais comprada destas pesquisas: seca e dá forma num só passo, com quatro escovas de tamanhos diferentes. Não é um \"tipo Airwrap\", mas faz o essencial por muito menos aparelho.",
    factos: [
      ["Potência", "1200 W"],
      ["Escovas", "térmica de 38 mm (volume), de 25 mm e de 20 mm (cabelo curto), e acessório para alisar"],
      ["Ajustes", "3 níveis de calor e ar frio"],
      ["Revestimento", "cerâmica, com tecnologia iónica"],
      ["Peso", "426 g"]
    ],
    compraSe: "queres secar e dar forma com escova de forma simples, sobretudo em cabelo curto a médio, e não precisas de caracóis automáticos.",
    evitaSe: "tens cabelo muito comprido e grosso: com 1200 W demora mais do que os aparelhos de 1400–1650 W.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "revlon-salon-one-step",
    asin: "B0D98PWHXN",
    nome: "Revlon Salon One-Step (com pente seccionador)",
    categoria: "escovas-secadoras",
    papel: "Volume com escova oval",
    porque: "A escova oval que tornou estas escovas conhecidas: desembaraça, seca e dá volume ao mesmo tempo. Esta versão traz um pente para separar madeixas.",
    factos: [
      ["Potência", "1100 W"],
      ["Escova", "oval, com revestimento cerâmico"],
      ["Ajustes", "3 posições de calor e 2 velocidades"],
      ["Iões", "tecnologia iónica com turmalina, segundo a Revlon"],
      ["Extras", "pente seccionador"],
      ["Peso", "730 g"]
    ],
    compraSe: "tens cabelo médio a comprido e queres um brushing com volume em casa, com um só formato de escova.",
    evitaSe: "tens cabelo curto (a escova oval é grande para isso) ou queres caracóis: é para liso com volume.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "loreal-elvive-oleo-extraordinario",
    asin: "B00X9WCH9S",
    nome: "L'Oréal Paris Elvive Óleo Extraordinário",
    categoria: "oleos-de-cabelo",
    papel: "O mais comprado, para todos os dias",
    porque: "É o óleo de cabelo com mais compras nas pesquisas da Amazon.es: um clássico leve, com óleos de flores, que se usa no cabelo húmido ou seco.",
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
    papel: "Para cabelo pintado ou danificado",
    porque: "O óleo da Olaplex, a marca conhecida pelos tratamentos de cabelo pintado e descolorado. É o segundo mais comprado nas pesquisas da Amazon.es. A marca apresenta-o como \"reparador de ligações\".",
    factos: [
      ["Volume", "30 ml"],
      ["O que a marca diz", "óleo reparador de ligações capilares, que protege e cuida"],
      ["Com", "aloé, segundo o título da página"]
    ],
    compraSe: "já usas a rotina Olaplex ou tens cabelo pintado, descolorado ou com madeixas e queres acabar com um óleo da mesma marca.",
    evitaSe: "não pintas nem descoloras o cabelo: a Olaplex pensa-o para cabelo danificado, pintado ou descolorado. O frasco é pequeno (30 ml).",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "kerastase-elixir-ultime-huile-originale",
    asin: "B0CY3GR4FS",
    nome: "Kérastase Elixir Ultime L'Huile Originale",
    categoria: "oleos-de-cabelo",
    papel: "Gama alta, também antes do secador",
    porque: "O óleo clássico da Kérastase, a marca mais pesquisada nas sugestões de \"óleo de cabelo\". A marca diz que protege do calor, por isso usa-se antes de secar e também como acabamento.",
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
    slug: "ogx-argan-oil-of-morocco",
    asin: "B084TLVKNP",
    nome: "OGX Argan Oil of Morocco Penetrating Oil",
    categoria: "oleos-de-cabelo",
    papel: "Óleo de argão, para cabelo seco",
    porque: "Óleo de argão para cabelo seco e danificado, numa marca de gama média. Responde a quem procura \"óleo de argão para o cabelo\" sem ir para as marcas de cabeleireiro.",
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
    porque: "A versão leve do óleo da Moroccanoil, pensada para cabelo fino ou claro. Com óleo e manteiga de argão, condiciona e ajuda a desembaraçar sem o peso da versão original.",
    factos: [
      ["Volume", "25 ml"],
      ["Para", "cabelo fino ou claro, segundo a ficha"],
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
    papel: "Para brilho, da raiz às pontas",
    porque: "Um óleo de marca profissional focado no brilho, com óleo de camélia e extrato de chá branco.",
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
    slug: "loreal-professionnel-metal-detox-mascara",
    asin: "B09716YCGX",
    nome: "L'Oréal Professionnel Metal Detox (máscara)",
    categoria: "mascaras-de-cabelo",
    papel: "A mais comprada, para cabelo pintado",
    porque: "É a máscara com mais compras nas pesquisas da Amazon.es. Pensada para cabelo pintado: a L'Oréal diz que neutraliza os metais da água dura e reduz a quebra.",
    factos: [
      ["Volume", "250 ml"],
      ["Para", "cabelo pintado, segundo a ficha"],
      ["O que a marca diz", "neutraliza os metais da água dura, hidrata e reduz a quebra"],
      ["Como se usa", "no cabelo molhado, de meios a pontas, 2 a 5 minutos, e enxaguar"]
    ],
    compraSe: "pintas o cabelo ou fazes madeixas e queres uma máscara de marca de cabeleireiro para usar em casa.",
    evitaSe: "o teu cabelo é natural e só está um pouco seco: uma máscara de supermercado, como a [[pantene-repara-protege-mascara|Pantene]], faz o essencial.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "pantene-repara-protege-mascara",
    asin: "B0DGG9F59B",
    nome: "Pantene Pro-V Repara e Protege (máscara com queratina)",
    categoria: "mascaras-de-cabelo",
    papel: "De supermercado, para pontas danificadas",
    porque: "Uma das mais compradas e de uma marca que se encontra em qualquer supermercado. Máscara com queratina para cabelo seco, com quebra ou pontas danificadas.",
    factos: [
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
    nome: "Ziaja Máscara de Cabelo com proteínas de leite",
    categoria: "mascaras-de-cabelo",
    papel: "Simples, para cabelo baço e seco",
    porque: "Uma máscara simples, entre as mais compradas da Amazon.es. Com queratina e proteínas de leite, para cabelo baço e seco.",
    factos: [
      ["Volume", "200 ml"],
      ["Com", "queratina e proteínas de leite, segundo a Ziaja"],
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
    porque: "A máscara da Wella para cabelo seco e danificado, focada na quebra: a marca diz que protege o cabelo de partir ao escovar e dos metais da água.",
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
    papel: "Gama alta, para cabelo muito seco",
    porque: "A máscara nutritiva da Kérastase, marca que aparece nas sugestões de pesquisa de máscaras. Pensada para cabelo muito seco, de fino a médio, com proteínas vegetais.",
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
    slug: "cecotec-surfcare-curlclip-25",
    asin: "B0FKT93XWL",
    nome: "Cecotec SurfCare CurlClip 25 mm",
    categoria: "modeladores",
    papel: "O mais comprado, caracóis médios",
    porque: "É o modelador com mais compras nas pesquisas da Amazon.es. Pinça clássica de 25 mm, o tamanho que dá caracóis médios na maioria dos cabelos, e traz luva protetora e bolsa de viagem.",
    factos: [
      ["Diâmetro", "25 mm, com pinça"],
      ["Temperatura", "5 níveis, de 120 a 200 °C"],
      ["Revestimento", "cerâmica com queratina, segundo a Cecotec"],
      ["Extras", "luva protetora, bolsa de viagem e cabo giratório 360°"],
      ["Peso", "340 g, segundo a ficha técnica"]
    ],
    compraSe: "queres o teu primeiro \"babyliss\": um modelador de pinça simples, para caracóis médios, com luva para não te queimares.",
    evitaSe: "queres caracóis muito largos e soltos em cabelo comprido: o [[babyliss-c332e-32|de 32 mm da BaByliss]] é mais indicado.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "babyliss-c332e-32",
    asin: "B007BJEKIQ",
    nome: "BaByliss C332E 32 mm",
    categoria: "modeladores",
    papel: "Caracóis largos e ondas soltas",
    porque: "O \"babyliss\" de pinça da própria BaByliss, em 32 mm: um barril largo para caracóis grandes e ondas soltas, sobretudo em cabelo médio a comprido. Tem 10 temperaturas.",
    factos: [
      ["Diâmetro", "32 mm, com pinça"],
      ["Temperatura", "10 níveis, até 180 °C"],
      ["Segurança", "ponta fria e suporte para pousar"],
      ["Cabo", "giratório, 1,8 m"],
      ["Peso", "303 g, segundo a ficha técnica"]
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
    papel: "Cónico, para ondas naturais",
    porque: "Modelador cónico, mais fino na ponta e mais largo na base: dá caracóis mais naturais, apertados em baixo e soltos em cima. Tem ecrã com 9 temperaturas e traz luva resistente ao calor.",
    factos: [
      ["Diâmetro", "cónico, de 13 a 25 mm"],
      ["Temperatura", "9 níveis, de 130 a 210 °C, com ecrã"],
      ["Aquecimento", "30 segundos, segundo a Remington"],
      ["Revestimento", "cerâmica com pérolas, segundo a marca"],
      ["Segurança", "desliga sozinho após 60 minutos; luva resistente ao calor incluída"],
      ["Peso", "395 g, segundo a ficha técnica"]
    ],
    compraSe: "queres ondas e caracóis com aspeto mais natural (o modelo diz servir para caracóis em espiral e ondas de praia) e já tens alguma prática.",
    evitaSe: "é o teu primeiro modelador e queres facilidade: os modeladores cónicos pedem mais jeito do que os de pinça. Aí, o [[cecotec-surfcare-curlclip-25|CurlClip]] ou o [[babyliss-curl-secret-lite|automático da BaByliss]].",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "babyliss-curl-secret-lite",
    asin: "B0D9HSFN4J",
    nome: "BaByliss Curl Secret Lite",
    categoria: "modeladores",
    papel: "Automático, para quem não tem jeito",
    porque: "Modelador automático: puxa a madeixa para dentro e enrola-a sozinho. Escolhes a temperatura, o tempo e o sentido do caracol. É o mais leve desta lista.",
    factos: [
      ["Tipo", "automático (a BaByliss chama-lhe Auto-Curl)"],
      ["Barril", "19 mm, em cerâmica"],
      ["Temperatura", "5 níveis, de 150 a 210 °C"],
      ["Ajustes", "3 tempos e 3 sentidos do caracol (esquerda, direita ou alternado)"],
      ["Viagem", "voltagem para usar em todo o mundo, cabo rotativo de 1,8 m e tapete resistente ao calor"],
      ["Peso", "210 g, segundo a ficha técnica"]
    ],
    compraSe: "nunca te entendeste com o modelador de pinça e queres caracóis certinhos sem jeito nem queimaduras.",
    evitaSe: "queres caracóis muito largos: o barril é de 19 mm. Segue o manual na quantidade de cabelo de cada madeixa.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "cecotec-ritualcare-2000-summer-waves",
    asin: "B09HS7W8V6",
    nome: "Cecotec RitualCare 2000 Summer Waves",
    categoria: "modeladores",
    papel: "Ondas de praia (ondulador)",
    porque: "Não faz caracóis: faz ondas. São dois barris de 25 mm que se fecham sobre a madeixa, como uma prancha, e deixam o cabelo com ondas \"de praia\". Uma das formas mais rápidas de ondular cabelo comprido.",
    factos: [
      ["Tipo", "ondulador de 2 barris de 25 mm"],
      ["Temperatura", "regulável, até 200 °C"],
      ["Revestimento", "cerâmica com turmalina e função iónica, segundo a Cecotec"],
      ["Segurança", "ponta fria, bloqueio das placas e desliga sozinho após 30 minutos"],
      ["Extras", "argola para pendurar e bolsa de viagem resistente ao calor"]
    ],
    compraSe: "queres ondas largas e descontraídas em cabelo médio a comprido, depressa e sem técnica.",
    evitaSe: "queres caracóis definidos: aqui o resultado é ondulado, não encaracolado.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "rowenta-cf2133-16",
    asin: "B0B9HT4MLL",
    nome: "Rowenta CF2133 16 mm",
    categoria: "modeladores",
    papel: "Caracóis pequenos e cabelo curto",
    porque: "Um modelador fino, de 16 mm, para caracóis pequenos e definidos e para cabelo curto, onde os barris largos não pegam.",
    factos: [
      ["Diâmetro", "16 mm, com pinça"],
      ["Temperatura", "180 °C (a Rowenta indica esta temperatura)"],
      ["Revestimento", "cerâmica"],
      ["Segurança", "ponta fria e gancho para pendurar"],
      ["Peso", "360 g, segundo a ficha técnica"]
    ],
    compraSe: "tens cabelo curto ou queres caracóis pequenos e marcados.",
    evitaSe: "precisas de escolher a temperatura (cabelo muito fino ou pintado, por exemplo): a página só indica 180 °C.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "essie-gel-couture-top-coat",
    asin: "B07BBQ6K84",
    nome: "Essie Gel Couture Top Coat",
    categoria: "vernizes",
    papel: "O mais comprado, em 2 passos",
    porque: "É o top coat do sistema Gel Couture da Essie e o verniz efeito gel com mais compras nas pesquisas da Amazon.es. São só dois passos: a cor da linha Gel Couture, sem base, e este top coat por cima.",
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
    asin: "B01ALSSV2E",
    nome: "Sally Hansen Miracle Gel Top Coat",
    categoria: "vernizes",
    papel: "O clássico do efeito gel",
    porque: "O top coat do Miracle Gel, um dos sistemas de efeito gel sem lâmpada mais conhecidos. Também em dois passos: a cor Miracle Gel e este top coat.",
    factos: [
      ["Volume", "14,7 ml"],
      ["Sistema", "2 passos: cor Miracle Gel e este top coat"],
      ["Lâmpada", "não precisa"],
      ["Duração", "a Sally Hansen diz que dura até 14 dias"],
      ["Tirar", "com removedor de verniz comum"]
    ],
    compraSe: "queres um sistema de efeito gel conhecido, que se tira com o removedor que já tens em casa.",
    evitaSe: "contas com os 14 dias: a duração depende muito das tuas mãos e do que fazes com elas. A página desta referência tem o título em polaco, mas é o mesmo produto.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "opi-infinite-shine-base-top-coat",
    asin: "B0CRFV87H5",
    nome: "OPI Infinite Shine Base Coat e Top Coat",
    categoria: "vernizes",
    papel: "Marca de salão, em 3 passos",
    porque: "O sistema de efeito gel da OPI, marca que se apresenta para profissionais e para casa. São três passos (base, duas camadas de cor e top coat), mais trabalho do que os de dois passos, para quem gosta de uma manicure mais completa.",
    factos: [
      ["Volume", "15 ml"],
      ["Sistema", "3 passos: Infinite Shine Base Coat, duas camadas de cor e Infinite Shine Top Coat"],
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
    papel: "Efeito gel numa marca acessível",
    porque: "O top coat da linha Super Gel da Rimmel, uma marca fácil de encontrar. Duas camadas de cor Super Gel e este top coat; seca à luz normal.",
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
    slug: "revlon-colorstay-gel-envy-top-coat",
    asin: "B00KOQNVM4",
    nome: "Revlon ColorStay Gel Envy Top Coat",
    categoria: "vernizes",
    papel: "Top coat com óleos",
    porque: "O selante do sistema Gel Envy da Revlon: aplica-se por cima da cor para brilho e duração, sem base nem lâmpada. Leva óleo de amêndoa, óleo de jojoba e manteiga de karité.",
    factos: [
      ["Volume", "11,7 ml"],
      ["Sistema", "cor Gel Envy e este top coat, sem base"],
      ["Lâmpada", "não precisa"],
      ["Com", "óleo de amêndoa, óleo de jojoba e manteiga de karité, segundo a Revlon"]
    ],
    compraSe: "queres um top coat de efeito gel para a cor Gel Envy, com brilho e uma aplicação generosa.",
    evitaSe: "procuras o sistema mais vendido ou mais fácil de encontrar em loja: aí, [[essie-gel-couture-top-coat|Essie]] ou [[rimmel-super-gel-top-coat|Rimmel]].",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "loreal-revitalift-laser-retinol-puro",
    asin: "B08SS5TRP4",
    nome: "L'Oréal Paris Revitalift Laser Retinol Puro (sérum de noite)",
    categoria: "retinol",
    papel: "Para começar, 0,2% com instruções claras",
    porque: "O sérum de retinol mais comprado entre os que a Amazon vende diretamente. A L'Oréal indica a concentração (0,2% de retinol puro) e diz como começar devagar, o que ajuda quem nunca usou retinol.",
    factos: [
      ["Concentração", "0,2% de retinol puro, segundo a L'Oréal"],
      ["Volume", "30 ml, com 3 saquetas de sérum de ácido hialurónico"],
      ["Quando", "à noite, 3 a 4 gotas no rosto limpo e seco, antes do creme"],
      ["Começar", "2 vezes na primeira semana, depois noite sim, noite não (indicação da marca)"],
      ["De dia", "a L'Oréal indica creme com proteção solar SPF 20, no mínimo"],
      ["Evitar", "o contorno dos olhos"]
    ],
    compraSe: "nunca usaste retinol e queres um sérum de concentração baixa, com instruções claras para a pele se habituar.",
    evitaSe: "já usas retinol há muito tempo e a tua pele tolera concentrações mais altas: aí faz mais sentido o [[the-ordinary-retinol-1-esqualano|The Ordinary 1%]].",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "the-ordinary-retinol-1-esqualano",
    asin: "B0779YGB2G",
    nome: "The Ordinary Retinol 1% em Esqualano",
    categoria: "retinol",
    papel: "Concentração alta, para quem já usa",
    porque: "Retinol a 1% num óleo de esqualano. A própria The Ordinary diz que é para quem já tolera retinol de baixa concentração: não é por onde começar.",
    factos: [
      ["Concentração", "1% de retinol"],
      ["Base", "esqualano, para ajudar com a secura, segundo a marca"],
      ["Para", "quem já tolera retinol de baixa concentração (indicação da marca)"],
      ["Quando", "à noite, algumas gotas no rosto"],
      ["Avisos da marca", "usar proteção solar de dia; não usar com outros retinoides; guardar no frigorífico depois de aberto"]
    ],
    compraSe: "já usas retinol há algum tempo sem irritação e queres subir de concentração.",
    evitaSe: "é o teu primeiro retinol ou tens pele sensível: 1% é forte para começar.",
    fonte: { data: "2026-11-30", vendedor: "Amazon" }
  },
  {
    slug: "olay-retinol-24-creme-noite",
    asin: "B0976Y9RLG",
    nome: "Olay Retinol 24 (creme de noite)",
    categoria: "retinol",
    papel: "Em creme, retinol e hidratante num só",
    porque: "Em vez de sérum, um creme de noite que junta o retinoide e o hidratante: um passo a menos.",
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
    papel: "Para marcas de borbulhas e poros",
    porque: "Sérum leve da CeraVe com retinol, niacinamida e ácido hialurónico, pensado para a textura da pele, os poros e as marcas que ficam depois das borbulhas.",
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
    papel: "Para desembaraçar, seco ou molhado",
    porque: "É a escova desembaraçadora mais conhecida e uma das mais compradas na Amazon.es. As cerdas flexíveis, de duas alturas, passam pelos nós com menos puxões, com o cabelo seco ou acabado de lavar.",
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
    papel: "A mais comprada, leve e para caracóis",
    porque: "É a escova mais comprada nas pesquisas de escovas da Amazon.es. Pesa 30 g e tem palhetas espaçadas de 20 mm, que desembaraçam sem desfazer as ondas; a Beter indica-a sobretudo para cabelo encaracolado ou fino.",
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
    papel: "Javali e nylon, para brilho",
    porque: "Mistura cerdas de javali e de nylon: o nylon desembaraça e o javali alisa e dá brilho. A base é muito flexível, o que ajuda a puxar menos, e é das escovas mais compradas na Amazon.es.",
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
    papel: "Raquete para secar liso",
    porque: "Escova raquete de gama alta, antiestática, pensada para usar com o secador: a ghd indica secar o cabelo até cerca de 80% e só depois passar a escova da raiz às pontas, com o secador a acompanhar.",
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
    papel: "Redonda, para brushing e volume",
    porque: "Escova redonda de 43 mm com tubo de alumínio coberto de cerâmica, que aquece com o ar do secador. É a escova do brushing: dá volume à raiz e curva às pontas.",
    factos: [
      ["Tipo", "redonda térmica"],
      ["Diâmetro", "43 mm"],
      ["Tubo", "alumínio com cerâmica; segundo a Beter, espalha o calor por igual e reduz a eletricidade estática"],
      ["Cabelo", "húmido ou seco, com secador"]
    ],
    compraSe: "queres fazer brushing em casa, com volume na raiz e pontas para dentro, em cabelo médio ou comprido.",
    evitaSe: "tens cabelo muito curto (43 mm é grande para cabelo acima do queixo) ou nunca fizeste brushing: pede prática com as duas mãos, e uma escova secadora é mais fácil.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  // 2026-12-01: entram 6 protetores solares de rosto (2.º guia de pele), verificados a 01/12: em stock, vendidos e
  // enviados pela Amazon. Fora: d'alba Waterfull (o mais comprado, 10 mil+, vendido pela loja da marca). Tema de saúde:
  // só SPF, filtros, textura e tipo de pele que a marca indica; nada de promessas (manchas, envelhecimento, ADN).
  {
    slug: "neutrogena-hydro-boost-fluido-spf50",
    asin: "B0D9NL89YN",
    nome: "Neutrogena Hydro Boost Fluido Hidratante SPF 50",
    categoria: "protetores-solares",
    papel: "O mais comprado, hidratante e sem perfume",
    porque: "É o protetor de rosto mais comprado entre os vendidos pela própria Amazon.es. Junta proteção alta a um fluido hidratante leve, sem perfume, que a Neutrogena indica como último passo da rotina da manhã.",
    factos: [
      ["Proteção", "SPF 50, UVA, UVB e UVA longos"],
      ["Com", "ácido hialurónico, provitamina B5, niacinamida e vitaminas C e E"],
      ["Textura", "fluido leve, não pegajoso; sem perfume e não comedogénico, segundo a marca"],
      ["Pele", "todos os tipos"],
      ["Volume", "50 ml"]
    ],
    compraSe: "queres um protetor para todos os dias que também hidrate, sem perfume, e não gostas de texturas pesadas.",
    evitaSe: "vais para a praia ou fazer desporto: a marca não o apresenta como resistente à água.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "cerave-locao-hidratante-rosto-spf50",
    asin: "B09XN22JBT",
    nome: "CeraVe Loção Hidratante de Rosto SPF 50",
    categoria: "protetores-solares",
    papel: "Hidratante de dia para pele normal a seca",
    porque: "É um creme hidratante de dia com SPF 50, com as ceramidas da CeraVe e niacinamida. Para quem quer um só produto de manhã, no rosto e no pescoço, e tem pele normal ou seca.",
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
    papel: "Textura de água, para pele mista a oleosa",
    porque: "Leve como água: a textura é aquosa, absorve logo e deixa a pele mate. A ISDIN diz que não irrita os olhos, o que ajuda a quem usa todos os dias.",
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
    asin: "B01598S1OY",
    nome: "Eucerin Sun Gel-Creme Oil Control Dry Touch FPS 50+",
    categoria: "protetores-solares",
    papel: "Para pele oleosa e com tendência para borbulhas",
    porque: "É o protetor que a Eucerin faz para pele oleosa e com tendência acneica: textura gel-creme, toque seco e efeito matificante, pensado para não deixar a pele a brilhar ao fim do dia.",
    factos: [
      ["Proteção", "FPS 50+, UVA, UVB e luz visível de alta energia, segundo a marca"],
      ["Textura", "gel-creme de toque seco, matificante; não comedogénica, segundo a marca"],
      ["Pele", "oleosa e com tendência acneica"],
      ["Volume", "50 ml"]
    ],
    compraSe: "tens pele oleosa ou borbulhas e fugias do protetor por te deixar a cara a brilhar.",
    evitaSe: "tens acne inflamada ou estás a fazer tratamento para a acne: aí, a escolha do protetor deve ser feita com o dermatologista.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "la-roche-posay-anthelios-uvmune-400-fluido",
    asin: "B09SLF5ZH8",
    nome: "La Roche-Posay Anthelios UVMune 400 Fluido Invisível SPF 50+",
    categoria: "protetores-solares",
    papel: "Para praia, desporto e dias longos ao sol",
    porque: "O protetor de rosto da La Roche-Posay para quando estás mesmo ao sol: muito alta proteção, resistente à água, ao suor e à areia, e com acabamento invisível, sem marcas brancas.",
    factos: [
      ["Proteção", "SPF 50+, UVA (incluindo UVA longos), UVB e IR-A, segundo a marca"],
      ["Resistência", "à água, ao suor e à areia"],
      ["Textura", "fluido leve, acabamento invisível"],
      ["Pele", "todos os tipos, segundo a marca"],
      ["Volume", "50 ml"]
    ],
    compraSe: "precisas de um protetor de rosto para a praia, a piscina, a neve ou o desporto, que aguente o suor sem escorrer para os olhos.",
    evitaSe: "procuras um creme que também hidrate a pele seca no dia a dia: é um fluido de proteção, não um hidratante.",
    fonte: { data: "2026-12-01", vendedor: "Amazon" }
  },
  {
    slug: "isdin-fusion-water-magic-color-spf50",
    asin: "B07B9KD2JF",
    nome: "ISDIN Fusion Water MAGIC Color SPF 50",
    categoria: "protetores-solares",
    papel: "Com cor, em vez da base",
    porque: "A versão com cor do [[isdin-fusion-water-magic-spf50|Fusion Water]]: a mesma proteção e textura leve, com uma cobertura natural que uniformiza o tom. É o que muita gente procura quando escreve \"protetor solar com cor\".",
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
  }
];
