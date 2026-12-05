(() => {
  "use strict";

  const explorer = document.querySelector(".m-explore");
  if (!explorer) return;

  const normalize = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const mapElement = explorer.querySelector("#mapa");
  const controls = explorer.querySelector("[data-explore-controls]");
  const input = controls.querySelector("input");
  const nearby = controls.querySelector("[data-nearby]");
  const count = explorer.querySelector("[data-result-count]");
  const message = explorer.querySelector("[data-result-message]");
  const list = explorer.querySelector(".m-explore-list");
  const filters = [...controls.querySelectorAll("[data-region]")];
  const salons = [...list.children].map((element) => {
    const { salao, city, zone, salonRegion, coords, approximate } = element.dataset;
    return {
      element, name: salao, city, region: salonRegion, coords: coords.split(",").map(Number),
      search: normalize([salao, city, zone, element.querySelector(".m-salon-where").textContent].join(" ")),
      approximate: approximate === "true",
      link: element.querySelector("h3 a")
    };
  });

  let map;
  let markers;
  if (window.L) {
    mapElement.replaceChildren();
    map = L.map(mapElement, { scrollWheelZoom: false });
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 18, attribution: "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS, OpenStreetMap contributors"
    }).addTo(map);
    markers = typeof L.markerClusterGroup === "function" ? L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: (zoom) => zoom >= 13 ? 24 : 44,
      iconCreateFunction: (group) => L.divIcon({
        className: "m-explore-cluster", html: String(group.getChildCount()), iconSize: [42, 42]
      })
    }).addTo(map) : L.layerGroup().addTo(map);
    for (const salon of salons) {
      const pin = L.divIcon({ className: "m-explore-pin", iconSize: [18, 18] });
      salon.marker = L.marker(salon.coords, { icon: pin, alt: salon.name, title: salon.name });
      const popup = document.createElement("div");
      popup.append(salon.link.cloneNode(true), document.createElement("br"),
        salon.city + (salon.approximate ? " · Localização aproximada na rua" : ""));
      salon.marker.bindPopup(popup);
      const show = salon.element.querySelector("[data-show-marker]");
      show.hidden = false;
      show.addEventListener("click", () => {
        if (matchMedia("(max-width: 760px)").matches) mapElement.scrollIntoView({ block: "nearest" });
        map.setView(salon.coords, 16, { animate: false });
        if (markers.zoomToShowLayer) markers.zoomToShowLayer(salon.marker, () => salon.marker.openPopup());
        else salon.marker.openPopup();
      });
    }
  }

  let region = "";
  let position = null;
  let locationRequest = 0;
  let locationMessage = "";

  function render() {
    const query = normalize(input.value);
    const words = query ? query.split(/\s+/) : [];
    const matching = salons.filter((salon) => (!region || salon.region === region) &&
      words.every((word) => salon.search.includes(word)));
    if (position) matching.sort((a, b) => distance(a.coords) - distance(b.coords));
    for (const salon of salons) salon.element.hidden = true;
    for (const salon of matching) {
      salon.element.hidden = false;
      list.append(salon.element);
    }
    count.textContent = "(" + matching.length + ")";
    message.textContent = locationMessage || (matching.length ? (position ? "Ordenados por distância em linha reta." : "") : "Sem resultados. Experimenta outra pesquisa ou região.");
    if (!map) return;
    markers.clearLayers();
    matching.forEach((salon) => markers.addLayer(salon.marker));
    if (matching.length) map.fitBounds(matching.map((salon) => salon.coords), { padding: [28, 28], maxZoom: 15, animate: false });
    else map.setView([39.6, -8], 6, { animate: false });
  }

  function distance(coords) {
    const rad = Math.PI / 180;
    const dLat = (coords[0] - position[0]) * rad;
    const dLon = (coords[1] - position[1]) * rad;
    return Math.sin(dLat / 2) ** 2 + Math.cos(coords[0] * rad) * Math.cos(position[0] * rad) * Math.sin(dLon / 2) ** 2;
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
        if (map) map.setView(salons.reduce((nearest, salon) =>
          distance(salon.coords) < distance(nearest.coords) ? salon : nearest).coords, 12, { animate: false });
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
