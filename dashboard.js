/* Dashboard-weergave van de web-app; zelfde ontwerp als wielren-card.js in Home Assistant */
const WIELREN_VERSION = "1.1.0";

/* Fietsen en onderdelen worden door app.js ingevuld */
export let BIKE = "bike:0", BIKES = [], PARTS = [];
export const configure = (c) => { BIKE = c.bike; BIKES = c.bikes; PARTS = c.parts; };
/* Pictogrammen: Material Design Icons (Apache 2.0) */
const MDI = {
  "shoe-sneaker": "M2 15C2 15 2 12 4 12C4.68 12 5.46 11.95 6.28 11.82C7.2 12.54 8.5 13 10 13H10.25L8.56 11.29C8.91 11.18 9.25 11.05 9.59 10.91L11.5 12.82C11.89 12.74 12.25 12.63 12.58 12.5L10.55 10.45C10.85 10.28 11.14 10.11 11.43 9.91L13.5 12C13.8 11.79 14.04 11.56 14.25 11.32L12.22 9.29C12.46 9.07 12.7 8.83 12.92 8.58L14.79 10.45C14.91 10.14 15 9.83 15 9.5C15 8.65 14.55 7.89 13.84 7.28C13.89 7.19 13.95 7.1 14 7L15.53 6.23C16.38 7.17 18.14 7.84 20.25 7.97L20.3 8H21C21 8 22 9 22 12.5C22 13.07 22 13.57 21.96 14H19C17.9 14 16.58 14.26 15.3 14.5C14.12 14.76 12.9 15 12 15H2M21 17C21 17 21.58 17 21.86 15H19C17 15 14 16 12 16H2.28C2.62 16.6 3.26 17 4 17H21Z",
  "water-outline": "M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z",
  "link-variant": "M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",
  "tire": "M19.66 9.64L19.3 8.7L21.16 8C20.24 5.88 18.6 4.18 16.54 3.14L15.74 4.92L14.82 4.5L15.62 2.7C14.5 2.26 13.28 2 12 2C10.94 2 9.92 2.22 8.96 2.5L9.64 4.34L8.7 4.7L8 2.84C5.88 3.76 4.18 5.4 3.14 7.46L4.92 8.26L4.5 9.18L2.7 8.38C2.26 9.5 2 10.72 2 12C2 13.06 2.22 14.08 2.5 15.04L4.34 14.36L4.7 15.3L2.84 16C3.76 18.12 5.4 19.82 7.46 20.86L8.26 19.08L9.18 19.5L8.38 21.3C9.5 21.74 10.72 22 12 22C13.06 22 14.08 21.78 15.04 21.5L14.36 19.66L15.3 19.3L16 21.16C18.12 20.24 19.82 18.6 20.86 16.54L19.08 15.74L19.5 14.82L21.3 15.62C21.74 14.5 22 13.28 22 12C22 10.94 21.78 9.92 21.5 8.96L19.66 9.64M14.3 17.54C11.24 18.8 7.72 17.36 6.46 14.3S6.64 7.72 9.7 6.46 16.28 6.64 17.54 9.7C18.82 12.76 17.36 16.28 14.3 17.54Z",
  "car-brake-alert": "M11,15H13V17H11V15M11,7H13V13H11V7M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M12,19C8.14,19 5,15.86 5,12C5,8.14 8.14,5 12,5C15.86,5 19,8.14 19,12C19,15.86 15.86,19 12,19M20.5,20.5C22.66,18.31 24,15.31 24,12C24,8.69 22.66,5.69 20.5,3.5L19.42,4.58C21.32,6.5 22.5,9.11 22.5,12C22.5,14.9 21.32,17.5 19.42,19.42L20.5,20.5M4.58,19.42C2.68,17.5 1.5,14.9 1.5,12C1.5,9.11 2.68,6.5 4.58,4.58L3.5,3.5C1.34,5.69 0,8.69 0,12C0,15.31 1.34,18.31 3.5,20.5L4.58,19.42Z",
  "disc": "M12,14C10.89,14 10,13.1 10,12C10,10.89 10.89,10 12,10C13.11,10 14,10.89 14,12A2,2 0 0,1 12,14M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z",
  "cog": "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z",
  "cog-outline": "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z",
  "refresh": "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z"
};
export const svg = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${MDI[n] || ""}"/></svg>`;
const IC = { refresh: svg("refresh"), settings: svg("cog-outline") };

const WX = "weather.forecast_thuis";
const GOALS = [
  { k: "week", n: "Week", c: "#ff375f" },
  { k: "maand", n: "Maand", c: "#30d158" },
  { k: "jaar", n: "Jaar", c: "#0a84ff" },
];
const FORM = [
  { k: "ftp", n: "FTP", e: "sensor.garmin_connect_ftp_cycling", u: "W", d: 0, c: "#ff9f0a", pad: 5 },
  { k: "wkg", n: "W/kg", e: "sensor.garmin_connect_power_to_weight_cycling", u: "W/kg", d: 2, c: "#30d158", pad: 0.1 },
  { k: "kg", n: "Gewicht", e: "sensor.garmin_connect_weight", u: "kg", d: 1, c: "#0a84ff", pad: 1 },
];
const WIND = ["noorden", "noordoosten", "oosten", "zuidoosten", "zuiden", "zuidwesten", "westen", "noordwesten"];
const G = "sensor.garmin_connect_";
const TE = { RECOVERY: "Herstel", BASE: "Basis", TEMPO: "Tempo", LACTATE_THRESHOLD: "Drempel", VO2MAX: "VO2max", ANAEROBIC_CAPACITY: "Anaeroob", SPRINT: "Sprint", NO_BENEFIT: "Geen effect" };
const ZC = ["#8e8e93", "#0a84ff", "#30d158", "#ff9f0a", "#ff453a"];

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const nf = (v, d = 0) => (v == null || isNaN(v) ? "–" : Number(v).toLocaleString("nl-NL", { minimumFractionDigits: d, maximumFractionDigits: d }));
const num = (v) => { const x = parseFloat(v); return isNaN(x) ? null : x; };
export const dur = (s) => { if (s == null) return "–"; const m = Math.round(s / 60), h = Math.floor(m / 60); return h ? `${h}:${String(m % 60).padStart(2, "0")} u` : `${m} min`; };
const pd = (v) => (v instanceof Date ? v : new Date(String(v || "").replace(" ", "T")));
export const day = (d) => d.toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "short" });
export const ymd = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const cleanName = (n) => String(n || "").replace(/^.*? - (JOIN Cycling - )?/, "").replace(/^JOIN Cycling - /, "") || "Rit";
export const relDay = (d) => {
  const t = new Date(); t.setHours(0, 0, 0, 0); const x = new Date(d); x.setHours(0, 0, 0, 0);
  const diff = Math.round((x - t) / 864e5);
  if (diff === 0) return "Vandaag"; if (diff === 1) return "Morgen"; if (diff === -1) return "Gisteren";
  return day(d);
};

