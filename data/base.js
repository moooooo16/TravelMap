// The data's shape, the same for every country. A country's files (data/<code>/) only call S, C, P or F.
// es: a name in the country's own language (Spanish in Mexico, English in the United States).
const STATES = {}, CITIES = {}, POIS = [], FESTIVALS = [];

// A state. us: the US level 1-4; ca: Canada's regional advisory ("" = none); mine: on the family's own list.
const S = (code, zh, es, us, ca, mine, why, intro) => (STATES[code] = { code, zh, es, us, ca, mine, why, intro });

// A city. wiki: the English Wikipedia title its photo comes from (default: es).
const C = (id, zh, es, state, lat, lng, intro, tips, wiki) => (CITIES[id] = { id, zh, es, state, lat, lng, intro, tips, wiki: wiki ?? es });

// A sight or an activity. fam: two digits, kids then elders (2 good, 1 with care, 0 no).
// stars: 1-5, how much it is recommended for this family. hot: 1 a classic of the top lists, 0 our own pick.
const P = (zh, name, city, lat, lng, cat, stars, fam, text, wiki = "", hot = 1) =>
  POIS.push({ id: POIS.length, zh, name, city, lat, lng, cat, stars, kids: +fam[0], elders: +fam[1], text, wiki, hot });

// A festival. months: 1-12, for the filter. places: [label, lat, lng].
const F = (zh, es, months, when, places, text, fam) => FESTIVALS.push({ id: FESTIVALS.length, zh, es, months, when, places, text, fam });
