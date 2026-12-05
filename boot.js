// Which country the address names (?c=mx), and the scripts that page takes: the country's data then the app,
// or, with no country, the list of them. After data/countries.js.

const CARTO_KEY = "cb1_5i5b_1_c4263905710062f231aa4629"; // carto.com/basemaps/apikey: seen by whoever opens the page
const tiles = () => L.tileLayer(`https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_KEY}`, {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  subdomains: "abcd", maxZoom: 19,
});

// A link sent before there were countries has a trip and no ?c=: it is Mexico's.
const CODE = new URLSearchParams(location.search).get("c") ?? (location.hash.startsWith("#s=") ? "mx" : "");
const COUNTRY = COUNTRIES[CODE];
for (const src of COUNTRY ? [...COUNTRY.files.map((file) => `data/${CODE}/${file}.js`), "app.js"] : ["home.js"]) {
  document.body.append(Object.assign(document.createElement("script"), { src, async: false })); // async off: run in this order
}
