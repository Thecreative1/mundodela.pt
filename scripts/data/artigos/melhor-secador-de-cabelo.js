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
  destaque: true, // o guia em destaque na homepage
  titulo: "Os 7 melhores secadores de cabelo de 2026: qual escolher",
  description: "Os 7 melhores secadores de cabelo à venda na Amazon.es, do mais simples ao de viagem: para que cabelo serve cada um, o que não faz e como escolher (watts, iões, difusor).",
  h1: "Os 7 melhores secadores de cabelo: qual é o certo para ti?",
  migalha: "Secador de cabelo",
  botaoHome: "Ler o guia: os 7 melhores secadores",
  eyebrow: "Guia de compra · Aparelhos",
  lead: "Não há um secador melhor para toda a gente: há o que serve o teu cabelo e a forma como o secas. Escolhemos a dedo sete secadores, um para cada situação, com o que cada um faz bem e onde fica aquém. A seguir, o que olhar (potência, iões, difusor, motor) e as respostas às dúvidas que mais se pesquisam.",
  publicado: "2026-11-27",
  modificado: "2026-11-30",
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
    "remington-secador-viagem-d1500"
  ],
  respostaRapida: [
    ["Queres um para tudo, com difusor", "cecotec-bamba-ionicare-5200-aura"],
    ["Queres o mais simples e leve", "remington-ionic-dry-2200"],
    ["Tens cabelo comprido e grosso", "remington-proluxe"],
    ["Tens caracóis e queres afinar o calor", "remington-professional-one"],
    ["Secas liso com escova e queres silêncio", "ghd-helios"],
    ["Queres leve e rápido, \"tipo Dyson\"", "cecotec-drynova-3in1"],
    ["Vais viajar ou levar para o ginásio", "remington-secador-viagem-d1500"]
  ],
  // Secções depois das escolhas. HTML simples; o build acrescenta os ids e o índice.
  seccoes: [
    {
      id: "como-escolher",
      titulo: "Como escolher um secador",
      html: `
<h3>Potência: quantos watts?</h3>
<p>A potência diz quanto calor o secador consegue produzir. Entre <strong>1800 e 2400 W</strong> está a maioria dos secadores de casa, e é o intervalo que faz sentido para quase toda a gente. Mais watts ajudam quem tem muito cabelo, comprido ou grosso; para cabelo curto ou fino, 1800–2000 W chegam e dão-te mais controlo.</p>
<p>Os watts não contam a história toda. Os secadores de alta velocidade, como o [[cecotec-drynova-3in1|DryNova]] desta lista, têm menos watts (1600 W) e apostam num ar mais rápido em vez de mais quente.</p>
<h3>Iónico: o que faz e o que não faz</h3>
<p>Quase todos os secadores atuais dizem ser "iónicos". As marcas afirmam que os iões negativos reduzem o frizz e dão brilho. Encara-o como um extra que hoje vem quase sempre incluído, não como a razão para escolheres um modelo: a potência, os ajustes e os acessórios pesam mais no dia a dia.</p>
<h3>Temperaturas e o botão de ar frio</h3>
<p>Procura pelo menos <strong>duas velocidades e três temperaturas</strong>. O botão de ar frio serve para acabar: um jato frio no fim ajuda o penteado a fixar. Os sete secadores desta lista têm ar frio.</p>
<h3>Motor AC, DC ou sem escovas</h3>
<ul>
<li><strong>AC</strong>: o motor dos secadores "de cabeleireiro". Potente, mas o secador fica maior. É o caso do [[remington-proluxe|Remington PROluxe]].</li>
<li><strong>DC</strong>: mais compacto e comum nos secadores de casa, como o [[cecotec-bamba-ionicare-5200-aura|Cecotec IoniCare 5200]].</li>
<li><strong>Sem escovas (brushless)</strong>: o motor dos secadores de alta velocidade. Pequeno, rápido e normalmente mais silencioso. É o do DryNova.</li>
</ul>
<h3>Peso, cabo e filtro</h3>
<p>Se secas cabelo comprido, vais segurar o secador vários minutos: o peso conta. Um cabo de <strong>1,8 m</strong> é o mínimo confortável; 3 m (como no PROluxe) dá liberdade numa casa de banho com a tomada longe do espelho. E confirma que a <strong>grelha de trás sai</strong> para limpar o filtro: um filtro cheio de pó faz o secador aquecer mais e secar pior.</p>`
    },
    {
      id: "difusor-caracois",
      titulo: "Com difusor: para caracóis e ondas",
      html: `
<p>O difusor é a peça larga, com "dedos", que se encaixa na ponta. Espalha o ar em vez de o concentrar, por isso seca os caracóis sem os desfazer e dá volume na raiz. Seis dos sete secadores desta lista trazem difusor na caixa (o [[remington-secador-viagem-d1500|de viagem]], um mais pequeno); o [[ghd-helios|ghd Helios]] não é indicado para secar com difusor. Para caracóis, o [[remington-professional-one|Remington Professional ONE]] é o que dá mais opções: traz dois difusores diferentes.</p>
<p>Para usar: velocidade baixa, temperatura média, e aproxima o difusor da cabeça pousando os caracóis lá dentro em vez de mexeres no cabelo. Termina com ar frio.</p>`
    },
    {
      id: "tipo-dyson",
      titulo: "Secador \"tipo Dyson\": o que estás a comprar",
      html: `
<p>O Dyson Supersonic tornou conhecidos os secadores de <strong>alta velocidade</strong>: motor pequeno e sem escovas, a rodar muito depressa, que empurra muito ar com menos calor. Hoje há várias marcas com a mesma ideia a preços bem mais baixos, como o [[cecotec-drynova-3in1|Cecotec DryNova]] desta lista.</p>
<p>O que ganhas: um secador mais leve e compacto, normalmente mais silencioso. O que não deves esperar: que seja igual a um Dyson. A comparação é pela tecnologia, não pelo resultado.</p>`
    },
    {
      id: "profissional",
      titulo: "Secador profissional em casa: vale a pena?",
      html: `
<p>"Profissional" não é uma categoria oficial: cada marca usa a palavra como quer. Na prática, quer dizer motor AC, mais potência e mais acessórios, como no [[remington-proluxe|Remington PROluxe]], ou ajustes mais finos e um fluxo de ar mais concentrado, como no [[ghd-helios|ghd Helios]]. Vale a pena se tens muito cabelo e o secas quase todos os dias. Se tens cabelo curto, é tamanho e peso de que não precisas.</p>`
    },
    {
      id: "viagem",
      titulo: "Secador de viagem",
      html: `
<p>Procura três coisas: <strong>pega dobrável</strong>, <strong>pouco peso</strong> e <strong>dupla voltagem</strong> se vais sair da Europa (nos Estados Unidos e no Canadá, por exemplo, a corrente é diferente). O [[remington-secador-viagem-d1500|Remington D1500]] tem as três.</p>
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
    ["Quantos watts deve ter um bom secador de cabelo?", "Entre 1800 e 2400 W serve para quase toda a gente. Mais watts ajudam em cabelo comprido e grosso; para cabelo curto ou fino, 1800–2000 W chegam. Os secadores de alta velocidade têm menos watts (cerca de 1600 W) porque apostam na velocidade do ar e não no calor."],
    ["Um secador iónico é bom?", "As marcas dizem que os iões reduzem o frizz e dão brilho. Hoje quase todos os secadores são iónicos, por isso conta mais a potência, os ajustes de temperatura e velocidade e os acessórios do que o facto de ser iónico."],
    ["Para que serve o difusor do secador?", "Espalha o ar em vez de o concentrar. Serve para secar caracóis e ondas sem os desfazer e para dar volume na raiz. Usa-se com velocidade baixa e temperatura média."],
    ["Faz mal secar o cabelo com secador todos os dias?", "O calor em excesso estraga o cabelo. Se secas todos os dias, tira primeiro o excesso de água com a toalha, usa a temperatura média, mantém o secador afastado e em movimento e termina com ar frio."],
    ["Posso levar o secador de cabelo na mala de mão?", "Regra geral, os secadores com fio podem ir na cabine, mas cada companhia aérea tem as suas regras: confirma antes de voar. Os secadores sem fio com bateria de lítio têm regras próprias."],
    ["Qual é o secador de cabelo mais vendido?", "Nas pesquisas de secadores da Amazon.es, os dois com mais compras no último mês eram, a 29 de novembro de 2026, o [[remington-ionic-dry-2200|Remington Ionic Dry 2200]] e o [[cecotec-bamba-ionicare-5200-aura|Cecotec IoniCare 5200]], ambos com mais de 3 mil compras."],
    ["Qual é o melhor secador de cabelo qualidade-preço?", "Depende do teu cabelo, mas para o dia a dia o [[cecotec-bamba-ionicare-5200-aura|Cecotec IoniCare 5200]] e o [[remington-ionic-dry-2200|Remington Ionic Dry 2200]] fazem o essencial: boa potência, ar frio e difusor na caixa, sem extras que não vais usar."],
    ["Para que serve o botão de ar frio?", "Para acabar o penteado: um jato de ar frio no fim ajuda a fixar a forma que deste ao cabelo com o calor."],
    ["Como se limpa o filtro do secador?", "Com o secador desligado e frio, tira a grelha de trás (nos modelos em que sai) e limpa o pó e os cabelos. Um filtro sujo faz o secador aquecer mais e secar pior."]
  ]
};
