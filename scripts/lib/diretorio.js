// Diretório: configuração das cidades e páginas (fichas, cidades, hub com mapa) de cada tipo de espaço.
// URLs (decisão do utilizador a 29/11, "uma pasta por tipo"): {pasta}/ (hub), {pasta}/{cidade}/, {pasta}/{slug}/.
// Hoje só há cabeleireiros (cabeleireiros/…). Tipos em scripts/data/categorias.js; fichas em scripts/data/cabeleireiros.js.
// cidades/{cidade}/ fica livre para um dia juntar todos os tipos de uma cidade.
const H = require("./horario-utils.js");
const CONTACTO = require("./contacto.js");
const { DIRETORIO } = require("../data/categorias.js");

// cp = prefixos de código postal aceites; raioKm = distância máxima ao centro (validador);
// regiao = NUTS II (Norte = distritos de Viana, Braga, Porto, Vila Real e Bragança, como nos homens).
// A ordem aqui é a ordem das cidades no hub de cada tipo e na homepage.
const CIDADES = {
  Lisboa: { slug: "lisboa", centro: [38.7223, -9.1393], raioKm: 8, cp: ["1"], em: "em Lisboa", distrito: "Lisboa", regiao: "Lisboa" },
  Porto: { slug: "porto", centro: [41.1579, -8.6291], raioKm: 8, cp: ["40", "41", "42", "43"], em: "no Porto", distrito: "Porto", regiao: "Norte" },
  Braga: { slug: "braga", centro: [41.5503, -8.4201], raioKm: 12, cp: ["47"], em: "em Braga", distrito: "Braga", regiao: "Norte" },
  Coimbra: { slug: "coimbra", centro: [40.2056, -8.4195], raioKm: 12, cp: ["30"], em: "em Coimbra", distrito: "Coimbra", regiao: "Centro" },
  Aveiro: { slug: "aveiro", centro: [40.6405, -8.6538], raioKm: 10, cp: ["380", "381"], em: "em Aveiro", distrito: "Aveiro", regiao: "Centro" },
  "Setúbal": { slug: "setubal", centro: [38.5244, -8.8882], raioKm: 10, cp: ["290", "291"], em: "em Setúbal", distrito: "Setúbal", regiao: "Lisboa" },
  Viseu: { slug: "viseu", centro: [40.6566, -7.9125], raioKm: 10, cp: ["350", "351"], em: "em Viseu", distrito: "Viseu", regiao: "Centro" },
  Leiria: { slug: "leiria", centro: [39.7436, -8.8071], raioKm: 10, cp: ["240", "241"], em: "em Leiria", distrito: "Leiria", regiao: "Centro" },
  Faro: { slug: "faro", centro: [37.0194, -7.9304], raioKm: 10, cp: ["800"], em: "em Faro", distrito: "Faro", regiao: "Algarve" },
  "Évora": { slug: "evora", centro: [38.5714, -7.9135], raioKm: 10, cp: ["700"], em: "em Évora", distrito: "Évora", regiao: "Alentejo" },
  "Viana do Castelo": { slug: "viana-do-castelo", centro: [41.694, -8.833], raioKm: 10, cp: ["490"], em: "em Viana do Castelo", distrito: "Viana do Castelo", regiao: "Norte" },
  "Vila Real": { slug: "vila-real", centro: [41.301, -7.743], raioKm: 10, cp: ["500"], em: "em Vila Real", distrito: "Vila Real", regiao: "Norte" },
  "Bragança": { slug: "braganca", centro: [41.806, -6.757], raioKm: 10, cp: ["530"], em: "em Bragança", distrito: "Bragança", regiao: "Norte" },
  Guarda: { slug: "guarda", centro: [40.537, -7.267], raioKm: 10, cp: ["630"], em: "na Guarda", distrito: "Guarda", regiao: "Centro" },
  "Castelo Branco": { slug: "castelo-branco", centro: [39.824, -7.493], raioKm: 10, cp: ["600"], em: "em Castelo Branco", distrito: "Castelo Branco", regiao: "Centro" },
  "Santarém": { slug: "santarem", centro: [39.237, -8.686], raioKm: 10, cp: ["200"], em: "em Santarém", distrito: "Santarém", regiao: "Alentejo" },
  Portalegre: { slug: "portalegre", centro: [39.296, -7.429], raioKm: 10, cp: ["730"], em: "em Portalegre", distrito: "Portalegre", regiao: "Alentejo" },
  Beja: { slug: "beja", centro: [38.015, -7.864], raioKm: 10, cp: ["780"], em: "em Beja", distrito: "Beja", regiao: "Alentejo" },
  Funchal: { slug: "funchal", centro: [32.651, -16.91], raioKm: 10, cp: ["900", "905", "902", "906"], em: "no Funchal", distrito: "Madeira", regiao: "Ilhas" },
  "Ponta Delgada": { slug: "ponta-delgada", centro: [37.743, -25.669], raioKm: 10, cp: ["950"], em: "em Ponta Delgada", distrito: "Açores", regiao: "Ilhas" },
  "Angra do Heroísmo": { slug: "angra-do-heroismo", centro: [38.655, -27.218], raioKm: 10, cp: ["970"], em: "em Angra do Heroísmo", distrito: "Açores", regiao: "Ilhas" },
  Horta: { slug: "horta", centro: [38.534, -28.629], raioKm: 10, cp: ["990"], em: "na Horta", distrito: "Açores", regiao: "Ilhas" },
  "Guimarães": { slug: "guimaraes", centro: [41.442, -8.295], raioKm: 10, cp: ["480","481"], em: "em Guimarães", distrito: "Braga", regiao: "Norte" },
  "Vila Nova de Famalicão": { slug: "vila-nova-de-famalicao", centro: [41.408, -8.52], raioKm: 10, cp: ["476","477"], em: "em Vila Nova de Famalicão", distrito: "Braga", regiao: "Norte" },
  "Barcelos": { slug: "barcelos", centro: [41.532, -8.619], raioKm: 10, cp: ["475"], em: "em Barcelos", distrito: "Braga", regiao: "Norte" },
  "Caldas da Rainha": { slug: "caldas-da-rainha", centro: [39.403, -9.135], raioKm: 10, cp: ["250"], em: "nas Caldas da Rainha", distrito: "Leiria", regiao: "Centro" },
  "Figueira da Foz": { slug: "figueira-da-foz", centro: [40.15, -8.858], raioKm: 10, cp: ["308","309"], em: "na Figueira da Foz", distrito: "Coimbra", regiao: "Centro" },
  "Covilhã": { slug: "covilha", centro: [40.281, -7.505], raioKm: 10, cp: ["620"], em: "na Covilhã", distrito: "Castelo Branco", regiao: "Centro" },
  "Tomar": { slug: "tomar", centro: [39.604, -8.415], raioKm: 10, cp: ["230"], em: "em Tomar", distrito: "Santarém", regiao: "Centro" },
  "Chaves": { slug: "chaves", centro: [41.740, -7.471], raioKm: 10, cp: ["540"], em: "em Chaves", distrito: "Vila Real", regiao: "Norte" },
  "Portimão": { slug: "portimao", centro: [37.138, -8.537], raioKm: 10, cp: ["850"], em: "em Portimão", distrito: "Faro", regiao: "Algarve" },
  "Loulé": { slug: "loule", centro: [37.139, -8.023], raioKm: 10, cp: ["810"], em: "em Loulé", distrito: "Faro", regiao: "Algarve" },
  "Albufeira": { slug: "albufeira", centro: [37.089, -8.247], raioKm: 10, cp: ["820"], em: "em Albufeira", distrito: "Faro", regiao: "Algarve" },
  "Câmara de Lobos": { slug: "camara-de-lobos", centro: [32.648, -16.975], raioKm: 10, cp: ["930"], em: "em Câmara de Lobos", distrito: "Madeira", regiao: "Ilhas" },
  "Machico": { slug: "machico", centro: [32.716, -16.767], raioKm: 10, cp: ["920"], em: "em Machico", distrito: "Madeira", regiao: "Ilhas" },
  "Lagos": { slug: "lagos", centro: [37.102, -8.674], raioKm: 10, cp: ["860"], em: "em Lagos", distrito: "Faro", regiao: "Algarve" },
  "Tavira": { slug: "tavira", centro: [37.126, -7.649], raioKm: 10, cp: ["880"], em: "em Tavira", distrito: "Faro", regiao: "Algarve" },
  "Abrantes": { slug: "abrantes", centro: [39.463, -8.197], raioKm: 10, cp: ["220"], em: "em Abrantes", distrito: "Santarém", regiao: "Centro" },
  "Ponte de Sor": { slug: "ponte-de-sor", centro: [39.252, -8.012], raioKm: 10, cp: ["740"], em: "em Ponte de Sor", distrito: "Portalegre", regiao: "Alentejo" },
  "Elvas": { slug: "elvas", centro: [38.881, -7.162], raioKm: 10, cp: ["735"], em: "em Elvas", distrito: "Portalegre", regiao: "Alentejo" },
  "Estremoz": { slug: "estremoz", centro: [38.842, -7.586], raioKm: 10, cp: ["710"], em: "em Estremoz", distrito: "Évora", regiao: "Alentejo" },
  "Moura": { slug: "moura", centro: [38.142, -7.451], raioKm: 10, cp: ["786"], em: "em Moura", distrito: "Beja", regiao: "Alentejo" },
  "Serpa": { slug: "serpa", centro: [37.944, -7.598], raioKm: 10, cp: ["783"], em: "em Serpa", distrito: "Beja", regiao: "Alentejo" },
  "Macedo de Cavaleiros": { slug: "macedo-de-cavaleiros", centro: [41.538, -6.962], raioKm: 10, cp: ["534"], em: "em Macedo de Cavaleiros", distrito: "Bragança", regiao: "Norte" },
  "Mirandela": { slug: "mirandela", centro: [41.488, -7.185], raioKm: 10, cp: ["537"], em: "em Mirandela", distrito: "Bragança", regiao: "Norte" },
  "Valpaços": { slug: "valpacos", centro: [41.607, -7.31], raioKm: 10, cp: ["543"], em: "em Valpaços", distrito: "Vila Real", regiao: "Norte" },
  "Vila Pouca de Aguiar": { slug: "vila-pouca-de-aguiar", centro: [41.502, -7.643], raioKm: 10, cp: ["545"], em: "em Vila Pouca de Aguiar", distrito: "Vila Real", regiao: "Norte" },
  "Lamego": { slug: "lamego", centro: [41.097, -7.81], raioKm: 10, cp: ["510"], em: "em Lamego", distrito: "Viseu", regiao: "Norte" },
  "Seia": { slug: "seia", centro: [40.421, -7.704], raioKm: 10, cp: ["627"], em: "em Seia", distrito: "Guarda", regiao: "Centro" },
  "Gouveia": { slug: "gouveia", centro: [40.494, -7.592], raioKm: 10, cp: ["629"], em: "em Gouveia", distrito: "Guarda", regiao: "Centro" },
  "Fundão": { slug: "fundao", centro: [40.139, -7.501], raioKm: 10, cp: ["623"], em: "no Fundão", distrito: "Castelo Branco", regiao: "Centro" },
  "Ribeira Brava": { slug: "ribeira-brava", centro: [32.671, -17.065], raioKm: 10, cp: ["935"], em: "na Ribeira Brava", distrito: "Madeira", regiao: "Ilhas" },
  "Santa Cruz": { slug: "santa-cruz", centro: [32.688, -16.794], raioKm: 10, cp: ["910"], em: "em Santa Cruz", distrito: "Madeira", regiao: "Ilhas" }
};
// No Norte pesquisa-se bem mais "cabeleireira" (Trends 12 meses, 27/11/2026: Braga ~26 e Porto ~22 por cada 100
// "cabeleireiro", contra ~9 em Lisboa e ~2 em Coimbra). "Cabeleireiro" continua primeiro (4× mais) e o plural
// "cabeleireiras" quase não se pesquisa. Os perfis ficam neutros: "cabeleireira" num salão como
// "Cabeleireiro Pedro Ferreira" estaria errado.
const usaFeminino = (cid) => cid.regiao === "Norte";
// Só os tipos com `nomeNorte` (hoje, cabeleireiro) mudam no Norte.
const rotulo = (cat, cid) => (usaFeminino(cid) && cat.nomeNorte ? cat.nomeNorte : cat.nome);
const MIN_FICHAS_CIDADE = 3;
const REGIOES_MAPA = ["Norte", "Centro", "Lisboa", "Alentejo", "Algarve", "Madeira", "Açores"];
const regiaoMapa = (nome) => {
  const cidade = CIDADES[nome];
  return cidade.regiao === "Ilhas" ? cidade.distrito : cidade.regiao;
};

