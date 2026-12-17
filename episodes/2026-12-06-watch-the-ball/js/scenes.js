// ---------- You Never Watch the Ball: scenes ----------
const CREAM = "#E9E1CC", SKYB = "#BFD9E6", PITCH = "#D8C08A", GAZE = "#E3B23C";
const lerpPts = (a, b, n) => [...Array(n)].map((_, i) => [a[0] + ((b[0] - a[0]) * (i + 1)) / n, a[1] + ((b[1] - a[1]) * (i + 1)) / n]);
const dots = (cls, pts, r, col = GAZE) => pts.map(([x, y]) => `<circle class="${cls}" cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" stroke="${C.ink}" stroke-width="${Math.max(2, r * 0.25)}"/>`).join("");
const ballS = (id, r, x = 0, y = 0) =>
  `<g id="${id}" class="cut"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.red}" stroke="${C.ink}" stroke-width="${f1(r * 0.12)}"/><path d="M${x - r * 0.7} ${y - r * 0.35}Q${x} ${y - r * 0.1} ${x + r * 0.7} ${y - r * 0.35}" fill="none" stroke="#fff" stroke-width="${f1(r * 0.1)}" stroke-dasharray="${f1(r * 0.18)} ${f1(r * 0.14)}"/></g>`;
const batS = (id, x, y, rot) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><g id="${id}" class="cut"><rect x="-14" y="-190" width="28" height="130" rx="12" fill="#6B4C2A"/><path d="M-44 -78 Q0 -92 44 -78 L50 150 Q0 172 -50 150Z" fill="#E4C98E" stroke="${C.ink}" stroke-width="5"/><rect x="-16" y="-190" width="32" height="56" rx="10" fill="${C.ink}"/></g></g>`;
// gold gaze marker: ring + dot + ticks, drawn around (0,0)
const gaze = (id, r = 40) =>
  `<g id="${id}" class="cut"><circle r="${r}" fill="none" stroke="${C.ink}" stroke-width="${r * 0.42}"/><circle r="${r}" fill="none" stroke="${GAZE}" stroke-width="${r * 0.22}"/><circle r="${r * 0.2}" fill="${GAZE}"/><path d="M${-r * 1.4} 0H${-r * 0.75}M${r * 0.75} 0H${r * 1.4}M0 ${-r * 1.4}V${-r * 0.75}M0 ${r * 0.75}V${r * 1.4}" stroke="${C.ink}" stroke-width="${r * 0.2}" stroke-linecap="round"/></g>`;
const xMark = (id) => `<g id="${id}"><path d="M-30 -30L30 30M30 -30L-30 30" stroke="${C.ink}" stroke-width="26" stroke-linecap="round"/><path d="M-30 -30L30 30M30 -30L-30 30" stroke="${C.stamp}" stroke-width="16" stroke-linecap="round"/></g>`;
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;
const stumpsS = (x, top, bot) => `<g class="cut">${[-22, 0, 22].map((d) => `<rect x="${x + d - 7}" y="${top}" width="14" height="${bot - top}" rx="4" fill="#F2E6C9" stroke="${C.ink}" stroke-width="3"/>`).join("")}</g>`;

// ---------- hook / loop frame: a giant eye, a gaze line that stops short of the bat ----------
const hookSet = (p, full) => {
  let s = flat(CREAM) + `<rect y="1150" width="1080" height="770" fill="${C.kraft2}"/><rect y="1150" width="1080" height="14" fill="${C.kraftD}"/>` +
    giantEye(p + "E", 300, 880, 460, 170) + dots(p + "Dot", lerpPts([385, 880], [600, 880], 8), 9) +
    batS(p + "Bat", 860, 900, 6) + ballS(p + "Ball", 34, 680, 880);
  if (full) {
    s += hookBoard("hkB", "NOBODY WATCHES IT", "ONTO THE BAT", 285, 300);
    s += `<g transform="translate(540 1070) rotate(-8)"><g id="hkSt">${stampP("hkStp", "MYTH", 440, 140)}</g></g>`;
  }
  return svg(s);
};
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// ---------- 1: the study — helmet cam batter facing a bowling machine ----------
const machine = `<g id="bmM"><g class="cut"><rect x="100" y="1010" width="240" height="120" rx="16" fill="${C.steel}"/><polygon points="150,1010 290,1010 260,930 180,930" fill="#3D5763"/>
<circle cx="160" cy="1150" r="36" fill="${C.ink}"/><circle cx="290" cy="1150" r="36" fill="${C.ink}"/><g transform="translate(320 1030) rotate(-14)"><rect x="0" y="-32" width="170" height="64" rx="14" fill="#3D5763"/></g></g></g>`;
const helmCam = `<g transform="translate(-30 -195)"><g class="cut"><rect x="-6" y="-40" width="130" height="70" rx="12" fill="${C.steel}"/><circle cx="104" cy="-4" r="22" fill="${C.ink}"/><circle cx="104" cy="-4" r="9" fill="#5FA8C9"/></g><circle id="bRec" cx="14" cy="-20" r="9" fill="${C.stamp}"/></g>`;
put("sB", svg(labBg(1250) + beatTag("tB", 1, "2000 · EYE TRACKING") + machine + ballS("bmB", 24, 480, 955) +
  at(750, 960, 0.78, guy("bt", { ...K.IND, cap: C.navy, band: "#101A24", m: "flat", extra: helmCam })) + `<g id="bLab">${tagChip(740, 640, "EYE CAMERA")}</g>`));

// ---------- 2 and 3: side-on pitch ----------
const P1 = "M160 620 Q420 700 640 986", P2 = "M640 986 Q740 880 800 830";
const side = (p) => flat(SKYB) + cloud(200, 640, 0.7) + grass(1010) + `<g class="cut"><rect x="40" y="1010" width="1000" height="46" fill="${PITCH}"/></g>` + stumpsS(930, 880, 1010) + batS(p + "Bat", 830, 840, 4);
put("sC", svg(side("c") + `<path id="cP1" d="${P1}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>` +
  `<g transform="translate(640 1034)">${xMark("cX")}</g><path id="cJ" d="M160 620 Q330 480 640 960" fill="none" stroke="${GAZE}" stroke-width="9" stroke-linecap="round"/>` +
  `<g id="cRel">${tagChip(160, 545, "RELEASE")}</g><g id="cWait">${tagChip(640, 1130, "WAITS HERE")}</g><g id="cSlow">${tagChip(860, 520, "SLOW-MO")}</g>` +
  gaze("cG", 40) + ballS("cB", 26) + beatTag("tC", 2, "THE EYE JUMPS AHEAD")));