/* Fietsweer: 0-100 per uur; zelfde regels als in het pushbericht */
const rideScore = (f) => {
  const t = f.temperature ?? 10, w = f.wind_speed ?? 0, g = f.wind_gust_speed ?? 0;
  let s = 100 - (f.precipitation_probability ?? 0) * 0.5 - (f.precipitation ?? 0) * 30;
  s -= Math.max(0, w - 15) * 1.5 + Math.max(0, g - 40) * 1.5 + Math.max(0, 8 - t) * 4 + Math.max(0, t - 28) * 4;
  if (t <= 2) s -= 30;
  return Math.max(0, Math.min(100, s));
};
const verdict = (s) => (s >= 70 ? ["Goed fietsweer", "#30d158"] : s >= 45 ? ["Te doen", "#ff9f0a"] : ["Liever binnen", "#ff453a"]);

export class WielrenCard extends HTMLElement {
  setConfig(c) { this._cfg = c || {}; }
  getCardSize() { return 12; }
  set hass(h) {
    this._hass = h;
    const keys = [BIKE, ...BIKES.map((b) => b.e), G + "last_activity", G + "last_activities", G + "last_workouts", G + "last_activity_route",
      G + "ftp_cycling", G + "power_to_weight_cycling", G + "vo2_max", G + "vo2_max_cycling", G + "lactate_threshold_heart_rate", G + "weight", G + "training_readiness", G + "training_status",
      "sensor.fiets_km_maand", "sensor.fiets_km_jaar", "input_datetime.fiets_training_melding", ...GOALS.map((g) => `input_number.fiets_doel_${g.k}`),
      ...PARTS.flatMap((p) => [`sensor.fiets_${p.id}_km`, `input_number.fiets_${p.id}_interval`, `input_datetime.fiets_${p.id}_datum`])];
    this._connect();
    const sig = ymd(new Date()) + keys.map((k) => h.states[k]?.last_updated).join("|");
    if (sig === this._sig) return;
    this._sig = sig; this._render();
  }
  connectedCallback() { if (!this.shadowRoot) this.attachShadow({ mode: "open" }); this._connect(); this._render(); }
  disconnectedCallback() { const u = this._unsub; this._unsub = null; u?.then((f) => f?.()).catch(() => {}); }

  _connect() {
    if (!this.isConnected || !this._hass?.connection) return;
    if (!this._unsub) {
      this._unsub = this._hass.connection.subscribeMessage((m) => { this._fc = m.forecast || []; this._render(); },
        { type: "weather/subscribe_forecast", forecast_type: "hourly", entity_id: WX });
      this._unsub.catch(() => { this._fc = []; this._render(); });
    }
    if (!this._histAt || Date.now() - this._histAt > 6 * 36e5) { this._histAt = Date.now(); this._loadHist(); }
  }
  async _loadHist() {
    try {
      this._hist = await this._hass.callWS({ type: "recorder/statistics_during_period", start_time: new Date(Date.now() - 365 * 864e5).toISOString(),
        statistic_ids: FORM.map((f) => f.e), period: "day", types: ["mean"] });
      this._render();
    } catch (e) { this._histAt = Date.now() - 6 * 36e5 + 6e4; }
  }
  _s(e) { return this._hass?.states[e]; }
  _v(e) { return num(this._s(e)?.state); }
  _a(e, a) { return this._s(e)?.attributes?.[a]; }

