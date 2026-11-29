// Checks the data and fetches each Wikipedia title's photo and coordinates into data/wiki.js.
//   node tools/enrich.mjs          run after editing anything in data/
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const DATA = new URL("../data/", import.meta.url);
const FILES = ["base", "states", "yucatan", "central", "pacific", "north", "more", "festivals", "months", "links", "own", "top", "history", "guide", "mine"];
const source = FILES.map((f) => readFileSync(new URL(`${f}.js`, DATA), "utf8")).join("\n");
const { STATES, CITIES, POIS, FESTIVALS, REGIONS, CLIMATE, MONTHS, LINKS, OWN, TOP, HISTORY, PAGES, MINE } = new Function(`${source}; return { STATES, CITIES, POIS, FESTIVALS, REGIONS, CLIMATE, MONTHS, LINKS, OWN, TOP, HISTORY, PAGES, MINE };`)();

const FAR_KM = 50; // a Wikipedia coordinate further than this from ours is somebody's mistake
const km = (a, b, c, d) => Math.hypot((a - c) * 111, (b - d) * 111 * Math.cos((a * Math.PI) / 180));
const inMexico = (p) => p.lat > 14 && p.lat < 33 && p.lng > -118.5 && p.lng < -86;

// Wikipedia answers "too many requests" in plain text: wait and ask again.
async function api(url) {
  for (let wait = 3000; ; wait *= 2) {
    const text = await (await fetch(url, { headers: { "User-Agent": "mexico-trip/1.0 (personal trip planner)" } })).text();
    try {
      return JSON.parse(text);
    } catch {
      if (wait > 50000) throw new Error(text.slice(0, 80));
      await new Promise((done) => setTimeout(done, wait));
    }
  }
}

const problems = [];
for (const p of POIS) if (POIS.filter((x) => x.zh === p.zh).length > 1) problems.push(`two sights called ${p.zh}`); // likes and links go by name
for (const c of Object.values(CITIES)) if (!STATES[c.state]) problems.push(`city ${c.id}: no state ${c.state}`);
for (const p of POIS) if (!CITIES[p.city]) problems.push(`poi ${p.zh}: no city ${p.city}`);
for (const p of [...POIS, ...Object.values(CITIES)]) if (!inMexico(p)) problems.push(`${p.zh}: outside Mexico (${p.lat}, ${p.lng})`);
for (const s of Object.values(STATES)) if (!Object.values(CITIES).some((c) => c.state === s.code)) problems.push(`state ${s.code}: no city`);
for (const s of Object.keys(STATES)) if (Object.values(REGIONS).filter((r) => r.states.includes(s)).length !== 1) problems.push(`state ${s}: not in one region`);
for (const [r, months] of Object.entries(CLIMATE)) if (months.length !== 12) problems.push(`climate ${r}: ${months.length} months`);
MONTHS.forEach((m, i) => m?.best.forEach(([target]) => {
  const [type, key] = target.split(":");
  const found = type === "state" ? STATES[key] : type === "city" ? CITIES[key] : POIS.filter((p) => p.zh === key).length === 1;
  if (!found) problems.push(`month ${i}: nothing called ${target}`);
}));

const titles = [...new Set([...POIS, ...Object.values(CITIES)].map((x) => x.wiki).filter(Boolean))];
const WIKI = {};
for (let i = 0; i < titles.length; i += 50) {
  const batch = titles.slice(i, i + 50);
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query", format: "json", redirects: 1, prop: "coordinates|pageimages|pageprops", ppprop: "wikibase_item",
    piprop: "thumbnail", pithumbsize: 640, pilimit: 50, colimit: 50, titles: batch.join("|"),
  });
  const { query } = await api(url);
  const renamed = Object.fromEntries([...(query.normalized ?? []), ...(query.redirects ?? [])].map((r) => [r.from, r.to]));
  const pages = Object.fromEntries(Object.values(query.pages).map((p) => [p.title, p]));
  for (const title of batch) {
    let to = title;
    while (renamed[to]) to = renamed[to]; // normalized first, then redirected
    const page = pages[to];
    if (!page || page.missing !== undefined) { problems.push(`no Wikipedia page: ${title}`); continue; }
    const at = page.coordinates?.[0];
    WIKI[title] = { title: page.title, img: page.thumbnail?.source ?? "", item: page.pageprops?.wikibase_item ?? "", ...(at && { lat: +at.lat.toFixed(4), lng: +at.lon.toFixed(4) }) };
  }
}
// Each page's official website, from its Wikidata item (P856).
const items = [...new Set(Object.values(WIKI).map((w) => w.item).filter(Boolean))];
const sites = {};
for (let i = 0; i < items.length; i += 50) {
  const url = new URL("https://www.wikidata.org/w/api.php");
  url.search = new URLSearchParams({ action: "wbgetentities", format: "json", props: "claims", ids: items.slice(i, i + 50).join("|") });
  const { entities } = await api(url);
  for (const [id, e] of Object.entries(entities)) sites[id] = e.claims?.P856?.[0]?.mainsnak?.datavalue?.value ?? "";
}
for (const w of Object.values(WIKI)) {
  if (sites[w.item]) w.site = sites[w.item];
  delete w.item;
}
// Each page's opening paragraph: the Chinese Wikipedia's where it has the page, else the English.
const ABOUT = 520; // characters kept
const cut = (text) => (text.length <= ABOUT ? text : text.slice(0, ABOUT).replace(/[^。.！!？?]*$/, "") || text.slice(0, ABOUT));
async function openings(lang, names) {
  const found = {};
  for (let i = 0; i < names.length; i += 20) {
    const url = new URL(`https://${lang}.wikipedia.org/w/api.php`);
    url.search = new URLSearchParams({
      action: "query", format: "json", redirects: 1, prop: "extracts|langlinks", exintro: 1, explaintext: 1, exlimit: 20,
      lllang: "zh", lllimit: 500, variant: "zh-cn", titles: names.slice(i, i + 20).join("|"),
    });
    const { query } = await api(url);
    for (const page of Object.values(query.pages ?? {})) found[page.title] = { text: (page.extract ?? "").trim(), zh: page.langlinks?.[0]?.["*"] ?? "" };
    for (const r of query.redirects ?? []) found[r.from] = found[r.to];
  }
  return found;
}
const english = await openings("en", [...new Set(Object.values(WIKI).map((w) => w.title))]);
const chinese = await openings("zh", [...new Set(Object.values(english).map((e) => e?.zh).filter(Boolean))]);
for (const w of Object.values(WIKI)) {
  const en = english[w.title], zh = chinese[en?.zh];
  if (zh?.text) Object.assign(w, { about: cut(zh.text), lang: "zh", page: en.zh });
  else if (en?.text) Object.assign(w, { about: cut(en.text), lang: "en", page: w.title });
}

