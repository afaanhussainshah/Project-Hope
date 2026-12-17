// ---------- Free-hit field trap: top-down paper field ----------
const BG = C.dgreen;
const FA = [[700, 1130], [880, 830], [790, 560], [640, 450], [440, 450], [330, 580], [250, 840], [400, 1130]]; // yorker field
const FB = [[380, 1010], [300, 900], [340, 730], [300, 560], [440, 450], [640, 460], [770, 640], [860, 900]]; // reset field
const hdr = (id, str, col = C.gold) => `<g id="${id}" class="cut"><polygon points="${torn(110, 300, 860, 120, 6, 60)}" fill="${C.paper}"/>${tx(540, 392, 84, str, col === C.gold ? C.ink : col)}${tape(470, 280, 140, -2)}</g>`;
const tagc = (id, x, y, w, str, fill = C.gold, col = C.ink, s = 56) => `<g id="${id}" class="cut"><polygon points="${torn(x, y, w, 90, 5, 50)}" fill="${fill}"/>${tx(x + w / 2, y + 66, s, str, col)}</g>`;
const fielder = (id, x, y, fill = C.blue) => `<g id="${id}"><g class="cut"><circle class="fc" cx="${x}" cy="${y}" r="30" fill="${fill}" stroke="${C.paper}" stroke-width="7"/></g></g>`;
const fieldBase = (p, set, o = {}) => {
  let s = `<g class="cut"><ellipse cx="540" cy="800" rx="440" ry="500" fill="${C.pitch}" stroke="${C.paper}" stroke-width="12"/></g>`;
  s += `<ellipse cx="540" cy="800" rx="440" ry="500" fill="none" stroke="${C.pitchD}" stroke-width="60" opacity=".6"/>`;
  s += `<ellipse cx="540" cy="800" rx="270" ry="310" fill="none" stroke="${C.paper}" stroke-width="5" stroke-dasharray="16 14" opacity=".8"/>`;
  s += `<g class="cut"><polygon points="${torn(490, 640, 100, 330, 4, 40)}" fill="${C.kraft}"/></g>`;
  s += `<rect x="510" y="640" width="60" height="6" fill="${C.paper}"/><rect x="510" y="964" width="60" height="6" fill="${C.paper}"/>`;
  s += set.map((q, i) => fielder(p + "f" + i, q[0], q[1], o.fill || C.blue)).join("");
  s += `<g id="${p}K" class="cut"><circle cx="540" cy="1015" r="30" fill="${C.gold}" stroke="${C.paper}" stroke-width="7"/></g>`;
  s += `<g id="${p}Bw" class="cut"><circle cx="540" cy="612" r="30" fill="${C.stamp}" stroke="${C.paper}" stroke-width="7"/></g>`;
  s += `<g id="${p}S" class="cut"><circle cx="540" cy="930" r="32" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/>${tx(540, 944, 40, "S", C.ink)}</g>`;
  s += `<g id="${p}N" class="cut"><circle cx="580" cy="672" r="32" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/>${tx(580, 686, 40, "N", C.ink)}</g>`;
  return s;
};
const xmark = (id, cx, cy, r = 80) => `<g id="${id}" class="cut"><path d="M${cx - r} ${cy - r} L${cx + r} ${cy + r} M${cx + r} ${cy - r} L${cx - r} ${cy + r}" stroke="${C.stamp}" stroke-width="40" stroke-linecap="round"/></g>`;
const stumpsP = (cx, cy, k = 1) => `<g class="cut" transform="translate(${cx} ${cy}) scale(${k})">${[-36, 0, 36].map((d) => `<rect x="${d - 9}" y="-130" width="18" height="260" rx="6" fill="${C.paper}" stroke="${C.wood}" stroke-width="5"/>`).join("")}<rect x="-46" y="-146" width="40" height="14" rx="5" fill="${C.gold}"/><rect x="6" y="-146" width="40" height="14" rx="5" fill="${C.gold}"/></g>`;
const pawn = (id, cx, cy, fill, k = 1) => `<g id="${id}" class="cut" transform="translate(${cx} ${cy}) scale(${k})"><circle cy="-70" r="34" fill="${fill}"/><path d="M-22 -40 Q-14 -10 -42 60 L42 60 Q14 -10 22 -40Z" fill="${fill}"/><rect x="-58" y="60" width="116" height="28" rx="10" fill="${fill}"/></g>`;
const king = (id, cx, cy, fill, k = 1) => `<g id="${id}" class="cut" transform="translate(${cx} ${cy}) scale(${k})"><rect x="-8" y="-170" width="16" height="56" fill="${fill}"/><rect x="-26" y="-154" width="52" height="16" fill="${fill}"/><path d="M-50 -100 Q0 -140 50 -100 L36 -30 Q60 20 40 60 L-40 60 Q-60 20 -36 -30Z" fill="${fill}"/><rect x="-64" y="60" width="128" height="30" rx="10" fill="${fill}"/></g>`;
const cautionTape = (id, y) => {
  let s = `<g id="${id}"><g transform="rotate(-6 540 ${y})"><rect x="-80" y="${y - 60}" width="1240" height="120" fill="${C.gold}"/>`;
  for (let i = -3; i < 16; i++) s += `<polygon points="${i * 90},${y - 60} ${i * 90 + 45},${y - 60} ${i * 90 - 5},${y + 60} ${i * 90 - 50},${y + 60}" fill="${C.ink}"/>`;
  return s + `</g></g>`;
};
const card = (id, x, y, w, h, fill = C.paper) => `<g id="${id}" class="cut"><polygon points="${torn(x, y, w, h, 8, 60)}" fill="${fill}"/>${tape(x + w / 2 - 65, y - 22, 130, -3)}</g>`;