  _render() {
    if (!this._hass) return;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const now = new Date();
    const head = `<header><div class="date">${esc(now.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" }))}</div><h1>${this._title()}</h1><div class="hb"><button data-act="refresh" aria-label="Vernieuwen">${IC.refresh}</button><button data-act="settings" aria-label="Instellingen">${IC.settings}</button></div></header>`;
    if (this.shadowRoot.querySelector(".pbtn.armed")) { clearTimeout(this._late); this._late = setTimeout(() => this._render(), 3600); return; }
    this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="wr">${head}<div class="grid">
      <div class="col">${this._workout()}${this._weather()}${this._week()}${this._ride()}${this._left()}</div>
      <div class="col">${this._goals()}${this._right()}${this._form()}${this._parts()}${this._bikes()}</div>
    </div><div class="foot">Sport App · v${WIELREN_VERSION} · gegevens van intervals.icu</div></div>`;
    this.shadowRoot.querySelectorAll("[data-more]").forEach((el) => el.addEventListener("click", () => this._more(el.dataset.more)));
    this.shadowRoot.querySelectorAll("[data-form]").forEach((el) => el.addEventListener("click", () => { this._fk = el.dataset.form; this._render(); }));
    this.shadowRoot.querySelectorAll("[data-wx]").forEach((el) => el.addEventListener("click", () => { this._wd = +el.dataset.wx; this._render(); }));
    this.shadowRoot.querySelectorAll("[data-part]").forEach((el) => el.addEventListener("click", (ev) => { ev.stopPropagation(); this._service(el); }));
  }

  _more(entityId) { this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true })); }

  _service(el) {
    const id = el.dataset.part;
    if (el.dataset.armed !== "1") {
      el.dataset.armed = "1"; el.classList.add("armed"); el.textContent = "Bevestig";
      clearTimeout(el._t); el._t = setTimeout(() => { el.dataset.armed = ""; el.classList.remove("armed"); el.textContent = el.dataset.label; }, 3500);
      return;
    }
    clearTimeout(el._t); el.classList.remove("armed"); el.classList.add("done"); el.textContent = "✓";
    this._hass.callService("script", "fiets_onderdeel_vervangen", { onderdeel: id });
    this.dispatchEvent(new CustomEvent("haptic", { detail: "success", bubbles: true, composed: true }));
  }

  /* ---- volgende training (JOIN → Garmin) ---- */
  _workout() {
    const list = (this._a(G + "last_workouts", "last_workouts") || []).slice()
      .sort((a, b) => pd(b.createdDate) - pd(a.createdDate));
    const w = list[0];
    if (!w) return `<section class="card hero"><div class="lbl or">Training</div><h2>Geen training gepland</h2><p class="mute">Zodra JOIN een training naar Garmin stuurt, staat hij hier.</p></section>`;
    const d = pd(w.createdDate);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const wd = new Date(d); wd.setHours(0, 0, 0, 0);
    const done = this._doneOn(wd);
    const past = wd < today;
    const when = past ? `Gepland voor ${day(d)}` : relDay(d);
    const status = done ? `<span class="chip ok">✓ Gereden</span>` : past ? `<span class="chip">Nog geen nieuwe training</span>` : "";
    const est = w.estimatedDurationInSecs ? `<span class="chip">${dur(w.estimatedDurationInSecs)}</span>` : "";
    const seen = new Set([w.workoutName + ymd(d)]);
    const prev = list.slice(1).filter((x) => { const k = x.workoutName + ymd(pd(x.createdDate)); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 3)
      .map((x) => `<li><span>${esc(cleanName(x.workoutName))}</span><span class="mute">${esc(day(pd(x.createdDate)))}</span></li>`).join("");
    return `<section class="card hero">
      <div class="lbl or">${esc(when)}</div>
      <h2>${esc(cleanName(w.workoutName))}</h2>
      ${w.description ? `<p class="desc">${esc(w.description)}</p>` : ""}
      <div class="chips">${est}<span class="chip">JOIN</span>${status}${this._bell()}</div>
      ${prev ? `<div class="sub">Eerder</div><ul class="prev">${prev}</ul>` : ""}
    </section>`;
  }
  _bell() {
    const s = this._s("input_datetime.fiets_training_melding")?.state;
    return s && /^\d/.test(s) ? `<span class="chip lnk" data-more="input_datetime.fiets_training_melding">Melding ${s.slice(0, 5)}</span>` : "";
  }

  /* ---- fietsweer ---- */
  _sun(which) {
    const v = this._a("sun.sun", which);
    if (!v) return which === "next_rising" ? 8 : 17;
    const d = new Date(v); return d.getHours() + d.getMinutes() / 60;
  }
  _hours(off) {
    const d = new Date(); d.setDate(d.getDate() + off);
    const up = this._sun("next_rising"), down = this._sun("next_setting"), now = Date.now();
    return (this._fc || []).map((f) => ({ ...f, d: new Date(f.datetime) }))
      .filter((f) => ymd(f.d) === ymd(d) && f.d.getHours() + 0.5 >= up && f.d.getHours() + 1 <= down + 0.5 && f.d.getTime() + 36e5 > now);
  }
  _len(off) {
    const d = new Date(); d.setDate(d.getDate() + off);
    const w = (this._a(G + "last_workouts", "last_workouts") || []).slice().sort((a, b) => pd(b.createdDate) - pd(a.createdDate))[0];
    return w && w.estimatedDurationInSecs && ymd(pd(w.createdDate)) === ymd(d) ? Math.max(1, Math.ceil(w.estimatedDurationInSecs / 3600)) : 2;
  }
  _best(hrs, len) {
    const n = Math.min(len, hrs.length); let best = null;
    for (let i = 0; n && i + n <= hrs.length; i++) {
      const w = hrs.slice(i, i + n), avg = w.reduce((s, f) => s + rideScore(f), 0) / n;
      if (!best || avg > best.s + 0.01) best = { s: avg, w, i, n };
    }
    return best;
  }
  _weather() {
    const seg = (v) => `<div class="seg">${["Vandaag", "Morgen"].map((n, i) => `<button data-wx="${i}" class="${v === i ? "on" : ""}">${n}</button>`).join("")}</div>`;
    if (!this._fc) return `<section class="card"><div class="lbl bl">Fietsweer</div><p class="mute">Verwachting laden…</p></section>`;
    if (!this._fc.length) return `<section class="card"><div class="lbl bl">Fietsweer</div><p class="mute">Geen weersverwachting beschikbaar.</p></section>`;
    const off = this._wd ?? (this._hours(0).length ? 0 : 1);
    const hrs = this._hours(off), b = this._best(hrs, this._len(off));
    if (!b) return `<section class="card"><div class="row"><div class="lbl bl">Fietsweer</div>${seg(off)}</div><p class="mute">${off ? "Nog geen verwachting voor morgen." : "Vandaag is er geen daglicht meer."}</p></section>`;
    const [txt, col] = verdict(b.s), W = b.w, avg = (k) => W.reduce((s, f) => s + (f[k] ?? 0), 0) / W.length, mx = (k) => Math.max(...W.map((f) => f[k] ?? 0));
    const hh = (h) => `${String(h).padStart(2, "0")}:00`;
    const rad = (f) => (f.wind_bearing ?? 0) * Math.PI / 180;
    const brg = (Math.atan2(W.reduce((s, f) => s + Math.sin(rad(f)) * f.wind_speed, 0), W.reduce((s, f) => s + Math.cos(rad(f)) * f.wind_speed, 0)) * 180 / Math.PI + 360) % 360;
    const dir = WIND[Math.round(brg / 45) % 8];
    const strip = hrs.map((f, i) => { const s = rideScore(f), on = i >= b.i && i < b.i + b.n;
      return `<div class="hr ${on ? "on" : ""}"><span>${f.d.getHours()}</span><div><i style="height:${Math.max(8, s)}%;background:${verdict(s)[1]}"></i></div><b>${nf(f.temperature)}°</b><em>${nf(f.precipitation_probability ?? 0)}%</em></div>`; }).join("");
    return `<section class="card">
      <div class="row wxh"><div class="lbl bl">Fietsweer</div>${seg(off)}</div>
      <div class="wxt"><h2>${hh(W[0].d.getHours())} – ${hh(W[W.length - 1].d.getHours() + 1)}</h2><span class="chip" style="background:${col}2e;color:${col}">${txt}</span></div>
      <p class="mute wxs">Beste moment om te rijden</p>
      <div class="tiles">
        <div><b>${nf(avg("temperature"))}°</b><em>Temperatuur</em></div>
        <div><b class="bl">${nf(avg("wind_speed"))}</b><small>km/u</small><em>Wind</em></div>
        <div><b>${nf(mx("wind_gust_speed"))}</b><small>km/u</small><em>Windstoten</em></div>
        <div><b class="bl">${nf(mx("precipitation_probability"))}%</b><em>Regenkans</em></div>
      </div>
      <div class="tip"><svg viewBox="0 0 24 24" style="transform:rotate(${Math.round(brg + 180)}deg)"><path d="M12 3l6 17-6-4-6 4z" fill="currentColor"/></svg><span>Wind uit het ${dir}. Rijd eerst die kant op, dan heb je hem op de terugweg mee.</span></div>
      <div class="hrs">${strip}</div>
      <p class="hint">Per daglichtuur: hoe hoger de balk, hoe beter. Daaronder temperatuur en regenkans.</p>
    </section>`;
  }

  /* ---- doelen ---- */
  /* plek voor extra blokken (hardlopen) in app.js */
  _title() { return "Sport App"; }
  _weekLabel() { return "Laatste 7 dagen"; }
  _left() { return ""; }
  _right() { return ""; }
  _goalKm(k, acts = this._acts()) {
    const n = new Date(), st = new Date(n.getFullYear(), k === "jaar" ? 0 : n.getMonth(), k === "week" ? n.getDate() - ((n.getDay() + 6) % 7) : 1);
    const rides = acts.filter((a) => a.d >= st).reduce((s, a) => s + (a.distance || 0), 0) / 1000;
    return k === "week" ? rides : Math.max(rides, this._v(`sensor.fiets_km_${k}`) || 0);
  }
  _goals(acts = this._acts(), pre = "fiets", label = "Doelen") {
    const n = new Date(), yl = new Date(n.getFullYear(), 1, 29).getMonth() === 1 ? 366 : 365;
    const part = { week: (((n.getDay() + 6) % 7) + 1) / 7, maand: n.getDate() / new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate(),
      jaar: (Math.floor((new Date(n.getFullYear(), n.getMonth(), n.getDate(), 12) - new Date(n.getFullYear(), 0, 1)) / 864e5) + 1) / yl };
    const data = GOALS.map((g) => ({ ...g, km: this._goalKm(g.k, acts), doel: this._v(`input_number.${pre}_doel_${g.k}`) || 1 }));
    const rings = data.map((g, i) => { const r = 62 - i * 17, c = 2 * Math.PI * r, p = Math.min(1, g.km / g.doel);
      return `<circle cx="75" cy="75" r="${r}" fill="none" stroke="${g.c}" stroke-opacity=".2" stroke-width="14"/>${p > 0.001 ? `<circle cx="75" cy="75" r="${r}" fill="none" stroke="${g.c}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${(p * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 75 75)"/>` : ""}`; }).join("");
    const rows = data.map((g) => { const diff = g.km - g.doel * part[g.k];
      const sub = g.km >= g.doel ? "Doel gehaald" : `nog ${nf(g.doel - g.km)} km · ${diff >= 0 ? "op schema" : `${nf(-diff)} km achter`}`;
      return `<div class="gl lnk" data-more="input_number.${pre}_doel_${g.k}"><em style="color:${g.c}">${g.n}</em><b>${nf(g.km, g.km < 100 ? 1 : 0)}<small> / ${nf(g.doel)} km</small></b><span>${sub}</span></div>`; }).join("");
    return `<section class="card"><div class="lbl pk">${label}</div><div class="goals"><svg viewBox="0 0 150 150" role="img" aria-label="Voortgang van je kilometerdoelen">${rings}</svg><div class="gls">${rows}</div></div></section>`;
  }

  /* ---- vormverloop ---- */
  _trend() {
    const f = FORM.find((x) => x.k === (this._fk || "ftp"));
    const seg = `<div class="seg full">${FORM.map((x) => `<button data-form="${x.k}" class="${x === f ? "on" : ""}">${x.n}</button>`).join("")}</div>`;
    const pts = (this._hist?.[f.e] || []).filter((p) => p.mean != null).map((p) => ({ t: +new Date(p.start), v: p.mean }));
    const cur = this._v(f.e); if (cur != null) pts.push({ t: Date.now(), v: cur });
    const days = new Set(pts.map((p) => ymd(new Date(p.t)))).size;
    if (days < 2) return `<div class="sub">Verloop</div>${seg}<div class="empty">Nog te weinig metingen voor een grafiek.</div>`;
    const W = 320, H = 120, vs = pts.map((p) => p.v), lo = Math.min(...vs) - f.pad, hi = Math.max(...vs) + f.pad, t0 = pts[0].t, t1 = pts[pts.length - 1].t;
    const X = (t) => 4 + ((t - t0) / (t1 - t0 || 1)) * (W - 12), Y = (v) => 8 + (1 - (v - lo) / (hi - lo)) * (H - 16);
    const line = pts.map((p, i) => `${i ? "L" : "M"}${X(p.t).toFixed(1)},${Y(p.v).toFixed(1)}`).join("");
    const L = pts[pts.length - 1], d = L.v - pts[0].v, fd = (t) => new Date(t).toLocaleDateString("nl-NL", { day: "numeric", month: "short" });
    return `<div class="sub">Verloop</div>${seg}
      <div class="trh"><b style="color:${f.c}">${nf(L.v, f.d)}</b><small>${f.u}</small><span class="mute">${Math.abs(d) < 0.005 ? "gelijk" : (d > 0 ? "+" : "−") + nf(Math.abs(d), f.d) + " " + f.u} sinds ${fd(t0)}</span></div>
      <div class="tr"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${line}L${X(t1).toFixed(1)},${H}L${X(t0).toFixed(1)},${H}Z" fill="${f.c}" fill-opacity=".14"/><path d="${line}" fill="none" stroke="${f.c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><span class="hi">${nf(hi, f.d)}</span><span class="lo">${nf(lo, f.d)}</span></div>
      <div class="ps"><span>${fd(t0)}</span><span>vandaag</span></div>`;
  }
  _acts() {
    return (this._a(G + "last_activities", "last_activities") || [])
      .filter((a) => /cycl|biking|ride/i.test(a.activityType || ""))
      .map((a) => ({ ...a, d: pd(a.startTime) })).sort((a, b) => b.d - a.d);
  }
  _doneOn(wd) { return this._acts().some((a) => ymd(a.d) === ymd(wd)); }

  /* ---- laatste 7 dagen ---- */
  _week() {
    const acts = this._acts();
    const since = Date.now() - 7 * 864e5;
    const wk = acts.filter((a) => a.d.getTime() >= since);
    const km = wk.reduce((s, a) => s + (a.distance || 0), 0) / 1000;
    const sec = wk.reduce((s, a) => s + (a.movingDuration || a.duration || 0), 0);
    const hm = wk.reduce((s, a) => s + (a.elevationGain || 0), 0);
    const load = wk.reduce((s, a) => s + (a.activityTrainingLoad || 0), 0);
    const last = acts.slice(0, 10).reverse();
    const mx = Math.max(1, ...last.map((a) => a.distance || 0));
    const bars = last.map((a) => {
      const h = Math.max(4, Math.round(((a.distance || 0) / mx) * 64));
      const indoor = /indoor|virtual/i.test(a.activityType);
      return `<div class="bar" title="${esc(day(a.d))} · ${nf((a.distance || 0) / 1000, 1)} km"><i style="height:${h}px" class="${indoor ? "in" : ""}"></i><span>${esc(a.d.toLocaleDateString("nl-NL", { day: "numeric" }))}</span></div>`;
    }).join("");
    return `<section class="card">
      <div class="row"><div class="lbl gr">${this._weekLabel()}</div><div class="mute small">${wk.length} ${wk.length === 1 ? "rit" : "ritten"}</div></div>
      <div class="tiles">
        <div><b class="gr">${nf(km, km < 100 ? 1 : 0)}</b><small>km</small><em>Afstand</em></div>
        <div><b class="bl">${sec ? dur(sec).replace(" u", "").replace(" min", "") : "0"}</b><small>${sec >= 3600 ? "uur" : "min"}</small><em>Tijd</em></div>
        <div><b class="pk">${nf(hm)}</b><small>m</small><em>Hoogte</em></div>
        <div><b class="or">${nf(load)}</b><small></small><em>Belasting</em></div>
      </div>
      ${last.length ? `<div class="sub">Laatste ${last.length} ritten · afstand</div><div class="bars">${bars}</div><div class="legend"><span><i class="lg-out"></i>Buiten</span><span><i class="lg-in"></i>Binnen</span></div>` : ""}
    </section>`;
  }

  /* ---- laatste rit ---- */
  _ride() {
    const a = this._s(G + "last_activity")?.attributes;
    if (!a || !a.startTime) return "";
    const d = pd(a.startTime);
    const zones = [1, 2, 3, 4, 5].map((z) => a[`powerTimeInZone_${z}`] || 0);
    const zt = zones.reduce((s, x) => s + x, 0);
    const zbar = zt ? `<div class="sub">Tijd per vermogenszone</div><div class="zones">${zones.map((z, i) => z ? `<i style="flex:${z};background:${ZC[i]}" title="Z${i + 1} · ${dur(z)}"></i>` : "").join("")}</div>
      <div class="zl">${zones.map((z, i) => `<span><i style="background:${ZC[i]}"></i>Z${i + 1} ${Math.round((z / zt) * 100)}%</span>`).join("")}</div>` : "";
    const route = /indoor|virtual/i.test(a.activityType || "") ? "" : this._route();
    const te = TE[a.trainingEffectLabel] || (a.trainingEffectLabel ? String(a.trainingEffectLabel).toLowerCase() : null);
    const st = (v, u, l, c = "") => `<div><b class="${c}">${v}</b><small>${u}</small><em>${l}</em></div>`;
    return `<section class="card">
      <div class="row"><div class="lbl pk">Laatste rit</div><div class="mute small">${esc(relDay(d))} · ${esc(d.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" }))}</div></div>
      <h3>${esc(cleanName(a.activityName))}</h3>
      ${route}
      <div class="stats">
        ${st(nf((a.distance || 0) / 1000, 1), "km", "Afstand", "gr")}
        ${st(dur(a.movingDuration || a.duration).replace(/ (u|min)$/, ""), (a.movingDuration || a.duration) >= 3600 ? "uur" : "min", "Tijd", "bl")}
        ${st(nf((a.averageSpeed || 0) * 3.6, 1), "km/u", "Gem. snelheid")}
        ${st(nf(a.avgPower), "W", "Gem. vermogen", "or")}
        ${st(nf(a.normPower), "W", "NP")}
        ${st(nf(a.averageHR), "bpm", "Gem. hartslag", "rd")}
        ${a.averageBikeCadence ? st(nf(a.averageBikeCadence), "rpm", "Cadans") : ""}
        ${st(nf(a.activityTrainingLoad), "", "Belasting")}
        ${te ? st(esc(te), "", `Effect ${nf(a.aerobicTrainingEffect, 1)}`, "pk") : ""}
      </div>
      ${zbar}
    </section>`;
  }
  _route(r = this._s(G + "last_activity_route")?.attributes, name = this._a(G + "last_activity", "activityName")) {
    const pts = r?.polyline;
    if (!Array.isArray(pts) || pts.length < 2) return "";
    const step = Math.max(1, Math.floor(pts.length / 400));
    const p = pts.filter((_, i) => i % step === 0);
    const lat0 = p.reduce((s, x) => s + x.lat, 0) / p.length, k = Math.cos((lat0 * Math.PI) / 180);
    const xs = p.map((x) => x.lon * k), ys = p.map((x) => -x.lat);
    const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
    if (Math.max(maxx - minx, maxy - miny) < 0.004) return ""; /* < ~400 m: binnenrit of GPS-ruis */
    const W = 320, H = 150, pad = 10, s = Math.min((W - 2 * pad) / (maxx - minx || 1), (H - 2 * pad) / (maxy - miny || 1));
    const ox = (W - (maxx - minx) * s) / 2, oy = (H - (maxy - miny) * s) / 2;
    const P = xs.map((x, i) => `${((x - minx) * s + ox).toFixed(1)},${((ys[i] - miny) * s + oy).toFixed(1)}`);
    const [sx, sy] = P[0].split(","), [ex, ey] = P[P.length - 1].split(",");
    const same = r.activity_name && name === r.activity_name;
    return `<div class="route"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#30d158"/><stop offset="1" stop-color="#ffd60a"/></linearGradient></defs>
      <polyline points="${P.join(" ")}" fill="none" stroke="url(#rg)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${sx}" cy="${sy}" r="4.5" fill="#30d158" stroke="#000" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="4.5" fill="#ff453a" stroke="#000" stroke-width="2"/>
    </svg>${same ? "" : `<div class="rcap">Route: ${esc(cleanName(r.activity_name))}</div>`}</div>`;
  }

  /* ---- vorm ---- */
  _form() {
    const ftp = this._v(G + "ftp_cycling"), wkg = this._v(G + "power_to_weight_cycling"), vo2 = this._v(G + "vo2_max_cycling") ?? this._v(G + "vo2_max");
    const lthr = this._v(G + "lactate_threshold_heart_rate"), kg = this._v(G + "weight"), rd = this._v(G + "training_readiness");
    const ts = this._s(G + "training_status")?.state;
    const t = (v, u, l, c, e) => `<div class="ft" ${e ? `data-more="${e}"` : ""}><em>${l}</em><b class="${c}">${v}</b><small>${u}</small></div>`;
    return `<section class="card">
      <div class="row"><div class="lbl bl">Vorm</div>${ts && !["unknown", "unavailable"].includes(ts) ? `<div class="mute small">${esc(ts)}</div>` : ""}</div>
      <div class="ftg">
        ${t(nf(ftp), "W", "FTP", "or", G + "ftp_cycling")}
        ${t(nf(wkg, 2), "W/kg", "Vermogen/gewicht", "or", G + "power_to_weight_cycling")}
        ${t(nf(vo2), "", "VO2max", "gr", G + "vo2_max")}
        ${t(nf(lthr), "bpm", "Drempelhartslag", "rd", G + "lactate_threshold_heart_rate")}
        ${t(nf(kg, 1), "kg", "Gewicht", "", G + "weight")}
        ${rd != null ? t(nf(rd), "%", "Gereedheid", "bl", G + "training_readiness") : ""}
      </div>
      ${this._trend()}
    </section>`;
  }

  /* ---- onderhoud ---- */
  _parts() {
    const total = (this._v(BIKE) || 0) / 1000;
    const rows = PARTS.map((p) => {
      const km = this._v(`sensor.fiets_${p.id}_km`), iv = this._v(`input_number.fiets_${p.id}_interval`) || 1;
      const ds = this._s(`input_datetime.fiets_${p.id}_datum`)?.state;
      const pct = km == null ? 0 : Math.min(1, km / iv);
      const over = km != null && km >= iv;
      const col = over ? "#ff453a" : pct >= 0.8 ? "#ff9f0a" : "#30d158";
      const left = km == null ? "–" : over ? `${nf(km - iv)} km over` : `nog ${nf(iv - km)} km`;
      const since = ds && ds !== "unknown" ? `sinds ${day(new Date(ds + "T12:00"))}` : "";
      return `<div class="part">
        <div class="pi" style="color:${col};background:${col}22">${svg(p.icon)}</div>
        <div class="pm">
          <div class="pt"><span>${esc(p.n)}</span><span class="pl" style="color:${over || pct >= 0.8 ? col : ""}">${left}</span></div>
          <div class="pb"><i style="width:${Math.max(pct * 100, 1.5)}%;background:${col}"></i></div>
          <div class="ps"><span data-more="input_number.fiets_${p.id}_interval" class="lnk">${nf(km)} / ${nf(iv)} km</span><span>${since}</span></div>
        </div>
        <button class="pbtn" data-part="${p.id}" data-label="${p.btn}">${p.btn}</button>
      </div>`;
    }).join("");
    return `<section class="card">
      <div class="row"><div class="lbl gr">Onderhoud</div><div class="mute small" data-more="${BIKE}">${esc((BIKES.find((b) => b.e === BIKE) || {}).n || "Mijn fiets")} · ${nf(total)} km</div></div>
      <div class="parts">${rows}</div>
      <p class="hint">Tik twee keer op de knop na onderhoud; de teller begint dan opnieuw. Tik op de km om de grens aan te passen.</p>
    </section>`;
  }

  /* ---- fietsen ---- */
  _bikes() {
    const rows = BIKES.filter((b) => this._s(b.e)).map((b) => {
      const km = (this._v(b.e) || 0) / 1000, n = this._a(b.e, "total_activities");
      return `<div class="bike" data-more="${b.e}"><div><b>${esc(b.n)}</b><small>${esc(b.s)}${n != null ? ` · ${n} ritten` : ""}</small></div><span>${nf(km)} <small>km</small></span></div>`;
    }).join("");
    return `<section class="card"><div class="lbl">Fietsen</div><div class="bikes">${rows}</div></section>`;
  }
}

const CSS = `
:host { display:block; --bg:#000; --card:#1c1c1e; --card2:#2c2c2e; --txt:#fff; --mute:#8e8e93; --sep:rgba(84,84,88,.45);
  --gr:#30d158; --or:#ff9f0a; --rd:#ff453a; --bl:#0a84ff; --pk:#ff375f; }
* { box-sizing:border-box; }
.wr { min-height:100vh; background:var(--bg); color:var(--txt); padding:calc(env(safe-area-inset-top) + 20px) 20px calc(env(safe-area-inset-bottom) + 28px);
  font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display","Inter",system-ui,sans-serif; -webkit-font-smoothing:antialiased; }
header { max-width:1100px; margin:0 auto 18px; position:relative; }
.hb { position:absolute; right:0; bottom:0; display:flex; gap:8px; }
.hb button { width:44px; height:44px; border:0; border-radius:50%; background:var(--card); color:var(--txt); display:grid; place-items:center; cursor:pointer; }
.hb svg { width:22px; height:22px; }
.hb .busy svg { animation:sp 1s linear infinite; }
@keyframes sp { to { transform:rotate(360deg); } }
button:focus-visible, .lnk:focus-visible { outline:2px solid var(--bl); outline-offset:2px; }
.link { border:0; background:none; color:var(--bl); font:inherit; font-size:15px; font-weight:600; padding:10px 0 0; cursor:pointer; }
.note { background:#3a2408; color:#ffd8a0; border-radius:16px; padding:12px 16px; font-size:14px; line-height:1.4; max-width:1100px; margin:0 auto 16px; }
.bsel { max-width:60%; background:var(--card2); color:var(--txt); border:0; border-radius:9px; font:inherit; font-size:14px; min-height:34px; padding:0 10px; }
.date { color:var(--mute); font-size:13px; font-weight:600; text-transform:uppercase; letter-spacing:.02em; }
h1 { margin:2px 0 0; font-size:34px; font-weight:700; letter-spacing:.01em; }
.grid { max-width:1100px; margin:0 auto; display:grid; grid-template-columns:1fr 1fr; gap:16px; align-items:start; }
.col { display:flex; flex-direction:column; gap:16px; min-width:0; }
.card { background:var(--card); border-radius:22px; padding:18px 18px 20px; }
.row { display:flex; justify-content:space-between; align-items:baseline; gap:10px; }
.lbl { font-size:15px; font-weight:600; color:var(--txt); }
.lbl.or, b.or, .or { color:var(--or); } .lbl.gr, b.gr { color:var(--gr); } .lbl.bl, b.bl { color:var(--bl); } .lbl.pk, b.pk { color:var(--pk); } b.rd { color:var(--rd); }
.mute { color:var(--mute); } .small { font-size:13px; }
h2 { margin:6px 0 0; font-size:26px; font-weight:700; line-height:1.15; }
h3 { margin:6px 0 10px; font-size:20px; font-weight:600; }
.hero { background:linear-gradient(160deg,#3a2408 0%, #1c1c1e 62%); }
.desc { white-space:pre-line; margin:8px 0 0; color:#d1d1d6; font-size:15px; line-height:1.4; }
.chips { display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; }
.chip { background:rgba(255,255,255,.1); color:#e5e5ea; font-size:13px; font-weight:600; padding:6px 11px; border-radius:999px; }
.chip.ok { background:rgba(48,209,88,.18); color:var(--gr); }
.sub { margin:18px 0 8px; color:var(--mute); font-size:13px; font-weight:600; }
.prev { list-style:none; margin:0; padding:0; }
.prev li { display:flex; justify-content:space-between; gap:12px; padding:9px 0; border-top:.5px solid var(--sep); font-size:15px; }
.prev li span:first-child { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.prev li span:last-child { flex:none; white-space:nowrap; }
.tiles { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-top:12px; }
.tiles div, .stats div { display:flex; flex-direction:column; }
.tiles b, .stats b { font-size:28px; font-weight:600; font-variant-numeric:tabular-nums; line-height:1.1; font-family:"SF Pro Rounded",-apple-system,system-ui,sans-serif; }
.tiles small, .stats small { font-size:13px; color:var(--mute); font-weight:600; text-transform:uppercase; min-height:16px; }
.tiles em, .stats em { font-style:normal; font-size:13px; color:var(--mute); margin-top:2px; }
.bars { display:flex; align-items:flex-end; gap:6px; height:84px; }
.bar { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:4px; height:100%; }
.bar i { display:block; width:100%; max-width:22px; border-radius:6px; background:var(--gr); }
.bar i.in { background:var(--bl); }
.bar i.run { background:var(--or); }
.bar span { font-size:11px; color:var(--mute); }
.legend { display:flex; gap:14px; margin-top:8px; font-size:12px; color:var(--mute); }
.legend i { display:inline-block; width:8px; height:8px; border-radius:2px; margin-right:5px; }
.lg-out { background:var(--gr); } .lg-in { background:var(--bl); }
.route { background:#0b0b0c; border-radius:16px; padding:8px; margin-bottom:14px; }
.route svg { display:block; width:100%; height:150px; }
.rcap { font-size:12px; color:var(--mute); padding:2px 6px 4px; }
.stats { display:grid; grid-template-columns:repeat(3,1fr); gap:14px 10px; }
.stats b { font-size:24px; }
.zones { display:flex; height:10px; border-radius:5px; overflow:hidden; gap:2px; }
.zones i { display:block; }
.zl { display:flex; flex-wrap:wrap; gap:4px 12px; margin-top:8px; font-size:12px; color:var(--mute); }
.zl i { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:5px; }
.ftg { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-top:12px; }
.ft { background:var(--card2); border-radius:14px; padding:12px; display:flex; flex-direction:column; }
.ft em { font-style:normal; font-size:13px; color:var(--mute); }
.ft b { font-size:26px; font-weight:600; margin-top:4px; font-variant-numeric:tabular-nums; font-family:"SF Pro Rounded",-apple-system,system-ui,sans-serif; }
.ft small { font-size:13px; color:var(--mute); font-weight:600; min-height:16px; }
.parts { margin-top:6px; }
.part { display:flex; align-items:center; gap:12px; padding:12px 0; border-top:.5px solid var(--sep); }
.part:first-child { border-top:0; }
.pi { width:38px; height:38px; flex:none; border-radius:50%; display:flex; align-items:center; justify-content:center; --mdc-icon-size:20px; }
.pi svg { width:20px; height:20px; }
.pm { flex:1; min-width:0; }
.pt { display:flex; justify-content:space-between; gap:8px; font-size:16px; font-weight:600; }
.pl { font-size:14px; font-weight:600; color:var(--mute); white-space:nowrap; }
.pb { height:6px; background:rgba(255,255,255,.1); border-radius:3px; margin:7px 0 5px; overflow:hidden; }
.pb i { display:block; height:100%; border-radius:3px; transition:width .5s ease; }
.ps { display:flex; justify-content:space-between; font-size:12px; color:var(--mute); }
.lnk { cursor:pointer; }
.pbtn { flex:none; min-width:92px; height:34px; border:0; border-radius:999px; background:rgba(255,255,255,.1); color:var(--gr); font:600 14px/1 inherit; font-family:inherit; cursor:pointer; padding:0 14px; transition:background .2s, color .2s; }
.pbtn.armed { background:var(--or); color:#000; }
.pbtn.done { background:var(--gr); color:#000; }
.hint { margin:10px 0 0; font-size:12px; color:var(--mute); line-height:1.4; }
.bikes { margin-top:6px; }
.bike { display:flex; justify-content:space-between; align-items:center; padding:11px 0; border-top:.5px solid var(--sep); cursor:pointer; }
.bike:first-child { border-top:0; }
.bike b { display:block; font-size:16px; font-weight:600; } .bike small { color:var(--mute); font-size:13px; }
.bike > span { font-size:20px; font-weight:600; font-variant-numeric:tabular-nums; }
.bike > span small { font-size:13px; }
.seg { display:flex; background:var(--card2); border-radius:9px; padding:2px; }
.seg button { border:0; background:none; color:var(--txt); font:inherit; font-size:13px; font-weight:600; min-height:32px; padding:0 14px; border-radius:7px; cursor:pointer; }
.seg button.on { background:#636366; }
.seg.full button { flex:1; padding:0 6px; }
.wxh { align-items:center; }
.wxt { display:flex; flex-wrap:wrap; align-items:center; gap:6px 12px; margin-top:8px; }
.wxt h2 { margin:0; font-variant-numeric:tabular-nums; }
.wxs { margin:4px 0 0; font-size:15px; }
.tip { display:flex; align-items:center; gap:12px; margin-top:16px; background:var(--card2); border-radius:14px; padding:11px 14px; font-size:14px; line-height:1.35; color:#e5e5ea; }
.tip svg { width:22px; height:22px; flex:none; color:var(--bl); }
.hrs { display:flex; gap:4px; margin-top:16px; overflow-x:auto; scrollbar-width:none; }
.hr { flex:1 0 30px; display:flex; flex-direction:column; align-items:center; gap:4px; padding:6px 0; border-radius:10px; font-size:12px; color:var(--mute); font-variant-numeric:tabular-nums; }
.hr.on { background:rgba(255,255,255,.1); }
.hr.on span { color:var(--txt); font-weight:700; }
.hr div { height:44px; width:8px; border-radius:4px; background:rgba(255,255,255,.08); display:flex; align-items:flex-end; }
.hr i { display:block; width:100%; border-radius:4px; }
.hr b { color:var(--txt); font-weight:600; }
.hr em { font-style:normal; font-size:11px; color:#64b5ff; }
.goals { display:flex; align-items:center; gap:20px; margin-top:12px; }
.goals svg { width:150px; flex:none; }
.gls { flex:1; min-width:0; display:flex; flex-direction:column; gap:12px; }
.gl em { display:block; font-style:normal; font-size:14px; font-weight:600; }
.gl b { display:block; font-size:22px; font-weight:600; line-height:1.15; font-variant-numeric:tabular-nums; font-family:"SF Pro Rounded",-apple-system,system-ui,sans-serif; }
.gl small { font-size:14px; color:var(--mute); }
.gl span { display:block; font-size:12px; color:var(--mute); }
.empty { margin-top:10px; padding:22px 12px; border-radius:14px; background:rgba(255,255,255,.04); text-align:center; font-size:14px; line-height:1.45; color:var(--mute); }
.trh { display:flex; align-items:baseline; gap:5px; margin-top:14px; }
.trh b { font-size:26px; font-weight:600; font-family:"SF Pro Rounded",-apple-system,system-ui,sans-serif; }
.trh small { color:var(--mute); font-weight:600; font-size:13px; }
.trh span { margin-left:auto; font-size:13px; }
.tr { position:relative; margin:8px 0 4px; }
.tr svg { display:block; width:100%; height:120px; }
.tr span { position:absolute; right:0; font-size:11px; color:var(--mute); }
.tr .hi { top:0; } .tr .lo { bottom:0; }
.foot { max-width:1100px; margin:22px auto 0; text-align:center; font-size:12px; color:#48484a; }
@media (max-width:760px) {
  .wr { padding-left:16px; padding-right:16px; }
  .grid { grid-template-columns:1fr; gap:14px; } .col { gap:14px; }
  .tiles b { font-size:24px; }
  .goals { gap:14px; } .goals svg { width:128px; } .gl b { font-size:20px; }
  .ftg { grid-template-columns:repeat(2,1fr); }
}
@media (prefers-reduced-motion:reduce) { .pb i { transition:none; } }
`;

