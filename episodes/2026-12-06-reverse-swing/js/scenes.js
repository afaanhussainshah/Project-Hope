// ---------- Reverse Swing: scenes ----------
const SHINE = "#D7262E", WORN = "#A8332A", ROUGH = "#7E352A", SEAM = "#F2E6C9", SKYB = "#BFD9E6", CREAM = "#E9E1CC";
const PAKW = { ...K.PAK, shirt: C.paper, collar: "#DDD5C0" };
const SARF = { ...PAKW, hair: "#2A1A10" };
const IMR = { ...PAKW, long: true, hair: "#2A1A10" };
const WAS = { ...K.PAK, stubble: true };
const WAQ = { ...K.PAK, skin: "#C98F62", sk2: "#B27A4F" };

// two-tone ball, seam vertical: shiny half left (#id+"sh"), rough half right (#id+"ro")
const SCUFF = [[0.3, -0.55], [0.55, -0.4], [0.4, -0.15], [0.72, -0.1], [0.28, 0.12], [0.58, 0.2], [0.42, 0.45], [0.7, 0.42], [0.33, 0.7], [0.82, 0.18], [0.5, -0.72], [0.62, 0.66]];
const rball = (id, r, o = {}) => {
  const [g0x, g0y] = pt(0, 0, r * 0.72, 150), [g1x, g1y] = pt(0, 0, r * 0.72, 196), [h0x, h0y] = pt(0, 0, r * 0.5, 160), [h1x, h1y] = pt(0, 0, r * 0.5, 182);
  let st = "";
  for (let k = -0.92; k <= 0.92; k += 0.14) st += `<line x1="${f1(-r * 0.15)}" y1="${f1(r * k)}" x2="${f1(-r * 0.09)}" y2="${f1(r * k)}" stroke="${C.ink}" stroke-width="${f1(r * 0.025)}"/><line x1="${f1(r * 0.09)}" y1="${f1(r * k)}" x2="${f1(r * 0.15)}" y2="${f1(r * k)}" stroke="${C.ink}" stroke-width="${f1(r * 0.025)}"/>`;
  const sc = SCUFF.map(([a, b], i) => `<line class="sc" x1="${f1(r * a)}" y1="${f1(r * b)}" x2="${f1(r * (a + 0.12))}" y2="${f1(r * (b + (i % 2 ? 0.06 : -0.05)))}" stroke="#C9A27A" stroke-width="${f1(r * 0.035)}" stroke-linecap="round"/>`).join("");
  return `<g id="${id}"><clipPath id="${id}k"><circle r="${r}"/></clipPath><g class="cut"><circle r="${r}" fill="${WORN}"/></g>
<g clip-path="url(#${id}k)"><g id="${id}sh"><rect x="${-r}" y="${-r}" width="${r}" height="${2 * r}" fill="${SHINE}"/>
<path d="M${f1(g0x)} ${f1(g0y)} A${f1(r * 0.72)} ${f1(r * 0.72)} 0 0 0 ${f1(g1x)} ${f1(g1y)}" stroke="#fff" stroke-width="${f1(r * 0.07)}" fill="none" stroke-linecap="round" opacity=".8"/>
<path d="M${f1(h0x)} ${f1(h0y)} A${f1(r * 0.5)} ${f1(r * 0.5)} 0 0 0 ${f1(h1x)} ${f1(h1y)}" stroke="#fff" stroke-width="${f1(r * 0.05)}" fill="none" stroke-linecap="round" opacity=".6"/></g>
<g id="${id}ro"><rect x="0" y="${-r}" width="${r}" height="${2 * r}" fill="${ROUGH}"/>${sc}</g>
<rect x="${f1(-r * 0.09)}" y="${-r}" width="${f1(r * 0.18)}" height="${2 * r}" fill="${SEAM}"/>${st}</g>
<circle r="${r}" fill="none" stroke="${C.ink}" stroke-width="${f1(Math.max(3, r * 0.03))}"/>
${o.words ? tw(-r * 0.5, r * 0.3, r * 0.16, "SHINY", C.paper, "middle", `id="${id}wS"`) + tw(r * 0.52, r * 0.3, r * 0.16, "ROUGH", C.paper, "middle", `id="${id}wR"`) : ""}</g>`;
};
const twinkles = (cls, pts) => pts.map(([x, y, r]) => star4(cls, x, y, r, "#fff")).join("");

