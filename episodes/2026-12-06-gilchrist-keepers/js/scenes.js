// ---------- Before and After Gilchrist: scenes ----------
const CREAMBG = "#E9E1CC", SKYB = "#BFD9E6", SAGE = "#DDE6D0", SAND = "#EBD9C4";
// ESPNcricinfo Test keeper batting averages by decade; Gilchrist career
const COLS = [
  { k: "80s", lab: "1980s", v: 23.63, col: "#B5523B", tc: C.paper },
  { k: "90s", lab: "1990s", v: 27.28, col: "#D9822B", tc: C.ink },
  { k: "gil", lab: "GILCHRIST", v: 47.6, col: C.gold, tc: C.ink },
  { k: "00s", lab: "2000s", v: 31.81, col: "#2F5DA8", tc: C.paper },
  { k: "10s", lab: "2010s", v: 34.35, col: "#2E7D32", tc: C.paper },
];
const BASE = 1050, SCL = 12, BW = 140;
const cx = (i) => 130 + 190 * i;
const hh = (i) => Math.round(COLS[i].v * SCL);
// chart columns: only those in `show`; ids = p + "c"/"v"/"l" + index
const chart = (p, show) =>
  `<rect x="60" y="${BASE}" width="900" height="12" fill="${C.ink}"/>` +
  show.map((i) => {
    const c = COLS[i], h = hh(i), x = cx(i) - BW / 2;
    return `<g id="${p}c${i}"><g class="cut"><rect x="${x}" y="${BASE - h}" width="${BW}" height="${h}" fill="${c.col}"/></g></g>` +
      `<g id="${p}v${i}">${tx(cx(i), BASE - h - 18, 58, c.v.toFixed(2), C.ink)}</g>` +
      `<g id="${p}l${i}">${tx(cx(i), BASE + 62, i === 2 ? 40 : 52, c.lab, C.ink)}</g>`;
  }).join("");
const head = (id, l1) => `<g id="${id}">${card(60, 285, 900, 110)}${tx(510, 366, 66, l1, C.ink)}</g>`;
const src = (id) => `<g id="${id}">${tagChip(60, 1170, "ESPNCRICINFO · TEST KEEPERS")}</g>`;
const bubbleCard = (id, x, y, w, h, big, small) => `<g id="${id}">${card(x, y, w, h)}${tx(x + w / 2, y + h * 0.58, 78, big, C.stamp)}${tw(x + w / 2, y + h - 22, 26, small, C.ink)}</g>`;

// A: hook, the 1980s bar
put("sA", svg(flat(CREAMBG) + head("aH", "TEST KEEPERS: BATTING AVG") + `<g id="aS">${tagChip(60, 410, "STAT WARS")}</g>` + chart("a", [0]) + src("aT"), CREAMBG));
// B: the 1990s
put("sB", svg(flat(SAGE) + head("bH", "TEST KEEPERS: BATTING AVG") + chart("b", [0, 1]) + src("bT"), SAGE));
// C: Gilchrist
put("sC", svg(flat(SAND) + head("cH", "TEST KEEPERS: BATTING AVG") + chart("c", [0, 1, 2]) + bubbleCard("cK1", 610, 450, 350, 150, "80+", "RUNS PER 100 BALLS") + bubbleCard("cK2", 610, 640, 350, 150, "17", "TEST HUNDREDS") + src("cT"), SAND));
// D: couldn't bat
const bat = `<g class="cut" transform="translate(800 820) rotate(28)"><rect x="-14" y="-250" width="28" height="190" rx="12" fill="${C.wood}"/><rect x="-62" y="-60" width="124" height="330" rx="26" fill="${C.kraft}"/></g>`;
put("sD", svg(flat(SKYB) + cloud(200, 560, 0.7) + cloud(900, 520, 0.55) + head("dH", "THE KEEPER WHO CAN'T BAT") +
  `<g id="dP">${at(420, 760, 1.0, guy("dK", { ...K.GEN, m: "flat" }))}</g>` +
  `<g id="dB">${bat}<path d="M690 700 L910 960 M910 700 L690 960" stroke="${C.stamp}" stroke-width="30" stroke-linecap="round"/></g>` +
  `<g id="dS" transform="rotate(-8 540 1100)">${card(190, 1010, 700, 130, C.paper, 10)}<rect x="205" y="1025" width="670" height="100" fill="none" stroke="${C.stamp}" stroke-width="8"/>${tx(540, 1108, 84, "HARD TO PICK", C.stamp)}</g>`, SKYB));
// E: the 2000s and 2010s
put("sE", svg(flat(CREAMBG) + head("eH", "TEST KEEPERS: BATTING AVG") + chart("e", [0, 1, 2, 3, 4]) + src("eT"), CREAMBG));
// F: shift
const lineY = BASE - hh(4);
put("sF", svg(flat(SAGE) + head("fH", "TEST KEEPERS: BATTING AVG") + chart("f", [0, 1, 2, 3, 4]) +
  `<g id="fL"><line x1="60" y1="${lineY}" x2="960" y2="${lineY}" stroke="${C.stamp}" stroke-width="8" stroke-dasharray="26 16"/></g>` +
  `<g id="fG">${card(610, 450, 350, 120)}${tx(785, 530, 50, "47.6 vs 34.4", C.stamp)}</g>` + src("fT"), SAGE));
// G: question
put("sG", svg(flat(SAND) + cloud(180, 520, 0.6) + cloud(900, 600, 0.5) + head("gH", "BEST KEEPER-BATTER EVER?") +
  `<g id="gP">${at(540, 780, 1.05, guy("gK", { ...K.AUS, m: "smile" }))}</g>` +
  `<g id="gQ">${card(330, 1040, 420, 150, C.gold)}${tx(540, 1150, 130, "?", C.ink)}</g>`, SAND));