// More photos of each sight, kept in data/photos.js (one request a sight: only the new ones are asked).
// A sight with a page of its own: the photos of the article. Else what Wikimedia Commons finds for its name.
const photosFile = new URL("photos.js", DATA);
const PHOTOS = existsSync(photosFile) ? new Function(`${readFileSync(photosFile, "utf8")}; return PHOTOS;`)() : {};
const cityPages = new Set(Object.values(CITIES).map((c) => c.wiki));
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
for (const p of POIS) {
  if (PHOTOS[p.zh]) continue;
  const own = p.wiki && !cityPages.has(p.wiki) && POIS.filter((x) => x.wiki === p.wiki).length === 1;
  const url = new URL(`https://${own ? "en.wikipedia" : "commons.wikimedia"}.org/w/api.php`);
  url.search = new URLSearchParams({
    action: "query", format: "json", prop: "imageinfo", iiprop: "url|mime", iiurlwidth: 640,
    ...(own ? { generator: "images", gimlimit: 40, redirects: 1, titles: p.wiki }
      : { generator: "search", gsrnamespace: 6, gsrlimit: 10, gsrsearch: `${p.name.replace(/[()/]/g, " ")} ${CITIES[p.city].es.replace(/[()/]/g, " ")}` }),
  });
  const pages = Object.values((await api(url)).query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  PHOTOS[p.zh] = pages.map((x) => x.imageinfo?.[0]).filter((x) => x?.mime === "image/jpeg" && x.thumburl).map((x) => x.thumburl).filter((u) => u !== WIKI[p.wiki]?.img).slice(0, 5);
  writeFileSync(photosFile, `// Written by tools/enrich.mjs: delete a line to have it asked again.
const PHOTOS = ${JSON.stringify(PHOTOS, null, 1)};
`);
  await pause(1200);
}
for (const zh of Object.keys(PHOTOS)) if (!POIS.some((p) => p.zh === zh)) delete PHOTOS[zh];

for (const zh of MINE) if (!POIS.some((p) => p.zh === zh)) problems.push(`mine: nothing called ${zh}`);
for (const zh of Object.keys(HISTORY)) if (!POIS.some((p) => p.zh === zh)) problems.push(`history: nothing called ${zh}`);
for (const b of PAGES.flatMap((page) => page.sections)) for (const target of b.see) if (!POIS.some((p) => `poi:${p.zh}` === target)) problems.push(`background: nothing called ${target}`);
for (const zh of Object.keys(OWN)) if (!POIS.some((p) => p.zh === zh)) problems.push(`own score: nothing called ${zh}`);
for (const zh of Object.keys(TOP)) if (!POIS.some((p) => p.zh === zh)) problems.push(`top ten: nothing called ${zh}`);
for (const zh of Object.keys(LINKS)) if (POIS.filter((p) => p.zh === zh).length !== 1) problems.push(`link: nothing called ${zh}`);
for (const p of POIS) {
  const w = WIKI[p.wiki];
  if (w?.lat && km(p.lat, p.lng, w.lat, w.lng) > FAR_KM) problems.push(`${p.zh}: ours (${p.lat}, ${p.lng}), Wikipedia "${w.title}" (${w.lat}, ${w.lng})`);
}
writeFileSync(new URL("wiki.js", DATA), `// Written by tools/enrich.mjs: do not edit.\nconst WIKI = ${JSON.stringify(WIKI, null, 1)};\n`);

const count = (list, key) => list.reduce((n, x) => ((n[key(x)] = (n[key(x)] ?? 0) + 1), n), {});
console.log(`${Object.keys(STATES).length} states, ${Object.keys(CITIES).length} cities, ${POIS.length} sights, ${FESTIVALS.length} festivals`);
console.log("sights per state:", JSON.stringify(count(POIS, (p) => CITIES[p.city]?.state)));
console.log(`official sites: ${Object.keys(LINKS).length} by hand, ${Object.values(WIKI).filter((w) => w.site).length} pages with one on Wikidata`);
console.log(`history: ${Object.keys(HISTORY).length} ours, ${Object.values(WIKI).filter((w) => w.lang === "zh").length} pages in Chinese, ${Object.values(WIKI).filter((w) => w.lang === "en").length} in English`);
console.log(`more photos: ${Object.values(PHOTOS).filter((x) => x.length).length} sights, ${Object.values(PHOTOS).flat().length} photos`);
console.log(`photos: ${POIS.filter((p) => WIKI[p.wiki]?.img).length} of ${POIS.length} sights`);
console.log(problems.length ? `${problems.length} problems:\n  ${problems.join("\n  ")}` : "no problems");
