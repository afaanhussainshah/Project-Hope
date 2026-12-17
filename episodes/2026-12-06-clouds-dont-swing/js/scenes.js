// ---------- Clouds Don't Swing It: scene art ----------
// Number chips, quiz rows, path draw and ball flight follow spin-series/wrist-spin-v2.
const COL = { 1: "#2F5DA8", 2: "#D9822B", 3: "#2E7D32" };
const GREY = "#9AA5AD", GREYD = "#7D8890", RIB = "#7FB0C8", TICK = "#2E7D32";
const numChip = (id, x, y, n) => `<g id="${id}"><g class="cut"><circle cx="${x}" cy="${y}" r="42" fill="${COL[n]}"/></g>${tx(x, y + 19, 54, n, C.paper)}</g>`;
const header = (id, n, title) => `<g id="${id}">${numChip(id + "n", 120, 330, n)}${tagChip(184, 304, title)}</g>`;
const qmark = (id, x, y, s = 1) =>
  `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})"><g class="cut"><circle r="52" fill="${C.kraft}"/></g>${tx(0, 38, 100, "?", C.stamp)}</g></g>`;
const card = (x, y, w, h) => `<g class="cut"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${C.paper}"/></g>`;
const stampAt = (id, x, y, r, text, w, h) => `<g data-layout-ignore transform="translate(${x} ${y}) rotate(${r})"><g id="${id}">${stampP(id + "p", text, w, h)}</g></g>`;
const CLOUD_D = "M-150 40 Q-190 40 -190 0 Q-190 -42 -140 -44 Q-130 -100 -70 -96 Q-30 -140 30 -108 Q90 -120 110 -66 Q170 -64 170 -10 Q170 40 120 40Z";
const cloudG = (id, x, y, s, inner = "") =>
  `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})"><g class="cut"><path d="${CLOUD_D}" transform="translate(0 10)" fill="${GREYD}"/><path d="${CLOUD_D}" fill="${GREY}"/></g>${inner}</g></g>`;
const qPts = (a, b, c, n = 14) =>
  Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; });
const qD = (a, b, c) => `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;
const drawPath = (id, d, col, w = 14) =>
  `<path id="${id}" d="${d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const waveD = (x0, x1, y, amp, n = 6) => {
  const L = (x1 - x0) / n, f = (v) => v.toFixed(1);
  let d = `M${f(x0)} ${f(y)} Q${f(x0 + L / 2)} ${f(y - amp)} ${f(x0 + L)} ${f(y)}`;
  for (let i = 2; i <= n; i++) d += ` T${f(x0 + i * L)} ${f(y)}`;
  return d;
};
const tick = (cls, x, y, r = 22) =>
  `<g class="${cls}"><g class="cut"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.paper}"/></g><path d="M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.5} ${y - r * 0.4}" stroke="${TICK}" stroke-width="${r * 0.28}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const wdrop = (cls, x, y, s = 1) =>
  `<path class="${cls}" d="M${x} ${y - 30 * s} Q${x + 21 * s} ${y + 4 * s} ${x} ${y + 19 * s} Q${x - 21 * s} ${y + 4 * s} ${x} ${y - 30 * s}Z" fill="#6FB6DC"/>`;

// ---------- cast ----------
const SKIN = "#E9B990";
const CAPT = { cap: C.navy, band: "#101A24", btn: C.gold, shirt: C.blue, collar: "#1F3E73", hair: "#3A2616",
  body: `<circle cx="-130" cy="330" r="40" fill="${C.gold}"/>${tx(-130, 352, 60, "C", C.ink)}` };
const goggles = `<rect x="-134" y="-148" width="112" height="64" rx="28" fill="#9AD0EC" stroke="#3B5560" stroke-width="12"/><rect x="22" y="-148" width="112" height="64" rx="28" fill="#9AD0EC" stroke="#3B5560" stroke-width="12"/>`;
const SCI = { cap: "#D9DDE1", band: "#3B5560", btn: "#D9DDE1", shirt: C.paper, collar: "#DDD5C0", hair: "#B9BEC4", extra: goggles,
  body: `<path d="M0 305 V430" stroke="#DDD5C0" stroke-width="8"/>` };
const clipboard = (str) =>
  `<g transform="translate(0 -170)"><g class="cut"><rect x="-110" y="-130" width="220" height="260" rx="14" fill="${C.wood}"/><rect x="-92" y="-104" width="184" height="216" fill="${C.paper}"/><rect x="-44" y="-146" width="88" height="40" rx="10" fill="${C.steel}"/></g>${tx(0, 34, 70, str, C.stamp)}</g>`;
const captain = (id) => guy(id, { ...CAPT, arms: arm(id + "arm", 190, 280, 330, -350, C.blue, SKIN) });

// ---------- HOOK set (also the quiz/loop set) ----------
const HOOK_BOARD = board(110, 300, 860, 330, C.kraft, C.kraftD);
const QUIZ_BOARD = board(110, 290, 860, 410, C.paper, "#D6CBAA");
const SA_P0 = [612, 968], SA_P1 = [830, 930], SA_P2 = [930, 1100];
function hookSet(p, withQuiz) {
  const hook = `<g id="${p}Card">${HOOK_BOARD}${tape(475, 282, 130, -3)}${tx(540, 452, 128, "CLOUDS DON'T", C.ink)}${tx(540, 594, 128, `<tspan fill="${C.stamp}">SWING</tspan> IT`, C.ink)}</g>`;
  const quiz = !withQuiz ? "" : `<g id="${p}Qz">${QUIZ_BOARD}${tape(475, 272, 130, 2)}${tx(540, 384, 76, "STILL BOWLING FIRST?", C.ink)}