// Tipos de cada ficha: `categorias` (o 1.º é o principal e decide a pasta da ficha). Sem o campo, é cabeleireiro.
const categoriasDe = (c) => (Array.isArray(c.categorias) && c.categorias.length ? c.categorias : ["cabeleireiro"]);
const principal = (c) => DIRETORIO[categoriasDe(c)[0]];
const urlPerfil = (c) => `${principal(c).pasta}/${c.slug}/`;
const maiuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// "a", "a e b", "a, b e c"
const listaE = (xs) => (xs.length > 1 ? xs.slice(0, -1).join(", ") + " e " + xs[xs.length - 1] : xs[0] || "");

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const dataPt = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} de ${MESES[m - 1]} de ${y}`; };
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const SCHEMA_DIAS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hh = (t) => { const [h, m] = t.split(":"); return Number(h) + "h" + (m === "00" ? "" : m); };

const { cabeca, versao } = require("./layout.js");
const ICO_PIN = '<svg class="m-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const ICO_RELOGIO = '<svg class="m-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 7.5V12l3 2"/></svg>';

const km = (a, b) => {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
};

// ── Mapa (Leaflet + mosaicos Esri) ───────────────────────────────────
const MAPA_HEAD = `  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" integrity="sha512-h9FcoyWjHcOcmEVkxOfTLnmZFWIH0iZhZT1H2TbOq55xssQGEJHEaIm+PgoUaZbRvQTNTluNOEfb1ZRy6D3BOw==" crossorigin="anonymous" />
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js" integrity="sha512-puJW3E/qXDqYp9IfhAI54BJEaWIfloJ7JWs7OeD5i6ruC9JZL1gERT1wjtwXFlh7CjE7ZJ+/vcRZRkIYIb6p4g==" crossorigin="anonymous"></script>
`;
function mapa(pontos, root, rotuloMapa) {
  const dados = pontos.map((c) => {
    const cidade = CIDADES[c.city];
    const area = cidade.regiao === "Ilhas" ? cidade.distrito : "Continente";
    const aproximada = c.fontes?.some((fonte) => fonte.startsWith("OpenStreetMap: localização aproximada na rua"));
    return [c.coords[0], c.coords[1], c.nome, `${root}${urlPerfil(c)}`, c.zone || c.city, area, !!aproximada];
  });
  const areas = [...new Set(dados.map((p) => p[5]))];
  const atalhos = areas.length > 1 ? `<div data-map-areas hidden><div class="m-salon-actions" role="group" aria-label="Zonas do mapa">
    ${["Portugal", ...areas].map((area) => `<button class="m-chip" type="button" data-map-area="${esc(area)}" aria-controls="mapa">${esc(area)}</button>`).join("")}
  </div></div>` : "";
  return `<div class="m-map-shell">${atalhos}<div id="mapa" class="m-map" role="region" aria-label="Mapa: ${esc(rotuloMapa)}"></div><p class="m-map-note">Mapa: mosaicos © Esri. Dados: © <a href="https://www.openstreetmap.org/copyright" rel="noopener">contribuidores do OpenStreetMap</a>.</p></div>
