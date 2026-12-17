// ---------- Part 2 scenes. Every scene = 4 camera layers: L0 far, L1 mid, L2 actors, L3 foreground ----------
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
// a generic hanging sign with flippable values
function signBoard(id, x, top, len, w, h, vals, f, l, tc, size) {
  return `<g id="${id}" transform="translate(${x} ${top})"><g class="sw"><line x1="${-w / 2 + 26}" y1="${-len}" x2="${-w / 2 + 26}" y2="24" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/><line x1="${w / 2 - 26}" y1="${-len}" x2="${w / 2 - 26}" y2="24" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/>
<g class="cut">${cardP(torn(-w / 2, 0, w, h, 6, 40), f, l, 5, 7)}</g>${brad(-w / 2 + 26, 24, 8)}${brad(w / 2 - 26, 24, 8)}
${vals.map((v, i) => `<g class="val v${i}"${i ? ' opacity="0"' : ""}>${tx(0, h / 2 + size * 0.36, size, v, tc)}</g>`).join("")}</g></g>`;
}
const FX = 540, FY = 800, FR = 430, IR = 215;
const SPOTS_A = [[0, -0.98], [0.75, -0.6], [0.97, 0.12], [0.62, 0.74], [-0.15, 0.98], [-0.8, 0.55], [-0.98, -0.1], [-0.6, -0.76], [0.3, -0.9]];
const SPOTS_B = [[0.1, -0.85], [-0.84, 0.3], [0.42, -0.22], [0.44, 0.2], [0.15, 0.44], [-0.3, 0.36], [-0.45, 0.02], [-0.32, -0.34], [0.22, -0.42]];
function topF(id, x, y, kit, cap) {
  return `<g id="${id}" transform="translate(${x} ${y})"><g class="tb"><g class="cut"><ellipse cx="0" cy="6" rx="40" ry="24" fill="${P.ink}" opacity=".25"/><ellipse class="kt" cx="0" cy="0" rx="40" ry="24" fill="${kit}"/><circle cx="-36" cy="4" r="12" fill="${P.skin2}"/><circle cx="36" cy="4" r="12" fill="${P.skin2}"/><circle class="cp" cx="0" cy="-2" r="22" fill="${cap}"/><rect class="cp" x="-14" y="-34" width="28" height="18" rx="8" fill="${cap}"/></g></g></g>`;
}

// ---------- Part 2 kit ----------
const BEIGE = { kit: [P.beige, P.beigeD], trim: P.hairB, pants: [P.beige, P.beigeD], skin: 1, top: "afro", hairC: P.hairB };
const GOLD = { kit: [P.canary, P.canaryD], trim: P.bottle, pants: [P.canary, P.canaryD], skin: 2, top: "mullet", hairC: P.hair, fakeTache: true };
const held = (id, inner, dy = 36) => `<g class="prop" transform="translate(0 ${dy})"><g id="${id}">${inner}</g></g>`;
const brolly = `<g class="prop"><rect x="-4" y="-470" width="8" height="500" fill="${P.ink}"/><g class="cut">${cardD("M-160 -470 Q0 -640 160 -470 Q130 -490 106 -466 Q80 -492 53 -466 Q26 -492 0 -466 Q-26 -492 -53 -466 Q-80 -492 -106 -466 Q-130 -490 -160 -470Z", P.maroon, P.maroonD, 3, 6)}</g></g>`;
function nightBack(sid, o = {}) {
  const L0 = `${stars(46, -300, 1380, -300, 900)}${strung(sid + "moon", o.mx || 860, -400, o.ml || 600, moonCard(o.mr || 80))}${strung(sid + "c1", o.c1x || 140, -400, o.cl || 820, cloudCard(0.55, P.nightL, P.nightD))}
${hill(-500, 700, 1040, 170, P.plum, P.plumD)}${hill(400, 1700, 1010, 210, P.plum, P.plumD)}`;
  const L1 = `${o.floods ? `${flood(90, 1160, 0.75, sid + "fl1")}${flood(990, 1150, 0.7, sid + "fl2")}` : ""}${hill(-600, 520, 1130, 140, P.nightL, P.night)}${hill(300, 1600, 1150, 120, P.nightL, P.night)}${bush(80, 1110, 0.7, P.plumD, P.nightD)}${bush(990, 1120, 0.8, P.plumD, P.nightD)}`;
  const L3 = `<g class="cut">${blades(-300, 1400, 1960, 70, 420, P.plumD, P.nightD, 10)}</g>`;
  return { L0, L1, L3 };
}
const lampsOn = (s) => s.replace(/class="lamp"([^>]*)fill="[^"]*"/g, `class="lamp"$1fill="${P.cloud}"`);

