// ---------- Finger spin explainer v2: intro crowd, explainer slide with corner characters, cutaways ----------
// Slide view: from above. Bowler end left, batter end right. OFF side up, LEG side down (right-hand batter).
const COL = { 1: "#2F5DA8", 2: "#D9822B", 3: "#2E7D32", 4: "#C1121F", 5: "#6B4A8E" };
const R0 = 150, R1 = 460, PX = 600, XE = 960;
const DEL = {
  1: [{ id: "1", dy: 130 }], 2: [{ id: "2", dy: -130 }], 3: [{ id: "3", dy: 0 }], 4: [{ id: "4", dy: -40 }],
  5: [{ id: "5a", dy: 85 }, { id: "5b", dy: -85 }],
};
const colOf = (id) => COL[id[0]];
const pd = (dy) => `M${R0} ${R1} L${PX} ${R1} L${XE} ${R1 + dy}`;
const solid = (id, dy, col, w = 14) =>
  `<path id="sol${id}" d="${pd(dy)}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const dotted = (id, dy, col) =>
  `<path id="dot${id}" d="${pd(dy)}" stroke="${col}" stroke-width="9" stroke-dasharray="1 17" stroke-linecap="round" fill="none" opacity="0"/>`;
const badge = (id, x, y, n, col) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="19" fill="${col}"/>${tx(x, y + 9, 26, n, C.paper)}</g>`;
const arrowHead = (x, y, a, col = C.ink, s = 22) =>
  `<polygon points="0,0 ${-s},${-s * 0.6} ${-s},${s * 0.6}" fill="${col}" transform="translate(${x} ${y}) rotate(${a})"/>`;

