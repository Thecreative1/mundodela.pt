// Guia: melhor protetor térmico (aprovado a 2026-11-30). Capa escolhida pelo utilizador a 30/11 (a 1.ª proposta mostrava laca).
// Procura (radar/2026-11-29-pesquisa-artigos.md): Amazon.es "protector termico pelo" 20 400 compras/mês nos 12
// primeiros (semana da Black Friday); Trends PT "protetor térmico" 4 (secador = 46), pico em setembro.
// Sugestões do Google PT: cabelo portugal, para cabelos finos, kerastase, para cabelo oleoso, profissional,
// para cabelos grisalhos, para cabelos loiros.
// Porquê agora: o guia dos secadores recomenda protetor térmico e a loja ainda não o tem (regra loja ↔ revista).
module.exports = {
  slug: "melhor-protetor-termico",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-secador-de-cabelo", "melhor-prancha-de-cabelo", "melhor-modelador-de-cabelo"],
  tema: "cabelo",
  titulo: "Melhor protetor térmico para o cabelo: qual escolher e como usar",
  description: "Para que serve o protetor térmico, como se usa antes do secador e da prancha e 3 protetores escolhidos a dedo, para cabelo fino, com frizz ou para tudo.",
  h1: "Qual é o melhor protetor térmico para o teu cabelo?",
  migalha: "Protetor térmico",
  botaoHome: "Ler o guia: protetor térmico",
  eyebrow: "Guia de compra · Cuidados",
  lead: "Se usas secador, prancha ou modelador, o protetor térmico é o passo que falta a muita gente. Aqui tens para que serve e o que não faz, como se usa e três protetores escolhidos a dedo, um para cada tipo de cabelo.",
  publicado: "2026-11-30",
  modificado: "2026-12-12",
  leitura: "6 min",
  capa: {
    src: "imagens/revista/cabelo-ondulado-praia.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mulher de costas a passar a mão pelo cabelo louro e ondulado, à beira-mar",
    credito: "Foto: Caspar Camille Rubin / Unsplash" // https://unsplash.com/photos/gjgPq0CNu0M, licença confirmada a 30/11; cortada para 16:9
  },
  escolhas: [
    "revlon-uniqone-all-in-one",
    "ogx-bond-protein-repair-spray",
    "ghd-bodyguard"
  ],
  respostaRapida: [
    ["Queres um só spray que também desembarace", "revlon-uniqone-all-in-one"],
    ["O frizz é o teu maior problema", "ogx-bond-protein-repair-spray"],
    ["Tens cabelo fino e não queres peso", "ghd-bodyguard"]
  ],
  // Teste de 2 perguntas (03/12, pedido do utilizador, como nos outros guias de cabelo). Cada resposta sai do que o
  // guia já diz: "Compra este se" / "Evita este se", o que a marca diz na ficha e a secção "Para cada tipo de
  // cabelo" (fino: spray leve e pouco; oleoso: longe da raiz; frizz: um que condicione; cor: a Revlon diz que
  // protege). A primeira regra que bate ganha; o build confirma que as 15 combinações têm resposta.
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre o teu protetor",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "cabelo", texto: "Como é o teu cabelo?", opcoes: [
        ["fino", "Fino"],
        ["oleoso", "Oleoso"],
        ["seco", "Seco, com frizz ou encaracolado"],
        ["pintado", "Pintado ou loiro"],
        ["normal", "Normal, sem nada de especial"]
      ] },
      { id: "quero", texto: "O que mais te importa?", opcoes: [
        ["leve", "Que não pese no cabelo"],
        ["simples", "Um só frasco que também desembarace"],
        ["frizz", "Menos frizz quando seco"]
      ] }
    ],
    regras: [
      // Que não pese: o ghd Bodyguard ("leve e invisível", segundo a ghd).
      { se: { quero: "leve", cabelo: "seco" }, produto: "ghd-bodyguard",
        porque: "Protege do calor sem pesar: a ghd descreve-o como leve e invisível. Foca-se na proteção: se o frizz é o que mais te incomoda, a OGX diz que o [[ogx-bond-protein-repair-spray|Bond Protein Repair]] também o controla." },
      { se: { quero: "leve", cabelo: "pintado" }, produto: "ghd-bodyguard",
        porque: "Protege do calor sem pesar: a ghd descreve-o como leve e invisível. Se também queres proteger a cor, a Revlon diz que o [[revlon-uniqone-all-in-one|UniqOne]] o faz; como é também condicionador, usa pouco." },
      { se: { quero: "leve" }, produto: "ghd-bodyguard",
        porque: "Protege do calor sem pesar: a ghd descreve-o como leve e invisível. Usa pouco, de meios a pontas; em cabelo oleoso, longe da raiz." },
      // Um só frasco: o Revlon UniqOne (também condicionador: pouco e só nas pontas em cabelo fino ou oleoso).
      { se: { quero: "simples", cabelo: "fino" }, produto: "revlon-uniqone-all-in-one",
        porque: "Protege do calor, amacia e ajuda a desembaraçar, num só spray. Como também é condicionador, em cabelo fino usa pouco e só nas pontas; se mesmo assim pesar, o [[ghd-bodyguard|ghd Bodyguard]] é mais leve." },
      { se: { quero: "simples", cabelo: "oleoso" }, produto: "revlon-uniqone-all-in-one",
        porque: "Protege do calor, amacia e ajuda a desembaraçar, num só spray. Como também é condicionador, em cabelo oleoso usa pouco e só nas pontas, longe da raiz; se mesmo assim pesar, o [[ghd-bodyguard|ghd Bodyguard]] é mais leve." },
      { se: { quero: "simples", cabelo: "pintado" }, produto: "revlon-uniqone-all-in-one",
        porque: "Um só spray que protege do calor, amacia e ajuda a desembaraçar, e a Revlon diz que também protege a cor. Para cuidados de cor mais específicos, pergunta ao teu cabeleireiro." },
      { se: { quero: "simples" }, produto: "revlon-uniqone-all-in-one",
        porque: "Protege do calor, amacia e ajuda a desembaraçar, num spray sem enxaguar. Usa-se no cabelo húmido ou seco, antes do secador ou da prancha, e a Revlon diz que também controla o frizz." },
      // Menos frizz: o OGX Bond Protein Repair (12/12: o Redken One United ficou indisponível); em cabelo fino ou oleoso, o Revlon usado com pouca mão; pintado, o Revlon (cor).
      { se: { quero: "frizz", cabelo: "fino" }, produto: "revlon-uniqone-all-in-one",
        porque: "A Revlon diz que controla o frizz, além de proteger do calor. Como também é condicionador, em cabelo fino usa pouco e só nas pontas. Se o teu cabelo também está seco ou castigado pelo calor, vê o [[ogx-bond-protein-repair-spray|OGX Bond Protein Repair]]." },
      { se: { quero: "frizz", cabelo: "oleoso" }, produto: "revlon-uniqone-all-in-one",
        porque: "A Revlon diz que controla o frizz, além de proteger do calor. Como também é condicionador, em cabelo oleoso usa pouco e só nas pontas, longe da raiz. Se as pontas estão secas ou castigadas pelo calor, vê o [[ogx-bond-protein-repair-spray|OGX Bond Protein Repair]]." },
      { se: { quero: "frizz", cabelo: "pintado" }, produto: "revlon-uniqone-all-in-one",
        porque: "A Revlon diz que controla o frizz e protege a cor, além de proteger do calor, num só spray que também ajuda a desembaraçar." },
      { se: { quero: "frizz" }, produto: "ogx-bond-protein-repair-spray",
        porque: "Para o cabelo que fica rebelde assim que o secas: a OGX diz que protege do calor até 230 °C e controla o frizz, num spray que não se enxagua. Aplica de meios a pontas e segue o rótulo." }
    ]
  },
  // Lado a lado (03/12): um ponto = o que a marca indica na ficha ou o nosso "Compra este se". Sem medida (nem todas as fichas
  // dizem o volume).
  comparar: {
    titulo: "Os três lado a lado",
    intro: "O que indica cada marca e o cabelo para que recomendamos cada protetor. Toca no nome para saberes mais.",
    cabecalho: "Protetor",
    colunas: [["frizz", "Controla o frizz"], ["desembaraca", "Desembaraça"], ["cor", "Protege a cor"], ["seco", "Também no cabelo seco"], ["fino", "Cabelo fino"]],
    marcas: {
      "revlon-uniqone-all-in-one": ["frizz", "desembaraca", "cor", "seco"],
      "ogx-bond-protein-repair-spray": ["frizz"],
      "ghd-bodyguard": ["fino"]
    },
    nota: "O ponto assinala os usos indicados pela marca ou aqueles para que recomendamos cada protetor. Se o aplicas no cabelo húmido ou seco depende de cada um: lê o rótulo do teu."
  },
  seccoes: [
    {
      id: "para-que-serve",
      titulo: "Para que serve (e o que não faz)",
      html: `
<p>O protetor térmico deixa uma camada no cabelo antes do calor do secador, da prancha ou do modelador. As marcas dizem que essa camada reduz os danos do calor e muitas juntam-lhe condicionadores, que ajudam a desembaraçar e a controlar o frizz.</p>
<p>O que não faz: tornar o calor inofensivo. Continua a valer a pena usar a temperatura média, não passar a prancha várias vezes no mesmo sítio e acabar o secador com ar frio. O protetor ajuda; não substitui o cuidado.</p>`
    },
    {
      id: "como-usar",
      titulo: "Como se usa",
      html: `
<ol>
<li>Lava o cabelo e tira o excesso de água com a toalha.</li>
<li>Aplica o protetor de meios a pontas, onde o cabelo é mais antigo e sofre mais. Na raiz raramente faz falta.</li>
<li>Penteia para espalhar por igual.</li>
<li>Seca ou alisa como de costume.</li>
</ol>
<p>Uns usam-se no cabelo húmido (antes do secador), outros também no seco (antes da prancha): lê o rótulo do teu. Se vais secar e depois passar a prancha, segue o que a marca indica sobre voltar a aplicar.</p>`
    },
    {
      id: "por-tipo",
      titulo: "Para cada tipo de cabelo",
      html: `
<h3>Cabelo fino</h3>
<p>Procura sprays leves e usa pouco. Os que também são condicionadores podem deixar o cabelo fino sem volume. Nesta lista, o [[ghd-bodyguard|ghd Bodyguard]] é o que a marca descreve como leve.</p>
<h3>Cabelo oleoso</h3>
<p>Aplica só nas pontas e nos comprimentos, longe da raiz, e em pouca quantidade.</p>
<h3>Cabelo com frizz, seco ou encaracolado</h3>
<p>Aqui faz sentido um protetor que também controle o frizz, como o [[ogx-bond-protein-repair-spray|OGX Bond Protein Repair]].</p>
<h3>Cabelo pintado ou loiro</h3>
<p>Algumas marcas dizem que o produto também protege a cor, como a Revlon no [[revlon-uniqone-all-in-one|UniqOne]]. Para cuidados de cor mais específicos, pergunta ao teu cabeleireiro.</p>`
    },
    {
      id: "formatos",
      titulo: "Spray, creme ou óleo?",
      html: `
<p>O <strong>spray</strong> espalha-se com facilidade e costuma ser o formato mais leve; é o dos três desta lista. Os <strong>cremes</strong> e <strong>leave-in</strong> costumam condicionar mais e podem servir melhor cabelos grossos ou secos. Alguns <strong>óleos</strong> também dizem proteger do calor: confirma no rótulo, porque nem todos o fazem. Um deles é o Elixir Ultime: vê quando usá-lo no guia da <a href="../kerastase-qual-escolher/">Kérastase</a>.</p>`
    }
  ],
  faq: [
    ["Para que serve o protetor térmico?", "Deixa uma camada no cabelo antes do calor do secador, da prancha ou do modelador. As marcas dizem que reduz os danos do calor; muitos também ajudam a desembaraçar e a controlar o frizz."],
    ["O protetor térmico aplica-se no cabelo molhado ou seco?", "Depende do produto: uns são para cabelo húmido, antes do secador, outros também para cabelo seco, antes da prancha. Lê o rótulo do teu."],
    ["O protetor térmico é mesmo preciso?", "Se usas calor com frequência, é um passo simples que ajuda. Não torna o calor inofensivo: continua a usar temperaturas médias e a não insistir no mesmo sítio."],
    ["Qual é o melhor protetor térmico para cabelo fino?", "Um spray leve, usado em pouca quantidade. Nesta lista, o [[ghd-bodyguard|ghd Bodyguard]] é o que a marca descreve como leve e invisível."],
    ["Posso usar protetor térmico no cabelo oleoso?", "Sim, mas só nos comprimentos e nas pontas, longe da raiz, e em pouca quantidade."],
    ["Qual é o protetor térmico mais vendido?", "Nas pesquisas de protetores térmicos da Amazon.es, o mais comprado no último mês era, a 29 de novembro de 2026, o [[revlon-uniqone-all-in-one|Revlon Professional UniqOne]], com mais de 7 mil compras."]
  ]
};
