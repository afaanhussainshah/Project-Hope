// ---------- cast ----------
const BATR = { cap: C.navy, band: "#101A24", btn: C.gold, shirt: C.paper };
const BOWL = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B", stubble: 1 };
const TAN = "#D8B878", TEAL = "#2F6F6B", TERRA = "#D9703F", AMB = "#E8A64B", CREAM = "#F2E3C0";

// ---------- shared pieces ----------
const stopwatch = (p, cx, cy) => {
  let t = "";
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6, big = i % 3 === 0;
    t += `<line x1="${(cx + Math.sin(a) * 262).toFixed(0)}" y1="${(cy - Math.cos(a) * 262).toFixed(0)}" x2="${(cx + Math.sin(a) * (big ? 214 : 236)).toFixed(0)}" y2="${(cy - Math.cos(a) * (big ? 214 : 236)).toFixed(0)}" stroke="${C.ink}" stroke-width="${big ? 14 : 8}" stroke-linecap="round"/>`;
  }
  return `<g class="cut"><rect x="${cx - 36}" y="${cy - 372}" width="72" height="78" rx="10" fill="${C.kraftD}"/><rect x="${cx - 60}" y="${cy - 400}" width="120" height="42" rx="10" fill="${C.kraft}"/>
<circle cx="${cx}" cy="${cy}" r="312" fill="${C.kraftD}" transform="translate(0 14)"/><circle cx="${cx}" cy="${cy}" r="312" fill="${C.kraft}"/><circle cx="${cx}" cy="${cy}" r="282" fill="${C.paper}"/></g>${t}
<path d="M${cx} ${cy - 282} A282 282 0 0 1 ${cx} ${cy + 282}" fill="none" stroke="${C.stamp}" stroke-width="16" opacity="0" id="${p}arc"/>
${tx(cx, cy + 150, 120, "0.5s", C.ink)}
<g id="${p}hand"><line x1="${cx}" y1="${cy + 30}" x2="${cx}" y2="${cy - 232}" stroke="${C.stamp}" stroke-width="16" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="26" fill="${C.stamp}"/></g>`;
};
const pitchTop = (cx = 540) => {
  let s = grass(0) + `<polygon points="${torn(cx - 115, 300, 230, 960, 6, 60)}" fill="${TAN}" class="cut"/>`;
  s += `<rect x="${cx - 160}" y="450" width="320" height="9" fill="${C.paper}"/><rect x="${cx - 160}" y="1160" width="320" height="9" fill="${C.paper}"/>`;
  [-34, 0, 34].forEach((d) => (s += `<rect x="${cx + d - 8}" y="388" width="16" height="52" fill="${C.paper}" class="cut"/>`));
  return s;
};
const stumpsFront = (id, cx, cy, sc = 1) => {
  let s = "";
  [-90, 0, 90].forEach((d) => (s += `<g class="cut"><rect x="${d - 24}" y="-300" width="48" height="600" rx="8" fill="#EFE0B0"/></g>`));
  s += `<g id="${id}b1"><rect x="-84" y="-326" width="84" height="22" rx="6" fill="${C.gold}"/></g><g id="${id}b2"><rect x="0" y="-326" width="84" height="22" rx="6" fill="${C.gold}"/></g>`;
  return `<g transform="translate(${cx} ${cy}) scale(${sc})">${s}</g>`;
};
const redTagA = (id, x, y, str, w = 360, h = 96) =>
  `<g id="${id}" class="cut"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${C.stamp}"/>${tx(x, y + 30, 70, str, C.paper)}</g>`;
const paperTag = (id, x, y, str, w = 360, h = 96) =>
  `<g id="${id}" class="cut"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${C.paper}"/>${tx(x, y + 30, 70, str, C.ink)}</g>`;
