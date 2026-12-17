// ---------- Part 1 scenes. Every scene = 4 camera layers: L0 far, L1 mid, L2 actors, L3 foreground ----------
const layers = (sid, a, b, c, d) => `<g id="${sid}L0">${a}</g><g id="${sid}L1">${b}</g><g id="${sid}L2">${c}</g><g id="${sid}L3">${d}</g>`;
const T = CAST.test, O = CAST.odi, X = CAST.t20, U = CAST.ump;
const WHITES = { kit: [P.paper, P.paperD], pants: [P.paper, P.paperD] };
const OPP = { ...CAST.test, capC: [P.blue, P.blueD], tache: false, skin: 2, hairC: P.hair, trim: P.blue };
const bigBall = (kind, r = 38) => `<g class="prop" transform="translate(0 40)">${ball(r, kind)}</g>`;
const finger = (sk) => `<g class="prop"><rect x="-9" y="40" width="18" height="52" rx="9" fill="${sk}"/></g>`;
const palm = (sk) => `<g class="prop"><rect x="-26" y="30" width="52" height="40" rx="14" fill="${sk}"/>${[-18, -6, 6, 18].map((d) => `<rect x="${d - 5}" y="56" width="10" height="34" rx="5" fill="${sk}"/>`).join("")}</g>`;

// shared day set: sky props on strings, layered hills, foreground grass
function dayBack(sid, o = {}) {
  const sun = strung(sid + "sun", o.sunX || 800, -400, o.sunLen || 640, sunCard(o.sunR || 100));
  const c1 = strung(sid + "c1", o.c1x || 240, -400, 760, cloudCard(0.75)), c2 = strung(sid + "c2", o.c2x || 1010, -400, 900, cloudCard(0.6));
  const L0 = `${sun}${c1}${c2}${hill(-500, 700, 1040, 170, P.hill3, P.hill3D)}${hill(400, 1700, 1010, 210, P.hill3, P.hill3D)}`;
  const L1 = `${hill(-600, 520, 1130, 140, P.hill2, P.hill2D)}${hill(300, 1600, 1150, 120, P.hill2, P.hill2D)}${bush(80, 1100, 0.7, P.leaf, P.leafD)}${bush(990, 1110, 0.8, P.leaf, P.leafD)}${flower(170, 1110, 1.1)}${flower(930, 1120, 0.9, P.pink)}`;
  const L3 = `<g class="cut">${blades(-300, 1400, 1960, 70, 420, P.grass, P.grassD, 10)}</g>${bush(-60, 1700, 1.4, P.leaf, P.leafD)}${bush(1150, 1720, 1.5, P.olive, P.oliveD)}`;
  return { L0, L1, L3 };
}
const ground = (y = 1200, f = P.hill, l = P.hillD) => hill(-900, 2000, y, 60, f, l);