// 1 · hook: two new balls, one from each end
function sc1(sid = "s1") {
  const b = dayBack(sid, { sunX: 960, sunLen: 480, sunR: 70, c1x: -20 });
  const L2 = `${ground(1220)}<g class="cut">${cardP("-400,1190 1500,1190 1500,1250 -400,1250", P.pitch, P.pitchD, 0, 6)}</g>${stumps(110, 1222, 0.6)}${stumps(970, 1222, 0.6)}
${place(sid + "A", 270, 1010, 0.78, side(sid + "P", { ...O, hold: held(sid + "tb1", ball(22, "white")) }))}
${place(sid + "B", 810, 1010, 0.78, side(sid + "Q", { ...O, skin: 1, hairC: P.hairB, hold: held(sid + "tb2", ball(22, "white")) }), true)}
${strung(sid + "b1", 330, -400, 1000, ball(54, "white", 40))}${strung(sid + "b2", 750, -400, 1000, ball(54, "white", 110))}
${signBoard(sid + "sg", 540, 400, 300, 520, 130, ["2 NEW BALLS"], P.blue, P.blueD, P.white, 84)}
${tag(540, 305, "TEST vs ODI vs T20 · PART 2", 700, -1.5, sid + "ser", 34)}`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}
// 2 · after over 34 the fielders keep one
function sc2(sid = "s2") {
  const b = dayBack(sid, { sunX: 130, sunLen: 520, sunR: 70, c1x: 990, c2x: -80 });
  const L1 = `${stand(-200, 1300, 1000, 1, 100, 0.5, 3)}${b.L1}`;
  const L2 = `${ground(1210)}
${place(sid + "U", 160, 1060, 0.55, front(sid + "UP", { ...U }))}
${place(sid + "A", 560, 1020, 0.9, front(sid + "P", { ...O, hold: held(sid + "k", ball(24, "white")), holdL: held(sid + "t", ball(24, "white")) }))}
${signBoard(sid + "ov", 540, 300, 400, 440, 140, ["OVER 33", "OVER 34", "OVER 35"], P.ink, P.ink, P.yellow, 96)}
${tag(540, 520, "SINCE JULY 2025", 400, -2, sid + "tag", 36)}`;
  put(sid, svg(layers(sid, b.L0, L1, L2, b.L3), P.sky));
}
// 3 · three brands of red ball: cartons on strings, the camera trucks along them
const carton = (id, x, brand, bsize, flags, sub) =>
  strung(id, x, -400, 960, `<g class="cut">${cardR(-190, 0, 380, 270, P.paper, P.paperD, 12)}</g><rect x="-190" y="0" width="380" height="54" rx="10" fill="${P.red}"/>${tw(0, 38, 28, "CRICKET BALLS", P.white)}
${tx(0, 150, bsize, brand, P.redD)}${flags}${tw(0, 252, 26, sub, P.ink)}<g transform="translate(0 -40)">${ball(62, "red", 60)}</g>`);
const fl = (x, y, mk) => `<g transform="translate(${x} ${y})"><rect x="3" y="4" width="56" height="38" fill="${P.ink}" opacity=".25"/>${mk(56, 38)}</g>`;
function sc3(sid = "s3") {
  const L0 = `${strung(sid + "sun", 1240, -400, 520, sunCard(80))}${hill(-700, 700, 1040, 170, P.hill3, P.hill3D)}${hill(400, 1800, 1010, 210, P.hill3, P.hill3D)}${hill(1500, 3000, 1030, 180, P.hill3, P.hill3D)}`;
  const L1 = `${hill(-800, 520, 1130, 140, P.hill2, P.hill2D)}${hill(300, 1600, 1150, 120, P.hill2, P.hill2D)}${hill(1400, 2800, 1140, 130, P.hill2, P.hill2D)}${[60, 900, 1600, 2300].map((x, i) => bush(x, 1100 + (i % 2) * 14, 0.75, P.leaf, P.leafD)).join("")}${flower(420, 1112)}${flower(1800, 1118, 1, P.pink)}`;
  const L2 = `${hill(-900, 3200, 1200, 50, P.hill, P.hillD)}
${carton(sid + "k1", 540, "DUKES", 110, fl(-28, 172, FLAG.ENG), "ENG · WI · IRE")}
${carton(sid + "k2", 1240, "SG", 140, fl(-28, 172, FLAG.IND), "INDIA")}
${carton(sid + "k3", 1940, "KOOKABURRA", 68, [0, 1, 2].map((i) => fl(-100 + i * 70, 172, flagMakers[i * 4 + 1])).join(""), "MOST OTHERS")}
${signBoard(sid + "sg", 1240, 300, 400, 420, 120, ["3 BRANDS"], P.red, P.redD, P.white, 80)}
${tag(600, 900, "ENGLAND", 280, -3, sid + "t1", 44)}${tag(1300, 900, "INDIA", 240, 2, sid + "t2", 44)}${tag(2000, 900, "MOST OTHERS", 340, -2, sid + "t3", 44)}
<g id="${sid}r">${place(sid + "A", 290, 1100, 0.6, side(sid + "P", { ...T }))}</g>`;
  const L3 = `<g class="cut">${blades(-700, 2900, 1960, 110, 420, P.grass, P.grassD, 10)}</g>`;
  put(sid, svg(layers(sid, L0, L1, L2, L3), P.sky));
}
// 4 · white ball: all Kookaburra, balls rain into one crate
function sc4(sid = "s4") {
  const b = dayBack(sid, { sunX: 880, sunLen: 520, sunR: 70 });
  let balls = "";
  for (let i = 0; i < 9; i++) balls += `<g id="${sid}b${i}" transform="translate(${i > 4 ? 455 + (i - 5) * 56 : 428 + i * 56} ${i > 4 ? 868 : 905})">${ball(32, "white", i * 40)}</g>`;
  const crate = `<g class="cut">${cardR(320, 900, 440, 230, P.wood, P.woodD, 10)}</g>${[0, 1, 2].map((k) => `<rect x="320" y="${936 + k * 64}" width="440" height="10" fill="${P.woodD}"/>`).join("")}${cardR(372, 1004, 336, 70, P.paper, P.paperD, 6, 2, 3)}${tx(540, 1058, 56, "KOOKABURRA", P.ink)}`;
  const L2 = `${ground(1200)}${balls}${crate}
${place(sid + "A1", 170, 1060, 0.62, front(sid + "P1", { ...O, hold: "ball:white" }))}${place(sid + "A2", 910, 1060, 0.62, front(sid + "P2", { ...X, holdL: "ball:white" }))}
${signBoard(sid + "sg", 540, 300, 400, 480, 130, ["WHITE BALL"], P.white, P.whiteD, P.ink, 84)}
${tag(540, 520, "ODI · T20I", 300, -2, sid + "tag", 38)}`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}
// 5 · new batter: two minutes, 90 seconds, or timed out (dolly zoom)
function sc5(sid = "s5") {
  const b = dayBack(sid, { sunX: 130, sunLen: 500, sunR: 70, c1x: -60, c2x: 1090 });
  const pav = `<g class="cut">${cardP("140,700 940,700 940,1080 140,1080", P.paper, P.paperD)}${cardP("100,704 540,566 980,704", P.maroon, P.maroonD)}</g>
${[220, 340, 740, 860].map((x) => cardR(x - 18, 724, 36, 350, P.paperD, P.stoneD, 6, 2, 3)).join("")}
${[180, 900].map((x) => `${cardR(x - 30, 760, 60, 70, P.night, P.ink, 6, 0, 0)}${rodFan(x, 836, 0.34, x % 7)}`).join("")}
<rect x="455" y="790" width="170" height="290" rx="6" fill="${P.ink}"/>${tw(540, 664, 28, "PAVILION", P.paper)}`;
  const L1 = `${b.L1}${pav}`;
  const L2 = `${ground(1220)}${cardR(400, 1076, 280, 22, P.stone, P.stoneD, 4, 2, 3)}${cardR(370, 1098, 340, 22, P.stone, P.stoneD, 4, 2, 3)}
<g id="${sid}bw">${place(sid + "A", 540, 960, 0.4, front(sid + "P", { ...T, hold: "bat", pads: true, holdL: `<g class="prop"><g class="cut">${cardR(-20, 30, 40, 40, P.white, P.whiteD, 10, 2, 3)}</g></g>` }))}</g>
${place(sid + "U", 890, 1080, 0.6, front(sid + "UP", { ...U }))}
${signBoard(sid + "clk", 540, 300, 400, 380, 150, ["2:00", "1:30"], P.ink, P.ink, P.yellow, 110)}
${tag(540, 520, "TEST · ODI", 300, -2, sid + "ta", 38)}${tag(540, 520, "T20I", 200, 3, sid + "tb", 42)}
${inkStamp(sid + "st", 540, 630, "TIMED OUT", 560, 96, -6)}`;
  put(sid, svg(layers(sid, b.L0, L1, L2, b.L3), P.sky));
}
// 6 · slow over rate in a Test: a snail outpaces the bowler, points come off
function sc6(sid = "s6") {
  const b = dayBack(sid, { sunX: 200, sunLen: 520, sunR: 76, c1x: 760, c2x: 1100 });
  const snail = `<g id="${sid}sn" transform="translate(110 1206)"><g class="cut">${cardD("M-56 0 L64 0 Q86 0 86 -16 L66 -16 L64 -44 Q60 -54 54 -44 L52 -16 L-56 -16Z", P.hill3, P.hill3D, 2, 3)}${cardC(-6, -50, 38, P.orange, P.orangeD)}</g><path d="M-6 -50 m-22 0 a22 22 0 1 1 22 22 a13 13 0 1 1 -11 -13" stroke="${P.orangeD}" stroke-width="5" fill="none"/><circle cx="66" cy="-46" r="5" fill="${P.ink}"/></g>`;
  const L2 = `${ground(1220)}${stumps(960, 1214, 0.6)}
${place(sid + "B", 880, 1060, 0.55, front(sid + "BP", { ...OPP, hold: "bat", pads: true, gloves: true }))}
${place(sid + "A", 260, 1000, 0.8, side(sid + "P", { ...T, hold: "ball:red" }))}
${snail}
${signBoard(sid + "pt", 540, 300, 400, 460, 140, ["12 POINTS", "11 POINTS"], P.paper, P.paperD, P.maroon, 92)}
${tag(540, 515, "WORLD TEST CHAMPIONSHIP", 560, -1.5, sid + "tag", 30)}
${inkStamp(sid + "st", 840, 372, "−1", 170, 96, 8)}`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.sky));
}
// 7 · white ball: pay mid-match, one fielder comes inside the ring (overhead)
function sc7(sid = "s7") {
  const dash = [...Array(36)].map((_, i) => { const a = (i / 36) * Math.PI * 2; return `<rect x="-6" y="-14" width="12" height="28" rx="5" fill="${P.paper}" transform="translate(${f1(FX + IR * Math.cos(a))} ${f1(FY + IR * Math.sin(a))}) rotate(${f1((a * 180) / Math.PI)})"/>`; }).join("");
  const stripes = [...Array(9)].map((_, i) => `<rect x="${FX - FR + i * 96}" y="${FY - FR}" width="48" height="${FR * 2}" fill="${P.field2}" opacity=".5"/>`).join("");
  const L0 = `<g class="cut">${cardC(FX, FY, FR + 90, P.stone, P.stoneD, 0, 10)}</g>${stand(-200, 1300, 1560, 4, 96, 0.62, 2)}${flood(60, 1500, 0.8)}${flood(1020, 1500, 0.8)}`;
  const L1 = `<clipPath id="${sid}clip"><circle cx="${FX}" cy="${FY}" r="${FR + 30}"/></clipPath><g class="cut">${cardC(FX, FY, FR + 30, P.field, P.fieldD, 0, 8)}</g><g clip-path="url(#${sid}clip)">${stripes}</g>
<circle cx="${FX}" cy="${FY}" r="${FR}" fill="none" stroke="${P.paper}" stroke-width="10"/>${dash}<circle cx="${FX}" cy="${FY}" r="${IR}" fill="none" stroke="${P.yellow}" stroke-width="8" opacity=".7"/>
<g class="cut">${cardR(FX - 26, FY - 90, 52, 180, P.pitch, P.pitchD, 6, 3, 4)}</g>`;
  const spots = [[-0.86, 0.4], [-0.2, 0.92], [0.84, 0.42], [0.1, -0.88], [0.36, -0.2], [-0.4, 0.06], [0.2, 0.42], [-0.3, -0.36]];
  let fl2 = "";
  spots.forEach(([u, v], i) => (fl2 += topF(`${sid}f${i}`, f1(FX + u * FR * 0.92), f1(FY + v * FR * 0.92), P.blue, P.yellow)));
  const L2 = `${topF(sid + "bat", FX, FY - 100, P.paper, P.maroon)}${topF(sid + "kp", FX, FY - 150, P.blue, P.yellow)}${topF(sid + "bw", FX, FY + 120, P.blue, P.yellow)}${fl2}
<g id="${sid}hl" opacity="0"><circle cx="836" cy="563" r="62" fill="none" stroke="${P.red}" stroke-width="9" stroke-dasharray="18 12"/></g>
${topF(sid + "y", 836, 563, P.blue, P.yellow)}
${signBoard(sid + "sg", 540, 300, 400, 520, 120, ["OVER RATE: WHITE BALL"], P.paper, P.paperD, P.ink, 52)}
${tag(540, 468, "1 MORE INSIDE THE RING", 520, -2, sid + "tag", 34)}`;
  put(sid, svg(layers(sid, L0, L1, L2, ""), P.hill2));
}
// 8 · 12 Test nations behind a velvet rope; pull back to every ICC member
function sc8(sid = "s8") {
  const mk12 = [FLAG.ENG, FLAG.IND, ...flagMakers.slice(0, 10)];
  let f12 = "";
  mk12.forEach((mk, i) => { const r = i < 6 ? 0 : 1, c = i % 6; f12 += `<g id="${sid}f${i}">${flagOn(205 + c * 130 + r * 20, r ? 1000 : 860, 84, 56, mk, 120)}</g>`; });
  let wall = "", n = 0;
  for (let y = -560; y <= 2480; y += 150) {
    let row = "";
    for (let x = -440; x <= 1520; x += 124) {
      const xx = x + ((y / 150) % 2 ? 62 : 0);
      if ((xx > 190 && xx < 890 && y > 240 && y < 470) || (xx > 130 && xx < 960 && y > 700 && y < 1240)) continue;
      row += flagOn(xx, y, 70, 46, flagMakers[(n++ * 7) % 15], 90);
    }
    wall += `<g class="wrow">${row}</g>`;
  }
  const post = (x) => `<g class="cut">${cardR(x - 9, 1050, 18, 130, P.yellow, P.yellowD, 6, 2, 3)}${cardC(x, 1046, 16, P.yellow, P.yellowD, 2, 3)}${cardR(x - 34, 1172, 68, 18, P.yellowD, P.ink, 6, 2, 3)}</g>`;
  const rope = `<path d="M150 1060 Q345 1150 540 1060 Q735 1150 930 1060" stroke="${P.redD}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M150 1056 Q345 1146 540 1056 Q735 1146 930 1056" stroke="${P.red}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  const L0 = `${strung(sid + "c1", 120, -400, 720, cloudCard(0.6))}${strung(sid + "c2", 980, -400, 820, cloudCard(0.5))}`;
  const L2 = `${hill(-900, 2000, 1200, 40, P.hill, P.hillD)}${wall}${f12}${rope}${post(150)}${post(540)}${post(930)}
${place(sid + "A", 540, 1110, 0.55, front(sid + "P", { ...T, shades: true }))}
${signBoard(sid + "sg", 540, 300, 400, 640, 140, ["12 TEST NATIONS", "EVERY ICC MEMBER: T20I"], P.paper, P.paperD, P.maroon, 60)}`;
  put(sid, svg(layers(sid, L0, "", L2, ""), P.skyL));
}
// 9 · two formats born by accident
function sc9(sid = "s9") {
  const L0 = `${strung(sid + "sun", 540, -400, 1280, sunCard(120))}${hill(-500, 700, 1060, 210, P.mauve, P.mauveD)}${hill(380, 1700, 1040, 250, P.mauve, P.mauveD)}`;
  const L1 = `${hill(-600, 520, 1150, 150, P.plum, P.plumD)}${hill(300, 1600, 1170, 130, P.plum, P.plumD)}${bush(70, 1120, 0.8, P.plumD, P.nightD)}${bush(1000, 1130, 0.8, P.plumD, P.nightD)}`;
  const L2 = `${hill(-900, 2000, 1210, 50, P.duskD, P.mauveD)}
${placard(sid + "pO", 330, 420, 820, "ODI", "1971", 270, 54)}${placard(sid + "pX", 750, 420, 820, "T20", "2005", 270, 54)}
${place(sid + "A1", 330, 1060, 0.7, front(sid + "P1", { ...O }))}${place(sid + "A2", 750, 1060, 0.7, front(sid + "P2", { ...X }))}
${inkStamp(sid + "st", 540, 680, "BY ACCIDENT", 520, 84, -6)}`;
  const L3 = `<g class="cut">${blades(-300, 1400, 1960, 70, 420, P.plum, P.plumD, 10)}</g>`;
  put(sid, svg(layers(sid, L0, L1, L2, L3), P.dusk));
}
// 10 · Melbourne 1971: rain on strings, covers on, TEST flips to ONE DAY
function sc10(sid = "s10") {
  const rn = (k) => `<g class="rn">${rain(46, -200, 1300, 120 + k * 60, 1500, P.cloud)}</g>`;
  const L0 = `${strung(sid + "sun", 820, -400, 620, sunCard(80))}${hill(-500, 700, 1040, 170, P.stone, P.stoneD)}${hill(400, 1700, 1010, 210, P.stone, P.stoneD)}
${strung(sid + "c1", 180, -400, 760, cloudCard(0.85, P.stoneD, P.steel))}${strung(sid + "c2", 900, -400, 700, cloudCard(0.7, P.stoneD, P.steel))}${strung(sid + "c3", 560, -400, 600, cloudCard(0.6, P.stone, P.stoneD))}`;
  const L1 = `${stand(-200, 1300, 1000, 1, 100, 0.48, 5)}${hill(-600, 520, 1130, 140, P.leaf, P.leafD)}${hill(300, 1600, 1150, 120, P.leaf, P.leafD)}${rn(0)}`;
  const L2 = `${hill(-900, 2000, 1200, 50, P.fieldD, P.leafD)}<g id="${sid}cv"><g class="cut">${cardP("-200,1150 1300,1150 1300,1232 -200,1232", P.white, P.whiteD, 0, 6)}</g>${[0, 1, 2, 3, 4].map((i) => `<path d="M${-100 + i * 290} 1170 q60 -16 120 0" stroke="${P.whiteD}" stroke-width="6" fill="none"/>`).join("")}</g>
${place(sid + "A1", 250, 1040, 0.7, front(sid + "P1", { ...T, hold: brolly }))}${place(sid + "A2", 830, 1040, 0.7, front(sid + "P2", { ...OPP, holdL: brolly }))}
${signBoard(sid + "sg", 540, 300, 400, 440, 140, ["TEST", "ONE DAY"], P.paper, P.paperD, P.maroon, 100)}
${tag(540, 520, "MELBOURNE · 1971", 420, -2, sid + "tag", 38)}${rn(1)}`;
  put(sid, svg(layers(sid, L0, L1, L2, ""), P.stone));
}
// 11 · 46,000 came: the first ODI
function sc11(sid = "s11") {
  const b = dayBack(sid, { sunX: 880, sunLen: 500, sunR: 70, c1x: -40, c2x: 1100 });
  let rows = "";
  for (let r = 0; r < 4; r++) rows += `<g id="${sid}row${r}">${stand(-160 + (r % 2) * 40, 1260, 1000 - r * 80, 1, 92, 0.62 - r * 0.05, r * 3, "rod")}</g>`;
  const rowsBack = rows.split(`<g id="${sid}row`).slice(1).reverse().map((s) => `<g id="${sid}row` + s).join("");
  const L1 = `<g class="cut">${cardP("-300,700 1400,700 1400,1100 -300,1100", P.stone, P.stoneD)}</g>${rowsBack}${b.L1}`;
  const L2 = `${ground(1220)}
${place(sid + "A1", 230, 1080, 0.6, front(sid + "P1", { ...T, hold: "bat" }))}${place(sid + "A2", 850, 1080, 0.6, front(sid + "P2", { ...OPP, hold: "ball:red" }))}
${signBoard(sid + "sg", 540, 300, 400, 440, 150, ["0", "12,000", "31,000", "46,000"], P.ink, P.ink, P.yellow, 116)}
${tag(540, 520, "MCG · 5 JAN 1971", 400, -2, sid + "tag", 36)}
${inkStamp(sid + "st", 540, 700, "FIRST ODI", 460, 100, -6)}`;
  put(sid, svg(layers(sid, b.L0, L1, L2, b.L3), P.sky));
}
// 12 · 2005, night: the first men's T20I was half a joke
function sc12(sid = "s12") {
  const b = nightBack(sid, { floods: true, mx: 900, ml: 580 });
  const L1 = lampsOn(`${b.L1}`).replace(`${hill(-600, 520, 1130, 140, P.nightL, P.night)}`, `${stand(-200, 1300, 1010, 1, 104, 0.5, 1)}${hill(-600, 520, 1130, 140, P.nightL, P.night)}`);
  const L2 = `${hill(-900, 2000, 1210, 50, P.fieldD, P.leafD)}
${place(sid + "A1", 320, 1060, 0.78, front(sid + "P1", { ...BEIGE }))}${place(sid + "A2", 760, 1060, 0.78, front(sid + "P2", { ...GOLD }))}
${tag(540, 305, "AUCKLAND · 17 FEB 2005", 560, -2, sid + "tag", 34)}
${signBoard(sid + "sg", 540, 390, 300, 420, 130, ["T20I No. 1"], P.orange, P.orangeD, P.white, 80)}`;
  put(sid, svg(layers(sid, b.L0, L1, L2, b.L3), P.night));
}
// 13 · beige retro kits, a fake underarm
function sc13(sid = "s13") {
  const b = nightBack(sid, { floods: true, mx: 200, ml: 560, c1x: 900 });
  const L2 = `${hill(-900, 2000, 1200, 40, P.fieldD, P.leafD)}<g class="cut">${cardP("-400,1170 1500,1170 1500,1236 -400,1236", P.pitch, P.pitchD, 0, 6)}</g>${stumps(1000, 1214, 0.6)}
${place(sid + "B", 870, 1010, 0.74, side(sid + "Q", { ...BEIGE, hold: "bat", pads: true, gloves: true }), true)}
${place(sid + "A", 250, 1010, 0.74, side(sid + "P", { ...GOLD, hold: held(sid + "hb", ball(22, "white")) }))}
<g id="${sid}ball" transform="translate(330 1194)" opacity="0">${ball(22, "white")}</g>
${tag(540, 330, "RETRO KITS · WIGS · FAKE TACHES", 720, -1.5, sid + "tag", 30)}`;
  put(sid, svg(layers(sid, lampsOn(b.L0), lampsOn(b.L1), L2, b.L3), P.night));
}
// 14 · a red card from the umpire (whip pan in)
function sc14(sid = "s14") {
  const b = nightBack(sid, { floods: true, mx: 860, ml: 560 });
  const L2 = `${hill(-900, 2000, 1200, 40, P.fieldD, P.leafD)}
${place(sid + "B", 160, 1110, 0.5, side(sid + "BP", { ...GOLD }))}
${place(sid + "U", 560, 1250, 1.02, front(sid + "UP", { ...U, hold: `<g class="prop" transform="translate(0 40) rotate(6)"><g class="cut">${cardR(-38, 0, 76, 108, P.red, P.redD, 8, 3, 5)}</g></g>` }))}
${tag(540, 330, "ALL IN FUN", 320, -2, sid + "tag", 40)}`;
  put(sid, svg(layers(sid, b.L0, lampsOn(b.L1), L2, b.L3), P.night));
}
// 15 · finale: the checklist under the moon, send it on
const LIST = ["ODI: 2 NEW BALLS, 1 AFTER OVER 34", "TEST BALLS: DUKES · SG · KOOKABURRA", "WHITE BALL: ALL KOOKABURRA", "NEW BATTER: 2 MIN, OR 90 SEC IN T20I", "SLOW OVERS: POINTS, OR A FIELDER IN", "12 TEST NATIONS, EVERY MEMBER PLAYS T20I", "FIRST ODI: A 1971 RAINOUT", "FIRST T20I: A RED-CARD JOKE"];
function sc15(sid = "s15") {
  const b = nightBack(sid, { mx: 960, ml: 520, mr: 70, c1x: 60, cl: 640 });
  const top = 400, rh = 58;
  const rows = LIST.map((s, i) => `<g id="${sid}r${i}">${i % 2 ? "" : `<rect x="96" y="${top + i * rh}" width="888" height="${rh}" fill="${P.paperD}" opacity=".55"/>`}<rect x="122" y="${top + i * rh + 12}" width="34" height="34" rx="4" fill="none" stroke="${P.ink}" stroke-width="4"/>${tx(184, top + i * rh + 43, 33, s, P.ink, "start")}</g><g id="${sid}k${i}" transform="translate(139 ${top + i * rh + 27})"><path d="M-14 0 L-3 12 L18 -16" stroke="${P.red}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("");
  const board = `<g id="${sid}board"><line x1="160" y1="-400" x2="160" y2="330" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/><line x1="920" y1="-400" x2="920" y2="330" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/>
<g class="cut">${cardP(torn(70, 300, 940, 600, 6, 46), P.paper, P.paperD, 6, 9)}</g>${brad(160, 330, 9)}${brad(920, 330, 9)}${tx(540, 382, 50, "PART 2 CHECKLIST", P.maroon)}${rows}
${tw(540, 880, 21, "Sources: ICC men's playing conditions (Oct 2026), ESPNcricinfo", P.ink)}</g>`;
  const plane = `<g id="${sid}pl" opacity="0"><g class="cut">${cardP("0,0 120,-30 30,24", P.white, P.whiteD, 3, 5)}${cardP("30,24 120,-30 44,44", P.paperD, P.whiteD, 2, 3)}</g></g>`;
  const L2 = `${hill(-900, 2000, 1220, 50, P.fieldD, P.leafD)}${board}
${place(sid + "A1", 190, 1160, 0.5, front(sid + "P1", { ...T }))}${place(sid + "A2", 420, 1160, 0.5, front(sid + "P2", { ...O }))}${place(sid + "A3", 660, 1160, 0.5, front(sid + "P3", { ...X }))}${place(sid + "A4", 890, 1160, 0.5, front(sid + "P4", { ...U }))}
${plane}`;
  put(sid, svg(layers(sid, b.L0, b.L1, L2, b.L3), P.night));
}

function buildScenes() { [sc1, sc2, sc3, sc4, sc5, sc6, sc7, sc8, sc9, sc10, sc11, sc12, sc13, sc14, sc15].forEach((f) => f()); }
