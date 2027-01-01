// Guia: retinol (1.º guia do tema pele; aprovado a 2026-11-30). Tema de saúde: cuidado redobrado.
// Procura: Trends PT 12 meses (29/11; secador de cabelo = 46): "retinol" 134 (pico março–abril), "protetor solar rosto"
// 13, "creme hidratante rosto" 9 (a 30/11 o Trends recusou mais pedidos, 429). Amazon.es "retinol" 27 700 compras/mês nos
// 12 primeiros (30/11).
// Sugestões do Google PT: retinol para que serve (na pele, no rosto, e como usar), como usar (no rosto), gravidez (pode
// usar), melhor retinol (do mercado, para iniciantes, pele madura, sensível, oleosa, rugas profundas, coreano, portugal),
// sérum/creme retinol (mercadona, lidl, cerave, the ordinary, la roche-posay b3, celimax, principia), retinol ou retinal,
// retinol e vitamina c (juntos, na mesma rotina), retinol the ordinary (0,2 / 1 / 2, qual o melhor).
// Regra de saúde do site: só factos do fabricante; gravidez, irritação forte, acne ativa → médico/dermatologista.
module.exports = {
  slug: "melhor-retinol",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-protetor-solar-rosto", "melhor-serum-vitamina-c", "melhor-creme-hidratante-rosto"],
  tema: "pele",
  titulo: "Retinol: para que serve, como usar e os 4 melhores de 2027",
  description: "Para que serve o retinol, como começar sem irritar a pele, os cuidados (sol, gravidez) e 4 séruns e cremes de retinol vendidos pela Amazon.es, do iniciante ao experiente.",
  h1: "Retinol: para que serve e qual escolher?",
  migalha: "Retinol",
  botaoHome: "Ler o guia: retinol",
  eyebrow: "Guia de compra · Pele",
  lead: "O retinol é dos ingredientes de pele mais procurados em Portugal, e também dos que mais irritam quando se começa mal. Explicamos para que serve, como o introduzir na rotina sem stress para a pele, os cuidados que não podes saltar e quatro opções, dos 0,2% para começar aos 0,3%, o máximo permitido no rosto na União Europeia.",
  publicado: "2026-11-30",
  modificado: "2026-12-30",
  confirmado: "2026-12-30", // vendedor e stock de todas as escolhas, pela Creators API
  leitura: "8 min",
  capa: {
    src: "imagens/revista/serum-conta-gotas-rosa.jpg",
    largura: 1200,
    altura: 675,
    alt: "Frasco de sérum aberto, com o conta-gotas ao lado, sobre fundo rosa-claro",
    credito: "Foto: Maria Lupan / Unsplash" // https://unsplash.com/photos/BlcA2-o-7IM, licença confirmada a 30/11; cortada para 16:9
  },
  escolhas: [
    "loreal-revitalift-laser-retinol-puro",
    "the-ordinary-retinol-03-emulsao",
    "olay-retinol-24-creme-noite",
    "cerave-serum-retinol"
  ],
  respostaRapida: [
    ["É o teu primeiro retinol", "loreal-revitalift-laser-retinol-puro"],
    ["Queres 0,3%, o máximo permitido no rosto", "the-ordinary-retinol-03-emulsao"],
    ["Preferes um creme de noite a um sérum", "olay-retinol-24-creme-noite"],
    ["Incomodam-te os poros e as marcas de borbulhas", "cerave-serum-retinol"]
  ],
  seccoes: [
    {
      id: "para-que-serve",
      titulo: "Para que serve o retinol",
      html: `
<p>O retinol é uma forma de vitamina A usada em cosmética. As marcas apresentam-no para suavizar linhas finas, uniformizar a textura e o tom da pele e dar luminosidade. Não é instantâneo: as próprias marcas falam em resultados ao fim de semanas a meses de uso regular.</p>
<p>Na pele, o retinol é transformado noutras formas de vitamina A. É por isso que se fala também em <strong>retinal</strong> (outra forma, usada por algumas marcas coreanas) e em <strong>tretinoína</strong> ou ácido retinoico, que já é um <strong>medicamento</strong>: só com receita e acompanhamento médico.</p>
<p><strong>Que concentração procurar?</strong> Na União Europeia, os cosméticos de rosto podem ter, no máximo, <a href="https://eur-lex.europa.eu/eli/reg/2024/996/oj" target="_blank" rel="noopener noreferrer">0,3% de retinol</a>. Os séruns mais fortes que ainda encontras à venda, como os de 0,5% ou 1%, deixam de poder ser vendidos a partir de 1 de maio de 2027.</p>`
    },
    {
      id: "como-usar",
      titulo: "Como começar sem irritar a pele",
      html: `
<ol>
<li><strong>Começa com concentração baixa</strong> (por exemplo 0,2%) e só sobe quando a pele já tolera.</li>
<li><strong>Vai devagar</strong>: duas noites na primeira semana, depois noite sim, noite não, e só depois todas as noites, se a pele aguentar (é o que indica a L'Oréal no [[loreal-revitalift-laser-retinol-puro|Revitalift]]).</li>
<li>Aplica <strong>à noite</strong>, no rosto limpo e seco, em pouca quantidade, longe do contorno dos olhos e dos cantos do nariz e da boca.</li>
<li>Por cima, um <strong>creme hidratante</strong> simples.</li>
<li><strong>De manhã, protetor solar</strong>, todos os dias, mesmo no inverno. A L’Oréal, a The Ordinary e a CeraVe pedem-no nas indicações destes produtos (vê <a href="../melhor-protetor-solar-rosto/">que protetor solar de rosto escolher</a>).</li>
</ol>
<p>No início é comum a pele ficar um pouco seca, vermelha ou a descamar. Se a irritação for forte, não passar em poucos dias ou a pele arder, para e fala com um dermatologista.</p>`
    },
    {
      id: "cuidados",
      titulo: "Gravidez, pele sensível e outros cuidados",
      html: `
<ul>
<li><strong>Gravidez e amamentação</strong>: evita o retinol. A <a href="https://theordinary.com/en-pt/retinol-03-emulsion-100751.html" target="_blank" rel="noopener noreferrer">The Ordinary</a> recomenda evitar qualquer produto com retinoides nestas fases. Se estás a tentar engravidar, ou se já o usaste, fala com o teu médico.</li>
<li><strong>Pele sensível</strong>: começa ainda mais devagar, com concentração baixa, e experimenta primeiro numa zona pequena.</li>
<li><strong>Não mistures retinoides</strong>: usa um produto com retinol de cada vez (é o que recomenda a The Ordinary).</li>
<li><strong>Acne ativa, rosácea, eczema ou medicação para a pele</strong>: fala primeiro com um dermatologista.</li>
</ul>`
    },
    {
      id: "vitamina-c",
      titulo: "Retinol e vitamina C: posso usar os dois?",
      html: `
<p>Muita gente pergunta. Uma forma simples, que evita juntar demasiados ativos de uma vez, é usar a <strong><a href="../melhor-serum-vitamina-c/">vitamina C</a> de manhã</strong> (com protetor solar por cima) e o <strong>retinol à noite</strong>. Se a pele reagir, simplifica: um de cada vez.</p>`
    },
    {
      id: "supermercado-coreano",
      titulo: "E o retinol do Mercadona, do Lidl ou o coreano?",
      html: `
<p>O retinol de supermercado e o "retinol shot" coreano despertam muita curiosidade. Faz sentido experimentar, desde que saibas a concentração e sigas as mesmas regras: começar devagar, à noite, e protetor solar de dia.</p>
<p>Nesta lista ficam só produtos vendidos e enviados pela própria Amazon, com a concentração ou a forma de uso indicadas pela marca. O sérum coreano mais comprado na Amazon.es, por exemplo, é vendido pela loja da marca e não pela Amazon, por isso não entrou.</p>`
    }
  ],
  faq: [
    ["Para que serve o retinol?", "É uma forma de vitamina A usada em cosmética para suavizar linhas finas e melhorar a textura e o tom da pele. Os resultados, segundo as marcas, aparecem ao fim de semanas a meses de uso regular."],
    ["Como se usa o retinol?", "À noite, em pouca quantidade, no rosto limpo e seco, começando com poucas noites por semana e concentração baixa. De manhã, protetor solar sempre."],
    ["Posso usar retinol na gravidez?", "Evita-o. A The Ordinary recomenda evitar qualquer produto com retinoides durante a gravidez e a amamentação. Se estás a tentar engravidar, ou se já o usaste, fala com o teu médico."],
    ["Qual é a concentração máxima de retinol?", "Nos cosméticos de rosto vendidos na União Europeia, 0,3%. Os produtos com mais do que isso deixam de poder ser vendidos a partir de 1 de maio de 2027."],
    ["Qual é o melhor retinol para iniciantes?", "Um de concentração baixa e com instruções claras para começar devagar, como o [[loreal-revitalift-laser-retinol-puro|L'Oréal Revitalift Laser]] com 0,2% de retinol puro."],
    ["Qual é a diferença entre retinol e retinal?", "São duas formas de vitamina A usadas em cosmética. O retinal é usado por algumas marcas, sobretudo coreanas. A tretinoína (ácido retinoico) é diferente: é um medicamento e só se usa com receita médica."],
    ["Posso usar retinol e vitamina C juntos?", "Uma forma simples é vitamina C de manhã, com protetor solar, e retinol à noite. Se a pele reagir, usa um de cada vez."],
    ["É normal a pele ficar vermelha ou a descamar?", "No início é comum alguma secura ou descamação. Se a irritação for forte, não passar em poucos dias ou a pele arder, para e fala com um dermatologista."],
    ["Qual é o retinol mais vendido?", "Nas pesquisas de retinol da Amazon.es, a 30 de novembro de 2026, o mais comprado era um sérum coreano vendido pela loja da marca. Entre os vendidos pela própria Amazon, o mais comprado era o [[loreal-revitalift-laser-retinol-puro|L'Oréal Revitalift Laser Retinol Puro]]."]
  ]
};
