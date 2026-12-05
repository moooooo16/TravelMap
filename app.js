// The map and the side panel of one country (COUNTRY and CODE: boot.js). Data: data/base.js, then data/<code>/*.js
// (STATES, CITIES, POIS, FESTIVALS, MONTHS, CLIMATE, YEAR, WIKI, LINKS, OWN, TOP, HISTORY, PAGES, PHOTOS, BOUNDS;
// ADVISORY, and with it the 安全 tab, only where the country has travel advisories by state).

const CATS = COUNTRY.cats;
const HOME_ZOOM = COUNTRY.view[2]; // the zoom that shows the whole country: the others are counted from it
const SAFETY = typeof ADVISORY !== "undefined";
const FAM = { kids: ["不适合小孩", "小孩需留意", "适合小孩"], elders: ["不适合老人", "老人需留意", "适合老人"] };
const FAM_CLASS = ["no", "amber", "green"];
// Zoomed out, only the best sights are on the map; each step in adds a star's worth.
const minStars = (zoom) => (zoom <= HOME_ZOOM + 1 ? 5 : zoom === HOME_ZOOM + 2 ? 4 : zoom === HOME_ZOOM + 3 ? 3 : 1);
const $ = (selector) => document.querySelector(selector);
const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const q = encodeURIComponent;
const store = {
  get: (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set: (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private window: this visit only */ } },
};

for (const p of POIS) {
  p.state = CITIES[p.city].state;
  p.top = Object.keys(TOP).indexOf(p.zh) + 1; // 1-10 for the country's ten, else 0
  p.own = OWN[p.zh] ?? p.stars; // two scores: the sight's own, and (stars) with elders and children along
}
// The trip lives in the link, nowhere else, and a link is one country's: ?c=<code>#s=<base64 of {l: liked names, d: red states, t: start and pace, m: month}>.
// The plain address is always a clean start; a change rewrites the link in the address bar, which is the
// version to send on. Whoever opens a link goes on from it and sends back the next one.
const pack = (value) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unpack = (text) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))));
let sent = null;
try {
  if (location.hash.startsWith("#s=")) sent = unpack(location.hash.slice(3));
} catch { /* a mangled link: the visitor's own choices */ }
const mine = {
  get: (key, fallback) => sent?.[key[0]] ?? fallback,
  set: () => { // after any change: the address bar becomes the new version
    sent = { l: [...liked], d: [...danger], t: trip, m: month };
    history.replaceState(null, "", `${PLAIN}#s=${pack(sent)}`);
  },
};
const PLAIN = `${location.pathname}?c=${CODE}`; // the country's page with no trip
const shareLink = () => `${location.origin}${PLAIN}#s=${pack({ l: [...liked], d: [...danger], t: trip, m: month })}`;
const KEPT = SAFETY ? "♡、行程设置和标红的州" : "♡ 和行程设置"; // what a link carries
const SHARE = `<button class="btn" data-act="share">复制链接</button> <button class="btn" data-act="fresh">从头开始</button> <span class="sub">${KEPT}只记在地址栏的链接里：发给别人，对方接着改，再把新链接发回来。不带链接打开就是从零开始。</span>`;
const DEFAULT_DANGER = Object.values(STATES).filter((s) => s.mine || s.us === 4).map((s) => s.code);
const danger = new Set(mine.get("danger", DEFAULT_DANGER));
document.title = `旅行地图 · ${COUNTRY.zh}`;
$("#trip").textContent = `${COUNTRY.flag} ${COUNTRY.zh} ▾`;
$("#trip").href = location.pathname; // the list of countries
document.querySelector('#tabs [data-tab="safety"]').hidden = !SAFETY;
const liked = new Set(mine.get("liked", []).filter((zh) => POIS.some((p) => p.zh === zh))); // sights' names, for the trip
const trip = { start: "", pace: 2 }; // the first city; sights a day
const filters = { by: "stars", cats: new Set(), stars: 1, kids: false, elders: false, safe: false };
let tab = "explore", view = { type: "home" }, month = 0, query = "";
if (sent) { // a link opens on the trip it carries
  Object.assign(trip, sent.t);
  month = sent.m ?? 0;
  if (sent.l?.length) tab = "trip";
}
const trail = [];

// "red": marked dangerous; "orange": an advisory for part of it; "": neither.
const level = (code) => (danger.has(code) ? "red" : STATES[code].us >= 3 || STATES[code].ca ? "orange" : "");
const shown = (p) =>
  p[filters.by] >= filters.stars && (!filters.cats.size || filters.cats.has(p.cat)) && (!filters.kids || p.kids === 2) &&
  (!filters.elders || p.elders === 2) && (!filters.safe || !danger.has(p.state));
const byStars = (a, b) => b[filters.by] - a[filters.by] || b.own + b.stars - a.own - a.stars || b.kids + b.elders - a.kids - a.elders;
const photo = (item) => WIKI[item.wiki]?.img || "";
const CITY_PAGES = new Set(Object.values(CITIES).map((c) => c.wiki)); // a sight that borrows its city's page has no page of its own
const MORE = typeof PHOTOS === "undefined" ? {} : PHOTOS; // data/photos.js may be missing, or half written by the tool
const gallery = (p) => [...new Set([photo(p), ...(MORE[p.zh] ?? [])].filter(Boolean))];
const site = (p) => LINKS[p.zh] || "";

// ── the map ──
const map = L.map("map", { zoomControl: false, minZoom: HOME_ZOOM - 1 }).setView(COUNTRY.view.slice(0, 2), HOME_ZOOM);
L.control.zoom({ position: "topright" }).addTo(map);
tiles().addTo(map);
map.createPane("pois").style.zIndex = 450; // over the states' shapes, under the cities' names
const shapes = {}; // state code -> its layer
const borders = {}; // state code -> its GeoJSON geometry
// What hovering a city or a sight shows: its card, without a click.
const HOVER = { className: "hover", direction: "top", offset: [0, -8], opacity: 1 };
const hoverCard = (img, title, line, tags, text) =>
  `${img ? `<img src="${img}" alt="">` : ""}<b>${esc(title)}</b><div class="sub">${line}</div>${tags}<p>${esc(text)}</p>`;
