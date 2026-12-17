// ---------- Spin Dips Before It Turns: scenes ----------
const SKYM = "#BFE0D8", SKYB = "#B8D2DF", PITCHB = "#D8C08A", TOPG = "#2F7A45";
const SP = { ...K.GEN, m: "flat" };

const P = (id, d, col, w, ex = "") => `<path id="${id}" d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;
const ball0 = (id, r = 28) => `<g id="${id}"><circle r="${r}" fill="${C.red}" stroke="${C.ink}" stroke-width="5"/><path d="M${-r * 0.5} ${-r * 0.55} Q0 ${-r * 0.1} ${-r * 0.5} ${r * 0.55}" fill="none" stroke="${C.paper}" stroke-width="3" stroke-dasharray="6 5"/></g>`;
const xMark = (id, x, y, r = 28, col = C.paper) => `<g id="${id}"><path d="M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}" stroke="${col}" stroke-width="12" stroke-linecap="round"/></g>`;
const arrowHead = (x, y, dx, dy, s, fill) => {
  const bx = x - dx * s, by = y - dy * s, nx = -dy * s * 0.6, ny = dx * s * 0.6;
  return `<polygon points="${f1(x)},${f1(y)} ${f1(bx + nx)},${f1(by + ny)} ${f1(bx - nx)},${f1(by - ny)}" fill="${fill}"/>`;
};
// clockwise spin arrow on a circle (angles in degrees, a0 > a1)
const spinArc = (id, cx, cy, r, a0, a1, col = C.gold, w = 20) => {
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1), th = (a1 * Math.PI) / 180;
  return `<g id="${id}"><g class="cut"><path d="M${f1(x0)} ${f1(y0)} A${r} ${r} 0 0 1 ${f1(x1)} ${f1(y1)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>${arrowHead(x1 + Math.sin(th) * w * 1.3, y1 + Math.cos(th) * w * 1.3, Math.sin(th), Math.cos(th), w * 2.2, col)}</g></g>`;
};
const downArrow = (id, x, y, len, fill = C.gold) =>
  `<g id="${id}" class="cut"><polygon points="${x - 30},${y} ${x + 30},${y} ${x + 30},${y + len - 60} ${x + 70},${y + len - 60} ${x},${y + len} ${x - 70},${y + len - 60} ${x - 30},${y + len - 60}" fill="${fill}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/></g>`;

// ---------- hook / loop frame: what the batter judged vs what happened ----------
const GH = "M150 780 C 460 600, 760 760, 850 1180", RE = "M150 780 C 440 620, 560 800, 640 1180";
const hookSet = (p, withBoard) => {
  let s = flat(SKYM) + cloud(840, 640, 0.7) + cloud(150, 560, 0.5) + grass(1040) + `<rect x="100" y="1046" width="880" height="34" fill="${PITCHB}"/>`;
  if (withBoard) {
    s += `<g transform="translate(0 -140)">`;
    s += P(p + "Gh", GH, C.paper, 9);
    s += xMark(p + "Gx", 850, 1180);
    s += `<g class="cut">${P(p + "Re", RE, C.stamp, 22)}</g>`;
    s += `<g id="${p}Ln">${star4("hkLs", 640, 1180, 54, "#fff")}</g>`;
    s += `<g id="${p}Cg">${card(700, 1096, 300, 80)}${tx(850, 1154, 52, "EXPECTED", C.ink)}</g><g id="${p}Ca">${card(380, 1096, 280, 80, C.gold)}${tx(520, 1154, 52, "ACTUAL", C.ink)}</g>`;
    s += `<g id="${p}B">${ball0(p + "bb")}</g></g>`;
    s += hookBoard(p + "Bd", "THE BEST SPIN", "IS IN THE AIR", 285, 300);
  }
  return svg(s, SKYM);
};
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// ---------- 1: the spin pushes the air around it unevenly ----------
const topRib = (y) => `M40 ${y} C 300 ${y}, 380 ${y - 70}, 540 ${y - 70} C 640 ${y - 70}, 660 ${y - 20}, 740 ${y - 50} S 860 ${y - 110}, 940 ${y - 90} S 1010 ${y - 110}, 1040 ${y - 120}`;
const botRib = (y) => `M40 ${y} C 300 ${y}, 380 ${y - 30}, 540 ${y - 30} S 800 ${y - 60}, 1040 ${y - 80}`;
put("sB", svg(flat(C.navy) + beatTag("sbTg", 1, "SPIN") +
  [600, 530, 460].map((y, i) => P(`sbR${i}`, topRib(y), C.paper, 14, 'class="sbRib"')).join("") +
  [1060, 1120].map((y, i) => P(`sbR${i + 3}`, botRib(y), C.paper, 14, 'class="sbRib"')).join("") +
  at(540, 800, 1, ballP("sbBall", 160)) +
  spinArc("sbSpG", 540, 800, 205, 150, 30) +
  star4("sbTw", 360, 640, 34, C.gold) + star4("sbTw", 760, 960, 26, C.gold) + star4("sbTw", 790, 650, 20, C.paper) +
  downArrow("sbAr", 920, 560, 250) + `<g id="sbPs">${tx(920, 890, 72, "PUSH", C.gold)}</g>`, C.navy));

