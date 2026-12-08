// Página principal da loja (loja/), desde 2026-12-01. Edita-se aqui; o build monta a página.
//
// O que os dados do OndeCortar mostraram (GoatCounter, novembro de 2026): 78% dos cliques para a Amazon
// saem dos guias da revista, 15% das páginas de produto e ~2% das categorias e coleções da loja; a página
// principal da loja não deu nenhum. Por isso a loja é uma montra que encaminha: cada cartão leva à Amazon
// e ao produto dentro do guia ("Guia: … →"), e as coleções são secções desta página, sem URL próprio
// (não repetem os guias noutra página indexável).
//
// Regras: só produtos de produtos.js (vendidos e enviados pela Amazon); sem preços, fotos da Amazon,
// estrelas nem "viral"; "mais comprado" só com a data dos dados; saúde e pele sem promessas.
module.exports = {
  // Hero: vale a primeira campanha cuja janela inclui a data do build; sem nenhuma, vale `padrao`.
  // Atenção: o site é estático. Uma campanha só entra ou sai quando o site volta a ser gerado e publicado
  // (ex.: o Natal acaba a 6/1, mas o hero só muda no primeiro build depois disso).
  hero: {
    padrao: {
      eyebrow: "A Boutique Mundo Dela",
      titulo: "A beleza começa contigo.",
      texto: "Descobre produtos que merecem um lugar na tua rotina: escolhidos a dedo, cada um com o que faz bem e onde fica aquém.",
      botao: ["Explorar a seleção", "#categorias"]
    },
    campanhas: [
      {
        de: "2026-12-01", ate: "2026-12-24",
        eyebrow: "A Boutique Mundo Dela · Natal",
        titulo: "A beleza começa contigo.",
        texto: "Descobre produtos que merecem um lugar na tua rotina, e prendas de beleza para quem gosta de cuidar de si. Escolhidos a dedo, sem conversa de catálogo.",
        botao: ["Ver as prendas", "#prendas"],
        botao2: ["Explorar a seleção", "#categorias"]
      }
    ]
  },

  // Fotografia de cada tema e categoria: sai da capa do guia da categoria (versão de 480 px).
  // "Os mais comprados": o produto com mais compras nas pesquisas de cada categoria na Amazon.es
  // (a data vem de `fonte.data` de cada produto). Só entra quem tem esse dado no papel ou no porquê.
  maisComprados: [
    "cecotec-bamba-ionicare-5200-aura",
    "remington-s8593-ecra-digital",
    "cecotec-ceramiccare-14in1-airglisse",
    "revlon-uniqone-all-in-one",
    "loreal-elvive-oleo-extraordinario",
    "loreal-professionnel-metal-detox-mascara",
    "cecotec-surfcare-curlclip-25",
    "beter-escova-esqueleto-fibras-trigo",
    "neutrogena-hydro-boost-fluido-spf50",
    "essie-gel-couture-top-coat"
  ],

  // Bloco sazonal. Sem preços: a nota manda confirmar preço e entrega na Amazon.es.
  prendas: {
    de: "2026-12-01", ate: "2026-12-24",
    titulo: "Prendas de beleza para o Natal",
    guia: "prendas-de-natal-para-mulher", // o guia completo (link no fim da secção)
    texto: "Para quem gosta de cuidar do cabelo e de si: aparelhos de marca que se usam todos os dias e cuidados que são um mimo. Confirma o preço e o prazo de entrega na Amazon.es antes de encomendar.",
    produtos: [
      "ghd-helios",
      "shark-flexstyle",
      "ghd-gold",
      "kerastase-elixir-ultime-huile-originale",
      "babyliss-curl-secret-lite",
      "olivia-garden-fingerbrush-care-iconic"
    ]
  },

  // Coleções: secções desta página, por desejo ou necessidade. Cada uma liga aos guias de onde vêm os produtos.
  // Cada produto aparece uma só vez na montra (03/12): as coleções não repetem "Os mais comprados" nem as
  // prendas, e o build falha se repetirem.
  colecoes: [
    {
      id: "salao-em-casa",
      titulo: "Cabelo de salão em casa",
      texto: "Secar, alisar e dar forma como no cabeleireiro: o aparelho certo para o teu cabelo e o protetor térmico antes de qualquer calor.",
      produtos: ["remington-proluxe", "babyliss-smooth-finish-1200", "remington-pro-ceramic-extra-s5525", "ghd-bodyguard"]
    },
    {
      id: "cabelo-seco",
      titulo: "Recupera o teu cabelo seco",
      texto: "Para cabelo seco, baço ou com pontas danificadas: uma máscara uma vez por semana e uma gota de óleo no fim. Se o cabelo cai ou o couro cabeludo está irritado, fala com um dermatologista.",
      produtos: ["kerastase-nutritive-masquintense", "pantene-repara-protege-mascara", "ogx-argan-oil-of-morocco", "olaplex-n7-bonding-oil"]
    },
    {
      id: "caracois-e-ondas",
      titulo: "Caracóis e ondas",
      texto: "Para quem tem caracóis e quer defini-los, ou quer fazê-los: secar com difusor e modelar, de caracóis largos a ondas de praia.",
      produtos: ["remington-professional-one", "babyliss-c332e-32", "cecotec-ritualcare-2000-summer-waves", "remington-pearl-conico-13-25"]
    },
    {
      id: "rotina-de-pele",
      titulo: "Uma rotina de pele para começar",
      texto: "Protetor solar todas as manhãs e, se quiseres começar o retinol, devagar e à noite. Grávida, a amamentar ou com pele muito sensível? Fala primeiro com um médico ou dermatologista.",
      produtos: ["cerave-locao-hidratante-rosto-spf50", "isdin-fusion-water-magic-spf50", "loreal-revitalift-laser-retinol-puro", "cerave-serum-retinol"]
    },
    {
      id: "unhas-efeito-gel",
      titulo: "Unhas com efeito gel, sem lâmpada",
      texto: "Brilho e duração de gel com vernizes que secam ao ar e saem com removedor normal.",
      produtos: ["sally-hansen-miracle-gel-top-coat", "rimmel-super-gel-top-coat", "opi-infinite-shine-base-top-coat", "revlon-colorstay-gel-envy-top-coat"]
    }
  ]
};