// numbered beat card, top left
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;

// gold force arrow (#id), tail at x0, head at x1
const fArrow = (id, x0, x1, y) => {
  const d = Math.sign(x1 - x0), hb = x1 - d * 110;
  return `<g id="${id}" class="cut"><polygon points="${x0},${y - 30} ${hb},${y - 30} ${hb},${y - 66} ${x1},${y} ${hb},${y + 66} ${hb},${y + 30} ${x0},${y + 30}" fill="${C.gold}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/></g>`;
};

// ---------- airflow over a ball moving up the frame (air streams down past it) ----------
const AX = 540, AY = 860, AR = 230, RHO = 264;
const ribPts = (side, a1) => {
  const P = (a) => [AX + RHO * Math.cos((a * Math.PI) / 180), AY - RHO * Math.sin((a * Math.PI) / 180)];
  const a0 = side < 0 ? 150 : 30, [sx, sy] = P(a0), pts = [];
  for (let y = 440; y < sy; y += 20) pts.push([sx, y]);
  for (let a = a0; side < 0 ? a <= a1 : a >= a1; a += side < 0 ? 5 : -5) pts.push(P(a));
  const [ex, ey] = P(a1);
  for (let y = ey + 20; y <= 1290; y += 20) pts.push([ex, y]);
  return pts;
};
const wavy = (pts, A = 10) => pts.map(([x, y], i) => {
  const [px, py] = pts[Math.max(0, i - 1)], [nx, ny] = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(nx - px, ny - py) || 1, w = A * Math.sin(i * 1.5);
  return [x + (-(ny - py) / L) * w, y + ((nx - px) / L) * w];
});
const pth = (pts) => "M" + pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(" L");
const rib = (id, d, w = 18, col = C.paper) => `<g class="cut"><path id="${id}" d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const airSet = (p, tagN, tagS, rough) => {
  const outer = rib(p + "o1", "M150 440 Q110 860 160 1290", 12, "#E4EEF3") + rib(p + "o2", "M930 440 Q970 860 920 1290", 12, "#E4EEF3");
  const smooth = rib(p + "L", pth(ribPts(-1, 195))) + rib(p + "R", pth(ribPts(1, -70)));
  const turb = rough ? `<g id="${p}T">${rib(p + "wL", pth(wavy(ribPts(-1, 195))))}${rib(p + "wR", pth(wavy(ribPts(1, -70))))}</g>` : "";
  return svg(flat(SKYB) + outer + `<g id="${p}rib"><g id="${p}S">${smooth}</g>${turb}</g>` +
    `<g transform="translate(${AX} ${AY})"><g id="${p}B">${rball(p + "b", AR, { words: true })}</g></g>` +
    fArrow(p + "F", rough ? 520 : 560, rough ? 220 : 860, AY) + beatTag(p + "Tg", tagN, tagS), SKYB);
};

// ---------- top-down pitch, ball path curving one way ----------
const PATH_N = "M540 1180 C540 860 552 700 668 560", PATH_R = "M540 1180 C540 860 528 700 412 560";
const pitchTop = (p, tagN, tagS, dir, ghost, stamp) => {
  let s = grass(0) + `<g class="cut"><rect x="350" y="450" width="380" height="840" fill="#D8C08A"/></g>`;
  s += `<rect x="350" y="560" width="380" height="8" fill="#fff"/><rect x="350" y="1170" width="380" height="8" fill="#fff"/>`;
  s += [-26, 0, 26].map((d) => `<circle cx="${540 + d}" cy="510" r="10" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/><circle cx="${540 + d}" cy="1232" r="10" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>`).join("");
  if (ghost) s += `<path d="${PATH_N}" fill="none" stroke="${C.paper}" stroke-width="8" stroke-dasharray="16 14" opacity=".55"/>`;
  s += rib(p + "P", dir > 0 ? PATH_N : PATH_R, 14, dir > 0 ? C.paper : C.gold);
  s += `<g id="${p}B">${rball(p + "b", 34)}</g>`;
  s += `<g id="${p}cS">${tagChip(90, 1100, "SHINY")}</g><g id="${p}cR">${tagChip(800, 1100, "ROUGH")}</g>`;
  s += `<g transform="translate(540 850) rotate(-6)"><g id="${p}St">${stampP(p + "Stp", stamp, 660, 130)}</g></g>`;
  return svg(s + beatTag(p + "Tg", tagN, tagS), C.pitch);
};

// ---------- pace gauge: no numbers, green to red ----------
const gauge = (id, cx, cy, R) =>
  `<g class="cut"><path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="6"/></g>` +
  wedge(cx, cy, R - 22, 120, 178, C.pitch) + wedge(cx, cy, R - 22, 60, 120, C.gold) + wedge(cx, cy, R - 22, 2, 60, C.stamp) +
  `<circle cx="${cx}" cy="${cy}" r="${R * 0.55}" fill="${C.paper}"/>` + tw(cx, cy - R * 0.2, 44, "PACE", C.ink) +
  `<g transform="translate(${cx} ${cy})"><g id="${id}n" transform="rotate(14)"><line x1="0" y1="0" x2="${-R * 0.86}" y2="0" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/></g></g>` +
  `<circle cx="${cx}" cy="${cy}" r="26" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/>`;

// ---------- hook / loop frame: macro of the two-tone ball ----------
const hookSet = (p, withBoard) =>
  svg(flat(C.green) +
    `<g transform="translate(540 945)"><g id="${p}Ball">${rball(p + "b", 235)}</g></g>` +
    `<g id="${p}Tw">${twinkles(p + "tw", [[415, 830, 30], [350, 985, 20], [462, 1080, 14]])}</g>` +
    (withBoard ? `<g id="${p}Arc"><path id="${p}ArcP" d="M790 690 Q540 590 300 683" fill="none" stroke="${C.gold}" stroke-width="22" stroke-linecap="round"/><polygon id="${p}ArcH" points="250,707 318,645 336,715" fill="${C.gold}"/></g>` +
      hookBoard("hkB", "IT SWINGS THE", "WRONG WAY", 285, 300) : ""),
    C.green);
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// 1: polish one side, let the other go rough
put("sB", svg(flat(CREAM) + `<rect y="1250" width="1080" height="670" fill="${C.kraft2}"/><rect y="1250" width="1080" height="14" fill="${C.kraftD}"/>` +
  `<g transform="translate(560 860)"><g id="pbB">${rball("pb", 270, { words: true })}</g></g>` +
  `<g id="pbTw">${twinkles("pbtw", [[420, 720, 32], [360, 960, 20]])}</g>` +
  `<g id="pbHand">${arm("pbA", -120, 1260, 440, -380, C.paper, "#E9B990", `<g class="cut"><rect x="-80" y="-60" width="160" height="120" rx="22" fill="#EFE8D6"/></g>`)}</g>` +
  beatTag("pbTg", 1, "THE BALL"), CREAM));

// 2: new ball, normal swing
put("sC", airSet("an", 2, "NEW BALL", false));
put("sD", pitchTop("pn", 2, "NEW BALL", 1, false, "NORMAL SWING"));

// 3: old ball, really fast
put("sE", svg(flat(CREAM) + `<rect y="1250" width="1080" height="670" fill="${C.kraft2}"/><rect y="1250" width="1080" height="14" fill="${C.kraftD}"/>` +
  `<g id="ggW">${gauge("gg", 540, 840, 330)}</g>` +
  `<g transform="translate(540 1090)"><g id="obB">${rball("ob", 150)}</g></g>` +
  beatTag("obTg", 3, "OLD BALL"), CREAM));
put("sF", airSet("ar", 3, "OLD BALL", true));
put("sG", pitchTop("pr", 3, "OLD BALL", -1, true, "REVERSE SWING"));

// the men who made it
const pair = (p, L, R, held) => {
  const up = (id, side, kit) => arm(id, side * 175, 250, side * 60, -420, kit.shirt, skinOf(kit), held ? ballP(id + "b", 34) : "");
  return svg(flat(SKYB) + cloud(220, 420, 0.9) + cloud(880, 560, 0.7) + grass(1000) + (L.stumps ? stumps("ws", 540, 880, 1110) : "") +
    at(290, 900, 0.62, guy(p + "L", { ...L.kit, m: "flat", arms: L.arm ? up(p + "LA", 1, L.kit) : "" })) +
    at(790, 900, 0.62, guy(p + "R", { ...R.kit, m: "flat", arms: R.arm ? up(p + "RA", -1, R.kit) : "" })) +
    `<g id="${p}nL">${tagChip(70, 1150, L.name)}</g><g id="${p}nR">${tagChip(1010 - (R.name.length * 22 + 36), 1150, R.name)}</g>` + (L.extra || ""), SKYB);
};
const stumps = (p, x, top, bot) =>
  `<g id="${p}St"><g class="cut">${[-30, 0, 30].map((d, i) => `<rect id="${p}s${i}" x="${x + d - 10}" y="${top}" width="20" height="${bot - top}" rx="6" fill="#F2E6C9" stroke="${C.ink}" stroke-width="4"/>`).join("")}</g></g>` +
  `<rect id="${p}b1" x="${x - 40}" y="${top - 14}" width="38" height="14" rx="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>` +
  `<rect id="${p}b2" x="${x + 2}" y="${top - 14}" width="38" height="14" rx="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>`;