const boundLayer = L.layerGroup().addTo(map); // the chosen city's boundary
const poiLayer = L.layerGroup().addTo(map), festLayer = L.layerGroup().addTo(map), tripLayer = L.layerGroup().addTo(map);

const stateStyle = (code) =>
  ({
    red: { color: "#d70015", weight: 1.5, dashArray: null, fillColor: "#ff3b30", fillOpacity: 0.38 },
    orange: { color: "#ff9500", weight: 1.5, dashArray: "5 5", fillColor: "#ff9500", fillOpacity: 0.1 },
    "": { color: "#8e8e93", weight: 0.7, dashArray: null, fillColor: "#fff", fillOpacity: 0 },
  })[level(code)];
const stateOf = (v) => (v.type === "state" ? v.id : v.type === "city" ? CITIES[v.id].state : v.type === "poi" ? POIS[v.id].state : "");
const paintStates = () => Object.entries(shapes).forEach(([code, layer]) => {
  layer.setStyle(stateStyle(code));
  if (code !== stateOf(view) || tab !== "explore") return;
  layer.setStyle({ weight: 3, dashArray: null, ...(level(code) === "red" ? {} : { color: "#1d1d1f" }) }); // the state being read
  layer.bringToFront();
});
const CITY_BOUNDS = typeof BOUNDS === "undefined" ? {} : BOUNDS; // data/bounds.js: OpenStreetMap's boundary of each city's municipality
function drawBounds() {
  boundLayer.clearLayers();
  const id = view.type === "city" ? view.id : view.type === "poi" ? POIS[view.id].city : "";
  if (tab !== "explore" || !CITY_BOUNDS[id]) return;
  L.geoJSON(CITY_BOUNDS[id], { interactive: false, style: { color: "#ea4335", weight: 2.5, dashArray: "6 5", fillColor: "#ea4335", fillOpacity: 0.05 } }).addTo(boundLayer);
}
const addShape = (code, layer) => {
  shapes[code] = layer;
  layer.setStyle(stateStyle(code));
  layer.bindTooltip(() => `${STATES[code].zh}${danger.has(code) ? " ⚠ 危险区域" : ""} · 放大或双击进入`, { sticky: true });
  layer.on("dblclick", (e) => {
    L.DomEvent.stop(e); // or the map zooms in under it
    go({ type: "state", id: code });
  });
};
const codeOf = COUNTRY.geo.code; // a border's feature -> its state's code
fetch(COUNTRY.geo.url)
  .then((response) => response.json())
  .then((geo) => L.geoJSON(geo, { filter: (f) => codeOf(f) in STATES, onEachFeature: (f, layer) => {
    borders[codeOf(f)] = f.geometry;
    addShape(codeOf(f), layer);
  } }).addTo(map))
  .catch(() => {
    // No borders (offline, the file moved): a circle on each state's cities, so that red still shows.
    for (const s of Object.values(STATES)) {
      const cities = Object.values(CITIES).filter((c) => c.state === s.code);
      const mean = (key) => cities.reduce((sum, c) => sum + c[key], 0) / cities.length;
      addShape(s.code, L.circle([mean("lat"), mean("lng")], { radius: 90000 }).addTo(map));
    }
  });

