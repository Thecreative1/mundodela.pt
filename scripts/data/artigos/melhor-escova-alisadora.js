// Guia: escova alisadora (aprovado pelo utilizador a 2026-12-17, "Sim, avança").
// Procura (radar/2026-12-17-oportunidades.md): Trends PT 12 meses "escova alisadora" 3 (secador = 44), 5 anos 6
// (escova secadora = 11); em ascensão "tymo escova alisadora", "a vapor", "de cabelo". Amazon.es "cepillo alisador"
// 5 950 compras/mês nos 12 primeiros (02/12). Sugestões do Google PT: rowenta, lidl silvercrest, qual a melhor deco,
// a vapor, sephora, dyson, philips. Sem página nem produtos antes deste guia.
// Escolhas: as cinco vendidas pela Amazon e em stock a 17/12 (Creators API). Fora: Philips StyleCare BHH880
// (revendedor, envio em 9 a 10 dias), escovas a vapor (marcas pouco conhecidas ou de terceiros).
// Sem ano no título (decisão pendente sobre "de 2026" nos títulos, CLAUDE.md, agenda).
module.exports = {
  slug: "melhor-escova-alisadora",
  relacionados: ["melhor-escova-secadora", "melhor-prancha-de-cabelo", "melhor-protetor-termico"],
  tema: "cabelo",
  titulo: "Escova alisadora: qual a melhor para o teu cabelo",
  description: "Escova alisadora ou prancha? O que faz uma escova alisadora, para que cabelo serve, como escolher a temperatura e as 5 melhores à venda na Amazon.es, da Rowenta à ghd.",
  h1: "Escova alisadora: qual é a melhor para o teu cabelo?",
  migalha: "Escova alisadora",
  botaoHome: "Ler o guia: escova alisadora",
  eyebrow: "Guia de compra · Aparelhos",
  lead: "Alisa enquanto penteia: é essa a promessa de uma escova alisadora, e é por isso que tanta gente a põe ao lado da prancha. O liso sai mais solto, com movimento, e o gesto é o de todos os dias ao espelho. Cinco escovas, uma para cada cabelo, e o que convém saber antes de a ligares.",
  publicado: "2026-12-17",
  modificado: "2026-12-30", // 30/12: Rowenta CF582L e Cecotec iSphere no lugar da CF5820 e da Remington CB7480
  leitura: "7 min",
  capa: {
    src: "imagens/revista/cabelo-liso-perfil.jpg",
    largura: 1200,
    altura: 675,
    alt: "Perfil de uma mulher com cabelo escuro, liso e brilhante, contra um fundo pintado",
    credito: "Foto: Alvin Matthews / Unsplash" // https://unsplash.com/photos/YqzjfL9tMEE, licença Unsplash confirmada a 17/12
  },
  escolhas: [
    "rowenta-power-straight-karl-lagerfeld",
    "cecotec-instantcare-lisse-iontech",
    "cecotec-instantcare-lisse-isphere",
    "ghd-glide-plus",
    "ghd-glide-plus-max"
  ],
  respostaRapida: [
    ["O teu cabelo é encaracolado, grosso ou rebelde", "rowenta-power-straight-karl-lagerfeld"],
    ["O teu cabelo é fino ou pintado e pede pouco calor", "cecotec-instantcare-lisse-iontech"],
    ["Queres uma que se lembre da tua temperatura", "cecotec-instantcare-lisse-isphere"],
    ["Queres ligar e alisar, sem escolher temperaturas", "ghd-glide-plus"],
    ["Tens cabelo comprido e muito", "ghd-glide-plus-max"]
  ],
  seccoes: [
    {
      id: "o-que-e",
      titulo: "Escova alisadora, prancha ou escova secadora?",
      html: `
<p>Os três aparelhos alisam, mas não da mesma maneira, e é aqui que muitas compras correm mal.</p>
<ul>
<li><strong>A escova alisadora</strong> tem cerdas ou púas aquecidas. Usa-se no cabelo <strong>já seco</strong> e passa-se como uma escova normal, da raiz às pontas. O resultado é um liso natural, solto, com algum volume na raiz.</li>
<li><strong>A <a href="../melhor-prancha-de-cabelo/">prancha</a></strong> aperta a madeixa entre duas placas. Costuma dar o liso mais polido, mas pede madeixas finas e mais tempo.</li>
<li><strong>A <a href="../melhor-escova-secadora/">escova secadora</a></strong> sopra ar quente: seca e dá forma ao mesmo tempo, a partir do cabelo húmido. Os aparelhos <a href="../alternativas-dyson-airwrap/">tipo Airwrap</a> também fazem caracóis.</li>
</ul>
<p>Na prática, a escova alisadora serve sobretudo para duas manhãs: a de quem quer domar o frizz e o volume sem ficar com o cabelo colado à cara, e a do segundo dia, quando o brushing de ontem só precisa de um retoque.</p>`
    },
    {
      id: "como-escolher",
      titulo: "Como escolher uma escova alisadora",
      html: `
<h3>A temperatura, primeiro</h3>
<p>Cabelo fino, pintado ou com madeixas alisa com pouco calor; cabelo grosso e encaracolado pede mais. Vale a pena poderes escolher e começares em baixo. A [[cecotec-instantcare-lisse-iontech|Cecotec Lisse IonTech]] tem nove níveis, a partir dos 130 °C; a [[cecotec-instantcare-lisse-isphere|Lisse iSphere]], da mesma marca, tem três (140, 170 e 200 °C) e lembra-se da tua; a [[rowenta-power-straight-karl-lagerfeld|Rowenta Power Straight]] vai dos 160 aos 200 °C. As duas ghd fazem o contrário: trabalham sempre a 185 °C e não há nada para regular, tal como a prancha ghd Gold.</p>
<h3>A largura da cabeça, a seguir</h3>
<p>Quanto mais larga a escova, mais cabelo apanha de cada vez. Em cabelo comprido e abundante, isso conta mais do que qualquer outra característica, porque são menos passagens: é a razão de ser da [[ghd-glide-plus-max|ghd Glide+ Max]], a versão de pala extragrande da [[ghd-glide-plus|ghd Glide+]]. Para cabelo curto ou pelos ombros, uma escova mais pequena chega e manobra-se melhor perto da cara.</p>
<h3>As cerdas e os iões</h3>
<p>Cada marca arruma as cerdas à sua maneira. A Rowenta usa três filas, uma que segura, outra que estica e outra que alisa; a ghd mistura púas de duas alturas, para alisar junto à raiz e desembaraçar ao mesmo tempo. As cinco anunciam iões contra o frizz e a eletricidade estática. São características das marcas; no dia a dia, pesam mais a temperatura e a forma como passas a escova.</p>
<h3>Os pormenores que fazem diferença</h3>
<p>Um <strong>cabo comprido e giratório</strong> deixa-te pentear a parte de trás sem lutar com o fio: o das ghd tem 2,7 metros. Se és de sair a correr, procura uma que se <strong>desligue sozinha</strong>: as ghd fazem-no ao fim de 60 minutos sem uso, e a Cecotec iSphere também se desliga se ficar esquecida. E, se viajas para fora da Europa, confirma a <strong>voltagem</strong> na etiqueta antes de a pôr na mala.</p>`
    },
    {
      id: "como-usar",
      titulo: "Como usar sem estragar o cabelo",
      html: `
<p>Uma escova alisadora aquece como uma prancha, por isso as regras são as mesmas:</p>
<ul>
<li><strong>cabelo bem seco</strong>, a não ser que o manual da tua escova diga o contrário (as ghd são para cabelo seco);</li>
<li>um <a href="../melhor-protetor-termico/">protetor térmico</a> antes de começar;</li>
<li><strong>a temperatura mais baixa</strong> que resulte no teu cabelo: começa em baixo e só sobes se não alisar;</li>
<li><strong>madeixas de uma largura que a escova consiga apanhar</strong>, desembaraçadas antes, e uma passagem lenta da raiz às pontas;</li>
<li>escova sempre <strong>afastada do couro cabeludo</strong> o suficiente para não sentires calor na pele.</li>
</ul>
<p>Se o cabelo começar a ficar áspero ou a partir nas pontas, baixa a temperatura, dá-lhe dias de folga e fala com o teu cabeleireiro.</p>`
    },
    {
      id: "vale-a-pena-ghd",
      titulo: "Vale a pena uma ghd?",
      html: `
<p>Depende de quantas manhãs por semana a vais usar. As duas ghd são de gama alta: trabalham sempre a 185 °C, desligam-se sozinhas, têm garantia de 3 anos, segundo a ghd, e a Max resolve o problema do cabelo comprido e abundante, que noutras escovas pede muitas passagens.</p>
<p>Se a escova vai sair da gaveta de vez em quando, ou se o teu cabelo é fino e prefere menos calor do que os 185 °C, a [[cecotec-instantcare-lisse-iontech|Cecotec IonTech]] faz o essencial e deixa-te escolher. E se o teu cabelo é muito encaracolado, vê primeiro a [[rowenta-power-straight-karl-lagerfeld|Rowenta Power Straight]], que a marca apresenta para cabelos difíceis de alisar.</p>`
    },
    {
      id: "vapor",
      titulo: "E as escovas a vapor?",
      html: `
<p>Estão a aparecer cada vez mais: têm um pequeno depósito de água e soltam vapor enquanto alisam. As marcas dizem que assim o cabelo precisa de menos calor. Na Amazon.es, ainda são quase todas de marcas pouco conhecidas. Se te apetece experimentar uma, vê duas coisas antes: a temperatura mínima e se o depósito é fácil de encher e de limpar.</p>`
    },
    {
      id: "deco",
      titulo: "E os testes da DECO?",
      html: `
<p>A DECO PROteste testa aparelhos de cabelo em laboratório e publica os resultados no site, parte deles só para assinantes. Se queres números de laboratório, é lá que os encontras.</p>
<p>Este guia faz outra coisa: parte das escovas alisadoras que a Amazon.es vende e envia, lê o que cada marca publica e diz-te para que cabelo serve cada uma.</p>`
    }
  ],
  faq: [
    ["Escova alisadora ou prancha: qual é melhor?", "Depende do liso que queres. A prancha costuma dar o liso mais polido; a escova alisadora dá um liso mais natural e solto, com volume na raiz, e usa-se como uma escova. Para retocar o cabelo no segundo dia, a escova costuma chegar."],
    ["A escova alisadora estraga o cabelo?", "Aquece como uma prancha, por isso o calor a mais estraga. Usa-a no cabelo bem seco, com protetor térmico, na temperatura mais baixa que resulte e com uma passagem lenta. E dá ao cabelo dias de folga."],
    ["Posso usar a escova alisadora no cabelo molhado?", "Não, a não ser que o manual da tua escova diga o contrário. A ghd Glide+ e a Glide+ Max são para cabelo seco. Para secar e alisar ao mesmo tempo, o aparelho certo é uma escova secadora."],
    ["Que temperatura devo usar na escova alisadora?", "A mais baixa que alise o teu cabelo. Em cabelo fino ou pintado, começa no nível mais baixo e sobe aos poucos; cabelo grosso e encaracolado costuma pedir os níveis mais altos."],
    ["Escova alisadora ou escova secadora?", "A escova alisadora aquece as cerdas e usa-se no cabelo já seco. A escova secadora sopra ar quente e usa-se no cabelo húmido, para secar e dar forma ao mesmo tempo."],
    ["A escova alisadora funciona em cabelo encaracolado?", "Sim, mas escolhe uma pensada para isso, com temperaturas mais altas e cerdas que seguram bem a madeixa, como a [[rowenta-power-straight-karl-lagerfeld|Rowenta Power Straight]], que a marca apresenta para cabelos difíceis de alisar. Trabalha por secções e desembaraça antes."]
  ]
};
