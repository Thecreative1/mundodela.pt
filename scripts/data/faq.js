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
  atualizado: "2026-12-30",
  grupos: [
    {
      titulo: "O site",
      perguntas: [
        ["O que é o Mundo Dela?",
          "É uma publicação digital de beleza para mulheres em Portugal. Reúne um diretório de cabeleireiros confirmados um a um, uma revista de guias práticos de cabelo, pele, unhas e maquilhagem e uma loja com os produtos desses guias."],
        ["Quem faz o Mundo Dela?",
          "É uma publicação independente, feita em Portugal. Sabe mais na página Sobre.",
          `É uma publicação independente, feita em Portugal. Sabe mais na página <a href="../sobre/">Sobre</a>.`],
        ["Como se financia o Mundo Dela?",
          "Através dos links para a Amazon.es: como Afiliado da Amazon, recebemos por compras qualificadas, sem custo extra para ti. A comissão não decide o que recomendamos, e nenhuma marca ou salão paga para aparecer aqui."],
        ...comEmail(["Como posso contactar-vos?",
          `${txt()}. Respondemos a correções, sugestões e pedidos de remoção.`,
          `${html()}. Respondemos a correções, sugestões e pedidos de remoção.`])
      ]
    },
    {
      titulo: "Cabeleireiros",
      perguntas: [
        ["Os salões pagam para aparecer?",
          "Não. O registo no diretório é gratuito e a ordem das listas não se compra."],
        ["Como confirmam cada salão?",
          "Partimos de informação pública e do que o próprio salão partilha no site e nas redes sociais. Confirmamos, um a um, que o salão existe, que faz cabelo para mulheres e que a morada e o código postal estão certos. Em cada página encontras a data da última confirmação e, quando há horário, a respetiva fonte."],
        ["O meu salão não está no Google Maps, só no Instagram. Pode entrar?",
          "Pode, desde que a página do salão no Instagram ou no Facebook esteja ativa e mostre a morada completa, com código postal. Confirmamos a informação por aí e indicamo-lo na página do salão."],
        ...comEmail(["O meu salão não aparece. Como posso registá-lo?",
          "Preenche o pedido de registo em «Adiciona o teu salão» (https://mundodela.pt/adicionar-salao/) com o nome, a morada com código postal e o telefone. Podes acrescentar o Instagram, o horário, os serviços e uma apresentação. Validamos as informações antes de publicar e respondemos-te por email. O registo é gratuito.",
          `Preenche o pedido de registo em «${CONTACTO.juntarSalao("../", "Adiciona o teu salão")}» com o nome, a morada com código postal e o telefone. Podes acrescentar o Instagram, o horário, os serviços e uma apresentação. Validamos as informações antes de publicar e respondemos-te por email. O registo é gratuito.`],
        ["Trabalho num salão e a página tem um erro. Como posso corrigi-lo?",
          `${txt()} e diz-nos o que precisa de ser corrigido (horário, telefone, Instagram ou marcação online). Também podes pedir para retirar a página do salão.`,
          `${html("ficha", "Corrigir a página de um salão")} e diz-nos o que precisa de ser corrigido (horário, telefone, Instagram ou marcação online). Também podes pedir para retirar a página do salão.`]),
        ["Porque é que a minha cidade ainda não tem página?",
          `Publicamos uma cidade quando reunimos, pelo menos, três salões confirmados. Continuamos a chegar a novas cidades${EMAIL_ATIVO ? "; diz-nos qual queres a seguir" : ""}.`,
          `Publicamos uma cidade quando reunimos, pelo menos, três salões confirmados. Continuamos a chegar a novas cidades; vê no <a href="../cabeleireiros/">mapa</a> onde já estamos${EMAIL_ATIVO ? " e diz-nos qual queres a seguir" : ""}.`],
        ["Posso marcar pelo site?",
          "A marcação faz-se diretamente com o salão: em cada página encontras os contactos disponíveis, como o telefone, o Instagram, o Facebook ou a marcação online."]
      ]
    },
    {
      titulo: "Revista e loja",
      perguntas: [
        ["Como escolhem os produtos?",
          "Começamos pelo que as pessoas procuram em Portugal e pelo que mais se compra na Amazon.es. Depois lemos o que cada marca publica, confirmamos que o produto está à venda e quem o vende (quase sempre a própria Amazon; na cosmética coreana, também a loja oficial da marca) e dizemos para quem serve e onde fica aquém, no «Compra este se» e no «Evita este se»."],
        ["Onde vejo o preço?",
          "No botão «Ver preço na Amazon.es», nos guias, ou «Descobrir na Amazon.es», na loja: abrem a página do produto com o preço e a disponibilidade do momento."],
        ["Os guias de pele e de cabelo substituem um médico?",
          "Não. Nos temas de saúde (pele, couro cabeludo, queda, alergias) damos só os factos publicados pelas marcas e dizemos quando deves falar com um médico ou dermatologista."],
        ["De quanto em quanto tempo reveem os guias?",
          "Cada guia mostra a data de publicação. Quando um produto deixa de estar à venda ou deixa de fazer sentido, é substituído ou retirado e o guia é revisto."]
      ]
    },
    {
      titulo: "Privacidade",
      perguntas: [
        ["O site usa cookies?",
          "Não usamos cookies de publicidade nem de seguimento. Contamos as visitas de forma agregada e sem cookies. Os detalhes estão na política de privacidade.",
          `Não usamos cookies de publicidade nem de seguimento. Contamos as visitas de forma agregada e sem cookies. Os detalhes estão na <a href="../privacidade/">política de privacidade</a>.`],
        ["O botão «Perto de mim» envia a minha localização?",
          "Não. A localização é usada apenas no teu dispositivo, para escolher a cidade mais perto, e não é enviada ao Mundo Dela nem a mais ninguém."]
      ]
    }
  ]
};
