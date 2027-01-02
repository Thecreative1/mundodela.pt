// Guia: secador leve e potente (aprovado pelo utilizador a 2027-01-01, «Sim, avança»).
// Procura (Search Console, 03 a 30/12, só Portugal): 54 pesquisas com leve, potente, pequeno, compacto ou silencioso,
// 739 impressões, 0 cliques, posição 21,6, quase todas através do guia do secador: «secador leve» 54, «secadores leves» 53,
// «secador leve e potente» 46, «secador mais potente do mundo» 42, «secador mais leve do mundo» 41, «compacto e potente» 41.
// O Google PT dá 10 sugestões para «secador leve e potente»; as da Taiff e «bivolt» são do Brasil. Nos resultados não
// aparece nenhuma publicação portuguesa: listas brasileiras e lojas.
// Divisão de temas: o secador em geral fica em melhor-secador-de-cabelo.js; os de alta velocidade em
// alternativas-secador-dyson.js. Aqui, só secadores com menos de 500 g, pela pergunta do peso, da potência e do ruído.
// Escolhas: seis vendidas pela Amazon e em stock a 01/01 (Creators API). Fora: Cecotec Power&Go (pequeno, mas 650 g na
// ficha), Rowenta Studio Dry (760 g), Rowenta Ultra Silence (revendedor), GA.MA iQ (pesos e modelos que não batem certo).
// O Taurus Alize Evolution 2200, reprovado pela DECO em 2019, é outro modelo: o guia di-lo na secção da segurança.
// Sem ano no título: não há procura com ele.
module.exports = {
  slug: "secador-leve-e-potente",
  relacionados: ["melhor-secador-de-cabelo", "alternativas-secador-dyson", "melhor-escova-de-cabelo"],
  tema: "cabelo",
  titulo: "Secador leve e potente: 6 com menos de 500 g",
  description: "Seis secadores leves e potentes, de 300 a 450 g: para cabelo fino, muito cabelo, caracóis ou a mala. E como ler o peso, os watts e o ruído de cada um.",
  h1: "Secador leve e potente: seis com menos de 500 g",
  migalha: "Secador leve e potente",
  botaoHome: "Ler o guia: secador leve e potente",
  eyebrow: "Guia de compra · Aparelhos",
  lead: "Braço no ar, cabelo ainda húmido e o secador a pesar cada vez mais. É aí que uns gramas a menos se notam. Estes seis, escolhidos a dedo, ficam abaixo dos 500 g: há um para todos os dias, um para muito cabelo, um mais silencioso e um para a mala. Pelo caminho, ficas a saber ler os números que vêm na caixa.",
  publicado: "2027-01-02",
  modificado: "2027-01-02",
  leitura: "8 min",
  capa: {
    src: "imagens/revista/secador-ao-espelho.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mulher de cabelo escuro e comprido a secar as pontas com um secador, em frente a um espelho iluminado",
    credito: "Foto: Felipe Souza / Unsplash" // https://unsplash.com/photos/sEoh55qmNSA, licença Unsplash confirmada a 01/01; capa escolhida pelo utilizador entre três
  },
  escolhas: [
    "cecotec-drynova-3in1",
    "taurus-alize-2200-lite",
    "bellissima-ceramisonic",
    "parlux-alyon",
    "valera-silent-jet-7500-light",
    "taurus-studio-glow-1500"
  ],
  respostaRapida: [
    ["Queres um para tudo, com difusor", "cecotec-drynova-3in1"],
    ["Queres o essencial, sem pesar", "taurus-alize-2200-lite"],
    ["Queres o mais leve dos seis", "bellissima-ceramisonic"],
    ["Tens muito cabelo e secas com escova", "parlux-alyon"],
    ["Secas o cabelo com a casa a dormir", "valera-silent-jet-7500-light"],
    ["Vais levá-lo na mala", "taurus-studio-glow-1500"]
  ],
  seccoes: [
    {
      id: "gramas-e-watts",
      titulo: "Os seis, em gramas e em watts",
      html: `
<p>Do mais leve para o mais pesado, com o que cada um traz na caixa:</p>
<ul>
<li><strong>[[bellissima-ceramisonic|Bellissima Ceramisonic]]</strong>: 300 g sem o cabo, 1700 W. Concentrador e difusor.</li>
<li><strong>[[taurus-studio-glow-1500|Taurus Studio Glow 1500]]</strong>: 320 g, 1400 W. Concentrador e difusor.</li>
<li><strong>[[taurus-alize-2200-lite|Taurus Alize 2200 Lite]]</strong>: 325 g, 2200 W. Concentrador.</li>
<li><strong>[[cecotec-drynova-3in1|Cecotec DryNova 3in1]]</strong>: 430 g, 1600 W. Concentrador, difusor e escova para a raiz.</li>
<li><strong>[[parlux-alyon|Parlux Alyon]]</strong>: 450 g, 2250 W. Dois concentradores.</li>
<li><strong>[[valera-silent-jet-7500-light|Valera Silent Jet 7500 Light]]</strong>: 450 g sem o cabo, 2000 W. Dois concentradores e difusor.</li>
</ul>
<p>Os pesos são os que as marcas anunciam; o do Parlux vem da ficha do produto na Amazon.es. Repara no Ceramisonic e no Alize: estão separados por 25 gramas e por 500 watts. Parece que o segundo ganha de longe, mas são motores diferentes e os watts não se comparam assim. Já lá vamos.</p>`
    },
    {
      id: "peso",
      titulo: "O peso da caixa e o peso na mão",
      html: `
<p>O Ceramisonic tem 300 g ou 600 g? Os dois números andam por aí. A Bellissima explica o dela: 300 g sem contar o cabo nem os acessórios. Na Amazon.es, a ficha técnica fala em 600 g. A Valera faz o mesmo e escreve «450 g sem cabo».</p>
<p>Muitas vezes, porém, o número aparece sozinho e ficas sem saber o que entrou na balança. Por isso, não escolhas por uma diferença de 20 ou 30 gramas: pode ser só o cabo.</p>
<p>Há três coisas que mudam o que sentes no braço:</p>
<ul>
<li><strong>O cabo.</strong> Um de 3 metros pesa mais do que um de 1,8, mas parte dele fica pousada no lavatório ou no chão.</li>
<li><strong>O acessório.</strong> O difusor põe o peso na ponta, onde custa mais a segurar. Se secas sempre com ele, conta com isso.</li>
<li><strong>O equilíbrio.</strong> Com o motor na pega, o peso fica na palma da mão. Com o motor lá em cima, sente-se mais no pulso.</li>
</ul>
<p>Se puderes pegar num antes de comprar, não fiques pelos dois segundos do costume. Segura-o acima da cabeça durante um minuto: diz-te mais do que qualquer ficha técnica.</p>`
    },
    {
      id: "potencia",
      titulo: "Potente quer dizer o quê?",
      html: `
<p>Os watts dizem quanta eletricidade o secador gasta. Uma parte faz girar o motor e boa parte do resto aquece o ar. Por isso, dois secadores com os mesmos watts podem soprar de maneira muito diferente.</p>
<p>E o número da caixa nem sempre bate certo. Em 2019, a DECO testou 15 secadores e encontrou <a href="https://www.noticiasaominuto.com/pais/1327813/cinco-secadores-de-cabelo-falham-na-seguranca-eletrica-alerta-deco" target="_blank" rel="noopener noreferrer">um que anunciava 2300 W e não chegava aos 1900</a>: menos 18%, quando a norma aceita até 10%.</p>
<h3>Procura também o ar</h3>
<p>Algumas marcas profissionais dizem quanto ar sai do secador, em metros cúbicos por hora. O [[parlux-alyon|Parlux Alyon]] anuncia 84 m³/h e o [[valera-silent-jet-7500-light|Valera]] 66 m³/h. Quando existe, este número responde melhor à pergunta que te interessa: vai secar depressa?</p>
<h3>Dois caminhos para a mesma ideia</h3>
<ul>
<li><strong>Motor convencional</strong>: nos mais fortes desta lista, vai dos 2000 aos 2250 W. Muito calor e muito ar, num formato que já conheces.</li>
<li><strong>Motor digital, de alta velocidade</strong>: anuncia 1600 ou 1700 W e gira muito mais depressa, acima das 100 000 rotações por minuto. Se é este que te atrai, vê também os <a href="../alternativas-secador-dyson/">secadores tipo Dyson</a>.</li>
</ul>`
    },
    {
      id: "silencioso",
      titulo: "Leve, potente e silencioso: o que dizem os decibéis",
      html: `
<p>Às sete da manhã, com a casa ainda a dormir, o barulho conta tanto como o peso. O número a procurar é o dos decibéis, escrito dB ou dB(A). Poucos fazem muita diferença: 10 dB a mais soam a <a href="https://www.nidcd.nih.gov/health/how-loud-too-loud" target="_blank" rel="noopener noreferrer">cerca do dobro do barulho</a>, segundo o instituto norte-americano que estuda a audição.</p>
<p>O [[valera-silent-jet-7500-light|Valera Silent Jet]] anuncia 59 dB(A). O [[bellissima-ceramisonic|Ceramisonic]] tem um modo mais silencioso, segundo a Bellissima. Usa os decibéis para ter uma ideia e desconfia das diferenças pequenas: o resultado muda com a distância a que se mede.</p>
<p>E há um gesto que serve para qualquer secador. Baixa a velocidade e dá-lhe mais uns minutos: com menos ar a sair, há menos barulho.</p>`
    },
    {
      id: "por-cabelo",
      titulo: "Qual escolher para o teu cabelo",
      html: `
<ul>
<li><strong>Fino</strong>: ar a mais só o despenteia. Precisas de uma velocidade baixa e de pouco calor. O [[cecotec-drynova-3in1|DryNova]] tem quatro temperaturas e traz uma escova para levantar a raiz.</li>
<li><strong>Comprido ou grosso</strong>: aqui a potência poupa-te tempo. O [[parlux-alyon|Parlux Alyon]] foi pensado para cabeleireiros e tem um cabo de 3,30 m. Se aceitas um secador maior em troca de mais watts, o [[remington-proluxe|Remington PROluxe]] chega aos 2400 W.</li>
<li><strong>Com caracóis ou ondas</strong>: escolhe um que traga difusor. O DryNova, o [[bellissima-ceramisonic|Ceramisonic]] e o [[valera-silent-jet-7500-light|Valera]] trazem. O Alyon e o Alize vêm só com concentrador.</li>
<li><strong>Curto, ou só para a franja</strong>: o [[taurus-alize-2200-lite|Alize 2200 Lite]] faz o essencial e arruma-se em qualquer gaveta.</li>
<li><strong>Liso, com escova redonda</strong>: um concentrador estreito e <a href="../melhor-escova-de-cabelo/">a escova certa</a>. Se segurar as duas coisas ao mesmo tempo é o que te cansa, uma <a href="../melhor-escova-secadora/">escova secadora</a> deixa-te uma mão livre.</li>
</ul>`
    },
    {
      id: "mala",
      titulo: "Pequeno e potente, para a mala",
      html: `
<p>Para viajar contam três coisas: que dobre, que pese pouco e que aceite a corrente do sítio para onde vais. O [[taurus-studio-glow-1500|Studio Glow 1500]] tem as três: 320 g, pega dobrável e dupla voltagem, que se muda à mão num seletor. Em troca, fica-se pelos 1400 W.</p>
<p>Se só viajas cá dentro, o [[taurus-alize-2200-lite|Alize 2200 Lite]] pesa quase o mesmo e tem mais 800 W. E cuidado com uma confusão comum: pequeno não quer dizer leve. Há secadores de viagem dobráveis que pesam mais do que um de cabeleireiro.</p>`
    },
    {
      id: "sem-cansar",
      titulo: "Secar sem cansar o braço",
      html: `
<p>O secador ajuda, e a ordem por que fazes as coisas também.</p>
<ol>
<li><strong>Tira a água antes.</strong> Aperta o cabelo numa toalha, sem esfregar, e deixa-o enrolado enquanto te vestes. Quanto menos água ficar, menos tempo passas de braço no ar.</li>
<li><strong>Seca primeiro com os dedos.</strong> Cabeça para baixo, secador em baixo, até o cabelo estar quase seco. A escova só entra no fim.</li>
<li><strong>Divide em quatro partes</strong> e prende-as com molas. Começa pela nuca, enquanto o braço está fresco.</li>
<li><strong>Cotovelo junto ao corpo.</strong> Inclina a cabeça para o secador, em vez de levares o secador até ela.</li>
<li><strong>Troca de mão antes de precisares.</strong> Sai torto nos primeiros dias e depois deixas de pensar nisso.</li>
</ol>
<p>Acaba com ar frio, para fixar a forma. Se a seguir vem prancha ou modelador, põe antes um <a href="../melhor-protetor-termico/">protetor térmico</a>.</p>
<p>Se te dói o ombro, o cotovelo ou o pulso sempre que secas o cabelo, ou se a dor não passa, fala com o teu médico. Um secador mais leve dá jeito, mas não trata a causa.</p>`
    },
    {
      id: "seguranca",
      titulo: "Antes de comprar: a segurança",
      html: `
<p>No mesmo teste de 2019, a DECO reprovou cinco dos 15 secadores por questões de segurança elétrica, e havia marcas bem conhecidas entre eles. Um era o Taurus <strong>Alize Evolution 2200</strong>. O desta lista é o <strong>Alize 2200 Lite</strong>, outro modelo, com outra referência. Como os nomes se confundem, confirma o que está escrito na caixa e não compres um Evolution antigo em segunda mão.</p>
<p>Para qualquer secador:</p>
<ul>
<li><strong>Confirma quem vende</strong> e guarda a fatura. É com ela que tratas da garantia.</li>
<li><strong>Não enroles o cabo à volta do secador.</strong> Dobra-o em voltas largas: é na saída do cabo que ele mais sofre.</li>
<li><strong>Limpa o filtro</strong> quando o vires com pó. Tapado, o secador sopra menos e aquece mais.</li>
<li><strong>Cheira a queimado, o cabo aquece ou o quadro dispara?</strong> Desliga-o da tomada e não o voltes a usar.</li>
</ul>`
    }
  ],
  faq: [
    ["Qual é o secador de cabelo mais leve e potente?", "Pelos números que as marcas anunciam, o [[taurus-alize-2200-lite|Taurus Alize 2200 Lite]]: 325 g e 2200 W. Se queres difusor e mais temperaturas, o [[cecotec-drynova-3in1|Cecotec DryNova 3in1]] tem 430 g e um motor de alta velocidade. Para muito cabelo, o [[parlux-alyon|Parlux Alyon]]."],
    ["Qual é o secador mais leve do mundo?", "Não há um registo oficial, e cada marca pesa à sua maneira, com ou sem cabo. Já se anunciam modelos com menos de 300 g. Nesta lista, o mais leve é o [[bellissima-ceramisonic|Bellissima Ceramisonic]], com 300 g sem o cabo, segundo a marca."],
    ["Qual é o secador mais potente?", "Entre os que recomendamos, o [[remington-proluxe|Remington PROluxe]], com 2400 W. Nesta lista, com menos de 500 g, é o [[parlux-alyon|Parlux Alyon]], com 2250 W. Se encontrares 3000 W ou mais num secador pequeno e barato, confirma a marca e quem o vende antes de acreditares no número."],
    ["Um secador leve seca pior?", "Não por ser leve. O que conta é o ar que sai e o acessório que usas. Um secador pequeno pode demorar mais em cabelo muito grosso; num cabelo curto ou fino, dificilmente dás pela diferença."],
    ["1600 W é pouco para um secador?", "Num secador de alta velocidade, não: o [[cecotec-drynova-3in1|DryNova]] tem 1600 W e um motor que passa das 100 000 rotações por minuto. Num secador convencional, 1600 W fazem-se notar se tens muito cabelo."],
    ["Há secadores leves com difusor?", "Sim. Nesta lista trazem difusor o [[cecotec-drynova-3in1|DryNova 3in1]], o [[bellissima-ceramisonic|Ceramisonic]], o [[valera-silent-jet-7500-light|Valera Silent Jet 7500 Light]] e o [[taurus-studio-glow-1500|Studio Glow 1500]]. Conta com o peso do acessório, que fica na ponta do secador."],
    ["Qual é o secador leve mais silencioso?", "O [[valera-silent-jet-7500-light|Valera Silent Jet 7500 Light]] anuncia 59 dB(A) e foi desenhado para isso. Com qualquer outro, baixar a velocidade é a forma mais simples de fazer menos barulho."]
  ]
};
