// Guia: sérum de vitamina C (pedido e escolhido pelo utilizador a 05/12, entre os candidatos de
// radar/2026-12-02-procura-produtos.md). Assina a Helena (pele). Tema de saúde: cuidado redobrado.
// Procura: Amazon.es "serum vitamina c" 20 900 compras/mês nos 12 primeiros (02/12); Garnier 7 mil+ e L'Oréal 600+
// compras no mês passado (05/12). Sugestões do Google PT: para que serve, mercadona, lidl, la roche posay, garnier.
// Escolhas confirmadas na Amazon.es a 05/12: em stock, vendidas e enviadas pela Amazon. Fora: Ziaja C.B3 (a página
// descreve outra fórmula), COSRX e Dr.Althea (cosmética coreana: só no guia próprio), séruns de vendedores terceiros.
// Regra de saúde do site: só factos do fabricante; gravidez, irritação forte, rosácea, acne ativa → médico/dermatologista.
module.exports = {
  slug: "melhor-serum-vitamina-c",
  relacionados: ["melhor-retinol", "melhor-protetor-solar-rosto", "melhor-creme-hidratante-rosto"],
  tema: "pele",
  titulo: "Sérum de vitamina C: para que serve, como usar e os 5 melhores",
  description: "Para que serve a vitamina C no rosto, como a usar de manhã com protetor solar, os cuidados para pele sensível e 5 séruns vendidos pela Amazon.es, das manchas às rugas.",
  h1: "Sérum de vitamina C: para que serve e qual escolher?",
  migalha: "Sérum de vitamina C",
  botaoHome: "Ler o guia: sérum de vitamina C",
  eyebrow: "Guia de compra · Pele",
  lead: "A vitamina C costuma ser o sérum da manhã: dá luz a uma pele baça e ajuda a uniformizar o tom, desde que venha sempre acompanhada de protetor solar. Explicamos para que serve, como a encaixar na rotina sem irritar a pele e cinco séruns escolhidos a dedo, das manchas às rugas.",
  publicado: "2026-12-05",
  modificado: "2026-12-30", // 30/12: ficha nova da La Roche-Posay (a anterior só tinha revendedor), com outros factos da marca
  leitura: "6 min",
  capa: {
    src: "imagens/revista/conta-gotas-serum-amarelo.jpg",
    largura: 1200,
    altura: 675,
    alt: "Conta-gotas de vidro com sérum amarelo, sobre fundo cinzento-claro",
    credito: "Foto: Ajeet Mishad / Unsplash" // https://unsplash.com/photos/4SgNC6PLAAA, Unsplash License vista a 05/12; cortada para 16:9
  },
  escolhas: [
    "garnier-vitamina-c-serum-antimanchas",
    "loreal-serum-12-vitamina-c-pura",
    "la-roche-posay-serum-vitamina-c",
    "cerave-skin-renewing-serum-vitamina-c",
    "babaria-serum-vitamina-c"
  ],
  respostaRapida: [
    ["O que te incomoda são manchas escuras", "garnier-vitamina-c-serum-antimanchas"],
    ["Queres vitamina C pura, para mais luz", "loreal-serum-12-vitamina-c-pura"],
    ["Queres tratar rugas e falta de luz", "la-roche-posay-serum-vitamina-c"],
    ["Já usas CeraVe e queres a mesma marca", "cerave-skin-renewing-serum-vitamina-c"],
    ["Queres experimentar sem gastar muito", "babaria-serum-vitamina-c"]
  ],
  seccoes: [
    {
      id: "para-que-serve",
      titulo: "Para que serve a vitamina C no rosto",
      html: `
<p>Em cosmética, a vitamina C é usada sobretudo como antioxidante e para dar luminosidade: é o ingrediente a que se recorre quando a pele parece cansada, baça ou com o tom pouco uniforme. Várias marcas apresentam-na também para atenuar manchas escuras.</p>
<p>Convém ter expectativas certas. Um sérum de vitamina C não apaga manchas nem rugas de um dia para o outro, e o que cada marca promete vem dos testes dela, não de uma comparação entre produtos. O que faz diferença é a regularidade: um sérum usado todas as manhãs, com protetor solar, rende mais do que um sérum caro usado de vez em quando.</p>`
    },
    {
      id: "como-usar",
      titulo: "Como se usa: de manhã, e sempre com protetor solar",
      html: `
<ol class="m-list-no">
<li><strong>Rosto limpo.</strong> Depois de lavar a cara de manhã, com a pele seca.</li>
<li><strong>Poucas gotas.</strong> A L’Oréal Paris e a La Roche-Posay indicam duas a três, para o rosto e o pescoço. Mais quantidade não quer dizer mais efeito.</li>
<li><strong>Longe dos olhos.</strong> As marcas que dão instruções pedem para evitar o contorno dos olhos; para essa zona há <a href="../melhor-creme-de-olhos/">cremes próprios</a>.</li>
<li><strong>Depois, o creme.</strong> O sérum vai antes do <a href="../melhor-creme-hidratante-rosto/">creme hidratante</a>.</li>
<li><strong>Por fim, o protetor solar.</strong> É o passo que não se salta: quem trata manchas sem proteção solar está a trabalhar contra si própria. Escolhemos seis no <a href="../melhor-protetor-solar-rosto/">guia do protetor solar de rosto</a>.</li>
</ol>`
    },
    {
      id: "pura-ou-derivado",
      titulo: "Vitamina C pura ou derivado?",
      html: `
<p>Nos rótulos vais ver as duas coisas. A "vitamina C pura" (ácido ascórbico) é a forma de que as marcas falam quando indicam uma percentagem, como os 12% do <a href="#loreal-serum-12-vitamina-c-pura">sérum da L'Oréal Paris</a> e do <a href="#la-roche-posay-serum-vitamina-c">da La Roche-Posay</a>. Os derivados são formas diferentes da mesma vitamina, usadas por exemplo no <a href="#garnier-vitamina-c-serum-antimanchas">sérum da Garnier</a>, que a marca apresenta para pele sensível.</p>
<p>Uma concentração mais alta não é automaticamente melhor para ti. Se nunca usaste vitamina C ou a tua pele reage com facilidade, começa por uma fórmula pensada para pele sensível, usa-a algumas manhãs por semana e vai aumentando conforme a pele aceita.</p>`
    },
    {
      id: "cuidados",
      titulo: "Pele sensível, gravidez e outros cuidados",
      estilo: "nota",
      html: `
<ul>
<li><strong>Experimenta primeiro numa zona pequena</strong> (atrás da orelha ou no maxilar) durante uns dias, sobretudo se tens pele sensível.</li>
<li><strong>Ardor, vermelhidão ou comichão fortes</strong> que não passam: para de usar. Se tens rosácea, acne ativa ou a irritação continua, fala com um dermatologista antes de voltar a experimentar.</li>
<li><strong>Ácido salicílico:</strong> o sérum da Garnier e o da La Roche-Posay têm-no na fórmula, segundo as marcas. Se já usas outros esfoliantes ou ácidos, não os juntes todos de uma vez.</li>
<li><strong>Grávida, a tentar engravidar ou a amamentar?</strong> Fala com o teu médico antes de mudar a rotina de pele.</li>
</ul>`
    },
    {
      id: "com-retinol",
      titulo: "Vitamina C e retinol na mesma rotina",
      html: `
<p>Uma forma simples de usar os dois é separá-los: vitamina C de manhã, com protetor solar, e <a href="../melhor-retinol/">retinol</a> à noite. Assim cada um tem o seu momento e é mais fácil perceber qual deles a pele não tolera, se alguma coisa correr mal. Se estás a começar os dois, introduz um de cada vez, com algumas semanas de intervalo.</p>`
    }
  ],
  faq: [
    ["Para que serve o sérum de vitamina C?", "É usado como antioxidante e para dar luminosidade a uma pele baça. Várias marcas apresentam-no também para atenuar manchas escuras, como o [[garnier-vitamina-c-serum-antimanchas|sérum da Garnier]]. O resultado depende de o usares com regularidade e sempre com protetor solar."],
    ["Quando se aplica a vitamina C, de manhã ou à noite?", "Normalmente de manhã, no rosto limpo, antes do creme e do protetor solar. A La Roche-Posay também indica o seu para a manhã; segue sempre o que diz a marca do teu."],
    ["Posso usar vitamina C e retinol?", "Sim, e a forma mais simples é vitamina C de manhã e retinol à noite. Se estás a começar os dois, introduz um de cada vez. Se a pele ficar muito irritada, para e fala com um dermatologista."],
    ["A vitamina C serve para pele sensível?", "Há fórmulas apresentadas para pele sensível, como a da [[garnier-vitamina-c-serum-antimanchas|Garnier]] ou a da [[loreal-serum-12-vitamina-c-pura|L'Oréal Paris]], segundo as marcas. Experimenta primeiro numa zona pequena e começa com poucas manhãs por semana."],
    ["Qual é o sérum de vitamina C mais vendido?", "Na Amazon.es, a 5 de dezembro de 2026, o mais comprado dos que escolhemos era o [[garnier-vitamina-c-serum-antimanchas|sérum anti-manchas da Garnier]], com mais de 7 mil compras no mês anterior."]
  ]
};