const bar = (id, x, y, w, h = 70, fill = C.stamp) =>
  `<g class="cut"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.kraftD}"/></g><rect id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

// ---------- scenes ----------
// A 0 - 5.0  stopwatch: half a second at 145 km/h
put("sA", svg(rays("rA", 540, 720, 20, "#F0B964") + stopwatch("wA", 540, 720) +
  `<g class="cut"><rect x="140" y="1138" width="800" height="52" fill="${TAN}"/></g><g id="ballAw" transform="translate(180 1100)"><g id="ballA">${ballP("bA", 34)}</g></g>` +
  tw(540, 1250, 40, "BOWLER  →  BATTER · 20.12 m · 145 km/h", C.ink), AMB));

// B 5.0 - 7.4  the decision comes first
put("sB", svg(`<rect width="1080" height="1920" fill="${TEAL}"/>` + rays("rB", 540, 760, 16, "#357A75") +
  board(110, 440, 860, 600, C.paper, C.kraftD, "brdB") + tape(470, 420, 140) +
  tx(540, 560, 78, "THE HALF SECOND", C.ink) +
  bar("segAll", 160, 640, 760, 90, C.gold) +
  `<rect id="segDec" x="160" y="640" width="450" height="90" fill="${C.stamp}"/>${tx(385, 706, 62, "DECIDE", C.paper)}${tx(765, 706, 62, "SWING", C.ink)}` +
  tw(160, 800, 34, "RELEASE", C.ink, "start") + tw(920, 800, 34, "AT THE BAT", C.ink, "end") +
  tx(540, 960, 90, "DECISION FIRST", C.stamp), TEAL));

// C 7.4 - 11.9  side view: release to bat in 0.5s
put("sC", svg(`<rect width="1080" height="1920" fill="${C.sky}"/>${cloud(250, 420, 0.9)}${cloud(820, 520, 0.7)}` + grass(960) +
  `<rect y="960" width="1080" height="70" fill="${TAN}"/>` +
  at(210, 760, 0.42, guy("bowC", { ...BOWL, m: "smirk" })) + at(880, 760, 0.42, guy("batC", { ...BATR, m: "flat" })) +
  `<path d="M300 700 Q520 900 640 1000 Q760 900 830 820" stroke="${C.ink}" stroke-width="6" fill="none" stroke-dasharray="4 18" stroke-linecap="round"/>` +
  `<g transform="translate(640 1000)"><path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="${C.stamp}" stroke-width="12" stroke-linecap="round" id="xC"/></g>` +
  `<g transform="translate(300 700)"><g id="ballC">${ballP("bC", 34)}</g></g>` +
  board(130, 330, 820, 130, C.paper, C.kraftD) + `<rect id="timerC" x="170" y="365" width="740" height="60" fill="${C.stamp}"/>` + tx(540, 420, 54, "0.5 s", C.ink) +
  `<g id="tagRel">${paperTag("tgR", 250, 560, "RELEASE", 300, 84)}</g><g id="tagBat">${paperTag("tgB", 780, 560, "AT THE BAT", 360, 84)}</g>`, C.sky));

// D1 11.9 - 14.9  eyes jump ahead to the bounce
put("sD1", svg(`<rect width="1080" height="1920" fill="${TERRA}"/>` + rays("rD1", 540, 900, 16, "#E07F52") +
  board(110, 320, 860, 420, C.paper, C.kraftD, "brdD") + tape(470, 302, 140) +
  `<rect x="140" y="640" width="800" height="60" fill="${TAN}"/><path d="M200 420 Q400 560 600 640 Q700 560 760 500" stroke="${C.ink}" stroke-width="6" fill="none" stroke-dasharray="4 18" stroke-linecap="round"/>` +
  `<g transform="translate(600 640)"><g id="xD"><path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke="${C.stamp}" stroke-width="16" stroke-linecap="round"/></g></g>` +
  `<g transform="translate(200 420)"><g id="ballD">${ballP("bD", 30)}</g></g>` + tw(600, 585, 36, "BOUNCE", C.stamp) +
  at(540, 1020, 0.82, guy("batD", { ...BATR, m: "o" })), TERRA));

// D2 14.9 - 18.3  read line and length early
put("sD2", svg(pitchTop() +
  `<g id="lineArr"><line x1="380" y1="780" x2="700" y2="780" stroke="${C.ink}" stroke-width="12"/><polygon points="360,780 400,756 400,804" fill="${C.ink}"/><polygon points="720,780 680,756 680,804" fill="${C.ink}"/>${paperTag("tgLine", 540, 700, "LINE", 220, 84)}</g>` +
  `<g id="lenArr"><line x1="760" y1="480" x2="760" y2="1100" stroke="${C.ink}" stroke-width="12"/><polygon points="760,460 736,500 784,500" fill="${C.ink}"/><polygon points="760,1120 736,1080 784,1080" fill="${C.ink}"/>${paperTag("tgLen", 830, 800, "LENGTH", 230, 84)}</g>` +
  `<g id="earlyBr"><rect x="270" y="880" width="30" height="280" fill="${C.stamp}"/>${redTagA("tgEarly", 150, 1020, "EARLY", 200, 84)}</g>` +
  `<g transform="translate(540 1180)"><g id="ballD2">${ballP("bD2", 24)}</g></g>`, C.pitch));

// E1 18.3 - 20.75  just outside off stump (top view)
put("sE1", svg(pitchTop() + `<line x1="625" y1="1190" x2="625" y2="640" stroke="${C.paper}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>` +
  `<g id="offTag">${paperTag("tgOff", 800, 470, "OFF STUMP", 300, 76)}<line x1="680" y1="480" x2="578" y2="425" stroke="${C.paper}" stroke-width="8"/></g>` +
  `<g transform="translate(625 1190)"><g id="ballE1">${ballP("bE1", 24)}</g></g>`, C.pitch));

