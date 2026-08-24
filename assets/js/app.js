// GoFest '26 — Side Events landing
// Ported from the design_handoff_gofest_side_events prototype logic (support.js runtime NOT ported).

const RAW = [
  ["EWA Capital Portfolio & Corporate Connect", "Miércoles, 26 de agosto", "2:15 p.m. - 3:15 p.m.", "EWA Capital", "Networking", "Corporativo; Founder", "https://luma.com/gp7211od", null, ["var(--gf-coral)", "lima", "var(--gf-lima)"]],
  ["Hablemos de cultura (sin filtros)", "Miércoles, 26 de agosto", "3:55 p.m. - 4:50 p.m.", "Felipe Novoa - Host del podcast UNFUCKABLE", "Charla", "Corporativo", "https://luma.com/niffuim6", "assets/eventos/hablemos-cultura.png"],
  ["AI Sales Mastermind by DAPTA", "Jueves, 27 de agosto", "8:30 a.m. - 9:30 a.m.", "DAPTA", "Mastermind", "Corporativo; Founder; Líderes del ecosistema", "https://luma.com/0mvtfrrv", "assets/eventos/ai-sales-mastermind.png"],
  ["Café con IA by Oracle", "Jueves, 27 de agosto", "10:15 a.m. - 11:15 a.m.", "Oracle", "Café", "Corporativo; Founder", "https://luma.com/th3qj4a6", null],
  ["Colombia IA Pulse ", "Jueves, 27 de agosto", "10:30 a.m. - 12:00 p.m.", "Endeavor y Xertica", "Brunch", "Corporativo; Founder", "https://luma.com/0ma6h2vn", null],
  ["Gofest Women", "Jueves, 27 de agosto", "3:00 p.m. - 7:00 p.m.", "Gofest", "Encuentro", "Líderes del ecosistema", "https://luma.com/53cmmb7a", null],
  ["Invirtiendo en la oportunidad de Embedded Fintech en América Latina", "Jueves, 27 de agosto", "3:00 p.m. - 4:00 p.m.", "Alaya Capital", "Panel", "Corporativo; Inversionista", "https://luma.com/vfmnbgdf", null],
  ["Brunch: Ask a CEO & Speedy Connection", "Viernes, 28 de agosto", "8:30 a.m. - 10:30 a.m.", "Andi & Brenda Belmares", "Brunch", "Corporativo; Founder", "https://luma.com/9chfv6o0", null],
  ["Diseño de Futuros & Presentación modelo Residencia Corporativa Campus 2600", "Viernes, 28 de agosto", "11:30 a.m. - 1:00 p.m.", "360 Trends Lab & Empathy / Campus 2600", "Lunch", "Corporativo", "https://luma.com/o3dbcmqv", null]
];

const ART = [
  ["var(--gf-lila)", "lima", "var(--gf-lima)"],
  ["var(--gf-menta)", "lila", "var(--gf-lila)"],
  ["var(--gf-lima)", "celeste", "var(--gf-coral)"],
  ["var(--gf-celeste)", "lila", "var(--gf-lima)"],
  ["var(--gf-rosado)", "celeste", "var(--gf-lima)"],
  ["var(--gf-amarillo)", "lila", "var(--gf-menta)"],
  ["var(--gf-coral)", "lima", "var(--gf-lima)"]
];

const DAYS = [
  { key: "d1", label: "Día 1 – 26 de agosto", match: "Miércoles, 26 de agosto" },
  { key: "d2", label: "Día 2 – 27 de agosto", match: "Jueves, 27 de agosto" },
  { key: "d3", label: "Día 3 – 28 de agosto", match: "Viernes, 28 de agosto" }
];

const TIPO_REMAP = { Mastermind: "Charla", Panel: "Charla", Meetup: "Networking", Encuentro: "Networking" };

function buildEvents() {
  return RAW.map((r, i) => {
    const art = r[8] || ART[i % ART.length];
    const dm = /^(\p{L}+),\s*(\d+)/u.exec(r[1]);
    const t = /(\d{1,2}):(\d{2})\s*([ap])/i.exec(r[2]);
    const digits = t ? String(t[1]).padStart(2, "0") + t[2] : "0000";
    return {
      name: String(r[0]).trim(),
      day: r[1],
      time: r[2],
      host: r[3],
      tipo: TIPO_REMAP[r[4]] || r[4],
      publicos: r[5].split(";").map(s => s.trim()).filter(Boolean),
      link: r[6],
      img: r[7],
      hasImg: !!r[7],
      bg: art[0],
      seasonColor: art[1],
      moduleColor: art[2],
      dayName: dm ? dm[1] : "",
      dayNum: dm ? dm[2] : "",
      d1: digits[0], d2: digits[1], d3: digits[2], d4: digits[3],
      ampm: t && t[3].toLowerCase() === "a" ? "A. M." : "P. M."
    };
  });
}

const EVENTS = buildEvents();

// ---------- Logo (Tile system) ----------
const STAR_LINES = (() => {
  const rays = 12, cx = 50, cy = 50, inner = 15, outer = 44, lines = [];
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 - Math.PI / 2;
    lines.push({
      x1: cx + Math.cos(a) * inner, y1: cy + Math.sin(a) * inner,
      x2: cx + Math.cos(a) * outer, y2: cy + Math.sin(a) * outer
    });
  }
  return lines;
})();