// A hook
put("sA", svg(fieldBase("a", FA) + `<g id="aArr" class="cut"><path d="M${FA[3][0]} ${FA[3][1] + 40} L${FA[3][0] + 80} ${FA[3][1] + 120}" stroke="${C.gold}" stroke-width="16" stroke-linecap="round" stroke-dasharray="24 20"/></g>` + xmark("aX", 760, 700, 70) + hdr("aH", "THE FIELD IS FROZEN") + tagc("aT", 60, 1120, 330, "MYTH CHECK", C.stamp, C.paper, 50), BG));
// B batters run
put("sB", svg(`<g class="cut"><polygon points="${torn(400, 330, 280, 900, 8, 70)}" fill="${C.kraft}"/></g><rect x="420" y="400" width="240" height="8" fill="${C.paper}"/><rect x="420" y="1150" width="240" height="8" fill="${C.paper}"/>` +
  `<g id="bS" class="cut"><circle cx="540" cy="1090" r="64" fill="${C.paper}" stroke="${C.ink}" stroke-width="10"/>${tx(540, 1114, 74, "S", C.ink)}</g><g id="bN" class="cut"><circle cx="540" cy="470" r="64" fill="${C.gold}" stroke="${C.ink}" stroke-width="10"/>${tx(540, 494, 74, "N", C.ink)}</g>` +
  `<g id="bA1"><path d="M330 1040 L330 520" stroke="${C.paper}" stroke-width="18" stroke-dasharray="30 22"/><polygon points="330,470 290,540 370,540" fill="${C.paper}"/></g><g id="bA2"><path d="M750 520 L750 1040" stroke="${C.gold}" stroke-width="18" stroke-dasharray="30 22"/><polygon points="750,1090 710,1020 790,1020" fill="${C.gold}"/></g>` + tagc("bT", 330, 300, 420, "THEY RUN", C.stamp, C.paper, 64), "#1F5C46"));
// C no ball -> free hit
put("sC", svg(`<g id="cBall">${at(540, 520, 1.5, ballP("cb", 70))}</g>` + card("cNo", 120, 640, 840, 260) + tx(540, 830, 190, "NO-BALL", C.stamp) + `<g id="cArr"><path d="M540 930 L540 1010" stroke="${C.paper}" stroke-width="24" stroke-linecap="round"/><polygon points="480,1000 600,1000 540,1080" fill="${C.paper}"/></g>` + card("cFH", 120, 1090, 840, 200, C.gold) + tx(540, 1240, 150, "FREE HIT", C.ink), "#1F5C46"));
// D can't be bowled or caught
put("sD", svg(card("dL", 70, 400, 450, 760) + stumpsP(295, 700, 1.15) + `<g id="dBall">${at(295, 480, 0.8, ballP("db", 60))}</g>` + tx(295, 1100, 76, "BOWLED", C.ink) + xmark("dX1", 295, 760, 120) +
  card("dR", 560, 400, 450, 760) + `<g class="cut"><circle cx="785" cy="620" r="70" fill="#E9B990"/><path d="M700 780 Q785 700 870 780 L880 960 L690 960Z" fill="${C.blue}"/><ellipse cx="785" cy="540" rx="82" ry="40" fill="${C.blue}"/></g>` + `<g id="dBall2">${at(840, 560, 0.5, ballP("db2", 60))}</g>` + tx(785, 1100, 76, "CAUGHT", C.ink) + xmark("dX2", 785, 760, 120), "#1F5C46"));
