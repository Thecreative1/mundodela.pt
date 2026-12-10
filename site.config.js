// Configuração única do site. Mudar o domínio = mudar SITE_URL aqui e correr os scripts.
module.exports = {
  SITE_URL: "https://mundodela.pt/",
  SITE_NAME: "Mundo Dela",
  // Email de contacto público (mailto nas páginas). EMAIL_ATIVO = false enquanto a caixa não existir:
  // check.js --publicar falha até passar a true.
  EMAIL: "contacto@mundodela.pt",
  EMAIL_ATIVO: false,
  // Formulário de contacto (página contacto/), 10/12: ID do formulário do Mundo Dela no Formspree (o fim do
  // endpoint https://formspree.io/f/<ID>). Vazio = sem formulário. Nunca usar o ID de um formulário de outro site.
  FORMSPREE_ID: "meakeywl",
  // Site próprio no GoatCounter (o utilizador cria). Vazio = medição desligada.
  // NUNCA usar "ondecortar": é o site dos homens e misturava os números.
  GOATCOUNTER_CODE: "mundodela",
  // Tracking ID próprio na Amazon Associates (o utilizador cria). Vazio = check.js falha se houver links Amazon.
  // NUNCA usar o dos homens (ondecortar27-21): as vendas deixavam de se poder separar.
  AMAZON_TAG: "mundodela-21",
  // Site dos homens (projeto à parte): links para lá só com autorização (ver CLAUDE.md, regra n.º 1).
  MENS_SITE: "https://ondecortar.pt/"
};