function starburstSvg() {
  const lines = STAR_LINES.map(l =>
    `<line x1="${l.x1.toFixed(2)}" y1="${l.y1.toFixed(2)}" x2="${l.x2.toFixed(2)}" y2="${l.y2.toFixed(2)}" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/>`
  ).join("");
  return `<svg viewBox="0 0 100 100" aria-hidden="true" style="color:var(--gf-habano)"><circle cx="50" cy="50" r="7" fill="currentColor"/>${lines}</svg>`;
}

function logoHtml({ size = "34", variant = "cream", season = null, seasonColor = "lila" } = {}) {
  const letterColor = variant === "black" ? "black" : "cream";
  const style = `style="--tile:${size}px"`;
  const tile = (color, content) => `<span class="gf-tile gf-tile--${color}" ${!content ? style : ""}>${content}</span>`;
  let html = `<span class="gf-logo" ${style}>`;
  html += `<span class="gf-tile gf-tile--black">G</span>`;
  html += `<span class="gf-tile gf-tile--black gf-tile--star">${starburstSvg()}</span>`;
  html += ["F", "E", "S", "T"].map(c => `<span class="gf-tile gf-tile--${letterColor}">${c}</span>`).join("");
  if (season) html += `<span class="gf-tile gf-tile--${seasonColor}">${season}</span>`;
  html += `</span>`;
  return html;
}

// ---------- Badge ----------
function badgeHtml(text) {
  return `<span class="gf-badge">${text}</span>`;
}

// ---------- Card rendering ----------
function dateModuleHtml(ev) {
  return `
    <div class="gf-date-module" style="background:${ev.moduleColor}">
      <p class="gf-date-module__mon">AGO.</p>
      <p class="gf-date-module__day">${ev.dayNum}</p>
      <p class="gf-date-module__dayname">${ev.dayName}</p>
      <div class="gf-date-module__time">
        <span class="gf-digit gf-digit--dark">${ev.d1}</span>
        <span class="gf-digit gf-digit--dark">${ev.d2}</span>
        <span class="gf-digit gf-digit--light">${ev.d3}</span>
        <span class="gf-digit gf-digit--light">${ev.d4}</span>
        <span class="gf-ampm">${ev.ampm}</span>
      </div>
    </div>`;
}

function cardArtHtml(ev) {
  if (ev.hasImg) {
    return `<img class="gf-card__img" src="${ev.img}" alt="${escapeHtml(ev.name)}" loading="lazy">`;
  }
  return `
    <div class="gf-mosaic" style="background:${ev.bg}">
      ${logoHtml({ size: "26", variant: "cream", season: "'26", seasonColor: ev.seasonColor })}
      <p class="gf-mosaic__name">${escapeHtml(ev.name)}</p>
      <div class="gf-mosaic__foot">
        ${dateModuleHtml(ev)}
        <p class="gf-mosaic__venue">Centro de<br>Convenciones Ágora</p>
      </div>
    </div>`;
}

function cardHtml(ev) {
  return `
    <article class="gf-card">
      <div class="gf-card__art">${cardArtHtml(ev)}</div>
      <div class="gf-card__body">
        <h2 class="gf-card__title">${escapeHtml(ev.name)}</h2>
        <div class="gf-card__meta">
          <p class="gf-card__day">${ev.day}</p>
          <p class="gf-card__host"><strong>Host:</strong> ${escapeHtml(ev.host)}</p>
          <p class="gf-card__time">${ev.time}</p>
        </div>
        <div class="gf-card__badges">${badgeHtml(escapeHtml(ev.tipo))}</div>
        <a class="gf-cta" href="${ev.link}" target="_blank" rel="noopener">Inscribirme</a>
      </div>
    </article>`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---------- State + render ----------
let state = { day: "Todos" };

function chipsData() {
  return ["Todos", ...DAYS.map(d => d.label)];
}

function filteredEvents() {
  if (state.day === "Todos") return EVENTS;
  const dayMatch = DAYS.find(d => d.label === state.day);
  return EVENTS.filter(e => dayMatch && e.day === dayMatch.match);
}

function render() {
  const events = filteredEvents();

  const chipsEl = document.getElementById("gf-chips");
  chipsEl.innerHTML = chipsData().map(label => {
    const active = label === state.day;
    return `<button type="button" class="gf-chip" aria-pressed="${active}" data-day="${escapeHtml(label)}">${escapeHtml(label)}</button>`;
  }).join("");
  chipsEl.querySelectorAll(".gf-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      state.day = btn.dataset.day;
      render();
    });
  });

  const resultEl = document.getElementById("gf-result");
  resultEl.textContent = events.length === 1 ? "1 evento" : `${events.length} eventos`;

  const gridEl = document.getElementById("gf-grid");
  gridEl.innerHTML = events.map(cardHtml).join("");

  document.getElementById("gf-empty").hidden = events.length !== 0;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("gf-header-logo").innerHTML = logoHtml({ size: "34", variant: "cream", season: "'26", seasonColor: "lila" });
  render();
});