<script>
window.addEventListener("load", function () {
  var el = document.getElementById("mapa");
  if (!el || !window.L) { if (el) el.innerHTML = '<p class="m-map-fallback">O mapa não carregou. A lista está abaixo.</p>'; return; }
  var pts = ${JSON.stringify(dados)};
  var map = L.map(el, { scrollWheelZoom: false });
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 18, attribution: "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS, OpenStreetMap contributors"
  }).addTo(map);
  pts.forEach(function (p) {
    var m = L.circleMarker([p[0], p[1]], { radius: 8, color: "#fdf8f5", weight: 2, fillColor: "#8e3f43", fillOpacity: 0.95 }).addTo(map);
    var a = document.createElement("a"); a.href = p[3]; a.textContent = p[2];
    var d = document.createElement("div"); d.appendChild(a); var s = document.createElement("span"); s.textContent = p[4] + (p[6] ? " · Localização aproximada na rua" : ""); d.appendChild(document.createElement("br")); d.appendChild(s);
    m.bindPopup(d);
  });
  function verArea(area) {
    var bounds = pts.filter(function (p) { return area === "Portugal" || p[5] === area; }).map(function (p) { return [p[0], p[1]]; });
    if (bounds.length === 1) map.setView(bounds[0], 15); else map.fitBounds(bounds, { padding: [28, 28], maxZoom: 15 });
  }
  var atalhos = el.parentElement.querySelector("[data-map-areas]");
  if (atalhos) {
    atalhos.hidden = false;
    atalhos.addEventListener("click", function (ev) {
      var botao = ev.target.closest("[data-map-area]");
      if (botao) verArea(botao.dataset.mapArea);
    });
  }
  verArea("Portugal");
});
</script>`;
}

// ── Peças ───────────────────────────────────────────────────────────
function semana(c) {
  return c.horario ? H.parsePt(c.horario) : null;
}
function resumoHorario(c) {
  return c.horario ? c.horario : "Horário ainda por confirmar";
}
function linksDoSalao(c) {
  const out = [];
  if (c.booking) out.push({ tipo: "booking", label: "Marcar online", href: c.booking });
  if (c.whatsapp) out.push({ tipo: "whatsapp", label: "WhatsApp", href: c.whatsapp });
  if (c.instagram) out.push({ tipo: "instagram", label: "Instagram", href: c.instagram });
  if (c.facebook) out.push({ tipo: "facebook", label: "Facebook", href: c.facebook });
  if (c.website) out.push({ tipo: "website", label: "Site", href: c.website });
  return out;
}
// Salões sem ficha no Google Maps (confirmados pelas redes sociais, `sem_maps: true`): procurar só a morada,
// senão o Maps mostrava outro sítio com nome parecido.
const mapsUrl = (c) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.sem_maps ? c.morada : `${c.nome}, ${c.morada}`);
// De onde vêm os dados da ficha, dito na página, quando não vêm do Google Maps (`confirmada_em`: a página do
// próprio salão no Instagram, no Facebook ou no site dele).
const confirmadaEm = (c) => {
  if (!c.sem_maps) return "";
  const casa = DIRETORIO[categoriasDe(c)[0]].casa;
  return c.confirmada_em === "site" ? ` no site do ${casa}` : ` na página do ${casa} no ${c.confirmada_em}`;
};
const telHref = (t) => "tel:" + t.replace(/\s+/g, "");

function cartaoSalao(c, root) {
  return `<article class="m-salon">
  <h3><a href="${root}${urlPerfil(c)}">${esc(c.nome)}</a></h3>
  ${c.zone ? `<p class="m-salon-zone">${esc(c.zone)}</p>` : ""}
  <p class="m-salon-line m-salon-where">${ICO_PIN}<span>${esc(c.morada)}</span></p>
  <p class="m-salon-line m-salon-hours">${ICO_RELOGIO}<span>${esc(resumoHorario(c))}</span></p>
  ${abreSabadoTarde(c) ? `<p class="m-salon-badges"><span class="m-badge">Abre ao sábado à tarde</span></p>` : ""}
  <div class="m-salon-actions">${c.telefone ? `<a class="m-chip" href="${telHref(c.telefone)}" data-oc-click="phone" data-oc-slug="${c.slug}">Ligar</a>` : ""}<a class="m-chip m-chip--ghost" href="${root}${urlPerfil(c)}">Ver ficha</a></div>