// ---------- 2: topspin drags it down ----------
const GH2 = "M120 760 C 440 520, 800 760, 880 1180", RE2 = "M120 760 C 420 520, 600 780, 660 1180";
put("sC", svg(flat(SKYB) + cloud(180, 520, 0.6) + cloud(860, 700, 0.5) + grass(1040) + `<rect x="100" y="1046" width="880" height="34" fill="${PITCHB}"/>` +
  beatTag("scTg", 2, "TOPSPIN") + `<g transform="translate(0 -140)">` +
  P("scGh", GH2, C.paper, 9) + xMark("scGx", 880, 1180) +
  `<g class="cut">${P("scRe", RE2, C.stamp, 22)}</g>` +
  `<g id="scLn">${star4("scLs", 660, 1180, 54, "#fff")}</g>` +
  downArrow("scAr", 500, 560, 130) +
  `<g id="scBr"><path d="M660 1228 L880 1228 M660 1210 L660 1246 M880 1210 L880 1246" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>${tx(770, 1296, 62, "SHORTER", C.stamp)}</g>` +
  `<g id="scB">${ball0("scbb", 34)}</g></g>`, SKYB));

// ---------- 3: sidespin, drift in, turn away (top-down, bowler at the bottom) ----------
const D1 = "M500 1250 C 520 1120, 590 960, 612 800", D2 = "M612 800 C 600 710, 530 600, 470 520";
const pitchTop =
  `<rect x="340" y="330" width="400" height="1000" fill="${PITCHB}"/><rect x="340" y="480" width="400" height="8" fill="#fff"/><rect x="340" y="1210" width="400" height="8" fill="#fff"/>` +
  [516, 540, 564].map((x) => `<circle cx="${x}" cy="440" r="9" fill="#F2E6C9" stroke="${C.ink}" stroke-width="3"/>`).join("") +
  `<g class="cut"><rect x="574" y="500" width="18" height="110" rx="8" fill="${C.wood}"/><ellipse cx="640" cy="545" rx="70" ry="26" fill="${C.blue}"/><circle cx="640" cy="542" r="28" fill="${C.navy}"/></g>`;
put("sD", svg(flat("#1F5A3A") + pitchTop + beatTag("sdTg", 3, "SIDESPIN") +
  P("sdGh", "M500 1250 L 524 450", C.paper, 8) +
  `<g class="cut">${P("sdP1", D1, C.stamp, 20)}${P("sdP2", D2, C.stamp, 20)}</g>` +
  P("sdAll", D1 + " " + D2.replace("M612 800", "L612 800"), "none", 1, 'opacity="0"') +
  `<g id="sdBn">${star4("sdBs", 612, 800, 46, "#fff")}</g>` +
  `<g id="sdCi">${card(700, 960, 290, 96)}${tx(845, 1030, 60, "DRIFTS IN", C.ink)}</g><g id="sdCt">${card(60, 620, 330, 96, C.gold)}${tx(225, 690, 60, "TURNS AWAY", C.ink)}</g>` +
  `<g id="sdBigG">${at(210, 1040, 1, ballP("sdBig", 100))}${spinArc("sdSp", 210, 1040, 135, 50, -50)}</g>` +
  `<g id="sdB">${ball0("sdbb", 24)}</g>`, "#1F5A3A"));

