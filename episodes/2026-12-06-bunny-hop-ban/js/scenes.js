// ---------- The Bunny Hop Ban: scene art ----------
// Number chips, quiz rows and path draw follow spin-series/wrist-spin-v2; look and rig follow gods-toolkit.
const COL = { 1: "#2F5DA8", 2: "#D9822B", 3: "#2E7D32", 4: "#C1121F" };
const OUTG = "#4E7A34", TICK = "#2E7D32", SKIN = "#E9B990";
const numChip = (id, x, y, n) => `<g id="${id}"><g class="cut"><circle cx="${x}" cy="${y}" r="42" fill="${COL[n]}"/></g>${tx(x, y + 19, 54, n, C.paper)}</g>`;
const header = (id, n, title) => `<g id="${id}">${numChip(id + "n", 120, 330, n)}<g id="${id}t">${tagChip(184, 304, title)}</g></g>`;
const card = (x, y, w, h) => `<g class="cut"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${C.paper}"/></g>`;
const stampAt = (id, x, y, r, text, w, h) => `<g data-layout-ignore transform="translate(${x} ${y}) rotate(${r})"><g id="${id}">${stampP(id + "p", text, w, h)}</g></g>`;
const qPts = (a, b, c, n = 14) =>
  Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; });
const qD = (a, b, c) => `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;
const tick = (id, x, y, r = 22) =>
  `<g id="${id}"><g class="cut"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.paper}"/></g><path d="M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.5} ${y - r * 0.4}" stroke="${TICK}" stroke-width="${r * 0.28}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const chipT = (id, x, y, str, col = C.ink) =>
  `<g id="${id}"><g class="cut"><rect x="${x}" y="${y}" width="${str.length * 22 + 36}" height="56" fill="${C.paper}"/></g>${tw(x + 18, y + 40, 32, str, col, "start")}</g>`;

// ---------- cast ----------
const legs = `<path d="M-95 420 L-150 545" stroke="${C.paper}" stroke-width="74" stroke-linecap="round"/><path d="M95 420 L155 530" stroke="${C.paper}" stroke-width="74" stroke-linecap="round"/><ellipse cx="-160" cy="575" rx="48" ry="26" fill="${C.ink}"/><ellipse cx="168" cy="560" rx="48" ry="26" fill="${C.ink}"/>`;
const FLD = { cap: "#155E5C", band: "#0E4644", btn: C.gold, shirt: "#1E7A78", collar: "#155E5C", hair: "#4A3020", stubble: 1, body: legs };
const ears = `<g><ellipse cx="-78" cy="-345" rx="40" ry="118" fill="${C.paper}"/><ellipse cx="-78" cy="-335" rx="18" ry="82" fill="#F2A7B5"/><ellipse cx="78" cy="-345" rx="40" ry="118" fill="${C.paper}"/><ellipse cx="78" cy="-335" rx="18" ry="82" fill="#F2A7B5"/></g><ellipse cx="8" cy="62" rx="22" ry="16" fill="#F2A7B5"/>`;
const BUN = { cap: C.paper, band: "#E6DDC8", btn: C.paper, shirt: C.paper, collar: "#E6DDC8", hair: "#4A3020", stubble: 1, extra: ears,
  body: `${legs}<ellipse cx="0" cy="345" rx="120" ry="80" fill="#F6C9D2"/>` };
const OFF = { cap: "#E3C77A", band: C.stamp, btn: "#E3C77A", shirt: C.navy, collar: "#101A24", hair: "#9A9A9A",
  body: `<path d="M-26 218 L26 218 L18 330 L-18 330Z" fill="${C.gold}"/><path d="M-22 250 L22 240 M-20 285 L20 275 M-18 318 L18 308" stroke="${C.stamp}" stroke-width="12"/>` };
// fielder with the ball hand up (right arm) or palming up-left (left arm)
const fielder = (id, kit, pose = "up") => guy(id, { ...kit, arms: pose === "palm" ? arm(id + "arm", -190, 280, -120, -380, kit.shirt, SKIN) : pose === "up" ? arm(id + "arm", 190, 280, 60, -420, kit.shirt, SKIN) : "" });

