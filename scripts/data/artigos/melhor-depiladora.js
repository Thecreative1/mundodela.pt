// Guia: depiladoras (aprovado pelo utilizador a 2026-12-30, "Guia das depiladoras"; capa e publicação no mesmo dia).
// Procura (30/12): Trends PT 12 meses "depiladora" 19 (secador de cabelo = 45), com 32 no início do verão e em
// agosto–setembro; "philips lumea" 3; "depiladora luz pulsada" e "depiladora facial" 0 na mesma escala. Sugestões do
// Google PT: depiladora (luz pulsada, elétrica, facial, philips, braun, a laser), melhor depiladora (luz pulsada, de
// arranque, feminina, facial), luz pulsada em casa funciona / ou laser / quantas sessões / pelos brancos / gravidez,
// pelos encravados, como usar depiladora, sem dor, lidl. Por isso um só guia para os três tipos.
// Escolhas: as oito vendidas pela Amazon e em stock a 30/12 (Creators API). Fora: Braun FS1005 (corta, como a
// BRR454), Philips 8000 BRE709, Braun 7-441 e 9-130, Cecotec Depil-action, Lumea 8000 e 7000, e as marcas vendidas
// por terceiros (21J, Haarlosy, URAQT).
// Regra de saúde do site: só factos do fabricante e de fontes médicas; gravidez, medicamentos, sinais e pelo que
// aparece de repente → médico ou dermatologista. Nada que crie insegurança com o corpo (EDITORIAL.md, secção 9).
// Sem ano no título: a única sugestão com o ano é "melhor depiladora luz pulsada 2025".
module.exports = {
  slug: "melhor-depiladora",
  relacionados: ["creme-de-corpo", "melhor-protetor-solar-rosto", "melhor-retinol"],
  tema: "pele",
  titulo: "Melhor depiladora: de arranque, luz pulsada ou facial?",
  description: "Qual é a melhor depiladora para ti? As diferenças entre arranque, luz pulsada e facial, oito escolhas da Braun, Philips e Cecotec e como as usar em casa.",
  h1: "Qual é a melhor depiladora para ti?",
  migalha: "Depiladora",
  botaoHome: "Ler o guia: depiladora",
  eyebrow: "Guia de compra · Pele",
  lead: "Nas lojas, chama-se depiladora a três aparelhos que fazem coisas diferentes: um arranca, outro corta, outro usa luz. Escolhe primeiro o gesto e só depois a marca. Aqui tens oito, escolhidas a dedo: três para arrancar, três de luz pulsada e duas pequenas para o rosto.",
  publicado: "2026-12-30",
  modificado: "2026-12-30",
  leitura: "9 min",
  capa: {
    src: "imagens/revista/banho-tranquilo.jpg",
    largura: 1200,
    altura: 675,
    alt: "Mulher de olhos fechados numa banheira de pedra escura, com uma perna esticada junto à torneira",
    credito: "Foto: bruce mars / Unsplash" // https://unsplash.com/photos/Q_iJuyRdy4c, licença Unsplash confirmada a 30/12; capa escolhida pelo utilizador entre três
  },
  escolhas: [
    "braun-silk-epil-7",
    "philips-depiladora-2000",
    "braun-silk-epil-9",
    "braun-silk-expert-pro-5",
    "philips-lumea-9000",
    "cecotec-ipl-quartz",
    "philips-facial-5000",
    "braun-facespa-851"
  ],
  respostaRapida: [
    ["Queres arrancar em casa ou no duche", "braun-silk-epil-7"],
    ["É a tua primeira e só para as pernas", "philips-depiladora-2000"],
    ["Queres arrancar, rapar e aparar com a mesma", "braun-silk-epil-9"],
    ["Queres luz pulsada que se ajuste sozinha", "braun-silk-expert-pro-5"],
    ["Queres luz pulsada sem fio, com cabeça para cada zona", "philips-lumea-9000"],
    ["Queres experimentar a luz pulsada, sem extras", "cecotec-ipl-quartz"],
    ["Rosto: cortar, sem puxar", "philips-facial-5000"],
    ["Rosto: arrancar, para durar mais", "braun-facespa-851"]
  ],
  seccoes: [
    {
      id: "tres-tipos",
      titulo: "Arranca, corta ou usa luz?",
      html: `
<p>É a pergunta que decide tudo, e a caixa nem sempre a responde.</p>
<ul>
<li><strong>De arranque</strong>: uma roda de pinças pequenas puxa o pelo pela raiz. É a depiladora elétrica clássica. A Philips e a Braun falam em pele lisa até quatro semanas. Sente-se, sobretudo nas primeiras vezes.</li>
<li><strong>De luz pulsada</strong>, ou IPL: dá um clarão de luz que o pelo escuro absorve e transforma em calor. Não tira o pelo na hora. Vai fazendo com que cresça menos, sessão a sessão. Não serve para todas as peles nem para todos os pelos.</li>
<li><strong>De corte</strong>: lâminas pequenas aparam o pelo rente à pele. Não puxa e é rápido, mas dura dias, não semanas. É assim que trabalham muitas das «depiladoras faciais» à venda, mesmo com esse nome na caixa.</li>
</ul>
<p>Nenhuma é melhor do que as outras em tudo. Se queres resultados hoje, arranca ou corta. Se tens paciência para um plano de semanas, pele clara a média e pelo escuro, a luz pulsada pode compensar. E se preferes deixar o pelo em paz, também está muito bem.</p>`
    },
    {
      id: "por-zona",
      titulo: "Pernas, axilas, virilhas ou rosto",
      html: `
<ul>
<li><strong>Pernas</strong>: qualquer tipo serve. Numa zona tão grande, uma cabeça larga como a da [[braun-silk-epil-7|Silk·épil 7]] poupa passagens. A [[philips-depiladora-2000|Philips Série 2000]] foi feita só para aqui.</li>
<li><strong>Axilas e virilhas</strong>: a pele é mais fina e o pelo mais grosso, por isso arrancar custa mais. Começa por uma zona pequena e pelo modo suave, se o aparelho o tiver. Na luz pulsada, procura uma cabeça própria: a [[philips-lumea-9000|Lumea 9000]] traz uma para cada uma destas zonas.</li>
<li><strong>Rosto</strong>: usa um aparelho que a marca indique para o rosto. A cabeça de uma depiladora de pernas é grande demais para o buço ou o queixo.</li>
</ul>`
    },
    {
      id: "usar-arranque",
      titulo: "Como usar uma depiladora de arranque (e doer menos)",
      html: `
<p>Dói menos com técnica do que com pressa. Estes são os conselhos da <a href="https://uk.braun.com/en-gb/female-hair-removal/hair-removal-for-women/how-to-epilate" target="_blank" rel="noopener noreferrer">Braun</a>, por ordem:</p>
<ol>
<li><strong>Escolhe a noite.</strong> Se a pele ficar vermelha, tem até de manhã para acalmar.</li>
<li><strong>Toma um banho morno e esfolia</strong> com suavidade, para evitar pelos encravados.</li>
<li><strong>Nada de creme antes</strong>: a pele deve estar limpa. Se usas em seco, bem seca; se usas no duche, com um pouco de gel, e só com um aparelho feito para a água.</li>
<li><strong>Estica a pele</strong> com a outra mão e segura a depiladora a direito, sem carregar.</li>
<li><strong>Vai devagar, contra o sentido do pelo.</strong> Conta uns 15 segundos do tornozelo ao joelho. Com pressa, o pelo parte em vez de sair.</li>
<li><strong>No fim, creme.</strong> Um simples, sem perfume forte: tens ideias no guia dos <a href="../creme-de-corpo/">cremes de corpo</a>.</li>
</ol>
<p>Ao princípio, a Braun sugere uma vez por semana: de cada vez, sente-se menos. Com o hábito, passa a ser de três em três semanas. O pelo não precisa de estar comprido: as três de arranque desta lista apanham-no a partir de 0,5 mm.</p>
<p><strong>Fazes um tratamento para o acne?</strong> A <a href="https://www.aad.org/public/everyday-care/skin-care-basics/hair/remove-unwanted-hair" target="_blank" rel="noopener noreferrer">Academia Americana de Dermatologia</a> desaconselha a cera a quem toma isotretinoína, ou a tomou nos últimos seis meses, e a quem usa tretinoína na pele. Um aparelho que arranca também puxa: pergunta ao teu dermatologista antes de o usares.</p>`
    },
    {
      id: "luz-pulsada-quem",
      titulo: "Luz pulsada: para quem serve e quem deve evitar",
      html: `
<p>A luz é absorvida pela cor. Funciona quando o pelo é bem mais escuro do que a pele, e é isso que define quem a pode usar.</p>
<ul>
<li><strong>Pelo louro-claro, ruivo, grisalho ou branco</strong>: não resulta. Segundo a <a href="https://www.philips.pt/c-f/XC000003324/o-philips-lumea-%C3%A9-adequado-para-todos-os-tons-de-pele-e-cores-do-pelo" target="_blank" rel="noopener noreferrer">Philips</a>, não absorve luz suficiente.</li>
<li><strong>Pele morena escura ou negra</strong>: não uses. A própria pele absorve a luz, e a Philips avisa que pode causar dor, vermelhidão ou queimaduras. Uma depiladora de arranque é outra história: a Braun indica as Silk·épil para todos os tons de pele.</li>
<li><strong>Grávida ou a amamentar</strong>: não. A <a href="https://www.philips.pt/c-f/XC000003337/posso-utilizar-o-philips-lumea-se-estiver-gr%C3%A1vida-ou-a-amamentar" target="_blank" rel="noopener noreferrer">Philips</a> diz para nunca usares a Lumea nesse caso, porque não foi testada em grávidas nem em mulheres a amamentar.</li>
<li><strong>Pele bronzeada, queimada do sol ou com feridas</strong>: espera que passe. O bronzeado, mesmo o de solário, aumenta o risco de queimadura.</li>
<li><strong>Tatuagens, maquilhagem permanente, sinais, manchas escuras e verrugas</strong>: salta essas zonas. E nunca junto aos olhos.</li>
</ul>
<p>Tomas algum medicamento ou usas um tratamento de pele com receita? Pergunta ao farmacêutico ou ao médico antes de começar: alguns deixam a pele mais sensível à luz. Na dúvida sobre um sinal ou uma mancha, fala primeiro com um dermatologista.</p>`
    },
    {
      id: "luz-pulsada-funciona",
      titulo: "A luz pulsada em casa funciona mesmo?",
      html: `
<p>Reduz o pelo, sim. Fazer com que desapareça para sempre, não contes com isso.</p>
<p>Uma <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8918178/" target="_blank" rel="noopener noreferrer">revisão científica de 2021</a> juntou os estudos sobre aparelhos para usar em casa e deu à luz pulsada a recomendação mais alta para reduzir o pelo. Num dos ensaios, três sessões chegaram para haver 53,6% menos pelos ao fim de seis meses. Noutro, com dez pessoas e só nas axilas, foram 87%. Os autores também lembram que os ensaios são poucos e que falta saber mais a longo prazo.</p>
<p>As marcas vão mais longe: a Philips fala em até dois anos de pele lisa, a Braun em até seis, sempre com o plano cumprido e com nota de que os resultados variam de pessoa para pessoa. Lê-os como o melhor cenário.</p>
<h3>Quantas sessões são precisas?</h3>
<ul>
<li><strong>[[braun-silk-expert-pro-5|Braun Silk·expert Pro 5]]</strong>: seis, uma de duas em duas semanas, e depois retoques.</li>
<li><strong>[[philips-lumea-9000|Philips Lumea 9000]]</strong>: uma de duas em duas semanas nas primeiras seis semanas e depois uma por mês.</li>
</ul>
<p>Antes de comprares, pensa se vais mesmo cumprir. Um aparelho de luz pulsada que fica na gaveta ao fim de duas sessões foi dinheiro mal gasto.</p>`
    },
    {
      id: "usar-luz",
      titulo: "Como usar a luz pulsada, passo a passo",
      html: `
<ol>
<li><strong>Lê o manual e a tabela de tons.</strong> Muda de aparelho para aparelho.</li>
<li><strong>Testa numa zona pequena</strong> e espera o tempo que o manual indicar antes de fazeres o resto.</li>
<li><strong>Rapa a zona antes; não arranques.</strong> A luz precisa da cor do pelo que está dentro da pele. Se o arrancaste com cera, pinça ou depiladora, não há onde ela atuar.</li>
<li><strong>Pele limpa e bem seca</strong>, sem creme, óleo nem desodorizante.</li>
<li><strong>Escolhe um nível confortável</strong>, dentro do que o sensor permite. Sentir calor é normal; dor não.</li>
<li><strong>Depois, protege do sol.</strong> A Braun recomenda protetor solar nas zonas tratadas e nada de solário, sauna ou esfoliação forte. Para o rosto, tens o guia do <a href="../melhor-protetor-solar-rosto/">protetor solar</a>.</li>
</ol>
<p>Vermelhidão leve, calor ou comichão costumam passar em algumas horas, segundo a <a href="https://www.philips.pt/c-f/XC000003322/a-utiliza%C3%A7%C3%A3o-do-philips-lumea-tem-efeitos-secund%C3%A1rios" target="_blank" rel="noopener noreferrer">Philips</a>. Bolhas, crostas ou dor que não passa são sinal para parar e falar com um médico.</p>`
    },
    {
      id: "rosto",
      titulo: "Rosto: cortar ou arrancar?",
      html: `
<p>Para uma penugem fina e pele sensível, cortar é o caminho mais calmo. A [[philips-facial-5000|Philips Série 5000]] não puxa, tem espelho e luz e cabe na bolsa. O pelo volta a notar-se ao fim de poucos dias.</p>
<p>E não, <strong>cortar não engrossa o pelo</strong>. A <a href="https://www.mayoclinic.org/healthy-lifestyle/adult-health/expert-answers/hair-removal/faq-20058427" target="_blank" rel="noopener noreferrer">Mayo Clinic</a> é clara: não muda a espessura, nem a cor, nem a velocidade a que cresce. A ponta fica direita em vez de afiada, e é por isso que ao nascer parece mais áspera.</p>
<p>Se preferes semanas de sossego no buço ou no queixo, a [[braun-facespa-851|Braun FaceSpa]] arranca pela raiz. Experimenta primeiro num bocadinho de pele e nunca na véspera de um dia importante.</p>
<p>Ter alguns pelos no rosto é normal, e muitas mulheres ficam com mais depois da menopausa. Se aparecerem de repente, forem grossos e escuros ou vierem com menstruações irregulares, conta ao teu médico: o <a href="https://www.nhs.uk/conditions/hirsutism/" target="_blank" rel="noopener noreferrer">serviço de saúde britânico</a> lembra que pode haver uma causa com tratamento.</p>`
    },
    {
      id: "pelos-encravados",
      titulo: "Pelos encravados: como evitar",
      html: `
<p>Acontecem quando o pelo cresce para dentro em vez de sair. São mais comuns em pelo grosso ou encaracolado, e tanto podem vir da lâmina como da cera ou da pinça. O <a href="https://www.nhs.uk/conditions/ingrown-hairs/" target="_blank" rel="noopener noreferrer">serviço de saúde britânico</a> aconselha:</p>
<ul>
<li>esfoliar com suavidade, para soltar os pelos presos;</li>
<li>não rapar todos os dias nem rente demais;</li>
<li>pôr um pano húmido e fresco na pele, no fim, se ficar irritada;</li>
<li>não coçar, espremer nem escavar: é assim que infetam.</li>
</ul>
<p>Se te acontece sempre na mesma zona, muda de método aí. E se um pelo encravado doer, inchar ou tiver pus, mostra-o a um farmacêutico ou a um médico.</p>`
    }
  ],
  faq: [
    ["Qual é a melhor depiladora elétrica?", "Para arrancar em casa, a [[braun-silk-epil-7|Braun Silk·épil 7]]: não tem fio, trabalha em seco ou no duche e a cabeça larga despacha as pernas. Se só queres experimentar, a [[philips-depiladora-2000|Philips Série 2000]] é mais simples. Para luz pulsada, a [[braun-silk-expert-pro-5|Braun Silk·expert Pro 5]]."],
    ["É melhor uma depiladora de arranque ou de luz pulsada?", "Depende do pelo, da pele e da paciência. O arranque dá resultado na hora, serve para todas as cores de pelo e volta a ser preciso ao fim de umas semanas. A luz pulsada pede um plano de várias sessões, só resulta em pelo escuro sobre pele clara a média e, com o tempo, o pelo cresce menos."],
    ["Luz pulsada ou laser: qual é a diferença?", "O laser usa um só tipo de luz, concentrada, e as sessões são feitas por profissionais. A luz pulsada de casa espalha a luz e trabalha mais devagar. A Academia Americana de Dermatologia fala em cerca de seis sessões de laser com um dermatologista e avisa que os aparelhos de casa precisam de muito mais tempo e de manutenção."],
    ["A luz pulsada funciona em pelos brancos ou louros?", "Não em pelos brancos, grisalhos, ruivos ou louro-claros: têm pouca cor para absorver a luz. Para esses, escolhe uma depiladora de arranque ou, no rosto, uma de corte."],
    ["Posso usar luz pulsada na gravidez?", "Não. A Philips diz para nunca usar a Lumea na gravidez ou a amamentar, porque não foi testada nesses casos, e a Braun também não a recomenda a grávidas. Se queres continuar a depilar, pergunta ao teu médico qual o método mais indicado para ti."],
    ["Qual é a diferença entre a Braun Silk·expert Pro 5 e a Philips Lumea 9000?", "A [[braun-silk-expert-pro-5|Braun]] ajusta a luz sozinha a cada disparo e tem três modos; trabalha ligada à tomada. A [[philips-lumea-9000|Lumea 9000]] pode ser usada sem fio e traz quatro cabeças, para corpo, rosto, axilas e linha do biquíni; o sensor indica-te o nível de luz a usar."],
    ["Uma depiladora de arranque dói?", "Sente-se, sobretudo nas primeiras vezes e nas zonas de pele fina. Ajuda fazê-lo depois de um banho morno, com a pele esticada e devagar. Usar no duche, com um modelo feito para a água, também costuma ser mais confortável, segundo a Braun."],
    ["As depiladoras do Lidl valem a pena?", "Aparecem em campanhas e o modelo muda de ano para ano. Antes de comprares, vê na caixa se arranca, corta ou usa luz, para que zonas serve e, se for de luz pulsada, a tabela de tons de pele. Guarda o talão para a garantia."]
  ]
};
