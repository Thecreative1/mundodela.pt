// Guia: cosmética coreana (3.º guia de pele; 2026-12-02, pedido e aprovado pelo utilizador). Assina Helena Valmont (tema pele).
// Procura (radar/2026-12-02-cosmetica-coreana.md): Trends PT 12 meses, secador de cabelo 47, "beauty of joseon" 41,
// "cosrx" ~15 (procura-se pela marca). Sugestões do Google PT: cosmética coreana (em portugal, mercadona, wells, normal,
// para rosácea), skincare coreano (pele oleosa, rosácea, retinol), protetor solar coreano (pele oleosa, com cor),
// creme coreano 345, rotina coreana (pele madura, pele oleosa, 10 passos, manchas).
// Amazon.es (02/12, compras no último mês): d'alba séruns 20 mil+, medicube 20 mil+, d'alba Waterfull 10 mil+,
// celimax 10 mil+, Anua Azelaico 8 mil+, Dr. Althea 345 4 mil+, Anua Niacinamida 3 mil+, COSRX 1–3 mil+.
// Decisão do utilizador (02/12): só lojas oficiais das marcas, com envio da Amazon (`lojasOficiais: true`).
// Saúde: rosácea, acne e manchas que mudam → dermatologista; só factos publicados pelas marcas.
module.exports = {
  slug: "cosmetica-coreana",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-protetor-solar-rosto", "melhor-retinol", "melhor-serum-vitamina-c"],
  tema: "pele",
  lojasOficiais: true,
  titulo: "Cosmética coreana: por onde começar e 7 produtos que valem a pena",
  description: "O que muda na cosmética coreana, uma rotina simples sem 10 passos e 7 produtos da Anua, COSRX, d'Alba e SKIN1004, das lojas oficiais ou da própria Amazon: limpeza, hidratação, séruns e protetor solar.",
  h1: "Cosmética coreana: por onde começar?",
  migalha: "Cosmética coreana",
  botaoHome: "Ler o guia: cosmética coreana",
  eyebrow: "Guia de compra · Pele",
  lead: "A cosmética coreana chegou às prateleiras portuguesas com nomes difíceis de pronunciar e rotinas de dez passos. O que vale a pena trazer dela é mais simples: camadas leves, pela ordem certa, e protetor solar todas as manhãs. Explicamos como montar uma rotina curta, o que são os ingredientes de que toda a gente fala e sete produtos para começar, todos vendidos pela loja oficial da marca ou pela própria Amazon.",
  publicado: "2026-12-02",
  modificado: "2026-12-02",
  leitura: "9 min",
  capa: {
    src: "imagens/revista/mascara-tecido-rosto.jpg",
    largura: 1200,
    altura: 675,
    alt: "Rapariga com uma máscara de tecido branca no rosto, só com um olho à vista",
    credito: "Foto: Laura Jaeger / Unsplash" // https://unsplash.com/photos/gAIHtDi26hM, licença Unsplash confirmada a 02/12, escolhida pelo utilizador entre 3; cortada a 16:9
  },
  escolhas: [
    "anua-heartleaf-oleo-limpeza",
    "cosrx-snail-96-essence",
    "anua-niacinamida-10-txa-4",
    "anua-acido-azelaico-10",
    "cosrx-snail-92-creme",
    "skin1004-hyalu-cica-sun-serum-spf50",
    "dalba-waterfull-tone-up-spf50"
  ],
  respostaRapida: [
    ["Queres tirar bem a maquilhagem e o protetor ao fim do dia", "anua-heartleaf-oleo-limpeza"],
    ["A tua pele anda desidratada", "cosrx-snail-96-essence"],
    ["Incomodam-te a pele baça e os poros", "anua-niacinamida-10-txa-4"],
    ["A tua pele fica vermelha com facilidade", "anua-acido-azelaico-10"],
    ["Procuras um creme leve para dia e noite", "cosrx-snail-92-creme"],
    ["Queres um protetor que não deixe branco", "skin1004-hyalu-cica-sun-serum-spf50"],
    ["Queres que o protetor também ilumine", "dalba-waterfull-tone-up-spf50"]
  ],
  seccoes: [
    {
      id: "o-que-muda",
      titulo: "O que tem de diferente a cosmética coreana",
      html: `
<p>Menos do que o marketing sugere, e mais do que parece à primeira vista. A diferença não está num ingrediente secreto, mas na forma de pensar a rotina: várias camadas finas em vez de um creme pesado, texturas leves que se absorvem depressa e uma atenção quase obstinada à proteção solar.</p>
<p>A famosa rotina de dez passos é a versão mais extensa desta ideia, e poucas peles precisam dela. Os passos que fazem diferença são três: limpar bem, hidratar e proteger do sol. O resto (tónicos, essências, máscaras) acrescenta-se se a tua pele pedir e se gostares do ritual.</p>
<p>Convém também separar o que as marcas anunciam do que se sabe. Muitos produtos coreanos usam ativos bem conhecidos, como a niacinamida, o ácido hialurónico ou o ácido azelaico, ao lado de ingredientes com mais história de marketing do que de estudo. Neste guia dizemos sempre de quem é cada afirmação.</p>`
    },
    {
      id: "rotina",
      titulo: "Uma rotina para começar, sem dez passos",
      html: `
<ol class="m-steps">
<li><strong>À noite, limpeza dupla.</strong> Primeiro um óleo, como o [[anua-heartleaf-oleo-limpeza|Anua Heartleaf]], na pele seca, para desfazer a maquilhagem e o protetor. Depois o teu gel de limpeza habitual, para tirar o resto.</li>
<li><strong>Hidratação em camadas.</strong> Uma essência leve, como a [[cosrx-snail-96-essence|COSRX Snail 96]], e só depois o sérum, se usares um.</li>
<li><strong>Um sérum, não três.</strong> Escolhe-o pela preocupação principal: pele baça e poros ([[anua-niacinamida-10-txa-4|Anua Niacinamide]]) ou vermelhidão ([[anua-acido-azelaico-10|Anua Azelaico]]). Juntar vários ativos de uma vez aumenta o risco de irritar a pele.</li>
<li><strong>Creme.</strong> Um creme leve, como o [[cosrx-snail-92-creme|COSRX Snail 92]], serve de manhã e à noite.</li>
<li><strong>De manhã, protetor solar.</strong> É o último passo e o único que não se salta: o [[skin1004-hyalu-cica-sun-serum-spf50|SKIN1004 Hyalu-Cica]] se queres invisível, o [[dalba-waterfull-tone-up-spf50|d'Alba Waterfull]] se queres um pouco de luz.</li>
</ol>
<p>De manhã, para a maioria das peles, basta água ou um gel suave antes da essência. Introduz um produto novo de cada vez e espera uma ou duas semanas antes do seguinte: se a pele reagir, sabes qual foi.</p>`
    },
    {
      id: "por-tipo-de-pele",
      titulo: "Para cada tipo de pele",
      html: `
<h3>Pele oleosa</h3>
<p>É uma das perguntas mais frequentes sobre protetor solar coreano, e por boa razão: as texturas leves são o ponto forte destas marcas. Um protetor em sérum, como o [[skin1004-hyalu-cica-sun-serum-spf50|SKIN1004 Hyalu-Cica]], e um creme em gel em vez de um creme rico costumam ser suficientes. A pele oleosa também precisa de hidratação; o erro comum é cortá-la.</p>
<h3>Pele seca</h3>
<p>Aqui as camadas fazem sentido: essência, depois creme. Se o [[cosrx-snail-92-creme|Snail 92]] te souber a pouco, é sinal de que a tua pele pede um creme mais rico, e não de que precisas de mais passos.</p>
<h3>Pele madura</h3>
<p>A rotina coreana não tem nada de especial para a pele madura além do que já funciona em qualquer idade: hidratação constante e protetor solar todos os dias. Se procuras um ativo para as rugas, um dos mais estudados é o retinol, e temos um <a href="../melhor-retinol/">guia para começares sem irritar a pele</a>.</p>`
    },
    {
      id: "rosacea",
      titulo: "E se tenho rosácea?",
      estilo: "nota",
      html: `
<p>Muita gente procura cosmética coreana para a rosácea, mas a rosácea é uma doença de pele e não se trata com um sérum escolhido na internet. Um produto calmante pode tornar o dia a dia mais confortável; o diagnóstico e o tratamento são do dermatologista.</p>
<p>Se a vermelhidão não passa, arde, vem com borbulhas ou piora com o calor e o álcool, fala primeiro com um dermatologista e leva-lhe a lista do que usas. Com pele reativa, introduz um produto de cada vez e experimenta primeiro numa zona pequena.</p>`
    },
    {
      id: "ingredientes",
      titulo: "Caracol, heartleaf, niacinamida: o que são",
      html: `
<ul class="m-types">
<li class="m-type"><strong>Mucina de caracol.</strong> A secreção do caracol, filtrada. As marcas apresentam-na como hidratante e calmante; é o ingrediente da [[cosrx-snail-96-essence|essência]] e do [[cosrx-snail-92-creme|creme]] da COSRX. É de origem animal: não serve a quem evita esses ingredientes.</li>
<li class="m-type"><strong>Heartleaf.</strong> Nome comercial da <em>Houttuynia cordata</em>, uma planta que as marcas coreanas usam como ingrediente calmante. É a assinatura da Anua.</li>
<li class="m-type"><strong>Niacinamida.</strong> Uma forma de vitamina B3, das mais usadas em cosmética, para a pele baça e o aspeto dos poros. Não é exclusiva das marcas coreanas.</li>
<li class="m-type"><strong>Ácido azelaico.</strong> Um ativo conhecido da dermatologia, usado em concentrações mais altas em medicamentos. Num cosmético a 10%, a Anua apresenta-o para acalmar a vermelhidão.</li>
<li class="m-type"><strong>PA++++.</strong> A classificação asiática da proteção contra os raios UVA. Quatro sinais é o nível mais alto.</li>
</ul>`
    },
    {
      id: "onde-comprar",
      titulo: "Wells, Primor, supermercado ou Amazon?",
      html: `
<p>As marcas coreanas já não são difíceis de encontrar: há-as em perfumarias como a Wells e a Primor, em lojas como a Normal e linhas de inspiração coreana em supermercados. Vale a pena comparar o que existe em loja com o que precisas, não com o que está na moda.</p>
<p>Online, a questão é outra: quem vende. Na Amazon.es, a maior parte da cosmética coreana é vendida por revendedores, e não pela marca. Em cosmética importada isso pesa, porque não sabes de onde vem o produto nem há quanto tempo está em armazém. Por isso, neste guia só entram produtos vendidos pela loja oficial de cada marca, com envio da Amazon, ou pela própria Amazon.</p>`
    }
  ],
  faq: [
    ["A cosmética coreana é melhor do que a europeia?", "Não necessariamente. As marcas coreanas destacam-se pelas texturas leves e pela atenção à proteção solar, mas muitos dos ativos são os mesmos das marcas europeias. O que conta é escolher o produto certo para a tua pele."],
    ["O que é a rotina coreana de 10 passos?", "É a versão mais longa da rotina coreana: dupla limpeza, esfoliante, tónico, essência, sérum, máscara, contorno de olhos, creme e protetor solar. Para começar, chegam três: limpar, hidratar e proteger do sol."],
    ["Qual é o melhor protetor solar coreano para pele oleosa?", "Procura uma textura fluida e leve, como o [[skin1004-hyalu-cica-sun-serum-spf50|SKIN1004 Hyalu-Cica Water-Fit Sun Serum]]. Se também queres iluminar o tom, o [[dalba-waterfull-tone-up-spf50|d'Alba Waterfull]] tem um tom rosado."],
    ["A cosmética coreana serve para a rosácea?", "A rosácea é uma doença de pele: o diagnóstico e o tratamento são do dermatologista. Um produto calmante, como o [[anua-acido-azelaico-10|sérum de ácido azelaico da Anua]], pode tornar o dia a dia mais confortável, mas não substitui a consulta."],
    ["O creme coreano 345 está neste guia?", "Não. O Dr. Althea 345 Relief Cream é muito procurado, mas a 2 de dezembro de 2026 só o encontrámos na Amazon.es em revendedores, e neste guia só entram produtos vendidos pela loja oficial da marca ou pela própria Amazon."],
    ["Onde comprar cosmética coreana em Portugal?", "Em perfumarias como a Wells e a Primor, em lojas como a Normal e online. Na Amazon.es, prefere produtos vendidos pela loja oficial da marca: com revendedores, não sabes de onde vem o produto."]
  ]
};
