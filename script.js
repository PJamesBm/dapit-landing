// Dapit landing page. Five parts: 1. links  2. the giant word  3. you scroll, you drive  4. small demos  5. the posting tutorial.
// Movement comes in two kinds. "scrub" follows your scrolling, back and forth. "arrive" happens once, when a part comes on the screen.
{
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], root = document.documentElement;
const calm = root.dataset.calm === "1"; // this device asks for less movement (see the top of index.html)

/* ---- 1. Links to the app ---- */
const app = String(window.DAPIT_APP || "").trim().replace(/\/+$/, ""), open = /^https?:\/\//.test(app);
for (const a of $$("[data-app]")) {
  if (open) a.href = app + a.dataset.app;
  else if (a.dataset.app === "/post") a.href = "#post";
  else if (a.dataset.soon) { a.href = "#go"; a.textContent = a.dataset.soon; }
  else if (a.classList.contains("btn")) { a.textContent = "Opening soon"; a.setAttribute("aria-disabled", "true"); }
  else a.remove();
}
$("#play").textContent = calm ? "Turn animations on" : "Less movement"; $("#play").onclick = () => { try { localStorage.setItem("calm", calm ? "0" : "1"); } catch {} location.reload(); };

// The Android button. It works as soon as settings.js knows the file.
const apk = String(window.DAPIT_APK || "").trim();
if (apk) { const b = $("#apk"); b.href = apk; b.download = "dapit.apk"; b.lastElementChild.textContent = "Download for Android"; } else { $("#apk").setAttribute("aria-disabled", "true"); $("#how").remove(); }

/* The two kinds of movement */
const scrubs = []; let ticking = false;
const frame = () => { ticking = false; scrubs.forEach((f) => f(innerHeight)); };
const nudge = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
const scrub = (f) => { if (!calm) scrubs.push(f); }; // f gets the height of the screen
addEventListener("scroll", nudge, { passive: true }); addEventListener("resize", nudge);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), top = (e) => e.getBoundingClientRect().top;
function arrive(e, f, how = 0.35) { if (calm) return f(e); new IntersectionObserver((x, me) => { if (x.some((y) => y.isIntersecting)) { me.disconnect(); f(e); } }, { threshold: how }).observe(e); }
const seen = (e) => e.classList.add("seen");
// While something is on the screen, "during" runs. Off the screen it rests, which saves battery.
function during(e, on, off, how = 0.3) { new IntersectionObserver((x) => { x.at(-1).isIntersecting ? on() : off(); }, { threshold: how }).observe(e); }

// Headlines: every word sits behind an edge and climbs up.
for (const h of $$("h2")) {
  if (h.closest("dialog, .last")) continue;
  const text = h.textContent; h.setAttribute("aria-label", text); h.innerHTML = text.split(" ").map((w, i) => `<span class="w" aria-hidden="true" style="--n:${i}"><span>${w}</span></span>`).join(" "); arrive(h, (e) => e.classList.add("in"), 0.5);
}
$$(".facts, .chat, .home").forEach((e) => arrive(e, seen));

// Bigger letters, remembered on this device
$("#big").checked = root.dataset.big === "1";
$("#big").onchange = (e) => { if (e.target.checked) root.dataset.big = "1"; else delete root.dataset.big; try { localStorage.setItem("big", e.target.checked ? "1" : "0"); } catch {} };

const icon = (k) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${window.dapitIcons[k]}"/></svg>`;

