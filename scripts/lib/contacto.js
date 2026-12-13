// Como nos contactam (10/12). Com FORMSPREE_ID em site.config.js, todos os pedidos vão para a página contacto/
// (formulário do Formspree); sem ele e com EMAIL_ATIVO, para o email; sem nenhum dos dois, os blocos não aparecem.
const CONFIG = require("../../site.config.js");

const FORM = Boolean(CONFIG.FORMSPREE_ID);
const ATIVO = FORM || Boolean(CONFIG.EMAIL_ATIVO);
const ENDPOINT = FORM ? `https://formspree.io/f/${CONFIG.FORMSPREE_ID}` : "";

// Temas do formulário: [valor, texto]. O valor vai no link (?tema=) e escolhe a opção.
const TEMAS = [
  ["ficha", "Corrigir ou retirar uma ficha"],
  ["salao", "Juntar um salão ao diretório"],
  ["cidade", "Pedir uma cidade nova"],
  ["revista", "Revista ou loja"],
  ["privacidade", "Privacidade e os teus dados"],
  ["outro", "Outro assunto"]
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// URL para contactar: a página contacto/ com o tema e a referência, ou mailto com o assunto.
function urlContacto(root, tema, sobre) {
  if (FORM) {
    const q = [tema ? `tema=${encodeURIComponent(tema)}` : "", sobre ? `sobre=${encodeURIComponent(sobre)}` : ""].filter(Boolean).join("&");
    return `${root}contacto/${q ? "?" + q : ""}`;
  }
  return `mailto:${CONFIG.EMAIL}${sobre ? "?subject=" + encodeURIComponent(sobre) : ""}`;
}

// Frase com o link: "escreve-nos pelo formulário de contacto" ou "escreve-nos para contacto@…".
function escreveNos(root, tema, sobre) {
  const href = esc(urlContacto(root, tema, sobre));
  return FORM
    ? `escreve-nos pelo <a href="${href}">formulário de contacto</a>`
    : `escreve-nos para <a href="${href}">${esc(CONFIG.EMAIL)}</a>`;
}

// Convite para juntar um salão (12/12): a página adicionar-salao/ (com a cidade já escrita) ou, sem formulário, o email.
function juntarSalao(root, texto, cidade) {
  if (!FORM) return escreveNos(root, "salao", `Novo salão${cidade ? ` em ${cidade}` : ""}`);
  return `<a href="${root}adicionar-salao/${cidade ? `?cidade=${encodeURIComponent(cidade)}` : ""}">${esc(texto)}</a>`;
}

// Versão em texto simples (JSON-LD, llms.txt).
const escreveNosTexto = () => FORM
  ? `escreve-nos pelo formulário de contacto (${CONFIG.SITE_URL}contacto/)`
  : `escreve-nos para ${CONFIG.EMAIL}`;

module.exports = { ATIVO, FORM, ENDPOINT, TEMAS, urlContacto, escreveNos, juntarSalao, escreveNosTexto };
