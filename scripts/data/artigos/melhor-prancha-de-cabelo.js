// Guia: as 5 melhores pranchas de cabelo (aprovado a 2026-11-30).
// Procura (radar/2026-11-29-pesquisa-artigos.md): Trends PT "prancha de cabelo" 13 + "alisador de cabelo" 6
// (secador = 46), picos no Natal; Amazon.es "plancha de pelo" 14 500 compras/mês nos 12 primeiros (Black Friday).
// Sugestões do Google PT: melhores pranchas de cabelo, deco, profissional, que não danifica, a vapor, 2026,
// para uso doméstico, qualidade preço. Ignoradas (Brasil): progressiva, custo benefício.
module.exports = {
  slug: "melhor-prancha-de-cabelo",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-protetor-termico", "melhor-secador-de-cabelo", "alternativas-dyson-airwrap"],
  tema: "cabelo",
  titulo: "As 5 melhores pranchas de cabelo de 2026: qual escolher",
  description: "As 5 melhores pranchas de cabelo à venda na Amazon.es: para que cabelo serve cada uma, o que não faz e como escolher (temperatura, placas, largura) sem estragar o cabelo.",
  h1: "As 5 melhores pranchas de cabelo: qual é a certa para ti?",
  migalha: "Prancha de cabelo",
  botaoHome: "Ler o guia: as 5 melhores pranchas",
  eyebrow: "Guia de compra · Aparelhos",
  lead: "A prancha certa depende do teu cabelo: fino ou grosso, curto ou comprido, liso ou com frizz. Escolhemos a dedo cinco pranchas, uma para cada situação, com o que cada uma faz bem e onde fica aquém. A seguir, como escolher a temperatura e as placas e como alisar sem estragar o cabelo.",
  publicado: "2026-11-30",
  modificado: "2026-11-30",
  leitura: "8 min",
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
    "remington-shine-therapy-s8550"
  ],
  respostaRapida: [
    ["Queres uma para tudo, com ecrã e sensor", "remington-s8593-ecra-digital"],
    ["Queres marca profissional sem pensar em temperaturas", "ghd-gold"],
    ["Queres leve, para começar ou viajar", "remington-ceramic-slim"],
    ["Tens cabelo grosso ou com muito frizz", "babyliss-st393e"],
    ["Tens cabelo comprido e queres ir mais depressa", "remington-shine-therapy-s8550"]
  ],
  seccoes: [
    {
      id: "como-escolher",
      titulo: "Como escolher uma prancha",
      html: `
<h3>Temperatura: escolhe tu</h3>
<p>Quanto mais fino ou frágil o cabelo, menos calor precisa. Regra geral, cabelo fino ou pintado alisa a temperaturas mais baixas e cabelo grosso ou com muito frizz precisa das mais altas. Por isso conta ter vários níveis e um ecrã que mostre a temperatura. A exceção desta lista é a [[ghd-gold|ghd Gold]], que trabalha a uma temperatura fixa (185 °C, segundo a ficha).</p>
<h3>Placas: cerâmica, turmalina, titânio</h3>
<p>Todas as pranchas desta lista têm placas de cerâmica, umas com turmalina, titânio ou outros revestimentos. As marcas dizem que estes revestimentos espalham melhor o calor e deixam a placa deslizar. Na prática, pesa mais a temperatura que usas e o número de passagens do que o nome do revestimento.</p>
<h3>Largura das placas</h3>
<ul>
<li><strong>Estreitas</strong> (como na [[remington-s8593-ecra-digital|Remington S8593]] e na [[remington-ceramic-slim|Ceramic Slim]]): mais versáteis, chegam perto da raiz e dão para fazer ondas.</li>
<li><strong>Largas</strong> (como na [[remington-shine-therapy-s8550|Shine Therapy]]): apanham mais cabelo de cada vez e poupam tempo em cabelo comprido.</li>
</ul>
<h3>Segurança e viagem</h3>
<p>Procura <strong>desligar automático</strong> (todas as desta lista que o indicam desligam entre 30 e 60 minutos sem uso), <strong>cabo giratório</strong> e, se viajas para fora da Europa, <strong>tensão universal</strong>.</p>`
    },
    {
      id: "sem-estragar",
      titulo: "Prancha que não danifica: existe?",
      html: `
<p>"Prancha que não danifica" é uma das pesquisas mais feitas, mas nenhuma prancha é inofensiva: o calor alto, todos os dias, estraga o cabelo. O que ajuda:</p>
<ul>
<li>usa a prancha só com o cabelo <strong>bem seco</strong> (confirma no manual da tua);</li>
<li>aplica antes um <strong>protetor térmico</strong>;</li>
<li>usa a <strong>temperatura mais baixa</strong> que funcione no teu cabelo;</li>
<li>faz madeixas finas e <strong>uma passagem</strong> lenta em vez de várias rápidas;</li>
<li>dá uns dias de folga ao cabelo sempre que puderes.</li>
</ul>
<p>Os sensores de temperatura (como na [[remington-s8593-ecra-digital|Remington S8593]] e na [[ghd-gold|ghd Gold]]) servem, segundo as marcas, para evitar picos de calor. Ajudam, mas não substituem estes cuidados. Se o cabelo começar a partir, fala com o teu cabeleireiro.</p>`
    },
    {
      id: "vapor",
      titulo: "E as pranchas a vapor?",
      html: `
<p>As pranchas a vapor têm um pequeno depósito de água e soltam vapor enquanto alisam. As marcas dizem que assim o cabelo precisa de menos calor. Não entraram nesta lista porque nenhuma está entre as mais compradas na Amazon.es. Se te interessa, confirma a temperatura mínima e se o depósito é fácil de encher e limpar.</p>`
    },
    {
      id: "deco",
      titulo: "E os testes da DECO?",
      html: `
<p>A DECO PROteste testa pranchas em laboratório e publica os resultados no site, parte deles só para assinantes. Se queres resultados de laboratório, é lá que os encontras.</p>
<p>Aqui fazemos outra coisa: partimos das pranchas mais vendidas, escolhemos a dedo, lemos o que cada marca publica e dizemos-te para quem serve cada uma e onde fica aquém.</p>`
    }
  ],
  faq: [
    ["Qual é a melhor temperatura para a prancha de cabelo?", "Depende do cabelo: regra geral, cabelo fino ou pintado pede temperaturas mais baixas e cabelo grosso ou com muito frizz as mais altas. Começa baixo e sobe só se o cabelo não alisar numa passagem."],
    ["A prancha estraga o cabelo?", "O calor em excesso estraga. Usa a prancha só no cabelo bem seco, com protetor térmico, na temperatura mais baixa que funcione e com uma passagem lenta por madeixa."],
    ["Prancha de cerâmica ou de titânio?", "As marcas dizem que ambos os revestimentos espalham bem o calor. Pesa mais a temperatura que usas e o número de passagens do que o nome do revestimento."],
    ["Posso usar a prancha no cabelo molhado?", "Não, a não ser que o manual da tua prancha diga o contrário: as pranchas comuns são para cabelo bem seco."],
    ["Placas largas ou estreitas?", "Estreitas para cabelo curto a médio e para fazer ondas; largas para cabelo comprido, porque apanham mais cabelo de cada vez."],
    ["Qual é a prancha de cabelo mais vendida?", "Nas pesquisas de pranchas da Amazon.es, as duas com mais compras no último mês eram, a 29 de novembro de 2026, a [[remington-s8593-ecra-digital|Remington com ecrã digital (S8593)]] e a [[ghd-gold|ghd Gold]], ambas com mais de 3 mil compras."]
  ]
};
