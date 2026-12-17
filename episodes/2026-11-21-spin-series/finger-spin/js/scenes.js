// ---------- Finger spin explainer: one "slide" scene, content animated in and out ----------
// View: from above. Bowler end left, batter end right. OFF side up, LEG side down (right-hand batter).
const COL = { 1: "#2F5DA8", 2: "#D9822B", 3: "#2E7D32", 4: "#C1121F", 5: "#6B4A8E" };
const R0 = 150, R1 = 460, PX = 600, XE = 960; // release, pitching point, stump line
const DEL = {
  1: [{ id: "1", dy: 130 }],
  2: [{ id: "2", dy: -130 }],
  3: [{ id: "3", dy: 0 }],
  4: [{ id: "4", dy: -40 }],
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

// ---- pitch card (top): the path from above, with comparison lines ----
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
    dots += dotted(o.id, o.dy, c);
    paths += solid(o.id, o.dy, c, 14);
    badges += badge("bd" + o.id, 1010, R1 + o.dy, k, c);
    balls += `<g id="bl${o.id}" opacity="0">${ballP("blb" + o.id, 20)}</g>`;
  }));
const gen = `<path id="solG" d="${pd(95)}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="#8A8A8A" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g id="blG" opacity="0">${ballP("blbG", 20)}</g><g id="gtag">${tagChip(770, 336, "TURN", C.paper)}</g>`;
const titles = [
  ["t0", "THE MYTH: SPINNERS JUST TURN IT"], ["t0b", "5 TRICKS OF FINGER SPIN"], ["t1", "1 · OFF BREAK (right-arm)"], ["t2", "2 · LEFT-ARM ORTHODOX"],
  ["t3", "3 · ARM BALL"], ["t4", "4 · DOOSRA (off spinner)"], ["t5", "5 · CARROM BALL"],
].map(([id, s]) => `<g id="${id}">${tw(70, 256, 32, s, C.ink, "start")}</g>`).join("");
const sideTags = [["tgSaq", "SAQLAIN MUSHTAQ"], ["tgIve", "JACK IVERSON"], ["tgMen", "AJANTHA MENDIS"]]
  .map(([id, s]) => `<g id="${id}">${tagChip(1010 - (s.length * 22 + 36), 214, s)}</g>`).join("");

const pitchCard = `<g class="cut"><rect x="40" y="190" width="1000" height="560" rx="20" fill="${C.paper}"/></g>${titles}${strip}${dots}${paths}${gen}${badges}${balls}${sideTags}
<g transform="translate(540 460) rotate(-8)"><g id="myth">${stampP("mythS", "MYTH", 420, 150)}</g></g>`;

// ---- graph card: direction of turn vs a right-hand batter (direction, not amount) ----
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

// ---- grip card (bottom-left); content is drawn around y=1195 and lifted into the card with translate(0 140) ----
const skin = "#E9B990", skin2 = "#D69E73";
const finger = (x, y, rot, w = 26, h = 50) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${skin}" stroke="${skin2}" stroke-width="5" transform="rotate(${rot} ${x} ${y})"/>`;
const topFingers = finger(250, 1128, -8) + finger(312, 1128, 8);
const rollArc = (col = C.ink) => `<path d="M368 1120 A108 108 0 0 1 368 1270" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/>${arrowHead(368, 1270, 135, col)}`;
const gball = ballP("gb", 92);
const GL = (s) => tw(280, 1322, 26, s, C.ink);
const gripGroups = {
  1: topFingers + rollArc() + GL("FINGERS ROLL OVER"),
  2: `<g transform="translate(560 0) scale(-1 1)">${topFingers + rollArc()}</g>` + GL("SAME ACTION, MIRRORED"),
  3: topFingers + `<path d="M385 1195 L470 1195" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>${arrowHead(480, 1195, 0)}` + GL("NO ROLL: SKIDS ON"),
  4: `<path d="M385 1195 Q430 1195 470 1255" stroke="${COL[1]}" stroke-width="10" fill="none" stroke-linecap="round"/>${arrowHead(470, 1255, 55, COL[1])}<path d="M385 1195 Q430 1195 470 1135" stroke="${COL[4]}" stroke-width="10" fill="none" stroke-linecap="round"/>${arrowHead(470, 1135, -55, COL[4])}` + GL("SAME LOOK, OTHER WAY"),
  5: `<path d="M352 1092 Q382 1140 322 1170" stroke="${skin2}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M352 1092 Q382 1140 322 1170" stroke="${skin}" stroke-width="44" fill="none" stroke-linecap="round"/>${finger(262, 1262, 20, 30, 42)}<path id="flick" d="M395 1130 Q440 1170 410 1228" stroke="${C.ink}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="1 14"/>${arrowHead(410, 1228, 110)}` + GL("THUMB + BENT MIDDLE FINGER"),
};
const gripCard = `<g id="gc"><g class="cut"><rect x="40" y="1160" width="480" height="360" rx="20" fill="${C.paper}"/></g><g transform="translate(0 140)">${tw(70, 1076, 26, "GRIP / RELEASE", C.ink, "start")}<g transform="translate(280 1195)">${gball}</g>
${[1, 2, 3, 4, 5].map((k) => `<g id="gr${k}">${gripGroups[k]}</g>`).join("")}</g></g>`;

// ---- compare card (bottom-right): mini path diagrams ----
const mR = [630, 1195], mP = [790, 1195], mE = 985;
const mini = (items, label) => {
  let s = `${tw(590, 1076, 24, label, C.ink, "start")}`;
  items.forEach(([dy, col, kind]) => {
    const d = `M${mR[0]} ${mR[1]} L${mP[0]} ${mP[1]} L${mE} ${mR[1] + dy * 0.5}`;
    s += kind === "dot"
      ? `<path d="${d}" stroke="${col}" stroke-width="7" stroke-dasharray="1 14" stroke-linecap="round" fill="none"/>`
      : `<path d="${d}" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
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

// ---- quiz layer (covers graph + bottom cards at the end) ----
const QD = [["1", "OFF BREAK", "turns IN"], ["2", "ORTHODOX", "turns AWAY"], ["3", "ARM BALL", "no turn"], ["4", "DOOSRA", "turns AWAY"], ["5", "CARROM BALL", "either way"]];
const quiz = `<g id="qz"><g class="cut"><rect x="40" y="770" width="1000" height="750" rx="20" fill="${C.paper}"/></g>
${QD.map(([n, s, d], i) => {
    const cy = 880 + i * 135;
    return `<g id="qr${n}"><rect id="qh${n}" x="62" y="${cy - 58}" width="956" height="116" rx="14" fill="${C.gold}" opacity="0"/><circle cx="135" cy="${cy}" r="44" fill="${COL[n]}"/>${tx(135, cy + 19, 54, n, C.paper)}${tx(215, cy + 26, 72, s, C.ink, "start")}${tw(1000, cy + 11, 30, d, C.ink, "end")}</g>`;
  }).join("")}</g>`;

const head = `<g id="hd1">${tagChip(50, 66, "FINGER SPIN")}</g><g id="hd2">${tagChip(1030 - (20 * 22 + 36), 66, "VS RIGHT-HAND BATTER")}</g>`;
put("sS", svg(`<rect width="1080" height="1920" fill="${C.green}"/>${head}${pitchCard}${graphCard}${gripCard}${cmpCard}${quiz}<g id="blRef" opacity="0">${ballP("blbRef", 20)}</g>`, C.green));
