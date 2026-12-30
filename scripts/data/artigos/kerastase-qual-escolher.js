// Guia: Kérastase, qual escolher (aprovado pelo utilizador a 2026-12-30, "Publica e faz Kérastase").
// Procura (radar/2026-12-30-expansao-2.md): Trends PT 12 meses "kerastase" 213 (secador de cabelo = 45), a subir e 7,7
// vezes o "olaplex". Sugestões do Google PT: kerastase qual escolher / qual linha escolher / qual o melhor; para cabelo
// seco, fino, oleoso, pintado, com caracóis, loiro; máscara, óleo, sérum; vale a pena; ou loreal profissional / redken;
// première e chronologiste como usar; de que país.
// Escolhas: vendidas pela Amazon e em stock a 30/12 (Creators API). Fora: Blonde Guard B0GKPW6ZGB (a ficha da Amazon
// descreve um champô de outra linha), Masque Ultra-Violet e Masque Densité (só revendedores), champôs (a loja não tem
// essa categoria) e o sérum Genesis (antiqueda: regra de saúde, só na secção "queda-caspa", sem cartão).
// Fontes: páginas das linhas e dos produtos em https://www.kerastase.pt/produtos/ (lidas a 30/12). A marca diz que a
// Masque Beurre Haute Nutrition não tem parabenos nem silicone, mas a lista de ingredientes tem methylparaben e
// amodimethicone: não repetir. Grupo L'Oréal: https://www.loreal.com/en/our-global-brands-portfolio/.
module.exports = {
  slug: "kerastase-qual-escolher",
  relacionados: ["melhor-mascara-de-cabelo", "olaplex-como-usar", "melhor-protetor-termico"],
  tema: "cabelo",
  titulo: "Kérastase: qual escolher para cabelo seco, pintado ou com caracóis",
  description: "Que linha Kérastase escolher para cabelo seco, pintado, fino, com caracóis, frizz ou danificado, qual é a melhor máscara e quando usar o óleo ou o sérum.",
  h1: "Kérastase: qual escolher para o teu cabelo",
  migalha: "Kérastase",
  botaoHome: "Ler o guia: Kérastase, qual escolher",
  eyebrow: "Guia de compra · Cuidados",
  lead: "Na Kérastase, o champô chama-se «bain», o condicionador é «fondant» e os nomes das linhas não explicam para que servem. Mas há uma linha para cada tipo de cabelo, e é por aí que se escolhe. Vê qual é a tua e conhece sete produtos escolhidos a dedo: quatro máscaras, dois óleos e um sérum de noite.",
  publicado: "2026-12-30",
  modificado: "2026-12-30",
  leitura: "8 min",
  capa: {
    src: "imagens/revista/caracois-tons-quentes.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mulher de olhos fechados, com o cabelo comprido e muito encaracolado solto, em fundo bege",
    credito: "Foto: Rosa Rafael / Unsplash" // https://unsplash.com/photos/acJTuAzH9RQ, licença Unsplash confirmada a 30/12; capa escolhida pelo utilizador entre três
  },
  escolhas: [
    "kerastase-nutritive-masquintense",
    "kerastase-chroma-absolu-mascara",
    "kerastase-curl-manifesto-mascara",
    "kerastase-resistance-therapiste-mascara",
    "kerastase-elixir-ultime-huile-originale",
    "kerastase-gloss-absolu-glaze-drops",
    "kerastase-8h-magic-night-serum"
  ],
  respostaRapida: [
    ["Tens o cabelo muito seco, fino a médio", "kerastase-nutritive-masquintense"],
    ["Pintas o cabelo e tens o fio médio ou grosso", "kerastase-chroma-absolu-mascara"],
    ["Tens caracóis apertados ou cabelo crespo", "kerastase-curl-manifesto-mascara"],
    ["Tens o cabelo muito danificado por descolorações ou alisamentos", "kerastase-resistance-therapiste-mascara"],
    ["Queres um óleo para brilho e para antes do secador", "kerastase-elixir-ultime-huile-originale"],
    ["Tens cabelo comprido com frizz e não queres peso", "kerastase-gloss-absolu-glaze-drops"],
    ["Queres cuidar do cabelo seco enquanto dormes", "kerastase-8h-magic-night-serum"]
  ],
  seccoes: [
    {
      id: "linhas",
      titulo: "Que linha Kérastase é para o teu cabelo?",
      html: `
<p>Começa pelo que mais te incomoda no cabelo e só depois olha para o nome do frasco. As indicações são da própria marca:</p>
<ul>
<li><strong>Seco ou muito seco: Nutritive.</strong> O champô Bain Satin é para cabelo seco e o Bain Satin Riche para cabelo muito seco. A máscara é a [[kerastase-nutritive-masquintense|Masquintense]].</li>
<li><strong>Pintado: Chroma Absolu.</strong> O champô Bain Chroma Respect é para fios finos a médios; o Bain Riche Chroma Respect, para médios a grossos.</li>
<li><strong>Loiro, descolorado ou com madeixas: Blond Absolu.</strong> O Bain Lumière hidrata e o Bain Ultra-Violet é o champô roxo, para os tons amarelados.</li>
<li><strong>Com caracóis: Curl Manifesto.</strong> O champô é o Bain Hydratation Douceur.</li>
<li><strong>Comprido e com frizz: Gloss Absolu.</strong> O champô é o Bain Hydra-Glaze.</li>
<li><strong>Danificado: Résistance ou Première.</strong> Explicamos a diferença <a href="#danificado">mais abaixo</a>.</li>
<li><strong>Fino e sem volume: Volumifique</strong>, para levantar a raiz, <strong>ou Densifique</strong>, para dar corpo a um cabelo que perdeu densidade.</li>
<li><strong>Raiz oleosa e pontas secas: Spécifique</strong>, com o champô Bain Divalent.</li>
<li><strong>Rebelde e difícil de assentar: Discipline.</strong> O Bain Oléo-Relax é para cabelo volumoso e indisciplinado.</li>
<li><strong>Baço: Elixir Ultime</strong>, a linha do óleo dourado.</li>
</ul>
<p>Estás entre duas? A marca tem um <a href="https://www.kerastase.pt/diagnostico-do-seu-cabelo/" target="_blank" rel="noopener noreferrer">diagnóstico online</a>, e nos salões Kérastase fazem-no contigo.</p>`,
      destaque: "Escolhe primeiro pelo teu cabelo e só depois pelo nome do frasco."
    },
    {
      id: "nomes",
      titulo: "Bain, fondant, masque: o que quer dizer cada nome",
      html: `
<p>Os nomes estão em francês, e saber cinco palavras evita trazer para casa o frasco errado:</p>
<ul>
<li><strong>Bain:</strong> champô.</li>
<li><strong>Fondant:</strong> condicionador.</li>
<li><strong>Masque:</strong> máscara.</li>
<li><strong>Huile:</strong> óleo.</li>
<li><strong>Thermique:</strong> cuidado para usar antes do secador ou da prancha.</li>
</ul>
<p>Repara também no «riche». É a versão mais nutritiva do mesmo champô: na Nutritive, para cabelo muito seco; na Chroma Absolu, para fios médios a grossos.</p>`
    },
    {
      id: "mascara",
      titulo: "Qual é a melhor máscara Kérastase?",
      html: `
<p>A que foi feita para o teu problema. Entre estas quatro, a diferença é clara:</p>
<ul>
<li><strong>[[kerastase-nutritive-masquintense|Masquintense]]</strong>: secura, em cabelo fino a médio.</li>
<li><strong>[[kerastase-chroma-absolu-mascara|Masque Chroma Filler]]</strong>: cabelo pintado, sobretudo de fio médio a grosso.</li>
<li><strong>[[kerastase-curl-manifesto-mascara|Masque Beurre Haute Nutrition]]</strong>: caracóis apertados e cabelo crespo.</li>
<li><strong>[[kerastase-resistance-therapiste-mascara|Masque Thérapiste]]</strong>: cabelo muito danificado por processos químicos.</li>
</ul>
<p>Se tens o cabelo pintado e fino, olha antes para o condicionador da mesma linha, o Fondant Cica Chroma, que a marca indica para fios finos a médios.</p>
<h3>Como usar a máscara</h3>
<ol>
<li><strong>Lava</strong> o cabelo e tira a água com a toalha. A de caracóis aplica-se ainda molhado.</li>
<li><strong>Espalha nos comprimentos e nas pontas</strong> e massaja.</li>
<li><strong>Espera o tempo certo:</strong> 3 a 5 minutos na Masquintense, 5 na Chroma Filler e na Thérapiste. Na de caracóis, 5 minutos para uma nutrição leve ou 30 para uma reparação profunda.</li>
<li><strong>Junta um pouco de água</strong>, massaja outra vez e enxagua bem.</li>
</ol>`
    },
    {
      id: "oleo-ou-serum",
      titulo: "Óleo ou sérum: qual te faz falta?",
      html: `
<ul>
<li><strong>Usas secador ou prancha?</strong> O [[kerastase-elixir-ultime-huile-originale|Elixir Ultime]]. A Kérastase apresenta-o como protetor térmico para todos os tipos de cabelo. Uma ou duas gotas chegam, antes de secar ou no fim, para o brilho.</li>
<li><strong>Tens cabelo comprido, com frizz, que fica pesado com qualquer óleo?</strong> O [[kerastase-gloss-absolu-glaze-drops|Glaze Drops]], mais leve e com conta-gotas.</li>
<li><strong>O cabelo está seco e não te apetece esperar no duche?</strong> O [[kerastase-8h-magic-night-serum|8H Magic Night]] põe-se antes de dormir e não se enxagua.</li>
</ul>
<p>Se usas calor todos os dias, vê também os sprays, que se espalham com facilidade pelo cabelo todo. Tens três no guia do <a href="../melhor-protetor-termico/">protetor térmico</a>.</p>`
    },
    {
      id: "danificado",
      titulo: "Cabelo danificado: Résistance ou Première?",
      html: `
<p>As duas são para cabelo danificado, mas partem de ideias diferentes.</p>
<p>A <strong>Résistance</strong> trata do cabelo enfraquecido pela química e por agressões mecânicas, como escovar com força, e divide-se por gravidade. Force Architecte é para cabelo danificado; Thérapiste, para o que já passou por demasiados processos químicos.</p>
<p>A <strong>Première</strong> trabalha o cálcio. Segundo a Kérastase, o cabelo danificado absorve-o em excesso e fica mais fraco, por isso esta linha retira-o ao mesmo tempo que repara. A máscara, a Masque Filler Réparateur, fica 3 a 5 minutos e usa-se duas vezes por semana.</p>
<p>Não precisas das duas. Se sabes que o problema foi uma descoloração ou um alisamento, a [[kerastase-resistance-therapiste-mascara|Thérapiste]] é a resposta mais direta.</p>`
    },
    {
      id: "queda-caspa",
      titulo: "Queda de cabelo e caspa: Genesis e Symbiose",
      html: `
<p>A <strong>Genesis</strong> é a linha antiqueda. Antes de a comprares, repara numa diferença que a própria marca faz: há cabelo que cai da raiz e há cabelo que parte a meio do fio. Os champôs Genesis servem para reduzir a queda <strong>causada pela quebra</strong>. O sérum aplica-se todos os dias no couro cabeludo, durante seis semanas.</p>
<p>Perder entre 50 e 100 cabelos por dia é normal, lembra o <a href="https://www.nhs.uk/symptoms/hair-loss/" target="_blank" rel="noopener noreferrer">serviço de saúde britânico</a>. Se te cai mais do que o costume, se tens falhas ou se começou de repente, fala com o teu médico ou com um dermatologista antes de gastares dinheiro num sérum: o stress, uma doença, a perda de peso ou a falta de ferro também fazem cair o cabelo.</p>
<p>A <strong>Symbiose</strong> é a linha para a caspa. Se é esse o teu caso, vê primeiro o guia do <a href="../champo-anticaspa/">champô anticaspa</a>, com opções para o dia a dia. Caspa que não passa ou couro cabeludo ferido também é assunto para o médico.</p>`
    },
    {
      id: "vale-a-pena",
      titulo: "A Kérastase vale a pena?",
      html: `
<p>É uma marca de salão, de gama alta, e faz mais sentido quando tens um problema concreto para resolver: descolorações, caracóis secos, cor que perde o brilho. Não precisas da linha inteira. Começa por um só produto, a máscara ou o óleo, e vê como o teu cabelo reage antes de comprares o resto.</p>
<p>Se o teu cabelo anda só um pouco seco, uma máscara mais simples faz o essencial. No guia da <a href="../melhor-mascara-de-cabelo/">máscara de cabelo</a> tens a [[pantene-repara-protege-mascara|Pantene]] e a [[ziaja-mascara-cabelo-proteinas-leite|Ziaja]], para gastares menos.</p>
<h3>Kérastase ou Olaplex?</h3>
<p>A Olaplex tem uma ideia só: reparar as ligações que se partem dentro do fio, com produtos numerados. A Kérastase escolhe-se pelo tipo de cabelo e dá-te mais opções para nutrir, dar brilho ou cuidar dos caracóis. Se pintas ou descoloras e queres um único tratamento de reparação, começa pelo guia do <a href="../olaplex-como-usar/">Olaplex</a>.</p>`
    },
    {
      id: "salao",
      titulo: "Pergunta ao teu cabeleireiro",
      html: `
<p>Quem te vê o cabelo molhado e seco sabe coisas que uma caixa não diz. Os cabeleireiros Kérastase fazem o diagnóstico e também vendem os produtos, segundo a marca. Na próxima ida, pergunta se o teu fio é fino, médio ou grosso: é o que separa vários dos frascos desta página.</p>
<p>Ainda não tens um salão de confiança? Procura na tua cidade no nosso <a href="../../cabeleireiros/">diretório de cabeleireiros</a>.</p>`
    }
  ],
  faq: [
    ["Qual é a melhor linha da Kérastase?", "Não há uma melhor para todas: escolhe-se pelo cabelo. Nutritive para cabelo seco, Chroma Absolu para pintado, Blond Absolu para loiro, Curl Manifesto para caracóis, Gloss Absolu para o frizz em cabelo comprido e Résistance ou Première para cabelo danificado."],
    ["Qual é a melhor máscara Kérastase para cabelo seco?", "A [[kerastase-nutritive-masquintense|Masquintense]], da linha Nutritive. A marca indica-a para cabelo muito seco, fino a médio. Fica 3 a 5 minutos depois do champô e enxagua-se."],
    ["Qual é o melhor óleo da Kérastase?", "O [[kerastase-elixir-ultime-huile-originale|Elixir Ultime]] é o mais versátil: serve todos os tipos de cabelo e pode ser usado antes do secador ou no fim. Se tens cabelo comprido com frizz e queres algo mais leve, escolhe o [[kerastase-gloss-absolu-glaze-drops|Glaze Drops]]."],
    ["Que Kérastase usar em cabelo pintado?", "A linha Chroma Absolu. A máscara [[kerastase-chroma-absolu-mascara|Chroma Filler]] é indicada sobretudo para fio médio a grosso. Se tens madeixas ou o cabelo descolorado, vê também a Blond Absolu."],
    ["Que Kérastase usar em cabelo fino?", "Depende do que queres. Para volume, a Volumifique; para dar corpo, a Densifique. Se além de fino está muito seco, a [[kerastase-nutritive-masquintense|Masquintense]] é indicada para fio fino a médio."],
    ["Que Kérastase usar em cabelo oleoso?", "Se tens a raiz oleosa e as pontas secas, o champô Bain Divalent, da linha Spécifique. Segundo a Kérastase, pode ser usado todos os dias. Deixa as máscaras e os óleos só para os comprimentos e as pontas."],
    ["De que país é a Kérastase?", "É uma marca francesa, com sede em Paris, e faz parte do grupo L'Oréal, tal como a L'Oréal Professionnel."]
  ]
};
