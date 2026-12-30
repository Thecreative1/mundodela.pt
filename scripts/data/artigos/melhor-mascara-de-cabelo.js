// Guia: as 5 melhores máscaras de cabelo (aprovado a 2026-11-30).
// Procura: Trends PT 12 meses (secador de cabelo = 46): "máscara de cabelo" 2,3, "máscara capilar" 0,4, "karseell" 0,1,
// "ouro marroquino" 0,1 — pouca procura no Google; Amazon.es "mascarilla pelo" 23 200 compras/mês nos 12 primeiros
// (30/11, Black Friday). Guia mais para quem já está no site (secador, prancha, óleo) do que para entrar pelo Google.
// Sugestões do Google PT: máscara de cabelo fino, hidratante, como usar (corretamente, no banho), mercadona, continente,
// lidl (cien), loreal profissional, kerastase, garnier, wella, coreana, com cor; para cabelo seco e danificado / com frizz
// / quebradiço / sem brilho / nas pontas; para cabelos com luzes; ouro marroquino, karseell, tsubaki.
// Ignoradas (Brasil): ressecado, cacheado, pós química, morte súbita, eudora, skala, custo benefício, caseira com maizena.
module.exports = {
  slug: "melhor-mascara-de-cabelo",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-oleo-de-cabelo", "melhor-protetor-termico", "olaplex-como-usar"],
  tema: "cabelo",
  titulo: "As 5 melhores máscaras de cabelo de 2027: qual escolher e como usar",
  description: "As 5 melhores máscaras de cabelo à venda na Amazon.es, de Pantene a Kérastase: para cabelo seco, pintado, fino ou que parte, e como usar para resultar.",
  h1: "As 5 melhores máscaras de cabelo: qual é a certa para ti?",
  migalha: "Máscara de cabelo",
  botaoHome: "Ler o guia: as 5 melhores máscaras",
  eyebrow: "Guia de compra · Cuidados",
  lead: "Uma máscara é o tratamento mais fácil de fazer em casa, mas só resulta se for a certa para o teu cabelo e se a usares bem. Escolhemos a dedo cinco máscaras, uma para cada problema, e explicamos como e quando as usar.",
  publicado: "2026-11-30",
  modificado: "2026-12-12",
  confirmado: "2026-12-30", // vendedor e stock de todas as escolhas, pela Creators API
  leitura: "6 min",
  capa: {
    src: "imagens/revista/tratamento-lavatorio-salao.jpg",
    largura: 1200,
    altura: 675,
    alt: "Cliente no lavatório de um salão a receber um tratamento aplicado com pincel no cabelo molhado",
    credito: "Foto: Quentin Mahe / Unsplash" // https://unsplash.com/photos/JZxYImAay2Y, licença confirmada a 30/11; cortada para 16:9
  },
  escolhas: [
    "loreal-professionnel-vitamino-color-spectrum-mascara",
    "pantene-repara-protege-mascara",
    "ziaja-mascara-cabelo-proteinas-leite",
    "wella-fusion-mascara",
    "kerastase-nutritive-masquintense"
  ],
  respostaRapida: [
    ["Tens cabelo pintado ou com madeixas", "loreal-professionnel-vitamino-color-spectrum-mascara"],
    ["Queres uma de supermercado para pontas danificadas", "pantene-repara-protege-mascara"],
    ["Queres começar com uma máscara simples", "ziaja-mascara-cabelo-proteinas-leite"],
    ["O teu cabelo parte com facilidade", "wella-fusion-mascara"],
    ["Tens cabelo muito seco, fino a médio", "kerastase-nutritive-masquintense"]
  ],
  // Teste e "lado a lado" (05/12): as respostas saem só do "Compra este se" / "Evita este se" e dos factos de cada
  // ficha em produtos.js (o que é dito pela marca leva "segundo a <marca>").
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre a tua máscara",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "cabelo", texto: "Como é o teu cabelo?", opcoes: [
        ["pintado", "Pintado ou com madeixas"],
        ["parte", "Parte quando o escovo ou penteio"],
        ["fino", "Fino a médio e muito seco"],
        ["grosso", "Grosso e seco"],
        ["natural", "Natural, só seco e sem brilho"]
      ] },
      { id: "quero", texto: "O que procuras numa máscara?", opcoes: [
        ["simples", "Uma simples, para uma ou duas vezes por semana"],
        ["experimentar", "Experimentar sem gastar muito"],
        ["salao", "Uma marca de cabeleireiro"]
      ] }
    ],
    regras: [
      { se: { cabelo: "pintado" }, produto: "loreal-professionnel-vitamino-color-spectrum-mascara", porque: "É pensada para cabelo pintado: a L'Oréal Professionnel diz que nutre, amacia e prolonga a cor. Usa-se no cabelo molhado, dos comprimentos às pontas, 5 minutos. Se o teu também parte, vê a [[wella-fusion-mascara|Wella Fusion]]." },
      { se: { cabelo: "parte" }, produto: "wella-fusion-mascara", porque: "Para cabelo que parte quando o escovas ou penteias: segundo a Wella, protege contra a quebra ao escovar e contra os metais da água, e ainda ajuda a desembaraçar." },
      { se: { cabelo: "fino", quero: "salao" }, produto: "kerastase-nutritive-masquintense", porque: "Uma máscara de gama alta que não pesa, que a Kérastase indica para cabelo muito seco, de fino a médio. Fica 3 a 5 minutos nos comprimentos e pontas." },
      { se: { cabelo: "fino", quero: "experimentar" }, produto: "ziaja-mascara-cabelo-proteinas-leite", porque: "Para experimentar sem gastar muito: com queratina e proteínas de leite, segundo a Ziaja, para cabelo baço e seco. Se mais tarde quiseres gama alta, a [[kerastase-nutritive-masquintense|Kérastase Masquintense]] é indicada para o teu tipo de cabelo." },
      { se: { cabelo: "natural", quero: "salao" }, produto: "kerastase-nutritive-masquintense", porque: "Nutrição de salão para cabelo muito seco, sem pesar. A Kérastase indica-a para cabelo fino a médio; se o teu é grosso, vê a [[wella-fusion-mascara|Wella Fusion]]." },
      { se: { cabelo: "grosso", quero: "salao" }, produto: "wella-fusion-mascara", porque: "Uma máscara de marca profissional para cabelo seco e danificado, segundo a Wella. A Kérastase Masquintense é indicada para cabelo fino a médio, por isso para cabelo grosso sugerimos esta." },
      { se: { quero: "experimentar" }, produto: "ziaja-mascara-cabelo-proteinas-leite", porque: "Para experimentar máscaras sem gastar muito, quando o cabelo está sobretudo seco e sem brilho: tem queratina e proteínas de leite, segundo a Ziaja." },
      { se: { quero: "simples" }, produto: "pantene-repara-protege-mascara", porque: "Uma máscara simples para usar uma ou duas vezes por semana, sem ir para as marcas de cabeleireiro: com queratina, segundo a Pantene, para cabelo seco, com quebra ou pontas danificadas." }
    ]
  },
  comparar: {
    titulo: "As cinco lado a lado",
    intro: "O essencial de cada máscara numa só tabela, para veres depressa qual responde ao que o teu cabelo pede.",
    cabecalho: "Máscara",
    colunas: [["pintado", "Para cabelo pintado"], ["quebra", "Contra a quebra"], ["queratina", "Com queratina"], ["salao", "Marca de cabeleireiro"]],
    marcas: {
      "loreal-professionnel-vitamino-color-spectrum-mascara": ["pintado", "salao"],
      "pantene-repara-protege-mascara": ["quebra", "queratina"],
      "ziaja-mascara-cabelo-proteinas-leite": ["queratina"],
      "wella-fusion-mascara": ["quebra", "salao"],
      "kerastase-nutritive-masquintense": ["salao"]
    },
    volume: true,
    nota: "\"Para cabelo pintado\", \"Contra a quebra\" e \"Com queratina\" seguem as indicações de cada marca; \"Marca de cabeleireiro\" é a nossa leitura."
  },
  seccoes: [
    {
      id: "como-usar",
      titulo: "Como usar uma máscara (para resultar mesmo)",
      html: `
<ol>
<li>Lava o cabelo com champô.</li>
<li><strong>Tira o excesso de água</strong> com a toalha: com o cabelo encharcado, a máscara escorre.</li>
<li>Aplica <strong>de meios a pontas</strong>, longe da raiz, sobretudo se o teu cabelo fica oleoso depressa.</li>
<li>Penteia com um pente de dentes largos para espalhar por igual.</li>
<li>Deixa atuar o tempo que o rótulo indica (na Vitamino Color Spectrum, 5 minutos; na Kérastase, 3 a 5) e <strong>enxagua bem</strong>.</li>
</ol>
<p>Deixar mais tempo do que o indicado não faz a máscara resultar mais. Na maioria dos cabelos, uma a duas vezes por semana chega; no lugar do amaciador, não por cima dele, a não ser que o rótulo diga o contrário.</p>`
    },
    {
      id: "por-tipo",
      titulo: "Para cada tipo de cabelo",
      html: `
<h3>Fino</h3>
<p>Procura máscaras que a marca indique para cabelo fino (como a [[kerastase-nutritive-masquintense|Kérastase Nutritive]], se além de fino for muito seco), usa pouca quantidade e enxagua bem. Se fica pesado, usa só nas pontas.</p>
<h3>Seco ou sem brilho</h3>
<p>Uma máscara nutritiva simples, como a [[pantene-repara-protege-mascara|Pantene]] ou a [[ziaja-mascara-cabelo-proteinas-leite|Ziaja]], uma ou duas vezes por semana.</p>
<h3>Pintado, descolorado ou com madeixas</h3>
<p>Cabelo com químicos costuma ficar mais seco e quebradiço. A [[loreal-professionnel-vitamino-color-spectrum-mascara|L'Oréal Professionnel Vitamino Color Spectrum]] é pensada para cabelo pintado e, segundo a marca, prolonga a cor. Se o cabelo também parte, a [[wella-fusion-mascara|Wella Fusion]] foca-se na quebra. Para descolorações fortes, pergunta ao teu cabeleireiro.</p>
<h3>Que parte</h3>
<p>Se o cabelo parte ao pentear, escolhe uma máscara focada na quebra, como a [[wella-fusion-mascara|Wella Fusion]], e penteia com cuidado, de baixo para cima. Se a queda ou a quebra for fora do normal, fala com um dermatologista.</p>`
    },
    {
      id: "mascara-amaciador-oleo",
      titulo: "Máscara, amaciador ou óleo?",
      html: `
<ul>
<li><strong>Amaciador</strong>: todos os dias de lavagem, para desembaraçar. Fica pouco tempo no cabelo.</li>
<li><strong>Máscara</strong>: uma a duas vezes por semana, mais concentrada, fica uns minutos.</li>
<li><strong><a href="../melhor-oleo-de-cabelo/">Óleo</a></strong>: depois de lavar ou no cabelo seco, para brilho, frizz e pontas. Não se enxagua.</li>
</ul>
<p>Podes usar os três: amaciador nos dias normais, máscara uma vez por semana e uma gota de óleo nas pontas.</p>`
    },
    {
      id: "supermercado-profissional",
      titulo: "Máscara de supermercado ou profissional?",
      html: `
<p>Muita gente procura máscaras do Continente, do Mercadona ou do Lidl, e faz sentido para começar. As marcas "profissionais" (L'Oréal Professionnel, Wella, Kérastase) costumam ter fórmulas pensadas para um problema em concreto. Se o teu cabelo é saudável e só está um pouco seco, uma máscara de supermercado chega; se é pintado, muito seco ou parte, vale a pena uma mais específica. Na Kérastase, por exemplo, há uma linha para cada tipo de cabelo: vê <a href="../kerastase-qual-escolher/">qual escolher</a>.</p>`
    }
  ],
  faq: [
    ["Como se usa a máscara de cabelo?", "Depois do champô, tira o excesso de água com a toalha, aplica de meios a pontas, penteia, deixa atuar o tempo do rótulo (normalmente 2 a 5 minutos) e enxagua bem."],
    ["Quantas vezes por semana se deve usar máscara?", "Na maioria dos cabelos, uma a duas vezes por semana. Cabelo muito seco ou pintado pode precisar de mais; segue o que o rótulo indica."],
    ["A máscara substitui o amaciador?", "Nos dias em que usas máscara, podes dispensar o amaciador, a não ser que o rótulo diga o contrário. Nos outros dias, usa o amaciador."],
    ["Qual é a melhor máscara para cabelo fino?", "Uma que a marca indique para cabelo fino, em pouca quantidade e bem enxaguada. Nesta lista, a [[kerastase-nutritive-masquintense|Kérastase Nutritive]] é indicada para cabelo muito seco, de fino a médio."],
    ["Qual é a melhor máscara para cabelo pintado?", "Uma pensada para cabelo com cor, como a [[loreal-professionnel-vitamino-color-spectrum-mascara|L'Oréal Professionnel Vitamino Color Spectrum]], que, segundo a marca, amacia e prolonga a cor."],
    ["Deixar a máscara mais tempo resulta melhor?", "Não. Segue o tempo indicado no rótulo: mais tempo não faz a máscara resultar mais e pode deixar o cabelo pesado."],
    ["Qual é a máscara de cabelo mais vendida?", "Nas pesquisas de máscaras de cabelo da Amazon.es, a 30 de novembro de 2026, a mais comprada no último mês era a L'Oréal Professionnel Metal Detox, com mais de 6 mil compras. Da mesma marca, escolhemos para cabelo pintado a [[loreal-professionnel-vitamino-color-spectrum-mascara|Vitamino Color Spectrum]]."]
  ]
};
