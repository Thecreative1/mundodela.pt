// Guia: prendas de Natal para mulher (2026-12-02; números mostrados ao utilizador e guia aprovado a 2026-12-01/02).
// Procura: Google Trends PT, 1/11/2025 a 15/1/2026, por dia: "prendas de natal" média 36 (picos de 100 no início e meio
// de dezembro, zero a 25/12) contra "secador de cabelo" 11 (o guia com mais procura do site); "prendas de natal para
// mulher" e "prenda para namorada" perto de 0 por dia. Em PT diz-se "prenda"; "presente" puxa o Brasil.
// Sugestões do Google PT (01/12): prendas de natal para mulher (baratas, melhores, originais, ideias, sugestões,
// 40 anos); prenda para mulher (por idade: 30 a 80 anos, natal); prenda de natal para a mãe (ideias); prenda para
// namorada (natal, original, ideias); prenda até 20 euros (amigo secreto); prenda até 50 euros.
// Escolhas: só produtos do catálogo, vendidos e enviados pela Amazon e em stock a 02/12 (confirmado nas 8 páginas;
// o Shark FlexStyle com "1 a 2 dias" de preparação). Sem preços: "mais em conta" é comparação entre os desta lista.
module.exports = {
  slug: "prendas-de-natal-para-mulher",
  relacionados: ["melhor-secador-de-cabelo", "alternativas-dyson-airwrap", "melhor-oleo-de-cabelo"],
  tema: "cabelo",
  autora: "ines-laurent", // prendas = lifestyle (02/12)
  titulo: "Prendas de Natal para mulher: 8 ideias de beleza para acertar",
  description: "8 prendas de Natal para mulher, de aparelhos de cabelo ghd e Shark a óleos, escovas e vernizes: para quem é cada uma, ideias para a mãe, a namorada e o amigo secreto.",
  h1: "Prendas de Natal para mulher: 8 ideias de beleza para acertar",
  migalha: "Prendas de Natal",
  eyebrow: "Guia de prendas · Natal",
  lead: "Uma prenda de beleza acerta quando entra na rotina dela: o secador que usa todos os dias, a prancha que já anda cansada, o óleo que nunca compra para si. Juntámos oito ideias, dos aparelhos de marca às prendas mais pequenas, e dizemos-te para quem é cada uma e quando não a escolher.",
  publicado: "2026-12-02",
  modificado: "2026-12-02",
  leitura: "6 min",
  capa: {
    src: "imagens/revista/prenda-embrulho-kraft.jpg",
    largura: 1200,
    altura: 675,
    alt: "Duas prendas embrulhadas em papel kraft, atadas com fio vermelho e branco e um raminho de pinheiro",
    credito: "Foto: Nathan Lemon / Unsplash" // https://unsplash.com/photos/W7nbakRx1Ks, escolhida pelo utilizador a 02/12 (opção B), licença confirmada a 02/12; cortada para 16:9
  },
  fimLoja: {
    texto: "Queres ver mais ideias, com os mais comprados e as coleções?",
    href: "loja/#prendas",
    botao: "Ver as prendas na loja",
    // Fora da campanha (LOJA.prendas) a secção das prendas não existe na loja.
    depois: { texto: "Queres ver mais ideias, com os mais comprados e as coleções?", href: "loja/", botao: "Explorar a loja" }
  },
  escolhas: [
    "ghd-helios",
    "shark-flexstyle",
    "ghd-gold",
    "babyliss-curl-secret-lite",
    "kerastase-elixir-ultime-huile-originale",
    "moroccanoil-treatment-light",
    "opi-infinite-shine-base-top-coat",
    "tangle-teezer-ultimate-detangler"
  ],
  respostaRapida: [
    ["Seca o cabelo todos os dias e gosta dele liso", "ghd-helios"],
    ["Fala do Dyson Airwrap", "shark-flexstyle"],
    ["Alisa o cabelo com prancha", "ghd-gold"],
    ["Gosta de caracóis mas não tem jeito com o modelador", "babyliss-curl-secret-lite"],
    ["Merece um mimo para o cabelo", "kerastase-elixir-ultime-huile-originale"],
    ["Tem cabelo fino ou claro e foge dos óleos pesados", "moroccanoil-treatment-light"],
    ["Pinta as unhas em casa", "opi-infinite-shine-base-top-coat"],
    ["Procuras uma prenda pequena ou para o amigo secreto", "tangle-teezer-ultimate-detangler"]
  ],
  seccoes: [
    {
      id: "como-acertar",
      titulo: "Como acertar numa prenda de beleza",
      html: `
<ul>
<li><strong>Olha para o que ela já usa.</strong> O secador que faz barulho há anos, a prancha que já não aquece por igual, o óleo que acaba e não volta a comprar: substituir uma coisa do dia a dia por uma melhor é uma prenda que se usa todos os dias.</li>
<li><strong>Repara no cabelo dela.</strong> Liso, ondulado ou com caracóis, fino ou grosso: muda tudo. Um secador para secar liso com escova não é a prenda certa para quem seca os caracóis com difusor.</li>
<li><strong>Aparelho ou mimo?</strong> Um aparelho de marca dura anos e nota-se todos os dias. Um óleo, uma máscara ou um verniz de salão é mais pequeno, mas é aquele mimo que muita gente não compra para si.</li>
<li><strong>Na dúvida, evita adivinhar gostos.</strong> Cores de verniz e perfumes são muito pessoais. Uma escova desembaraçadora ou um óleo leve servem a quase toda a gente.</li>
</ul>`
    },
    {
      id: "para-o-cabelo",
      titulo: "Para quem cuida do cabelo todos os dias",
      html: `
<p>Um aparelho usa-se quase todos os dias, desde que sirva o cabelo dela:</p>
<ul>
<li><strong>Seca liso com escova redonda</strong>: o [[ghd-helios|ghd Helios]], um secador de marca profissional pensado para acabamento liso. Vê os outros no <a href="../melhor-secador-de-cabelo/">guia dos secadores</a>.</li>
<li><strong>Fala do Dyson Airwrap</strong>: o [[shark-flexstyle|Shark FlexStyle]] seca e modela num só aparelho. As outras opções estão nas <a href="../alternativas-dyson-airwrap/">alternativas ao Airwrap</a>.</li>
<li><strong>Alisa com prancha</strong>: a [[ghd-gold|ghd Gold]] trabalha a uma temperatura fixa, sem temperaturas para escolher. Mais escolhas no <a href="../melhor-prancha-de-cabelo/">guia das pranchas</a>.</li>
<li><strong>Quer caracóis e nunca se entendeu com o modelador</strong>: o [[babyliss-curl-secret-lite|BaByliss Curl Secret Lite]] enrola a madeixa sozinho. Vê os outros tipos no <a href="../melhor-modelador-de-cabelo/">guia dos modeladores</a>.</li>
</ul>
<p>Se ela usa calor quase todos os dias, junta um protetor térmico: é o passo que muitas vezes fica esquecido (vê o <a href="../melhor-protetor-termico/">guia do protetor térmico</a>).</p>`
    },
    {
      id: "mimos",
      titulo: "Mimos para o cabelo e para as unhas",
      html: `
<p>Para quem já tem os aparelhos, ou para uma prenda mais pequena com ar de luxo:</p>
<ul>
<li><strong>[[kerastase-elixir-ultime-huile-originale|Kérastase Elixir Ultime]]</strong>: óleo de gama alta, que se usa antes do secador e no fim, para brilho.</li>
<li><strong>[[moroccanoil-treatment-light|Moroccanoil Treatment Light]]</strong>: a versão leve do óleo da Moroccanoil, para cabelo fino ou claro. Vê os outros no <a href="../melhor-oleo-de-cabelo/">guia dos óleos de cabelo</a>.</li>
<li><strong>[[opi-infinite-shine-base-top-coat|OPI Infinite Shine]]</strong>: o top coat de uma marca de salão, para quem pinta as unhas em casa e quer que a cor dure mais. Junta-lhe a base Infinite Shine e uma cor de que tenhas a certeza que ela gosta, ou deixa a cor para ela escolher. Mais no <a href="../verniz-gel-em-casa/">guia do verniz gel em casa</a>.</li>
</ul>`
    },
    {
      id: "pequenas",
      titulo: "Prendas mais pequenas e para o amigo secreto",
      html: `
<p>As escovas e os vernizes são as prendas mais em conta desta lista. Confirma o preço do momento na Amazon.es, sobretudo se o amigo secreto tem um valor combinado.</p>
<ul>
<li><strong>[[tangle-teezer-ultimate-detangler|Tangle Teezer Ultimate Detangler]]</strong>: a escova desembaraçadora que serve com o cabelo seco ou molhado.</li>
<li><strong><a href="../melhor-escova-de-cabelo/#olivia-garden-fingerbrush-care-iconic">Olivia Garden Fingerbrush</a></strong>: javali e nylon, para dar brilho ao cabelo liso. Vê todas no <a href="../melhor-escova-de-cabelo/">guia das escovas</a>.</li>
<li><strong><a href="../verniz-gel-em-casa/#essie-gel-couture-top-coat">Essie Gel Couture top coat</a></strong>: efeito gel sem lâmpada, em dois passos.</li>
<li><strong><a href="../melhor-oleo-de-cabelo/#loreal-elvive-oleo-extraordinario">Óleo Extraordinário da Elvive</a></strong>: um óleo para todos os dias, para o brilho e o frizz.</li>
</ul>`
    },
    {
      id: "mae-namorada",
      titulo: "Para a mãe, para a namorada",
      html: `
<p>Não há uma prenda de mãe e outra de namorada: há a rotina de cada uma. Para a <strong>mãe</strong>, muitas vezes acerta o que torna o dia a dia mais fácil, como uma escova secadora leve (a <a href="../alternativas-dyson-airwrap/#babyliss-smooth-finish-1200">BaByliss Smooth Finish</a> seca e dá forma num só passo) ou um secador mais leve do que o que tem. Para a <strong>namorada</strong>, vale mais o que já a viste usar ou desejar do que uma surpresa às cegas: se fala do Airwrap, o [[shark-flexstyle|Shark FlexStyle]]; se alisa todos os dias, a [[ghd-gold|ghd Gold]]; se não sabes, um mimo como o [[kerastase-elixir-ultime-huile-originale|Elixir Ultime]].</p>`
    },
    {
      id: "a-tempo",
      titulo: "Encomendar a tempo do Natal",
      html: `
<ul>
<li><strong>Vê a data de entrega na página do produto</strong>, no momento em que compras: muda de dia para dia e de produto para produto. Todas as escolhas desta lista são vendidas e enviadas pela própria Amazon.</li>
<li><strong>Confirma as condições de devolução</strong> antes de comprar, para o caso de a prenda não servir.</li>
<li><strong>Se a encomenda segue diretamente para ela</strong>, vê no fim da compra as opções de prenda da Amazon.es (embrulho e mensagem, quando o produto as tem).</li>
</ul>`
    }
  ],
  faq: [
    ["Qual é uma boa prenda de Natal para mulher?", "Uma que entre na rotina dela: um aparelho de cabelo melhor do que o que já usa (secador, prancha, escova secadora) ou um mimo que não compra para si, como um óleo de gama alta. Olha primeiro para o cabelo dela: liso, ondulado ou com caracóis."],
    ["Que prendas de Natal para mulher são mais baratas?", "Nesta lista, as escovas ([[tangle-teezer-ultimate-detangler|Tangle Teezer]], [[olivia-garden-fingerbrush-care-iconic|Olivia Garden]]) e os vernizes efeito gel são as opções mais em conta. Confirma o preço do momento na Amazon.es."],
    ["Que prenda dar a uma mulher de 40 anos?", "A idade diz pouco sobre o que ela usa. Repara na rotina: se seca o cabelo todos os dias, um bom secador; se alisa, uma prancha; se gosta de mimos, um óleo ou um verniz de salão."],
    ["Que prenda de Natal dar à mãe?", "Algo que torne o dia a dia mais fácil e que ela use de facto: uma escova secadora leve, um secador mais leve do que o que tem ou um óleo de cabelo de gama alta."],
    ["E à namorada?", "O que já a viste usar ou desejar: se fala do Dyson Airwrap, o [[shark-flexstyle|Shark FlexStyle]]; se alisa o cabelo, a [[ghd-gold|ghd Gold]]; se não tens a certeza, um mimo como o [[kerastase-elixir-ultime-huile-originale|Kérastase Elixir Ultime]]."],
    ["É boa ideia oferecer beleza se não sei o que ela usa?", "Sim, se escolheres coisas que servem a quase toda a gente, como uma escova desembaraçadora ou um óleo leve. Evita cores de verniz e perfumes, que são muito pessoais."],
    ["A prenda chega antes do Natal?", "Depende do produto e do dia em que encomendas: vê a data de entrega na página da Amazon.es no momento da compra. Todas as escolhas deste guia são vendidas e enviadas pela própria Amazon."]
  ]
};