</article>`;
}

// ── Perfil ──────────────────────────────────────────────────────────
// comPerfil: só as fichas que têm página (os vizinhos têm de ter ficha para onde ligar).
function perfil(c, comPerfil, CONFIG) {
  const cid = CIDADES[c.city];
  const catKey = categoriasDe(c)[0];
  const cat = DIRETORIO[catKey];
  const root = "../../";
  const url = CONFIG.SITE_URL + urlPerfil(c);
  const urlCidade = `${cat.pasta}/${cid.slug}/`;
  const onde = c.zone ? `${c.zone}, ${c.city}` : c.city;
  const sem = semana(c);
  const links = linksDoSalao(c);
  const piloto = c.city === "Albufeira" && catKey === "cabeleireiro";
  const marcacao = links.find((l) => l.tipo === "booking" || l.tipo === "whatsapp");
  const linkContacto = (l, classe) => `<a class="btn ${classe}" href="${esc(l.href)}" rel="nofollow noopener" target="_blank" data-oc-click="${l.tipo}-resumo">${esc(l.label)} ↗</a>`;
  const ligar = (classe) => c.telefone ? `<a class="btn ${classe}" href="${telHref(c.telefone)}" data-oc-click="phone-resumo">Ligar ${esc(c.telefone)}</a>` : "";
  const vizinhos = comPerfil.filter((o) => o.city === c.city && o.slug !== c.slug && categoriasDe(o).includes(catKey))
    .sort((a, b) => km(a.coords, c.coords) - km(b.coords, c.coords)).slice(0, 6);
  const tipos = [...new Set(categoriasDe(c).map((k) => DIRETORIO[k].schema))];

  const partes = ["morada"];
  if (c.telefone) partes.push("telefone");
  if (c.horario) partes.push("horário");
  if (links.length) partes.push("redes sociais");
  const lista = partes.length > 1 ? partes.slice(0, -1).join(", ") + " e " + partes[partes.length - 1] : partes[0];
  const description = `${c.nome}, ${cat.singular} em ${onde}: ${lista}. Ficha confirmada a ${dataPt(c.ultima_validacao)}.`;

  const horarioHtml = sem
    ? `<table class="m-hours"><tbody>${sem.map((ivs, d) => `<tr data-d="${d}"><th scope="row">${DIAS[d]}</th><td>${ivs.length ? ivs.map((i) => `${hh(i[0])}–${hh(i[1])}`).join(" e ") : "Fechado"}</td></tr>`).join("")}</tbody></table>
