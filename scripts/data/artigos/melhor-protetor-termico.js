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
  modificado: "2026-11-30",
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
    "redken-one-united",
    "ghd-bodyguard"
  ],
  respostaRapida: [
    ["Queres um só spray que também desembarace", "revlon-uniqone-all-in-one"],
    ["O frizz é o teu maior problema", "redken-one-united"],
    ["Tens cabelo fino e não queres peso", "ghd-bodyguard"]
  ],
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
<p>Aqui faz sentido um protetor que também condicione e discipline, como o [[redken-one-united|Redken One United]].</p>
<h3>Cabelo pintado ou loiro</h3>
<p>Algumas marcas dizem que o produto também protege a cor, como a Revlon no [[revlon-uniqone-all-in-one|UniqOne]]. Para cuidados de cor mais específicos, pergunta ao teu cabeleireiro.</p>`
    },
    {
      id: "formatos",
      titulo: "Spray, creme ou óleo?",
      html: `
<p>O <strong>spray</strong> é o mais fácil de espalhar e o mais leve, e é o formato dos três desta lista. Os <strong>cremes</strong> e <strong>leave-in</strong> condicionam mais e servem melhor cabelos grossos ou secos. Alguns <strong>óleos</strong> também dizem proteger do calor: confirma no rótulo, porque nem todos o fazem.</p>`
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