for (const c of Object.values(CITIES)) {
  L.marker([c.lat, c.lng], { keyboard: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="city-label"><span>${esc(c.zh)}</span></div>` }) })
    .bindTooltip(() => hoverCard(photo(c), c.zh, `${esc(c.es)} · ${POIS.filter((p) => p.city === c.id).length} 处景点`, danger.has(c.state) ? '<span class="tag red">危险区域</span>' : "", c.intro), HOVER)
    .on("click", () => go({ type: "city", id: c.id }))
    .addTo(map);
}

const legend = L.control({ position: "bottomright" });
legend.onAdd = () => {
  const div = L.DomUtil.create("div", "legend");
  L.DomEvent.disableClickPropagation(div);
  div.addEventListener("click", (e) => {
    const cat = e.target.closest("[data-cat]")?.dataset.cat;
    if (cat === undefined) return;
    if (!cat) filters.cats.clear();
    else filters.cats.has(cat) ? filters.cats.delete(cat) : filters.cats.add(cat);
    tab = "explore";
    render(true);
  });
  return div;
};
legend.addTo(map);
const pages = L.control({ position: "topleft" });
pages.onAdd = () => {
  const bar = L.DomUtil.create("div", "page-buttons");
  L.DomEvent.disableClickPropagation(bar);
  PAGES.forEach((page) => {
    const button = L.DomUtil.create("button", "", bar);
    button.textContent = `${page.icon} ${page.title}`;
    button.addEventListener("click", () => {
      $("#reader").innerHTML = pageHtml(page);
      $("#reader").showModal();
      $("#reader").scrollTop = 0;
    });
  });
  return bar;
};
pages.addTo(map);
const share = L.control({ position: "topright" });
share.onAdd = () => {
  const button = L.DomUtil.create("button", "share-button");
  button.textContent = "🔗 分享行程";
  button.title = `复制带着你的${KEPT}的链接`;
  L.DomEvent.disableClickPropagation(button);
  button.addEventListener("click", () =>
    navigator.clipboard.writeText(shareLink()).then(
      () => { button.textContent = "已复制链接 ✓"; setTimeout(() => (button.textContent = "🔗 分享行程"), 2000); },
      () => { tab = "trip"; render(); }, // no clipboard: the trip page has the link to copy by hand
    ));
  return button;
};
share.addTo(map);
// The sights' colours, each a switch of the same filter as the panel's chips.
function drawLegend() {
  const all = !filters.cats.size;
  const cat = ([name, [icon, colour]]) =>
    `<div class="pick ${all || filters.cats.has(name) ? "" : "off"}" data-cat="${name}"><i style="background:${colour};border-radius:50%"></i>${icon} ${name}（${POIS.filter((p) => p.cat === name).length}）</div>`;
  legend.getContainer().innerHTML = `<div><span class="top-pin still">★</span> ${COUNTRY.top}</div><b>景点种类</b> <span class="sub">点击筛选</span>${Object.entries(CATS).map(cat).join("")}
    <div class="pick ${all ? "off" : ""}" data-cat=""><i></i>${all ? "显示全部" : "✕ 清除筛选"}</div><hr>
    ${SAFETY ? '<div><i style="background:#ff3b30;opacity:.6"></i>危险区域</div><div><i style="border:1.5px dashed #ff9500"></i>部分地区有警告</div>' : ""}
    <div><i style="border:1.5px dashed #ea4335"></i>所选城市的边界</div>
    <div><i style="background:#007aff;border-radius:50%"></i>城市（放大看景点）</div>`;
}

// A sight is on the map when zoomed in, or when it belongs to what the panel shows.
const inView = (p) => (view.type === "state" && p.state === view.id) || (view.type === "city" && p.city === view.id) || (view.type === "poi" && p.id === view.id);
function drawPois() {
  poiLayer.clearLayers();
  if (tab !== "explore") return;
  const least = filters.cats.size ? 1 : minStars(map.getZoom()); // a chosen kind shows whole
  for (const p of POIS) {
    if (!(p.top || p[filters.by] >= least || inView(p)) || !(shown(p) || (view.type === "poi" && p.id === view.id))) continue;
    const chosen = view.type === "poi" && p.id === view.id;
    const mark = p.top
      ? L.marker([p.lat, p.lng], { keyboard: false, zIndexOffset: 500, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="top-pin ${chosen ? "chosen" : ""}">★</div>` }) })
      : L.circleMarker([p.lat, p.lng], { pane: "pois", radius: chosen ? 11 : 7, color: danger.has(p.state) ? "#d70015" : "#fff", weight: 2, fillColor: CATS[p.cat][1], fillOpacity: 1 });
    mark
      .bindTooltip(() => hoverCard(photo(p) || photo(CITIES[p.city]), p.zh, `${topLine(p)}${CATS[p.cat][0]} ${p.cat} · ${esc(CITIES[p.city].zh)}<br>${scores(p)}`, famTags(p), p.text), HOVER)
      .on("click", () => go({ type: "poi", id: p.id }))
      .addTo(poiLayer);
  }
}
function drawFests() {
  festLayer.clearLayers();
  if (tab !== "dates") return;
  const pin = (lat, lng, icon, html) =>
    L.marker([lat, lng], { icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="fest-pin">${icon}</div>` }) }).bindPopup(html).addTo(festLayer);
  for (const f of FESTIVALS.filter((x) => !month || x.months.includes(month))) {
    for (const [label, lat, lng] of f.places) pin(lat, lng, f.zh.startsWith("⚠") ? "⚠️" : "🎉", `<b>${esc(f.zh)}</b><br>${esc(f.when)}<br>${esc(label)}`);
  }
  for (const [target, why] of MONTHS[month]?.best ?? []) {
    const at = resolve(target);
    if (at.lat) pin(at.lat, at.lng, "⭐", `<b>${month} 月 · ${esc(at.zh)}</b><br>${esc(why)}`);
  }
}
map.on("zoomend", () => {
  map.getContainer().classList.toggle("far", map.getZoom() < HOME_ZOOM + 2);
  drawPois();
});
map.getContainer().classList.add("far");

// ── the trip: liked sights, city by city ──
const ROAD = 1.3, SPEED = 70, LONG_LEG = 4; // roads against a straight line; km/h door to door; hours that cost a day
const km = (a, b) => 6371 * Math.hypot(((b.lng - a.lng) * Math.PI) / 180 * Math.cos(((a.lat + b.lat) * Math.PI) / 360), ((b.lat - a.lat) * Math.PI) / 180);
// The order of the cities: from the first, always the nearest left, then 2-opt takes out the doubling back.
function order(cities) {
  const path = [cities.find((c) => c.id === trip.start) ?? cities[0]];
  while (path.length < cities.length) path.push(cities.filter((c) => !path.includes(c)).sort((x, y) => km(path.at(-1), x) - km(path.at(-1), y))[0]);
  for (let better = true; better; ) {
    better = false;
    for (let i = 1; i < path.length - 1; i++) {
      for (let j = i + 1; j < path.length; j++) {
        const [a, b, c, d] = [path[i - 1], path[i], path[j], path[j + 1]];
        if (km(a, b) + (d ? km(c, d) : 0) - km(a, c) - (d ? km(b, d) : 0) < 1) continue;
        path.splice(i, j - i + 1, ...path.slice(i, j + 1).reverse());
        better = true;
      }
    }
  }
  return path;
}
// The liked sights' cities in order; a city's days by the pace; a long leg is a day of its own.
function plan() {
  const cities = [...new Set(POIS.filter((p) => liked.has(p.zh)).map((p) => p.city))].map((id) => CITIES[id]);
  if (!cities.length) return { route: [], days: 0 };
  let day = 1;
  const route = order(cities).map((city, i, path) => {
    const sights = POIS.filter((p) => p.city === city.id && liked.has(p.zh)).sort(byStars);
    const stop = { city, sights, from: day };
    day += Math.ceil(sights.length / trip.pace);
    if (path[i + 1]) {
      const road = km(city, path[i + 1]) * ROAD;
      stop.leg = { road, hours: road / SPEED, day: road / SPEED >= LONG_LEG ? day++ : 0 };
    }
    return stop;
  });
  return { route, days: day - 1 };
}
function drawTrip() {
  tripLayer.clearLayers();
  if (tab !== "trip") return;
  const { route } = plan();
  L.polyline(route.map((r) => [r.city.lat, r.city.lng]), { color: "#007aff", weight: 3, dashArray: "6 6" }).addTo(tripLayer);
  route.forEach((r, i) =>
    L.marker([r.city.lat, r.city.lng], { keyboard: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="num-pin">${i + 1}</div>` }) })
      .on("click", () => go({ type: "city", id: r.city.id })).addTo(tripLayer));
}

