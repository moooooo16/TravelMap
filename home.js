// The first page: the countries, on the map and in the panel. Each is a link to its own page (?c=<code>).

document.body.classList.add("home");
const map = L.map("map", { zoomControl: false });
tiles().addTo(map);
map.fitBounds(Object.values(COUNTRIES).map((c) => c.view.slice(0, 2)), { padding: [140, 140], maxZoom: 5 });
for (const [code, c] of Object.entries(COUNTRIES)) {
  L.marker(c.view.slice(0, 2), { keyboard: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<a class="country-pin" href="?c=${code}">${c.flag} ${c.zh}</a>` }) }).addTo(map);
}
const countryRow = ([code, c]) => `<a class="row" href="?c=${code}"><span class="flag">${c.flag}</span><div class="grow"><b>${c.zh}</b><br><span class="sub">${c.about}</span></div><span class="sub">›</span></a>`;
document.querySelector("#panel").innerHTML = `<h3>去哪里</h3>${Object.entries(COUNTRIES).map(countryRow).join("")}
  <p class="sub">每个国家的行程各记各的：♡ 和路线只在这个国家里连，分享的链接也只带这一个国家。</p>`;