<p class="m-source">${c.horario_fonte.url ? `Fonte do horário: <a href="${esc(c.horario_fonte.url)}" rel="noopener">${esc(c.horario_fonte.nome)}</a>, consultada` : `Segundo o ${esc(c.horario_fonte.nome)}, consultado`} a ${dataPt(c.horario_fonte.data)}. Confirma antes de ir.</p>
<script>(function () { var d = (new Date().getDay() + 6) % 7, r = document.querySelector('.m-hours tr[data-d="' + d + '"]'); if (!r) return; r.classList.add("is-today"); var th = r.querySelector("th"), s = document.createElement("span"); s.className = "m-today"; s.textContent = "hoje"; th.appendChild(s); })();</script>`
    : `<p>O horário ainda não está confirmado. Liga antes de ir${c.telefone ? "" : ` ou vê as redes do ${cat.casa}`}.</p>`;

  const contactos = [
    `<div><dt>Morada</dt><dd>${esc(c.morada)}<br /><a href="${mapsUrl(c)}" rel="noopener" target="_blank" data-oc-click="mapa">Abrir no Google Maps ↗</a></dd></div>`,
    c.telefone ? `<div><dt>Telefone</dt><dd><a href="${telHref(c.telefone)}" data-oc-click="phone">${esc(c.telefone)}</a></dd></div>` : "",
    ...links.map((l) => `<div><dt>${esc(l.label)}</dt><dd><a href="${esc(l.href)}" rel="nofollow noopener" target="_blank" data-oc-click="${l.tipo}">${esc(l.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))} ↗</a></dd></div>`)
  ].join("");

  const acoes = `<section class="m-pagehead-actions" aria-labelledby="pronto">
      <h2 id="pronto">Pronta para marcar?</h2>${piloto && sem ? '\n      <p data-ready-hours hidden></p>' : ""}
      <div class="m-ready-actions">
        ${piloto && marcacao ? linkContacto(marcacao, "btn-primary") + ligar("btn-secondary") : ligar("btn-primary")}
        ${!piloto && links[0] ? linkContacto(links[0], "btn-secondary") : ""}
        <a class="btn btn-secondary" href="${mapsUrl(c)}" rel="noopener" target="_blank" data-oc-click="mapa-resumo">Como chegar ↗</a>
      </div>
    </section>`;
  const main = `${cabeca({
    largura: "ficha",
    crumbs: [["Início", root], [cat.nome, `${root}${cat.pasta}/`], [c.city, root + urlCidade], [c.nome]],
    eyebrow: `${maiuscula(cat.singular)} ${c.zone ? `· ${c.zone}, ${c.city}` : cid.em}`,
    h1: c.nome,
    lead: `${maiuscula(listaE(["morada", c.telefone && "telefone", c.horario && "horário"].filter(Boolean)))} de ${esc(c.nome)}, ${esc(c.zone ? `em ${c.zone}, ${c.city}` : cid.em)}.`,
    extra: acoes
  })}
