// Moldura comum a todas as páginas (head, cabeçalho, rodapé, menu mobile).
// Uma só fonte para o cabeçalho e o rodapé: mudar aqui e correr os builds.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const CONFIG = require("../../site.config.js");

// Versão de um ficheiro do site (CSS, JS) pelo conteúdo: `mulher.css?v=1a2b3c4d`. O GitHub Pages deixa o browser
// guardar cada ficheiro 10 minutos; sem versão, quem já tinha o site aberto via o HTML novo com o CSS antigo
// (02/12: a foto do resultado do teste aparecia enorme). O build tira o ?v= antes de calcular o lastmod.
const versoes = {};
// Fins de linha normalizados (10/12): o build de 25/12 corre no GitHub (Linux, LF) e o commerce.css está em CRLF
// no Windows; sem isto o ?v= mudava em todas as páginas consoante a máquina.
const versao = (file) => {
  if (!versoes[file]) versoes[file] = crypto.createHash("sha1").update(fs.readFileSync(path.join(__dirname, "..", "..", "site", file), "utf8").replace(/\r\n/g, "\n")).digest("hex").slice(0, 8);
  return `${file}?v=${versoes[file]}`;
};

const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Itens do menu: {label, path}. path = null → mostrado como "em breve", sem link.
const NAV = [
  { label: "Cabeleireiros", path: "cabeleireiros/" },
  { label: "Revista", path: "revista/" },
  { label: "Loja", path: "loja/" }
];
const FOOTER_LINKS = [
  { label: "Cabeleireiros", path: "cabeleireiros/" },
  { label: "Revista", path: "revista/" },
  { label: "Loja", path: "loja/" },
  { label: "A redação", path: "autoras/" },
  { label: "Sobre", path: "sobre/" },
  { label: "Perguntas frequentes", path: "perguntas-frequentes/" },
  { label: "Privacidade", path: "privacidade/" },
  ...(require("./contacto.js").FORM ? [{ label: "Adicionar salão", path: "adicionar-salao/" }] : []),
  // Contacto (10/12): só com o formulário do Formspree ligado (FORMSPREE_ID em site.config.js).
  ...(require("./contacto.js").FORM ? [{ label: "Contacto", path: "contacto/" }] : [])
];

function header(root, current) {
  const links = NAV.map((item) => item.path
    ? `<a${item.path === current ? ' class="is-current" aria-current="page"' : ""} href="${root}${item.path}">${esc(item.label)}</a>`
    : `<span class="m-soon" aria-disabled="true">${esc(item.label)} · ${esc(item.soon)}</span>`).join("");
  return `<header class="site-header"><div class="container"><nav class="nav" aria-label="Navegação principal"><div class="nav-main-row"><a class="brand" href="${root || "./"}"><img class="brand-logo" src="${root}imagens/logo-mundodela-round.png" alt="" width="44" height="44" /><span class="brand-text"><strong>MundoDela<sup>.pt</sup></strong><span>Beleza · cabeleireiros</span></span></a><div class="nav-mobile-actions"><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="siteNavLinks" data-nav-toggle><span class="nav-toggle-label">Menu</span><span class="nav-toggle-box" aria-hidden="true"><span class="nav-toggle-line"></span><span class="nav-toggle-line"></span><span class="nav-toggle-line"></span></span></button></div></div><div class="nav-links" id="siteNavLinks">${links}</div></nav><button class="nav-backdrop" type="button" aria-label="Fechar menu" aria-hidden="true" data-nav-backdrop hidden></button></div></header>`;
}

function footer(root) {
  const links = FOOTER_LINKS.map((l) => `<a href="${root}${l.path}">${esc(l.label)}</a>`).join("");
  return `<footer><div class="container footer-shell"><div class="footer-intro"><div class="footer-brand"><img src="${root}imagens/logo-mundodela-round.png" alt="" width="36" height="36" loading="lazy" decoding="async" /><strong>MundoDela<sup>.pt</sup></strong></div><p class="m-footer-tagline">Descobre, inspira-te e cuida de ti.</p><p>Cabeleireiros perto de ti, guias de beleza e produtos de cabelo, unhas, pele e maquilhagem, escolhidos a dedo.</p></div><div class="footer-links">${links}</div></div></footer>`;
}

/**
 * Faixa ameixa do topo das páginas interiores (29/11), a mesma linguagem do hero da homepage.
 * o: { crumbs: [[label, href], …, [label]] (o último é a página atual), eyebrow, h1 (texto),
 *      lead (HTML já escapado), meta (HTML), extra (HTML: botões, ações),
 *      largura: "texto" (780 px, artigos) | "ficha" (1040 px, perfis), cover: a capa sobe para a faixa,
 *      lado: HTML à direita no computador, por baixo no telemóvel (perfil: mapa; hub: convite aos salões) }
 */