// E2 20.75 - 24.7  too close to leave, too wide to hit
put("sE2", svg(pitchTop() + `<line x1="625" y1="1190" x2="625" y2="640" stroke="${C.paper}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>` +
  `<circle id="ringE" cx="625" cy="640" r="60" fill="none" stroke="${C.stamp}" stroke-width="12"/><g transform="translate(625 640)">${ballP("bE2", 24)}</g>` +
  `<g id="tagClose">${redTagA("tgC", 255, 640, "TOO CLOSE", 330, 90)}<polygon points="420,640 470,610 470,670" fill="${C.stamp}"/></g>` +
  `<g id="tagWide">${paperTag("tgW", 880, 640, "TOO WIDE", 290, 90)}<polygon points="735,640 685,610 685,670" fill="${C.paper}"/></g>`, C.pitch));

// F1 24.7 - 26.8  leave it and get bowled
put("sF1", svg(`<rect width="1080" height="1920" fill="${TEAL}"/>${rays("rF1", 540, 800, 16, "#357A75")}` + `<rect y="1100" width="1080" height="820" fill="${C.pitchD}"/>` +
  stumpsFront("stF", 540, 780, 1.05) + `<g id="ballFwrap" transform="translate(1250 1080)"><g id="ballF">${ballP("bF", 44)}</g></g>` +
  `<g id="stB" transform="translate(540 1000) rotate(-8)">${stampP("stBow", "BOWLED!", 560, 160)}</g>`, TEAL));

// F2 26.8 - 29.0  play it and nick it
put("sF2", svg(`<rect width="1080" height="1920" fill="${TERRA}"/>${rays("rF2", 540, 780, 16, "#E07F52")}` +
  `<g transform="translate(520 840) rotate(18)"><g class="cut"><rect x="-18" y="-420" width="36" height="170" rx="12" fill="${C.wood}"/><rect x="-80" y="-270" width="160" height="560" rx="40" fill="#E3C27A"/><rect x="-80" y="250" width="160" height="40" rx="14" fill="#C4A056"/></g></g>` +
  `<g transform="translate(800 1100)"><g id="gloveF" class="cut"><ellipse cx="0" cy="0" rx="110" ry="96" fill="${C.gold}"/><rect x="-96" y="-120" width="38" height="80" rx="16" fill="${C.gold}"/><rect x="-46" y="-136" width="38" height="90" rx="16" fill="${C.gold}"/><rect x="4" y="-136" width="38" height="90" rx="16" fill="${C.gold}"/><rect x="54" y="-120" width="38" height="80" rx="16" fill="${C.gold}"/></g></g>` +
  `<g transform="translate(150 790)"><g id="ballF2">${ballP("bF2", 40)}</g></g>` +
  `<g id="nickSp" transform="translate(600 790)">${[0, 1, 2, 3, 4, 5].map((i) => star4("sp2", Math.round(Math.cos(i * 1.05) * 70), Math.round(Math.sin(i * 1.05) * 70), 24, C.paper)).join("")}</g>` +
  `<g id="stN" transform="translate(380 1000) rotate(-6)" opacity="1">${stampP("stNick", "NICK!", 380, 150)}</g>`, TERRA));

