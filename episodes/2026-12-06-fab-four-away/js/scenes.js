// ---------- The Fab Four, Away From Home: scenes ----------
const CREAMBG = "#E9E1CC", SKYB = "#BFD9E6", SAGE = "#DDE6D0", SAND = "#EBD9C4";
// player kits (K from kit.js)
const P = {
  K: { ...K.IND, beard: true, hair: "#1B1B1B" },
  S: { ...K.AUS, hair: "#8A5A33" },
  R: { ...K.ENG, hair: "#B8683A", stubble: true },
  W: { ...K.NZ, hair: "#6B4A2B", stubble: true },
};
const NAME = { K: "KOHLI", S: "SMITH", R: "ROOT", W: "WILLIAMSON" };
// Statsguru, Dec 2026: [career, away (excludes neutral venues)]
const AVG = { S: [55.29, 53.02], W: [54.06, 40.95], R: [50.45, 46.52], K: [46.85, 41.51] };
const BARC = { S: "#E3B23C", W: "#1B1B1B", R: "#B5523B", K: "#2F5DA8" };
const BARTX = { S: C.ink, W: C.paper, R: C.paper, K: C.paper };
const X0 = 380, SC = 9.2, ROW0 = 470, ROWH = 170;
const bw = (v) => Math.round(v * SC);
const nm = (cx, y, str) => tagChip(cx - (str.length * 22 + 36) / 2, y, str);
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;
const dataTags = (id, y, both) =>
  `<g id="${id}a">${tagChip(302, y, "STATSGURU · DEC 2026")}</g>` + (both ? `<g id="${id}b">${tagChip(192, y + 64, "AWAY = EXCLUDES NEUTRAL VENUES")}</g>` : "");

// one chart row: name plate + bar + value (value "w" is the away value, hidden until the shrink)
const row = (p, k, slot, extra = "") => {
  const top = ROW0 + slot * ROWH, w0 = bw(AVG[k][0]), w1 = bw(AVG[k][1]);
  return `<g id="${p}r${k}"><g id="${p}p${k}"><g class="cut"><rect x="60" y="${top}" width="300" height="130" rx="14" fill="${C.paper}"/><rect x="60" y="${top}" width="22" height="130" rx="6" fill="${BARC[k]}"/></g>${tx(104, top + 86, 54, NAME[k], C.ink, "start")}</g>` +
    `<g class="cut"><rect id="${p}b${k}" x="${X0}" y="${top}" width="${w0}" height="130" rx="10" fill="${BARC[k]}"/></g>` +
    `<g id="${p}v${k}">${tx(X0 + w0 - 24, top + 90, 76, AVG[k][0].toFixed(1), BARTX[k], "end")}</g>` +
    `<g id="${p}w${k}" opacity="0">${tx(X0 + w1 - 24, top + 90, 76, AVG[k][1].toFixed(1), BARTX[k], "end")}</g>${extra}</g>`;
};

// ---------- hook / loop frame ----------
const hookSet = (full) => {
  let s = flat(SKYB) + cloud(210, 560, 0.7) + cloud(880, 520, 0.55) + grass(1000);
  if (!full) return svg(s, SKYB);
  const slots = [172, 397, 622, 847], order = ["K", "S", "R", "W"];
  order.forEach((k, i) => {
    s += `<g id="hk${k}">${at(slots[i], 940, 0.4, guy("a" + k, { ...P[k], m: "smile" }))}${nm(slots[i], 1125, NAME[k])}</g>`;
  });
  s += `<g id="hkC">${[1, 2, 3, 4].map((n, i) => `<g class="rc">${chip(slots[i], 800, n, 34)}</g>`).join("")}</g>`;
  s += hookBoard("hkB", "AWAY ONLY.", "NEW ORDER.", 285, 300);
  s += dataTags("hkD", 615, true);
  return svg(s, SKYB);
};
put("sA", hookSet(true));
put("sX", hookSet(false));

// 1: career averages
put("sB", svg(flat(CREAMBG) + beatTag("bTg", 1, "CAREER AVERAGE") + ["S", "W", "R", "K"].map((k, i) => row("b", k, i)).join("") + `<g id="bD">${tagChip(302, 1135, "STATSGURU · DEC 2026")}</g>`, CREAMBG));

