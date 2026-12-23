/* Sport App: haalt gegevens op bij intervals.icu en het weer bij Open-Meteo.
   Alles (sleutel, doelen, onderhoud) blijft in localStorage op dit toestel. */
import { WielrenCard, configure, esc, nf, dur, ymd, cleanName, relDay, svg, day, BIKE, BIKES } from "./dashboard.js";

const API = "https://intervals.icu/api/v1";
const ALL_PARTS = [
  { id: "ketting_wax", n: "Ketting waxen", btn: "Gewaxt", icon: "water-outline", iv: 500 },
  { id: "ketting", n: "Ketting", btn: "Vervangen", icon: "link-variant", iv: 4000 },
  { id: "band_voor", n: "Voorband", btn: "Vervangen", icon: "tire", iv: 5000 },
  { id: "band_achter", n: "Achterband", btn: "Vervangen", icon: "tire", iv: 4000 },
  { id: "remblokken", n: "Remblokken", btn: "Vervangen", icon: "car-brake-alert", iv: 3000 },
  { id: "remschijven", n: "Remschijven", btn: "Vervangen", icon: "disc", iv: 15000 },
  { id: "cassette", n: "Cassette", btn: "Vervangen", icon: "cog", iv: 10000 },
  { id: "kettingbladen", n: "Kettingbladen", btn: "Vervangen", icon: "cog-outline", iv: 20000 },
];
const FIELDS = "id,name,type,start_date_local,start_date,distance,moving_time,total_elevation_gain,average_speed,average_heartrate,average_cadence,icu_average_watts,icu_weighted_avg_watts,icu_training_load,icu_zone_times,icu_ftp,trainer,gear,source,paired_event_id";
const $ = (s) => document.querySelector(s);
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (n, d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/* ---------- opslag ---------- */
const DEF = { goals: { week: 100, maand: 400, jaar: 5000 }, runGoals: { week: 20, maand: 80, jaar: 1000 }, run: true, shoes: {}, bikes: {}, hidden: [], bike: null, loc: null };
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const demo = new URLSearchParams(location.search).has("voorbeeld");
const K = demo ? "wr-demo-" : "wr-";
let S = { ...DEF, ...read(K + "instellingen", {}) };
let key = demo ? "voorbeeld" : read("wr-sleutel", null);
let D = read(K + "gegevens", null);
let fc = null, sun = null, fcCb = null, busy = false, error = "", rev = 0;
const saveS = () => save(K + "instellingen", S);

/* ---------- intervals.icu ---------- */
class ApiError extends Error { constructor(status) { super("api " + status); this.status = status; } }
async function api(path, k = key) {
  const r = await fetch(API + path, { headers: { Authorization: "Basic " + btoa("API_KEY:" + k) }, signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new ApiError(r.status);
  return r.json();
}
const isRide = (a) => /ride/i.test(a.type || "");
const isRun = (a) => /run/i.test(a.type || "");
const SHOE_KM = 700;
const newest = (l) => l.slice().sort((a, b) => b.start_date_local.localeCompare(a.start_date_local));
async function loadData() {
  if (demo) return demoData();
  const now = new Date();
  const dates = Object.values(S.bikes).flatMap((b) => Object.values(b)).map((p) => p.at).filter(Boolean).map((x) => new Date(x));
  const oldest = new Date(Math.min(addDays(-365), ...dates));
  const [ath, acts, gear, well, ev] = await Promise.all([
    api("/athlete/0"),
    api(`/athlete/0/activities?oldest=${iso(oldest)}&newest=${iso(addDays(1))}&fields=${FIELDS}`),
    api("/athlete/0/gear").catch(() => []),
    api(`/athlete/0/wellness?oldest=${iso(addDays(-365))}&newest=${iso(now)}&fields=id,weight,vo2max`).catch(() => []),
    api(`/athlete/0/events?oldest=${iso(now)}&newest=${iso(addDays(14))}&category=WORKOUT`).catch(() => []),
  ]);
  const rides = acts.filter((a) => isRide(a) && a.source !== "STRAVA"), runs = acts.filter((a) => isRun(a) && a.source !== "STRAVA");
  const ss = (ath.sportSettings || []).find((s) => (s.types || []).includes("Ride")) || {};
  const out = {
    at: Date.now(), rides, runs, strava: acts.some((a) => a.source === "STRAVA"), ftp: ss.ftp || null, lthr: ss.lthr || null, kg: ath.icu_weight || ath.weight || null,
    gear: gear.filter((g) => g.type === "Bike" && !g.component && !g.retired).map((g) => ({ id: g.id, name: g.name, distance: g.distance || 0, activities: g.activities })),
    shoes: gear.filter((g) => g.type === "Shoes" && !g.component && !g.retired).map((g) => ({ id: g.id, name: g.name, distance: g.distance || 0 })),
    well: well.filter((w) => w.weight || w.vo2max).map((w) => ({ d: w.id, kg: w.weight, vo2: w.vo2max })),
    events: ev.filter((e) => !e.type || isRide(e) || isRun(e)).map((e) => ({ id: e.id, run: isRun(e), name: e.name, desc: e.description, d: e.start_date_local, secs: e.moving_time })),
    route: null, runRoute: null,
  };
  [out.route, out.runRoute] = await Promise.all([loadRoute(newest(rides)[0], D?.route), loadRoute(newest(runs)[0], D?.runRoute)]);
  return out;
}
const indoor = (a) => a.trainer || /virtual|indoor/i.test(a.type || "");
async function loadRoute(last, old) {
  if (!last || indoor(last)) return null;
  if (old?.id === last.id) return old;
  const m = await api(`/activity/${encodeURIComponent(last.id)}/map`).catch(() => null);
  if (!m?.latlngs) return null;
  const p = m.latlngs.filter((x) => x && x[0] != null), st = Math.max(1, Math.ceil(p.length / 400));
  return { id: last.id, p: p.filter((_, i) => i % st === 0).map(([lat, lon]) => ({ lat, lon })) };
}

/* ---------- weer (Open-Meteo) ---------- */
async function loadWeather() {
  if (demo) { [fc, sun] = demoWeather(); fcCb?.({ forecast: fc }); return; }
  if (!S.loc) { fc = []; fcCb?.({ forecast: [] }); return; }
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${S.loc.lat}&longitude=${S.loc.lon}&hourly=temperature_2m,precipitation_probability,precipitation,wind_speed_10m,wind_gusts_10m,wind_direction_10m&daily=sunrise,sunset&forecast_days=3&timezone=auto&timeformat=unixtime`, { signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error();
    const { hourly: h, daily } = await r.json();
    fc = h.time.map((t, i) => ({ datetime: new Date(t * 1000).toISOString(), temperature: h.temperature_2m[i], precipitation_probability: h.precipitation_probability[i], precipitation: h.precipitation[i], wind_speed: h.wind_speed_10m[i], wind_gust_speed: h.wind_gusts_10m[i], wind_bearing: h.wind_direction_10m[i] }));
    sun = { next_rising: new Date(daily.sunrise[0] * 1000).toISOString(), next_setting: new Date(daily.sunset[0] * 1000).toISOString() };
  } catch { fc = fc || []; }
  push(); fcCb?.({ forecast: fc });
}
async function findPlace(q) {
  const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=nl`);
  const p = (await r.json()).results?.[0];
  return p ? { name: p.name, lat: +p.latitude.toFixed(2), lon: +p.longitude.toFixed(2) } : null;
}

/* ---------- onderhoud ---------- */
const curBike = () => D?.gear.find((g) => g.id === S.bike) || D?.gear[0] || null;
const bikeKey = () => curBike()?.id || "eigen";
function part(id) {
  const b = (S.bikes[bikeKey()] ??= {});
  if (!b[id]) { b[id] = { at: new Date().toISOString(), odo: curBike()?.distance ?? null, extra: 0, iv: ALL_PARTS.find((p) => p.id === id).iv }; saveS(); }
  return b[id];
}
function partKm(id) {
  const p = part(id), g = curBike();
  const m = g && p.odo != null ? g.distance - p.odo : D.rides.filter((a) => new Date(a.start_date) >= new Date(p.at)).reduce((s, a) => s + (a.distance || 0), 0);
  return Math.max(0, m / 1000) + (p.extra || 0);
}
function resetPart(id) { const p = part(id); Object.assign(p, { at: new Date().toISOString(), odo: curBike()?.distance ?? null, extra: 0 }); saveS(); push(); }

/* ---------- gegevens in de vorm die het dashboard verwacht ---------- */
const conv = (a) => {
  const z = Object.fromEntries((a.icu_zone_times || []).filter((x) => /^Z\d$/.test(x.id)).map((x) => [x.id, x.secs || 0]));
  return { activityName: a.name, activityType: indoor(a) ? "indoor_cycling" : "road_biking", distance: a.distance, movingDuration: a.moving_time, duration: a.moving_time, elevationGain: a.total_elevation_gain,
    activityTrainingLoad: a.icu_training_load, startTime: a.start_date_local, averageSpeed: a.average_speed, avgPower: a.icu_average_watts, normPower: a.icu_weighted_avg_watts, averageHR: a.average_heartrate, averageBikeCadence: a.average_cadence,
    powerTimeInZone_1: z.Z1, powerTimeInZone_2: z.Z2, powerTimeInZone_3: z.Z3, powerTimeInZone_4: z.Z4, powerTimeInZone_5: (z.Z5 || 0) + (z.Z6 || 0) + (z.Z7 || 0) };
};
const weights = () => D.well.filter((w) => w.kg).sort((a, b) => a.d.localeCompare(b.d));
const curKg = () => weights().at(-1)?.kg ?? D.kg;
function states() {
  const o = {}, u = String(++rev);
  const st = (k, state, attributes = {}) => { o[k] = { state: String(state ?? "unknown"), attributes, last_updated: u }; };
  const G = "sensor.garmin_connect_", rides = newest(D.rides);
  const list = rides.map(conv), kg = curKg();
  st(G + "last_activities", list.length, { last_activities: list });
  if (list[0]) st(G + "last_activity", list[0].activityName, list[0]);
  if (D.route) st(G + "last_activity_route", D.route.p.length, { polyline: D.route.p, activity_name: list[0]?.activityName });
  st(G + "ftp_cycling", D.ftp); st(G + "weight", kg); st(G + "power_to_weight_cycling", D.ftp && kg ? D.ftp / kg : null);
  st(G + "lactate_threshold_heart_rate", D.lthr); st(G + "vo2_max", D.well.filter((w) => w.vo2).sort((a, b) => a.d.localeCompare(b.d)).at(-1)?.vo2);
  for (const k of ["week", "maand", "jaar"]) { st("input_number.fiets_doel_" + k, S.goals[k]); st("input_number.loop_doel_" + k, S.runGoals[k]); }
  const g = curBike();
  if (!D.gear.length) st("bike:0", D.rides.reduce((s, a) => s + (a.distance || 0), 0), { total_activities: D.rides.length });
  D.gear.forEach((b, i) => st("bike:" + i, b.distance, { total_activities: b.activities }));
  for (const p of ALL_PARTS) { const x = part(p.id);
    st(`sensor.fiets_${p.id}_km`, Math.round(partKm(p.id))); st(`input_number.fiets_${p.id}_interval`, x.iv); st(`input_datetime.fiets_${p.id}_datum`, iso(new Date(x.at))); }
  if (sun) st("sun.sun", "x", sun);
  configure({ bike: "bike:" + Math.max(0, D.gear.indexOf(g)), bikes: D.gear.length ? D.gear.map((b, i) => ({ e: "bike:" + i, n: b.name || "Fiets", s: "Fiets" })) : [{ e: "bike:0", n: "Alle ritten samen", s: "Laatste jaar" }], parts: ALL_PARTS.filter((p) => !S.hidden.includes(p.id)) });
  return o;
}
function history() {
  const ws = weights(), G = "sensor.garmin_connect_", kgAt = (d) => { let v = ws[0]?.kg ?? D.kg; for (const w of ws) { if (w.d > d) break; v = w.kg; } return v; };
  const byDay = {}; D.rides.filter((a) => a.icu_ftp && new Date(a.start_date) > addDays(-365)).forEach((a) => { byDay[a.start_date_local.slice(0, 10)] = a.icu_ftp; });
  const f = Object.entries(byDay).sort(([a], [b]) => a.localeCompare(b)), t = (d) => +new Date(d + "T12:00");
  return { [G + "ftp_cycling"]: f.map(([d, v]) => ({ start: t(d), mean: v })), [G + "weight"]: ws.map((w) => ({ start: t(w.d), mean: w.kg })),
    [G + "power_to_weight_cycling"]: f.filter(([d]) => kgAt(d)).map(([d, v]) => ({ start: t(d), mean: v / kgAt(d) })) };
}

/* ---------- dashboard ---------- */
const showRun = () => S.run && ((D?.runs || []).length > 0 || (D?.events || []).some((e) => e.run));
const events = () => (D.events || []).filter((e) => !e.run || S.run);
const pace = (secs, m) => { if (!(m > 0) || !(secs > 0)) return "–"; const s = Math.round(secs / (m / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const clock = (s) => [dur(s).replace(/ (u|min)$/, ""), s >= 3540 + 30 ? "uur" : "min"];
class AppDashboard extends WielrenCard {
  _weekLabel() { return showRun() ? "Fietsen · laatste 7 dagen" : "Laatste 7 dagen"; }
  _goals(acts, pre, label = showRun() ? "Fietsdoelen" : "Doelen") { return super._goals(acts, pre, label); }
  _runs() { return newest(D.runs || []).map((a) => ({ ...a, d: new Date(a.start_date_local) })); }
  _left() { return showRun() ? this._runWeek() + this._lastRun() : ""; }
  _right() { return showRun() ? this._goals(this._runs(), "loop", "Hardloopdoelen") + this._shoes() : ""; }
  _runWeek() {
    const all = this._runs(), wk = all.filter((a) => a.d.getTime() >= Date.now() - 7 * 864e5), sum = (k) => wk.reduce((s, a) => s + (a[k] || 0), 0);
    const m = sum("distance"), secs = sum("moving_time"), [t, tu] = clock(secs), last = all.slice(0, 10).reverse(), mx = Math.max(1, ...last.map((a) => a.distance || 0));
    const bars = last.map((a) => `<div class="bar" title="${esc(day(a.d))} · ${nf((a.distance || 0) / 1000, 1)} km"><i class="run" style="height:${Math.max(4, Math.round((a.distance || 0) / mx * 64))}px"></i><span>${a.d.getDate()}</span></div>`).join("");
    return `<section class="card"><div class="row"><div class="lbl or">Hardlopen · laatste 7 dagen</div><div class="mute small">${wk.length} keer</div></div>
      <div class="tiles"><div><b class="gr">${nf(m / 1000, m < 1e5 ? 1 : 0)}</b><small>km</small><em>Afstand</em></div><div><b class="bl">${secs ? t : "0"}</b><small>${tu}</small><em>Tijd</em></div>
        <div><b class="pk">${pace(wk.reduce((s, a) => s + (a.distance ? a.moving_time || 0 : 0), 0), m)}</b><small>/km</small><em>Tempo</em></div><div><b class="or">${nf(sum("icu_training_load"))}</b><small></small><em>Belasting</em></div></div>
      ${last.length ? `<div class="sub">Laatste ${last.length} keer · afstand</div><div class="bars">${bars}</div>` : ""}</section>`;
  }
  _lastRun() {
    const a = this._runs()[0]; if (!a) return "";
    const name = cleanName(a.name || "Hardlopen"), [t, tu] = clock(a.moving_time || 0), cad = a.average_cadence ? (a.average_cadence < 120 ? a.average_cadence * 2 : a.average_cadence) : null; /* Garmin telt per been */
    const st = (v, u, l, c = "") => `<div><b class="${c}">${v}</b><small>${u}</small><em>${l}</em></div>`;
    return `<section class="card"><div class="row"><div class="lbl or">Laatste loop</div><div class="mute small">${esc(relDay(a.d))} · ${esc(a.d.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" }))}</div></div>
      <h3>${esc(name)}</h3>${D.runRoute && !indoor(a) ? this._route({ polyline: D.runRoute.p, activity_name: a.name || "x" }, a.name || "x") : ""}
      <div class="stats">${st(nf((a.distance || 0) / 1000, 1), "km", "Afstand", "gr")}${st(t, tu, "Tijd", "bl")}${st(pace(a.moving_time, a.distance), "/km", "Gem. tempo", "or")}
        ${st(nf(a.average_heartrate), "bpm", "Gem. hartslag", "rd")}${cad ? st(nf(cad), "spm", "Passen") : ""}${st(nf(a.total_elevation_gain), "m", "Hoogte")}${st(nf(a.icu_training_load), "", "Belasting")}</div></section>`;
  }
  _shoes() {
    const l = D.shoes || []; if (!l.length) return "";
    return `<section class="card"><div class="lbl gr">Hardloopschoenen</div><div class="parts">${l.map((g, i) => { const km = g.distance / 1000, iv = S.shoes[g.id] || SHOE_KM, p = Math.min(1, km / iv), over = km >= iv, c = over ? "#ff453a" : p >= .8 ? "#ff9f0a" : "#30d158";
      return `<div class="part"><div class="pi" style="color:${c};background:${c}22">${svg("shoe-sneaker")}</div><div class="pm"><div class="pt"><span>${esc(g.name || "Schoenen")}</span><span class="pl" style="color:${p >= .8 ? c : ""}">${over ? `${nf(km - iv)} km over` : `nog ${nf(iv - km)} km`}</span></div>
        <div class="pb"><i style="width:${Math.max(p * 100, 1.5)}%;background:${c}"></i></div><div class="ps"><span class="lnk" data-more="schoen:${i}">${nf(km)} / ${nf(iv)} km</span></div></div></div>`; }).join("")}</div>
      <p class="hint">Tik op de km om de grens aan te passen. Nieuwe schoenen voeg je toe in intervals.icu.</p></section>`;
  }
  _render() {
    super._render();
    const r = this.shadowRoot; if (!r || !this._hass) return;
    const msg = error || (D?.strava && !demo ? "Een deel van je activiteiten komt van Strava. Die mag intervals.icu niet doorgeven. Koppel Garmin daar rechtstreeks, dan zie je alles." : "") || (demo ? "Dit is een voorbeeld met verzonnen gegevens." : "");
    if (msg && !r.querySelector(".note")) r.querySelector("header")?.insertAdjacentHTML("afterend", `<div class="note" role="status">${esc(msg)}</div>`);
    if (demo) r.querySelector(".note")?.insertAdjacentHTML("beforeend", ` <a href="./" style="color:inherit;font-weight:600">Eigen gegevens koppelen</a>`);
    r.querySelector('[data-act="refresh"]')?.classList.toggle("busy", busy);
    r.querySelectorAll("[data-act]").forEach((b) => { b.onclick = () => (b.dataset.act === "refresh" ? refresh() : openSettings()); });
    const sel = r.querySelector(".bsel"); if (sel) sel.onchange = () => { S.bike = sel.value; saveS(); push(); };
  }
  _more(id) {
    const g = id.match(/^input_number\.fiets_doel_(\w+)$/), p = id.match(/^input_number\.fiets_(\w+)_interval$/);
    const lg = id.match(/^input_number\.loop_doel_(\w+)$/), s = id.match(/^schoen:(\d+)$/);
    if (g) openGoal(g[1], S.goals); else if (lg) openGoal(lg[1], S.runGoals, "Hardloopdoel"); else if (s) openShoe(D.shoes[+s[1]]); else if (p) openPart(p[1]);
  }
  _event(off) { const d = iso(addDays(off)); return (D.events || []).filter((e) => !e.run && e.d.slice(0, 10) === d)[0]; }
  _len(off) { const e = this._event(off); return e?.secs ? Math.max(1, Math.ceil(e.secs / 3600)) : 2; }
  _workout() {
    const t = iso(new Date()), l = events().filter((e) => e.d.slice(0, 10) >= t).sort((a, b) => a.d.localeCompare(b.d)), w = l[0];
    if (!w) return `<section class="card hero"><div class="lbl or">Training</div><h2>Geen training gepland</h2><p class="mute">Trainingen uit je kalender van intervals.icu verschijnen hier.</p></section>`;
    const d = new Date(w.d), done = w.run ? this._runs().some((a) => ymd(a.d) === ymd(d)) : this._doneOn(d), kind = (e) => (e.run ? "Hardlopen" : "Fietsen"), both = showRun(), desc = (w.desc || "").trim();
    const next = l.slice(1, 4).map((x) => `<li><span>${esc(cleanName(x.name))}${both ? ` <span class="mute">· ${kind(x)}</span>` : ""}</span><span class="mute">${esc(relDay(new Date(x.d)))}</span></li>`).join("");
    return `<section class="card hero"><div class="lbl or">${esc(relDay(d))}</div><h2>${esc(cleanName(w.name))}</h2>
      ${desc ? `<p class="desc">${esc(desc.length > 260 ? desc.slice(0, 257) + "…" : desc)}</p>` : ""}
      <div class="chips">${both ? `<span class="chip">${kind(w)}</span>` : ""}${w.secs ? `<span class="chip">${dur(w.secs)}</span>` : ""}${done ? `<span class="chip ok">✓ Gedaan</span>` : ""}</div>
      ${next ? `<div class="sub">Daarna</div><ul class="prev">${next}</ul>` : ""}</section>`;
  }
  _weather() {
    if (!S.loc && !demo) return `<section class="card"><div class="lbl bl">Fietsweer</div><p class="mute">Vul je woonplaats in om het beste moment om te rijden te zien.</p><button class="link" data-act="settings">Woonplaats instellen</button></section>`;
    return super._weather();
  }
  _parts() {
    const h = super._parts(); if (BIKES.length < 2) return h;
    return h.replace(/<div class="mute small" data-more="bike:\d+">.*?<\/div>/, `<select class="bsel" aria-label="Fiets kiezen">${D.gear.map((g, i) => `<option value="${esc(g.id)}" ${"bike:" + i === BIKE ? "selected" : ""}>${esc(g.name)} · ${nf(g.distance / 1000)} km</option>`).join("")}</select>`);
  }
}
customElements.define("wielren-app", AppDashboard);

let el = null;
const connection = { subscribeMessage: async (cb) => { fcCb = cb; if (fc) setTimeout(() => cb({ forecast: fc })); return () => { if (fcCb === cb) fcCb = null; }; } };
function push() {
  if (!D) return;
  if (!el) { $("#start").hidden = true; el = document.createElement("wielren-app"); el.setConfig({}); $("#main").replaceChildren(el); }
  el._histAt = 0;
  el.hass = { states: states(), connection, callWS: async () => history(), callService: (_d, _s, x) => setTimeout(() => resetPart(x.onderdeel), 700) };
}
async function refresh() {
  if (busy || !key) return;
  busy = true; el?._render();
  const w = loadWeather();
  try { D = await loadData(); error = ""; save(K + "gegevens", D); }
  catch (e) { error = e.status === 401 || e.status === 403 ? "Je sleutel van intervals.icu werkt niet meer. Vul bij Instellingen een nieuwe in." : "Verversen lukt nu niet. Je ziet de laatst bekende gegevens."; }
  await w; busy = false; push(); el?._render();
}

/* ---------- vensters ---------- */
const dlg = $("#venster");
function sheet(title, body, onSave) {
  dlg.innerHTML = `<form method="dialog"><h2>${esc(title)}</h2>${body}<p class="fout" role="alert"></p><div class="knoppen"><button type="button" class="stil" data-x>Annuleer</button><button class="hoofd">Bewaar</button></div></form>`;
  dlg.querySelector("[data-x]").onclick = () => dlg.close();
  dlg.querySelector("form").onsubmit = async (ev) => { ev.preventDefault(); const f = new FormData(ev.target), b = ev.target.querySelector(".hoofd"); b.disabled = true;
    let m; try { m = await onSave(f); } catch { m = "Dat lukte niet. Controleer je internetverbinding."; }
    b.disabled = false; if (m) dlg.querySelector(".fout").textContent = m; else { dlg.close(); push(); } };
  dlg.showModal();
}
const field = (n, label, v, attr = "") => `<label>${label}<input name="${n}" value="${esc(v ?? "")}" ${attr}></label>`;
const numAttr = (min, max) => `type="number" inputmode="numeric" required min="${min}" max="${max}"`;
function openGoal(k, goals, t = "Doel") { sheet(`${t} per ${k}`, field("v", "Kilometers", goals[k], numAttr(1, 100000)), (f) => { goals[k] = +f.get("v"); saveS(); }); }
function openShoe(g) { if (g) sheet(g.name || "Schoenen", field("v", "Vervangen na (km)", S.shoes[g.id] || SHOE_KM, numAttr(50, 10000)), (f) => { S.shoes[g.id] = +f.get("v"); saveS(); }); }
function openPart(id) {
  const p = part(id), d = ALL_PARTS.find((x) => x.id === id), now = Math.round(partKm(id));
  sheet(d.n, field("iv", "Aan de beurt na (km)", p.iv, numAttr(10, 100000)) + field("km", "Nu al gereden (km)", now, numAttr(0, 100000)), (f) => { p.iv = +f.get("iv"); p.extra = (p.extra || 0) + (+f.get("km") - now); saveS(); });
}
function openSettings() {
  sheet("Instellingen", field("loc", "Woonplaats voor het weer", S.loc?.name, 'autocomplete="address-level2"') +
    (demo ? "" : field("key", "Nieuwe sleutel van intervals.icu", "", 'type="password" autocomplete="off" placeholder="Laat leeg om niets te veranderen"')) +
    `<fieldset><legend>Overzicht</legend><label class="vink"><input type="checkbox" name="run" ${S.run ? "checked" : ""}>Hardlopen tonen</label></fieldset><fieldset><legend>Onderdelen bijhouden</legend>${ALL_PARTS.map((p) => `<label class="vink"><input type="checkbox" name="p" value="${p.id}" ${S.hidden.includes(p.id) ? "" : "checked"}>${p.n}</label>`).join("")}</fieldset>
    <div class="extra"><button type="button" id="bk">Back-up opslaan</button><button type="button" id="tz">Back-up terugzetten</button><input type="file" id="tzf" accept="application/json,.json" hidden>${demo ? "" : `<button type="button" id="uit" class="rood">Afmelden op dit toestel</button>`}</div>`,
  async (f) => {
    const q = (f.get("loc") || "").trim(), nk = (f.get("key") || "").trim();
    if (nk) { try { await api("/athlete/0", nk); } catch (e) { return e.status ? "Deze sleutel werkt niet." : "Geen verbinding met intervals.icu."; } }
    let loc = S.loc; if (!q) loc = null; else if (q !== S.loc?.name) { loc = await findPlace(q); if (!loc) return "Die plaats kan ik niet vinden."; }
    S.loc = loc; S.run = f.has("run"); S.hidden = ALL_PARTS.map((p) => p.id).filter((id) => !f.getAll("p").includes(id)); saveS();
    if (nk) { key = nk; save("wr-sleutel", key); D = null; }
    if (nk) refresh(); else loadWeather();
  });
  $("#bk").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ wielrennen: 1, instellingen: S }, null, 1)], { type: "application/json" })); a.download = `sport-app-backup-${iso(new Date())}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  $("#tz").onclick = () => $("#tzf").click();
  $("#tzf").onchange = async (ev) => { try { const j = JSON.parse(await ev.target.files[0].text()); const s = cleanBackup(j); S = s; saveS(); dlg.close(); push(); loadWeather(); } catch { dlg.querySelector(".fout").textContent = "Dit is geen geldige back-up."; } };
  if ($("#uit")) $("#uit").onclick = (ev) => { const b = ev.target; if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = "Zeker weten? Je tellers worden gewist"; return; } ["sleutel", "gegevens", "instellingen"].forEach((k) => localStorage.removeItem("wr-" + k)); location.reload(); };
}
function cleanBackup(j) {
  const s = j.instellingen, n = (v, d) => (Number.isFinite(v) ? v : d); if (j.wielrennen !== 1 || !s) throw new Error();
  const bikes = {}; for (const [b, ps] of Object.entries(s.bikes || {})) { bikes[b] = {}; for (const d of ALL_PARTS) { const p = ps[d.id]; if (p && !isNaN(new Date(p.at))) bikes[b][d.id] = { at: String(p.at), odo: n(p.odo, null), extra: n(p.extra, 0), iv: n(p.iv, d.iv) }; } }
  return { goals: { week: n(s.goals?.week, 100), maand: n(s.goals?.maand, 400), jaar: n(s.goals?.jaar, 5000) }, runGoals: { week: n(s.runGoals?.week, 20), maand: n(s.runGoals?.maand, 80), jaar: n(s.runGoals?.jaar, 1000) }, run: s.run !== false,
    shoes: Object.fromEntries(Object.entries(s.shoes || {}).filter(([, v]) => Number.isFinite(v) && v > 0)), bikes, hidden: ALL_PARTS.map((p) => p.id).filter((id) => (s.hidden || []).includes(id)), bike: typeof s.bike === "string" ? s.bike : null,
    loc: s.loc && Number.isFinite(s.loc.lat) && Number.isFinite(s.loc.lon) ? { name: String(s.loc.name), lat: s.loc.lat, lon: s.loc.lon } : null };
}

/* ---------- voorbeeldgegevens ---------- */
function demoData() {
  const names = ["4x 10 min tempo", "Duurrit", "8x 2 min VO2max", "Sweetspot", "Herstelrit", "Rondje met de groep"], rides = [];
  for (let i = 340, n = 0; i >= 1; i -= [2, 3, 2, 4][n % 4], n++) {
    const d = addDays(-i); d.setHours(9 + (n % 7), 12); const inn = n % 5 === 3, km = inn ? 24 + (n % 3) * 4 : 38 + ((n * 17) % 55), v = inn ? 8.6 : 8.4 + (n % 4) * 0.25, secs = Math.round(km * 1000 / v);
    rides.push({ id: "d" + n, name: names[n % 6], type: inn ? "VirtualRide" : "Ride", start_date_local: iso(d) + `T${String(d.getHours()).padStart(2, "0")}:12:00`, start_date: d.toISOString(), distance: km * 1000, moving_time: secs, total_elevation_gain: inn ? 180 : km * 3, average_speed: v, average_heartrate: 138 + (n % 4) * 5, average_cadence: 86 + (n % 4), icu_average_watts: 178 + (n % 5) * 9, icu_weighted_avg_watts: 194 + (n % 5) * 10, icu_training_load: Math.round(secs / 55), icu_ftp: 228 + Math.floor((340 - i) / 60) * 5,
      icu_zone_times: [["Z1", .14], ["Z2", .41], ["Z3", .27], ["Z4", .13], ["Z5", .05]].map(([id, f]) => ({ id, secs: Math.round(secs * f) })) });
  }
  const runs = [], rn = ["Rustige duurloop", "Intervallen 6x 800 m", "Duurloop", "Herstelloop"];
  for (let i = 338, n = 0; i >= 1; i -= [4, 3, 5][n % 3], n++) {
    const d = addDays(-i), m = [8200, 6400, 12100, 5000][n % 4], v = [2.95, 3.35, 2.9, 2.7][n % 4]; d.setHours(18, 30);
    runs.push({ id: "r" + n, name: rn[n % 4], type: "Run", start_date_local: iso(d) + "T18:30:00", start_date: d.toISOString(), distance: m, moving_time: Math.round(m / v), total_elevation_gain: 20 + (n % 4) * 9, average_heartrate: 142 + (n % 4) * 6, average_cadence: 84 + (n % 3), icu_training_load: Math.round(m / v / 50) });
  }
  const last = rides.at(-1); last.type = "Ride";
  const p = Array.from({ length: 200 }, (_, i) => { const t = i / 199 * 6.283; return { lat: 52.09 + .09 * Math.sin(t) + .02 * Math.sin(3 * t), lon: 5.4 + .13 * Math.cos(t) + .02 * Math.cos(4 * t) }; });
  const seed = (km, at) => ({ at: addDays(-at).toISOString(), odo: null, extra: 0, km });
  if (!S.bikes.b1) { S.bikes.b1 = Object.fromEntries(ALL_PARTS.map((q, i) => [q.id, { at: addDays(-20 - i * 25).toISOString(), odo: 6240000 - [430, 2100, 1900, 3450, 1200, 5400, 6000, 6240][i] * 1000, extra: 0, iv: q.iv }])); saveS(); }
  const ev = (o, name, desc, secs) => ({ id: o, name, desc, secs, d: iso(addDays(o)) + "T00:00:00" });
  return { at: Date.now(), rides, runs, runRoute: { id: runs.at(-1).id, p: p.map((x, i) => ({ lat: 52.1 + (x.lat - 52.09) * .1, lon: 5.3 + (x.lon - 5.4) * .06 + .001 * Math.sin(i / 8) })) }, shoes: [{ id: "s1", name: "Trainingsschoenen", distance: 612000 }, { id: "s2", name: "Wedstrijdschoenen", distance: 148000 }], ftp: 253, lthr: 172, kg: 74.2, gear: [{ id: "b1", name: "Racefiets", distance: 6240000, activities: 118 }, { id: "b2", name: "Gravelbike", distance: 1830000, activities: 41 }],
    well: Array.from({ length: 45 }, (_, i) => ({ d: iso(addDays(-(44 - i) * 7)), kg: +(76.4 - i * .05 + Math.sin(i) * .25).toFixed(1), vo2: 54 })),
    events: [ev(0, "3x 15 min tempo", "3 blokken van 15 minuten in de tempozone, met 5 minuten rust ertussen.", 7200), { ...ev(1, "Rustige duurloop", "", 3000), run: true }, ev(2, "Rustige duurrit", "", 9000), ev(4, "6x 3 min VO2max", "", 5400)], route: { id: last.id, p } };
}
function demoWeather() {
  const f = []; for (let i = 0; i < 48; i++) { const d = addDays(0); d.setHours(i); const h = i % 24; f.push({ datetime: d.toISOString(), temperature: 10 + 5 * Math.sin((h - 8) / 24 * 6.28), wind_speed: 28 - h * .8, wind_gust_speed: 46 - h, wind_bearing: 230, precipitation_probability: h < 11 ? 55 : 10, precipitation: h < 11 ? .3 : 0 }); }
  const r = addDays(0), s = addDays(0); r.setHours(8, 0); s.setHours(18, 0); return [f, { next_rising: r.toISOString(), next_setting: s.toISOString() }];
}

/* ---------- start ---------- */
$("#koppel").onsubmit = async (ev) => {
  ev.preventDefault(); const f = new FormData(ev.target), b = ev.target.querySelector("button"), fout = ev.target.querySelector(".fout"), k = f.get("key").trim(), q = f.get("loc").trim();
  fout.textContent = ""; b.disabled = true; b.textContent = "Verbinden…";
  try {
    await api("/athlete/0", k);
    if (q) { const l = await findPlace(q).catch(() => null); if (l) S.loc = l; }
    key = k; save("wr-sleutel", k); saveS(); await refresh(); if (!D) fout.textContent = error;
  } catch (e) { fout.textContent = e.status ? "Deze sleutel werkt niet. Kopieer hem opnieuw uit intervals.icu." : "Geen verbinding met intervals.icu. Probeer het zo nog eens."; }
  b.disabled = false; b.textContent = "Verbinden";
};
if (key) { if (D) push(); refresh(); } else $("#start").hidden = false;
document.addEventListener("visibilitychange", () => { if (!document.hidden && key && Date.now() - (D?.at || 0) > 10 * 6e4) refresh(); });
if ("serviceWorker" in navigator && !demo) navigator.serviceWorker.register("sw.js").catch(() => {});