// 1 · hook: crane down from the sun, the three formats rise
function sc1(sid = "s1") {
  const b = dayBack(sid, { sunX: 820 });
  const pup = (k, x, o) => `<g id="${sid}r${k}">${place(sid + "A" + k, x, 1010, 0.7, front(sid + "P" + k, o))}</g>`;
  const L2 = `${ground(1190)}${row3(sid, ["SINCE 1877", "SINCE 1971", "SINCE 2005"], 300, 40)}
${pup(1, 230, { ...T, hold: "bat", gloves: true, pads: true })}${pup(2, 540, { ...O, hold: bigBall("white", 24) })}${pup(3, 850, { ...X, hold: "bat", gloves: true, pads: true })}`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}
// 2 · same ball? two-shot
function sc2(sid = "s2") {
  const b = dayBack(sid, { sunX: 540, sunLen: 520, sunR: 80 });
  const L2 = `${ground(1250)}
${place(sid + "A1", 290, 1150, 1.02, front(sid + "P1", { ...T, hold: bigBall("red") }))}
${place(sid + "A2", 800, 1150, 1.02, front(sid + "P2", { ...X, holdL: bigBall("white") }))}
<g id="${sid}neq" transform="translate(540 520)"><g class="cut">${cardC(0, 0, 84, P.paper, P.paperD)}</g>${tx(0, 44, 130, "≠", P.red)}</g>`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}
// a generic hanging sign with flippable values
function signBoard(id, x, top, len, w, h, vals, f, l, tc, size) {
  return `<g id="${id}" transform="translate(${x} ${top})"><g class="sw"><line x1="${-w / 2 + 26}" y1="${-len}" x2="${-w / 2 + 26}" y2="24" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/><line x1="${w / 2 - 26}" y1="${-len}" x2="${w / 2 - 26}" y2="24" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/>
<g class="cut">${cardP(torn(-w / 2, 0, w, h, 6, 40), f, l, 5, 7)}</g>${brad(-w / 2 + 26, 24, 8)}${brad(w / 2 - 26, 24, 8)}
${vals.map((v, i) => `<g class="val v${i}"${i ? ' opacity="0"' : ""}>${tx(0, h / 2 + size * 0.36, size, v, tc)}</g>`).join("")}</g></g>`;
}
// 3 · five days: sun and moon swapped by stage-hands, batter waits it out
function sc3(sid = "s3") {
  const L0 = `<rect id="${sid}night" x="-1200" y="-1200" width="3480" height="4320" fill="${P.night}" opacity="0"/><g id="${sid}stars" opacity="0">${stars(40, -100, 1180, 200, 1000)}</g>
${strung(sid + "sun", 540, -400, 760, sunCard(90))}${strung(sid + "moon", 540, -400, 740, moonCard(80))}
${hill(-500, 700, 1040, 170, P.hill3, P.hill3D)}${hill(400, 1700, 1010, 210, P.hill3, P.hill3D)}`;
  const b = dayBack(sid);
  const L2 = `${ground(1190)}${stumps(540, 1150, 0.9)}
${place(sid + "A", 540, 1000, 0.78, front(sid + "P", { ...T, hold: "bat", gloves: true, pads: true }))}
${signBoard(sid + "day", 540, 300, 400, 420, 150, ["DAY 1", "DAY 2", "DAY 3", "DAY 4", "DAY 5"], P.paper, P.paperD, P.maroon, 92)}
${tag(540, 520, "INNINGS 1 + INNINGS 2", 560, -2, sid + "inn", 38)}`;
  put(sid, svg(layers(sid, L0, b.L1, L2, b.L3), P.sky));
}
// 4 · ODI: run between the wickets, camera trucks along
function sc4(sid = "s4") {
  const L0 = `${strung(sid + "sun", 300, -400, 660, sunCard(80))}${hill(-600, 900, 1000, 160, P.hill3, P.hill3D)}${hill(600, 2400, 990, 190, P.hill3, P.hill3D)}`;
  const L1 = `<g class="cut">${cardP(`-600,760 2600,760 2600,1060 -600,1060`, P.stone, P.stoneD)}</g>${stand(-560, 2560, 800, 3, 92, 0.5, 0)}
${boardHut(780, 560, 380, 220, `${tw(0, -40, 34, "OVERS", P.paper)}${tx(0, 70, 120, "50", P.yellow)}`)}`;
  const L2 = `${hill(-900, 3000, 1140, 30, P.field, P.fieldD)}<g class="cut">${cardP("-300,1150 2400,1150 2400,1236 -300,1236", P.pitch, P.pitchD, 0, 6)}</g>
${stumps(230, 1190, 0.72)}${stumps(1640, 1190, 0.72)}
${place(sid + "A", 300, 1010, 0.76, side(sid + "P", { ...O, hold: "bat", gloves: true, pads: true }))}`;
  const L3 = `<g class="cut">${blades(-600, 2600, 1960, 90, 380, P.grass, P.grassD, 14)}</g>`;
  put(sid, svg(layers(sid, L0, L1, L2, L3), P.skyL));
}
// 5 · T20: worm's-eye slog under the lights
function sc5(sid = "s5") {
  const L0 = `${strung(sid + "sun", 820, -400, 560, sunCard(90))}${flood(120, 1200, 0.9)}${flood(990, 1180, 0.8)}`;
  const L1 = `${hill(-600, 900, 1240, 120, P.hill2, P.hill2D)}${hill(500, 1800, 1260, 140, P.hill2, P.hill2D)}${stand(-200, 1300, 1120, 1, 110, 0.55, 2)}`;
  const L2 = `${ground(1330)}${place(sid + "A", 540, 1180, 1.12, front(sid + "P", { ...X, hold: "bat", gloves: true, pads: true }))}
<g id="${sid}ball" transform="translate(700 980)">${ball(26, "white")}</g>
${tile(540, 400, 300, 220, "20", P.orange, P.white, 190, sid + "20")}`;
  put(sid, svg(layers(sid, L0, L1, L2, ""), P.skyL));
}
// 6 · red ball, then pink under lights
function sc6(sid = "s6") {
  const L0 = `<rect id="${sid}night" x="-1200" y="-1200" width="3480" height="4320" fill="${P.night}" opacity="0"/><g id="${sid}stars" opacity="0">${stars(36, -100, 1180, 150, 900)}</g>
${hill(-500, 700, 1100, 170, P.hill3, P.hill3D)}${hill(400, 1700, 1080, 210, P.hill3, P.hill3D)}`;
  const L1 = `${strung(sid + "c1", 230, -400, 720, cloudCard(0.7))}${strung(sid + "c2", 960, -400, 560, cloudCard(0.55))}<g id="${sid}fl1">${flood(110, 1250, 0.95)}</g><g id="${sid}fl2">${flood(970, 1250, 0.95)}</g>${hill(-600, 1700, 1200, 70, P.hill2, P.hill2D)}${bush(90, 1210, 0.7, P.leaf, P.leafD)}${bush(1000, 1215, 0.75, P.olive, P.oliveD)}${flower(300, 1215, 1)}${flower(860, 1220, 0.9, P.pink)}`;
  const L2 = `${ground(1250)}
${strung(sid + "bR", 540, -400, 1040, `<g class="flip">${ball(150, "red", 60)}</g>`)}${strung(sid + "bP", 540, -400, 1040, `<g class="flip">${ball(150, "pink", 60)}</g>`)}
${place(sid + "A", 190, 1110, 0.62, front(sid + "P", { ...T }))}
${tag(800, 1100, "RED · DAY", 300, 3, sid + "tR", 40)}${tag(800, 1100, "PINK · NIGHT", 340, -3, sid + "tP", 40)}`;
  const L3 = `<g class="cut">${blades(-300, 1400, 1960, 70, 420, P.grass, P.grassD, 10)}</g>`;
  put(sid, svg(layers(sid, L0, L1, L2, L3), P.sky));
}
// 7 · the changing screen: whites go over the top, colours come out
function sc7(sid = "s7") {
  const b = dayBack(sid, { sunX: 900, sunLen: 560, sunR: 80 });
  const panel = (x, f, l) => `<g class="cut">${cardP(`${x},720 ${x + 180},720 ${x + 180},1210 ${x},1210`, f, l)}</g>${brad(x + 90, 740, 7)}<path d="M${x + 36} 800 Q${x + 90} 760 ${x + 144} 800 M${x + 36} 1000 Q${x + 90} 960 ${x + 144} 1000" stroke="${l}" stroke-width="10" fill="none"/>`;
  const shirt = (id, x) => `<g id="${id}" transform="translate(${x} 900)"><g class="cut">${cardD("M-70 -60 L-30 -80 Q0 -60 30 -80 L70 -60 L90 -10 L56 0 L56 80 L-56 80 L-56 0 L-90 -10Z", P.paper, P.paperD)}</g></g>`;
  const L2 = `${ground(1200)}
${strung(sid + "wb", 540, -400, 900, ball(64, "white"))}
<g id="${sid}w1">${place(sid + "A1", 165, 1030, 0.68, front(sid + "P1", { ...O, ...WHITES, trim: P.blue }))}</g>
<g id="${sid}w2">${place(sid + "A2", 915, 1030, 0.68, front(sid + "P2", { ...X, ...WHITES, trim: P.orange }))}</g>
${shirt(sid + "sh1", 450)}${shirt(sid + "sh2", 630)}
${panel(270, P.maroon, P.maroonD)}${panel(450, P.yellow, P.yellowD)}${panel(630, P.teal, P.tealD)}
<g id="${sid}c1" opacity="0">${place(sid + "B1", 165, 1030, 0.68, front(sid + "Q1", { ...O }))}</g>
<g id="${sid}c2" opacity="0">${place(sid + "B2", 915, 1030, 0.68, front(sid + "Q2", { ...X }))}</g>`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}
// 8 · bowl all day: the sun is dragged across, the bowler wilts
function sc8(sid = "s8") {
  const L0 = `<rect id="${sid}dusk" x="-1200" y="-1200" width="3480" height="4320" fill="${P.dusk}" opacity="0"/>
${strung(sid + "sun", 140, -400, 560, sunCard(80))}${hill(-500, 700, 1040, 170, P.hill3, P.hill3D)}${hill(400, 1700, 1010, 210, P.hill3, P.hill3D)}`;
  const b = dayBack(sid);
  const drops = [0, 1, 2].map((i) => `<path class="drop" d="M${-40 + i * 50} -420 q-12 22 0 30 q12 -8 0 -30Z" fill="${P.sky}" opacity="0"/>`).join("");
  const L2 = `${ground(1190)}${stumps(880, 1160, 0.6)}
${place(sid + "U", 880, 1050, 0.56, front(sid + "UP", { ...U }))}
${place(sid + "A", 400, 1010, 0.8, side(sid + "P", { ...T, hold: "ball:red" }))}
<g id="${sid}sweat" transform="translate(400 1010) scale(0.8)">${drops}</g>
${tag(540, 420, "OVERS BOWLED: ∞", 460, -2, sid + "tag", 40)}`;
  put(sid, svg(layers(sid, L0, b.L1, L2, b.L3), P.sky));
}
// 9 · over caps: ODI half on the left, T20 half one screen to the right
function tally(id, x, top, n, label, max, col) {
  const marks = [...Array(n)].map((_, i) => `<rect class="tm" x="${-((n - 1) * 34) / 2 + i * 34 - 6}" y="88" width="12" height="62" rx="5" fill="${P.ink}" opacity="0"/>`).join("");
  return `<g id="${id}" transform="translate(${x} ${top})"><g class="sw"><line x1="-180" y1="-400" x2="-180" y2="20" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/><line x1="180" y1="-400" x2="180" y2="20" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/>
<g class="cut">${cardP(torn(-220, 0, 440, 250, 6, 40), P.paper, P.paperD)}</g>${brad(-180, 20, 8)}${brad(180, 20, 8)}${tx(0, 66, 50, label, col)}${marks}
<g class="mx" opacity="0">${tx(0, 222, 64, max, P.red)}</g></g></g>`;
}
function sc9(sid = "s9") {
  const b = dayBack(sid, { sunX: 1500, c2x: 1900 });
  const L1 = b.L1 + hill(900, 2600, 1150, 120, P.hill2, P.hill2D) + bush(1990, 1100, 0.8, P.leaf, P.leafD);
  const half = (k, dx, cast, n, label, max) => `${stumps(dx + 760, 1160, 0.62)}
${place(sid + "U" + k, dx + 770, 1040, 0.62, front(sid + "UP" + k, { ...U, hold: palm(P.skin1) }))}
${place(sid + "A" + k, dx + 330, 1010, 0.78, side(sid + "P" + k, { ...cast, hold: "ball:white" }))}
${tally(sid + "t" + k, dx + 540, 300, n, label, max, cast === O ? P.blue : P.orange)}`;
  const L2 = `${hill(-900, 3200, 1190, 50, P.hill, P.hillD)}${half(1, 0, O, 10, "ODI · OVERS", "MAX 10")}${half(2, 1080, X, 4, "T20 · OVERS", "MAX 4")}`;
  const L3 = `<g class="cut">${blades(-300, 2500, 1960, 120, 420, P.grass, P.grassD, 10)}</g>`;
  put(sid, svg(layers(sid, b.L0, L1, L2, L3), P.sky));
}
// 10 · top-down field: no limits / ODI 1-10 / T20 1-6
const FX = 540, FY = 800, FR = 430, IR = 215;
const SPOTS_A = [[0, -0.98], [0.75, -0.6], [0.97, 0.12], [0.62, 0.74], [-0.15, 0.98], [-0.8, 0.55], [-0.98, -0.1], [-0.6, -0.76], [0.3, -0.9]];
const SPOTS_B = [[0.1, -0.85], [-0.84, 0.3], [0.42, -0.22], [0.44, 0.2], [0.15, 0.44], [-0.3, 0.36], [-0.45, 0.02], [-0.32, -0.34], [0.22, -0.42]];
function topF(id, x, y, kit, cap) {
  return `<g id="${id}" transform="translate(${x} ${y})"><g class="tb"><g class="cut"><ellipse cx="0" cy="6" rx="40" ry="24" fill="${P.ink}" opacity=".25"/><ellipse class="kt" cx="0" cy="0" rx="40" ry="24" fill="${kit}"/><circle cx="-36" cy="4" r="12" fill="${P.skin2}"/><circle cx="36" cy="4" r="12" fill="${P.skin2}"/><circle class="cp" cx="0" cy="-2" r="22" fill="${cap}"/><rect class="cp" x="-14" y="-34" width="28" height="18" rx="8" fill="${cap}"/></g></g></g>`;
}
function sc10(sid = "s10") {
  const dash = [...Array(36)].map((_, i) => { const a = (i / 36) * Math.PI * 2; return `<rect x="-6" y="-14" width="12" height="28" rx="5" fill="${P.paper}" transform="translate(${f1(FX + IR * Math.cos(a))} ${f1(FY + IR * Math.sin(a))}) rotate(${f1((a * 180) / Math.PI)})"/>`; }).join("");
  const stripes = [...Array(9)].map((_, i) => `<rect x="${FX - FR + i * 96}" y="${FY - FR}" width="48" height="${FR * 2}" fill="${P.field2}" opacity=".5"/>`).join("");
  const L0 = `<g class="cut">${cardC(FX, FY, FR + 90, P.stone, P.stoneD, 0, 10)}</g>${stand(-200, 1300, 1560, 4, 96, 0.62, 4)}${flood(60, 1500, 0.8)}${flood(1020, 1500, 0.8)}`;
  const L1 = `<clipPath id="${sid}clip"><circle cx="${FX}" cy="${FY}" r="${FR + 30}"/></clipPath><g class="cut">${cardC(FX, FY, FR + 30, P.field, P.fieldD, 0, 8)}</g><g clip-path="url(#${sid}clip)">${stripes}</g>
<circle cx="${FX}" cy="${FY}" r="${FR}" fill="none" stroke="${P.paper}" stroke-width="10"/>${dash}
<g class="cut">${cardR(FX - 26, FY - 90, 52, 180, P.pitch, P.pitchD, 6, 3, 4)}</g>
<g id="${sid}ring" opacity="0"><circle cx="${FX}" cy="${FY}" r="${IR}" fill="none" stroke="${P.yellow}" stroke-width="12"/></g>`;
  let fl = "";
  SPOTS_A.forEach(([u, v], i) => (fl += topF(`${sid}f${i}`, f1(FX + u * FR * 0.92), f1(FY + v * FR * 0.92), P.paper, P.bottle)));
  const L2 = `${topF(sid + "bat", FX, FY - 100, P.paper, P.maroon)}${topF(sid + "kp", FX, FY - 150, P.paper, P.bottle)}${topF(sid + "bw", FX, FY + 120, P.paper, P.bottle)}${fl}
<g id="${sid}hl"></g>
${signBoard(sid + "ov", 540, 300, 400, 520, 120, ["TESTS: NO LIMITS", "ODI · OVERS 1–10", "T20 · OVERS 1–6"], P.paper, P.paperD, P.ink, 64)}`;
  put(sid, svg(layers(sid, L0, L1, L2, ""), P.hill2));
}
// 11 · bouncer: batter ducks, ball whistles over
function sc11(sid = "s11") {
  const L0 = `${strung(sid + "sun", 180, -400, 560, sunCard(80))}${strung(sid + "c1", 620, -400, 760, cloudCard(0.8))}${strung(sid + "c2", 1000, -400, 600, cloudCard(0.55))}${hill(-500, 700, 1040, 170, P.hill3, P.hill3D)}${hill(400, 1700, 1010, 210, P.hill3, P.hill3D)}`;
  const L1 = `${stand(-200, 1300, 930, 2, 100, 0.5, 1)}${hill(-600, 1800, 1110, 50, P.field, P.fieldD)}`;
  const L2 = `<g class="cut">${cardP("-300,1150 1400,1150 1400,1236 -300,1236", P.pitch, P.pitchD, 0, 6)}</g>${stumps(920, 1200, 0.7)}
${place(sid + "B", 150, 1040, 0.62, side(sid + "BP", { ...O, hold: "ball:white" }))}
${place(sid + "A", 780, 1010, 0.8, side(sid + "P", { ...T, top: "cap", hold: "bat", gloves: true, pads: true }), true)}
<g id="${sid}ball" transform="translate(-200 -200)">${ball(22, "red")}</g>`;
  put(sid, svg(layers(sid, L0, L1, L2, ""), P.skyL));
}
// 12 · umpire: just one
function sc12(sid = "s12") {
  const b = dayBack(sid, { sunX: 160, sunLen: 520, sunR: 70 });
  const L2 = `${ground(1300)}${place(sid + "A", 600, 1200, 1.05, front(sid + "P", { ...U, hold: finger(P.skin1) }))}
${row3(sid, ["2 / OVER", "2 / OVER", "1 / OVER"], 300, 46)}`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}
// 13 · macro: the front foot lands over the line
function sc13(sid = "s13") {
  const L0 = `${hill(-600, 1800, 760, 60, P.field, P.fieldD)}${stand(-200, 1300, 640, 1, 110, 0.6, 6)}`;
  const L1 = `<g class="cut">${cardP("-400,820 1500,820 1500,2100 -400,2100", P.pitch, P.pitchD, 0, -8)}</g>
<rect x="-400" y="1010" width="1900" height="22" fill="${P.white}"/><rect x="-400" y="1010" width="1900" height="6" fill="${P.whiteD}"/>
${[...Array(14)].map((_, i) => `<circle cx="${-300 + i * 130 + (i % 3) * 20}" cy="${880 + (i % 4) * 60}" r="${6 + (i % 3) * 3}" fill="${P.pitchD}"/>`).join("")}`;
  const boot = `<g class="cut">${cardR(-70, -520, 140, 420, P.paper, P.paperD, 40)}${cardD("M-120 -110 L130 -110 Q250 -96 250 -10 L250 20 L-120 20Z", P.white, P.whiteD)}</g><rect x="-120" y="18" width="370" height="18" fill="${P.ink}"/>${[-80, -10, 60, 130, 200].map((x) => `<rect x="${x}" y="34" width="14" height="22" fill="${P.steel}"/>`).join("")}`;
  const dust = [...Array(7)].map((_, i) => `<g class="dst"><circle cx="${-200 + i * 70}" cy="${1060 - (i % 2) * 30}" r="${28 + (i % 3) * 10}" fill="${P.pitch}"/></g>`).join("");
  const L2 = `<g id="${sid}dust" transform="translate(540 0)">${dust}</g><g transform="translate(470 1040)"><g id="${sid}boot">${boot}</g></g>
${place(sid + "U", 880, 760, 0.72, front(sid + "UP", { ...U }))}
${tag(300, 420, "NO-BALL", 300, -4, sid + "tag", 52)}`;
  put(sid, svg(layers(sid, L0, L1, L2, ""), P.skyL));
}
// 14 · free hit: T20 batter can't believe his luck
function sc14(sid = "s14") {
  const L0 = `<rect x="-1200" y="-1200" width="3480" height="4320" fill="${P.nightL}"/>${stars(30, -100, 1180, 150, 700)}${flood(130, 1150, 0.9, sid + "fl1")}${flood(950, 1150, 0.9, sid + "fl2")}`;
  const L1 = `<g class="cut">${cardP("-400,860 1500,860 1500,1300 -400,1300", P.plum, P.plumD)}</g>${stand(-300, 1400, 920, 3, 96, 0.52, 3)}`;
  const L2 = `${hill(-900, 2000, 1260, 40, P.field, P.fieldD)}${place(sid + "A", 540, 1150, 1.0, front(sid + "P", { ...X, hold: "bat", gloves: true, pads: true }))}
${inkStamp(sid + "st", 540, 470, "FREE HIT", 560, 120, -6)}`;
  put(sid, svg(layers(sid, L0, L1, L2, ""), P.night));
}
// 15 · Test: just +1
function sc15(sid = "s15") {
  const b = dayBack(sid, { sunX: 880, sunLen: 520, sunR: 80 });
  const L2 = `${ground(1200)}${stumps(330, 1170, 0.62)}${place(sid + "U", 820, 1030, 0.6, front(sid + "UP", { ...U }))}
${place(sid + "A", 420, 1010, 0.8, front(sid + "P", { ...T, hold: "bat", gloves: true, pads: true }))}
${tile(780, 470, 240, 190, "+1", P.paper, P.maroon, 150, sid + "p1")}${tag(780, 640, "THAT'S ALL", 300, 4, sid + "tag", 40)}`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}
// 16 · dusk handshake: the draw (dolly zoom on "nobody wins")
function sc16(sid = "s16") {
  const L0 = `${strung(sid + "sun", 540, -400, 1300, sunCard(130))}${hill(-500, 700, 1070, 220, P.mauve, P.mauveD)}${hill(380, 1700, 1040, 260, P.mauve, P.mauveD)}`;
  const L1 = `${hill(-600, 520, 1150, 150, P.plum, P.plumD)}${hill(300, 1600, 1170, 130, P.plum, P.plumD)}${bush(70, 1120, 0.8, P.plumD, P.nightD)}${bush(1000, 1130, 0.8, P.plumD, P.nightD)}`;
  const L2 = `${hill(-900, 2000, 1200, 60, P.duskD, P.mauveD)}
${place(sid + "A", 380, 1010, 0.8, side(sid + "P", { ...T }))}${place(sid + "B", 700, 1010, 0.8, side(sid + "Q", { ...OPP }), true)}
${inkStamp(sid + "st", 540, 430, "DRAW", 380, 130, -7, P.red)}`;
  const L3 = `<g class="cut">${blades(-300, 1400, 1960, 70, 420, P.plum, P.plumD, 10)}</g>`;
  put(sid, svg(layers(sid, L0, L1, L2, L3), P.dusk));
}
// 17 · tied T20 under lights → super over
function sc17(sid = "s17") {
  const L0 = `${stars(40, -100, 1180, 100, 700)}${flood(100, 1080, 0.85, sid + "fl1")}${flood(980, 1080, 0.85, sid + "fl2")}`;
  const L1 = `<g class="cut">${cardP("-400,820 1500,820 1500,1260 -400,1260", P.plum, P.plumD)}</g>${stand(-300, 1400, 880, 3, 96, 0.52, 5)}`;
  const L2 = `${hill(-900, 2000, 1230, 40, P.field, P.fieldD)}
${boardHut(540, 470, 640, 260, `<g class="v0">${tx(0, 46, 130, "TIED", P.yellow)}</g><g class="v1" opacity="0">${tx(0, 46, 112, "SUPER OVER", P.yellow)}</g>`)}
${place(sid + "A", 330, 1030, 0.74, front(sid + "P", { ...X, hold: "bat" }))}${place(sid + "B", 760, 1030, 0.74, front(sid + "Q", { ...X, kit: [P.teal, P.tealD], pants: [P.teal, P.tealD], trim: P.yellow, skin: 1, top: "part", hold: "ball:white" }))}`;
  put(sid, svg(layers(sid, L0, L1, L2, ""), P.night));
}
// 18 · finale: the full board on strings, pull back, then crane up to the sun (loops into frame 1)
const BOARD = [["LENGTH", "5 DAYS", "50 OVERS", "20 OVERS"], ["BALL", "RED · PINK", "WHITE", "WHITE"], ["KIT", "WHITES", "COLOURS", "COLOURS"], ["MAX / BOWLER", "NO LIMIT", "10 OVERS", "4 OVERS"],
  ["POWERPLAY", "NONE", "OV 1–10", "OV 1–6"], ["BOUNCERS", "2 / OVER", "2 / OVER", "1 / OVER"], ["NO-BALL", "+1 RUN", "FREE HIT", "FREE HIT"], ["RESULT", "CAN DRAW", "NO DRAW", "SUPER OVER"]];
