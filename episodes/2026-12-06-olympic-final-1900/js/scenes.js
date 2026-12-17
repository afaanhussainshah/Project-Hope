// ---------- Cricket's Only Olympic Final: scenes ----------
const CREAMBG = "#E9E1CC", SKYB = "#BFD9E6", WOOD = "#C9A25E", WOODD = "#A67C44", MEDAL = "#E3B23C", MEDAL2 = "#F0CF70";
const WAND = { cap: "#E9E1CC", band: C.navy, btn: C.navy, shirt: "#F2ECDA", collar: "#DDD5C0", hair: "#6A4A2A" };
const FRNC = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", hair: "#3A2616" };

const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;
const teamCard = (id, x, y, w, l1, l2, col = C.ink, h = 170) =>
  `<g id="${id}">${card(x, y, w, h)}${tx(x + w / 2, y + h * 0.5, Math.round(h * 0.33), l1, col)}${tw(x + w / 2, y + h * 0.84, Math.round(h * 0.2), l2, "#3F3A2D")}</g>`;

// plain papercut medal: ribbon, disc, inner ring, year + word (no rings, no logos)
const medal = (p, cx, cy, r, l1, l2) =>
  `<g id="${p}M"><g transform="translate(${cx} ${cy})">` +
  `<g class="cut"><polygon points="${-r * 0.55},${-r * 1.9} ${-r * 0.05},${-r * 1.9} ${r * 0.28},${-r * 0.5} ${-r * 0.4},${-r * 0.5}" fill="${C.navy}"/><polygon points="${r * 0.05},${-r * 1.9} ${r * 0.55},${-r * 1.9} ${r * 0.4},${-r * 0.5} ${-r * 0.28},${-r * 0.5}" fill="${C.stamp}"/>` +
  `<circle r="${r}" fill="${MEDAL}" stroke="${C.ink}" stroke-width="9"/></g>` +
  `<circle r="${r * 0.82}" fill="${MEDAL2}" stroke="${C.ink}" stroke-width="5"/>` +
  tx(0, r * 0.14, r * 0.58, l1, C.ink) + tx(0, r * 0.58, r * 0.2, l2, C.ink) +
  `</g></g>`;
const tw2 = (p, n, cx, cy, r) => {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.4, d = r * (1.15 + (i % 2) * 0.18);
    s += star4(p + "Tw", Math.round(cx + Math.cos(a) * d), Math.round(cy + Math.sin(a) * d * 0.9), 20 + (i % 3) * 8, "#fff");
  }
  return s;
};

// ---------- hook / loop frame ----------
const hookSet = (p, withBoard) => {
  let s = flat(CREAMBG) + `<g class="cut"><circle cx="540" cy="860" r="340" fill="#D9CCA6"/></g>` + medal(p, 540, 850, 190, "1900", "FINAL") + tw2(p, 6, 540, 850, 190);
  if (withBoard) {
    s += `<g id="${p}A">${teamCard(p + "A1", 90, 1060, 400, "BRITISH", "WANDERERS", C.ink, 130)}</g><g id="${p}B">${teamCard(p + "B1", 590, 1060, 400, "“FRENCH”", "FRANCE", C.ink, 130)}</g>`;
    s += `<g transform="translate(790 1050) rotate(-9)"><g id="${p}St">${stampP(p + "Stp", "BRITISH TOO", 400, 110)}</g></g>`;
    s += hookBoard("hkB", "1 OLYMPIC", "FINAL. EVER.", 285, 300);
  }
  return s;
};
put("sA", svg(hookSet("hk", true), CREAMBG));
put("sX", svg(flat(CREAMBG) + `<g class="cut"><circle cx="540" cy="860" r="340" fill="#D9CCA6"/></g>` + `<circle cx="540" cy="850" r="190" fill="${MEDAL}" stroke="${C.ink}" stroke-width="9"/><circle cx="540" cy="850" r="156" fill="${MEDAL2}" stroke="${C.ink}" stroke-width="5"/>`, CREAMBG));

// ---------- B: Paris 1900, only two teams ----------
const eiffel = (x, y, s) =>
  at(x, y, s, `<g class="cut"><polygon points="-230,0 -150,0 -20,-380 20,-380 150,0 230,0 60,-640 -60,-640" fill="#6B5B45"/></g>` +
    `<rect x="-190" y="-360" width="380" height="26" fill="#8A7658"/><rect x="-120" y="-540" width="240" height="22" fill="#8A7658"/>` +
    `<polygon points="-40,-640 40,-640 6,-820 -6,-820" fill="#6B5B45"/><polygon points="-100,0 100,0 40,-300 -40,-300" fill="${SKYB}"/>`);