<div class="container m-article-wrap">
<article class="m-article m-profile">
  <div class="m-profile-grid">
    <section class="m-section" aria-labelledby="contactos">
      <h2 id="contactos">Contactos</h2>
      <dl class="m-contacts">${contactos}</dl>
    </section>

    <section class="m-section" aria-labelledby="horario">
      <h2 id="horario">Horário</h2>
      ${horarioHtml}
    </section>
  </div>${piloto && sem ? `

  <script>
  (function () {
    const weekday = new Intl.DateTimeFormat("en", { weekday: "short", timeZone: "Europe/Lisbon" }).format(new Date());
    const index = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(weekday);
    const hours = document.querySelector('.m-hours tr[data-d="' + index + '"] td');
    const summary = document.querySelector("[data-ready-hours]");
    if (!hours || !summary) return;
    summary.textContent = "Horário habitual de hoje · " + hours.textContent;
    summary.hidden = false;
  })();
  </script>` : ""}${piloto ? `

  <aside class="m-section" aria-labelledby="cuidados-guia">
    <h2 id="cuidados-guia">Cuida do cabelo entre visitas</h2>
    <p>Se as pontas ficam secas entre lavagens, vê <a class="m-card-link" href="${root}revista/melhor-mascara-de-cabelo/" data-oc-click="guia-mascara-de-cabelo">como escolher uma máscara para o teu cabelo</a>.</p>
  </aside>` : ""}

  ${CONTACTO.ATIVO ? `<aside class="m-owner">
    <h2>Trabalhas neste ${esc(cat.casa)}?</h2>
    <p>Corrige ou completa esta ficha (horário, Instagram, marcação online): ${CONTACTO.escreveNos(root, "ficha", `Ficha: ${c.nome} (${c.city})`)}. É grátis.</p>
  </aside>` : ""}

  ${vizinhos.length ? `<section class="m-section" aria-labelledby="perto">
    <h2 id="perto">Mais ${esc(rotulo(cat, cid).toLowerCase())} ${esc(cid.em)}</h2>
    <div class="m-salons">${vizinhos.map((v) => cartaoSalao(v, root)).join("\n")}</div>
    <p><a class="m-card-link" href="${root}${urlCidade}">Ver todos os ${esc(cat.curto)} ${esc(cid.em)} →</a></p>
  </section>` : ""}

  <p class="m-source">Ficha confirmada a ${dataPt(c.ultima_validacao)}${esc(confirmadaEm(c))}. Base: © <a href="https://www.openstreetmap.org/copyright" rel="noopener">contribuidores do OpenStreetMap</a> (ODbL).</p>
</article>
</div>`;

  const ld = {
    "@context": "https://schema.org", "@type": tipos.length > 1 ? tipos : tipos[0], name: c.nome, url,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.morada.replace(new RegExp(`,?\\s*${c.codigo_postal} ${c.city}$`), ""),
      postalCode: c.codigo_postal, addressLocality: c.city, addressRegion: cid.distrito, addressCountry: "PT"
    },
    geo: { "@type": "GeoCoordinates", latitude: c.coords[0], longitude: c.coords[1] }
  };
  if (c.telefone) ld.telephone = c.telefone.replace(/\s+/g, "");
  const specs = sem ? H.toSchemaSpecs(sem) : null;
  if (specs) ld.openingHoursSpecification = specs;
  const same = [c.instagram, c.facebook, c.website].filter(Boolean);
  if (same.length) ld.sameAs = same;

  return {
    path: urlPerfil(c),
    page: "profile",
    slug: c.slug,
    title: `${c.nome} – ${cat.singular} em ${c.city} | ${CONFIG.SITE_NAME}`,
    description,
    navCurrent: `${cat.pasta}/`,
    main,
    jsonLd: [ld, {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: CONFIG.SITE_URL },
        { "@type": "ListItem", position: 2, name: cat.nome, item: `${CONFIG.SITE_URL}${cat.pasta}/` },
        { "@type": "ListItem", position: 3, name: c.city, item: CONFIG.SITE_URL + urlCidade },
        { "@type": "ListItem", position: 4, name: c.nome, item: url }
      ]
    }]
  };
}

// ── Página de cidade ────────────────────────────────────────────────
function abreSabadoTarde(c) { const s = semana(c); return !!(s && s[5].some(([, fecha]) => fecha > "13:30")); }
function fechaSegunda(c) { const s = semana(c); return !!(s && !s[0].length); }

// outros: [{ nome, url, n }] dos outros tipos com página nesta cidade (url relativa à raiz do site).
// guias: [{ nome, url }] dos guias da revista ligados a este tipo (05/12: só os de cabelo, nos cabeleireiros).
function paginaCidade(nome, lista, catKey, CONFIG, outros = [], guias = []) {
  const cid = CIDADES[nome];
  const cat = DIRETORIO[catKey];
  const root = "../../";
  const path = `${cat.pasta}/${cid.slug}/`;
  const url = CONFIG.SITE_URL + path;
  const fem = usaFeminino(cid) && cat.procuraNorte;
  const rot = rotulo(cat, cid);
  const n = lista.length;
  const sabTarde = lista.filter(abreSabadoTarde).length;
  const segunda = lista.filter(fechaSegunda).length;
  const insta = lista.filter((c) => c.instagram).length;
  const ultima = lista.map((c) => c.ultima_validacao).sort().pop();
  const factos = [
    sabTarde ? `${sabTarde} ${sabTarde === 1 ? "abre" : "abrem"} ao sábado à tarde` : "",
    segunda ? `${segunda} ${segunda === 1 ? "fecha" : "fecham"} à segunda-feira` : "",
    insta ? `${insta} ${insta === 1 ? "tem" : "têm"} Instagram` : ""
  ].filter(Boolean);
  const ordenada = lista.slice().sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  // O que as fichas têm, dito com rigor (01/12): nem todas têm telefone ou horário confirmado.
  const comTel = lista.filter((c) => c.telefone).length;
  const comHor = lista.filter((c) => c.horario).length;
  const comQue = comTel === n && comHor === n
    ? "com morada, telefone e horário"
    : comTel === n ? `todos com morada e telefone, ${comHor} com horário`
      : comHor === n ? `todos com morada e horário, ${comTel} com telefone`
        : `todos com morada, ${comTel} com telefone e ${comHor} com horário`;

  const main = `${cabeca({
    crumbs: [["Início", root], [cat.nome, `${root}${cat.pasta}/`], [nome]],
    eyebrow: `Diretório · ${nome}`,
    h1: `${rot} ${cid.em}`,
    lead: `${fem ? `Procuras ${cat.procuraNorte} ${esc(cid.em)}? ` : ""}${n} ${esc(cat.plural)} ${esc(cid.em)} confirmados um a um, ${comQue}${factos.length ? `. Destes, ${factos.length > 1 ? factos.slice(0, -1).join(", ") + " e " + factos[factos.length - 1] : factos[0]}` : ""}.`
  })}