// ---------- HOOK set (side-on boundary, fielder frozen mid-air outside the rope) ----------
const HOOK_BOARD = board(110, 300, 860, 330, C.kraft, C.kraftD);
const QUIZ_BOARD = board(110, 290, 860, 410, C.paper, "#D6CBAA");
const rope = `<polygon points="300,1290 356,1290 650,1000 604,1000" fill="#CFC6AE" transform="translate(0 10)"/><polygon class="cut" points="300,1290 356,1290 650,1000 604,1000" fill="${C.paper}"/>`;
const fieldBg = `${crowd(850, 2)}<rect y="1000" width="1080" height="920" fill="${C.pitch}"/><polygon points="627,1000 1080,1000 1080,1920 330,1920" fill="${OUTG}"/>${rope}
${tw(150, 1110, 34, "INSIDE", C.paper, "start")}${tw(955, 1196, 34, "OUTSIDE", C.paper, "end")}<ellipse cx="745" cy="1236" rx="100" ry="18" fill="#3C6128"/>`;
function hookSet(p, withQuiz, kit = FLD) {
  const hook = `<g id="${p}Card">${HOOK_BOARD}${tape(475, 282, 130, -3)}${tx(540, 452, 132, "CAUGHT.", C.ink)}${tx(540, 596, 132, "NOT OUT.", C.stamp)}</g>`;
  const quiz = !withQuiz ? "" : `<g id="${p}Qz">${QUIZ_BOARD}${tape(475, 272, 130, 2)}${tx(540, 384, 76, "GOOD RULE OR KILLJOY?", C.ink)}
${[[1, "GOOD RULE"], [2, "KILLJOY"]].map(([n, a], i) => {
    const cy = 484 + i * 116;
    return `<g class="${p}Row"><rect id="${p}qh${n}" x="140" y="${cy - 50}" width="800" height="100" rx="14" fill="${C.gold}" opacity="0"/><circle cx="205" cy="${cy}" r="40" fill="${COL[n]}"/>${tx(205, cy + 18, 52, n, C.paper)}${tx(275, cy + 27, 76, a, C.ink, "start")}</g>`;
  }).join("")}</g>`;
  return svg(`${fieldBg}${hook}${quiz}
<g id="${p}FW">${at(740, 860, 0.5, fielder(p + "F", kit, "palm"))}<g transform="translate(566 776)">${ballP(p + "b", 30)}</g></g>
${withQuiz ? "" : stampAt(p + "St", 560, 1130, -8, "WRONG", 460, 150)}`, C.sky);
}
put("sA", hookSet("sA", false));
put("sQ", hookSet("sQ", true));
put("g1", hookSet("g1", false, BUN).replace(/<g data-layout-ignore[\s\S]*$/, "") + "</svg>");

// ---------- flipbook: Neser's catch in four panels ----------
const STEPS = [[1, "TOSS UP"], [2, "LANDS OUTSIDE"], [3, "JUMPS, PALMS IN"], [4, "CATCHES IT"]];
const PANEL_XY = [[80, 430], [540, 430], [80, 840], [540, 840]];
function panel(p, k) {
  const id = `${p}${k}`;
  const mini = (x, yOff, pose) => at(x, 178 - yOff, 0.2, fielder(id + "f", FLD, pose));
  const scene = {
    1: `${mini(120, 0, "up")}<path d="M134 120 Q150 60 168 80" stroke="${C.ink}" stroke-width="4" stroke-dasharray="2 8" fill="none" stroke-linecap="round"/><g transform="translate(172 84)">${ballP(id + "b", 14)}</g>`,
    2: `${mini(320, 0, "none")}<g transform="translate(210 82)">${ballP(id + "b", 14)}</g>`,
    3: `${mini(300, 54, "palm")}<g transform="translate(244 76)">${ballP(id + "b", 14)}</g><path d="M222 76 H150" stroke="${C.stamp}" stroke-width="6" stroke-linecap="round"/><polygon points="138,76 156,66 156,86" fill="${C.stamp}"/>`,
    4: `${mini(110, 0, "none")}<g transform="translate(110 206)">${ballP(id + "b", 14)}</g>`,
  }[k];
  const [x, y] = PANEL_XY[k - 1];
  return `<g id="${id}"><g transform="translate(${x} ${y})"><g class="cut"><rect width="420" height="380" rx="16" fill="${C.paper}"/></g>
<rect x="12" y="12" width="396" height="282" rx="8" fill="${C.sky2}"/><rect x="12" y="294" width="198" height="74" fill="${C.pitch}"/><rect x="210" y="294" width="198" height="74" fill="${OUTG}"/>
<rect x="194" y="280" width="34" height="20" rx="8" fill="${C.paper}"/>${tw(26, 354, 28, "IN", C.paper, "start")}${tw(396, 354, 28, "OUT", C.paper, "end")}
${scene}<circle cx="44" cy="46" r="28" fill="${COL[k]}"/>${tx(44, 61, 40, k, C.paper)}${tw(84, 56, 28, STEPS[k - 1][1], C.ink, "start")}</g></g>`;
}
const flipbook = (p) => [1, 2, 3, 4].map((k) => panel(p, k)).join("");
put("sB", svg(`${header("bHd", 1, "MICHAEL NESER")}
<g id="b2023"><g transform="translate(865 336) rotate(4)"><g class="cut"><rect x="-92" y="-42" width="184" height="84" fill="${C.paper}"/></g>${tw(0, 22, 62, "2023", C.stamp)}</g></g>
${flipbook("bP")}${stampAt("bOut", 540, 830, -8, "OUT", 360, 170)}`, C.green));
put("sF", svg(`<g id="fHd">${tagChip(80, 304, "NESER'S CATCH · TODAY")}</g>${flipbook("fP")}
<g data-layout-ignore id="fX"><g transform="translate(290 1030)"><line x1="-150" y1="-140" x2="150" y2="140" stroke="${C.stamp}" stroke-width="30" stroke-linecap="round"/><line x1="150" y1="-140" x2="-150" y2="140" stroke="${C.stamp}" stroke-width="30" stroke-linecap="round"/></g></g>
${stampAt("fBnd", 520, 830, -8, "BOUNDARY", 720, 190)}`, C.green));

