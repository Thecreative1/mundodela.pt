// Links e fotos da Amazon: as mesmas regras no build (scripts/build.js) e na publicação (scripts/fotos-amazon.js).
const CONFIG = require("../../site.config.js");

const amazonUrl = (asin) => `https://www.amazon.es/dp/${asin}` + (CONFIG.AMAZON_TAG ? `?tag=${CONFIG.AMAZON_TAG}` : "");
const AMAZON_REL = 'rel="sponsored nofollow noopener noreferrer" target="_blank"';

// Lugar de uma foto de produto (02/12). O build deixa este comentário no HTML; scripts/fotos-amazon.js troca-o
// pela foto da Creators API só na publicação, porque o endereço da foto só pode ser guardado até 24 horas.
// `tipo` escolhe o tamanho da foto: "escolha" (cartão dos guias e das categorias), "teste" (resultado do teste
// de 2 perguntas de um guia) ou "loja" (montra da loja).
const marcaFoto = (asin, tipo) => `<!--foto-amazon:${asin}:${tipo}-->`;
const marcaFotoRe = () => /<!--foto-amazon:([A-Z0-9]{10}):([a-z]+)-->/g;

module.exports = { amazonUrl, AMAZON_REL, marcaFoto, marcaFotoRe };
