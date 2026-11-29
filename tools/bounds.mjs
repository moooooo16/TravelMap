// Fetches each city's boundary from OpenStreetMap (Nominatim) into data/bounds.js.
//   node tools/bounds.mjs          only the cities not there yet are asked, one a second (Nominatim's rule)
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const DATA = new URL("../data/", import.meta.url);
const FILES = ["base", "states", "yucatan", "central", "pacific", "north", "more"];
const source = FILES.map((f) => readFileSync(new URL(`${f}.js`, DATA), "utf8")).join("\n");
const { STATES, CITIES } = new Function(`${source}; return { STATES, CITIES };`)();

const file = new URL("bounds.js", DATA);
const BOUNDS = existsSync(file) ? new Function(`${readFileSync(file, "utf8")}; return BOUNDS;`)() : {};
const FAR = 0.6; // degrees: a boundary whose centre is further from our city is some other place's
const KINDS = ["city", "town", "village", "municipality", "county", "island"]; // not a housing estate, not an airport
// The municipality's own name, where the city's name finds nothing (a capital named like its state, a resort).
const ALIAS = {
  pue: "Municipio de Puebla", cam: "San Francisco de Campeche", gto: "Municipio de Guanajuato", slp: "Municipio de San Luis Potosí",
  agu: "Municipio de Aguascalientes", zac: "Municipio de Zacatecas", col: "Municipio de Colima", ver: "Municipio de Veracruz",
  chi: "Municipio de Chihuahua", tla: "Tlaxcala de Xicohténcatl", tij: "Municipio de Tijuana", lap: "Municipio de La Paz",
  aca: "Acapulco de Juárez", tax: "Taxco de Alarcón", zih: "Zihuatanejo de Azueta", lor: "Municipio de Loreto", che: "Othón P. Blanco",
  teo: "Teotihuacán", zac1: "Zacatlán", r14: "Catorce", cre: "Bocoyna", par: "Parras", hux: "Santa María Huatulco",
  pxm: "San Pedro Mixtepec", hol: "Isla Holbox", nvo: "Bahía de Banderas",
};
const round = (ring) => ring.map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]);

for (const c of Object.values(CITIES)) {
  if (c.id in BOUNDS) continue;
  const name = ALIAS[c.id] ?? c.es.split(/ \/ |\(/)[0].trim(); // "Chapala / Ajijic", "Calakmul (Xpujil)": the first name
  // The plain search first, then asked as a city, then as a municipality (a capital named like its state
  // is otherwise taken for the state).
  let place;
  for (const ask of [{ q: `${name}, ${STATES[c.state].es}, México` }, { city: name, state: STATES[c.state].es, country: "México" }, { county: name, state: STATES[c.state].es, country: "México" }]) {
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.search = new URLSearchParams({ ...ask, format: "jsonv2", polygon_geojson: 1, polygon_threshold: 0.002, limit: 5 });
    const places = await (await fetch(url, { headers: { "User-Agent": "travel-map/1.0 (personal trip planner)" } })).json();
    place = places.find((p) => /Polygon/.test(p.geojson?.type) && KINDS.includes(p.addresstype) && Math.abs(p.lat - c.lat) < FAR && Math.abs(p.lon - c.lng) < FAR);
    await new Promise((done) => setTimeout(done, 1100));
    if (place) break;
  }
  const g = place?.geojson;
  BOUNDS[c.id] = g ? { type: g.type, coordinates: g.type === "Polygon" ? g.coordinates.map(round) : g.coordinates.map((polygon) => polygon.map(round)) } : null;
  console.log(`${c.zh} ${name}: ${place ? `${place.addresstype ?? place.type}, ${JSON.stringify(BOUNDS[c.id]).length} bytes` : "no boundary"}`);
  writeFileSync(file, `// Written by tools/bounds.mjs from OpenStreetMap: delete a line to have it asked again. null: no boundary found.\nconst BOUNDS = ${JSON.stringify(BOUNDS)};\n`.replace(/,"(\w+)":/g, ',\n"$1":'));
}
const have = Object.values(BOUNDS).filter(Boolean).length;
console.log(`${have} of ${Object.keys(CITIES).length} cities have a boundary`);