// ---------- cast ----------
const PAK = { cap: C.pak, band: "#1F5A24", btn: C.paper, shirt: C.pak, collar: "#1F5A24", skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B", long: 1 };
const AUS1 = { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.gold, collar: "#174D3A", hair: "#B0804C", stubble: 1 };
const AUS2 = { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.gold, collar: "#174D3A", hair: "#5A3A22", stubble: 1 };
const NZ = { cap: "#1B1B1B", band: "#000", btn: C.paper, shirt: "#1B1B1B", collar: C.paper, hair: "#5A3A22", beard: 1 };
const GEN = { cap: C.navy, band: "#101A24", btn: C.gold, shirt: C.blue, collar: "#1F3E73", hair: "#3A2616" };
const IND = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B", stubble: 1 };
const ENG = { cap: C.navy, band: "#101A24", btn: "#C9A25E", shirt: "#EFE8D6", hair: "#6A4A2A", bigNose: 1 };
const SL = { cap: "#22418F", band: "#16306B", btn: C.gold, shirt: "#22418F", collar: C.gold, skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B", long: 1 };
const VINT = { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.paper, collar: "#DDD5C0", hair: "#6A4A2A" };
const skinOf = (t) => t.skin || "#E9B990";
// a character: wrapper (positioned with gsap) > bob group > guy rig. withArm adds the left bowling arm holding a ball.
const person = (id, team, withArm = false) =>
  `<g id="${id}w"><g class="bob">${guy(id, { ...team, m: "flat", arms: withArm ? arm(id + "arm", 190, 290, 110, 330, team.shirt, skinOf(team), ballP(id + "hb", 46)) : "" })}</g></g>`;
const qmark = (id, x, y, s = 1) =>
  `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})"><g class="cut"><circle r="52" fill="${C.kraft}"/></g>${tx(0, 38, 100, "?", C.stamp)}</g></g>`;

// ---------- INTRO: a crowd of characters wondering about spin ----------
const ICAST = [["i1", IND], ["i2", AUS1], ["i3", PAK], ["i4", ENG], ["i5", SL], ["i6", NZ], ["i7", GEN]];
const iboard = (id, l1, l2, red) => `<g id="${id}">${board(170, 150, 740, 480, C.kraft, C.kraftD)}${tape(470, 128, 150, -3)}${tx(540, 360, 156, l1, C.ink)}${tx(540, 540, 156, l2, red || C.stamp)}</g>`;
let confetti = "";
for (let i = 0; i < 16; i++) {
  const c = [C.stamp, C.gold, C.paper, C.kraft, C.blue][i % 5], a = rnd() * 6.28, r = 20 + rnd() * 30;
  confetti += `<polygon class="conf" points="0,${-r} ${r * 0.6},${r * 0.5} ${-r * 0.5},${r * 0.7}" fill="${c}"/>`;
}
const numChip = (id, x, y, n) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="42" fill="${COL[n]}"/>${tx(x, y + 18, 54, n, C.paper)}</g>`;
put("sI", svg(`<rect width="1080" height="1920" fill="${C.sky}"/>${cloud(180, 90, 1.0)}${cloud(930, 70, 0.9)}${crowd(690, 2)}${grass(840)}
${iboard("iB1", "SPINNERS", "JUST TURN?")}${iboard("iB2", "5 TRICKS", "OF FINGER SPIN", C.blue)}
<g id="iSpin"><g transform="translate(900 700)"><circle r="50" fill="${C.paper}"/>${ballP("iSpinB", 30)}<path d="M-62 -10 A62 62 0 0 1 20 -60" stroke="${C.ink}" stroke-width="9" fill="none" stroke-linecap="round"/>${arrowHead(24, -58, 20, C.ink, 20)}</g></g>
${ICAST.map(([id, t]) => person(id, t)).join("")}
${[["q1", 170, 690], ["q2", 910, 690], ["q3", 270, 1100], ["q4", 810, 1100], ["q5", 80, 1230], ["q6", 1000, 1230]].map(([id, x, y]) => qmark(id, x, y, 0.8)).join("")}
${[1, 2, 3, 4, 5].map((n) => numChip("nc" + n, [170, 540, 910, 330, 750][n - 1], [700, 690, 700, 1090, 1090][n - 1], n)).join("")}
<g transform="translate(540 400) rotate(-8)"><g id="iSt">${stampP("iStp", "WRONG", 600, 190)}</g></g>
<g transform="translate(540 400)">${confetti}</g>`, C.sky));

// ---------- SLIDE (all explainer panels, scaled to leave room for corner characters) ----------
const strip = `<g class="cut"><rect x="90" y="320" width="900" height="280" rx="8" fill="${C.kraftD}" transform="translate(0 10)"/><rect x="90" y="320" width="900" height="280" rx="8" fill="${C.kraft2}"/></g>
<rect x="125" y="320" width="6" height="280" fill="${C.paper}"/><rect x="925" y="320" width="6" height="280" fill="${C.paper}"/>
${[0, 1, 2].map((i) => `<rect x="944" y="${R1 - 26 + i * 20}" width="18" height="12" rx="3" fill="${C.paper}"/>`).join("")}
<circle cx="${R0}" cy="${R1}" r="32" fill="${C.navy}"/>${tw(R0, R1 + 9, 26, "R", C.paper)}${tw(R0, 560, 24, "RELEASE", C.ink)}
<g id="pmk"><circle cx="${PX}" cy="${R1}" r="16" fill="${C.kraftD}"/><path d="M${PX - 9} ${R1 - 9} L${PX + 9} ${R1 + 9} M${PX + 9} ${R1 - 9} L${PX - 9} ${R1 + 9}" stroke="${C.paper}" stroke-width="5" stroke-linecap="round"/></g>
${tw(100, 308, 26, "OFF SIDE · turns AWAY ↑", C.ink, "start")}${tw(100, 636, 26, "LEG SIDE · turns IN ↓", C.ink, "start")}${tw(1010, 636, 22, "(turn exaggerated)", C.ink, "end")}
<path d="M100 686 L170 686" stroke="${C.ink}" stroke-width="9" stroke-dasharray="1 17" stroke-linecap="round"/>${tw(188, 695, 24, "STRAIGHT BALL", C.ink, "start")}
<path d="M470 686 L540 686" stroke="${C.blue}" stroke-width="14" stroke-linecap="round"/>${tw(558, 695, 24, "THIS BALL", C.ink, "start")}
<path d="M760 686 L830 686" stroke="${C.blue}" stroke-width="9" stroke-dasharray="1 17" stroke-linecap="round"/>${tw(848, 695, 24, "EARLIER", C.ink, "start")}
<path id="ref" d="M${R0} ${R1} L${XE} ${R1}" stroke="${C.ink}" stroke-width="9" stroke-dasharray="1 17" stroke-linecap="round" fill="none"/>`;
let paths = "", dots = "", badges = "", balls = "";
Object.entries(DEL).forEach(([k, arr]) =>
  arr.forEach((o) => {
    const c = colOf(o.id);
    dots += dotted(o.id, o.dy, c); paths += solid(o.id, o.dy, c, 14);
    badges += badge("bd" + o.id, 1010, R1 + o.dy, k, c);
    balls += `<g id="bl${o.id}" opacity="0">${ballP("blb" + o.id, 20)}</g>`;
  }));
const titles = [["t1", "1 · OFF BREAK (right-arm)"], ["t2", "2 · LEFT-ARM ORTHODOX"], ["t3", "3 · ARM BALL"], ["t4", "4 · DOOSRA (off spinner)"], ["t5", "5 · CARROM BALL"]]
  .map(([id, s]) => `<g id="${id}">${tw(70, 256, 32, s, C.ink, "start")}</g>`).join("");
const pitchCard = `<g class="cut"><rect x="40" y="190" width="1000" height="560" rx="20" fill="${C.paper}"/></g>${titles}${strip}${dots}${paths}${badges}${balls}`;

const ROWS = [["1", "OFF BREAK", 0.75], ["2", "ORTHODOX", -0.75], ["3", "ARM BALL", 0], ["4", "DOOSRA", -0.75], ["5", "CARROM", 0]];
const gx = (d) => 700 + d * 250, gy = (i) => 905 + i * 46;
const graphCard = `<g class="cut"><rect x="40" y="770" width="1000" height="372" rx="20" fill="${C.paper}"/></g>
${tw(70, 814, 26, "TURN vs RIGHT-HAND BATTER", C.ink, "start")}${tw(1010, 814, 22, "(direction, not amount)", C.ink, "end")}
${tw(675, 856, 26, "← AWAY", C.ink, "end")}${tw(725, 856, 26, "IN →", C.ink, "start")}
${ROWS.map((r, i) => `<line x1="330" y1="${gy(i)}" x2="1010" y2="${gy(i)}" stroke="#DDD5C0" stroke-width="3"/>`).join("")}
<line x1="700" y1="872" x2="700" y2="1100" stroke="${C.ink}" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>${tw(700, 1130, 22, "STRAIGHT", C.ink)}
${ROWS.map((r, i) => `<g id="rl${r[0]}">${tw(70, gy(i) + 9, 28, r[0] + " " + r[1], COL[r[0]], "start")}</g>`).join("")}
${ROWS.map((r, i) => r[0] === "5"
    ? `<g id="dt5"><rect x="${gx(-0.75)}" y="${gy(i) - 12}" width="${gx(0.75) - gx(-0.75)}" height="24" rx="12" fill="${COL[5]}" opacity=".35" stroke="${COL[5]}" stroke-width="4" stroke-dasharray="10 8"/><circle cx="${gx(0)}" cy="${gy(i)}" r="14" fill="${COL[5]}" stroke="${C.ink}" stroke-width="3"/></g>`
    : `<g id="dt${r[0]}"><circle cx="${gx(r[2])}" cy="${gy(i)}" r="15" fill="${COL[r[0]]}" stroke="${C.ink}" stroke-width="3"/></g>`).join("")}`;

const skin = "#E9B990", skin2 = "#D69E73";
const finger = (x, y, rot, w = 26, h = 50) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${skin}" stroke="${skin2}" stroke-width="5" transform="rotate(${rot} ${x} ${y})"/>`;
const topFingers = finger(250, 1128, -8) + finger(312, 1128, 8);
const rollArc = (col = C.ink) => `<path d="M368 1120 A108 108 0 0 1 368 1270" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/>${arrowHead(368, 1270, 135, col)}`;
const GL = (s) => tw(280, 1322, 26, s, C.ink);
const gripGroups = {
  1: topFingers + rollArc() + GL("FINGERS ROLL OVER"),
  2: `<g transform="translate(560 0) scale(-1 1)">${topFingers + rollArc()}</g>` + GL("SAME ACTION, MIRRORED"),
  3: topFingers + `<path d="M385 1195 L470 1195" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>${arrowHead(480, 1195, 0)}` + GL("NO ROLL: SKIDS ON"),
  4: `<path d="M385 1195 Q430 1195 470 1255" stroke="${COL[1]}" stroke-width="10" fill="none" stroke-linecap="round"/>${arrowHead(470, 1255, 55, COL[1])}<path d="M385 1195 Q430 1195 470 1135" stroke="${COL[4]}" stroke-width="10" fill="none" stroke-linecap="round"/>${arrowHead(470, 1135, -55, COL[4])}` + GL("SAME LOOK, OTHER WAY"),
  5: `<path d="M352 1092 Q382 1140 322 1170" stroke="${skin2}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M352 1092 Q382 1140 322 1170" stroke="${skin}" stroke-width="44" fill="none" stroke-linecap="round"/>${finger(262, 1262, 20, 30, 42)}<path id="flick" d="M395 1130 Q440 1170 410 1228" stroke="${C.ink}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="1 14"/>${arrowHead(410, 1228, 110)}` + GL("THUMB + BENT MIDDLE FINGER"),
};
const gripCard = `<g id="gc"><g class="cut"><rect x="40" y="1160" width="480" height="360" rx="20" fill="${C.paper}"/></g><g transform="translate(0 140)">${tw(70, 1076, 26, "GRIP / RELEASE", C.ink, "start")}<g transform="translate(280 1195)">${ballP("gb", 92)}</g>
${[1, 2, 3, 4, 5].map((k) => `<g id="gr${k}">${gripGroups[k]}</g>`).join("")}</g></g>`;
const mR = [630, 1195], mP = [790, 1195], mE = 985;
const mini = (items, label) => {
  let s = tw(590, 1076, 24, label, C.ink, "start");
  items.forEach(([dy, col, kind]) => {
    const d = `M${mR[0]} ${mR[1]} L${mP[0]} ${mP[1]} L${mE} ${mR[1] + dy * 0.5}`;
    s += kind === "dot" ? `<path d="${d}" stroke="${col}" stroke-width="7" stroke-dasharray="1 14" stroke-linecap="round" fill="none"/>` : `<path d="${d}" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  return s;
};
const cmpGroups = {
  1: mini([[0, C.ink, "dot"], [130, COL[1], "sol"]], "OFF BREAK vs STRAIGHT"),
  2: mini([[130, COL[1], "dot"], [-130, COL[2], "sol"]], "MIRROR OF AN OFF BREAK"),
  3: mini([[130, COL[1], "dot"], [0, COL[3], "sol"]], "SAME LOOK. NO TURN."),
  4: mini([[130, COL[1], "dot"], [-40, COL[4], "sol"]], "SAME ACTION. OPPOSITE."),
  5: mini([[85, COL[5], "sol"], [-85, COL[5], "sol"], [0, COL[5], "sol"]], "EITHER WAY. OR STRAIGHT."),
};
const cmpCard = `<g id="cc"><g class="cut"><rect x="560" y="1160" width="480" height="360" rx="20" fill="${C.paper}"/></g><g transform="translate(0 140)">
<g class="cut"><rect x="600" y="1115" width="400" height="160" rx="6" fill="${C.kraft2}"/></g>
${[0, 1, 2].map((i) => `<rect x="976" y="${1195 - 16 + i * 16 - 5}" width="14" height="10" rx="2" fill="${C.paper}"/>`).join("")}
${[1, 2, 3, 4, 5].map((k) => `<g id="cm${k}">${cmpGroups[k]}</g>`).join("")}</g></g>`;
const QD = [["1", "OFF BREAK", "turns IN"], ["2", "ORTHODOX", "turns AWAY"], ["3", "ARM BALL", "no turn"], ["4", "DOOSRA", "turns AWAY"], ["5", "CARROM BALL", "either way"]];
const quiz = `<g id="qz"><g class="cut"><rect x="40" y="770" width="1000" height="750" rx="20" fill="${C.paper}"/></g>
${QD.map(([n, s, d], i) => {
    const cy = 880 + i * 135;
    return `<g id="qr${n}"><rect id="qh${n}" x="62" y="${cy - 58}" width="956" height="116" rx="14" fill="${C.gold}" opacity="0"/><circle cx="135" cy="${cy}" r="44" fill="${COL[n]}"/>${tx(135, cy + 19, 54, n, C.paper)}${tx(215, cy + 26, 72, s, C.ink, "start")}${tw(1000, cy + 11, 30, d, C.ink, "end")}</g>`;
  }).join("")}</g>`;
const head = `<g id="hd1">${tagChip(50, 66, "FINGER SPIN")}</g><g id="hd2">${tagChip(1030 - (20 * 22 + 36), 66, "VS RIGHT-HAND BATTER")}</g>`;
// corner characters: one presenter per delivery (bottom-left), the batter who reacts (bottom-right)
const PRES = [["p1", IND], ["p2", ENG], ["p3", AUS1], ["p4", PAK], ["p5", SL]];
put("sS", svg(`<rect width="1080" height="1920" fill="${C.green}"/>
<g transform="translate(54 0) scale(0.9)">${head}${pitchCard}${graphCard}${gripCard}${cmpCard}${quiz}</g>
${PRES.map(([id, t]) => person(id, t, true)).join("")}${person("bt", GEN)}
<g id="blRef" opacity="0">${ballP("blbRef", 20)}</g>`, C.green));

// ---------- cutaway stage (behind the batter) for the arm-ball clip ----------
const SX = [470, 540, 610], SY = 1330;
const stage = () => `<rect width="1080" height="1920" fill="${C.sky}"/>${cloud(200, 300, 1.1)}${cloud(870, 230, 0.9)}${crowd(560, 2)}${grass(690)}
<polygon points="505,690 575,690 975,1440 105,1440" transform="translate(0 12)" fill="${C.kraftD}"/><polygon points="505,690 575,690 975,1440 105,1440" fill="${C.kraft2}"/>
<rect x="520" y="702" width="40" height="5" fill="${C.paper}"/><rect x="190" y="1326" width="700" height="9" fill="${C.paper}"/>`;
const stumpsSvg = (id) => SX.map((x, i) => `<g id="${id}s${i}" class="cut"><rect x="-17" y="-262" width="34" height="262" rx="7" fill="${C.paper}"/><rect x="-17" y="-262" width="9" height="262" fill="#DDD5C0"/></g>`).join("") +
  [0, 1].map((i) => `<g id="${id}b${i}" class="cut"><rect x="-36" y="-9" width="72" height="18" rx="6" fill="${C.gold}"/></g>`).join("");
const eP = [[719, 756, 0.5], [690, 860, 0.62], [660, 1000, 0.8], [620, 1150, 0.98], [560, 1260, 1.1], [545, 1315, 1.15]];
const eG = [[719, 756, 0.5], [690, 860, 0.62], [660, 1000, 0.8], [720, 1130, 0.98], [820, 1215, 1.1]];
const spl = (pts, n) => { const o = [], k = pts.length - 1; for (let i = 0; i <= n; i++) { const u = (i / n) * k, j = Math.min(Math.floor(u), k - 1), f = u - j; const P = (q) => pts[Math.max(0, Math.min(k, q))]; o.push([0, 1, 2].map((c) => { const a = P(j - 1)[c], b = P(j)[c], d = P(j + 1)[c], e = P(j + 2)[c]; return 0.5 * (2 * b + (-a + d) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (-a + 3 * b - 3 * d + e) * f * f * f); })); } return o; };
const eS = spl(eP, 12), eGS = spl(eG, 12);
const dstr = (s) => "M" + s.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L");
put("kE", svg(stage() + `<path id="eGhost" d="${dstr(eGS)}" pathLength="1" stroke-dasharray="0.012 0.03" stroke-dashoffset="0" stroke="${COL[1]}" stroke-width="12" fill="none" stroke-linecap="round" opacity="0"/>
<path id="eSolid" d="${dstr(eS)}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="${COL[3]}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  person("eb", AUS2, true) + stumpsSvg("e") + `<g id="efb" opacity="0">${ballP("efbb", 36)}</g>
<g id="eTagA">${tagChip(60, 250, "WHAT YOU EXPECT")}</g><g id="eTagB">${tagChip(60, 320, "WHAT YOU GET")}</g>
<circle cx="45" cy="276" r="9" fill="${COL[1]}"/><circle cx="45" cy="346" r="9" fill="${COL[3]}"/>`, C.sky));

// ---------- cutaway: mirror image (right-arm off break vs left-arm orthodox) ----------
put("kA", svg(`<rect width="1080" height="1920" fill="${C.green}"/>${cloud(180, 150, 0.8)}${cloud(900, 120, 0.7)}
<g class="cut"><rect x="40" y="250" width="1000" height="1180" rx="24" fill="${C.paper}"/></g>
<rect x="538" y="290" width="6" height="1100" fill="${C.ink}" stroke-dasharray="1 16" stroke-linecap="round"/><g id="aMir">${tagChip(405, 270, "MIRROR")}</g>
<g id="aTagL">${tagChip(70, 330, "RIGHT-ARM OFF BREAK")}</g><g id="aTagR">${tagChip(530 + 10, 330, "LEFT-ARM ORTHODOX")}</g>
<g transform="translate(290 900) scale(.7)">${person("aL", IND, true)}</g><g transform="translate(790 900) scale(-.7 .7)">${person("aR", ENG, true)}</g>
<path id="aArcL" d="M444 795 Q300 590 170 770" stroke="${COL[1]}" stroke-width="12" stroke-dasharray="1 18" stroke-linecap="round" fill="none" opacity="0"/>
<path id="aArcR" d="M636 795 Q780 590 910 770" stroke="${COL[2]}" stroke-width="12" stroke-dasharray="1 18" stroke-linecap="round" fill="none" opacity="0"/>`, C.green));

// ---------- cutaway: player cards (Saqlain; Iverson then Mendis) ----------
const playerBg = `<rect width="1080" height="1920" fill="${C.sky}"/>${cloud(170, 240, 1.0)}${cloud(930, 190, 0.9)}${crowd(980, 2)}${grass(1120)}`;
const pboard = (id, name, tag) => `<g id="${id}">${board(70, 330, 940, 230, C.kraft, C.kraftD)}${tape(470, 308, 150, -3)}${tx(540, 482, name.length > 14 ? 110 : 130, name, C.ink)}<g transform="translate(0 0)">${tagChip(540 - (tag.length * 22 + 36) / 2, 590, tag)}</g></g>`;
put("kB", svg(playerBg + pboard("bBd", "SAQLAIN MUSHTAQ", "PAKISTAN · FAMOUS FOR THE DOOSRA") +
  `<g transform="translate(540 1230) scale(.95)">${person("sq", PAK, true)}</g>
<path id="sqArc" d="M749 1088 Q870 800 990 930" stroke="${COL[4]}" stroke-width="12" stroke-dasharray="1 18" stroke-linecap="round" fill="none" opacity="0"/>
<g id="sqBall" opacity="0">${ballP("sqBb", 34)}</g>`, C.sky));
put("kC", svg(playerBg + pboard("cB1", "JACK IVERSON", "AUSTRALIA") + pboard("cB2", "AJANTHA MENDIS", "SRI LANKA · BROUGHT IT BACK") +
  `<g transform="translate(540 1230) scale(.95)">${person("iv", VINT, true)}</g><g transform="translate(540 1230) scale(.95)">${person("me", SL, true)}</g>
<g id="cBall" opacity="0">${ballP("cBb", 34)}</g><g id="cBurst">${star4("cfx", 860, 1050, 54, C.gold)}${star4("cfx", 940, 1110, 38, C.stamp)}${star4("cfx", 880, 980, 32, C.paper)}</g>`, C.sky));
