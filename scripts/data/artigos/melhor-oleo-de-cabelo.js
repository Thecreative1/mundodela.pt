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
  titulo: "Os 6 melhores óleos de cabelo de 2026: qual escolher e como usar",
  description: "Os 6 melhores óleos de cabelo à venda na Amazon.es, de Elvive a Kérastase: para cabelo seco, fino, pintado ou com frizz, como se usam e o que não fazem.",
  h1: "Os 6 melhores óleos de cabelo: qual é o certo para ti?",
  migalha: "Óleo de cabelo",
  botaoHome: "Ler o guia: os 6 melhores óleos",
  eyebrow: "Guia de compra · Cuidados",
  lead: "Um óleo bem escolhido dá brilho, disciplina o frizz e protege as pontas; mal escolhido, deixa o cabelo pesado. Escolhemos os seis que mais se procuram e compram em Portugal, cada um para um tipo de cabelo, e explicamos como se usa e o que um óleo não faz.",
  publicado: "2026-11-30",
  modificado: "2026-11-30",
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
  seccoes: [
    {
      id: "para-que-serve",
      titulo: "Para que serve um óleo de cabelo (e o que não faz)",
      html: `
<p>Os óleos de cabelo assentam na superfície do fio. É por isso que dão <strong>brilho</strong>, ajudam a <strong>disciplinar o frizz</strong>, facilitam o pentear e deixam as pontas com melhor aspeto.</p>
<p>O que não fazem:</p>
<ul>
<li><strong>Colar pontas espigadas.</strong> Uma ponta aberta não volta a fechar: o óleo disfarça, mas só o corte resolve.</li>
<li><strong>Fazer crescer o cabelo.</strong> Nenhum dos óleos desta lista o promete (ver mais abaixo, sobre o alecrim).</li>
<li><strong>Substituir um protetor térmico</strong>, a não ser que a marca diga que protege do calor, como a Kérastase no Elixir Ultime.</li>
</ul>`
    },
    {
      id: "como-usar",
      titulo: "Como se usa",
      html: `
<ul>
<li><strong>Pouco</strong>: começa com uma ou duas gotas, esfrega nas mãos e só depois põe no cabelo. É mais fácil juntar do que tirar.</li>
<li><strong>Meios e pontas</strong>, longe da raiz, sobretudo se o teu cabelo fica oleoso depressa.</li>
<li><strong>No cabelo húmido</strong>, antes de secar, ajuda a desembaraçar e a controlar o frizz.</li>
<li><strong>No cabelo seco</strong>, no fim, dá brilho e assenta os cabelos soltos.</li>
</ul>
<p>Se vais usar secador ou prancha, aplica antes um <a href="../melhor-protetor-termico/">protetor térmico</a>, a não ser que o teu óleo diga que também protege do calor.</p>`
    },
    {
      id: "por-tipo",
      titulo: "Para cada tipo de cabelo",
      html: `
<h3>Fino ou claro</h3>
<p>Óleos leves e muito pouca quantidade. O Moroccanoil Light é pensado para isto.</p>
<h3>Seco, ondulado ou com frizz</h3>
<p>Aqui um óleo mais rico faz sentido, como o OGX de argão ou o Elvive. Em caracóis, aplica no cabelo húmido e amarrota em vez de pentear.</p>
<h3>Pintado, descolorado ou com madeixas</h3>
<p>Cabelo que passou por químicos costuma ficar mais seco e baço. A Olaplex e a Kérastase têm óleos pensados para cabelo danificado. Para cuidados de cor específicos, pergunta ao teu cabeleireiro.</p>
<h3>Oleoso</h3>
<p>Pode usar óleo, mas só nas pontas e em pouca quantidade. Se o cabelo fica oleoso logo no dia seguinte, usa menos.</p>`
    },
    {
      id: "crescer",
      titulo: "Óleo para o cabelo crescer? E o alecrim?",
      html: `
<p>Muita gente pesquisa óleo de alecrim ou de rícino para o cabelo crescer. Nenhum dos óleos desta lista o promete, e não temos forma de confirmar esse efeito. Um óleo melhora o aspeto do cabelo que já tens; não é um tratamento.</p>
<p>Se notas queda de cabelo fora do normal, zonas com menos cabelo ou o couro cabeludo irritado, fala com um dermatologista: pode haver uma causa que se trata.</p>`
    },
    {
      id: "oleo-ou-serum",
      titulo: "Óleo ou sérum?",
      html: `
<p>Os nomes misturam-se (o Elvive chama-se "óleo" mas a L'Oréal descreve-o como sérum). Em geral, os <strong>óleos</strong> são mais nutritivos e pensados para brilho e pontas secas; os <strong>séruns</strong> são mais leves e focados no frizz e no acabamento. Para escolher, olha para o tipo de cabelo indicado pela marca, não para o nome.</p>`
    }
  ],
  faq: [
    ["Para que serve o óleo de cabelo?", "Dá brilho, ajuda a controlar o frizz, facilita o pentear e melhora o aspeto das pontas. Não cola pontas espigadas nem faz crescer o cabelo."],
    ["Como se aplica o óleo no cabelo?", "Uma ou duas gotas, esfregadas nas mãos, de meios a pontas e longe da raiz. No cabelo húmido antes de secar, ou no seco como acabamento."],
    ["O óleo põe-se no cabelo molhado ou seco?", "Nos dois. No húmido ajuda a desembaraçar e a controlar o frizz antes de secar; no seco dá brilho no fim. Confirma no rótulo do teu."],
    ["O óleo deixa o cabelo oleoso?", "Em excesso, sim. Usa pouco, só nas pontas, e escolhe um óleo leve se tens cabelo fino ou oleoso."],
    ["O óleo de alecrim faz crescer o cabelo?", "Não temos forma de o confirmar e nenhum óleo desta lista o promete. Se te preocupa a queda de cabelo, fala com um dermatologista."],
    ["Para que serve o Olaplex Nº 7?", "A Olaplex apresenta-o como óleo reparador de ligações, para cabelo danificado, pintado ou descolorado. A página da Amazon.es tem pouca informação: confirma no rótulo como usar."],
    ["Qual é o óleo de cabelo mais vendido?", "Nas pesquisas de óleos de cabelo da Amazon.es, a 30 de novembro de 2026, o mais comprado no último mês era o L'Oréal Elvive Óleo Extraordinário, com mais de 6 mil compras, seguido do Olaplex Nº 7."]
  ]
};