// G1 29.0 - 31.3  the corridor
put("sG1", svg(pitchTop() + `<g id="corr"><rect x="585" y="470" width="90" height="760" fill="${C.gold}" class="cut"/></g>` +
  `<g id="corrTag">${redTagA("tgCor", 800, 600, "CORRIDOR", 300, 90)}<line x1="650" y1="620" x2="680" y2="660" stroke="${C.paper}" stroke-width="8"/></g>`, C.pitch));

// G2 31.3 - 35.2  not a strip, a gap in time
put("sG2", svg(`<rect width="1080" height="1920" fill="${CREAM}"/>` + rays("rG2", 540, 780, 16, "#EBD6A4") +
  `<g id="pitG">${board(300, 330, 480, 760, TAN, C.kraftD)}<rect x="560" y="360" width="90" height="700" fill="${C.gold}"/><g id="notG" opacity="1"><path d="M240 330 L840 1100 M840 330 L240 1100" stroke="${C.stamp}" stroke-width="40" stroke-linecap="round" opacity="0.95"/></g></g>` +
  `<g id="gapG">${board(100, 440, 880, 600, C.paper, C.kraftD)}${tape(470, 422, 140)}${tx(540, 560, 74, "THE HALF SECOND", C.ink)}` +
  `<rect x="150" y="650" width="220" height="100" fill="${C.blue}"/>${tx(260, 722, 52, "SEE", C.paper)}<rect id="gapR" x="370" y="650" width="300" height="100" fill="${C.gold}"/>${tx(520, 722, 52, "DECIDE?", C.ink)}<rect x="670" y="650" width="260" height="100" fill="${C.stamp}"/>${tx(800, 722, 52, "SWING", C.paper)}` +
  `<path id="brk" d="M370 790 L370 820 L670 820 L670 790" stroke="${C.ink}" stroke-width="10" fill="none"/>${tx(520, 920, 70, "THE GAP", C.stamp)}</g>`, CREAM));

// H1 35.2 - 37.5  not about the stumps
put("sH1", svg(`<rect width="1080" height="1920" fill="${AMB}"/>${rays("rH1", 540, 780, 18, "#F0B964")}` + `<rect y="1100" width="1080" height="820" fill="${C.pitchD}"/>` +
  stumpsFront("stH", 540, 780, 0.95) + `<g id="xH"><path d="M300 480 L780 1080" stroke="${C.stamp}" stroke-width="44" stroke-linecap="round" id="xH1"/><path d="M780 480 L300 1080" stroke="${C.stamp}" stroke-width="44" stroke-linecap="round" id="xH2"/></g>`, AMB));

// H2 37.5 - 39.6  making the batter guess
put("sH2", svg(`<rect width="1080" height="1920" fill="${TEAL}"/>` + rays("rH2", 540, 900, 16, "#357A75") +
  `<g id="qL">${bubble("bubL", 110, 340, 400, 190, ["LEAVE?"], "left")}</g><g id="qP">${bubble("bubP", 570, 340, 400, 190, ["PLAY?"], "right")}</g>` +
  at(540, 1040, 0.8, guy("batH", { ...BATR, m: "wobble" })), TEAL));

// I 39.6 - 41.8  loop back to the stopwatch
put("sI", svg(rays("rI", 540, 720, 20, "#F0B964") + stopwatch("wI", 540, 720) +
  `<g class="cut"><rect x="140" y="1138" width="800" height="52" fill="${TAN}"/></g><g transform="translate(180 1100)"><g id="ballI">${ballP("bI", 34)}</g></g>` +
  `<g id="bookm" class="cut" transform="translate(850 460)"><polygon points="-50,-60 50,-60 50,70 0,35 -50,70" fill="${C.stamp}"/></g>` +
  tw(540, 1250, 40, "BOWLER  →  BATTER · 20.12 m · 145 km/h", C.ink), AMB));
