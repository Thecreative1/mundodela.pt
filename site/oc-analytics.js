/* Mundo Dela — medição só com GoatCounter (sem cookies, sem GA4).
 *
 * - Nunca recolher dados pessoais.
 * - GOATCOUNTER_CODE tem de ser o site PRÓPRIO deste site, nunca o de outro projeto:
 *   misturar os números estragava o controlo semanal. Vazio = desligado. check.js confirma que bate
 *   com site.config.js.
 * - Caminhos dos eventos iguais aos dos homens, para se lerem da mesma forma:
 *     amazon/<tipo de página>/<slug>/<ASIN>        clique de afiliado
 *     amazon/product-foto/<slug>                   foto do produto ligada à Amazon
 *     para-loja/<tipo>/<slug>/produto/<slug>       artigo → loja
 *     amazon/store/<secção>/<ASIN>                 clique de afiliado na página da loja, por secção (01/12)
 *     loja-para-revista/<tipo>/<secção>/<guia>     loja → guia da revista (01/12)
 *     loja-categoria/<tipo>/<secção>/<categoria>   loja → categoria da loja (01/12)
 *     amazon/article/<guia>/<secção>/<ASIN>        clique de afiliado no teste ou na comparação de um guia (02/12)
 *     teste/article/<guia>/<produto>               resultado do teste de 2 perguntas de um guia (guia.js, 02/12)
 *     amazon/<tipo>/<slug ou secção>/foto/<ASIN>   clique na foto do produto (Creators API, 02/12)
 */
(function () {
  "use strict";
  var GOATCOUNTER_CODE = "mundodela";

  if (window.__ocAnalyticsLoaded) return;
  window.__ocAnalyticsLoaded = true;

  var DEBUG = /[?&]ocdebug=1/.test(location.search) ||
    location.hostname === "localhost" || location.hostname === "127.0.0.1";

  if (GOATCOUNTER_CODE && !DEBUG) {
    var gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
    document.head.appendChild(gc);
  }

  function pageContext() {
    var body = document.body || document.createElement("body");
    var type = body.getAttribute("data-page") || "";
    var slug = body.getAttribute("data-slug") || "";
    var path = location.pathname;
    if (!type) {
      if (path === "/" || path === "/index.html") type = "home";
      else if (path.indexOf("/produto/") === 0) type = "product";
      else if (path.indexOf("/revista/") === 0) type = "article";
      else if (path.indexOf("/loja/") === 0) type = "store";
      else type = "page";
    }
    if (!slug) {
      var m = path.match(/^\/(?:produto|revista|loja)\/([^\/]+)\/?/);
      if (m) slug = m[1];
    }
    return { type: type, slug: slug, path: path };
  }
  var PAGE = pageContext();

  function asin(href) {
    var m = String(href).match(/\/dp\/([A-Z0-9]{10})/i) || String(href).match(/\/gp\/product\/([A-Z0-9]{10})/i);
    return m ? m[1].toUpperCase() : "";
  }
  function slugFrom(href, segment) {
    try {
      var url = new URL(href, location.href);
      if (url.origin !== location.origin) return "";
      var m = url.pathname.match(new RegExp("/" + segment + "/([^/]+)/?"));
      return m ? m[1] : "";
    } catch (e) { return ""; }
  }

  function classify(link) {
    var href = link.href || "";
    // Na loja, a secção do link (prendas, mais-comprados, uma coleção…) entra no caminho: amazon/store/prendas/<ASIN>.
    var secaoEl = link.closest("[data-oc-secao]");
    var secao = secaoEl ? secaoEl.getAttribute("data-oc-secao") : "";
    // Nos guias, a secção junta-se ao slug (02/12): amazon/article/<guia>/teste/<ASIN>, …/lado-a-lado/<ASIN>.
    var source = PAGE.type === "article" && secao
      ? PAGE.type + "/" + (PAGE.slug || "inicio") + "/" + secao
      : PAGE.type + "/" + (secao || PAGE.slug || "inicio");
    // Contactos dos salões (perfil e cartões das cidades): clique-phone/<slug>, clique-instagram-resumo/<slug>…
    var contact = link.getAttribute("data-oc-click");
    // Foto do produto (fotos-amazon.js): amazon/article/<guia>/foto/<ASIN>, amazon/store/prendas/foto/<ASIN>…
    if (contact === "foto" && /amazon\.[a-z.]+\//i.test(href)) return "amazon/" + source + "/foto/" + (asin(href) || "sem-asin");
    if (contact && contact !== "product-foto" && (PAGE.type === "profile" || PAGE.type === "city" || PAGE.type === "hub")) {
      return "clique-" + contact + "/" + (link.getAttribute("data-oc-slug") || PAGE.slug || "sem-slug");
    }
    if (/amazon\.[a-z.]+\//i.test(href) || /amzn\.to\//i.test(href)) {
      if (link.getAttribute("data-oc-click") === "product-foto") return "amazon/product-foto/" + (PAGE.slug || asin(href) || "sem-asin");
      return "amazon/" + source + "/" + (asin(href) || "sem-asin");
    }
    // Loja → revista e loja → categoria: mostra que secções da loja encaminham para onde se decide.
    if (PAGE.type === "store" || PAGE.type === "category") {
      var guia = slugFrom(href, "revista");
      if (guia) return "loja-para-revista/" + source + "/" + guia;
      var categoria = slugFrom(href, "loja");
      if (categoria && categoria !== PAGE.slug) return "loja-categoria/" + source + "/" + categoria;
    }
    if (PAGE.type === "article" || PAGE.type === "hub") {
      var produto = slugFrom(href, "produto");
      if (produto) return "para-loja/" + source + "/produto/" + produto;
      var loja = slugFrom(href, "loja");
      if (loja) return "para-loja/" + source + "/loja/" + loja;
    }
    return "";
  }

  document.addEventListener("click", function (ev) {
    var link = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!link) return;
    var path = classify(link);
    if (!path) return;
    if (DEBUG && window.console) console.log("[oc-analytics]", path);
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: path, title: (link.textContent || "").trim().slice(0, 120), event: true });
    }
  }, true);

  window.OCAnalytics = { version: "mulher-1.0.0", page: PAGE };
})();
