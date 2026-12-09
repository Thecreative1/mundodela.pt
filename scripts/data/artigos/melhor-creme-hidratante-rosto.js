// Guia: creme hidratante de rosto (4.º guia de pele; 2026-12-02, escolhido e aprovado pelo utilizador). Assina Helena Valmont.
// Procura (radar/2026-12-02-procura-produtos.md): Amazon.es "crema hidratante facial" 53 000 compras/mês nos 12 primeiros
// (secador = 18 900, o maior volume da pesquisa); Trends PT "creme hidratante" ~79 (secador = 46).
// Sugestões do Google PT: creme hidratante rosto pele oleosa, pele seca sensível, pele mista, 50 anos, com proteção solar,
// deco, coreano, adolescente, criança, cerave, la roche posay, mercadona, lidl.
// Produtos: todos vendidos e enviados pela Amazon, em stock a 02/12. Saúde: acne em tratamento, eczema e rosácea →
// dermatologista; crianças → pediatra.
module.exports = {
  slug: "melhor-creme-hidratante-rosto",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-protetor-solar-rosto", "cosmetica-coreana", "melhor-retinol"],
  tema: "pele",
  titulo: "Os 6 melhores cremes hidratantes de rosto de 2026: como escolher",
  description: "Os 6 melhores cremes hidratantes para o rosto na Amazon.es, para pele oleosa, mista, seca ou depois dos 50: de dia ou de noite, com ou sem SPF, e como escolher.",
  h1: "Que creme hidratante de rosto escolher?",
  migalha: "Creme hidratante de rosto",
  botaoHome: "Ler o guia: creme hidratante de rosto",
  eyebrow: "Guia de compra · Pele",
  lead: "O creme hidratante é o gesto mais básico de qualquer rotina, e talvez por isso o mais mal escolhido: compra-se pelo frasco, pela promessa ou pelo que a amiga usa. A escolha certa começa noutro sítio, na tua pele. Explicamos como a ler, quando faz sentido um creme de noite ou um com SPF, e seis cremes, do gel mais leve ao mais rico.",
  publicado: "2026-12-02",
  modificado: "2026-12-02",
  leitura: "8 min",
  capa: {
    src: "imagens/revista/texturas-creme-gel-oleo.jpg",
    largura: 1200,
    altura: 675,
    alt: "Três texturas de cosmética lado a lado sobre fundo pêssego, de um creme branco a um gel dourado",
    credito: "Foto: ibnu ihza / Unsplash" // https://unsplash.com/photos/V0nUU1RSQOE, licença Unsplash confirmada a 02/12, escolhida pelo utilizador entre 3; cortada a 16:9
  },
  escolhas: [
    "neutrogena-hydro-boost-gel-agua",
    "cerave-oil-control-gel",
    "cerave-locao-hidratante-pm",
    "la-roche-posay-nutritic-intense-rico",
    "loreal-revitalift-filler-dia-spf50",
    "cerave-locao-hidratante-rosto-spf50"
  ],
  respostaRapida: [
    ["Tens pele normal a mista e queres leve", "neutrogena-hydro-boost-gel-agua"],
    ["A tua pele brilha a meio do dia", "cerave-oil-control-gel"],
    ["Queres um creme só para a noite", "cerave-locao-hidratante-pm"],
    ["A tua pele repuxa depois de lavar", "la-roche-posay-nutritic-intense-rico"],
    ["Passaste os 50 e queres simplificar a manhã", "loreal-revitalift-filler-dia-spf50"],
    ["Queres hidratar e proteger do sol num só passo", "cerave-locao-hidratante-rosto-spf50"]
  ],
  seccoes: [
    {
      id: "como-escolher",
      titulo: "Como escolher pelo teu tipo de pele",
      html: `
<p>Antes da marca, a pergunta é como a tua pele se comporta umas horas depois de lavada, sem nada. Se brilha na testa e no nariz, é mista; se brilha em todo o lado, oleosa; se repuxa ou descama, seca. Se não faz nada de especial, tens sorte: é normal.</p>
<ul class="m-types">
<li class="m-type"><strong>Normal a mista.</strong> Um gel ou um creme leve chega, como o [[neutrogena-hydro-boost-gel-agua|Hydro Boost Gel de Água]]. Na zona T, uma camada fina basta.</li>
<li class="m-type"><strong>Oleosa.</strong> O erro comum é deixar de hidratar. A pele oleosa também perde água; precisa é de texturas em gel, como o [[cerave-oil-control-gel|CeraVe Oil Control]].</li>
<li class="m-type"><strong>Seca.</strong> Aqui o creme pode e deve ser mais rico. O [[la-roche-posay-nutritic-intense-rico|Nutritic Intense Rico]] é para a pele que repuxa depois de lavar.</li>
<li class="m-type"><strong>Sensível.</strong> Menos é mais: poucos produtos, sem perfume quando possível, e um de cada vez. Vermelhidão que não passa, comichão ou descamação em placas não se resolvem com um creme: são para o dermatologista.</li>
<li class="m-type"><strong>Depois dos 50.</strong> A pele tende a ficar mais seca, e a hidratação conta mais do que qualquer promessa no rótulo. Um creme de dia com SPF, como o [[loreal-revitalift-filler-dia-spf50|Revitalift Filler]], resolve a manhã num só passo.</li>
</ul>`
    },
    {
      id: "dia-ou-noite",
      titulo: "Creme de dia ou de noite?",
      html: `
<p>A diferença está menos no relógio do que na fórmula. Um creme de dia é pensado para ir por baixo da maquilhagem e, muitas vezes, traz proteção solar. Um creme de noite não precisa de SPF e pode ser mais rico, ou trazer ativos que se preferem longe do sol, como o retinol.</p>
<p>Não precisas de dois cremes. Se a tua pele está bem com um só, usa-o de manhã e à noite e junta um protetor solar de manhã. Se preferes separar, um creme leve de dia e um de noite como o [[cerave-locao-hidratante-pm|CeraVe PM]] é uma boa divisão de tarefas.</p>`
    },
    {
      id: "com-protecao-solar",
      titulo: "Um hidratante com SPF chega?",
      html: `
<p>Para o dia a dia na cidade, um hidratante com SPF 50, como o [[cerave-locao-hidratante-rosto-spf50|CeraVe SPF 50]] ou o [[loreal-revitalift-filler-dia-spf50|Revitalift Filler]], é uma forma prática de não saltar a proteção. Há só um cuidado: a proteção do rótulo pressupõe uma quantidade generosa, e com um creme tende-se a pôr menos do que com um protetor.</p>
<p>Em dias de praia, piscina, neve ou desporto, usa um protetor solar próprio e reaplica-o. Explicamos tudo no <a href="../melhor-protetor-solar-rosto/">guia do protetor solar de rosto</a>.</p>`
    },
    {
      id: "como-aplicar",
      titulo: "Como aplicar, e quanto",
      html: `
<ul>
<li>Aplica no rosto <strong>limpo</strong>, depois do sérum, se usares um.</li>
<li>Uma quantidade do tamanho de uma <strong>avelã</strong> chega para o rosto; leva o que sobra ao pescoço.</li>
<li>De manhã, o creme vem <strong>antes do protetor solar</strong>; espera um minuto antes da maquilhagem.</li>
<li>Se a pele reagir a um creme novo, para e volta ao que usavas. Experimenta sempre um produto de cada vez.</li>
</ul>`
    },
    {
      id: "coreanos",
      titulo: "E os cremes coreanos?",
      html: `
<p>"Creme hidratante coreano" é uma das pesquisas mais feitas, e há bons cremes coreanos. O que muda é sobretudo a textura (mais leve, muitas vezes em gel) e a forma de os usar, em camadas. Fizemos um <a href="../cosmetica-coreana/">guia só da cosmética coreana</a>, com produtos das lojas oficiais das marcas.</p>`
    },
    {
      id: "deco",
      titulo: "E os testes da DECO?",
      html: `
<p>A DECO PROteste testa cremes hidratantes e publica os resultados no site, parte deles só para assinantes. Se queres resultados de laboratório, é lá que os encontras.</p>
<p>Este guia faz outra coisa: parte dos cremes mais vendidos, escolhe a dedo, lê o que cada marca publica e diz-te para que pele serve cada um e onde fica aquém.</p>`
    }
  ],
  faq: [
    ["Qual é o melhor creme hidratante para o rosto?", "O que serve a tua pele. Para pele normal a mista, um gel leve como o [[neutrogena-hydro-boost-gel-agua|Hydro Boost]]; para pele oleosa, um gel-creme como o [[cerave-oil-control-gel|CeraVe Oil Control]]; para pele seca, um creme rico como o [[la-roche-posay-nutritic-intense-rico|Nutritic Intense Rico]]."],
    ["A pele oleosa precisa de creme hidratante?", "Sim. A pele oleosa produz mais sebo, mas também perde água. Escolhe uma textura em gel, leve, e aplica uma camada fina."],
    ["Posso usar só um creme hidratante com SPF de manhã?", "No dia a dia, sim, desde que ponhas uma quantidade generosa. Em dias de muito sol, praia ou desporto, usa um protetor solar próprio e reaplica-o."],
    ["Qual é o melhor creme hidratante depois dos 50?", "Um creme que hidrate bem a tua pele, que tende a ficar mais seca, e proteção solar todas as manhãs. O [[loreal-revitalift-filler-dia-spf50|Revitalift Filler SPF 50]] junta as duas coisas; se queres um ativo para as rugas, um dos mais estudados é o retinol."],
    ["Que creme hidratante usar na adolescência?", "Um hidratante leve, em gel, e protetor solar costumam chegar. Se há acne que não melhora, o caminho é o médico de família ou o dermatologista. Para crianças, pergunta ao pediatra."],
    ["Posso usar creme de corpo no rosto?", "Há cremes para rosto e corpo, e esses podem usar-se nos dois. Um creme só de corpo tende a ser mais rico e perfumado do que a pele do rosto precisa: confirma no rótulo."]
  ]
};
