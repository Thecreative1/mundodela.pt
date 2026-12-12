// Mapa do diretório: hub (com pesquisa e regiões) e páginas de cidade (só mapa e lista).
// Os dados vêm dos cartões da lista ([data-salao]); sem JavaScript, a lista continua completa.
(() => {
  "use strict";

  const root = document.querySelector("[data-mapa-saloes]");
  if (!root) return;

  const normalize = (value) => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  const mapElement = root.querySelector("#mapa");
  const controls = root.querySelector("[data-explore-controls]");
  const list = root.querySelector("[data-lista-saloes]");
  const small = matchMedia("(max-width: 760px)");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const salons = [...list.querySelectorAll("[data-salao]")].map((element) => {
    const { salao, city, zone, salonRegion, coords, approximate, semana, morada, em } = element.dataset;
    const phone = element.querySelector('a[href^="tel:"]');
    const link = element.querySelector("h3 a");
    const address = element.querySelector(".m-salon-where").textContent.trim();
    return {
      element, city, zone, address, inCity: em, name: salao, region: salonRegion, href: link.href,
      slug: link.pathname.split("/").filter(Boolean).pop(),
      coords: coords.split(",").map(Number),
      search: normalize([salao, city, zone, address].join(" ")),
      approximate: approximate === "true",
      onlyAddress: morada === "true",
      phone: phone ? phone.getAttribute("href") : "",
      week: semana ? semana.split("|").map((day) => day ? day.split(",").map((range) => range.split("-")) : []) : null
    };
  });
  let matching = salons;

  // ── Peças ──────────────────────────────────────────────────────────
  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function distance(a, b) {
    const rad = Math.PI / 180;
    return Math.sin((a[0] - b[0]) * rad / 2) ** 2 +
      Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin((a[1] - b[1]) * rad / 2) ** 2;
  }

  // ── Horário habitual, à hora do salão (os Açores têm menos uma hora) ──
  const DAYS = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
  const hour = (value) => value.replace(/^0/, "").replace(":", "h").replace(/h00$/, "h");
  const at = (value) => (/^0?1:/.test(value) ? "à " : "às ") + hour(value);
  function status(salon) {
    if (!salon.week) return { text: "Horário por confirmar", detail: salon.phone ? "Liga antes de ir." : "Confirma antes de ir.", state: "unknown" };
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
      timeZone: salon.region === "Açores" ? "Atlantic/Azores" : "Europe/Lisbon"
    }).formatToParts(new Date()).map((part) => [part.type, part.value]));
    const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(parts.weekday);
    const now = parts.hour + ":" + parts.minute;
    const today = salon.week[day];
    const detail = "Horário habitual de hoje: " +
      (today.length ? today.map((range) => range.map(hour).join("–")).join(" e ") : "fechado");
    const open = today.find(([start, end]) => start <= now && now < end);
    if (open) return { text: "Aberto até " + at(open[1]), detail, state: "open" };
    const later = today.find(([start]) => start > now);
    if (later) return { text: (later === today[0] ? "Abre hoje " : "Reabre ") + at(later[0]), detail, state: "closed" };
    for (let i = 1; i <= 7; i++) {
      const next = salon.week[(day + i) % 7];
      if (next.length) return { text: "Fechado · abre " + (i === 1 ? "amanhã" : DAYS[(day + i) % 7]) + " " + at(next[0][0]), detail, state: "closed" };
    }
    return { text: "Horário por confirmar", detail: salon.phone ? "Liga antes de ir." : "Confirma antes de ir.", state: "unknown" };
  }

  // Percurso dentro da cidade: começa a oeste e segue sempre para o salão mais próximo.
  function route(city) {
    const left = matching.filter((salon) => salon.city === city).sort((a, b) => a.coords[1] - b.coords[1]);
    const path = left.splice(0, 1);
    while (left.length) {
      const last = path[path.length - 1].coords;
      let best = 0;
      left.forEach((salon, i) => { if (distance(last, salon.coords) < distance(last, left[best].coords)) best = i; });
      path.push(left.splice(best, 1)[0]);
    }
    return path;
  }

  // ── Mapa ───────────────────────────────────────────────────────────
  let map, markers, dock, popup, active = null;

  function card(salon) {
    const box = make("div", "m-mapcard");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", salon.name);

    const head = make("div", "m-mapcard-head");
    head.append(make("p", "m-mapcard-place", salon.zone ? salon.zone + " · " + salon.city : salon.city));
    const title = make("p", "m-mapcard-name");
    const link = make("a", "", salon.name);
    link.href = salon.href;
    title.append(link);
    head.append(title);

    const body = make("div", "m-mapcard-body");
    const when = status(salon);
    const state = make("p", "m-mapcard-state is-" + when.state);
    state.append(make("strong", "", when.text), make("span", "", when.detail));
    body.append(state, make("p", "m-mapcard-address", salon.address + (salon.approximate ? " · Localização aproximada na rua" : "")));

    const actions = make("div", "m-mapcard-actions");
    const action = (label, href, kind, className) => {
      const a = make("a", className, label);
      a.href = href;
      a.dataset.ocClick = kind;
      a.dataset.ocSlug = salon.slug;
      a.setAttribute("aria-label", label + ": " + salon.name);
      actions.append(a);
      return a;
    };
    action("Ver salão", salon.href, "mapa-ficha", "is-main");
    if (salon.phone) action("Ligar", salon.phone, "mapa-phone", "");
    const go = action("Como chegar", "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(salon.onlyAddress ? salon.address : salon.name + ", " + salon.address), "mapa-rota", "");
    go.target = "_blank";
    go.rel = "noopener";
    body.append(actions);
    box.append(head, body);

    const path = route(salon.city);
    if (path.length > 1) {
      const index = path.indexOf(salon);
      const nav = make("div", "m-mapcard-nav");
      const step = (delta, label, sign) => {
        const button = make("button", "", sign);
        button.type = "button";
        button.setAttribute("aria-label", label);
        button.addEventListener("click", () => {
          focus(path[(index + delta + path.length) % path.length], (shown) => {
            const same = shown.querySelector('.m-mapcard-nav button[aria-label="' + label + '"]');
            if (same) same.focus({ preventScroll: true });
          });
        });
        return button;
      };
      nav.append(step(-1, "Salão anterior", "‹"), make("span", "", (index + 1) + " de " + path.length + " " + salon.inCity), step(1, "Salão seguinte", "›"));
      box.append(nav);
    }
    return box;
  }

  function mark(salon, on) {
    const icon = salon.marker.getElement();
    if (icon) icon.classList.toggle("is-active", on);
    salon.marker.setZIndexOffset(on ? 1000 : 0);
    salon.element.classList.toggle("is-active", on);
  }
  function close() {
    if (active) mark(active, false);
    active = null;
    dock.hidden = true;
    dock.replaceChildren();
    if (popup) { const old = popup; popup = null; old.remove(); }
  }
  function open(salon) {
    close();
    const shown = card(salon);
    active = salon;
    mark(salon, true);
    if (root.hasAttribute("data-lista-rola")) {
      list.scrollTo({ top: list.scrollTop + salon.element.getBoundingClientRect().top - list.getBoundingClientRect().top - 8 });
    }
    if (small.matches) {
      const x = make("button", "m-mapcard-close", "×");
      x.type = "button";
      x.setAttribute("aria-label", "Fechar");
      x.addEventListener("click", close);
      dock.append(shown, x);
      dock.hidden = false;
      // O salão escolhido fica no meio da parte do mapa que o cartão não tapa.
      const free = (map.getSize().y - dock.offsetHeight) / 2 + 14;
      const point = map.latLngToContainerPoint(salon.coords);
      map.panBy([point.x - map.getSize().x / 2, point.y - free], { animate: !calm.matches });
    } else {
      const current = L.popup({ className: "m-mappop", minWidth: 304, maxWidth: 304, offset: [0, -30], autoPanPadding: [18, 18], autoPan: true })
        .setLatLng(salon.coords).setContent(shown);
      popup = current;
      current.on("remove", () => { if (popup === current) close(); });
      current.openOn(map);
    }
    return shown;
  }
  function focus(salon, done) {
    const show = () => { const shown = open(salon); if (done) done(shown); };
    // Perto o bastante para ler as ruas; só aproxima mais se houver salões sobrepostos.
    map.setView(salon.coords, Math.min(Math.max(map.getZoom(), 15), 16), { animate: false });
    if (markers.zoomToShowLayer) markers.zoomToShowLayer(salon.marker, show);
    else show();
  }

  function fit() {
    if (!map) return;
    // Portugal inteiro: abre no continente. As ilhas têm botão próprio; com elas, o mapa abria no meio do mar.
    const mainland = matching.filter((salon) => salon.region !== "Açores" && salon.region !== "Madeira");
    const shown = mainland.length ? mainland : matching;
    if (shown.length) map.fitBounds(shown.map((salon) => salon.coords), { padding: [34, 34], maxZoom: 15, animate: false });
    else map.setView([39.6, -8], 6, { animate: false });
  }

  if (window.L) {
    mapElement.replaceChildren();
    map = L.map(mapElement, { scrollWheelZoom: false });
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" rel="noopener">Leaflet</a>');
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 18, attribution: "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS, OpenStreetMap contributors"
    }).addTo(map);
    dock = make("div", "m-mapdock");
    dock.hidden = true;
    mapElement.append(dock);
    L.DomEvent.disableClickPropagation(dock);
    L.DomEvent.disableScrollPropagation(dock);
    map.on("click", close);
    mapElement.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
    small.addEventListener("change", close);

    markers = typeof L.markerClusterGroup === "function" ? L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: (zoom) => zoom >= 13 ? 26 : 44,
      iconCreateFunction: (group) => L.divIcon({
        className: "m-mapgroup", html: "<span>" + group.getChildCount() + "</span>", iconSize: [44, 44]
      })
    }).addTo(map) : L.layerGroup().addTo(map);

    const pin = '<svg viewBox="0 0 30 38" width="30" height="38" aria-hidden="true"><path d="M15 1.5C7.5 1.5 1.5 7.4 1.5 14.8 1.5 24.6 15 36.5 15 36.5S28.5 24.6 28.5 14.8C28.5 7.4 22.5 1.5 15 1.5Z"/><circle cx="15" cy="14.8" r="5"/></svg>';
    for (const salon of salons) {
      salon.marker = L.marker(salon.coords, {
        icon: L.divIcon({ className: "m-mappin", html: pin, iconSize: [30, 38], iconAnchor: [15, 37] }),
        alt: salon.name, title: salon.name
      });
      salon.marker.on("click", () => open(salon));
      salon.marker.on("keypress", (event) => { if (event.originalEvent.key === "Enter") open(salon); });
      salon.marker.on("add", () => { if (salon === active) mark(salon, true); });

      const hover = (on) => () => {
        const visible = markers.getVisibleParent ? markers.getVisibleParent(salon.marker) : salon.marker;
        const icon = visible && visible.getElement();
        if (icon) icon.classList.toggle("is-hover", on);
      };
      salon.element.addEventListener("mouseenter", hover(true));
      salon.element.addEventListener("mouseleave", hover(false));

      const show = salon.element.querySelector("[data-show-marker]");
      show.hidden = false;
      show.addEventListener("click", () => {
        const { top, bottom } = mapElement.getBoundingClientRect();
        if (top < 70 || bottom > innerHeight) mapElement.scrollIntoView({ block: "center", behavior: calm.matches ? "auto" : "smooth" });
        focus(salon);
      });
    }
  }

  function draw() {
    if (!map) return;
    close();
    markers.clearLayers();
    matching.forEach((salon) => markers.addLayer(salon.marker));
    fit();
  }

  // ── Página de cidade: não há pesquisa nem regiões ───────────────────
  if (!controls) { draw(); return; }

  // ── Hub: pesquisa, regiões e "Perto de mim" ─────────────────────────
  const input = controls.querySelector("input");
  const nearby = controls.querySelector("[data-nearby]");
  const count = root.querySelector("[data-result-count]");
  const message = root.querySelector("[data-result-message]");
  const filters = [...controls.querySelectorAll("[data-region]")];
  let region = "";
  let position = null;
  let locationRequest = 0;
  let locationMessage = "";

  function render() {
    const query = normalize(input.value);
    const words = query ? query.split(/\s+/) : [];
    matching = salons.filter((salon) => (!region || salon.region === region) &&
      words.every((word) => salon.search.includes(word)));
    if (position) matching.sort((a, b) => distance(position, a.coords) - distance(position, b.coords));
    for (const salon of salons) salon.element.hidden = true;
    for (const salon of matching) {
      salon.element.hidden = false;
      list.append(salon.element);
    }
    list.scrollTop = 0;
    count.textContent = "(" + matching.length + ")";
    message.textContent = locationMessage || (matching.length ? (position ? "Ordenados por distância em linha reta." : "") : "Sem resultados. Experimenta outra pesquisa ou região.");
    draw();
  }

  function applyRegion(next) {
    region = next;
    filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter.dataset.region === region)));
  }

  function cancelNearby() {
    locationRequest++;
    locationMessage = "";
    position = null;
    nearby.disabled = false;
  }

  controls.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    cancelNearby();
    render();
  });
  input.addEventListener("input", () => {
    cancelNearby();
    render();
  });
  for (const filter of filters) filter.addEventListener("click", () => {
    cancelNearby();
    applyRegion(filter.dataset.region);
    render();
  });

  if (navigator.geolocation) {
    nearby.hidden = false;
    nearby.addEventListener("click", () => {
      const request = ++locationRequest;
      nearby.disabled = true;
      message.textContent = "A obter a tua localização…";
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        if (request !== locationRequest) return;
        nearby.disabled = false;
        input.value = "";
        applyRegion("");
        position = [coords.latitude, coords.longitude];
        locationMessage = "";
        render();
        if (map && matching.length) map.setView(matching[0].coords, 12, { animate: false });
      }, () => {
        if (request !== locationRequest) return;
        nearby.disabled = false;
        locationMessage = "Não foi possível obter a localização. Podes procurar pela tua cidade.";
        render();
      }, { timeout: 10000 });
    });
  }

  controls.hidden = false;
  const requestedRegion = new URLSearchParams(location.search).get("zona");
  if (filters.some((filter) => filter.dataset.region === requestedRegion)) applyRegion(requestedRegion);
  render();
})();
