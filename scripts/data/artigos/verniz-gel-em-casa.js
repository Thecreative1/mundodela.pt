// Guia: verniz gel em casa (1.º guia do tema unhas; aprovado a 2026-11-30).
// Procura: Trends PT 12 meses (secador de cabelo = 46): "unhas de gel" 107,9 (sobretudo serviço), "verniz gel" 63,7,
// "gelinho" 31,7, "kit unhas de gel" 0,8; "lâmpada unhas", "verniz efeito gel", "verniz semipermanente" ~0.
// Amazon.es (12 primeiros, compras/mês, 30/11): esmalte semipermanente 5 050, lámpara uñas 3 900, kit uñas gel 1 950,
// esmalte efecto gel 1 850.
// Sugestões do Google PT: verniz gel (andreia, inocos, wells, branco leitoso, castanho, purple), kit unhas de gel
// (iniciante, completo, em casa, andreia, wells, pluricosmética, worten), lâmpada unhas (LED, UV, Lidl), como tirar verniz
// gel em casa (sem acetona, sem broca, da pele), verniz efeito gel (sem lâmpada, essie, kiko, mercadona, longa duração),
// unhas gel outono/verão 2026.
// Decisão do utilizador (30/11): as escolhas são só efeito gel (vendidos pela Amazon); o guia explica o gel com lâmpada
// e diz às claras porque não recomendamos kits nem lâmpadas. Saúde: alergia e pele → dermatologista.
module.exports = {
  slug: "verniz-gel-em-casa",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-retinol", "melhor-protetor-solar-rosto", "melhor-oleo-de-cabelo"],
  tema: "unhas",
  titulo: "Verniz gel em casa: com lâmpada ou efeito gel, e os 5 melhores vernizes",
  description: "Verniz gel em casa: a diferença entre o gel com lâmpada (gelinho) e o efeito gel, como tirar sem estragar a unha e os 5 melhores vernizes efeito gel da Amazon.es.",
  h1: "Verniz gel em casa: com lâmpada ou efeito gel?",
  migalha: "Verniz gel em casa",
  botaoHome: "Ler o guia: verniz gel em casa",
  eyebrow: "Guia de compra · Unhas",
  lead: "Há duas formas de ter unhas \"de gel\" em casa: o verniz gel a sério, que endurece numa lâmpada, e os vernizes efeito gel, que secam ao ar. Explicamos as duas, como tirar o gel sem estragar a unha e escolhemos a dedo cinco top coats que dão o efeito gel ao ar, sem lâmpada.",
  publicado: "2026-11-30",
  modificado: "2026-12-30",
  leitura: "8 min",
  capa: {
    src: "imagens/revista/pintar-unhas-casa.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mãos a pintar as unhas de cor-de-rosa com um verniz de brilhos, sobre mármore branco",
    credito: "Foto: Element5 Digital / Unsplash" // https://unsplash.com/photos/Xf7o2W7qgP0, licença confirmada a 30/11; cortada para 16:9
  },
  escolhas: [
    "essie-gel-couture-top-coat",
    "sally-hansen-miracle-gel-top-coat",
    "opi-infinite-shine-base-top-coat",
    "rimmel-super-gel-top-coat",
    "essence-extreme-gel-top-coat"
  ],
  respostaRapida: [
    ["Queres o mais simples, em 2 passos", "essie-gel-couture-top-coat"],
    ["Queres tirar com o removedor que já tens", "sally-hansen-miracle-gel-top-coat"],
    ["Queres cores de marca de salão", "opi-infinite-shine-base-top-coat"],
    ["Queres experimentar numa marca acessível", "rimmel-super-gel-top-coat"],
    ["Queres que seque depressa", "essence-extreme-gel-top-coat"]
  ],
  // Teste e "lado a lado" (05/12): as respostas saem só do "Compra este se" / "Evita este se" e dos factos de cada
  // ficha em produtos.js (o que é dito pela marca leva "segundo a <marca>").
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre o teu top coat de efeito gel",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "tirar", texto: "Como queres tirar o verniz?", opcoes: [
        ["comum", "Com o removedor que já tenho, sem acetona"],
        ["acetona", "Com acetona, não me importa"],
        ["tanto", "Tanto faz"]
      ] },
      { id: "quero", texto: "O que procuras?", opcoes: [
        ["rapido", "O mais simples, em 2 passos"],
        ["salao", "Cores de marca de salão"],
        ["experimentar", "Experimentar numa marca acessível"],
        ["seca", "Que seque depressa"]
      ] }
    ],
    regras: [
      { se: { quero: "salao" }, produto: "opi-infinite-shine-base-top-coat", porque: "Para cores de marca de salão e uma manicure mais cuidada, com mais um passo: base, duas camadas de cor e top coat, sem lâmpada. A OPI diz que dura até 11 dias." },
      { se: { tirar: "comum", quero: "seca" }, produto: "sally-hansen-miracle-gel-top-coat", porque: "Para tirar com o removedor de verniz que já tens, o Miracle Gel: 2 passos (cor e top coat), sem lâmpada. Se a pressa pesa mais, o [[essence-extreme-gel-top-coat|essence extreme GEL]] tem secagem rápida, segundo a marca." },
      { se: { quero: "seca" }, produto: "essence-extreme-gel-top-coat", porque: "Um top coat de efeito gel com secagem rápida e sem lâmpada UV, segundo a essence. Se preferes cor e top coat da mesma linha, a [[essie-gel-couture-top-coat|Essie Gel Couture]] faz o efeito gel em 2 passos." },
      { se: { tirar: "comum", quero: "experimentar" }, produto: "sally-hansen-miracle-gel-top-coat", porque: "Se não queres usar acetona, a [[rimmel-super-gel-top-coat|Rimmel]] não é indicada, porque a marca pede removedor com acetona. O Miracle Gel tira-se com removedor de verniz comum, em 2 passos e sem lâmpada." },
      { se: { tirar: "comum", quero: "rapido" }, produto: "sally-hansen-miracle-gel-top-coat", porque: "O clássico do efeito gel: 2 passos (cor Miracle Gel e top coat), sem lâmpada, e tira-se com o removedor de verniz que já tens. A Sally Hansen diz que dura até 14 dias; na prática, depende muito das tuas mãos." },
      { se: { quero: "experimentar" }, produto: "rimmel-super-gel-top-coat", porque: "Para experimentar o efeito gel numa marca acessível e fácil de encontrar: duas camadas de cor Super Gel e o top coat, que seca à luz ambiente. Para tirar, a Rimmel indica removedor com acetona." },
      { se: { quero: "rapido" }, produto: "essie-gel-couture-top-coat", porque: "O efeito gel mais simples: 2 passos, a cor Gel Couture (sem base) e este top coat, sem lâmpada, com muitas cores na mesma linha. Segundo a Essie, tira-se como um verniz normal." }
    ]
  },
  comparar: {
    titulo: "Os cinco lado a lado",
    intro: "O essencial de cada sistema numa só tabela. Nenhum precisa de lâmpada.",
    cabecalho: "Top coat",
    colunas: [["dois", "Sem base (2 passos)"], ["comum", "Tira-se como um verniz normal"], ["duracao", "Duração indicada pela marca"], ["rapida", "Secagem rápida"]],
    marcas: {
      "essie-gel-couture-top-coat": ["dois", "comum"],
      "sally-hansen-miracle-gel-top-coat": ["dois", "comum", "duracao"],
      "opi-infinite-shine-base-top-coat": ["duracao"],
      "rimmel-super-gel-top-coat": ["dois"],
      "essence-extreme-gel-top-coat": ["rapida"]
    },
    volume: true,
    nota: "As colunas seguem as indicações de cada marca: a Sally Hansen indica até 14 dias e a OPI até 11; a Rimmel indica removedor com acetona; a essence indica secagem rápida."
  },
  seccoes: [
    {
      id: "com-ou-sem-lampada",
      titulo: "Gel com lâmpada (gelinho) ou efeito gel?",
      html: `
<ul>
<li><strong>Verniz gel com lâmpada</strong> (semipermanente, o "gelinho"): o verniz só endurece debaixo de uma lâmpada UV ou LED. Dura mais, mas precisas da lâmpada, de base e de top coat próprios, e tirá-lo dá mais trabalho.</li>
<li><strong>Verniz efeito gel</strong>: seca ao ar, sem lâmpada. O brilho e a espessura lembram o gel, mas dura menos e tira-se com removedor, como um verniz normal.</li>
</ul>
<p>Se pintas as unhas em casa de vez em quando e não queres equipamento, o efeito gel é o mais simples. Se queres a duração do gel, a lâmpada faz parte do pacote.</p>`
    },
    {
      id: "kits-lampadas",
      titulo: "E os kits com lâmpada?",
      html: `
<p>As marcas de verniz gel mais procuradas em Portugal (Andreia, Inocos, Wells) vendem-se sobretudo em lojas portuguesas. Na Amazon.es, os kits e as lâmpadas mais comprados são de marcas genéricas e de vendedores terceiros, não da própria Amazon.</p>
<p>Aqui só recomendamos produtos vendidos e enviados pela Amazon, para que a devolução e a garantia sejam simples. As lâmpadas são aparelhos elétricos: se comprares uma, confirma a marcação CE, as instruções em português e a política de devolução de quem vende.</p>
<p><strong>Nos vernizes de lâmpada, lê a lista de ingredientes.</strong> O TPO, que aparece como «Trimethylbenzoyl Diphenylphosphine Oxide», está <a href="https://single-market-economy.ec.europa.eu/sectors/cosmetics/tpo-nail-products-questions-answers_en" target="_blank" rel="noopener noreferrer">proibido nos cosméticos na União Europeia</a> desde 1 de setembro de 2025. Se o encontrares num kit antigo ou comprado fora da Europa, não o uses.</p>`
    },
    {
      id: "como-aplicar",
      titulo: "Como aplicar o verniz efeito gel",
      html: `
<ol>
<li>Unhas limpas e secas, sem restos de creme ou óleo.</li>
<li>Se o sistema pede base (como o [[opi-infinite-shine-base-top-coat|OPI Infinite Shine]]), aplica uma camada fina.</li>
<li>Duas camadas <strong>finas</strong> de cor, deixando secar um pouco entre elas.</li>
<li>Uma camada de top coat, a cobrir também a ponta da unha.</li>
<li>Deixa secar bem antes de mexer nas mãos.</li>
</ol>
<p>A cor compra-se à parte: as cinco escolhas são o top coat, a última camada, que dá o brilho de gel. Camadas grossas demoram a secar e marcam com facilidade. Usa sempre a cor e o top coat da mesma linha: os sistemas são pensados para funcionar juntos.</p>`
    },
    {
      id: "como-tirar",
      titulo: "Como tirar o verniz gel em casa",
      html: `
<p><strong>Efeito gel</strong>: com removedor de verniz, como um verniz normal (alguns pedem removedor com acetona: vê o rótulo).</p>
<p><strong>Gel com lâmpada</strong>: dá mais trabalho e é onde se estragam mais unhas.</p>
<ul>
<li>lima só a camada de brilho de cima, sem chegar à unha;</li>
<li>põe algodão com acetona em cima de cada unha e embrulha em papel de alumínio durante o tempo que a marca indica;</li>
<li>retira o gel amolecido com um pau de laranjeira, com cuidado;</li>
<li><strong>não arranques nem raspes à força</strong>: levas camadas da tua unha com o gel.</li>
</ul>
<p>No fim, hidrata as unhas e a pele à volta. Se não te sentes à vontade, tira-o num salão.</p>`
    },
    {
      id: "cuidados",
      titulo: "Alergias e cuidados",
      html: `
<p>Os vernizes gel (os que vão à lâmpada) podem causar alergia em algumas pessoas. Se a pele à volta das unhas ficar vermelha, inchada ou com comichão, para de usar e fala com um dermatologista.</p>
<p>Evita que o gel toque na pele e segue as instruções da lâmpada quanto ao tempo de cada aplicação. Se as tuas unhas estão a descamar ou a partir, dá-lhes uns dias sem verniz.</p>`
    }
  ],
  faq: [
    ["Qual é a diferença entre verniz gel e verniz efeito gel?", "O verniz gel endurece numa lâmpada UV ou LED e dura mais. O efeito gel seca ao ar, sem lâmpada: lembra o gel no brilho, mas dura menos e tira-se com removedor."],
    ["Preciso de lâmpada para o verniz efeito gel?", "Não. Segundo as marcas, nenhum dos cinco top coats desta lista precisa de lâmpada UV."],
    ["Quanto tempo dura o verniz efeito gel?", "Depende das tuas mãos e do que fazes com elas. As marcas falam em até 11 dias ([[opi-infinite-shine-base-top-coat|OPI]]) ou até 14 dias ([[sally-hansen-miracle-gel-top-coat|Sally Hansen]])."],
    ["Como tiro o verniz gel em casa sem estragar a unha?", "Lima só o brilho de cima, põe algodão com acetona embrulhado em alumínio, espera o tempo indicado e retira com cuidado. Nunca arranques o gel à força."],
    ["Posso usar o top coat de efeito gel com qualquer verniz?", "Os sistemas são pensados para funcionar com a cor da mesma linha. Com outros vernizes pode resultar, mas sem a duração prometida."],
    ["O verniz gel faz mal às unhas?", "Tirá-lo à força estraga a unha. E há quem tenha alergia aos componentes do gel: se a pele à volta da unha ficar vermelha ou com comichão, para e fala com um dermatologista."],
    ["Qual é o verniz efeito gel mais vendido?", "Nas pesquisas de vernizes efeito gel da Amazon.es, a 30 de novembro de 2026, o mais comprado no último mês era o [[essie-gel-couture-top-coat|top coat Essie Gel Couture]]."]
  ]
};
