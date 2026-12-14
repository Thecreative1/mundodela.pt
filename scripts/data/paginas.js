// Páginas institucionais (Sobre, Privacidade).
const { EMAIL, EMAIL_ATIVO } = require("../../site.config.js");
const CONTACTO = require("../lib/contacto.js");
const FORM = CONTACTO.FORM;
// Formulário (10/12): pela página contacto/, enviado pelo Formspree. Com ele, a Privacidade descreve os dados do formulário.
// Sem caixa criada (EMAIL_ATIVO false), o endereço não aparece; a Privacidade remete para o responsável.
// Privacidade: texto neutro (legal). Tem de descrever SÓ o que o site faz hoje: ao abrir o diretório
// (formulário, mapa, fichas) ou ao mudar de serviços, atualizar aqui e a data `atualizado`.
module.exports = [
  {
    path: "sobre/",
    page: "page",
    titulo: "Sobre o Mundo Dela",
    description: CONTACTO.ATIVO
      ? "Quem faz o Mundo Dela, como escolhemos os temas e os produtos, como o site se financia e como nos contactas."
      : "Quem faz o Mundo Dela, como escolhemos os temas e os produtos e como o site se financia.",
    eyebrow: "Sobre nós",
    h1: "Cabeleireiros, guias e produtos, escolhidos com critério",
    lead: "O Mundo Dela junta um diretório de cabeleireiros confirmados um a um, uma revista de guias práticos sobre cabelo, unhas e pele e uma loja de produtos escolhidos a dedo.",
    seccoes: [
      ["O que é o Mundo Dela", `<p>O Mundo Dela é uma publicação digital de beleza, feita em Portugal, para mulheres. Reúne cabeleireiros confirmados um a um, guias para escolheres com confiança e produtos escolhidos a dedo. Queremos ajudar-te a encontrar cabeleireiro perto de ti, a decidir o que comprar para o teu cabelo, as tuas unhas e a tua pele, e a tirar o melhor partido do que escolhes.</p>`],
      ["O diretório", `<p>Antes de publicarmos um salão, confirmamos que existe, que é mesmo um cabeleireiro e que a morada e o código postal estão certos. Partimos de informação pública e do que cada salão partilha no seu site e nas redes sociais. O serviço é gratuito para os salões e para quem pesquisa. Começámos em Coimbra e em Braga e continuamos a chegar a novas cidades: vê no <a href="../cabeleireiros/">mapa</a> onde já estamos.</p>`],
      ["01 · A revista", `<p>A beleza é uma escolha pessoal. À revista cabe dar-te contexto para a fazeres com confiança. Nos nossos guias encontras o que distingue uma opção de outra, que pormenores merecem a tua atenção e em que circunstâncias vale a pena investir. O critério é editorial. A última palavra é tua.</p>`],
      ["02 · Como escolhemos os produtos", `<p>Um secador que se manobra bem numa manhã apressada. Um creme que apetece usar todos os dias. São pormenores assim que dão valor a uma compra. Escolhemos a dedo produtos para rotinas diferentes e explicamos o que muda de um para outro, para quem fazem sentido e onde ficam aquém. Assim, sabes quando o essencial chega e quando vale a pena investir um pouco mais.</p>`],
      ["03 · O que garantimos", `<ul>
<li>Só factos publicados pela marca, com a data em que os consultámos.</li>
<li>Recomendações que não mudam por causa do valor da comissão.</li>
<li>Nenhuma marca paga para aparecer.</li>
<li>Preço e disponibilidade confirmados na loja de destino, no momento em que compras.</li>
</ul>`],
      ["04 · Atualização", `<p>Cada guia mostra a data de publicação. Quando um produto deixa de estar à venda ou deixa de fazer sentido, é substituído ou retirado, e o guia é revisto.</p>`],
      ["05 · Quem assina os guias", `<p>Como numa revista, cada área do Mundo Dela tem a sua assinatura: <a href="../autoras/helena-valmont/">Helena Valmont</a> escreve sobre beleza, cosmética e pele, <a href="../autoras/sofia-almeida/">Sofia Almeida</a> sobre cabelo, maquilhagem e tendências, e <a href="../autoras/ines-laurent/">Inês Laurent</a> sobre moda, lifestyle e bem-estar. Cada uma tem a sua voz, reconhecível de um guia para o outro.</p>
<p>Por trás de cada assinatura estão as mesmas regras, descritas acima: guias que partem do que as pessoas procuram, produtos escolhidos a dedo e só factos publicados pelas marcas.</p>
<p><a href="../autoras/amalia-belmonte/">Amália Belmonte</a> assina <a href="../revista/estilo-das-estrelas/">Estilo das Estrelas</a>, sobre a maquilhagem, os penteados e a roupa que apetece experimentar depois de os ver numa celebridade.</p>
<p>As assinaturas da revista correspondem a pseudónimos editoriais do Mundo Dela. Todos os conteúdos são publicados sob a responsabilidade editorial da marca.</p>`, "redacao"],
      ["Links de afiliado", `<p>Os links para a Amazon.es são links de afiliado. Como Afiliado da Amazon, recebemos por compras qualificadas, sem custo extra para ti. É assim que o Mundo Dela se financia. Os links abrem na Amazon.es, onde vês o preço e a disponibilidade do momento.</p>`],
      ...(CONTACTO.ATIVO ? [["Contacto", `<p>Para correções, sugestões ou pedidos de remoção, ${CONTACTO.escreveNos("../")}. Mais detalhes na <a href="../privacidade/">política de privacidade</a>.</p>`, "contacto"]] : [])
    ]
  },
  {
    path: "privacidade/",
    page: "page",
    titulo: "Privacidade",
    description: "Quem trata os dados no Mundo Dela, que serviços externos o site usa, como funciona a medição sem cookies e como exercer os teus direitos.",
    eyebrow: "Privacidade",
    h1: "Privacidade",
    lead: "Esta página explica quem trata os dados no Mundo Dela (mundodela.pt), que serviços externos o site usa e como pedir o acesso, a correção ou a remoção de dados.",
    atualizado: FORM ? "2026-12-13" : "2026-12-02",
    seccoes: [
      ["Quem é o responsável", `<p>O Mundo Dela (mundodela.pt) é um projeto independente de Flávio Martins, que é o responsável pelo tratamento dos dados descritos nesta página. O site é desenvolvido pelo Estúdio Flávio Martins.</p>${EMAIL_ATIVO ? `
<p>Contacto para qualquer assunto de privacidade: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>` : FORM ? `
<p>Contacto para qualquer assunto de privacidade: o <a href="${CONTACTO.urlContacto("../", "privacidade")}">formulário de contacto</a>.</p>` : ""}`],
      ["Que dados o site recolhe", `${FORM ? `<p>O site não tem contas nem comentários. São pedidos dados em dois sítios. No <a href="../contacto/">formulário de contacto</a>: o email (obrigatório, para te respondermos), o nome (opcional), o assunto e a mensagem. Na página para <a href="../adicionar-salao/">adicionar um salão</a>: o email e a ligação ao salão, que não são publicados, e os dados do salão (nome, morada, telefone, horário, links, apresentação e serviços), que se destinam a ser publicados na página do salão depois de confirmados. Estes dados servem só para tratar do pedido. O fundamento é o teu pedido (artigo 6.º, n.º 1, alínea b), do RGPD) e, nos pedidos de remoção ou de exercício de direitos, a obrigação legal de responder (alínea c)).</p>` : `<p>O site não tem contas, nem formulários, nem comentários. Não são pedidos o nome nem o email de quem o visita.</p>`}
<p>Se usares o botão «Perto de mim» na página inicial, o teu dispositivo pede-te autorização para saber onde estás. A localização é usada apenas aí, para escolher a cidade mais perto, e não é enviada ao Mundo Dela nem a mais ninguém.</p>`],
      ["Dados dos cabeleireiros no diretório", `<p>A página de cada salão mostra informação profissional do salão: nome comercial, morada, localização no mapa, telefone, horário e links para o site e as redes sociais. Quando o salão é de um empresário em nome individual, alguns destes dados (como o telefone ou o nome comercial) podem ser dados pessoais.</p>
<p>Esta informação vem do que o próprio salão nos envia e de fontes públicas: o OpenStreetMap (© contribuidores do OpenStreetMap, licença ODbL), a informação pública dos salões no Google Maps, usada para confirmar que o salão existe e que a morada e o horário estão certos, e o site e as redes sociais do próprio salão. A data da última confirmação aparece em cada página.</p>
<p>O fundamento é o interesse legítimo em manter um diretório útil e atualizado de cabeleireiros em Portugal (artigo 6.º, n.º 1, alínea f), do RGPD). O responsável de um salão pode, a qualquer momento, pedir a correção dos dados ou opor-se à publicação da página do salão, e a página é retirada. Os pedidos são respondidos no prazo máximo de um mês.</p>`],
      ["Medição de audiência", `<p>O site usa o GoatCounter, um serviço de estatísticas sem cookies, para contar visitas às páginas, cliques nos contactos dos salões (por exemplo, «Ligar» ou «Instagram»), cliques nos links para a Amazon e o número de formulários enviados (nunca o que foi escrito). O GoatCounter não guarda endereços IP nem cria identificadores persistentes no dispositivo. As estatísticas servem apenas para perceber, de forma agregada, que páginas são úteis.</p>
<p>O site não usa o Google Analytics nem outros serviços de publicidade ou de seguimento.</p>`],
      ["Serviços externos que o site carrega", `<p>Para mostrar as páginas, o navegador liga-se a alguns serviços externos, que recebem o endereço IP e informação técnica do pedido, como acontece em qualquer site:</p>
<ul>
<li>GitHub Pages (alojamento do site, das imagens e dos tipos de letra, que são servidos pelo próprio site);</li>
<li>Cloudflare (funcionamento do mapa), nas páginas com mapa;</li>
<li>Esri ArcGIS (imagens do mapa), nas páginas com mapa;</li>
<li>Amazon (fotografias dos produtos, servidas pelos servidores da Amazon), nas páginas da revista e da loja;</li>
<li>GoatCounter (medição de audiência, descrita acima)${FORM ? ";</li>\n<li>Formspree (envio das mensagens dos formulários), só quando envias uma mensagem; o Formspree guarda a mensagem e reencaminha-a para o responsável.</li>" : ".</li>"}
</ul>
<p>Os links para outros sites (por exemplo, o Google Maps, o Instagram, o Facebook, a Amazon.es ou a DECO PROteste) só enviam dados a esses serviços quando são abertos. A partir daí aplica-se a política de privacidade de cada um.</p>`],
      ["Links de afiliado", `<p>Algumas páginas têm links de afiliado para a Amazon.es. Como Afiliado da Amazon, o Mundo Dela obtém rendimentos com as compras elegíveis feitas através desses links, sem custo adicional para quem compra. Ao abrir um desses links, a Amazon pode usar cookies próprios para atribuir a compra, de acordo com a política de privacidade da Amazon.</p>`],
      ["Transferências para fora da União Europeia", `<p>O GitHub, a Cloudflare, a Esri${FORM ? ", a Amazon e o Formspree" : " e a Amazon"} estão sediados nos Estados Unidos. Os dados técnicos dos pedidos podem, por isso, ser tratados fora da União Europeia, com as garantias que o serviço indica, como o Quadro de Privacidade de Dados UE-EUA ou cláusulas contratuais-tipo.</p>`],
      ["Durante quanto tempo", `<p>As páginas dos salões mantêm-se enquanto o salão estiver ativo, ou até ser pedida a remoção. As estatísticas do GoatCounter são agregadas. ${FORM ? "As mensagens recebidas pelos formulários são guardadas" : "Os emails recebidos são guardados"} enquanto forem precisos para tratar o pedido e, no máximo, 12 meses depois do último contacto.</p>`],
      ["Direitos e reclamações", `<p>É possível pedir o acesso aos dados, a sua correção ou apagamento, a limitação do tratamento e a portabilidade, ou opor-se ao tratamento, ${EMAIL_ATIVO ? `escrevendo para <a href="mailto:${EMAIL}">${EMAIL}</a>` : FORM ? `pelo <a href="${CONTACTO.urlContacto("../", "privacidade")}">formulário de contacto</a>` : "junto do responsável indicado acima"}. A resposta é dada no prazo máximo de um mês.</p>
<p>Quem considerar que os seus dados não foram tratados corretamente pode apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD).</p>`]
    ]
  }
];