put("sD", svg(side("d") + `<path id="dP2" d="${P2}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>` +
  `<path id="dPg" d="${P2}" fill="none" stroke="${GAZE}" stroke-width="16" stroke-linecap="round"/><g transform="translate(640 1034)">${xMark("dX")}</g>` +
  gaze("dG", 36) + ballS("dB", 26) +
  `<g id="dCl">${cloud(745, 820, 1.05)}${tx(745, 840, 74, "GUESS?", C.stamp)}</g>` +
  `<g id="dR">${card(210, 640, 330, 150)}${tx(375, 752, 110, "0.2 s", C.stamp)}</g>` + beatTag("tD", 3, "AFTER THE BOUNCE")));

// ---------- 4: three batters, three sets of eyes ----------
const rowY = [420, 690, 960], who = ["BEST BATTER", "BATTER B", "BATTER C"];
put("sE", svg(flat(C.green) + beatTag("tE", 4, "WHO JUMPS FIRST?") + rowY.map((y, i) => {
  const cy = y + 115;
  return `<g id="eRow${i}">${card(90, y, 880, 230)}${giantEye("eE" + i, 210, cy, 200, 80)}` +
    `<line x1="370" y1="${cy}" x2="900" y2="${cy}" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/>` +
    `<g transform="translate(900 ${cy})">${xMark("eX" + i).replace(/stroke-width="26"/, 'stroke-width="20"')}</g>` +
    `<g transform="translate(370 ${cy})">${gaze("eG" + i, 24)}</g>${tw(380, y + 56, 46, who[i], i ? C.ink : C.stamp, "start")}</g>`;
}).join("") + `<g id="eStar">${star4("eSt", 905, 450, 44, GAZE)}</g>`));

// ---------- payoff: the guess vs the late swing (top-down) ----------
const PF = "M540 380 L540 800 Q540 900 690 1010";
put("sF", svg(flat(C.pitch) + `<g class="cut"><rect x="400" y="330" width="280" height="800" fill="${PITCH}"/></g><rect x="400" y="1070" width="280" height="8" fill="#fff"/><rect x="400" y="380" width="280" height="8" fill="#fff"/>` +
  `<g class="cut">${[-30, 0, 30].map((d) => `<circle cx="${540 + d}" cy="1098" r="13" fill="#F2E6C9" stroke="${C.ink}" stroke-width="3"/>`).join("")}</g>` +
  `<path id="fG" d="M540 400 L540 1020" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>` +
  `<g transform="translate(540 1020)">${gaze("fR", 44)}</g><path id="fP" d="${PF}" fill="none" stroke="${C.stamp}" stroke-width="8" stroke-linecap="round"/>` + ballS("fB", 24) +
  `<g id="fT1">${tagChip(215, 720, "YOUR GUESS")}</g><g id="fT2">${tagChip(790, 880, "LATE SWING")}</g>`));

// ---------- question ----------
put("sQ", svg(flat(C.green) + giantEye("qE", 540, 930, 700, 250, C.red) + hookBoard("qB", "HARDEST BALL", "YOU'VE FACED?", 285, 300)));