${[[1, "YES", "bowl first"], [2, "NO", "it's the seam"]].map(([n, a, b], i) => {
    const cy = 484 + i * 116;
    return `<g class="${p}Row"><rect id="${p}qh${n}" x="140" y="${cy - 50}" width="800" height="100" rx="14" fill="${C.gold}" opacity="0"/><circle cx="205" cy="${cy}" r="40" fill="${COL[n]}"/>${tx(205, cy + 18, 52, n, C.paper)}${tx(275, cy + 27, 76, a, C.ink, "start")}${tw(915, cy + 12, 36, b, C.ink, "end")}</g>`;
  }).join("")}</g>`;
  const extra = withQuiz ? "" : `${drawPath(p + "Sw", qD(SA_P0, SA_P1, SA_P2), C.paper, 10)}<g id="${p}Ball" opacity="0">${ballP(p + "bb", 24)}</g>
${stampAt(p + "St", 700, 1010, -8, "WRONG", 460, 150)}
<g id="${p}SciW">${at(820, 1040, 0.55, guy(p + "Sci", SCI))}</g>`;
  return svg(`${grass(1180)}${hook}${quiz}
${cloudG(p + "Cloud", 760, 820, 1.15)}
${bubble(p + "Bub", 90, 712, 300, 140, ["BOWL!"], "right")}
${at(300, 1010, 0.6, captain(p + "Cap"))}${extra}`, C.sky);
}
put("sA", hookSet("sA", false));
put("sQ", hookSet("sQ", true));

// ---------- 1 · WEATHER CHAMBER ----------
const DROPS = [[205, 540], [330, 590], [470, 530], [250, 680], [410, 700], [545, 640], [300, 930], [520, 915]];
let ticks = "";
for (let a = -120; a <= 120; a += 24) {
  const r = (a * Math.PI) / 180, s = Math.sin(r), c = Math.cos(r);
  ticks += `<line x1="${(775 + 90 * s).toFixed(1)}" y1="${(690 - 90 * c).toFixed(1)}" x2="${(775 + 104 * s).toFixed(1)}" y2="${(690 - 104 * c).toFixed(1)}" stroke="${C.ink}" stroke-width="6"/>`;
}
put("sB", svg(`${header("bHd", 1, "WEATHER CHAMBER")}
<g id="b2012"><g transform="translate(865 336) rotate(4)"><g class="cut"><rect x="-92" y="-42" width="184" height="84" fill="${C.paper}"/></g>${tw(0, 22, 62, "2012", C.stamp)}</g></g>
${board(110, 430, 840, 690, C.steel, "#3B5560")}
<rect x="160" y="490" width="430" height="470" fill="#8FB3C4"/><rect x="160" y="868" width="430" height="18" fill="${C.kraftD}"/>
${[260, 375, 490].map((x, i) => `<g class="bBall">${at(x, 818, 1, ballP("bb" + i, 50))}</g>`).join("")}
<g id="bDoor"><rect x="160" y="490" width="430" height="470" fill="${C.sky2}" opacity=".35" stroke="${C.paper}" stroke-width="14"/><rect x="552" y="680" width="16" height="90" rx="6" fill="${C.paper}"/>${DROPS.map(([x, y]) => wdrop("bDrop", x, y, 1)).join("")}</g>
${tx(775, 548, 46, "HUMIDITY", C.paper)}
<g class="cut"><circle cx="775" cy="690" r="112" fill="${C.paper}"/></g>${ticks}${tx(714, 742, 32, "0", C.ink)}${tx(836, 742, 32, "100", C.ink)}
<g id="bNeedle"><line x1="775" y1="690" x2="775" y2="606" stroke="${C.stamp}" stroke-width="10" stroke-linecap="round"/></g><circle cx="775" cy="690" r="14" fill="${C.ink}"/>
<g id="bR0"><g class="cut"><rect x="670" y="850" width="210" height="96" rx="10" fill="${C.paper}"/></g>${tx(775, 925, 70, "0%", C.ink)}</g>
<g id="bR100"><g class="cut"><rect x="670" y="850" width="210" height="96" rx="10" fill="${C.paper}"/></g>${tx(775, 925, 70, "100%", C.stamp)}</g>
${at(170, 1150, 0.4, guy("bSci", SCI))}`, C.green));

// ---------- 2 · LASER SCAN ----------
put("sC", svg(`${header("cHd", 2, "LASER SCAN")}${card(70, 420, 940, 820)}
<g class="cut"><rect x="190" y="452" width="280" height="76" rx="14" fill="${C.steel}"/></g><rect x="296" y="528" width="68" height="16" rx="4" fill="${C.stamp}"/>
<ellipse cx="330" cy="944" rx="170" ry="28" fill="#9AA3AB"/><rect x="292" y="962" width="76" height="56" fill="#6B7780"/><rect x="200" y="1012" width="260" height="22" rx="8" fill="#6B7780"/>
<g id="cBig">${at(330, 810, 1, ballP("cbb", 125))}</g>
<g id="cLaser" opacity="0"><rect x="160" y="548" width="340" height="8" fill="${C.stamp}"/></g>
${[640, 770, 900].map((x, i) => `<g class="cBall">${at(x, 590, 1, ballP("cs" + i, 38))}</g>`).join("")}
${[640, 770, 900].map((x) => tick("cTick", x + 30, 624, 20)).join("")}
<g id="cCmp"><g id="cDry"><circle cx="780" cy="880" r="95" fill="none" stroke="${C.ink}" stroke-width="10"/></g><g id="cHum"><circle cx="780" cy="880" r="95" fill="none" stroke="${C.blue}" stroke-width="10" stroke-dasharray="22 16"/></g>
<path d="M600 1062 H660" stroke="${C.ink}" stroke-width="10"/>${tw(674, 1072, 32, "DRY", C.ink, "start")}<path d="M780 1062 H840" stroke="${C.blue}" stroke-width="10" stroke-dasharray="18 12"/>${tw(854, 1072, 32, "HUMID", C.ink, "start")}</g>
${stampAt("cSt", 780, 880, -8, "NO CHANGE", 400, 120)}`, C.green));

// ---------- 3 · THE SWING (top-down pitch) ----------
const D0 = [160, 720], D1 = [680, 728], DD = [915, 640], DH = [915, 652];
put("sD", svg(`${header("dHd", 3, "THE SWING")}${card(70, 420, 940, 640)}
<g class="cut"><rect x="100" y="560" width="840" height="320" rx="8" fill="${C.kraftD}" transform="translate(0 10)"/><rect x="100" y="560" width="840" height="320" rx="8" fill="${C.kraft2}"/></g>
<rect x="130" y="560" width="6" height="320" fill="${C.paper}"/><rect x="900" y="560" width="6" height="320" fill="${C.paper}"/>
${[0, 1, 2].map((i) => `<rect x="912" y="${720 - 26 + i * 20}" width="18" height="12" rx="3" fill="${C.paper}"/>`).join("")}
<circle cx="160" cy="720" r="30" fill="${C.navy}"/>${tw(160, 730, 30, "R", C.paper)}
${tw(110, 928, 28, "BOWLER", C.ink, "start")}${tw(935, 928, 28, "BATTER", C.ink, "end")}
${drawPath("dPB", qD(D0, D1, DD), C.blue)}${drawPath("dPH", qD(D0, D1, DH), COL[2])}
<g id="dBB" opacity="0">${ballP("dbb", 20)}</g><g id="dBH" opacity="0">${ballP("dbh", 20)}</g>
<path d="M110 985 H170" stroke="${C.blue}" stroke-width="14" stroke-linecap="round"/>${tw(185, 995, 30, "DRY", C.ink, "start")}
<path d="M320 985 H380" stroke="${COL[2]}" stroke-width="14" stroke-linecap="round"/>${tw(395, 995, 30, "100% HUMID", C.ink, "start")}
${tw(955, 995, 28, "(swing exaggerated)", C.ink, "end")}
<g id="dLess"><g class="cut"><rect x="600" y="770" width="250" height="56" fill="${C.paper}"/></g>${tw(725, 808, 32, "LESS SWING", C.stamp)}</g>
<g id="dRuler"><path d="M940 634 H956 M948 634 V658 M940 658 H956" stroke="${C.ink}" stroke-width="5" fill="none"/><line x1="850" y1="540" x2="942" y2="628" stroke="${C.ink}" stroke-width="5"/>
<g class="cut"><rect x="636" y="462" width="264" height="84" rx="8" fill="${C.gold}"/></g>${tw(654, 514, 28, "about", C.ink, "start")}${tx(840, 526, 58, "5 MM", C.ink)}</g>`, C.green));

// ---------- THE SEAM (macro) ----------
const SR = 175;
const seamGold = `<clipPath id="eSeamC"><circle r="${SR}"/></clipPath><g id="eSeamG" opacity="0" clip-path="url(#eSeamC)"><path d="M0 ${-SR} Q${SR * 0.34} 0 0 ${SR}" stroke="${C.gold}" stroke-width="${SR * 0.32}" fill="none"/>${[-0.09, 0.09].map((k) => `<path d="M${SR * k} ${-SR * 0.98} Q${SR * (k + 0.34)} 0 ${SR * k} ${SR * 0.98}" stroke="${C.paper}" stroke-width="${SR * 0.035}" fill="none" stroke-dasharray="${SR * 0.07} ${SR * 0.06}"/>`).join("")}</g>`;
let eDialTicks = "";
for (let a = -90; a <= 90; a += 30) {
  const r = (a * Math.PI) / 180, s = Math.sin(r), c = Math.cos(r);
  eDialTicks += `<line x1="${(805 + 92 * s).toFixed(1)}" y1="${(860 - 92 * c).toFixed(1)}" x2="${(805 + 110 * s).toFixed(1)}" y2="${(860 - 110 * c).toFixed(1)}" stroke="${C.ink}" stroke-width="6"/>`;
}
put("sE", svg(`${card(70, 400, 940, 830)}
<defs><clipPath id="eClip"><rect x="70" y="400" width="940" height="830" rx="20"/></clipPath></defs>
<g clip-path="url(#eClip)">${[[560, 0], [625, 0], [895, 18], [960, 18]].map(([y, a]) => `<path class="eRib" d="${waveD(90, 990, y, a, 8)}" stroke="${RIB}" stroke-width="14" fill="none" stroke-linecap="round"/>`).join("")}</g>
<g id="eBallW"><path id="eRef" d="M400 450 V1070" stroke="${C.ink}" stroke-width="8" stroke-dasharray="1 16" stroke-linecap="round" fill="none" opacity="0"/>
<g id="eBall"><g transform="translate(400 760)">${ballP("ebb", SR)}${seamGold}</g></g>
<g id="eAng"><path d="M400 500 A260 260 0 0 1 488.9 515.7" stroke="${C.stamp}" stroke-width="10" fill="none" stroke-linecap="round"/>${tx(515, 520, 80, "20°", C.stamp, "start")}</g></g>
${qmark("eQ1", 170, 520, 0.8)}${qmark("eQ2", 660, 520, 0.8)}
<g id="eDial"><g class="cut"><rect x="660" y="660" width="290" height="300" rx="18" fill="${C.kraft}"/></g>
<path d="M695 860 A110 110 0 0 1 915 860" stroke="${C.ink}" stroke-width="10" fill="none"/>${eDialTicks}
<g id="eNeedle"><line x1="805" y1="860" x2="805" y2="778" stroke="${C.stamp}" stroke-width="10" stroke-linecap="round"/></g><circle cx="805" cy="860" r="13" fill="${C.ink}"/>
<g id="e70">${tx(805, 935, 56, "70 MPH", C.ink)}</g></g>`, C.green));

// ---------- THEORY: calmer air ----------
put("sF", svg(`${grass(1180)}
<g id="fCloudW">${cloudG("fCloud", 540, 600, 1.5)}${cloudG("fCloudQ", 540, 600, 1.5, tx(-10, 12, 150, "?", C.paper))}</g>
${[1, 2, 3].map((i) => `<path id="fRib${i}" class="fRib" d="${waveD(140, 700, 690 + i * 70, 24, 6)}" stroke="${C.paper}" stroke-width="14" fill="none" stroke-linecap="round"/>`).join("")}
<g id="fTh"><g class="cut"><rect x="120" y="1000" width="540" height="110" rx="10" fill="${C.paper}"/></g>${tw(390, 1068, 40, "THEORY: CALMER AIR", C.ink)}</g>
${stampAt("fSt", 390, 1175, -6, "NOT PROVEN", 440, 120)}
${at(840, 1050, 0.5, guy("fSci", SCI))}`, C.sky));

// ---------- ON TV ----------
put("sG", svg(`<rect y="1150" width="1080" height="770" fill="${C.wood}"/>
<g class="cut"><rect x="110" y="380" width="860" height="620" rx="34" fill="${C.ink}"/></g>
<rect x="150" y="420" width="780" height="520" rx="12" fill="${C.sky}"/><rect x="150" y="800" width="780" height="140" fill="${C.pitch}"/>
${cloudG("gCloud", 540, 640, 1.1)}
<rect x="180" y="450" width="130" height="54" rx="6" fill="${C.stamp}"/>${tx(245, 492, 40, "LIVE", C.paper)}
<rect x="470" y="1000" width="140" height="70" fill="#2A2A2A"/><rect x="360" y="1066" width="360" height="24" rx="10" fill="#2A2A2A"/>
<g id="gBall">${at(720, 1000, 1, `<g transform="rotate(20)">${ballP("gbb", 150)}</g>`)}</g>
<g id="gTag">${board(150, 1060, 330, 100, C.gold, "#B98A1F")}${tx(315, 1134, 70, "THE SEAM", C.ink)}</g>`, C.kraft2));

// ---------- GAG: the cloud in sunglasses, shrugging ----------
const gagInner = `<g id="gagAL"><line x1="-178" y1="-4" x2="-240" y2="-70" stroke="${GREYD}" stroke-width="24" stroke-linecap="round"/><circle cx="-240" cy="-70" r="20" fill="${GREY}"/></g>
<g id="gagAR"><line x1="158" y1="-4" x2="220" y2="-70" stroke="${GREYD}" stroke-width="24" stroke-linecap="round"/><circle cx="220" cy="-70" r="20" fill="${GREY}"/></g>
<rect x="-118" y="-78" width="88" height="54" rx="18" fill="${C.ink}"/><rect x="0" y="-78" width="88" height="54" rx="18" fill="${C.ink}"/><rect x="-34" y="-64" width="38" height="10" fill="${C.ink}"/>
<path d="M-62 2 Q-14 30 34 2" stroke="${C.ink}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
put("g1", svg(`${grass(1180)}${cloudG("gagCloud", 560, 820, 1.9, gagInner)}`, C.sky));