// ---------- 4: one ball in the air, another off the ground ----------
const bat = (id, x, y, rot) => `<g transform="translate(${x} ${y})"><g id="${id}" transform="rotate(${rot})"><g class="cut"><rect x="-8" y="-90" width="16" height="100" rx="8" fill="${C.ink}"/><rect x="-24" y="0" width="48" height="190" rx="14" fill="${C.wood}"/></g></g></g>`;
const panel = (p, y0, title, bx, by, d, solid) =>
  card(90, y0, 900, 380) + `<rect x="110" y="${y0 + 100}" width="860" height="260" fill="${SKYB}"/><rect x="110" y="${y0 + 330}" width="860" height="30" fill="${C.pitch}"/>` +
  tx(130, y0 + 76, 56, title, C.ink, "start") +
  P(p + "Pa", d, solid ? C.stamp : C.paper, solid ? 14 : 9) +
  `<g id="${p}Bl" transform="translate(${bx} ${by})">${ball0(p + "bb", 34)}</g>` +
  bat(p + "Bt", 840, y0 + 150, 30);
put("sE", svg(flat(C.kraft2) + beatTag("seTg", 4, "FOOLED") +
  `<g id="seP1">${panel("se1", 390, "WHAT HE SEES", 470, 390 + 220, "M140 " + (390 + 310) + " C 280 " + (390 + 130) + ", 560 " + (390 + 130) + ", 800 " + (390 + 260), false)}</g>` +
  `<g id="seP2">${panel("se2", 800, "WHAT HE FACES", 560, 800 + 300, "M140 " + (800 + 310) + " C 280 " + (800 + 100) + ", 460 " + (800 + 170) + ", 560 " + (800 + 300), true)}</g>` +
  `<g transform="translate(640 970) rotate(-7)"><g id="seSt">${stampP("seStp", "MISJUDGED", 380, 120)}</g></g>`, C.kraft2));

// ---------- the Magnus effect: same physics as a free kick ----------
const ballF = (id, r = 30) => `<g id="${id}"><circle r="${r}" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/><polygon points="0,${-r * 0.45} ${r * 0.43},${-r * 0.14} ${r * 0.26},${r * 0.36} ${-r * 0.26},${r * 0.36} ${-r * 0.43},${-r * 0.14}" fill="${C.ink}"/></g>`;
const FK = "M760 1210 C 800 1000, 780 860, 650 810 C 580 780, 520 740, 480 690";
put("sF", svg(flat(TOPG) + [...Array(6)].map((_, i) => `<rect x="0" y="${300 + i * 200}" width="1080" height="100" fill="#2A6E3F"/>`).join("") +
  `<rect x="250" y="600" width="580" height="400" fill="none" stroke="${C.paper}" stroke-width="6"/>` +
  `<g id="sfGl" class="cut"><rect x="360" y="610" width="360" height="90" rx="8" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${380 + i * 50} 620 V690" stroke="#BDB6A0" stroke-width="3"/>`).join("")}</g>` +
  `<g id="sfW">${[0, 1, 2, 3].map((i) => `<g><g class="cut"><ellipse cx="${455 + i * 56}" cy="860" rx="28" ry="36" fill="${C.blue}"/><circle cx="${455 + i * 56}" cy="852" r="18" fill="#E9B990"/></g></g>`).join("")}</g>` +
  `<g class="cut">${P("sfP", FK, C.gold, 12)}</g>` +
  `<g id="sfGo">${star4("sfGs", 480, 690, 50, "#fff")}</g>` +
  `<g id="sfB">${ballF("sffb", 30)}</g>` +
  hookBoard("sfBd", "THE MAGNUS EFFECT", "SAME AS A FREE KICK", 285, 280), TOPG));

// ---------- great spinners beat you in the air first ----------
put("sG", svg(flat(C.kraft2) + rays("raysG", 540, 980, 24, "#CF9368") +
  at(540, 880, 0.78, guy("sp", { ...SP, arms: arm("spA", -175, 250, -140, 260, SP.shirt, "#E9B990", `<circle r="36" fill="${C.red}" stroke="${C.ink}" stroke-width="5"/>`) })) +
  bubble("sgBb", 190, 290, 700, 370, ["I BEAT YOU", "IN THE AIR", "FIRST."], "left"), C.kraft2));

// ---------- quiz ----------
put("sQ", svg(flat(C.blue) + `<g id="quH">${tx(540, 380, 84, "WHICH SPINNER", C.paper)}${tx(540, 472, 70, "BEAT YOU IN THE AIR?", C.gold)}</g>` +
  at(250, 880, 0.72, guy("sp2", { ...SP })) +
  quizCard("qc1", 470, 560, 480, 130, 1, "WARNE", 70) + quizCard("qc2", 470, 710, 480, 130, 2, "MURALI", 70) +
  quizCard("qc3", 470, 860, 480, 130, 3, "KUMBLE", 70) + quizCard("qc4", 470, 1010, 480, 130, 4, "ASHWIN", 70), C.blue));
