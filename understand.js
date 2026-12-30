// The same "say what you need" code as the app (lib/understand.ts), so the demo on this page is real.
// Changed the app? Copy the new version here.
(() => {
const info = {
  spot: {
    sign: "Places",
    icon: "M4 20h16M6 20v-9M10 20v-9M14 20v-9M18 20v-9M3 11h18L12 4z",
    one: "Place to visit",
    many: "places to visit",
    price: "Entrance fee",
    units: ["person"],
    needsPrice: false,
    range: false,
    openReviews: true,
    hideSpot: false,
    titleHint: "Lookout over the city",
    aboutHint: "What makes it special, and when is the best time to go?",
    done: "Closed",
    ask: "Message",
    extras: [{ name: "hours", label: "Opening hours" }],
    words: "visit|tourist|spot|spots|attraction|attractions|landmark|landmarks|sightseeing|sights|museum|view|views|overlooking|suroy|laag|laagan|pasyalan|gala"
  },
  eat: {
    sign: "Food",
    icon: "M7 3v7a2 2 0 0 0 4 0V3M9 12v9M9 3v5M17 3c-2 1-3 4-3 7v3h3M17 3v18",
    one: "Food place",
    many: "food places",
    price: "Typical price per person",
    units: ["person"],
    needsPrice: true,
    range: true,
    openReviews: true,
    hideSpot: false,
    titleHint: "Name of the place",
    aboutHint: "What should people order?",
    done: "Closed",
    ask: "Message",
    extras: [],
    words: "eat|food|foods|restaurant|restaurants|resto|carinderia|eatery|kaon|kaonan|kan-anan|pagkaon|kainan|lunch|dinner|breakfast|snacks|pamahaw|paniudto|panihapon|merienda|hungry|gutom"
  },
  stay: {
    sign: "Rooms",
    icon: "M3 19v-9M21 19v-5a3 3 0 0 0-3-3h-8v5M3 16h18M6.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
    one: "Room or property",
    many: "rooms",
    price: "Monthly rent",
    units: ["month"],
    needsPrice: true,
    range: false,
    openReviews: false,
    hideSpot: true,
    titleHint: "Quiet room near the university",
    aboutHint: "House rules, nearby stops, what is and is not included.",
    done: "Taken",
    ask: "Message owner",
    safety: "Visit the room, meet the owner, and get a signed receipt. Never send a reservation fee for a place you have not seen.",
    extras: [],
    words: "stay|rent|rental|rentals|for rent|property|properties|boarding house|boarding|lodging|abang|abangan|paupahan|puy-anan|puyanan"
  },
  work: {
    sign: "Jobs",
    icon: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
    one: "Job",
    many: "jobs",
    price: "Pay from",
    units: ["month", "day", "hour"],
    needsPrice: true,
    range: true,
    openReviews: false,
    hideSpot: false,
    titleHint: "Weekend barista",
    aboutHint: "Daily tasks, schedule, and how to apply.",
    done: "Filled",
    ask: "Message employer",
    safety: "Real employers do not charge for applications, training or uniforms. Meet at the actual workplace.",
    extras: [],
    words: "job|jobs|work|hiring|vacancy|vacancies|career|careers|employer|trabaho|trabahoan|panarbaho"
  },
  service: {
    sign: "Services",
    icon: "M14.5 6.5a4 4 0 0 1 5-1l-2.5 2.5 1 2 2 1 1-1a4 4 0 0 1-5.5 3.5L8 21l-3-3 7.5-7.5a4 4 0 0 1 2-4z",
    one: "Service",
    many: "services",
    price: "Starts at",
    units: ["once", "hour", "day"],
    needsPrice: false,
    range: true,
    openReviews: false,
    hideSpot: false,
    titleHint: "Aircon cleaning and repair",
    aboutHint: "What you do, which areas you go to, and how long it takes.",
    done: "Not available",
    ask: "Message",
    safety: "Agree on the price in writing before the work starts, and pay when it is done.",
    extras: [{ name: "offers", label: "Kind of service", options: ["Repair", "Cleaning", "Laundry", "Tutoring", "Beauty", "Moving", "Transport", "Printing", "Health", "Other"] }, { name: "hours", label: "Available hours" }],
    words: "service|services|repair|repairs|cleaning|cleaner|laundry|labada|tutor|tutoring|tutorial|plumber|electrician|salon|haircut|mover|movers|lipat|printing|ayo"
  },
  shop: {
    sign: "Shops",
    icon: "M4 9l1.5-5h13L20 9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M5.5 12v8h13v-8",
    one: "Shop or business",
    many: "shops and businesses",
    price: "Prices start at",
    units: ["once"],
    needsPrice: false,
    range: true,
    openReviews: true,
    hideSpot: false,
    titleHint: "Corner bookstore",
    aboutHint: "What you sell, and what people come back for.",
    done: "Closed",
    ask: "Message",
    extras: [{ name: "hours", label: "Opening hours" }],
    words: "shop|shops|shopping|store|stores|tindahan|business|businesses|mall|malls"
  },
  event: {
    sign: "Events",
    icon: "M5 6h14v14H5zM5 10h14M9 3v4M15 3v4",
    one: "Event",
    many: "events",
    price: "Ticket price",
    units: ["person"],
    needsPrice: false,
    range: true,
    openReviews: true,
    hideSpot: false,
    titleHint: "Saturday night market",
    aboutHint: "What happens, who it is for, and what to bring.",
    done: "Finished",
    ask: "Message",
    extras: [{ name: "when", label: "Day", type: "date" }, { name: "hours", label: "Time" }],
    words: "event|events|concert|gig|party|fiesta|bazaar|workshop|tournament|kalingawan|salida"
  }
};
const kinds = info;
const kindList = Object.keys(info);
const isKind = (s) => typeof s === "string" && Object.hasOwn(info, s);

const areas = [
  { name: "Banilad", city: "Cebu City", lat: 10.3476, lng: 123.913, km: 1.5 },
  { name: "Talamban", city: "Cebu City", lat: 10.3695, lng: 123.9178, km: 2 },
  { name: "Lahug", city: "Cebu City", lat: 10.3243, lng: 123.8983, km: 1.5 },
  { name: "Cebu IT Park", city: "Cebu City", lat: 10.3303, lng: 123.9063, km: 0.8 },
  { name: "Apas", city: "Cebu City", lat: 10.3374, lng: 123.9044, km: 1 },
  { name: "Kasambagan", city: "Cebu City", lat: 10.3243, lng: 123.9101, km: 1 },
  { name: "Mabolo", city: "Cebu City", lat: 10.3138, lng: 123.9137, km: 1.2 },
  { name: "Cebu Business Park", city: "Cebu City", lat: 10.3178, lng: 123.905, km: 0.8 },
  { name: "Capitol Site", city: "Cebu City", lat: 10.3165, lng: 123.8915, km: 1 },
  { name: "Guadalupe", city: "Cebu City", lat: 10.3232, lng: 123.8838, km: 1.5 },
  { name: "Colon", city: "Cebu City", lat: 10.2965, lng: 123.9015, km: 0.8 }
];
const town = (name, lat, lng, km = 3) => ({ name, city: "Cebu", lat, lng, km });
const towns = [
  town("Mandaue", 10.33, 123.935, 3.5),
  town("Lapu-Lapu", 10.31, 123.955, 5),
  town("Talisay", 10.252, 123.839, 3.5),
  town("Cordova", 10.252, 123.949),
  town("Consolacion", 10.377, 123.957),
  town("Liloan", 10.4, 124),
  town("Compostela", 10.455, 124.011),
  town("Danao", 10.521, 124.027, 4),
  town("Carmen", 10.59, 124.018),
  town("Catmon", 10.717, 124.008),
  town("Sogod", 10.75, 124),
  town("Borbon", 10.838, 124.024),
  town("Tabogon", 10.943, 124.027),
  town("Bogo", 11.051, 124.006, 4),
  town("San Remigio", 11.079, 123.938),
  town("Medellin", 11.129, 123.962),
  town("Daanbantayan", 11.251, 124.009, 4),
  town("Malapascua", 11.333, 124.115, 2),
  town("Bantayan", 11.168, 123.722, 4),
  town("Madridejos", 11.267, 123.733),
  town("Santa Fe", 11.156, 123.807),
  town("San Francisco", 10.649, 124.381, 4),
  town("Poro", 10.629, 124.407),
  town("Tudela", 10.637, 124.472),
  town("Pilar", 10.809, 124.564),
  town("Minglanilla", 10.245, 123.796),
  town("Naga", 10.209, 123.758),
  town("San Fernando", 10.162, 123.708),
  town("Carcar", 10.107, 123.64, 4),
  town("Sibonga", 10.019, 123.62),
  town("Argao", 9.881, 123.596),
  town("Dalaguete", 9.761, 123.535),
  town("Alcoy", 9.709, 123.506),
  town("Boljoon", 9.63, 123.479),
  town("Oslob", 9.521, 123.431, 4),
  town("Santander", 9.418, 123.335),
  town("Samboan", 9.529, 123.307),
  town("Ginatilan", 9.572, 123.33),
  town("Malabuyoc", 9.655, 123.33),
  town("Alegria", 9.724, 123.341),
  town("Badian", 9.869, 123.396),
  town("Moalboal", 9.95, 123.398),
  town("Alcantara", 9.972, 123.405),
  town("Ronda", 10.001, 123.41),
  town("Dumanjug", 10.056, 123.436),
  town("Barili", 10.115, 123.509),
  town("Aloguinsan", 10.223, 123.549),
  town("Pinamungajan", 10.271, 123.584),
  town("Toledo", 10.377, 123.639, 4),
  town("Balamban", 10.504, 123.716),
  town("Asturias", 10.568, 123.717),
  town("Tuburan", 10.729, 123.825),
  town("Tabuelan", 10.823, 123.872)
];

const noFilters = {
  kind: "all",
  q: "",
  min: null,
  max: null,
  cuisines: [],
  stayTypes: [],
  who: "",
  furnished: false,
  jobTypes: [],
  setup: "",
  rating: 0,
  verified: false,
  sort: "match",
  area: null
};



const dishes = [
  [/\b(ramen|sushi|japanese|udon|donburi|katsu)\b/g, "Japanese"],
  [/\b(korean|samgyup\w*|samgyeopsal|kimchi|bibimbap|gimbap|kimbap|tteokbokki)\b/g, "Korean"],
  [/\b(coffee|cafe|cafes|kape|kapehan|latte|milk ?tea)\b/g, "Cafe"],
  [/\b(bakery|bread|pandesal|pan de sal|panaderia|tinapay)\b/g, "Bakery"],
  [/\b(pizza|pasta|italian)\b/g, "Italian"],
  [/\b(burger|burgers|fried chicken|american)\b/g, "American"],
  [/\b(bbq|barbecue|barbeque|sinugba|sugba|inihaw|inasal)\b/g, "Barbecue"],
  [/\b(lechon)\b/g, "Lechon"],
  [/\b(seafood|isda|sutukil|crab|shrimp|fish)\b/g, "Seafood"],
  [/\b(chinese|dimsum|dim sum|siomai|noodles|mami)\b/g, "Chinese"],
  [/\b(vegan|vegetarian|veggie|utanon)\b/g, "Vegetarian"],
  [/\bhalal\b/g, "Halal"],
  [/\b(indian|curry|biryani)\b/g, "Indian"],
  [/\b(dessert|desserts|ice cream|cake|cakes|halo-?halo|sweets)\b/g, "Desserts"],
  [/\b(filipino|pinoy|bisaya food)\b/g, "Filipino"]
];
const rooms = [
  [/\b(dorm|dorms|dormitory)\b/g, "Dorm"],
  [/\b(bed ?space|bedspacer|bed ?spacing)\b/g, "Bedspace"],
  [/\b(studio|studios|condo|condos)\b/g, "Studio"],
  [/\b(apartment|apartments|apartelle)\b/g, "Apartment"],
  [/\b(house and lot|house|houses|balay)\b/g, "House"]
];
const jobs = [
  [/\b(full[- ]?time)\b/g, "Full-time"],
  [/\b(part[- ]?time|sideline|raket)\b/g, "Part-time"],
  [/\b(intern|interns|internship|ojt)\b/g, "Internship"],
  [/\b(contract|project[- ]based)\b/g, "Contract"],
  [/\b(one[- ]time|gigs?)\b/g, "One-time"]
];
const filler = /\b(i|im|i'm|we|want|wants|need|needs|looking|look|find|finding|search|show|me|us|a|an|the|some|any|for|to|of|with|and|or|please|pls|po|is|are|there|where|can|get|good|nice|place|places|something|somewhere|my|on|that|has|have|budget|pesos?|php|month|monthly|per|day|person|each|below|ko|ako|akong|this|weekend|today|tonight|tomorrow|karon|unya|gusto|kinahanglan|nangita|pangita|og|ug|nga|ang|sa|ng|na|mga|naa|asa|diin|unsa|lang|kay|hanap|naghahanap|near|nearby|around|in|at|by|duol|malapit|within)\b/g;
const money = "(?:₱|php|p)?\\s*(\\d[\\d,]*(?:\\.\\d+)?)\\s*(k\\b)?";
const amount = (n, k) => Math.round(Number(n.replace(/,/g, "")) * (k ? 1e3 : 1));
function understand(sentence, places = []) {
  let s = ` ${sentence.toLowerCase().normalize("NFC").replace(/[’`]/g, "'").replace(/[!?;"]/g, " ")} `;
  const f = { ...noFilters };
  let nearMe = false;
  const take = (r) => {
    const had = r.test(s);
    r.lastIndex = 0;
    if (had) s = s.replace(r, " ");
    r.lastIndex = 0;
    return had;
  };
  const range = s.match(new RegExp(`${money}\\s*(?:to|-|–|hangtod|until)\\s*${money}`));
  if (range && amount(range[3], range[4]) > 20) {
    f.max = amount(range[3], range[4]);
    f.min = Math.min(f.max, amount(range[1], range[2] ?? (Number(range[1]) < 100 ? range[4] : void 0)));
    s = s.replace(range[0], " ");
  }
  const under = s.match(new RegExp(`\\b(?:under|below|less than|max|maximum|up to|not more than|within|budget(?: of| is)?|ubos sa|ubos|dili molapas(?: og| ug| sa)?|hangtod|mas mababa sa)\\s*${money}(?!\\s*(?:km|kilometers?|m\\b|min))`));
  if (under) {
    f.max = amount(under[1], under[2]);
    s = s.replace(under[0], " ");
  }
  const over = s.match(new RegExp(`\\b(?:over|above|more than|at least|min|minimum|from|labaw sa|labaw)\\s*${money}(?!\\s*(?:km|stars?))`));
  if (over) {
    f.min = amount(over[1], over[2]);
    s = s.replace(over[0], " ");
  }
  if (f.max == null && f.min == null) {
    const plain = s.match(/(?:₱|\bphp\s*)(\d[\d,]*)\s*(k\b)?|\b(\d[\d,]*)\s*(k\b)?\s*(?:pesos?|budget)\b/);
    if (plain) {
      f.max = amount(plain[1] ?? plain[3], plain[2] ?? plain[4]);
      s = s.replace(plain[0], " ");
    }
  }
  if (take(/\b(?:near|around|close to|by|duol(?: sa| nako| ra)?|malapit(?: sa)?)\s*(?:me|here|nako|dinhi|diri|akin|dito)\b|\bnearby\b|\bnear me\b|\bduol nako\b/g)) nearMe = true;
  const near = "(?:near|around|close to|beside|by|in|at|sa|duol sa|duol|malapit sa|malapit|within)\\s+(?:my\\s+|the\\s+|akong\\s+)?";
  const escape = (x) => x.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const p of places) {
    const names = [escape(p.label), ...p.kind === "home" ? ["home", "house", "balay", "amo", "bahay"] : p.kind === "school" ? ["school", "campus", "eskwelahan", "university"] : p.kind === "work" ? ["work", "office", "trabaho", "opisina"] : []];
    if (!f.area && take(new RegExp(`\\b${near}(?:${names.join("|")})\\b`, "g"))) {
      f.area = { type: "circle", lat: p.lat, lng: p.lng, km: 1.5, label: p.label, secret: true };
      nearMe = false;
    }
  }
  for (const a of [...areas].sort((x, y) => y.name.length - x.name.length)) {
    const names = a.name === "Cebu IT Park" ? "(?:cebu )?it ?park" : a.name === "Cebu Business Park" ? "(?:cebu )?business park" : a.name === "Capitol Site" ? "capitol(?: site)?" : escape(a.name);
    if (!f.area && take(new RegExp(`\\b(?:${near})?${names}\\b(?:,? cebu(?: city)?)?`, "g"))) f.area = { type: "circle", lat: a.lat, lng: a.lng, km: a.km, label: a.name };
  }
  for (const a of [...towns].sort((x, y) => y.name.length - x.name.length)) {
    if (f.area) break;
    const names = `${escape(a.name).replace("-", "[- ]?")}(?: city)?`;
    if (take(new RegExp(`\\b${near}${names}\\b(?:,? cebu)?`, "g")) || take(new RegExp(`^\\s*${names}\\b(?!,? cebu)|\\b${names}(?:,? cebu)?\\s*$`, "g"))) f.area = { type: "circle", lat: a.lat, lng: a.lng, km: a.km, label: a.name };
  }
  const about = s.replace(/\b(?:cheap(?:est)?|best|good|near|barato|mura|lami)\b/g, " ").replace(/\s+/g, " ").trim();
  take(/\b(?:in|sa)?\s*cebu(?: city)?\b/g);
  if (take(/\b(cheap|cheapest|cheaper|affordable|barato|baratohon|pinakabarato|mura|murang|tipid|low price)\b/g)) f.sort = "price_asc";
  if (take(/\b(high(?:est)?[- ]pay(?:ing)?|well[- ]paid|big salary|dako(?:g)? sweldo)\b/g)) f.sort = "price_desc";
  if (take(/\b(best|top[- ]rated|highest rated|popular|famous|favorites?|sikat|lami|lamian|pinakalami|masarap|nindot)\b/g) && f.sort === "match") f.sort = "rating";
  if (take(/\b(new|newest|latest|just posted|bag-?o(?:ng)?|bago(?:ng)?)\b/g) && f.sort === "match") f.sort = "newest";
  if (take(/\b(ladies|lady|women|woman|female|girls?|babae|babaye)(?: only)?\b/g)) f.who = "women";
  else if (take(/\b(men|male|boys?|gentlemen|lalaki|lalake)(?: only)?\b/g)) f.who = "men";
  if (take(/\b(?:un)?furnished\b/g)) f.furnished = !/unfurnished/i.test(sentence);
  if (take(/\b(verified|legit|trusted)\b/g)) f.verified = true;
  if (take(/\b(remote|work from home|wfh|home[- ]based)\b/g)) f.setup = "Remote";
  else if (take(/\bhybrid\b/g)) f.setup = "Hybrid";
  const pick = (list) => list.filter(([r]) => take(r)).map(([, v]) => v);
  const says = (k) => take(new RegExp(`\\b(?:${kinds[k].words})\\b`, "g"));
  f.jobTypes = pick(jobs);
  if (f.jobTypes.length || f.setup || says("work")) f.kind = "work";
  if (f.kind === "work") says("work");
  if (f.kind === "all" && take(/\b(?:boarding(?: house)?s?|rooms?|kwarto|kuwarto|lawak)\b/g)) f.kind = "stay";
  if (f.kind === "all") {
    f.stayTypes = pick(rooms);
    if (f.stayTypes.length) {
      f.kind = "stay";
      says("stay");
    }
  }
  if (f.kind === "all") {
    f.cuisines = pick(dishes);
    if (f.cuisines.length) {
      f.kind = "eat";
      says("eat");
    }
  }
  if (f.kind === "all") {
    for (const k of kindList) if (says(k)) {
      f.kind = k;
      if (k === "service") f.q = sentence.toLowerCase().match(/\b(repair|cleaning|laundry|tutor|printing|haircut)/)?.[0] ?? "";
      break;
    }
  }
  if (f.kind === "all" && (f.who || f.furnished)) f.kind = "stay";
  if (f.kind !== "stay") {
    f.who = "";
    f.furnished = false;
  }
  const left = s.replace(/\b\d+\s*(?:km|min(?:utes)?)\b/g, " ").replace(filler, " ").replace(/[^\p{L}\p{N}'&\s-]/gu, " ").replace(/(^|\s)[-']+(?=\s|$)/g, " ").replace(/\s+/g, " ").trim();
  f.q = [f.q, left].filter(Boolean).join(" ").slice(0, 80);
  return { filters: f, nearMe, about };
}
function partsOf(f) {
  const n = (x) => "₱" + x.toLocaleString("en-PH"), out = [];
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const details = f.cuisines.length || f.stayTypes.length || f.jobTypes.length;
  if (f.kind !== "all" && !details) out.push({ key: "kind", text: cap(kinds[f.kind].many), without: { kind: "all", who: "", furnished: false, setup: "" } });
  const list = (k) => f[k].forEach((v) => out.push({ key: k + v, text: v, without: { [k]: f[k].filter((x) => x !== v) } }));
  list("cuisines");
  list("stayTypes");
  list("jobTypes");
  if (f.q) out.push({ key: "q", text: `"${f.q}"`, without: { q: "" } });
  if (f.min != null) out.push({ key: "min", text: `From ${n(f.min)}`, without: { min: null } });
  if (f.max != null) out.push({ key: "max", text: `Up to ${n(f.max)}`, without: { max: null } });
  if (f.area) out.push({ key: "area", text: f.area.type === "circle" ? f.area.label === "You" ? "Near you" : `Near ${f.area.label}` : f.area.type === "shape" ? "The area you drew" : "What the map shows", without: { area: null } });
  if (f.who) out.push({ key: "who", text: `For ${f.who}`, without: { who: "" } });
  if (f.furnished) out.push({ key: "furnished", text: "Furnished", without: { furnished: false } });
  if (f.setup) out.push({ key: "setup", text: f.setup, without: { setup: "" } });
  if (f.rating) out.push({ key: "rating", text: `${f.rating} stars and up`, without: { rating: 0 } });
  if (f.verified) out.push({ key: "verified", text: "Verified people", without: { verified: false } });
  if (f.sort !== "match") out.push({ key: "sort", text: { price_asc: "Cheapest first", price_desc: "Highest first", rating: "Best rated first", distance: "Nearest first", newest: "Newest first", match: "" }[f.sort], without: { sort: "match" } });
  return out;
}

window.dapitIcons = Object.fromEntries(kindList.map((k) => [k, kinds[k].icon]));
window.dapitUnderstands = (sentence) => { const r = understand(sentence); return [...partsOf(r.filters).map((p) => p.text), ...(r.nearMe ? ["Near you"] : [])]; };
})();
