// Páginas institucionais (Sobre, Privacidade).
const { EMAIL, EMAIL_ATIVO } = require("../../site.config.js");
// Sem caixa criada (EMAIL_ATIVO false), o endereço não aparece; a Privacidade remete para o responsável.
// Privacidade: texto neutro (legal). Tem de descrever SÓ o que o site faz hoje: ao abrir o diretório
// (formulário, mapa, fichas) ou ao mudar de serviços, atualizar aqui e a data `atualizado`.
module.exports = [
  {
    path: "sobre/",
    page: "page",
    titulo: "Sobre o Mundo Dela",
    description: EMAIL_ATIVO
      ? "Quem faz o Mundo Dela, como escolhemos os temas e os produtos, como o site se financia e como nos contactas."
      : "Quem faz o Mundo Dela, como escolhemos os temas e os produtos e como o site se financia.",
    eyebrow: "Sobre o projeto",
    h1: "Cabeleireiros, guias e produtos, escolhidos com critério",
    lead: "O Mundo Dela junta um diretório de cabeleireiros confirmados um a um, uma revista de guias práticos sobre cabelo, unhas e pele e uma loja de produtos escolhidos a dedo.",
    seccoes: [
      ["O que é o Mundo Dela", `<p>É um site de beleza feito para mulheres em Portugal, a começar pelo cabelo, com regras simples: só entram salões confirmados um a um e só recomendamos produtos escolhidos a dedo. O objetivo é simples: ajudar-te a encontrar cabeleireiro perto de ti, a decidir o que comprar para o teu cabelo, as tuas unhas e a tua pele e a usá-lo bem.</p>`],
      ["O diretório", `<p>As fichas dos salões partem de informação pública (OpenStreetMap, fichas do Google Maps, site e redes de cada salão) e são confirmadas uma a uma: se o salão existe, se é mesmo um cabeleireiro e se a morada e o código postal batem certo. O serviço é gratuito para os salões e para quem pesquisa. Começámos por Coimbra e Braga e vamos acrescentando cidades aos poucos: vê no <a href="../cabeleireiros/">mapa</a> onde já estamos.</p>`],
      ["01 · A revista", `<p>Cada guia nasce de uma pergunta que as pessoas fazem de facto: partimos das pesquisas no Google em Portugal, do Google Trends e do que mais se compra na Amazon.es. O título, as secções e as perguntas frequentes saem dessas pesquisas, não de uma ideia nossa.</p>`],
      ["02 · Como escolhemos os produtos", `<p>Partimos dos modelos mais procurados no Google e mais vendidos na Amazon.es, escolhemos a dedo, lemos o que cada marca publica e confirmamos que estão à venda e são enviados pela própria Amazon. Para cada um dizemos, às claras, para quem serve e onde fica aquém: o "Compra este se" e o "Evita este se". Quando experimentarmos um produto, dizemo-lo no artigo.</p>`],
      ["03 · O que garantimos", `<ul>
<li>Só factos publicados pela marca, com a data em que os consultámos.</li>
<li>Recomendações que não mudam por causa do valor da comissão.</li>
<li>Nenhuma marca paga para aparecer.</li>
<li>Preço e disponibilidade confirmados na loja de destino, no momento em que compras.</li>
</ul>`],
      ["04 · Atualização", `<p>Cada guia mostra a data de publicação. Quando um produto deixa de estar à venda ou deixa de fazer sentido, é substituído ou retirado, e o guia é revisto.</p>`],
      ["05 · Quem assina os guias", `<p>Os guias da revista são assinados por três nomes: <a href="../autoras/helena-valmont/">Helena Valmont</a> (beleza, cosmética e pele), <a href="../autoras/sofia-almeida/">Sofia Almeida</a> (cabelo, maquilhagem e tendências) e <a href="../autoras/ines-laurent/">Inês Laurent</a> (moda, lifestyle e bem-estar). São <strong>pseudónimos editoriais</strong>: nomes de assinatura do Mundo Dela, um para cada área da revista, e não pessoas com um percurso próprio.</p>
<p>Usamo-los para que cada área tenha uma voz reconhecível, coerente de um guia para o outro, como numa revista. Não lhes atribuímos cursos, carreiras nem experiências pessoais, e não dizem ter experimentado os produtos de que falam: as regras de cada guia são as que descrevemos acima, seja qual for a assinatura. Conhece-as na página <a href="../autoras/">A redação</a>.</p>`, "pseudonimos"],
      ["Links de afiliado", `<p>Os links para a Amazon.es são links de afiliado. Como Afiliado da Amazon, recebemos por compras qualificadas, sem custo extra para ti. É isto que financia o site. Os links abrem na Amazon.es, onde vês o preço e a disponibilidade do momento.</p>`],
      ...(EMAIL_ATIVO ? [["Contacto", `<p>Para correções, sugestões ou pedidos de remoção: <a href="mailto:${EMAIL}">${EMAIL}</a>. Mais detalhes na <a href="../privacidade/">política de privacidade</a>.</p>`]] : [])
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
    atualizado: "2026-12-02",
    seccoes: [
      ["Quem é o responsável", `<p>O Mundo Dela (mundodela.pt) é um projeto independente de Flávio Martins, que é o responsável pelo tratamento dos dados descritos nesta página. O site é desenvolvido pelo Estúdio Flávio Martins.</p>${EMAIL_ATIVO ? `
<p>Contacto para qualquer assunto de privacidade: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>` : ""}`],
      ["Que dados o site recolhe", `<p>O site não tem contas, nem formulários, nem comentários. Não são pedidos o nome nem o email de quem o visita.</p>
<p>Se usares o botão «Perto de mim» na página inicial, o browser pede-te autorização para saber onde estás. A localização é usada só no teu dispositivo, para escolher a cidade mais perto, e não é enviada ao Mundo Dela nem a mais ninguém.</p>`],
      ["Dados dos cabeleireiros no diretório", `<p>Cada ficha mostra informação profissional do salão: nome comercial, morada, localização no mapa, telefone, horário e links para o site e as redes sociais. Quando o salão é de um empresário em nome individual, alguns destes dados (como o telefone ou o nome comercial) podem ser dados pessoais.</p>
<p>Esta informação vem de fontes públicas: o OpenStreetMap (© contribuidores do OpenStreetMap, licença ODbL), as fichas públicas dos salões no Google Maps, usadas para confirmar que o salão existe e que a morada e o horário estão certos, e o site e as redes sociais do próprio salão. A data da última confirmação aparece em cada ficha.</p>
<p>O fundamento é o interesse legítimo em manter um diretório útil e atualizado de cabeleireiros em Portugal (artigo 6.º, n.º 1, alínea f), do RGPD). O responsável de um salão pode, a qualquer momento, pedir a correção dos dados ou opor-se à publicação da ficha, e a ficha é retirada. Os pedidos são respondidos no prazo máximo de um mês.</p>`],
      ["Medição de audiência", `<p>O site usa o GoatCounter, um serviço de estatísticas sem cookies, para contar visitas às páginas, cliques nos contactos dos salões (por exemplo, «Ligar» ou «Instagram») e cliques nos links para a Amazon. O GoatCounter não guarda endereços IP nem cria identificadores persistentes no dispositivo. As estatísticas servem apenas para perceber, de forma agregada, que páginas são úteis.</p>
<p>O site não usa o Google Analytics nem outros serviços de publicidade ou de seguimento.</p>`],
      ["Serviços externos que o site carrega", `<p>Para mostrar as páginas, o navegador liga-se a alguns serviços externos, que recebem o endereço IP e informação técnica do pedido, como acontece em qualquer site:</p>
<ul>
<li>GitHub Pages (alojamento do site, das imagens e dos tipos de letra, que são servidos pelo próprio site);</li>
<li>cdnjs / Cloudflare (biblioteca do mapa, Leaflet), nas páginas com mapa;</li>
<li>Esri ArcGIS (imagens do mapa), nas páginas com mapa;</li>
<li>Amazon (fotografias dos produtos, servidas pelos servidores da Amazon), nas páginas da revista e da loja;</li>
<li>GoatCounter (medição de audiência, descrita acima).</li>
</ul>
<p>Os links para outros sites (por exemplo, o Google Maps, o Instagram, o Facebook, a Amazon.es ou a DECO PROteste) só enviam dados a esses serviços quando são abertos. A partir daí aplica-se a política de privacidade de cada um.</p>`],
      ["Links de afiliado", `<p>Algumas páginas têm links de afiliado para a Amazon.es. Como Afiliado da Amazon, o Mundo Dela obtém rendimentos com as compras elegíveis feitas através desses links, sem custo adicional para quem compra. Ao abrir um desses links, a Amazon pode usar cookies próprios para atribuir a compra, de acordo com a política de privacidade da Amazon.</p>`],
      ["Transferências para fora da União Europeia", `<p>O GitHub, a Cloudflare, a Esri e a Amazon estão sediados nos Estados Unidos. Os dados técnicos dos pedidos podem, por isso, ser tratados fora da União Europeia, com as garantias que o serviço indica, como o Quadro de Privacidade de Dados UE-EUA ou cláusulas contratuais-tipo.</p>`],
      ["Durante quanto tempo", `<p>As fichas do diretório mantêm-se enquanto o salão estiver ativo, ou até ser pedida a remoção. As estatísticas do GoatCounter são agregadas. Os emails recebidos são guardados enquanto forem precisos para tratar o pedido e, no máximo, 12 meses depois do último contacto.</p>`],
      ["Direitos e reclamações", `<p>É possível pedir o acesso aos dados, a sua correção ou apagamento, a limitação do tratamento e a portabilidade, ou opor-se ao tratamento, ${EMAIL_ATIVO ? `escrevendo para <a href="mailto:${EMAIL}">${EMAIL}</a>` : "junto do responsável indicado acima"}. A resposta é dada no prazo máximo de um mês.</p>
<p>Quem considerar que os seus dados não foram tratados corretamente pode apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD).</p>`]
    ]
  }
];