// ---------- 2 · THE MCC ----------
put("sC", svg(`${header("cHd", 2, "THE MCC")}
<g id="cCard">${board(100, 430, 880, 440, C.paper, "#D6CBAA")}${tape(475, 412, 130, -2)}${tw(540, 520, 34, "on Neser's catch:", C.ink)}${tx(540, 640, 74, "&ldquo;HE HAD, QUITE LITERALLY,", C.ink)}</g>
<g id="cFar">${tx(540, 800, 150, `GONE <tspan fill="${C.stamp}">TOO FAR</tspan>&rdquo;`, C.ink)}</g>
<g id="cPol"><g transform="translate(540 920) rotate(3) scale(0.85)">${panel("cP", 3).replace('translate(80 840)', "translate(0 0)")}</g>${tape(660, 902, 140, 4)}</g>
${at(250, 1080, 0.48, guy("cOff", OFF))}`, C.green));

// ---------- 3 · NEW LAW and 4 · STILL A CATCH (side-on diagram) ----------
const DIAG = (p) => `${card(70, 420, 940, 800)}<rect x="90" y="440" width="900" height="540" rx="10" fill="${C.sky2}"/>
<rect x="90" y="980" width="450" height="220" fill="${C.pitch}"/><rect x="540" y="980" width="450" height="220" rx="0" fill="${OUTG}"/>
<rect x="516" y="962" width="48" height="28" rx="12" fill="${C.paper}"/>${tw(120, 1160, 34, "INSIDE", C.paper, "start")}${tw(950, 1160, 34, "OUTSIDE", C.paper, "end")}`;
const J0 = [800, 801], J1 = [580, 360], J2 = [360, 801];
put("sD", svg(`${header("dHd", 3, "NEW LAW")}${DIAG("d")}
<path id="dArc" d="${qD([800, 980], [580, 539], [360, 980])}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="${C.ink}" stroke-width="8" fill="none" stroke-linecap="round"/>
<g id="dTake">${tw(800, 1060, 28, "TAKE-OFF", C.paper)}</g>
<g id="dBall" opacity="0">${ballP("dbb", 26)}</g>
<g id="dFW" opacity="0">${at(0, 0, 0.32, fielder("dF", FLD, "up"))}</g>
<g id="d1t"><g class="cut"><circle cx="790" cy="560" r="44" fill="${COL[1]}"/></g>${tx(790, 580, 56, "1", C.paper)}${tw(850, 572, 34, "TOUCH", C.ink, "start")}</g>
${tick("dTick", 360, 1060, 40)}${chipT("dStay", 110, 470, "LAND INSIDE · STAY", TICK)}`, C.green));
put("sE", svg(`${header("eHd", 4, "STILL A CATCH")}${DIAG("e")}
<g id="eBall">${ballP("ebb", 26)}</g>
<g id="eFW">${at(0, 0, 0.32, fielder("eF", FLD, "up"))}</g>
<g id="e1t"><g class="cut"><circle cx="330" cy="520" r="40" fill="${COL[1]}"/></g>${tx(330, 538, 50, "1", C.paper)}${tw(250, 470, 30, "UP FROM INSIDE", C.ink, "start")}</g>
${tick("eTick", 640, 640, 70)}`, C.green));
