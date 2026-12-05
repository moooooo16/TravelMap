// The country named on the command line (node tools/<tool>.mjs mx) and its hand-written data, as the page reads them.
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const { COUNTRIES, GENERATED } = new Function(`${read("../data/countries.js")}; return { COUNTRIES, GENERATED };`)();

export const CODE = process.argv[2];
export const COUNTRY = COUNTRIES[CODE];
if (!COUNTRY) {
  console.error(`which country? node ${process.argv[1]} <${Object.keys(COUNTRIES).join(" | ")}>`);
  process.exit(1);
}
export const DATA = new URL(`../data/${CODE}/`, import.meta.url); // where the tools write
const source = [read("../data/base.js"), ...COUNTRY.files.filter((file) => !GENERATED.includes(file)).map((file) => read(`../data/${CODE}/${file}.js`))].join("\n");
export const data = new Function(`${source}; return { STATES, CITIES, POIS, FESTIVALS, REGIONS, CLIMATE, MONTHS, LINKS, OWN, TOP, HISTORY, PAGES };`)();