function cabeca(o) {
  const n = (o.crumbs || []).length;
  const crumbs = n ? `<nav class="m-crumbs" aria-label="Caminho">${o.crumbs.map(([l, h], i) => (i === n - 1
    ? `<span aria-current="page">${esc(l)}</span>`
    : `<a href="${h}">${esc(l)}</a><span aria-hidden="true">›</span>`)).join("")}</nav>` : "";
  const cls = ["m-pagehead", o.largura ? `m-pagehead--${o.largura}` : "", o.cover ? "m-pagehead--cover" : ""].filter(Boolean).join(" ");
  return `<header class="${cls}">
  <div class="container"><div class="m-pagehead-inner${o.lado ? " m-pagehead-inner--lado" : ""}">
    ${crumbs}
    ${o.lado ? '<div class="m-pagehead-main">' : ""}${o.eyebrow ? `<p class="m-pagehead-eyebrow">${esc(o.eyebrow)}</p>` : ""}
    <h1>${esc(o.h1)}</h1>
    ${o.lead ? `<p class="m-pagehead-lead">${o.lead}</p>` : ""}
    ${o.meta ? `<p class="m-pagehead-meta">${o.meta}</p>` : ""}
    ${o.extra || ""}${o.lado ? `
    </div>
    ${o.lado}` : ""}
  </div></div>
</header>`;
}

const NAV_SCRIPT = `<script>
(function () {
  var nav = document.querySelector(".nav"), toggle = document.querySelector("[data-nav-toggle]");
  var links = document.getElementById("siteNavLinks"), backdrop = document.querySelector("[data-nav-backdrop]");
  var label = toggle ? toggle.querySelector(".nav-toggle-label") : null;
  if (!nav || !toggle || !links) return;
  function setOpen(open) {
    var mobile = window.innerWidth <= 1100;
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    links.setAttribute("aria-hidden", String(mobile ? !open : false));
    if ("inert" in links) links.inert = mobile ? !open : false;
    if (label) label.textContent = open ? "Fechar" : "Menu";
    if (backdrop) { backdrop.hidden = !open; backdrop.setAttribute("aria-hidden", String(!open)); }
  }
  toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
  if (backdrop) backdrop.addEventListener("click", function () { setOpen(false); });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1100) setOpen(false); });
  setOpen(false);
})();
</script>`;

/**
 * Página completa.
 * opts: { path (ex.: "revista/" — "" para a homepage), title, description, main, page (data-page), slug,
 *         noindex, ogType, ogImage, jsonLd: [objetos], navCurrent }
 */
function page(opts) {
  const depth = opts.path ? opts.path.split("/").filter(Boolean).length : 0;
  // A 404 é servida em qualquer caminho: precisa de links absolutos (opts.root = "/").
  const root = opts.root != null ? opts.root : (depth ? "../".repeat(depth) : "");
  const url = CONFIG.SITE_URL + (opts.path || "");
  const ogImage = opts.ogImage || CONFIG.SITE_URL + "imagens/logo-mundodela-512.png";
  const ld = (opts.jsonLd || []).map((o) => `  <script type="application/ld+json">${JSON.stringify(o)}</script>\n`).join("");
  return `<!DOCTYPE html>
<html lang="pt-PT">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#3a2227" />
  <title>${esc(opts.title)}</title>
  <meta name="description" content="${esc(opts.description)}" />
${opts.noindex ? '  <meta name="robots" content="noindex" />\n' : ""}  <link rel="canonical" href="${url}" />
  <link rel="icon" href="${root}favicon.ico" type="image/x-icon" />
  <link rel="apple-touch-icon" href="${root}apple-touch-icon.png" />
  <meta property="og:title" content="${esc(opts.title)}" />
  <meta property="og:description" content="${esc(opts.description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:type" content="${opts.ogType || "website"}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:site_name" content="${esc(CONFIG.SITE_NAME)}" />
  <meta property="og:locale" content="pt_PT" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preload" href="${root}fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="${root}fonts/playfair-display-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${root}${versao("commerce.css")}" />
  <link rel="stylesheet" href="${root}${versao("mulher.css")}" />
${opts.extraHead || ""}${ld}  <script defer src="${root}${versao("oc-analytics.js")}"></script>
</head>
<body data-page="${esc(opts.page || "page")}"${opts.slug ? ` data-slug="${esc(opts.slug)}"` : ""} data-root="${root}">
  <a class="m-skip" href="#conteudo">Saltar para o conteúdo</a>
  <div id="app" class="page-shell">${header(root, opts.navCurrent || opts.path)}
<main id="conteudo" tabindex="-1">
${opts.main}
</main>${footer(root)}</div>
${NAV_SCRIPT}
</body>
</html>
`;
}

module.exports = { page, esc, cabeca, versao, CONFIG };
