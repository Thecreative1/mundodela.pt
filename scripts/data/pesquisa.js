// Pesquisa da homepage (30/12): palavras que as pessoas escrevem e que não estão nos nomes. O código está em site/pesquisa.js.
// O build falha se um guia, uma categoria ou uma secção daqui deixar de existir.
module.exports = {
  // [o que se escreve, o que procuramos]: sem acentos e em minúsculas. A pesquisa vê sempre as duas formas.
  sinonimos: [
    ["shampoo", "champo"], ["shampo", "champo"], ["champu", "champo"],
    ["rimel", "mascara pestanas"], ["eyeliner", "delineador"], ["baton", "batom"], ["maquiagem", "maquilhagem"],
    ["esmalte", "verniz"], ["manicura", "manicure"],
    ["depilacao", "depiladora"], ["depilar", "depiladora"], ["epilador", "depiladora"], ["laser", "luz pulsada"],
    ["encaracolado", "caracois"], ["encaracolados", "caracois"], ["cacheado", "caracois"], ["cachos", "caracois"], ["caracol", "caracois"],
    ["placa", "prancha"], ["chapinha", "prancha"], ["alisador", "alisadora"],
    ["creme solar", "protetor solar"], ["protecao solar", "protetor solar"], ["protector", "protetor"],
    ["sem perfume", "semcheiro"], ["facial", "rosto"], ["cara", "rosto"], ["presente", "prendas"], ["presentes", "prendas"], ["estragado", "danificado"]
  ],
  // Palavras a mais de cada guia ou categoria (não aparecem em lado nenhum da página).
  guias: {
    "melhor-modelador-de-cabelo": "babyliss ferro caracois ondas frisador",
    "melhor-escova-alisadora": "escova de alisar liso",
    "verniz-gel-em-casa": "manicure unhas de gel gelinho top coat",
    "melhor-depiladora": "luz pulsada ipl buco bigode pernas axilas virilhas",
    "delineado-adele": "delineador",
    "kerastase-qual-escolher": "cabelo oleoso raiz oleosa",
    "prendas-de-natal-para-mulher": "oferecer",
    "creme-de-corpo": "locao hidratante corporal"
  },
  categorias: {
    "batons-e-lapis-de-labios": "batom",
    "modeladores": "babyliss ferro",
    "escovas-alisadoras": "escova de alisar",
    "vernizes": "unhas de gel top coat"
  },
  // Quando a palavra sozinha tem um guia certo, é esse que o Enter abre.
  exatos: { "melhor-secador-de-cabelo": "secador", "verniz-gel-em-casa": "unha", "melhor-modelador-de-cabelo": "onda" }, // no singular
  // Secções que respondem a uma pesquisa que nenhum guia tem no nome: [guia, secção, nome, palavras].
  seccoes: [["kerastase-qual-escolher", "queda-caspa", "Queda de cabelo", "queda antiqueda cair cai"]],
  paginas: [
    ["Cabeleireiros", "Todas as cidades", "cabeleireiros/", "salao saloes diretorio"],
    ["Revista", "Todos os guias", "revista/", "guias artigos"],
    ["Loja", "Todos os produtos", "loja/", "produtos"],
    ["Contacto", "Fala connosco", "contacto/", "contactos email"],
    ["Adicionar salão", "Pedido de registo", "adicionar-salao/", "registar inscrever"]
  ],
  // Códigos postais das cidades grandes, onde o prefixo do diretório é largo demais (Braga «47» apanha Amares e Vila Verde).
  postais: {
    Lisboa: ["10", "11", "12", "13", "14", "15", "16", "17", "18", "19"],
    Porto: ["40", "41", "42", "43"], Braga: ["470", "471"], Coimbra: ["300", "301", "302", "303", "304"]
  }
};