const slotRow = (cls) => {
  let s = "";
  for (let i = 0; i < 5; i++) {
    const x = 105 + i * 185, full = i < 2;
    s += `<g class="${cls}">${full ? card(x, 1040, 170, 200, C.paper) + chip(x + 85, 1100, i + 1, 40) + tw(x + 85, 1200, 34, "TEAM", C.ink)
      : `<rect x="${x}" y="1040" width="170" height="200" rx="18" fill="none" stroke="#8D8672" stroke-width="6" stroke-dasharray="14 12"/>` + tx(x + 85, 1170, 90, "?", "#8D8672")}</g>`;
  }
  return s;
};
put("sB", svg(flat(SKYB) + cloud(190, 520, 0.8) + cloud(880, 600, 0.7) + grass(1000, 920) + `<g id="pbT">${eiffel(540, 1000, 0.62)}</g>` +
  `<g id="pbCard">${card(150, 420, 780, 150)}${tx(540, 530, 100, "PARIS · 1900", C.ink)}</g>` +
  `<g id="pbSl">${slotRow("pbS")}</g>` + beatTag("pbTag", 1, "ONLY 2 TEAMS"), SKYB));

// ---------- C: Wanderers vs "French" side ----------
put("sC", svg(flat(SKYB) + cloud(180, 560, 0.7) + cloud(900, 500, 0.8) + grass(980, 940) +
  `<g class="cut"><polygon points="300,980 780,980 1000,1250 80,1250" fill="${WOOD}"/></g>` +
  at(290, 740, 0.62, guy("wg", { ...WAND, m: "flat" })) + at(800, 740, 0.62, guy("fg", { ...FRNC, m: "flat" })) +
  `<g id="vsB"><circle cx="545" cy="820" r="68" fill="${C.stamp}" stroke="${C.ink}" stroke-width="7"/>${tx(545, 848, 78, "VS", C.paper)}</g>` +
  `<g id="wTc">${teamCard("wT", 60, 1030, 460, "DEVON & SOMERSET", "WANDERERS")}</g>` +
  `<g id="fTc">${teamCard("fT", 560, 1030, 460, "“FRANCE”", "MOSTLY BRITISH EXPATS")}</g>` +
  `<g transform="translate(800 560) rotate(-8)"><g id="bSt">${stampP("bStp", "BRITISH", 330, 100)}</g></g>` +
  beatTag("pcTag", 2, "THE MATCH-UP"), SKYB));