const ENTER_ZOOM = HOME_ZOOM + 2, LEAVE_ZOOM = HOME_ZOOM;
const inRing = (ring, x, y) => ring.reduce((inside, [x1, y1], i) => {
  const [x2, y2] = ring[(i + 1) % ring.length];
  return y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !inside : inside;
}, false);
const stateAt = ({ lat, lng }) => Object.keys(borders).find((code) =>
  (borders[code].type === "Polygon" ? [borders[code].coordinates] : borders[code].coordinates).some((polygon) => inRing(polygon[0], lng, lat)));
// Zoomed in, the panel follows the state in the middle of the map; zoomed out, it goes back to the country.
map.on("moveend", () => {
  if (tab !== "explore" || query || !["home", "state"].includes(view.type)) return;
  const zoom = map.getZoom(), code = zoom >= ENTER_ZOOM && stateAt(map.getCenter());
  if (code && view.id !== code) go({ type: "state", id: code }, true, false);
  if (zoom <= LEAVE_ZOOM && view.type === "state") go({ type: "home" }, true, false);
});

function focus(v) {
  if (v.type === "state") {
    const shape = shapes[v.id];
    if (shape) map.flyToBounds(shape.getBounds(), { maxZoom: HOME_ZOOM + 3, duration: 0.8 });
  }
  if (v.type === "city") map.flyTo([CITIES[v.id].lat, CITIES[v.id].lng], 11, { duration: 0.8 });
  if (v.type === "poi") map.flyTo([POIS[v.id].lat, POIS[v.id].lng], Math.max(map.getZoom(), 13), { duration: 0.8 });
}