function sc18(sid = "s18") {
  const b = dayBack(sid, { sunX: 820 });
  const x0 = 70, cw = [230, 216, 216, 218], rh = 56, top = 390;
  const colX = (c) => x0 + cw.slice(0, c).reduce((a, v) => a + v, 0) + cw[c] / 2;
  const head = ["", "TEST", "ODI", "T20"].map((h, c) => (c ? `<g class="cut">${cardR(colX(c) - 100, top - 78, 200, 62, [0, P.paper, P.blue, P.orange][c], [0, P.paperD, P.blueD, P.orangeD][c], 8, 3, 5)}</g>${tx(colX(c), top - 30, 42, h, [0, P.maroon, P.white, P.white][c])}` : "")).join("");
  const rows = BOARD.map((r, i) => `<g class="brow" id="${sid}r${i}">${i % 2 ? "" : `<rect x="${x0}" y="${top + i * rh}" width="880" height="${rh}" fill="${P.paperD}" opacity=".55"/>`}${r.map((v, c) => tx(colX(c), top + i * rh + 46, c ? 34 : 30, v, c ? P.ink : P.maroon)).join("")}</g>`).join("");
  const board = `<g id="${sid}board"><line x1="140" y1="-300" x2="140" y2="330" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/><line x1="880" y1="-300" x2="880" y2="330" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/>
<g class="cut">${cardP(torn(50, 300, 920, 560, 6, 46), P.paper, P.paperD, 6, 9)}</g>${brad(140, 330, 9)}${brad(880, 330, 9)}${head}${rows}</g>`;
  const L2 = `${ground(1190)}${board}
${place(sid + "A1", 230, 1130, 0.56, front(sid + "P1", { ...T, hold: "bat" }))}${place(sid + "A2", 540, 1130, 0.56, front(sid + "P2", { ...O, hold: "ball:white" }))}${place(sid + "A3", 850, 1130, 0.56, front(sid + "P3", { ...X, hold: "bat" }))}
${tag(790, 1205, "PART 2 →", 260, -4, sid + "p2", 44)}
<g id="${sid}save" transform="translate(185 352)"><g class="cut">${cardD("M-40 -60 L40 -60 L40 60 L0 30 L-40 60Z", P.red, P.redD)}</g>${tw(0, -10, 30, "SAVE", P.white)}</g>`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}

function buildScenes() { [sc1, sc2, sc3, sc4, sc5, sc6, sc7, sc8, sc9, sc10, sc11, sc12, sc13, sc14, sc15, sc16, sc17, sc18].forEach((f) => f()); }