/* ---- 2. The giant word ---- */
// Five signs stand on the letters. Each is [across, down] in % of the drawing, and the moment the yellow way passes it (0 to 1).
const stands = [[7.6, 29.6, 0.13], [34.5, 29.4, 0.4], [58.8, 29.4, 0.63], [74.6, 10.2, 0.76], [91.8, 30.4, 0.93]];
const way = $("#way"), rider = $("#rider"), long = way.getTotalLength();
let driving = 0, up = [];
function put(i) { const [k, t] = up[i], [x, y] = stands[i], el = document.createElement("span"); el.style.cssText = `left:${x}%;top:${y}%`; el.innerHTML = `<b>${icon(k)}${t}</b>`; $("#signs").children[i].replaceWith(el); }
function drive(next, ms) {
  cancelAnimationFrame(driving); up = next; $("#word").classList.remove("here");
  $("#signs").replaceChildren(...stands.map(() => document.createElement("span")));
  if (calm) return next.forEach((_, i) => put(i));
  const from = performance.now(); let shown = 0; rider.style.display = "";
  const go = (now) => {
    const t = Math.min(1, Math.max(0, (now - from) / ms)), k = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2; // starts slow, ends slow
    const p = way.getPointAtLength(k * long), q = way.getPointAtLength(Math.min(long, k * long + 6)), b = way.getPointAtLength(Math.max(0, k * long - 6));
    way.style.strokeDashoffset = 1 - k;
    rider.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${(Math.atan2(q.y - b.y, q.x - b.x) * 180) / Math.PI})`);
    while (shown < stands.length && k >= stands[shown][2]) put(shown++);
    if (t < 1) driving = requestAnimationFrame(go); else { rider.style.display = "none"; $("#word").classList.add("here"); }
  };
  driving = requestAnimationFrame(go);
}
// Scrolling: the pin steps aside, and the full stop grows until the whole screen is yellow. The words light up one after the other.
if (!calm) {
  const read = $$("#flood p").flatMap((p) => { p.innerHTML = p.textContent.split(" ").map((w) => `<span>${w}</span>`).join(" "); return [...p.children]; }), pin = $("#pin");
  const opening = $("#opening"), hero = $(".hero"), flood = $("#flood"), stop = $("#stop");
  const grow = () => {
    const room = opening.offsetHeight - hero.offsetHeight, k = Math.min(1, Math.max(0, (scrollY / room - 0.04) / 0.62)), h = hero.getBoundingClientRect(), s = stop.getBoundingClientRect();
    const x = s.left + s.width / 2 - h.left, y = s.top + s.height / 2 - h.top, far = Math.hypot(Math.max(x, h.width - x), Math.max(y, h.height - y));
    flood.style.setProperty("--x", x + "px"); flood.style.setProperty("--y", y + "px"); flood.style.setProperty("--grow", (k ? s.width / 2 + far * k ** 2.2 : 0) + "px"); pin.style.scale = 1 - clamp(k * 9);
    const lit = clamp((k - 0.42) / 0.56) * (read.length + 5); read.forEach((w, i) => w.style.setProperty("--o", clamp((lit - i) / 5, 0.1)));
  };
  scrub(grow); grow();
}

/* ---- 3. You scroll, you drive ---- */
// 110 pictures of one trip, 4.5 meters apart, recorded from the app. Around picture 50 day turns into sunset, around 80 into night.
{
  const ride = $("#ride"), stage = $("#stage"), film = $("#film"), pen = film.getContext("2d"), small = innerWidth < 821, last = 109, corner = 44;
  const parts = [["day", 0, 55], ["dusk", 50, 84], ["night", 80, 109]], pics = new Map(), name = (l, i) => `${l}-${String(i).padStart(3, "0")}`;
  const list = parts.flatMap(([l, a, b]) => Array.from({ length: b - a + 1 }, (_, i) => [l, a + i])).filter(([, i]) => !small || i % 2 === 0 || i === last);
  // First a few pictures from everywhere, then the ones in between. So it works right away, and gets smoother.
  const order = [...list.filter(([, i]) => i % 12 === 0), ...list.filter(([, i]) => i % 12 && i % 4 === 0), ...list.filter(([, i]) => i % 4)];
  let loading = false, want = 0, at = 0, moving = 0, said = -1;
  const load = () => {
    if (loading) return; loading = true; const queue = calm ? [["day", 24]] : [...order];
    const next = () => { const x = queue.shift(); if (!x) return; const im = new Image(), key = name(...x); im.onload = () => { pics.set(key, im); draw(); next(); }; im.onerror = next; im.src = `drive/${key}.webp`; }; for (let i = 0; i < 6; i++) next();
  };
  const near = (l, i) => { for (let d = 0; d < 14; d++) for (const j of [i - d, i + d]) if (pics.has(name(l, j))) return pics.get(name(l, j)); };
  const put = (im, alpha) => { // fills the frame, like "cover", and keeps the road in sight on a phone
    const W = film.width, H = film.height, k = Math.max(W / im.width, H / im.height), w = im.width * k, h = im.height * k; pen.globalAlpha = alpha; pen.drawImage(im, (W - w) * 0.53, (H - h) * 0.5, w, h);
  };
  function draw() {
    const i = Math.round(at); let painted = false;
    for (const [l, a, b] of parts) { if (at < a - 0.5 || at > b + 0.5) continue; const im = near(l, i); if (!im) continue; put(im, painted ? clamp((at - a) / 5) : 1); painted = true; }
    if (!painted) { const im = pics.values().next().value; if (im) put(im, 1); }
  }
  const size = () => { const d = Math.min(devicePixelRatio, small ? 1.5 : 1.25), w = stage.clientWidth, h = stage.clientHeight; if (film.width !== Math.round(w * d)) { film.width = Math.round(w * d); film.height = Math.round(h * d); draw(); } };
  // What Dapi says, from which picture on. "you" is a question from you.
  const talk = [[0, "Okay, let's go. Just go straight first."], [15, "See the tall building on your left? Turn right, just after it."], [47, "Good. Now follow this road for a while."], [62, "Dapi, is there traffic?", "you"], [70, "No, it's clear. We'll be there at 6:32."], [84, "Careful. Somebody just reported a flood up ahead."], [99, "Almost there. It will be on your left."]];
  const says = $("#says"), arrow = $("#arrow"), right = arrow.getAttribute("d"), left = "M60 78V46a10 10 0 0 0-10-10H22M38 18 20 36l18 18";
  function board() {
    const m = at < corner ? (corner - at) * 4.5 : 420 - (at - corner) * 4.5, t = 16 * 60 + 45 + at * 0.95, n = talk.findLastIndex((x) => at >= x[0] - 0.5);
    $("#dist").textContent = `${Math.max(10, Math.round(m / 10) * 10)} m`; $("#turn").textContent = at < corner ? "Turn right" : "Turn left"; arrow.setAttribute("d", at < corner ? right : left); stage.classList.toggle("near", m < 70);
    $("#clock").textContent = `${((Math.floor(t / 60) + 11) % 12) + 1}:${String(Math.floor(t % 60)).padStart(2, "0")} PM`; $("#sky").textContent = at < 53 ? "Day" : at < 82 ? "Sunset" : "Night";
    $("#gone").style.height = `calc(${(at / last) * 100}% - 16px)`; $("#me").style.bottom = `calc(8px + (100% - 16px) * ${at / last})`;
    if (n !== said && talk[n]) { said = n; says.className = "says" + (talk[n][2] ? " yours" : ""); void says.offsetWidth; says.classList.add("pop"); says.innerHTML = talk[n][1].split(" ").map((w, i) => `<span style="--n:${i}">${w} </span>`).join(""); }
  }
  // The picture follows your finger with a little weight, so a rough mouse wheel still feels like driving.
  const glide = () => { at += (want - at) * 0.16; if (Math.abs(want - at) < 0.04) at = want; draw(); board(); moving = at === want ? 0 : requestAnimationFrame(glide); };
  scrub((H) => {
    const y = -top(ride), room = ride.offsetHeight - H, k = clamp(y / room);
    const edge = (1 - clamp((y + H * 0.75) / (H * 0.8))) * (small ? 22 : 60); stage.style.setProperty("--in", `${edge}px`); stage.classList.toggle("full", edge < 4);
    want = clamp((k - 0.01) / 0.96) * last; if (!moving && want !== at) moving = requestAnimationFrame(glide);
  });
  new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { me.disconnect(); load(); } }, { rootMargin: "180% 0px" }).observe(ride);
  new ResizeObserver(size).observe(stage); if (calm) { at = 24; stage.classList.add("full"); } board();
}

/* ---- 4. Small demos ---- */
// Say what you need. The yellow tags come from the real code of the app (understand.js).
const say = $("#say"), heard = $("#heard");
const all = (k, list) => list.map((t) => [k, t]);
const signs = [
  [/food|japanese|filipino|korean|cafe|coffee|barbecue|seafood|bak/i, all("eat", ["₱180", "₱95", "₱120", "₱210", "₱85"])],
  [/job|part-time|full-time|intern/i, all("work", ["₱18k", "₱650", "₱700", "₱24k", "₱95"])],
  [/room|dorm|bedspace|studio|apartment|house/i, all("stay", ["₱3.5k", "₱2.3k", "₱4.2k", "₱6k", "₱2.8k"])],
  [/service|repair|tutor|clean/i, all("service", ["₱500", "₱350", "₱800", "₱1.2k", "₱400"])],
  [/event/i, all("event", ["Free", "₱150", "₱300", "Free", "₱50"])],
  [/place/i, all("spot", ["Fort", "Temple", "Market", "Plaza", "Museum"])],
];
const mixed = [["stay", "₱3.5k"], ["eat", "₱180"], ["spot", "Temple"], ["work", "₱650"], ["event", "Free"]];
let first = true;
let before = "";
function listen() {
  const parts = say.value.trim() ? window.dapitUnderstands(say.value) : [], all = parts.join(" ");
  heard.replaceChildren(...parts.map((p) => { const li = document.createElement("li"); li.textContent = p; return li; }));
  if (all === before && !first) return;
  before = all; const next = signs.find(([r]) => r.test(all))?.[1] ?? mixed;
  // The first drive is calm and shows a bit of everything. After that, the signs follow what you type.
  drive(first ? mixed : next, first ? 6500 : 2600); first = false;
}
let wait; say.oninput = () => { clearTimeout(wait); wait = setTimeout(listen, 300); };
$("#try").onsubmit = (e) => { e.preventDefault(); listen(); if (open && say.value.trim()) location.href = `${app}/?say=${encodeURIComponent(say.value.trim())}`; else say.blur(); };
$$(".tries button").forEach((b) => { b.onclick = () => { mine = true; say.value = b.textContent; listen(); }; });
// Until you touch it, the word plays by itself: it types something new, and the jeepney drives again.
let mine = false, onScreen = true, n = 0; const plays = ["barato nga kwarto duol sa Lahug", "part-time job in Banilad", "aircon repair in Mandaue", "cheap ramen near IT Park"];
$("#try").addEventListener("pointerdown", () => { mine = true; }); say.addEventListener("focus", () => { mine = true; });
during($("#word"), () => { onScreen = true; }, () => { onScreen = false; }, 0.4);
const play = () => { if (mine) return; if (!onScreen || document.hidden) return setTimeout(play, 1500); const t = plays[n++ % plays.length]; let i = 0; const type = () => { if (mine) return; say.value = t.slice(0, ++i); if (i < t.length) setTimeout(type, 38); else { listen(); setTimeout(play, 8200); } }; type(); };
/* ---- The beta note: once on every device. The jeepney waits until it is closed. ---- */
const start = () => { setTimeout(listen, calm ? 0 : 1300); if (!calm) setTimeout(play, 13000); };
const beta = $("#beta"); let noted = ""; try { noted = localStorage.getItem("beta") || ""; } catch {}
beta.onclose = () => { try { localStorage.setItem("beta", "1"); } catch {} start(); }; $("#betaok").onclick = () => beta.close();
if (!noted && beta.showModal) beta.showModal(); else start();

// Dapi says a line, and each word lights up when it is spoken.
const lines = { en: "See the bakery with the red roof? Get ready to turn left right after it.", bis: "Makita nimo ang panaderya nga pula og atop? Andam na, liko sa wala inig lapas." };
let lang = "en", step = 0, beat;
const words = () => { $("#dapi").innerHTML = lines[lang].split(" ").map((w) => `<span>${w}</span>`).join(" "); };
function speakWords(ms) {
  clearInterval(beat); words(); const all = $$("#dapi span"); step = 0;
  if (calm) return all.forEach((w) => w.classList.add("on"));
  beat = setInterval(() => { all[step - 1]?.classList.remove("now"); if (step >= all.length) { clearInterval(beat); $("#hear").classList.remove("on"); return; } all[step++].classList.add("on", "now"); }, ms);
}
$$("[data-lang]").forEach((b) => { b.onclick = () => { lang = b.dataset.lang; $$("[data-lang]").forEach((x) => x.setAttribute("aria-pressed", x === b)); window.speechSynthesis?.cancel(); speakWords(230); }; });
$("#hear").onclick = () => {
  $("#hear").classList.add("on"); speakWords(330);
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(lines[lang]), all = speechSynthesis.getVoices();
  const find = (r) => all.find((v) => r.test(v.lang) && /natural|online|google/i.test(v.name)) ?? all.find((v) => r.test(v.lang));
  u.voice = lang === "bis" ? find(/^fil|^tl/i) ?? find(/en[-_]PH/i) ?? null : find(/en[-_]PH/i) ?? find(/^en/i) ?? null;
  if (u.voice) u.lang = u.voice.lang;
  u.rate = 0.98; u.onend = u.onerror = () => $("#hear").classList.remove("on"); speechSynthesis.speak(u);
};
words();
new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { me.disconnect(); speakWords(230); } }, { threshold: 0.6 }).observe($("#dapi"));

// Six words. One is lit at a time, and the card beside it shows an example.
const things = {
  stay: ["Sunny room near school", "₱3,500 a month", "Room in Lahug, water and Wi-Fi included"],
  work: ["Weekend barista", "₱650 a day", "Part-time in Banilad, they will teach you"],
  eat: ["Noodles by the park", "₱180 per person", "Japanese, near Cebu IT Park"],
  service: ["Aircon doctor", "From ₱500", "Repair at your home, Mandaue and Cebu City"],
  event: ["Sunday bazaar", "Free", "Clothes, plants and food in Mabolo"],
  spot: ["Temple of Leah", "City lights at dusk", "A real place in Busay, Cebu City"],
};
let lit = -1, turning; const buttons = $$(".big button");
function light(i) {
  lit = i; buttons.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  const k = buttons[i].dataset.kind, [t, p, d] = things[k];
  const card = $("#card"); card.classList.remove("turn"); void card.offsetWidth; card.classList.add("turn");
  $("#card").innerHTML = `<div class="face${k === "spot" ? " photo" : ""}">${k === "spot" ? '<img src="art/84334144.jpg" alt="The Temple of Leah, with its wide stairs and columns">' : icon(k)}</div><div class="about"><b>${t}</b><strong>${p}</strong><span>${d}</span></div>`;
  $("#note").innerHTML = k === "spot" ? 'Photo by Martin Michlmayr, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>' : "An example, not a real listing.";
}
const keepTurning = () => { clearInterval(turning); if (!calm) turning = setInterval(() => light((lit + 1) % buttons.length), 2600); };
buttons.forEach((b, i) => { b.onclick = () => { light(i); keepTurning(); }; b.onpointerenter = (e) => { if (e.pointerType === "mouse") { light(i); clearInterval(turning); } }; b.onpointerleave = keepTurning; });
light(0);
// The rows slide past each other while you scroll.
scrub((H) => { const b = $(".big"), k = clamp((top(b) + b.offsetHeight / 2) / H, -0.3, 1.3) - 0.5; [...b.children].forEach((p, i) => p.style.setProperty("--go", `${k * (i % 2 ? -1 : 1) * (innerWidth < 821 ? 16 : 13)}vw`)); });
new IntersectionObserver((e) => { if (e[0].isIntersecting) keepTurning(); else clearInterval(turning); }, { threshold: 0.2 }).observe($(".big"));

// Tagbo. Three friends on a small map. The fair place is where the longest trip is as short as it can be.
const spots = [["Cafe by the river", 120, 110], ["Noodle house", 300, 90], ["Mall", 470, 150], ["Park", 210, 235], ["Bakery", 380, 265], ["Grill house", 110, 370], ["Seaside plaza", 300, 420], ["Food court", 500, 380]];
const pals = [{ name: "Ana", x: 90, y: 60 }, { name: "Jun", x: 520, y: 90 }, { name: "Me", x: 250, y: 470 }], tm = $("#tagmap"), RW = 600, RH = 536;
tm.innerHTML = `<svg viewBox="0 0 ${RW} ${RH}" preserveAspectRatio="none" aria-hidden="true"><path d="M600 300C540 330 520 440 560 536H600z" fill="#cfe3ef"/><g fill="none" stroke="#e6e6e1" stroke-width="9"><path d="M0 40H600M0 330H600M0 480H560M60 0V536M430 0V536M250 0V536"/></g><g fill="none" stroke-linecap="round"><path id="tr" d="M0 180C160 130 260 210 380 170S540 190 600 150M170 0C150 160 220 300 190 536M600 240C480 260 420 340 330 536" stroke="#141414" stroke-width="13"/><path d="M0 180C160 130 260 210 380 170S540 190 600 150M170 0C150 160 220 300 190 536M600 240C480 260 420 340 330 536" stroke="#ffd21f" stroke-width="2.6"/></g><g id="ways" fill="none" stroke-linecap="round"></g>${spots.map(([, x, y]) => `<circle class="spot" cx="${x}" cy="${y}" r="11"/>`).join("")}</svg><img class="flag" src="art/icon.svg" alt="">${pals.map((p, i) => `<button type="button" class="pal" data-i="${i}" aria-label="${p.name}. Drag, or use the arrow keys">${p.name}</button>`).join("")}`;
tm.insertAdjacentHTML("beforeend", `<svg class="hand" viewBox="0 0 48 48" aria-hidden="true"><path d="M17 43 8 30c-2-3 1-6 4-4l5 4V9c0-4 6-4 6 0v13l1-3c1-3 6-2 6 1l1-1c2-2 6-1 6 2l1 0c2-1 5 0 5 3v9c0 6-4 11-10 11z" fill="#fff" stroke="#141414" stroke-width="3" stroke-linejoin="round"/></svg>`);
const hand = tm.querySelector(".hand"), flag = tm.querySelector(".flag"), chips = [...tm.querySelectorAll(".pal")], dots = [...tm.querySelectorAll(".spot")];
let spotNow = "", guide = 0;
function meet() {
  const w = tm.clientWidth / RW, h = tm.clientHeight / RH, time = (p, s) => Math.max(2, Math.round(Math.hypot(p.x - s[1], p.y - s[2]) * 0.085 + 2));
  const all = spots.map((s) => { const t = pals.map((p) => time(p, s)); return { s, t, score: Math.max(...t) * 0.65 + (t.reduce((a, b) => a + b) / t.length) * 0.35 }; }), best = all.reduce((a, b) => (b.score < a.score ? b : a)), [name, x, y] = best.s, top = Math.max(...best.t);
  chips.forEach((c, i) => { c.style.transform = `translate(${pals[i].x * w}px, ${pals[i].y * h}px)`; }); flag.style.transform = `translate(${x * w}px, ${y * h}px)`; hand.style.transform = chips[guide]?.style.transform; if (name !== spotNow) { spotNow = name; flag.classList.remove("jump"); void flag.offsetWidth; flag.classList.add("jump"); } dots.forEach((d, i) => d.classList.toggle("best", spots[i] === best.s));
  const bend = pals.map((p) => `M${p.x} ${p.y}Q${(p.x + x) / 2 - (y - p.y) * 0.16} ${(p.y + y) / 2 + (x - p.x) * 0.16} ${x} ${y}`).join("");
  $("#ways").innerHTML = `<path d="${bend}" stroke="#fff" stroke-width="13"/><path d="${bend}" stroke="#ffd21f" stroke-width="8"/><path class="run" d="${bend}" stroke="#141414" stroke-width="3"/>`;
  $("#trips").innerHTML = `<li class="place">${name}<small>Nobody travels longer than ${top} minutes</small></li>` + pals.map((p, i) => `<li><span>${p.name}</span><i><b style="width:${(best.t[i] / top) * 100}%"></b></i><span>${best.t[i]} min</span></li>`).join("");
}
const keep = (p) => { p.x = Math.min(RW - 45, Math.max(45, p.x)); p.y = Math.min(RH - 30, Math.max(30, p.y)); meet(); };
chips.forEach((c, i) => {
  c.onpointerdown = (e) => { rest(); c.setPointerCapture(e.pointerId); c.onpointermove = (m) => { const b = tm.getBoundingClientRect(); pals[i].x = ((m.clientX - b.left) / b.width) * RW; pals[i].y = ((m.clientY - b.top) / b.height) * RH; keep(pals[i]); }; };
  c.onpointerup = c.onpointercancel = () => { c.onpointermove = null; };
  c.onkeydown = (e) => { const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (d) { rest(); e.preventDefault(); pals[i].x += d[0]; pals[i].y += d[1]; keep(pals[i]); } };
});
new ResizeObserver(meet).observe(tm);
// A hand shows how it works: it takes a friend somewhere else, and the place moves along. It stops as soon as you try it yourself.
let showing = 0, touched = false; const tour = [[0, 500, 420], [1, 330, 60], [2, 110, 300], [0, 90, 60], [1, 520, 90], [2, 250, 470]]; let stop = 0;
function lead() {
  const [i, x, y] = tour[stop++ % tour.length], p = pals[i], from = [p.x, p.y], t0 = performance.now(); guide = i;
  const go = (t) => { const k = clamp((t - t0 - 500) / 1900), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; p.x = from[0] + (x - from[0]) * e; p.y = from[1] + (y - from[1]) * e; keep(p); showing = k < 1 ? requestAnimationFrame(go) : setTimeout(() => { showing = requestAnimationFrame(lead); }, 1100); }; showing = requestAnimationFrame(go);
}
function rest() { touched = true; pause(); } const pause = () => { cancelAnimationFrame(showing); clearTimeout(showing); showing = 0; tm.classList.remove("auto"); };
if (!calm) during(tm, () => { if (!touched && !showing) { tm.classList.add("auto"); lead(); } }, pause, 0.45);

// Two cards slide in from the sides, and a voice types what it hears.
scrub((H) => { const e = $(".pair"); e.style.setProperty("--slide", clamp((top(e) - H * 0.42) / (H * 0.6)) ** 1.4); });
scrub((H) => { const e = $(".home"); e.style.setProperty("--up", clamp((top(e) - H * 0.3) / (H * 0.7))); });
[...$(".apps").children].forEach((e, i) => e.style.setProperty("--n", i));
if (!calm) {
  const out = $("#spoken"), heardList = ["botika duol sa Lahug", "asa ang pinakaduol nga ATM", "a room for two near school", "take me to Ayala"]; let n = 0, i = 0, t = 0;
  const tell = () => { const w = heardList[n].split(" "); i++; out.textContent = w.slice(0, i).join(" "); if (i < w.length) t = setTimeout(tell, 230); else { i = 0; n = (n + 1) % heardList.length; t = setTimeout(tell, 2300); } };
  during(out.parentElement, () => { clearTimeout(t); tell(); }, () => clearTimeout(t));
}

// The end: signs fall from the sky and pile up.
const rain = [["eat", "₱85"], ["stay", "₱2.8k"], ["work", "₱700"], ["spot", "Plaza"], ["event", "Free"], ["service", "₱350"], ["eat", "₱180"], ["stay", "₱4.2k"], ["logo"], ["work", "₱18k"], ["spot", "Museum"], ["eat", "₱95"], ["service", "₱500"], ["event", "₱150"], ["logo"], ["stay", "₱3.5k"], ["work", "₱650"], ["eat", "₱120"], ["spot", "Market"], ["logo"]];
const luck = (n) => { const x = Math.sin(n * 91.7 + 4.1) * 43758.5; return x - Math.floor(x); }, across = innerWidth < 821 ? 5 : 10;
$("#pile").innerHTML = rain.map(([k, t], i) => { const row = Math.floor(i / across), x = ((i % across) + 0.5 + (row % 2 ? 0.35 : 0) + (luck(i) - 0.5) * 0.3) / (across + 0.3) * 100, st = `left:${x - 5}%;bottom:${row * (across === 5 ? 46 : 58) + luck(i + 40) * 14 - 6}px;--r:${(luck(i + 9) - 0.5) * 44}deg;--spin:${(luck(i + 3) - 0.5) * 300}deg;--d:${row * 0.34 + luck(i + 20) * 0.55}s`; return k === "logo" ? `<img src="art/icon.svg" alt="" style="${st}">` : `<b style="${st}">${icon(k)}${t}</b>`; }).join("");
const bye = $(".last h2"); [...bye.children].forEach((e, i) => e.style.setProperty("--n", i)); arrive(bye, () => { seen(bye); seen($("#pile")); }, 0.4);

/* ---- 5. The posting tutorial ---- */
const top_ = `<div class="s-top"><img src="art/logo.svg" alt="" width="92"><span>LM</span></div>`;
const f = (label, text, more = "") => `<div class="f ${more}">${label}<span data-type="${text}"></span></div>`;
const btn = (t, hit) => `<div class="s-btn${hit ? " hit" : ""}">${t}</div>`;
const kindsList = [["Place to visit", "spot"], ["Food place", "eat"], ["Room or property", "stay"], ["Job", "work"], ["Service", "service"], ["Shop or business", "shop"], ["Event", "event"]];
const choose = (on) => `${top_}<div class="s-in"><h4>Post a listing</h4><div class="g">${kindsList.map(([k, i]) => `<i${k === on ? ' class="on hit"' : ""}>${icon(i)}${k}</i>`).join("")}</div></div>`;
const tags = (list, on) => `<div class="tags">${list.map((x) => `<i${on.includes(x) ? ' class="on"' : ""}>${x}</i>`).join("")}</div>`;
const streets = `<svg class="st" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h300v600H0z" fill="#f0f0ed"/><g stroke="#fff" stroke-width="10" fill="none"><path d="M-10 90L310 60M-10 190L310 170M-10 300L310 290M-10 420L310 440M-10 520L310 540M60-10L40 610M130-10L150 610M250-10L230 610"/></g><path d="M-10 250Q120 200 180 240T310 230" stroke="#ffd21f" stroke-width="13" fill="none"/></svg>`;
const pin = `<svg class="drop" viewBox="0 0 34 44"><path d="M17 43C6 28 2 23 2 16a15 15 0 0 1 30 0c0 7-4 12-15 27z" fill="#141414" stroke="#fff" stroke-width="2.5"/><circle cx="17" cy="16" r="5.5" fill="#ffd21f"/></svg>`;
// Photos in the tutorial are drawings: a room, a bathroom sink corner, a gate and a cafe counter.
const room1 = `<svg viewBox="0 0 140 98"><path d="M0 0h140v98H0z" fill="#ececea"/><path d="M0 72h140v26H0z" fill="#d6d6d3"/><path d="M14 12h38v34H14z" fill="#fff"/><path d="M33 12v34M14 29h38" stroke="#d6d6d3" stroke-width="2.5"/><path d="M58 56h70v24H58z" fill="#fff"/><path d="M58 64h70v16H58z" fill="#141414"/><path d="M62 48h22v12H62z" fill="#ffd21f"/></svg>`, room2 = `<svg viewBox="0 0 140 98"><path d="M0 0h140v98H0z" fill="#f6f6f4"/><path d="M0 76h140v22H0z" fill="#d6d6d3"/><path d="M20 44h64v6H20zM26 50h5v28h-5zM74 50h5v28h-5z" fill="#8a8a88"/><path d="M36 22h30v22H36z" fill="#141414"/><path d="M98 34h28v44H98z" fill="#ffd21f"/></svg>`, room3 = `<svg viewBox="0 0 140 98"><path d="M0 0h140v98H0z" fill="#ececea"/><path d="M0 82h140v16H0z" fill="#cfcfcc"/><path d="M32 36h76v48H32z" fill="#fff"/><path d="M22 38l48-24 48 24z" fill="#141414"/><path d="M60 58h20v26H60z" fill="#ffd21f"/><path d="M40 48h13v13H40zM87 48h13v13H87z" fill="#b5b5b2"/></svg>`;
const shop1 = `<svg viewBox="0 0 140 98"><path d="M0 0h140v98H0z" fill="#ececea"/><path d="M0 62h140v36H0z" fill="#141414"/><path d="M20 38h20v24H20zM48 44h16v18H48z" fill="#fff"/><path d="M84 20h40v42H84z" fill="#ffd21f"/><path d="M92 28h24v12H92z" fill="#fff"/></svg>`;
const pics = (list) => `${top_}<div class="s-in"><h4>Photos</h4><div class="pics">${list.map((x) => `<i>${x}</i>`).join("")}<i class="plus">Add photo</i></div><small>Up to 8. Real photos of the actual place get more messages.</small></div>`;
const where = (hide) => `${top_}<div class="s-in"><h4>Where is it?</h4><div class="mini" id="mini">${streets}<i class="zone" hidden></i>${pin}</div>${hide ? `<label class="tick"><input type="checkbox" id="hide" checked>Hide the exact spot. People see a point within about 200 m, and you share the address in chat.</label>` : ""}<small>Try it: drag the pin.</small></div>`;
const posted = (k, name, line, price) => `<div class="s-map">${streets}<div class="s-sky">Your listing is on the map</div><div class="s-pin">${price}</div><div class="s-card">${icon(k)}<div><b>${name}</b><span>${line}</span></div></div></div>`;
const account = `${top_.replace("<span>LM</span>", "")}<div class="s-in"><h4>Create your account</h4>${f("Your name", "Liza Mendoza")}${f("Email", "liza@email.com")}<div class="f">Password<span>••••••••••••</span></div>${btn("Create account", true)}</div>`;
const guides = {
  room: { ready: ["The monthly rent and the deposit", "What the rent includes: water, Wi-Fi, electricity", "House rules, like curfew and visitors", "3 or more photos taken in daylight", "Permission to rent it out, if you are not the owner"],
    steps: [
      ["Create your free account", "Use your real name. People answer more when they know who they are talking to.", account],
      ["Press Post, then Room or property", "It works for a bed, a room, an apartment or a whole house.", choose("Room or property")],
      ["Write the title and the details", "Say who it suits, what is close by, and the house rules. Clear beats long.", `${top_}<div class="s-in">${f("Title", "Sunny room near school")}${f("Description", "Quiet room for one, own window. Gate closes at 11 pm. Jeepney stop is 2 minutes away.", "tall")}</div>`],
      ["Add the rent and the deposit", "Everyone sees the full cost at once, so nobody has to ask. When there are enough rooms nearby to compare, Dapit also shows if the price is fair.", `${top_}<div class="s-in">${f("Monthly rent (₱)", "3500")}${f("Deposit, in months", "1")}<div class="f">Included in the rent${tags(["Water", "Wi-Fi", "Electricity", "Laundry"], ["Water", "Wi-Fi"])}</div><div class="f">Open to${tags(["Anyone", "Women only", "Men only"], ["Anyone"])}</div></div>`],
      ["Add your photos", "Take them in daylight. Show the bed, the bathroom and the front gate.", pics([room1, room2, room3])],
      ["Put the pin on the map", "Drag it to your gate. Leave the box checked, and strangers see only a circle.", where(true)],
      ["Press Post listing", "That is it. It is on the map right away, and people with an alert that fits hear about it.", posted("stay", "Sunny room near school", "Room, open to anyone", "₱3.5k")],
      ["Answer, meet, and mark it taken", "Talk and set visits inside Dapit. When someone moves in, press Mark taken and it leaves the map.", `${top_}<div class="s-in"><p class="said">Hi! Is it still free? Can I visit on Saturday?</p><p class="said me">Yes! 3 pm is good.</p><p class="visit">Visit accepted, Saturday at 3 pm</p><div class="my">${icon("stay")}<div><b>Sunny room near school</b><span>On the map</span></div><i class="hit">Mark taken</i></div></div>`],
    ] },
  job: { ready: ["The pay, and if it is monthly, daily or hourly", "The schedule and the hours each week", "What the person will do every day", "What they need to know, or that you will teach them", "A photo of the real workplace"],
    steps: [
      ["Create your free account", "Use your real name. Applicants trust a person more than a logo.", account],
      ["Press Post, then Job", "Full-time, part-time, internships and one-time work are all welcome.", choose("Job")],
      ["Write the job title and the details", "Say what the person does each day, the schedule, and how to apply.", `${top_}<div class="s-in">${f("Job title", "Weekend barista")}${f("Company or employer", "Corner Cup")}${f("Description", "Make coffee and serve guests. Saturday and Sunday, 8 am to 5 pm. Send me a message to apply.", "tall")}</div>`],
      ["Add the pay", "It is required, so people can plan. With the hours, Dapit shows them what that is in a month.", `${top_}<div class="s-in">${f("Pay from (₱)", "650")}<div class="f">Paid${tags(["Every month", "Every day", "Every hour"], ["Every day"])}</div><div class="f">Job type${tags(["Full-time", "Part-time", "Internship"], ["Part-time"])}</div>${f("Hours a week", "16")}${f("Experience needed", "None, we will teach you")}</div>`],
      ["Add your photos", "Show where they will work and who they will work with.", pics([shop1, room2])],
      ["Put the pin on the map", "People look for work near home or school, so the right spot brings the right people.", where(false)],
      ["Press Post listing", "It is on the map right away, and people with an alert that fits hear about it.", posted("work", "Weekend barista", "Part-time at Corner Cup", "₱650")],
      ["Talk, interview, and mark it filled", "Set the interview inside Dapit. When you have found someone, press Mark filled.", `${top_}<div class="s-in"><p class="said">Good day! I would like to apply. I am free on weekends.</p><p class="said me">Can you come by on Friday?</p><p class="visit">Interview accepted, Friday at 10 am</p><div class="my">${icon("work")}<div><b>Weekend barista</b><span>On the map</span></div><i class="hit">Mark filled</i></div></div>`],
    ] },
};
const never = { room: ["Rooms that do not exist, or photos from someone else", "Asking for a reservation fee before a visit", "The same room posted many times"], job: ["Asking applicants to pay for anything: forms, training or uniforms", "Jobs that do not exist, or hide what the work is", "The same job posted many times"] };
let kind = "room", at = 0, typing;
const li = (list) => list.map((x) => `<li>${x}</li>`).join("");
function show(focus) {
  const g = guides[kind];
  $("#steps").innerHTML = g.steps.map(([t, d], i) => `<li><button type="button" data-i="${i}"${i === at ? ' aria-current="step"' : i < at ? ' class="done"' : ""}><b>${i + 1}</b><span><strong>${t}</strong><span class="more"><span>${d}</span></span></span></button></li>`).join("");
  $$("#steps button").forEach((b) => { b.onclick = () => { hold(); at = +b.dataset.i; show(true); }; });
  $("#ready").innerHTML = li(g.ready); $("#never").innerHTML = li(never[kind]);
  $("#where").textContent = `Step ${at + 1} of ${g.steps.length}`; $("#back").disabled = at === 0; $("#next").textContent = at === g.steps.length - 1 ? "Start again" : "Next step";
  $("#screen").innerHTML = g.steps[at][2];
  if (focus) $(`#steps [data-i="${at}"]`)?.focus({ preventScroll: true });
  fill(); dragPin();
}
// Types the example text into the phone, one field after the other.
function fill() {
  clearTimeout(typing);
  const fields = $$("#screen [data-type]");
  if (calm) return fields.forEach((x) => { x.textContent = x.dataset.type; });
  let i = 0, n = 0;
  const key = () => {
    const x = fields[i]; if (!x) return;
    x.parentElement.classList.add("typing"); x.textContent = x.dataset.type.slice(0, ++n);
    if (n >= x.dataset.type.length) { x.parentElement.classList.remove("typing"); i++; n = 0; typing = setTimeout(key, 260); } else typing = setTimeout(key, 30);
  };
  typing = setTimeout(key, 450);
}
function dragPin() {
  const m = $("#mini"); if (!m) return;
  const p = m.querySelector(".drop"), z = m.querySelector(".zone"), box = $("#hide"); let x = 0.45, y = 0.55, off = [22, -16];
  const put = () => { const w = m.clientWidth, h = m.clientHeight; p.style.transform = `translate(${x * w}px, ${y * h}px)`; z.style.transform = `translate(${x * w + off[0]}px, ${y * h + off[1]}px)`; z.hidden = !box?.checked; };
  const move = (e) => { const r = m.getBoundingClientRect(); x = Math.min(0.94, Math.max(0.06, (e.clientX - r.left) / r.width)); y = Math.min(0.98, Math.max(0.18, (e.clientY - r.top) / r.height)); put(); };
  m.onpointerdown = (e) => { m.setPointerCapture(e.pointerId); move(e); m.onpointermove = move; }; m.onpointerup = m.onpointercancel = () => { m.onpointermove = null; };
  if (box) box.onchange = put; put();
}
$$(".pick button").forEach((b) => { b.onclick = () => { hold(); kind = b.dataset.kind; at = 0; $$(".pick button").forEach((x) => x.setAttribute("aria-pressed", x === b)); show(); }; });
$("#next").onclick = () => { hold(); at = (at + 1) % guides[kind].steps.length; show(); }; $("#back").onclick = () => { hold(); at = Math.max(0, at - 1); show(); };
show();
// The tutorial plays by itself, one step every few seconds, until you press something.
let held = calm, turnPage = 0;
function hold() { held = true; clearInterval(turnPage); $(".tour").classList.remove("playing"); }
const wake = () => { if (held) return; clearInterval(turnPage); $(".tour").classList.add("playing"); turnPage = setInterval(() => { at = (at + 1) % guides[kind].steps.length; show(); }, 5200); }, nap = () => { clearInterval(turnPage); $(".tour").classList.remove("playing"); };
during($(".phone"), wake, nap, 0.5); $("#screen").addEventListener("pointerdown", () => hold());
scrub((H) => { const e = $(".phoneside"); e.style.setProperty("--tilt", clamp((top(e) - H * 0.18) / (H * 0.75))); });

frame();
}
