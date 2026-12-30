// Horário habitual do salão: "Aberto até às 19h", "Reabre às 14h", "Fechado · abre segunda às 10h".
// Usado pelo mapa do diretório (mapa-diretorio.js) e pelo cartão do perfil ([data-horario-salao]).
// Calcula à hora do salão (os Açores têm menos uma hora) e não promete nada nos feriados nacionais.
(() => {
  "use strict";

  const DAYS = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
  const hour = (value) => value.replace(/^0/, "").replace(":", "h").replace(/h00$/, "h");
  const at = (value) => (/^0?1:/.test(value) ? "à " : "às ") + hour(value);
  const ranges = (day) => (day.length ? day.map((range) => range.map(hour).join("–")).join(" e ") : "fechado");

  // "2026-12-25" → é feriado nacional? (fixos, Sexta-feira Santa, Páscoa e Corpo de Deus)
  const FIXED = ["01-01", "04-25", "05-01", "06-10", "08-15", "10-05", "11-01", "12-01", "12-08", "12-25"];
  const DAY_MS = 86400000;
  function easter(year) {
    const a = year % 19, b = Math.floor(year / 100), c = year % 100;
    const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1);
  }
  function holiday(ms) {
    const iso = new Date(ms).toISOString();
    const gap = Math.round((ms - easter(Number(iso.slice(0, 4)))) / DAY_MS);
    return FIXED.includes(iso.slice(5, 10)) || gap === -2 || gap === 0 || gap === 60;
  }

  // "09:00-13:00,14:00-19:00|…" (segunda primeiro) → 7 dias com os intervalos; sem horário, null.
  const parse = (value) => (value
    ? value.split("|").map((day) => (day ? day.split(",").map((range) => range.split("-")) : []))
    : null);

  function status({ week, azores, phone, noContact }) {
    const check = phone ? "Liga antes de ir." : noContact ? "" : "Confirma antes de ir.";
    if (!week) return { text: "Horário por confirmar", detail: check, today: check, state: "unknown" };
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
      timeZone: azores ? "Atlantic/Azores" : "Europe/Lisbon"
    }).formatToParts(new Date()).map((part) => [part.type, part.value]));
    const date = Date.UTC(parts.year, parts.month - 1, parts.day);
    const day = (new Date(date).getUTCDay() + 6) % 7;
    const now = parts.hour + ":" + parts.minute;
    const hours = week[day];
    if (holiday(date)) return { text: "Hoje é feriado", detail: check, today: check, state: "unknown" };
    const info = { detail: "Horário habitual de hoje: " + ranges(hours), today: "Hoje, " + DAYS[day] + ": " + ranges(hours) };
    const open = hours.find(([start, end]) => start <= now && now < end);
    if (open) return { text: "Aberto até " + at(open[1]), ...info, state: "open" };
    const later = hours.find(([start]) => start > now);
    if (later) return { text: (later === hours[0] ? "Abre hoje " : "Reabre ") + at(later[0]), ...info, state: "closed" };
    for (let i = 1; i <= 7; i++) {
      const next = week[(day + i) % 7];
      if (next.length && !holiday(date + i * DAY_MS)) {
        return { text: "Fechado · abre " + (i === 1 ? "amanhã" : DAYS[(day + i) % 7]) + " " + at(next[0][0]), ...info, state: "closed" };
      }
    }
    return { text: "Fechado", ...info, state: "closed" };
  }

  window.HorarioSalao = { parse, status };

  // Cartão do perfil: ao abrir, de minuto a minuto e quando se volta à página.
  const box = document.querySelector("[data-horario-salao]");
  if (!box) return;
  const salon = { week: parse(box.dataset.horarioSalao), azores: box.hasAttribute("data-acores"), phone: box.hasAttribute("data-telefone"), noContact: box.hasAttribute("data-sem-contacto") };
  const [text, today] = [box.querySelector("strong"), box.querySelector("span")];
  function update() {
    const now = status(salon);
    if (text.textContent !== now.text) text.textContent = now.text;
    if (today.textContent !== now.today) today.textContent = now.today;
    box.className = "m-local-state is-" + now.state;
  }
  update();
  setInterval(update, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) update(); });
})();
