const stampP = (id, text, w = 420, h = 130, col = C.stamp) =>
  `<g id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10" fill="${C.paper}" stroke="${col}" stroke-width="10"/>${tx(0, h * 0.18, h * 0.5, text, col)}</g>`;
// ---------- scenes: one chart (runs per wicket by decade) ----------
const SAND = "#E9C98F", TEAL = "#2F6F6A", RUST = "#C2522B";
const tag = () => `<g id="__ID__tag">${board(330, 282, 420, 78, C.ink, C.ink)}${tx(540, 342, 54, "STAT WARS", C.gold)}</g>`;
const bigCard = (id, x, y, top, bot, col) => `<g id="${id}" transform="translate(${x} ${y})">${board(0, 0, 400, 520, C.paper, C.kraftD)}${tx(200, 290, 250, top, col)}${tw(200, 400, 44, bot, C.ink)}${tape(135, -14, 130, -4)}</g>`;

// A 0-4.2 hook
put("sA", svg(tag().replace("__ID__", "a") + bigCard("cardL", 70, 560, "50", "IN THE 1950s", TEAL) + bigCard("cardR", 610, 560, "50", "IN THE 2020s", RUST) +
  `<g id="neq">${tx(540, 860, 190, "&ne;", C.ink)}</g>`, SAND));

// B 4.2-9.0 yardstick
(() => {
  let st = "";
  [-90, 0, 90].forEach((dx) => (st += `<rect x="${540 + dx - 22}" y="520" width="44" height="420" rx="8" fill="${C.paper}" stroke="${C.ink}" stroke-width="6"/>`));
  st += `<rect x="${540 - 150 / 1}" y="498" width="130" height="20" rx="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/><rect x="${540 + 20}" y="498" width="130" height="20" rx="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/>`;
  put("sB", svg(tag().replace("__ID__", "b") + `<g id="stumps" class="cut">${st}</g>` +
    `<g id="yq">${board(130, 1010, 820, 200, C.paper, C.kraftD)}${tx(540, 1100, 76, "RUNS PER WICKET", C.ink)}${tw(540, 1170, 40, "what one wicket costs the batters", C.ink)}${tape(450, 996, 140)}</g>` +
    `<g id="qm">${tx(780, 760, 300, "?", RUST)}</g>`, SAND));
})();

// C 9.0-30.1 the chart
(() => {
  const base = 1070, k = 15.5;
  const bars = [["b50", 130, 28.6, TEAL, "1950s", "28.6"], ["b00", 410, 34.18, RUST, "2000s", "34.2"], ["b20", 690, 30.62, "#D9962B", "2020s", "30.6"]];
  let s = `<rect x="90" y="${base}" width="860" height="10" fill="${C.ink}"/>`;
  bars.forEach(([id, x, v, col, lab, txt]) => {
    const h = Math.round(v * k);
    s += `<g id="${id}"><g class="cut"><polygon points="${torn(x, base - h, 240, h, 6, 60)}" fill="${col}"/></g>${tx(x + 120, base - h - 24, 80, txt, C.ink)}</g>`;
    s += `<g id="${id}l">${tx(x + 120, base + 62, 54, lab, C.ink)}</g>`;
  });
  s += `<g id="src">${tw(540, 1190, 29, "Statsguru &middot; all Tests &middot; runs per wicket", C.ink)}${tw(540, 1224, 27, "1950-59, 2000-09, 2020 to Dec 2026", C.ink)}</g>`;
  s += `<g id="ov1">${board(110, 296, 860, 100, C.paper, C.kraftD)}${tx(540, 375, 66, "50 THEN &asymp; <tspan fill=\"${RUST}\">60</tspan> IN THE 2000s", C.ink)}</g>`;
  s += `<g id="ov2">${board(110, 296, 860, 100, C.paper, C.kraftD)}${tx(540, 375, 66, "50 IN 2000s &asymp; <tspan fill=\"${RUST}\">45</tspan> TODAY", C.ink)}</g>`;
  s += `<g id="ov3" transform="translate(540 640) rotate(-6)">${stampP("stampM", "MISSING: ITS ERA", 760, 150)}</g>`;
  s += `<g id="hl1"><rect x="124" y="${base - Math.round(28.6 * k) - 6}" width="252" height="${Math.round(28.6 * k) + 12}" fill="none" stroke="${C.gold}" stroke-width="12"/></g>`;
  s += `<g id="hl2"><rect x="404" y="${base - Math.round(34.18 * k) - 6}" width="252" height="${Math.round(34.18 * k) + 12}" fill="none" stroke="${C.gold}" stroke-width="12"/></g>`;
  s += `<g id="hl3"><rect x="684" y="${base - Math.round(30.62 * k) - 6}" width="252" height="${Math.round(30.62 * k) + 12}" fill="none" stroke="${C.gold}" stroke-width="12"/></g>`;
  put("sC", svg(tag().replace("__ID__", "c") + s, SAND));
})();

// D 30.1-33 question
put("sD", svg(tag().replace("__ID__", "d") + `<g id="qc">${board(100, 560, 880, 560, C.paper, C.kraftD)}${tape(470, 546, 140)}${tx(540, 740, 130, "PICK THE", C.ink)}${tx(540, 900, 130, "<tspan fill=\"${RUST}\">2020s</tspan> KING", C.ink)}${tw(540, 1040, 40, "drop your pick below", C.ink)}</g>`, SAND));