// ---------- D: velodrome ----------
const oval = (cx, cy, rx, ry, fill, ex = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${ex}/>`;
put("sD", svg(flat("#CFC7AE") + grass(1450, 470) +
  `<g class="cut">${oval(540, 700, 440, 290, WOODD)}</g>` + oval(540, 700, 400, 252, WOOD) + oval(540, 700, 330, 190, "#8E8A5C") + oval(540, 700, 300, 164, C.pitch) +
  `<rect x="400" y="678" width="280" height="44" fill="#D8C08A" stroke="${C.ink}" stroke-width="4"/>` +
  oval(540, 700, 365, 222, "none", `stroke="#fff" stroke-width="5" stroke-dasharray="24 20"`) +
  `<g id="vCy"><circle r="18" fill="${C.stamp}" stroke="${C.ink}" stroke-width="4"/><circle cx="0" cy="-24" r="11" fill="${C.ink}"/></g>` +
  `<g id="vTag">${card(150, 930, 780, 110)}${tx(540, 1010, 64, "VINCENNES, PARIS", C.ink)}</g>` +
  `<g id="vD1">${card(210, 1070, 300, 110)}${tx(360, 1150, 74, "DAY 1", C.ink)}</g><g id="vD2">${card(570, 1070, 300, 110)}${tx(720, 1150, 74, "DAY 2", C.ink)}</g>` +
  beatTag("pdTag", 3, "THE MATCH"), "#CFC7AE"));

// ---------- E: scoreboard ----------
put("sE", svg(flat("#143D30") + `<g class="cut"><rect x="70" y="330" width="940" height="870" rx="26" fill="#1F5A45"/></g>` +
  `<g id="e1">${card(120, 370, 840, 380)}${tx(540, 450, 60, "FRANCE · 2ND INNINGS", C.ink)}<g id="e26">${tx(540, 660, 220, "26", C.stamp)}</g>${tx(540, 725, 50, "ALL OUT", C.ink)}</g>` +
  `<g id="e2">${card(120, 780, 840, 380)}${tx(540, 860, 60, "WANDERERS WON BY", C.ink)}<g id="e158">${tx(540, 1070, 220, "158", C.blue)}</g>${tx(540, 1135, 50, "RUNS", C.ink)}</g>` +
  `<g transform="translate(850 650) rotate(-10)"><g id="eSt">${stampP("eStp", "OUT", 220, 90)}</g></g>` +
  beatTag("peTag", 3, "THE RESULT"), "#143D30"));

// ---------- F: 128 years ----------
const ticks = (() => { let s = ""; for (let i = 0; i <= 16; i++) { const x = 140 + i * 50; s += `<rect class="yT" x="${x - 3}" y="${i % 4 ? 906 : 886}" width="6" height="${i % 4 ? 28 : 68}" fill="${C.ink}"/>`; } return s; })();
put("sF", svg(flat(CREAMBG) +
  `<g id="fC">${card(240, 440, 600, 330)}${tx(540, 640, 190, "128", C.stamp)}${tx(540, 725, 80, "YEARS", C.ink)}</g>` +
  `<g id="fBar"><rect x="140" y="905" width="800" height="30" rx="6" fill="#BDB394"/><rect id="fFill" x="140" y="905" width="800" height="30" rx="6" fill="${C.stamp}"/></g>` + ticks +
  `<g id="fL">${card(100, 990, 270, 120)}${tx(235, 1075, 80, "1900", C.ink)}</g><g id="fR">${card(710, 990, 270, 120)}${tx(845, 1075, 80, "2028", C.ink)}</g>` +
  `<g id="fNo">${tx(540, 1205, 62, "NO OLYMPIC CRICKET", "#8D8672")}</g>` +
  `<g id="fM">${medal("fm", 140, 920, 52, "", "")}</g>` + beatTag("pfTag", 4, "THE GAP"), CREAMBG));

// ---------- G: Los Angeles 2028 ----------
const palm = (x, y, h, lean, id) => {
  const tx_ = x + lean, ty = y - h;
  let s = `<g id="${id}"><g class="cut"><path d="M${x} ${y} Q${x + lean * 0.2} ${y - h * 0.5} ${tx_} ${ty}" fill="none" stroke="#7B5A36" stroke-width="26" stroke-linecap="round"/>`;
  [-150, -110, -70, -30, 10, 40].forEach((a, i) => {
    const r = 150 + (i % 2) * 30, ex = tx_ + Math.cos((a * Math.PI) / 180) * r * (a < -90 ? 1 : 1), ey = ty + Math.sin((a * Math.PI) / 180) * r * 0.6 + 40;
    s += `<path d="M${tx_} ${ty} Q${(tx_ + ex) / 2} ${ty - 60} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#2E7D32" stroke-width="30" stroke-linecap="round"/>`;
  });
  return s + `</g></g>`;
};
put("sG", svg(flat("#F4D58D") + `<g class="cut"><circle id="gSun" cx="540" cy="760" r="210" fill="#F08A4B"/></g>` +
  `<polygon points="0,1060 200,900 400,1020 640,880 880,1010 1080,920 1080,1100 0,1100" fill="#C98F62"/><rect y="1100" width="1080" height="820" fill="#D9B77A"/>` +
  palm(140, 1240, 520, 60, "gP1") + palm(940, 1240, 460, -50, "gP2") +
  `<g id="gB">${board(150, 320, 780, 260)}${tape(475, 302, 130)}${tx(540, 425, 88, "LOS ANGELES", C.ink)}${tx(540, 550, 120, "2028", C.stamp)}</g>` +
  `<g id="gMd">${medal("gm", 540, 1060, 130, "2028", "")}</g>` +
  `<g transform="translate(540 760) rotate(-6)"><g id="gSt">${stampP("gStp", "IT'S BACK", 460, 130)}</g></g>`, "#F4D58D"));

// ---------- Q: quiz ----------
put("sQ", svg(flat(CREAMBG) +
  `<g id="qH">${tx(540, 400, 100, "WHO TAKES", C.ink)}${tx(540, 510, 120, "GOLD IN LA?", C.stamp)}</g>` +
  quizCard("qc1", 120, 620, 840, 170, 1, "INDIA") + quizCard("qc2", 120, 830, 840, 170, 2, "AUSTRALIA") + quizCard("qc3", 120, 1040, 840, 170, 3, "ENGLAND") +
  `<g id="qMed">${medal("qm", 925, 340, 62, "", "")}</g>`, CREAMBG));