// 2: remove every home Test
const house = `<g class="cut"><polygon points="-190,-20 0,-190 190,-20" fill="${C.brick}"/><rect x="-150" y="-20" width="300" height="230" fill="${C.paper}"/><rect x="-40" y="70" width="80" height="140" rx="8" fill="${C.kraftD}"/><rect x="-120" y="20" width="60" height="60" fill="${C.sky}"/><rect x="60" y="20" width="60" height="60" fill="${C.sky}"/></g>`;
put("sC", svg(flat(SKYB) + grass(1020) + beatTag("cTg", 2, "REMOVE HOME") +
  `<g id="cHome"><g transform="translate(540 700)">${house}</g><g class="cut"><rect x="260" y="940" width="560" height="130" rx="14" fill="${C.kraft}"/></g>${tx(540, 1035, 100, "HOME TESTS", C.ink)}</g>` +
  `<path id="cX" d="M250 520 L830 1100 M830 520 L250 1100" fill="none" stroke="${C.stamp}" stroke-width="30" stroke-linecap="round"/>` +
  `<g id="cD">${tagChip(192, 1135, "AWAY = EXCLUDES NEUTRAL VENUES")}</g>`, SKYB));

// 3: away only. Same rows as the career chart; Williamson is hidden behind a "?" card
const hide = `<g id="dQ"><g class="cut"><rect x="${X0}" y="${ROW0 + ROWH}" width="520" height="130" rx="10" fill="#EDE7D3"/></g>${tx(X0 + 260, ROW0 + ROWH + 104, 100, "?", C.stamp)}</g>`;
put("sD", svg(flat(SAGE) + beatTag("dTg", 3, "AWAY ONLY") + ["S", "W", "R", "K"].map((k, i) => row("d", k, i, k === "W" ? hide : "")).join("") + `<g id="dD">${tagChip(192, 1135, "AWAY = EXCLUDES NEUTRAL VENUES")}</g>`, SAGE));

// 4: Williamson, home vs away
const bigCard = (id, y, lab, val, col) => `<g id="${id}">${card(540, y, 400, 220)}${tw(740, y + 62, 38, lab, C.ink)}${tx(740, y + 182, 138, val, col)}</g>`;
const arrowTo = `<path id="eAr" d="M170 1095 L330 1095" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><polygon id="eAh" points="350,1095 318,1070 318,1120" fill="${C.ink}"/>`;
put("sE", svg(flat(SAND) + beatTag("eTg", 4, "THE FALL") +
  at(290, 790, 0.46, guy("eW", { ...P.W, m: "flat" })) +
  bigCard("eH", 450, "HOME", "65.8", C.pak) + bigCard("eA", 720, "AWAY", "41.0", C.stamp) +
  `<g id="eR1">${chip(110, 1095, 2, 46)}</g>` + arrowTo + `<g id="eR2">${chip(410, 1095, 4, 46)}</g>`, SAND));

// away podium
const PODIUM = [["S", 740], ["R", 820], ["K", 900], ["W", 980]];
const slotX = [172, 397, 622, 847];
let pod = flat(SKYB) + cloud(880, 560, 0.55) + grass(1120);
PODIUM.forEach(([k], i) => { pod += `<g id="fw${k}">${at(slotX[i], PODIUM[i][1] - 110, 0.36, guy("f" + k, { ...P[k], m: "smile" }))}</g>`; });
PODIUM.forEach(([k, top], i) => {
  pod += `<g id="fb${k}"><g class="cut"><rect x="${slotX[i] - 105}" y="${top}" width="210" height="${1120 - top}" fill="${C.kraft}"/><rect x="${slotX[i] - 105}" y="${top}" width="210" height="14" fill="${C.kraftD}"/></g>${chip(slotX[i], top + 56, i + 1, 34)}${tx(slotX[i], top + 124, 34, NAME[k], C.ink)}</g>`;
});
put("sF", svg(pod + `<g transform="translate(540 500) rotate(-5)"><g id="fSt">${stampP("fStp", "AWAY ORDER", 560, 140)}</g></g>`, SKYB));

// quiz
put("sQ", svg(flat(CREAMBG) + hookBoard("quH", "WHO TRAVELS", "BEST?", 285, 330) +
  quizCard("qc1", 140, 650, 800, 120, 1, "SMITH", 76) + quizCard("qc2", 140, 790, 800, 120, 2, "WILLIAMSON", 76) +
  quizCard("qc3", 140, 930, 800, 120, 3, "ROOT", 76) + quizCard("qc4", 140, 1070, 800, 120, 4, "KOHLI", 76), CREAMBG));
