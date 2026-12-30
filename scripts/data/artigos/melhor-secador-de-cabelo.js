// Guia: os 7 melhores secadores (de 4 para 7 a 2026-11-30, pedido do utilizador; aprovado a 30/11).
// Procura a 29/11: sugestões Google PT "melhores secadores de cabelo" + "2026 / com difusor / profissional /
// baratos / custo beneficio / deco"; Trends PT 12 meses secador de cabelo 46 (pico em julho); Amazon.es
// "secador de pelo" 14 400 compras/mês nos 12 primeiros (semana da Black Friday).
// Guia: melhor secador de cabelo (2026-11-27).
// Procura (mostrada ao utilizador antes de escrever): Trends PT 12 meses "secador de cabelo" 46 contra
// "máquina de barbear" 10; Amazon.es "secador de pelo" 11 550 comprados/mês nos 12 primeiros.
// Sugestões do Google PT: qual o melhor, qualidade-preço, quantos watts, iónico é bom, com difusor,
// para caracóis, tipo Dyson, alta velocidade, profissional, viagem/mala de mão, deco, estraga o cabelo,
// faz mal secar todos os dias, ar frio, como limpar.
module.exports = {
  slug: "melhor-secador-de-cabelo",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-protetor-termico", "melhor-escova-de-cabelo", "alternativas-dyson-airwrap"],
  tema: "cabelo",
  destaque: true,
  resumo: "Compara potência e acessórios e vê para que cabelo serve cada secador.", // só na homepage // o guia em destaque na homepage
  titulo: "Os 7 melhores secadores de cabelo de 2027: leves, potentes e com difusor",
  description: "Os 7 melhores secadores de cabelo na Amazon.es: leves a partir de 320 g, potentes de 2400 W, com difusor ou de viagem. Para que cabelo serve cada um e como escolher.",
  h1: "Os 7 melhores secadores de cabelo: qual é o certo para ti?",
  migalha: "Secador de cabelo",
  botaoHome: "Ler o guia: os 7 melhores secadores",
  eyebrow: "Guia de compra · Aparelhos",
  lead: "Não há um secador melhor para toda a gente: há o que serve o teu cabelo e a forma como o secas. Escolhemos a dedo sete secadores, um para cada situação, com o que cada um faz bem e onde fica aquém. A seguir, o que olhar (potência, iões, difusor, motor) e as respostas às dúvidas que mais se pesquisam.",
  publicado: "2026-11-27",
  modificado: "2026-12-30", // 30/12: o Taurus Studio Glow 1500 no lugar do Remington D1500, esgotado
  confirmado: "2026-12-30",
  leitura: "10 min",
  capa: {
    src: "imagens/revista/secador-escova-redonda.jpg",
    largura: 1200,
    altura: 675,
    alt: "Cabeleireira a secar o cabelo de uma cliente com secador e escova redonda",
    credito: "Foto: Adam Winger / Unsplash"
  },
  escolhas: [
    "cecotec-bamba-ionicare-5200-aura",
    "remington-ionic-dry-2200",
    "remington-proluxe",
    "remington-professional-one",
    "ghd-helios",
    "cecotec-drynova-3in1",
    "taurus-studio-glow-1500"
  ],
  respostaRapida: [
    ["Queres um para tudo, com difusor", "cecotec-bamba-ionicare-5200-aura"],
    ["Queres o mais simples, com difusor", "remington-ionic-dry-2200"],
    ["Tens cabelo comprido e grosso", "remington-proluxe"],
    ["Tens caracóis e queres afinar o calor", "remington-professional-one"],
    ["Secas liso com escova e queres silêncio", "ghd-helios"],
    ["Queres leve e rápido, \"tipo Dyson\"", "cecotec-drynova-3in1"],
    ["Vais viajar ou levar para o ginásio", "taurus-studio-glow-1500"]
  ],
  // Teste de 2 perguntas (03/12, pedido do utilizador, como no guia do óleo). Cada resposta sai do que o guia já
  // diz: "Compra este se" / "Evita este se", factos da ficha e as secções (difusor, watts, viagem). A primeira
  // regra que bate ganha; o build confirma que as 20 combinações têm resposta.
  quiz: {
    kicker: "Teste rápido · 2 perguntas",
    titulo: "Descobre o teu secador",
    resultado: "A nossa sugestão",
    perguntas: [
      { id: "cabelo", texto: "Como é o teu cabelo?", opcoes: [
        ["curto", "Curto ou fino"],
        ["comprido", "Comprido, grosso ou com muito volume"],
        ["caracois", "Com caracóis ou ondas"],
        ["normal", "Médio, sem nada de especial"]
      ] },
      { id: "quero", texto: "O que procuras num secador?", opcoes: [
        ["rapido", "Secar depressa, sem complicar"],
        ["difusor", "Usar difusor nos caracóis ou ondas"],
        ["escova", "Um brushing liso, com escova redonda"],
        ["leve", "Um secador leve e pequeno"],
        ["viagem", "Um para a mala ou o ginásio"]
      ] }
    ],
    regras: [
      // Viagem: o Studio Glow; com muito cabelo, o aviso do "Evita este se" dele.
      { se: { quero: "viagem", cabelo: "comprido" }, produto: "taurus-studio-glow-1500",
        porque: "Para a mala e o ginásio é este: dobra-se, pesa 320 g segundo a Taurus e tem dupla voltagem para usares fora da Europa. Como secador único para cabelo comprido e grosso fica curto; em casa, o [[remington-proluxe|PROluxe]] faz mais sentido." },
      { se: { quero: "viagem" }, produto: "taurus-studio-glow-1500",
        porque: "Dobra-se, pesa 320 g segundo a Taurus e tem dupla voltagem para usares fora da Europa. Mesmo pequeno, traz difusor e concentrador." },
      // Brushing com escova redonda: o ghd Helios (o "Evita este se" dele é só para quem seca com difusor).
      { se: { quero: "escova" }, produto: "ghd-helios",
        porque: "Ar concentrado para trabalhar madeixa a madeixa com a escova redonda, num secador de marca profissional que a ghd diz ser mais silencioso. É de gama alta: se só precisas do essencial, o [[cecotec-bamba-ionicare-5200-aura|IoniCare 5200]] ou o [[remington-ionic-dry-2200|Ionic Dry 2200]] fazem-no." },
      // Difusor: caracóis → Professional ONE ("o que dá mais opções", secção do difusor); muito cabelo → PROluxe.
      { se: { quero: "difusor", cabelo: "caracois" }, produto: "remington-professional-one",
        porque: "Dois difusores, um para secar com suavidade e outro para definir, e 8 combinações de calor e velocidade para acertares no teu cabelo. Pesa 930 g: se preferes um mais leve, o [[remington-ionic-dry-2200|Ionic Dry 2200]] também traz difusor." },
      { se: { quero: "difusor", cabelo: "comprido" }, produto: "remington-proluxe",
        porque: "O mais potente dos sete (2400 W), com cabo de 3 m e difusor na caixa, além de dois concentradores. É um secador de tamanho de cabeleireiro: fica em casa, não vai na mala." },
      { se: { quero: "difusor" }, produto: "cecotec-bamba-ionicare-5200-aura",
        porque: "Seca depressa, tem ar frio para fixar e traz difusor na caixa: serve nos dias de liso e nos dias de caracóis. Só tem duas velocidades; se queres afinar muito o ar, o [[remington-professional-one|Professional ONE]] dá mais opções." },
      { se: { quero: "leve", cabelo: "comprido" }, produto: "cecotec-drynova-3in1",
        porque: "A Cecotec indica 430 g para a versão Berry. Traz um concentrador para dirigir o ar à madeixa se costumas secar o cabelo com escova." },
      { se: { quero: "leve", cabelo: "caracois" }, produto: "cecotec-drynova-3in1",
        porque: "A versão Berry pesa 430 g segundo a Cecotec e traz difusor. Se usas sempre este acessório, conta também com o peso e o volume que acrescenta na mão." },
      { se: { quero: "leve" }, produto: "cecotec-drynova-3in1",
        porque: "A Cecotec indica 430 g para a versão Berry. Tem quatro ajustes de temperatura e traz uma escova para dar volume à raiz." },
      // Secar depressa: muito cabelo → PROluxe; curto ou fino → Ionic Dry (o PROluxe é "mais do que precisas").
      { se: { cabelo: "comprido" }, produto: "remington-proluxe",
        porque: "Se secar o cabelo te rouba demasiado tempo de manhã, é este: o mais potente dos sete (2400 W), com motor AC e um cabo de 3 m para te mexeres à vontade em frente ao espelho." },
      { se: { cabelo: "curto" }, produto: "remington-ionic-dry-2200",
        porque: "Tem ar frio, difusor e concentrador. Para cabelo curto ou fino, começa pelo ajuste de temperatura mais baixo que te dá o acabamento que procuras." },
      { se: {}, produto: "cecotec-bamba-ionicare-5200-aura",
        porque: "Seca depressa, tem ar frio para fixar o penteado e traz difusor na caixa: serve nos dias de liso e nos dias de caracóis. O secador para quem quer um só, sem complicar." }
    ]
  },
  // Lado a lado (03/12): "Difusor na caixa" sai dos acessórios da ficha; nas outras colunas, um ponto é o nosso
  // A coluna de leveza usa o DryNova Berry e o Studio Glow. Potência da ficha.
  comparar: {
    titulo: "Os sete lado a lado",
    intro: "O que vem na caixa e para que cabelo escolhemos cada secador. Toca no nome para ver a ficha.",
    cabecalho: "Secador",
    colunas: [["difusor", "Difusor na caixa"], ["caracois", "Caracóis e ondas"], ["muito", "Muito cabelo"], ["liso", "Liso com escova"], ["leve", "Leve"]],
    marcas: {
      "cecotec-bamba-ionicare-5200-aura": ["difusor", "caracois"],
      "remington-ionic-dry-2200": ["difusor", "caracois"],
      "remington-proluxe": ["difusor", "muito"],
      "remington-professional-one": ["difusor", "caracois"],
      "ghd-helios": ["liso"],
      "cecotec-drynova-3in1": ["difusor", "leve"],
      "taurus-studio-glow-1500": ["difusor", "leve"]
    },
    medida: { chave: "Potência", unidade: "W", fonte: "Potência da página de cada secador na Amazon.es" },
    nota: "O difusor é o que vem na caixa, segundo a marca; nas outras colunas, um ponto quer dizer que é para isso que o escolhemos. Mais watts não quer dizer secar melhor: o DryNova, de alta velocidade, aposta no ar e não no calor."
  },
  // Secções depois das escolhas. HTML simples; o build acrescenta os ids e o índice.
  seccoes: [
    {
      id: "como-escolher",
      titulo: "Como escolher um secador",
      html: `
<h3>Potência: quantos watts?</h3>
<p>Os watts indicam a potência elétrica do aparelho. Para perceberes como o vais usar, olha também para o fluxo de ar e para os ajustes. Se secas com uma escova redonda, interessa-te um concentrador que dirija o ar à madeixa. Se usas difusor, interessa-te poder baixar a velocidade quando queres manter a forma dos caracóis.</p>
<p>Os watts não contam a história toda. Os secadores de alta velocidade, como o [[cecotec-drynova-3in1|DryNova]] desta lista, têm menos watts (1600 W) e apostam num ar mais rápido em vez de mais quente.</p>
<h3>Iónico: o que faz e o que não faz</h3>
<p>Quase todos os secadores atuais dizem ser "iónicos". As marcas afirmam que os iões negativos reduzem o frizz e dão brilho. Encara-o como um extra que hoje vem quase sempre incluído, não como a razão para escolheres um modelo: a potência, os ajustes e os acessórios pesam mais no dia a dia.</p>
<h3>Temperaturas e o botão de ar frio</h3>
<p>Procura pelo menos <strong>duas velocidades e três temperaturas</strong>. O botão de ar frio serve para acabar: um jato frio no fim ajuda o penteado a fixar. Os seis secadores de casa desta lista têm ar frio.</p>
<h3>Motor AC, DC ou sem escovas</h3>
<ul>
<li><strong>AC</strong>: o motor dos secadores "de cabeleireiro". Potente, mas o secador fica maior. É o caso do [[remington-proluxe|Remington PROluxe]].</li>
<li><strong>DC</strong>: mais compacto e comum nos secadores de casa, como o [[cecotec-bamba-ionicare-5200-aura|Cecotec IoniCare 5200]].</li>
<li><strong>Sem escovas (brushless)</strong>: o motor dos secadores de alta velocidade. Pequeno, rápido e normalmente mais silencioso. É o do DryNova.</li>
</ul>
<p>Mede também a distância da tomada ao espelho. Para secares a nuca e mudares de lado à vontade, o cabo precisa de chegar com alguma folga.</p>`
    },
    {
      // 09/12: secção própria (era um h3 de "Como escolher"); no Search Console, ~110 impressões de "secador leve e potente" e afins.
      id: "leve-e-potente",
      titulo: "Secador leve e potente: compara o peso e os ajustes",
      html: `
<p>Se a meio da secagem já mudas o secador de mão, começa pelo peso. Vê se a ficha inclui o cabo e os acessórios, sobretudo se costumas secar com difusor. Se puderes experimentar o aparelho numa loja, pega nele como quando secas a nuca. Aí percebes se a pega te assenta bem e se chegas aos botões sem trocar de mão.</p>
<ul>
<li><strong>Para usar em casa com acessórios:</strong> o [[cecotec-drynova-3in1|Cecotec DryNova 3in1 Berry]] tem <strong>430 g e 1600 W</strong> segundo a Cecotec. Traz difusor, concentrador e um acessório para dar volume à raiz.</li>
<li><strong>Para guardar numa mala pequena:</strong> o [[taurus-studio-glow-1500|Taurus Studio Glow 1500]] tem <strong>320 g e 1400 W</strong> segundo a Taurus, e a pega dobra-se. A temperatura e a velocidade mudam no mesmo botão. Vale a pena ter isso em conta se gostas de ajustar as duas separadamente.</li>
<li><strong>Para ajustar o calor e a velocidade separadamente:</strong> o [[remington-ionic-dry-2200|Remington Ionic Dry D3198]] tem <strong>2200 W</strong>, três temperaturas e duas velocidades. Se a leveza decidir a compra, confirma o peso na ficha da loja.</li>
</ul>`
    },
    {
      id: "difusor-caracois",
      titulo: "Com difusor: para caracóis e ondas",
      html: `
<p>O difusor é a peça larga, com "dedos", que se encaixa na ponta. Espalha o ar em vez de o concentrar, por isso seca os caracóis sem os desfazer e dá volume na raiz. Seis dos sete secadores desta lista trazem difusor na caixa, incluindo o [[taurus-studio-glow-1500|de viagem]]; o [[ghd-helios|ghd Helios]] não é indicado para secar com difusor. Para caracóis, o [[remington-professional-one|Remington Professional ONE]] é o que dá mais opções: traz dois difusores diferentes.</p>
<p>Para usar: velocidade baixa, temperatura média, e aproxima o difusor da cabeça pousando os caracóis lá dentro em vez de mexeres no cabelo. Termina com ar frio.</p>`
    },
    {
      id: "tipo-dyson",
      titulo: "Secador \"tipo Dyson\": o que estás a comprar",
      html: `
<p>Quando se fala num secador «tipo Dyson», fala-se de um secador de <strong>alta velocidade</strong>, como o Dyson Supersonic: motor pequeno e sem escovas, a rodar muito depressa, que empurra muito ar com menos calor. Hoje há várias marcas com a mesma ideia a preços bem mais baixos, como o [[cecotec-drynova-3in1|Cecotec DryNova]] desta lista.</p>
<p>O que ganhas: um secador mais leve e compacto, normalmente mais silencioso. O que não deves esperar: que seja igual a um Dyson. A comparação é pela tecnologia, não pelo resultado. Se é esta a ideia que te atrai, vê as <a href="../alternativas-secador-dyson/">seis alternativas ao secador Dyson</a>.</p>`
    },
    {
      id: "profissional",
      titulo: "Secador profissional ou de salão: vale a pena em casa?",
      html: `
<p>"Profissional" não é uma categoria oficial: cada marca usa a palavra como quer. Na prática, quer dizer motor AC, mais potência e mais acessórios, como no [[remington-proluxe|Remington PROluxe]], ou ajustes mais finos e um fluxo de ar mais concentrado, como no [[ghd-helios|ghd Helios]]. Vale a pena se tens muito cabelo e o secas quase todos os dias. Se tens cabelo curto, é tamanho e peso de que não precisas.</p>`
    },
    {
      id: "viagem",
      titulo: "Secador de viagem",
      html: `
<p>Procura três coisas: <strong>pega dobrável</strong>, <strong>pouco peso</strong> e <strong>dupla voltagem</strong> se vais sair da Europa (nos Estados Unidos e no Canadá, por exemplo, a corrente é diferente). O [[taurus-studio-glow-1500|Taurus Studio Glow 1500]] tem as três. A voltagem muda-se à mão, num seletor: põe-no na posição certa antes de o ligares à tomada e volta a mudá-lo quando chegares a casa.</p>
<p>Na mala de mão, os secadores com fio podem, regra geral, ir na cabine, mas cada companhia aérea tem as suas regras: confirma antes de voar. Os secadores sem fio, com bateria de lítio, têm regras próprias.</p>`
    },
    {
      id: "deco",
      titulo: "E os testes da DECO?",
      html: `
<p>Muita gente pesquisa "melhor secador DECO". A DECO PROteste testa secadores em laboratório e tem um <a href="https://www.deco.proteste.pt/saude/beleza-cuidados-pele/testes/comparador-secadores-de-cabelo" rel="noopener">comparador de secadores</a> no site, com parte dos resultados só para assinantes. Se queres resultados de laboratório, é lá que os encontras.</p>
<p>Aqui fazemos outra coisa: partimos dos secadores mais vendidos, escolhemos a dedo, lemos o que cada marca publica e dizemos-te, sem rodeios, para quem serve cada um e onde fica aquém.</p>`
    },
    {
      id: "cuidados",
      titulo: "Secar com secador faz mal ao cabelo?",
      html: `
<p>O calor em excesso estraga o cabelo, sobretudo se for muito e todos os dias. Não é razão para deixares o secador, mas para o usares com cabeça:</p>
<ul>
<li>tira o excesso de água com a toalha antes de ligar o secador;</li>
<li>usa a temperatura média e guarda a alta para quando tens pressa;</li>
<li>mantém o secador a um palmo do cabelo e em movimento;</li>
<li>se secas com escova (vê <a href="../melhor-escova-de-cabelo/">que escova escolher</a>) ou usas prancha a seguir, um <a href="../melhor-protetor-termico/">protetor térmico</a> ajuda;</li>
<li>termina com ar frio.</li>
</ul>
<p>Se notas o cabelo a partir ou o couro cabeludo irritado, fala com um cabeleireiro ou um dermatologista.</p>`
    }
  ],
  faq: [
    ["Quantos watts deve ter um bom secador de cabelo?", "Neste guia há modelos de 1400 a 2400 W. Os watts indicam a potência elétrica. Para escolheres, compara também os ajustes de temperatura e velocidade, o acessório que vais usar e o peso que vais segurar."],
    ["Um secador iónico é bom?", "As marcas dizem que os iões reduzem o frizz e dão brilho. Hoje quase todos os secadores são iónicos, por isso conta mais a potência, os ajustes de temperatura e velocidade e os acessórios do que o facto de ser iónico."],
    ["Para que serve o difusor do secador?", "Espalha o ar em vez de o concentrar. Serve para secar caracóis e ondas sem os desfazer e para dar volume na raiz. Usa-se com velocidade baixa e temperatura média."],
    ["Faz mal secar o cabelo com secador todos os dias?", "O calor em excesso estraga o cabelo. Se secas todos os dias, tira primeiro o excesso de água com a toalha, usa a temperatura média, mantém o secador afastado e em movimento e termina com ar frio."],
    ["Posso levar o secador de cabelo na mala de mão?", "Regra geral, os secadores com fio podem ir na cabine, mas cada companhia aérea tem as suas regras: confirma antes de voar. Os secadores sem fio com bateria de lítio têm regras próprias."],
    ["Qual é o secador de cabelo mais vendido?", "Nas pesquisas de secadores da Amazon.es, os dois com mais compras no último mês eram, a 29 de novembro de 2026, o [[remington-ionic-dry-2200|Remington Ionic Dry 2200]] e o [[cecotec-bamba-ionicare-5200-aura|Cecotec IoniCare 5200]], ambos com mais de 3 mil compras."],
    ["Qual é o melhor secador de cabelo qualidade-preço?", "Depende do teu cabelo, mas para o dia a dia o [[cecotec-bamba-ionicare-5200-aura|Cecotec IoniCare 5200]] e o [[remington-ionic-dry-2200|Remington Ionic Dry 2200]] fazem o essencial: boa potência, ar frio e difusor na caixa, sem extras que não vais usar."],
    ["Para que serve o botão de ar frio?", "Para acabar o penteado: um jato de ar frio no fim ajuda a fixar a forma que deste ao cabelo com o calor."],
    ["Como se limpa o filtro do secador?", "Com o secador desligado e frio, tira a grelha de trás (nos modelos em que sai) e limpa o pó e os cabelos. Um filtro sujo faz o secador aquecer mais e secar pior."],
    ["Qual é o secador mais potente?", "Dos sete deste guia, o [[remington-proluxe|Remington PROluxe]], com 2400 W. Mais watts não quer dizer secar melhor: os secadores de alta velocidade, como o [[cecotec-drynova-3in1|DryNova]] (1600 W), apostam num ar mais rápido em vez de mais quente."],
    ["Que secador escolher para cabelo fino?", "Um que te deixe baixar a temperatura. O [[remington-ionic-dry-2200|Remington Ionic Dry 2200]] tem três temperaturas e duas velocidades, ajustadas em separado: começa pela temperatura mais baixa que te dá o acabamento que procuras."]
  ]
};