// E trap
put("sE", svg(cautionTape("eT1", 620) + cautionTape("eT2", 1180) + `<g id="eS">${stampP("eSt", "TRAP", 760, 300, C.stamp).replace('<g id="eSt">', '<g id="eSt" transform="translate(540 900)">')}</g>`, C.kraft));
// F frozen
put("sF", svg(fieldBase("f", FA) + `<g id="fTag">${tagc("fT", 250, 340, 580, "SAME STRIKER", C.gold, C.ink, 62)}</g>` + `<g id="fRing"><circle cx="540" cy="930" r="56" fill="none" stroke="${C.gold}" stroke-width="12"/></g>` + tagc("fFz", 280, 1150, 520, "ALL FROZEN", "#9AD0EC", C.ink, 62), BG));
// G yorker field stays
put("sG", svg(fieldBase("g", FA) + `<g id="gPath"><path d="M540 650 L540 905" stroke="${C.stamp}" stroke-width="12" stroke-dasharray="20 14"/><circle cx="540" cy="905" r="22" fill="${C.stamp}"/></g>` + tagc("gT1", 180, 330, 720, "SET FOR A YORKER", C.gold, C.ink, 60) + tagc("gT2", 180, 1150, 720, "STILL SET FOR FREE HIT", C.paper, C.ink, 48), BG));
// H run, new striker, reset
put("sH", svg(fieldBase("h", FA) + tagc("hT", 190, 330, 700, "BATTERS RAN", C.stamp, C.paper, 62) + tagc("hT2", 190, 330, 700, "NEW STRIKER", C.gold, C.ink, 62) + tagc("hT3", 190, 1150, 700, "CAPTAIN RESETS", C.paper, C.ink, 62), BG));
// I wide and full
put("sI", svg(`<g class="cut"><polygon points="${torn(330, 330, 420, 940, 8, 70)}" fill="${C.kraft}"/></g>` + stumpsP(540, 1060, 1.1) +
  `<g class="cut"><circle cx="440" cy="1180" r="48" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/></g>` +
  `<g id="iPath"><path d="M540 420 Q760 760 860 1180" stroke="${C.paper}" stroke-width="14" fill="none" stroke-dasharray="26 18"/></g><g id="iBall">${at(540, 420, 1, ballP("ib", 50))}</g><g id="iLand"><circle cx="860" cy="1180" r="56" fill="none" stroke="${C.stamp}" stroke-width="14"/></g>` +
  tagc("iT1", 700, 330, 300, "WIDE", C.stamp, C.paper, 60) + tagc("iT2", 650, 1110, 300, "FULL", C.gold, C.ink, 60) + `<g id="iNo"><path d="M570 1180 L760 1180" stroke="${C.paper}" stroke-width="10"/></g>`, "#1F5C46"));
// J chess
let bd = "";
for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) bd += `<rect x="${150 + c * 130}" y="${360 + r * 130}" width="130" height="130" fill="${(r + c) % 2 ? C.kraftD : C.paper}"/>`;
put("sJ", svg(`<g class="cut" id="jB">${bd}</g>` + pawn("jP1", 280, 690, C.ink, 0.9) + pawn("jP2", 540, 560, C.paper, 0.9).replace(/fill="#F6F1E4"/g, `fill="${C.paper}" stroke="${C.ink}" stroke-width="6"`) + king("jK", 670, 1000, C.stamp, 0.95) + pawn("jP3", 410, 950, C.ink, 0.9), BG));
// K question
put("sK", svg(tagc("kT", 250, 300, 580, "YOU'RE BOWLING IT", C.stamp, C.paper, 54) + card("kA", 80, 480, 430, 560) + tx(295, 700, 112, "WIDE", C.ink) + tx(295, 830, 112, "YORKER", C.stamp) + `<g class="cut"><path d="M215 930 L375 930" stroke="${C.ink}" stroke-width="12"/></g>` +
  card("kB", 570, 480, 430, 560) + tx(785, 700, 112, "SLOWER", C.ink) + tx(785, 830, 112, "BALL", C.stamp) + `<g class="cut"><path d="M705 930 L865 930" stroke="${C.ink}" stroke-width="12"/></g><g id="kOr"><circle cx="540" cy="760" r="64" fill="${C.gold}" class="cut"/>${tx(540, 784, 64, "OR", C.ink)}</g>` + tagc("kQ", 340, 1090, 400, "?", C.gold, C.ink, 76), "#1F5C46"));
