// The countries of the map. Each has a folder data/<code>/ holding the files listed here, loaded in this order.
// A new country is an entry here and its folder: app.js and the tools stay as they are.
// A country's trip is its own: its page is ?c=<code>, and the link that carries the trip carries the code.

const GENERATED = ["wiki", "photos", "bounds"]; // written by tools/, the rest by hand
const near = (lat, lng, km) => (p) => 6371 * Math.hypot(((p.lng - lng) * Math.PI) / 180 * Math.cos(((p.lat + lat) * Math.PI) / 360), ((p.lat - lat) * Math.PI) / 180) <= km;

const COUNTRIES = {
  mx: {
    zh: "墨西哥", flag: "🇲🇽", about: "玛雅和阿兹特克的遗址、加勒比海、殖民古城，32 个州。",
    en: "Mexico", search: "墨西哥", // what the links out (maps, travel notes) add to a sight's name
    official: "sitio oficial boletos", // the words that find a sight's own site
    top: "全墨十大必去",
    view: [23.5, -102, 5], // where the map opens: lat, lng, zoom
    geo: { url: "https://raw.githubusercontent.com/angelnmara/geojson/master/mexicoHigh.json", code: (f) => f.properties.id.slice(3) }, // the states' borders
    inside: (p) => p.lat > 14 && p.lat < 33 && p.lng > -118.5 && p.lng < -86, // tools/enrich.mjs: a place outside is a mistake
    osm: "México", // the country's name for OpenStreetMap (tools/bounds.mjs)
    cats: { 遗址: ["🏛", "#a2845e"], 自然: ["🌿", "#30b050"], 海滩: ["🏖", "#00a5c8"], 博物馆: ["🖼", "#5856d6"], 古城: ["⛪", "#ff9500"], 乐园: ["🎡", "#ff2d92"], 体验: ["🎭", "#af52de"], 美食: ["🌮", "#ff6b22"] },
    files: ["states", "yucatan", "central", "pacific", "north", "more", "festivals", "months", "wiki", "links", "own", "top", "history", "guide", "photos", "bounds"],
  },
  us: {
    zh: "纽约周边", flag: "🇺🇸", about: "美国东北：纽约 500 公里以内，波士顿到华盛顿、尼亚加拉到弗吉尼亚海滩，14 个州和特区。",
    en: "USA", search: "美国",
    official: "official site tickets",
    top: "纽约周边十大必去",
    view: [41.2, -74.6, 7],
    geo: { url: "https://raw.githubusercontent.com/kjhealy/us-county/master/data/geojson/gz_2010_us_040_00_5m.json", code: (f) => Object.values(STATES).find((s) => s.es === f.properties.NAME)?.code },
    inside: near(40.7128, -74.006, 500), // 500 km of Manhattan, in a straight line
    osm: "United States",
    cats: { 地标: ["🗽", "#34495e"], 历史: ["🏛", "#a2845e"], 博物馆: ["🖼", "#5856d6"], 自然: ["🌿", "#30b050"], 海滩: ["🏖", "#00a5c8"], 城镇: ["🏘", "#ff9500"], 乐园: ["🎡", "#ff2d92"], 体验: ["🎭", "#af52de"], 美食: ["🍽", "#ff6b22"] },
    files: ["states", "nyc", "upstate", "jerseypa", "newengland", "north", "capital", "festivals", "months", "wiki", "links", "own", "top", "history", "guide", "photos", "bounds"],
  },
};