put("sH", pair("lg", { kit: SARF, name: "SARFRAZ NAWAZ · PAK", arm: true, extra: `<g transform="translate(436 795)"><g id="lgBall">${ballP("lgBallb", 34)}</g></g>${star4("lgSp", 165, 690, 40, C.gold)}` },
  { kit: IMR, name: "IMRAN KHAN · PAK", arm: true }, false));
put("sI", pair("wq", { kit: WAS, name: "WASIM AKRAM · PAK", arm: true, stumps: true }, { kit: WAQ, name: "WAQAR YOUNIS · PAK", arm: true }, true));

// same ball, same shine, opposite way
put("sJ", svg(flat(C.green) +
  `<g transform="translate(290 760)"><g id="sbL">${rball("sbl", 175)}</g></g><g transform="translate(790 760)"><g id="sbR">${rball("sbr", 175)}</g></g>` +
  `<g id="sbTw">${twinkles("sbtw", [[215, 690, 26], [715, 690, 26]])}</g>` +
  fArrow("sbAL", 180, 400, 1040) + fArrow("sbAR", 900, 680, 1040) +
  `<g id="sbcL">${tagChip(206, 1120, "NORMAL")}</g><g id="sbcR">${tagChip(695, 1120, "REVERSE")}</g>`, C.green));

// quiz: who reversed it best
const QZ = ["WASIM", "WAQAR", "SHOAIB", "ANDERSON"];
put("sQ", svg(flat(C.green) + `<g id="quH">${tx(540, 370, 84, "WHO REVERSED IT BEST?", C.paper)}</g>` +
  QZ.map((s, i) => quizCard("qc" + (i + 1), 120, 440 + i * 200, 840, 170, i + 1, s)).join(""), C.green));