<div class="container m-hub">
  ${mapa(lista, root, `${rot} ${cid.em}`)}
  <section class="m-section" aria-labelledby="lista">
    <h2 id="lista">Os ${n} ${esc(cat.curto)}</h2>
    <div class="m-salons m-salons--grid">${ordenada.map((c) => cartaoSalao(c, root)).join("\n")}</div>
  </section>
  ${outros.length ? `<nav class="m-also" aria-label="Também ${esc(cid.em)}">
    <h2>Também ${esc(cid.em)}</h2>
    <div class="m-also-links">${outros.map((o) => `<a href="${root}${o.url}">${esc(o.nome)} <span>${o.n}</span></a>`).join("")}</div>
  </nav>` : ""}
  ${guias.length ? `<nav class="m-also m-also--guias" aria-labelledby="guias-revista">
    <h2 id="guias-revista">Para cuidares do cabelo entre visitas</h2>
    <p>Os guias da revista ajudam-te a escolher o que usar em casa, do secador ao óleo.</p>
    <div class="m-also-links">${guias.map((g) => `<a href="${root}${g.url}">${esc(g.nome)}</a>`).join("")}</div>
  </nav>` : ""}
  ${CONTACTO.ATIVO ? `<aside class="m-owner">
    <h2>Falta o teu ${esc(cat.casa)}?</h2>
    <p>Estamos a juntar os ${esc(cat.procuraPlural)} ${esc(cid.em)} um a um. Se o teu ainda não está, ${CONTACTO.escreveNos(root, "salao", `Novo ${cat.casa} em ${nome}`)} com o nome e a morada. É grátis.</p>
  </aside>` : ""}
  <p class="m-source">Fichas confirmadas até ${dataPt(ultima)}. Base: © <a href="https://www.openstreetmap.org/copyright" rel="noopener">contribuidores do OpenStreetMap</a> (ODbL).</p>
</div>`;

  return {
    path,
    page: "city",
    slug: cid.slug,
    title: `${rot} ${cid.em}: ${n} ${cat.curto} com morada e horário | ${CONFIG.SITE_NAME}`,
    description: `${fem ? `Procuras ${cat.procuraNorte} ${cid.em}? ` : ""}${n} ${fem ? cat.curto : `${cat.procuraPlural} ${cid.em}`} confirmados um a um, com morada e mapa. Consulta também os contactos e horários disponíveis.`,
    navCurrent: `${cat.pasta}/`,
    extraHead: MAPA_HEAD,
    main,
    jsonLd: [
      {
        "@context": "https://schema.org", "@type": "CollectionPage", name: `${rot} ${cid.em}`, url,
        mainEntity: { "@type": "ItemList", numberOfItems: n, itemListElement: ordenada.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: CONFIG.SITE_URL + urlPerfil(c), name: c.nome })) }
      },
      {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: CONFIG.SITE_URL },
          { "@type": "ListItem", position: 2, name: cat.nome, item: `${CONFIG.SITE_URL}${cat.pasta}/` },
          { "@type": "ListItem", position: 3, name: nome, item: url }
        ]
      }
    ]
  };
}

// ── Hub de um tipo ({pasta}/): todas as cidades com página, com mapa ──────────────
const EXPLORADOR_HEAD = `${MAPA_HEAD}
  <link rel="stylesheet" href="../${versao("mapa-diretorio.css")}" />
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/leaflet.markercluster.min.js" integrity="sha512-TiMWaqipFi2Vqt4ugRzsF8oRoGFlFFuqIi30FFxEPNw58Ov9mOy6LgC05ysfkxwLE0xVeZtmr92wVg9siAFRWA==" crossorigin="anonymous"></script>
  <script defer src="../${versao("mapa-diretorio.js")}"></script>`;

function exploradorCabeleireiros(todos) {
  const regiao = (c) => regiaoMapa(c.city);
  const saloes = todos.slice().sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  return `<section id="explorar" class="m-explore" aria-label="Pesquisa e mapa de cabeleireiros">
  <div class="m-explore-panel">
    <div data-explore-controls hidden>
      <form class="m-explore-search">
        <label for="pesquisa-saloes">Procura por cidade, zona ou nome</label>
        <input id="pesquisa-saloes" type="search" />
        <button class="btn btn-primary" type="submit">Procurar</button>
        <button class="m-chip m-chip--ghost" type="button" data-nearby hidden>Perto de mim</button>
      </form>
      <div class="m-explore-regions" role="group" aria-label="Filtrar por região">
        <button class="m-chip" type="button" data-region="" aria-pressed="true">Portugal</button>
        ${REGIOES_MAPA.filter((r) => todos.some((c) => regiao(c) === r)).map((r) => `<button class="m-chip" type="button" data-region="${esc(r)}" aria-pressed="false">${esc(r)} (${todos.filter((c) => regiao(c) === r).length})</button>`).join("")}
      </div>
    </div>
    <h2>Resultados <span data-result-count></span></h2>
    <p data-result-message role="status"></p>
    <ul class="m-explore-list">
      ${saloes.map((c) => `<li data-salao="${esc(c.nome)}" data-city="${esc(c.city)}" data-zone="${esc(c.zone)}" data-salon-region="${esc(regiao(c))}" data-coords="${c.coords.join(",")}" data-approximate="${c.fontes?.some((f) => f.startsWith("OpenStreetMap: localização aproximada")) ? "true" : "false"}">
        ${cartaoSalao(c, "../")}
        <button class="m-chip m-chip--ghost" type="button" data-show-marker aria-controls="mapa" hidden>Ver no mapa</button>
      </li>`).join("")}
    </ul>
  </div>
  <div class="m-explore-map">
    <div id="mapa" class="m-map" role="region" aria-label="Mapa de cabeleireiros"><p class="m-map-fallback">Consulta a lista para encontrar um salão.</p></div>
    <p class="m-map-note">Mapa: mosaicos © Esri. Dados: © <a href="https://www.openstreetmap.org/copyright" rel="noopener">contribuidores do OpenStreetMap</a>.</p>
  </div>
