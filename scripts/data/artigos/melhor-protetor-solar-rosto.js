// Guia: protetor solar de rosto (2.º guia de pele; 2026-12-01, escrito em trabalho autónomo; aprovado pelo utilizador a 2026-12-01).
// Tema de saúde: só SPF, filtros, textura e tipo de pele publicados pela marca; manchas, sinais e acne → dermatologista.
// Procura: Trends PT 12 meses (29/11; secador de cabelo = 46): "protetor solar rosto" 13, pico em março–abril;
// Amazon.es "protector solar facial" 24 000 compras/mês nos 12 primeiros (29/11).
// Sugestões do Google PT (01/12): melhor protetor solar rosto (manchas, antienvelhecimento, com cor, segundo
// dermatologistas, pele oleosa, rosto e corpo); protetor solar rosto (pele oleosa, com cor, la roche posay, mercadona,
// lidl, isdin, continente, garnier, eucerin); protetor solar facial (mercadona, coreano, avene).
// Amazon.es (01/12, compras no último mês): d'alba Waterfull 10 mil+ (vendido pela loja da marca, fora), Neutrogena
// Hydro Boost 6 mil+, CeraVe SPF 50 3 mil+, ISDIN Fusion Water MAGIC 2 mil+, La Roche-Posay UVMune 400 2 mil+,
// Eucerin Oil Control 1 mil+, ISDIN MAGIC Color 1 mil+.
module.exports = {
  slug: "melhor-protetor-solar-rosto",
  // Guias no fim do artigo ("Continua a ler"), por esta ordem.
  relacionados: ["melhor-serum-vitamina-c", "melhor-creme-hidratante-rosto", "melhor-retinol"],
  tema: "pele",
  titulo: "Protetor solar de rosto: como escolher e os 6 melhores de 2027",
  description: "SPF 30 ou 50, UVA, quanto pôr e quando reaplicar, e 6 protetores solares de rosto vendidos pela Amazon.es: hidratantes, para pele oleosa, para a praia e com cor.",
  h1: "Que protetor solar de rosto escolher?",
  migalha: "Protetor solar de rosto",
  eyebrow: "Guia de compra · Pele",
  lead: "O protetor solar é o passo da rotina de pele que mais se salta fora do verão, e o que mais diferença faz. Explicamos o que dizem os rótulos (SPF, UVA, 50+), quanto pôr, quando reaplicar e qual escolher para o teu tipo de pele, com seis protetores, do hidratante de todos os dias ao de praia.",
  publicado: "2026-12-01",
  modificado: "2026-12-12",
  confirmado: "2026-12-30", // vendedor e stock de todas as escolhas, pela Creators API
  leitura: "8 min",
  capa: {
    src: "imagens/revista/creme-rosto-fundo-claro.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mulher sorridente com um pouco de creme na maçã do rosto, sobre fundo claro",
    credito: "Foto: Look Studio / Unsplash" // https://unsplash.com/photos/TQSPgNqeCo8, licença confirmada a 01/12; cortada para 16:9
  },
  escolhas: [
    "neutrogena-hydro-boost-fluido-spf50",
    "cerave-locao-hidratante-rosto-spf50",
    "isdin-fusion-water-magic-spf50",
    "eucerin-oil-control-dry-touch-fps50",
    "la-roche-posay-anthelios-uvmune-400-fluido",
    "isdin-fusion-water-magic-color-spf50"
  ],
  respostaRapida: [
    ["Queres um para todos os dias, que hidrate", "neutrogena-hydro-boost-fluido-spf50"],
    ["Tens pele normal a seca e queres um só creme de manhã", "cerave-locao-hidratante-rosto-spf50"],
    ["Tens pele mista a oleosa", "isdin-fusion-water-magic-spf50"],
    ["Tens pele oleosa e borbulhas", "eucerin-oil-control-dry-touch-fps50"],
    ["Vais para a praia ou fazer desporto", "la-roche-posay-anthelios-uvmune-400-fluido"],
    ["Queres um pouco de cor em vez da base", "isdin-fusion-water-magic-color-spf50"]
  ],
  seccoes: [
    {
      id: "todo-o-ano",
      titulo: "Protetor solar no rosto: só no verão?",
      html: `
<p>Não. A radiação UVA, a que mais tem a ver com o envelhecimento da pele e com as manchas, chega com o céu nublado, no inverno e através dos vidros. É por isso que se aconselha protetor no rosto todos os dias, de manhã, e não só na praia.</p>
<p>Se usas <a href="../melhor-retinol/">retinol</a> ou ácidos, o protetor de dia deixa de ser opcional: várias marcas de retinol pedem-no nas indicações de uso.</p>`
    },
    {
      id: "rotulos",
      titulo: "SPF 30 ou 50? O que dizem os rótulos",
      html: `
<ul>
<li><strong>SPF</strong> (ou FPS) mede sobretudo a proteção contra os raios <strong>UVB</strong>, os que queimam. Na União Europeia, 30 é proteção alta e 50+ é muito alta.</li>
<li><strong>UVA</strong>: procura o símbolo "UVA" dentro de um círculo. Quer dizer que a proteção UVA é, pelo menos, um terço do SPF, como recomenda a União Europeia. Nos protetores coreanos e japoneses, a proteção UVA aparece como <strong>PA</strong> (PA++++ é a mais alta).</li>
<li><strong>Resistente à água</strong>: aguenta um mergulho ou o suor melhor do que os outros, mas também se reaplica depois de sair da água.</li>
</ul>
<p>No dia a dia, um SPF 30 bem aplicado já protege muito. Os seis desta lista são todos SPF 50, para quem prefere margem.</p>`
    },
    {
      id: "quanto",
      titulo: "Quanto pôr e quando reaplicar",
      html: `
<ol>
<li><strong>Põe bastante</strong>: a quantidade usada nos testes é maior do que a maioria das pessoas aplica. Uma referência prática é a regra dos dois dedos: uma linha de protetor ao longo do indicador e do médio, para o rosto e o pescoço.</li>
<li><strong>É o último passo da rotina</strong>: depois do sérum e do creme hidratante, antes da maquilhagem.</li>
<li><strong>Reaplica</strong> se estiveres ao sol: mais ou menos de duas em duas horas, e sempre depois de nadar, suar ou te secares com a toalha.</li>
<li><strong>Não te esqueças</strong> das orelhas, do pescoço e do contorno do cabelo.</li>
</ol>`
    },
    {
      id: "por-pele",
      titulo: "Qual escolher para o teu tipo de pele",
      html: `
<ul>
<li><strong>Seca ou normal</strong>: um protetor que hidrate ([[neutrogena-hydro-boost-fluido-spf50|Neutrogena Hydro Boost]], [[cerave-locao-hidratante-rosto-spf50|CeraVe]]).</li>
<li><strong>Mista ou oleosa</strong>: textura fluida e acabamento mate ([[isdin-fusion-water-magic-spf50|ISDIN Fusion Water MAGIC]]).</li>
<li><strong>Oleosa com borbulhas</strong>: um protetor feito para pele acneica, não comedogénico ([[eucerin-oil-control-dry-touch-fps50|Eucerin Oil Control]]).</li>
<li><strong>Sensível</strong>: prefere os sem perfume e experimenta primeiro numa zona pequena.</li>
<li><strong>Praia, piscina, neve ou desporto</strong>: um resistente à água e ao suor ([[la-roche-posay-anthelios-uvmune-400-fluido|La Roche-Posay Anthelios UVMune 400]], com cor).</li>
<li><strong>Com cor</strong>: dá para trocar a base nos dias mais simples ([[isdin-fusion-water-magic-color-spf50|ISDIN MAGIC Color]]).</li>
</ul>`
    },
    {
      id: "maquilhagem",
      titulo: "Protetor solar e maquilhagem",
      html: `
<p>A base ou o pó com SPF ajudam, mas não substituem o protetor: para ter a proteção do rótulo, terias de pôr muito mais base do que se usa. O mais simples é aplicar o protetor, esperar um ou dois minutos e maquilhar por cima. Para reaplicar durante o dia sem tirar a maquilhagem, há protetores em spray, bruma ou stick.</p>`
    },
    {
      id: "manchas",
      titulo: "Manchas, sinais e acne: quando ir ao dermatologista",
      html: `
<p>O protetor solar ajuda a evitar que as manchas escureçam, mas não as trata. Fala com um dermatologista se tens <strong>melasma</strong> ou manchas que não aclaram, se um <strong>sinal</strong> mudou de tamanho, forma ou cor, ou se tens <strong>acne</strong> inflamada ou estás a fazer tratamento para a pele.</p>`
    },
    {
      id: "supermercado",
      titulo: "E o protetor do Mercadona, do Lidl ou do Continente?",
      html: `
<p>Os protetores de supermercado despertam muito interesse e podem ser uma boa escolha: o que conta é ter SPF 30 ou 50, o símbolo UVA e uma textura que te faça usá-lo todos os dias. Nesta lista ficam só os vendidos e enviados pela própria Amazon, com os dados de cada marca.</p>`
    }
  ],
  faq: [
    ["Qual é o melhor protetor solar de rosto?", "O melhor é o que usas todos os dias. Para todos os dias e hidratar, o [[neutrogena-hydro-boost-fluido-spf50|Neutrogena Hydro Boost]]; para pele oleosa, o [[isdin-fusion-water-magic-spf50|ISDIN Fusion Water MAGIC]] ou o [[eucerin-oil-control-dry-touch-fps50|Eucerin Oil Control]]; para a praia, o [[la-roche-posay-anthelios-uvmune-400-fluido|La Roche-Posay Anthelios UVMune 400]]."],
    ["Preciso de protetor solar no inverno?", "Sim, no rosto. A radiação UVA chega com o céu nublado e através dos vidros, por isso aconselha-se protetor todas as manhãs, durante o ano inteiro."],
    ["É melhor SPF 30 ou SPF 50?", "Ambos protegem muito quando bem aplicados. O SPF 50 dá mais margem, sobretudo para quem fica muito tempo ao sol, tem pele clara ou usa retinol ou ácidos."],
    ["Qual é o melhor protetor solar para pele oleosa?", "Um de textura fluida e acabamento mate, como o [[isdin-fusion-water-magic-spf50|ISDIN Fusion Water MAGIC]], ou, se tens borbulhas, um feito para pele acneica, como o [[eucerin-oil-control-dry-touch-fps50|Eucerin Oil Control Dry Touch]]."],
    ["O protetor solar com cor protege?", "Sim, se tiver SPF e proteção UVA no rótulo, como o [[isdin-fusion-water-magic-color-spf50|ISDIN Fusion Water MAGIC Color]], que é SPF 50. A cor é um extra: a proteção vem dos filtros."],
    ["O protetor solar vai antes ou depois do creme hidratante?", "Depois. É o último passo da rotina de pele, antes da maquilhagem."],
    ["De quanto em quanto tempo devo reaplicar?", "Se estiveres ao sol, mais ou menos de duas em duas horas, e sempre depois de nadar, suar ou te secares com a toalha."],
    ["Qual é o protetor solar de rosto mais vendido?", "Nas pesquisas de protetor solar facial da Amazon.es, a 1 de dezembro de 2026, o mais comprado era um protetor coreano vendido pela loja da marca. Entre os vendidos pela própria Amazon, o mais comprado era o Neutrogena Hydro Boost Fluido Hidratante SPF 50, da mesma gama do [[neutrogena-hydro-boost-fluido-spf50|Aqua Fluid]] desta lista."]
  ]
};