// ── pieces of the panel ──
const stateName = (s) => (/[州区城]$/.test(s.zh) ? s.zh : `${s.zh}州`); // 尤卡坦 -> 尤卡坦州; 纽约州, 墨西哥城 as they are
// A month's target ("poi:<name>", "city:<id>", "state:<code>") -> where it leads.
function resolve(target) {
  const [type, key] = target.split(":");
  if (type === "state") return { go: target, zh: stateName(STATES[key]), state: key };
  if (type === "city") return { go: target, ...CITIES[key] };
  const p = POIS.find((x) => x.zh === key);
  return { ...p, go: `poi:${p.id}` };
}
const regionOf = (state) => Object.keys(REGIONS).find((r) => REGIONS[r].states.includes(state));
// The twelve months of a place: its region's climate, and the months that name it.
function seasonBox(state, targets) {
  const region = regionOf(state);
  const cells = CLIMATE[region].map(([grade, temp, word], i) => `<button class="mo g${grade}" data-month="${i + 1}" title="${i + 1} 月：${temp}°，${esc(word)}">${i + 1}</button>`).join("");
  const named = MONTHS.flatMap((m, i) => (m?.best ?? []).filter(([t]) => targets.includes(t)).map(([, why]) => `<li><b>${i} 月</b>：${esc(why)}</li>`));
  return `<div class="box"><b>几月去</b> <span class="sub">${REGIONS[region].zh}的气候 · 点月份看详情</span>
    <div class="months">${cells}</div><div class="sub"><span class="mo g2"></span>好 <span class="mo g1"></span>可以去 <span class="mo g0"></span>不建议</div>
    ${named.length ? `<ul>${named.join("")}</ul>` : ""}</div>`;
}
const stars = (n) => `<span class="stars">${"★".repeat(n)}<i>${"★".repeat(5 - n)}</i></span>`;
const scores = (p) => `<span class="score">景点 ${stars(p.own)}</span> <span class="score">带老小 ${stars(p.stars)}</span>`;
const topLine = (p) => (p.top ? `<div class="top">★ ${COUNTRY.top} · 第 ${p.top} · ${esc(TOP[p.zh])}</div>` : "");
const famTags = (p) => ["kids", "elders"].map((k) => `<span class="tag ${FAM_CLASS[p[k]]}">${FAM[k][p[k]]}</span>`).join("");
function stateTags(s) {
  const tags = [];
  if (danger.has(s.code)) tags.push('<span class="tag red">危险区域</span>');
  if (s.mine) tags.push('<span class="tag orange">你的名单</span>');
  if (s.us >= 3) tags.push(`<span class="tag orange">美国 ${s.us} 级</span>`);
  if (s.ca) tags.push('<span class="tag orange">加拿大 区域警告</span>');
  return tags.join("");
}
const heart = (p, words) => `<button class="like ${liked.has(p.zh) ? "on" : ""}" data-like="${p.id}" title="加入或移出行程">${liked.has(p.zh) ? "♥" : "♡"}${words ? (liked.has(p.zh) ? " 已在行程里" : " 加入行程") : ""}</button>`;
function poiCard(p) {
  const img = photo(p) || photo(CITIES[p.city]);
  return `<div class="card" data-go="poi:${p.id}">
    ${img ? `<img loading="lazy" src="${img}" alt="">` : `<div class="noimg">${CATS[p.cat][0]}</div>`}
    <div class="grow">${heart(p)}<b>${esc(p.zh)}</b><span class="sub">${CATS[p.cat][0]} ${p.cat} · ${esc(CITIES[p.city].zh)}</span><br>${scores(p)}${topLine(p)}
      ${danger.has(p.state) ? '<span class="tag red">危险区域</span>' : ""}
      <div class="text">${esc(p.text)}</div></div></div>`;
}
const cityRow = (c) => `<div class="row" data-go="city:${c.id}"><div class="grow"><b>${esc(c.zh)}</b> <span class="sub">${esc(c.es)}</span></div><span class="sub">${POIS.filter((p) => p.city === c.id).length} 处 ›</span></div>`;
const stateRow = (s) => `<div class="row" data-go="state:${s.code}"><div class="grow"><b>${esc(s.zh)}</b> <span class="sub">${esc(s.es)}</span><br>${stateTags(s)}</div><span class="sub">${POIS.filter((p) => p.state === s.code).length} 处 ›</span></div>`;
function dangerBox(s) {
  const lv = level(s.code);
  if (!lv) return "";
  return `<div class="box ${lv}"><b>${lv === "red" ? "⚠ 已标为危险区域" : "⚠ 部分地区有旅行警告"}</b>
    ${s.why ? `<p>${esc(s.why)}</p>` : ""}
    <p class="sub">美国：${s.us} 级（${US_LEVEL[s.us]}）${US_NOTE[s.code] ? `。${esc(US_NOTE[s.code])}` : ""}${s.ca ? `<br>加拿大：${esc(s.ca)}` : ""}</p>
    <a href="#" data-act="safety">在「安全」里查看或修改 ›</a></div>`;
}
function filtersBox() {
  const chip = (cat) => `<button class="chip ${filters.cats.has(cat) ? "on" : ""}" data-cat="${cat}">${CATS[cat][0]} ${cat}</button>`;
  const check = (key, text) => `<label class="check"><input type="checkbox" data-filter="${key}" ${filters[key] ? "checked" : ""}>${text}</label>`;
  return `<div class="box"><div class="chips">${Object.keys(CATS).map(chip).join("")}</div>
    ${check("kids", "适合小孩")}${check("elders", "适合老人")}${SAFETY ? check("safe", "不看危险区域") : ""}
    <label class="check"><select data-filter="by"><option value="stars" ${filters.by === "stars" ? "selected" : ""}>按带老小的分</option><option value="own" ${filters.by === "own" ? "selected" : ""}>按景点本身的分</option></select></label>
    <label class="check"><select data-filter="stars">${[1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${filters.stars === n ? "selected" : ""}>${n} 星起</option>`).join("")}</select></label></div>`;
}
function links(name, zh, place, wiki, official) {
  const page = WIKI[wiki]?.title;
  return `<div class="links">
    ${official === undefined ? "" : official ? `<a class="main" target="_blank" rel="noopener" href="${esc(official)}">官网 / 购票</a>` : `<a target="_blank" rel="noopener" href="https://www.google.com/search?q=${q(`${name} ${place} ${COUNTRY.official}`)}">搜官网 / 购票</a>`}
    <a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${q(`${name} ${place}`)}">图片</a>
    <a target="_blank" rel="noopener" href="https://www.xiaohongshu.com/search_result?keyword=${q(`${COUNTRY.search} ${zh}`)}">小红书游记</a>
    <a target="_blank" rel="noopener" href="https://www.mafengwo.cn/search/q.php?q=${q(`${COUNTRY.search} ${zh}`)}">马蜂窝游记</a>
    <a target="_blank" rel="noopener" href="https://www.tripadvisor.com/Search?q=${q(`${name} ${place}`)}">TripAdvisor</a>
    <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q(`${name} ${place} ${COUNTRY.en}`)}">谷歌地图</a>
    ${page ? `<a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${q(page)}">维基百科</a>` : ""}</div>`;
}
const hero = (img, note) => (img ? `<img class="hero" src="${img}" alt=""><p class="sub">图：Wikipedia / Wikimedia Commons${note}</p>` : "");
function aboutBox(ours, wiki) {
  const w = WIKI[wiki]?.about ? WIKI[wiki] : null;
  if (!ours && !w) return "";
  const page = w && `<details class="box" ${ours ? "" : "open"}><summary>维基百科：${esc(w.page)}（${w.lang === "zh" ? "中文" : "英文"}）</summary><p>${esc(w.about)}</p>
    <a target="_blank" rel="noopener" href="https://${w.lang}.wikipedia.org/wiki/${q(w.page)}">读全文 ›</a></details>`;
  return `<h3>历史与人文</h3>${ours ? `<div class="box">${esc(ours)}</div>` : ""}${page || ""}`;
}
// A page of PAGES (data/guide.js) as a window over the map, opened from the map's buttons.
function pageHtml(page) {
  // "lead：the rest" -> the lead set apart (a year on the timeline, a word elsewhere)
  const line = (text) => {
    const cut = text.indexOf("：");
    return cut < 0 || cut > 24 ? `<li><p>${esc(text)}</p></li>` : `<li><b>${esc(text.slice(0, cut))}</b><p>${esc(text.slice(cut + 1))}</p></li>`;
  };
  const chip = (target) => {
    const at = resolve(target);
    return `<button class="chip" data-go="${at.go}">📍 ${esc(at.zh)}</button>`;
  };
  const link = ([label, url]) => `<a class="chip" target="_blank" rel="noopener" href="${esc(url)}">${esc(label)} ↗</a>`;
  const section = (b, i) => `<section id="page${i}"><h2>${esc(b.title)}</h2><ul class="${page.timeline && !i ? "timeline" : "points"}">${b.list.map(line).join("")}</ul>
      ${b.see.length ? `<div class="chips"><span class="sub">去看：</span>${b.see.map(chip).join("")}</div>` : ""}
      ${b.links?.length ? `<div class="chips"><span class="sub">核对：</span>${b.links.map(link).join("")}</div>` : ""}</section>`;
  return `<button class="close" data-close title="关闭">✕</button><h1>${COUNTRY.zh}：${esc(page.title)}</h1><p class="sub">${esc(page.note)}</p>
    <div class="chips">${page.sections.map((b, i) => `<button class="chip" data-jump="${i}">${esc(b.title)}</button>`).join("")}</div>` + page.sections.map(section).join("");
}
const BACK = '<button class="back" data-act="back">‹ 返回</button>';

// ── the panel's views ──
function homeView() {
  const picks = POIS.filter((p) => p.stars === 5 && p.kids === 2 && p.elders === 2 && !danger.has(p.state) && shown(p));
  const alone = POIS.filter((p) => p.own >= 4 && p.own > p.stars && shown(p)).sort((a, b) => b.own - a.own || a.stars - b.stars);
  const states = Object.values(STATES).sort((a, b) => POIS.filter((p) => p.state === b.code).length - POIS.filter((p) => p.state === a.code).length);
  return `<h3>★ ${COUNTRY.top}</h3>${POIS.filter((p) => p.top).sort((a, b) => a.top - b.top).map((p) => `<div class="row" data-go="poi:${p.id}"><span class="top-pin still">${p.top}</span><div class="grow"><b>${esc(p.zh)}</b> <span class="sub">${esc(CITIES[p.city].zh)}</span><br><span class="sub">${esc(TOP[p.zh])}</span></div>${heart(p)}</div>`).join("")}
    ${filtersBox()}
    <h3>全家首选 · 5 星、老人小孩都合适${SAFETY ? "、不在危险区" : ""}（${picks.length}）</h3>${picks.map(poiCard).join("")}
    <details><summary class="sub" style="margin:14px 0 8px">不带老人小孩自己值得去 · 景点 4 星以上，且比带老小的分高（${alone.length}）</summary>${alone.map(poiCard).join("")}</details>
    <h3>按州浏览 · ${states.length} 个州、${Object.keys(CITIES).length} 个城市、${POIS.length} 处景点玩乐</h3>${states.map(stateRow).join("")}
    <p class="sub">点地图上的州、城市或圆点也可以进入。每处有两个分：景点本身，和带老人小孩去。筛选和排序用哪个，在筛选框里切换。</p>`;
}
function stateView(s) {
  const pois = POIS.filter((p) => p.state === s.code && shown(p)).sort(byStars);
  return `${BACK}<h2>${esc(s.zh)}</h2><div class="sub">${esc(s.es)}</div><div>${stateTags(s)}</div>
    ${dangerBox(s)}<p>${esc(s.intro)}</p>
    <h3>城市</h3>${Object.values(CITIES).filter((c) => c.state === s.code).map(cityRow).join("")}
    ${filtersBox()}<h3>景点与玩乐（${pois.length}）</h3>${pois.map(poiCard).join("") || '<p class="sub">没有符合筛选条件的。</p>'}`;
}
function cityView(c) {
  const s = STATES[c.state];
  const pois = POIS.filter((p) => p.city === c.id && shown(p)).sort(byStars);
  return `${BACK}${hero(photo(c), "")}<h2>${esc(c.zh)}</h2>
    <div class="sub">${esc(c.es)} · <a href="#" data-go="state:${s.code}">${esc(stateName(s))}</a></div>
    ${dangerBox(s)}<p>${esc(c.intro)}</p>
    <div class="box"><b>攻略</b><p>${esc(c.tips)}</p></div>
    ${seasonBox(s.code, [`city:${c.id}`, `state:${s.code}`])}
    ${links(c.es, c.zh, s.es, c.wiki)}
    ${aboutBox("", c.wiki)}
    ${filtersBox()}<h3>景点与玩乐（${pois.length}）</h3>${pois.map(poiCard).join("") || '<p class="sub">没有符合筛选条件的。</p>'}`;
}
function poiView(p) {
  const c = CITIES[p.city], s = STATES[p.state];
  const shots = gallery(p);
  const strip = shots.length > 1 ? `<div class="strip">${shots.map((u, i) => `<img loading="lazy" src="${u}" data-shot="${i}" class="${i ? "" : "on"}" alt="">`).join("")}</div>${!p.wiki || CITY_PAGES.has(p.wiki) ? '<p class="sub">小图是按景点名字在 Wikimedia Commons 搜到的，可能不全是这里。</p>' : ""}` : "";
  return `${BACK}${hero(shots[0] || photo(c), shots.length ? "" : `（${esc(c.zh)}的图片）`)}${strip}
    <h2>${p.top ? "★ " : ""}${esc(p.zh)}</h2><div class="sub">${esc(p.name)}</div>${topLine(p)}
    <div class="box"><div>${stars(p.own)} <b>景点本身 ${p.own} / 5</b> <span class="sub">不考虑同行的人和所在州的警告</span></div><div>${stars(p.stars)} <b>带老人小孩 ${p.stars} / 5</b></div></div>${heart(p, true)}
    <div><span class="tag">${CATS[p.cat][0]} ${p.cat}</span>${p.hot ? '<span class="tag">热门经典</span>' : '<span class="tag pick">我们的推荐</span>'}${famTags(p)}</div>
    ${dangerBox(s)}<p>${esc(p.text)}</p>
    ${seasonBox(s.code, [`poi:${p.zh}`, `city:${c.id}`, `state:${s.code}`])}
    ${links(p.name, p.zh, c.es, p.wiki, site(p))}
    ${aboutBox(HISTORY[p.zh], CITY_PAGES.has(p.wiki) ? "" : p.wiki)}
    <h3>所在城市</h3>${cityRow(c)}`;
}
function searchView() {
  const has = (...texts) => texts.some((t) => t.toLowerCase().includes(query.toLowerCase()));
  const states = Object.values(STATES).filter((s) => has(s.zh, s.es));
  const cities = Object.values(CITIES).filter((c) => has(c.zh, c.es));
  const pois = POIS.filter((p) => has(p.zh, p.name, p.text)).sort(byStars);
  const fests = FESTIVALS.filter((f) => has(f.zh, f.es));
  const part = (title, html) => (html ? `<h3>${title}</h3>${html}` : "");
  return part("州", states.map(stateRow).join("")) + part("城市", cities.map(cityRow).join("")) + part("节日", fests.map(festCard).join("")) +
    part(`景点与玩乐（${pois.length}）`, pois.map(poiCard).join("")) || '<p class="sub">没有找到。</p>';
}
function festCard(f) {
  const place = ([label, lat, lng]) => `<button class="chip" data-fly="${lat},${lng}">📍 ${esc(label)}</button>`;
  return `<div class="box"><b>${esc(f.zh)}</b> <span class="sub">${esc(f.es)}</span><br><span class="tag pick">${esc(f.when)}</span>
    <p>${esc(f.text)}</p><p class="sub">👨‍👩‍👧 ${esc(f.fam)}</p><div class="chips">${f.places.map(place).join("")}</div></div>`;
}
function yearView() {
  const head = `<span></span>${MONTHS.slice(1).map((_, i) => `<button class="mo" data-month="${i + 1}">${i + 1}</button>`).join("")}`;
  const row = ([key, r]) => `<span title="${r.eg}">${r.zh}</span>${CLIMATE[key].map(([grade, temp, word], i) => `<button class="mo g${grade}" data-month="${i + 1}" title="${i + 1} 月：${temp}°，${esc(word)}"></button>`).join("")}`;
  const fest = (f) => `<div class="row" data-month="${f.months[0]}"><div class="grow"><b>${esc(f.zh)}</b> <span class="sub">${esc(f.es)}</span></div><span class="sub">${esc(f.when)}</span></div>`;
  return `<div class="box"><b>全年一览</b> <span class="sub">点月份看那个月去哪、注意什么</span>
      <div class="year">${head}${Object.entries(REGIONS).map(row).join("")}</div>
      <div class="sub"><span class="mo g2"></span>好 <span class="mo g1"></span>可以去 <span class="mo g0"></span>不建议</div></div>
    <div class="box"><b>一句话</b><ul>${YEAR.tips.map((tip) => `<li>${tip}</li>`).join("")}</ul></div>
    <h3>全年的节日与季节（${FESTIVALS.length}）</h3>${FESTIVALS.map(fest).join("")}`;
}
function monthView(m) {
  const climate = ([key, r]) => {
    const [grade, temp, word] = CLIMATE[key][month - 1];
    return `<div class="row plain"><span class="mo g${grade}"></span><div class="grow"><b>${r.zh}</b> <span class="sub">${r.eg}</span><br>${temp}° · ${esc(word)}</div><span class="sub">${GRADE[grade]}</span></div>`;
  };
  const best = ([target, why]) => {
    const at = resolve(target);
    return `<div class="row" data-go="${at.go}"><div class="grow"><b>${esc(at.zh)}</b> ${danger.has(at.state) ? '<span class="tag red">危险区域</span>' : ""}<br><span class="sub">${esc(why)}</span></div><span class="sub">›</span></div>`;
  };
  const fests = FESTIVALS.filter((f) => f.months.includes(month));
  return `<h2>${month} 月</h2><p>${esc(m.title)}</p>
    <div class="box"><b>人和价格</b><p>${esc(m.crowd)}</p></div>
    <h3>最适合去（地图上 ⭐）</h3>${m.best.map(best).join("")}
    <h3>注意事项</h3><div class="box"><ul>${m.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>
    <h3>各地气候（最高 / 最低）</h3>${Object.entries(REGIONS).map(climate).join("")}
    <h3>这个月的节日与季节（${fests.length}，地图上 🎉）</h3>${fests.map(festCard).join("") || '<p class="sub">没有。</p>'}`;
}
function datesView() {
  const chip = (m) => `<button class="chip ${month === m ? "on" : ""}" data-month="${m}">${m ? `${m} 月` : "全年"}</button>`;
  return `<div class="chips">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(chip).join("")}</div>
    ${month ? monthView(MONTHS[month]) : yearView()}
    <p class="sub">${YEAR.note}</p>`;
}
function tripView() {
  const { route, days } = plan();
  if (!route.length) return `<div class="box"><b>还没有行程</b><p>在「探索」里给想去的景点点 ♡，这里会把它们排成一条路线。</p></div>`;
  const option = (value, text, chosen) => `<option value="${value}" ${chosen ? "selected" : ""}>${text}</option>`;
  const sight = (p, i) => `<div class="row" data-go="poi:${p.id}"><span class="sub">第 ${i} 天</span><div class="grow"><b>${esc(p.zh)}</b><br>${scores(p)}</div>${heart(p)}</div>`;
  const stop = (r, i) => {
    const s = STATES[r.city.state], last = r.from + Math.ceil(r.sights.length / trip.pace) - 1;
    const climate = month ? CLIMATE[regionOf(s.code)][month - 1] : null;
    const leg = r.leg && `<p class="sub leg">↓ 到下一站约 ${Math.round(r.leg.road / 10) * 10} 公里，开车 ${r.leg.hours.toFixed(1)} 小时${r.leg.day ? `：第 ${r.leg.day} 天在路上${r.leg.hours >= 7 ? "，建议坐飞机" : ""}` : ""}</p>`;
    return `<div class="box ${level(s.code) === "red" ? "red" : ""}"><b>${i + 1}. ${esc(r.city.zh)}</b> <span class="sub">${esc(s.zh)} · 第 ${r.from}${last > r.from ? `-${last}` : ""} 天</span>
        <a href="#" data-go="city:${r.city.id}" style="float:right">攻略 ›</a>
        ${danger.has(s.code) ? '<div><span class="tag red">危险区域</span></div>' : ""}
        ${climate ? `<div class="sub"><span class="mo g${climate[0]}"></span>${month} 月：${climate[1]}°，${esc(climate[2])}</div>` : ""}
        ${r.sights.map((p, n) => sight(p, r.from + Math.floor(n / trip.pace))).join("")}</div>${leg || ""}`;
  };
  const warn = route.filter((r) => danger.has(r.city.state)).length;
  return `<div class="box"><b>${days} 天 · ${route.length} 个城市 · ${liked.size} 处景点</b>${warn ? ` <span class="tag red">${warn} 站在危险区域</span>` : ""}
      <p><label class="check">从 <select data-trip="start">${route.map((r) => option(r.city.id, esc(r.city.zh), r === route[0])).join("")}</select> 出发</label>
      <label class="check">每天 <select data-trip="pace">${[1, 2, 3, 4].map((n) => option(n, `${n} 处`, n === trip.pace)).join("")}</select></label>
      <label class="check"><select data-trip="month">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => option(m, m ? `${m} 月去` : "月份不定", m === month)).join("")}</select></label></p>
      <p class="sub">排法：从出发城市起，每次去最近的下一个城市；每个城市按每天几处算天数；开车 ${LONG_LEG} 小时以上的路段单算一天。距离是直线乘 ${ROAD} 估的，不是导航结果。</p>
      <button class="btn" data-act="clear">清空行程</button><p>${SHARE}</p></div>
    ${route.map(stop).join("")}`;
}
function safetyRows(text = "") {
  const order = { red: 0, orange: 1, "": 2 };
  return Object.values(STATES)
    .filter((s) => `${s.zh} ${s.es}`.toLowerCase().includes(text.toLowerCase()))
    .sort((a, b) => order[level(a.code)] - order[level(b.code)] || b.us - a.us)
    .map((s) => `<div class="box ${level(s.code)}"><label class="check"><input type="checkbox" data-danger="${s.code}" ${danger.has(s.code) ? "checked" : ""}><b>${esc(s.zh)}</b> <span class="sub">${esc(s.es)}</span></label>
      <a href="#" data-go="state:${s.code}" style="float:right">查看 ›</a><div>${stateTags(s)}</div>
      <p class="sub">美国：${s.us} 级（${US_LEVEL[s.us]}）${US_NOTE[s.code] ? `。${esc(US_NOTE[s.code])}` : ""}${s.ca ? `<br>加拿大：${esc(s.ca)}` : ""}</p>${s.why ? `<p>${esc(s.why)}</p>` : ""}</div>`)
    .join("");
}
function safetyView() {
  const source = (a) => `<li><a target="_blank" rel="noopener" href="${a.url}">${a.name}</a> <span class="sub">${a.asof}</span></li>`;
  return `<p>勾选的州在地图上标成<b style="color:var(--red)">红色</b>，橙色虚线是官方对部分地区有警告的州。默认勾选：你的名单 + 美国四级（不要前往）。</p>
    <div class="box"><b>来源</b><ul>${["us", "ca", "cn"].map((k) => source(ADVISORY[k])).join("")}</ul>
      <p class="sub">${esc(ADVISORY.cn.text)}</p><p class="sub">警告会变，订票前点开来源再看一次。</p></div>
    <input class="field" id="ssearch" type="search" placeholder="搜索州…"> <p><button class="btn" data-act="reset">恢复默认</button> <span class="sub">已标记 ${danger.size} 个州</span></p><p>${SHARE}</p>
    <div id="slist">${safetyRows()}</div>`;
}

function render(keepScroll = false) {
  const panel = $("#panel"), top = panel.scrollTop;
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  panel.innerHTML = query ? searchView()
    : tab === "dates" ? datesView()
    : tab === "trip" ? tripView()
    : tab === "safety" ? safetyView()
    : view.type === "state" ? stateView(STATES[view.id])
    : view.type === "city" ? cityView(CITIES[view.id])
    : view.type === "poi" ? poiView(POIS[view.id])
    : homeView();
  panel.scrollTop = keepScroll ? top : 0;
  drawPois();
  drawFests();
  drawLegend();
  drawTrip();
  paintStates();
  drawBounds();
  document.querySelector('#tabs [data-tab="trip"]').textContent = liked.size ? `行程 ${liked.size}` : "行程";
}
function go(next, remember = true, fly = true) {
  if (remember) trail.push(view);
  view = next;
  tab = "explore";
  query = $("#search").value = "";
  render();
  if (fly) focus(view);
}

// ── events ──
$("#tabs").addEventListener("click", (e) => {
  if (!e.target.dataset.tab) return;
  tab = e.target.dataset.tab;
  query = $("#search").value = "";
  render();
  const stops = plan().route.map((r) => [r.city.lat, r.city.lng]);
  if (tab === "trip" && stops.length) map.flyToBounds(stops, { padding: [60, 60], maxZoom: 9, duration: 0.8 });
});
$("#search").addEventListener("input", (e) => {
  query = e.target.value.trim();
  render();
});
$("#panel").addEventListener("click", (e) => {
  if (e.target.dataset.shot) { // a small photo becomes the large one
    $("#panel .hero").src = e.target.src;
    $("#panel .strip .on")?.classList.remove("on");
    return e.target.classList.add("on");
  }
  const like = e.target.closest("[data-like]"); // before the card it sits on
  if (like) {
    const name = POIS[+like.dataset.like].zh;
    liked.has(name) ? liked.delete(name) : liked.add(name);
    mine.set("liked", [...liked]);
    return render(true);
  }
  const el = e.target.closest("[data-go],[data-fly],[data-cat],[data-month],[data-act]");
  if (!el) return;
  const d = el.dataset;
  if (el.tagName === "A") e.preventDefault();
  if (d.go) {
    const [type, id] = d.go.split(":");
    return go({ type, id: type === "poi" ? +id : id });
  }
  if (d.fly) return map.flyTo(d.fly.split(",").map(Number), 9, { duration: 0.8 });
  if (d.cat) filters.cats.has(d.cat) ? filters.cats.delete(d.cat) : filters.cats.add(d.cat);
  if (d.month) {
    month = +d.month;
    tab = "dates";
  }
  if (d.act === "back") return go(trail.pop() ?? { type: "home" }, false);
  if (d.act === "safety") tab = "safety";
  if (d.act === "fresh") return location.replace(PLAIN); // the plain address: a clean start
  if (d.act === "share") {
    return navigator.clipboard.writeText(shareLink()).then(() => (el.textContent = "已复制 ✓"), () => (el.outerHTML = `<input class="field" value="${shareLink()}" onfocus="this.select()">`));
  }
  if (d.act === "clear") {
    liked.clear();
    mine.set("liked", []);
  }
  if (d.act === "reset") {
    danger.clear();
    DEFAULT_DANGER.forEach((code) => danger.add(code));
    mine.set("danger", [...danger]);
    paintStates();
  }
  render(Boolean(d.cat));
});
$("#reader").addEventListener("click", (e) => {
  const reader = $("#reader");
  if (e.target === reader || e.target.closest("[data-close]")) return reader.close(); // the dimmed map around it, or ✕
  const jump = e.target.closest("[data-jump]");
  if (jump) return document.getElementById(`page${jump.dataset.jump}`).scrollIntoView({ behavior: "smooth" });
  const el = e.target.closest("[data-go]");
  if (!el) return;
  reader.close();
  const [type, id] = el.dataset.go.split(":");
  go({ type, id: type === "poi" ? +id : id });
});
$("#panel").addEventListener("change", (e) => {
  const d = e.target.dataset;
  if (d.filter) filters[d.filter] = d.filter === "stars" ? +e.target.value : d.filter === "by" ? e.target.value : e.target.checked;
  if (d.danger) {
    e.target.checked ? danger.add(d.danger) : danger.delete(d.danger);
    mine.set("danger", [...danger]);
    paintStates();
  }
  if (d.trip === "month") month = +e.target.value;
  else if (d.trip) trip[d.trip] = d.trip === "pace" ? +e.target.value : e.target.value;
  if (d.trip) mine.set();
  if (d.filter || d.danger || d.trip) render(true);
});
$("#panel").addEventListener("input", (e) => {
  if (e.target.id === "ssearch") $("#slist").innerHTML = safetyRows(e.target.value.trim());
});

render();