</section>`;
}

function hub(porCidade, todos, catKey, CONFIG) {
  const cat = DIRETORIO[catKey];
  const root = "../";
  const nomes = Object.keys(porCidade);
  const listaCidades = nomes.length > 1 ? nomes.slice(0, -1).join(", ") + " e " + nomes[nomes.length - 1] : nomes[0];
  const cartaoCidade = (nome) => `<article class="m-card">
      <span class="m-tag">${porCidade[nome].length} ${esc(cat.curto)}</span>
      <h3><a href="${CIDADES[nome].slug}/">${esc(rotulo(cat, CIDADES[nome]))} ${esc(CIDADES[nome].em)}</a></h3>
    </article>`;
  const cidadesPorRegiao = REGIOES_MAPA.map((regiao) => {
    const cidades = nomes.filter((nome) => regiaoMapa(nome) === regiao).sort((a, b) => a.localeCompare(b, "pt"));
    if (!cidades.length) return "";
    return `<details class="m-explore-city-group"><summary>${esc(regiao)} <span>${cidades.length} ${cidades.length === 1 ? "cidade" : "cidades"}</span></summary>
    <div class="m-cards">${cidades.map(cartaoCidade).join("")}</div></details>`;
  }).join("");
  const main = `${cabeca({
    crumbs: [["Início", root], [cat.nome]],
    eyebrow: `Diretório · ${cat.nome}`,
    h1: cat.hubH1,
    lead: `${esc(maiuscula(cat.plural))} confirmados um a um, com morada e, quando disponíveis, telefone e horário. ${nomes.length > 3 ? `Já estamos em ${nomes.length} cidades, com ${todos.length} ${esc(cat.curto)} até agora.` : `Estamos a começar por ${esc(listaCidades)}: ${todos.length} ${esc(cat.curto)} até agora.`}`
  })}
<div class="container m-hub">
  ${catKey === "cabeleireiro" ? exploradorCabeleireiros(todos) : mapa(todos, root, cat.nome)}
  <h2 class="m-explore-cities">Cidades por região</h2>
  ${catKey === "cabeleireiro" ? cidadesPorRegiao : `<div class="m-cards">${nomes.map(cartaoCidade).join("")}</div>`}
  ${CONTACTO.ATIVO ? `<aside class="m-owner">
    <h2>A tua cidade ainda não está?</h2>
    <p>Vamos acrescentar cidades aos poucos, sempre com os ${esc(cat.curto)} confirmados. Diz-nos onde queres que comecemos: ${CONTACTO.escreveNos(root, "cidade", `${cat.nome} na minha cidade`)}.</p>
  </aside>` : ""}
</div>`;
  return {
    path: `${cat.pasta}/`,
    page: "hub",
    title: `${cat.nome} por cidade | ${CONFIG.SITE_NAME}`,
    description: `${maiuscula(cat.plural)} confirmados um a um em ${nomes.length > 4 ? `${nomes.length} cidades, entre elas ${nomes.slice(0, 3).join(", ")} e ${nomes[3]}` : listaCidades}, com morada, telefone e horário. Vê no mapa e encontra o teu.`,
    navCurrent: `${cat.pasta}/`,
    extraHead: catKey === "cabeleireiro" ? EXPLORADOR_HEAD : MAPA_HEAD,
    main
  };
}

module.exports = { CIDADES, MIN_FICHAS_CIDADE, DIRETORIO, REGIOES_MAPA, regiaoMapa, categoriasDe, principal, urlPerfil, perfil, paginaCidade, hub, abreSabadoTarde };
