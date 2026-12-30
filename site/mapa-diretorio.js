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
      noContact: element.hasAttribute("data-sem-contacto"),
      week: HorarioSalao.parse(semana)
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

  // O horário e o "Aberto até…" vêm de horario-salao.js, o mesmo cálculo do perfil.
  const status = (salon) => HorarioSalao.status({ week: salon.week, azores: salon.region === "Açores", phone: salon.phone, noContact: salon.noContact });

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
      const x = current.getElement().querySelector(".leaflet-popup-close-button");
      if (x) x.setAttribute("aria-label", "Fechar");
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
    // Com o dedo, o mapa ocupa quase todo o ecrã: um dedo desliza a página, dois movem e aproximam o mapa.
    const touch = matchMedia("(pointer: coarse)").matches;
    map = L.map(mapElement, { scrollWheelZoom: false, zoomControl: false, dragging: !touch });
    if (touch) {
      const hint = make("div", "m-maphint", "Usa dois dedos para mover o mapa");
      hint.setAttribute("aria-hidden", "true");
      mapElement.append(hint);
      let from = null, timer = 0;
      const hide = () => { clearTimeout(timer); hint.classList.remove("is-on"); };
      mapElement.addEventListener("touchstart", (event) => {
        from = event.touches.length === 1 && !event.target.closest(".m-mapdock") ? event.touches[0] : null;
        if (!from) hide();
      }, { passive: true });
      mapElement.addEventListener("touchmove", (event) => {
        if (!from || event.touches.length !== 1) return;
        const { clientX, clientY } = event.touches[0];
        // Quem desce a página passa pelo mapa na vertical; a frase é para quem o tenta mover para o lado.
        if (Math.abs(clientX - from.clientX) < 24 || Math.abs(clientX - from.clientX) < Math.abs(clientY - from.clientY)) return;
        from = null;
        hint.classList.add("is-on");
        clearTimeout(timer);
        timer = setTimeout(hide, 1400);
      }, { passive: true });
    }
    L.control.zoom({ zoomInTitle: "Aproximar", zoomOutTitle: "Afastar" }).addTo(map);
    map.attributionControl.setPrefix(false);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 18, attribution: "Mapa &copy; Esri, HERE, Garmin, USGS e contribuidores do OpenStreetMap"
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
  const more = root.querySelector("[data-more]");
  const STEP = 10;
  let limit = STEP;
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
    for (const salon of matching) list.append(salon.element);
    page();
    list.scrollTop = 0;
    count.textContent = "(" + matching.length + ")";
    message.textContent = locationMessage || (matching.length ? (position ? "Os salões mais perto de ti aparecem primeiro (distância em linha reta)." : "") : "Não encontrámos salões com essa pesquisa. Experimenta outra cidade, zona ou nome.");
    draw();
  }

  // No telemóvel, a lista corre com a página e mostra 10 salões de cada vez; no computador rola na sua coluna.
  function page() {
    const max = small.matches ? limit : Infinity;
    matching.forEach((salon, i) => { salon.element.hidden = i >= max; });
    more.hidden = matching.length <= max;
  }
  more.addEventListener("click", () => {
    const first = matching[limit];
    limit += STEP;
    page();
    first.element.querySelector("h3 a").focus({ preventScroll: true });
  });
  small.addEventListener("change", page);

  function applyRegion(next) {
    region = next;
    filters.forEach((filter) => {
      const on = filter.dataset.region === region;
      filter.setAttribute("aria-pressed", String(on));
      if (!on) return;
      // A fila de regiões desliza no telemóvel: a escolhida tem de ficar à vista.
      const row = filter.parentElement, box = row.getBoundingClientRect(), chip = filter.getBoundingClientRect();
      if (chip.left < box.left || chip.right > box.right) row.scrollLeft += chip.left - box.left - 16;
    });
  }

  // Ao voltar de um salão, a pesquisa fica como estava. Guarda-se só nesta entrada do histórico do separador.
  function remember() {
    try { history.replaceState({ ...history.state, explorar: { region, search: input.value, limit } }, ""); } catch { /* sem histórico, a lista abre completa */ }
  }
  root.addEventListener("click", (event) => { if (event.target.closest("a")) remember(); });

  function cancelNearby() {
    locationRequest++;
    locationMessage = "";
    position = null;
    nearby.disabled = false;
  }

  // No telemóvel, a lista vem depois do mapa: sem isto, procurar parecia não fazer nada (14/12).
  function showResults() {
    const heading = count.parentElement;
    const { top } = heading.getBoundingClientRect();
    if (top > 0 && top < innerHeight - 160) return;
    heading.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
  }

  controls.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    cancelNearby();
    limit = STEP;
    render();
    if (!input.value.trim()) return;
    input.blur(); // fecha o teclado do telemóvel
    showResults();
  });
  input.addEventListener("input", () => {
    cancelNearby();
    limit = STEP;
    render();
  });
  for (const filter of filters) filter.addEventListener("click", () => {
    cancelNearby();
    limit = STEP;
    applyRegion(filter.dataset.region);
    render();
  });

  if (navigator.geolocation) {
    nearby.hidden = false;
    nearby.addEventListener("click", () => {
      const request = ++locationRequest;
      nearby.disabled = true;
      message.textContent = "A procurar os salões mais perto de ti…";
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        if (request !== locationRequest) return;
        nearby.disabled = false;
        input.value = "";
        limit = STEP;
        applyRegion("");
        position = [coords.latitude, coords.longitude];
        locationMessage = "";
        render();
        if (map && matching.length) map.setView(matching[0].coords, 12, { animate: false });
      }, () => {
        if (request !== locationRequest) return;
        nearby.disabled = false;
        locationMessage = "Não conseguimos saber onde estás. Procura pelo nome da tua cidade.";
        render();
        showResults();
      }, { timeout: 10000 });
    });
  }

  controls.hidden = false;
  const before = history.state && history.state.explorar;
  if (before) { input.value = before.search; limit = before.limit; }
  const requestedRegion = before ? before.region : new URLSearchParams(location.search).get("zona");
  if (filters.some((filter) => filter.dataset.region === requestedRegion)) applyRegion(requestedRegion);
  render();
})();
