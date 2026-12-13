// Perguntas frequentes sobre o site (página perguntas-frequentes/, criada a 2026-12-01).
// Regras: só o que o site faz hoje; por tu; nada de frases negativas sobre o método (decisão de 27/11) e nada que
// dê a entender que testamos produtos. Ao mudar o diretório, a loja ou a medição, rever estas respostas.
// Cada pergunta: [pergunta, resposta em texto simples (vai também para o FAQPage), html opcional com links].
const CONTACTO = require("../lib/contacto.js");
// Perguntas que mandam escrever: só aparecem com forma de contacto (formulário ou email, scripts/lib/contacto.js).
const comEmail = (...perguntas) => (CONTACTO.ATIVO ? perguntas : []);
const EMAIL_ATIVO = CONTACTO.ATIVO;
// "Escreve-nos…" em texto simples (FAQPage) e em HTML (página, a partir de perguntas-frequentes/).
const txt = () => "E" + CONTACTO.escreveNosTexto().slice(1);
const html = (tema, sobre) => "E" + CONTACTO.escreveNos("../", tema, sobre).slice(1);

module.exports = {
  atualizado: "2026-12-01",
  grupos: [
    {
      titulo: "O site",
      perguntas: [
        ["O que é o Mundo Dela?",
          "É um site de beleza feito para mulheres em Portugal, com três partes: um diretório de cabeleireiros confirmados um a um, uma revista de guias práticos sobre cabelo, unhas e pele e uma loja com os produtos desses guias."],
        ["Quem faz o Mundo Dela?",
          "É um projeto independente, feito em Portugal. Sabe mais na página Sobre.",
          `É um projeto independente, feito em Portugal. Sabe mais na página <a href="../sobre/">Sobre</a>.`],
        ["Como é que o site ganha dinheiro?",
          "Com os links para a Amazon.es: como Afiliado da Amazon, recebemos por compras qualificadas, sem custo extra para ti. A comissão não decide o que recomendamos, e nenhuma marca ou salão paga para aparecer aqui."],
        ...comEmail(["Como vos contacto?",
          `${txt()}. Respondemos a correções, sugestões e pedidos de remoção.`,
          `${html()}. Respondemos a correções, sugestões e pedidos de remoção.`])
      ]
    },
    {
      titulo: "Cabeleireiros",
      perguntas: [
        ["Os salões pagam para aparecer?",
          "Não. Entrar no diretório é grátis e a ordem das listas não se compra."],
        ["Como confirmam cada salão?",
          "Partimos de informação pública (OpenStreetMap, Google Maps e o site ou as redes sociais do próprio salão) e confirmamos um a um que o salão existe, que faz cabelo para mulheres e que a morada e o código postal batem certo. Cada ficha diz a data em que foi confirmada e de onde vem o horário."],
        ["O meu salão não está no Google Maps, só no Instagram. Pode entrar?",
          "Pode. Se a página do salão no Instagram ou no Facebook mostrar a morada com código postal e estiver ativa, confirmamos por lá. A ficha diz que foi confirmada na página do salão."],
        ...comEmail(["O meu salão não aparece. Como o junto?",
          "Preenche a página «Adiciona o teu salão» (https://mundodela.pt/adicionar-salao/) com o nome, a morada com código postal e o telefone. Podes juntar o Instagram, o horário, os serviços e uma apresentação. Confirmamos os dados antes de publicar. É grátis.",
          `Preenche a página «${CONTACTO.juntarSalao("../", "Adiciona o teu salão")}» com o nome, a morada com código postal e o telefone. Podes juntar o Instagram, o horário, os serviços e uma apresentação. Confirmamos os dados antes de publicar. É grátis.`],
        ["Trabalho num salão e a ficha tem um erro. Como corrijo?",
          `${txt()} a dizer o que está errado (horário, telefone, Instagram, marcação online). Também podes pedir para retirar a ficha.`,
          `${html("ficha", "Corrigir uma ficha")} a dizer o que está errado (horário, telefone, Instagram, marcação online). Também podes pedir para retirar a ficha.`]),
        ["Porque é que a minha cidade ainda não tem página?",
          `Uma cidade só ganha página quando tem pelo menos três salões confirmados. Estamos a juntar cidades aos poucos${EMAIL_ATIVO ? "; diz-nos qual queres a seguir" : ""}.`,
          `Uma cidade só ganha página quando tem pelo menos três salões confirmados. Estamos a juntar cidades aos poucos; vê no <a href="../cabeleireiros/">mapa</a> onde já estamos${EMAIL_ATIVO ? " e diz-nos qual queres a seguir" : ""}.`],
        ["Posso marcar pelo site?",
          "A marcação faz-se diretamente com o salão: cada ficha tem o telefone e, quando existem, o Instagram, o Facebook ou a página de marcação online."]
      ]
    },
    {
      titulo: "Revista e loja",
      perguntas: [
        ["Como escolhem os produtos?",
          "Começamos pelo que as pessoas procuram em Portugal (sugestões do Google e Google Trends) e pelo que mais se compra na Amazon.es. Depois lemos o que cada marca publica, confirmamos que o produto está à venda e é enviado pela própria Amazon e dizemos para quem serve e onde fica aquém, no «Compra este se» e no «Evita este se»."],
        ["Onde vejo o preço?",
          "No botão «Ver preço na Amazon.es» de cada produto: abre a página da Amazon.es com o preço e a disponibilidade do momento."],
        ["Os guias de pele e de cabelo substituem um médico?",
          "Não. Nos temas de saúde (pele, couro cabeludo, queda, alergias) damos só os factos publicados pelas marcas e dizemos quando deves falar com um médico ou dermatologista."],
        ["De quanto em quanto tempo revêem os guias?",
          "Cada guia mostra a data de publicação. Quando um produto deixa de estar à venda ou deixa de fazer sentido, é substituído ou retirado e o guia é revisto."]
      ]
    },
    {
      titulo: "Privacidade",
      perguntas: [
        ["O site usa cookies?",
          "Não usamos cookies de publicidade nem de seguimento. As visitas são contadas com o GoatCounter, sem cookies. Os detalhes estão na política de privacidade.",
          `Não usamos cookies de publicidade nem de seguimento. As visitas são contadas com o GoatCounter, sem cookies. Os detalhes estão na <a href="../privacidade/">política de privacidade</a>.`],
        ["O botão «Perto de mim» envia a minha localização?",
          "Não. A localização é usada só no teu browser, para escolher a cidade mais perto, e não é enviada ao Mundo Dela nem a mais ninguém."]
      ]
    }
  ]
};
