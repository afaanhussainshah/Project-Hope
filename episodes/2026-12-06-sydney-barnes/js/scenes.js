// ---------- cast: Sydney Barnes (England navy cap, cream shirt) ----------
const BAR = { cap: C.navy, band: "#101A24", btn: C.gold, shirt: "#EFE8D6", hair: "#7A6A58", stubble: 1 };
const hero = (id, x, y, s, m, o = {}) => at(x, y, s, guy(id, { ...BAR, m, ...o }));
const ballArm = (id, bid) => arm(id, 175, 290, -70, 130, "#EFE8D6", "#E9B990", `<g transform="translate(0 -50)">${ballP(bid, 62)}</g>`);
const card = (id, x, y, w, h, lines) => {
  const tot = lines.reduce((a, l) => a + l[1], 0);
  let yy = y + (h - tot) / 2, s = "";
  lines.forEach((l) => { yy += l[1] * 0.86; s += tx(x + w / 2, yy, l[1], l[0], l[2] || C.ink); yy += l[1] * 0.14; });
  return G(id, board(x, y, w, h, C.paper, "#CFC8B3") + tape(x + w / 2 - 65, y - 14) + s);
};
const lab = (id, x, y, w, str, col) => G(id, board(x, y, w, 120, C.paper, "#CFC8B3") + `<rect x="${x + 24}" y="${y + 98}" width="${w - 48}" height="12" fill="${col}"/>` + tx(x + w / 2, y + 86, 84, str, C.ink));
const coin = (id, r = 38) => `<g id="${id}" class="cut"><circle r="${r}" fill="${C.gold}"/><circle r="${r * 0.78}" fill="none" stroke="#B88A1E" stroke-width="5"/>${tx(0, r * 0.38, r * 1.05, "£", "#8A6410")}</g>`;
const tick = (id, x, y) => `<path id="${id}" class="dr" pathLength="1" d="M${x - 40} ${y} L${x - 8} ${y + 36} L${x + 44} ${y - 40}" stroke="#2E7D32" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const slot = (id, x, y, str, empty) => G(id, board(x, y, 150, 190, empty ? "#E5DEC9" : C.paper, "#CFC8B3") + tx(x + 75, y + 78, 64, str, empty ? "#9A9486" : C.ink));

// A1  0 - 2.64  hook
put("sA1", svg(rays("rA1", 540, 860, 24, "#CF9368") + tagChip(60, 285, "SOUNDS LIKE A MYTH") +
  card("cA1", 100, 360, 880, 330, [["189 WICKETS.", 120, C.ink], ["PART-TIME.", 120, C.stamp]]) +
  hero("barA", 540, 1000, 0.95, "smirk", { arms: ballArm("bAarm", "bAb") }), C.kraft2));

// A2  2.64 - 5.04  county crossed out
put("sA2", svg(pavilion() + card("cA2", 100, 330, 880, 230, [["COUNTY CRICKET", 110, C.ink]]) +
  `<g id="xA"><line x1="150" y1="360" x2="930" y2="540" stroke="${C.stamp}" stroke-width="26" stroke-linecap="round"/><line x1="930" y1="360" x2="150" y2="540" stroke="${C.stamp}" stroke-width="26" stroke-linecap="round"/></g>` +
  hero("barA2", 540, 1060, 0.85, "smirk"), "#BFD9E6"));

// B  5.04 - 8.04  name card
put("sB", svg(rays("rB", 540, 900, 24, "#B7D2E0") + card("cB", 100, 330, 880, 430, [["SYDNEY", 170, C.ink], ["BARNES", 170, C.stamp]]) +
  `<g id="tgB">${tagChip(291, 800, "EARLY 1900s · ENGLAND")}</g>` + hero("barB", 540, 1130, 0.8, "smile"), C.sky));

// C1  8.04 - 10.94  swing / cut / spin
put("sC1", svg(`<rect y="0" width="1080" height="1920" fill="#BFD9E6"/>${grass(1240)}<polygon points="400,330 680,330 740,1210 340,1210" fill="#D9C28F"/><rect x="340" y="1130" width="400" height="10" fill="${C.paper}"/><rect x="420" y="372" width="240" height="10" fill="${C.paper}"/>${[0, 1, 2].map((i) => `<rect x="${516 + i * 22}" y="330" width="12" height="62" fill="${C.ink}"/>`).join("")}
<path id="pSw" class="dr" pathLength="1" d="M540 1150 C430 900 690 680 548 410" stroke="${C.stamp}" stroke-width="18" fill="none" stroke-linecap="round"/>
<path id="pCu" class="dr" pathLength="1" d="M560 1150 L610 770 L534 410" stroke="${C.gold}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path id="pSp" class="dr" pathLength="1" d="M520 1150 L520 780 L450 410" stroke="${C.blue}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${lab("lSw", 60, 450, 270, "SWING", C.stamp)}${lab("lCu", 740, 650, 210, "CUT", C.gold)}${lab("lSp", 60, 870, 250, "SPIN", C.blue)}`, "#BFD9E6"));

// C2  10.94 - 12.8  brisk medium pace
(() => {
  const P = (a) => [(540 + 300 * Math.cos((a * Math.PI) / 180)).toFixed(0), (900 + 300 * Math.sin((a * Math.PI) / 180)).toFixed(0)];
  const seg = (a, b, col) => { const [x1, y1] = P(a), [x2, y2] = P(b); return `<path d="M${x1} ${y1} A300 300 0 0 1 ${x2} ${y2}" stroke="${col}" stroke-width="64" fill="none"/>`; };
  put("sC2", svg(rays("rC2", 540, 900, 24, "#CF9368") + `<g class="cut">${seg(180, 240, C.pitch)}${seg(240, 300, C.gold)}${seg(300, 360, C.stamp)}</g>
<g id="needle"><polygon points="528,900 540,628 552,900" fill="${C.ink}"/></g><circle cx="540" cy="900" r="34" fill="${C.ink}"/>${tagChip(340, 960, "MEDIUM PACE · BRISK")}` + hero("barC", 540, 1210, 0.62, "smirk"), C.kraft2));
})();

// D  12.8 - 15.2  county pay
put("sD", svg(rays("rD", 540, 900, 24, "#CF9368") + card("cD", 130, 330, 820, 260, [["COUNTY PAY", 140, C.ink]]) +
  `<g id="coinD">${at(540, 760, 1.3, coin("cnD"))}</g>` + hero("barD", 540, 1080, 0.82, "frown"), C.kraft2));

// E1  15.2 - 17.0  the leagues
put("sE1", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${crowd(520, 3)}${grass(700)}${card("cE1", 110, 330, 860, 190, [["LEAGUE CRICKET", 110, C.ink]])}
${[0, 1, 2, 3, 4].map((i) => `<g id="cs${i}" class="cut"><ellipse cx="790" cy="${1180 - i * 36}" rx="82" ry="26" fill="#B88A1E"/><ellipse cx="790" cy="${1166 - i * 36}" rx="82" ry="26" fill="${C.gold}"/></g>`).join("")}` +
  hero("barE1", 340, 1010, 0.8, "smile"), C.pitch));

// E2  17.0 - 19.36  Staffordshire, minor county
put("sE2", svg(rays("rE2", 540, 900, 24, "#A4C2D0") + card("cE2", 90, 330, 900, 230, [["STAFFORDSHIRE", 120, C.ink]]) +
  `<g transform="translate(540 760) rotate(-6)"><g id="stE"><rect x="-340" y="-85" width="680" height="170" fill="${C.paper}"/>${stampP("stE2", "MINOR COUNTY", 640, 150)}</g></g>` + hero("barE2", 540, 1110, 0.8, "flat"), C.sky));

// F  19.36 - 21.12  England picked him
put("sF", svg(`<rect width="1080" height="1920" fill="#28405A"/>` + rays("rF", 540, 900, 24, "#2F4C6A") + card("cF", 110, 330, 860, 240, [["ENGLAND", 160, C.navy]]) +
  `<g transform="translate(540 760) rotate(-8)"><g id="stF"><rect x="-320" y="-95" width="640" height="190" fill="${C.paper}"/>${stampP("stF2", "PICKED", 600, 170)}</g></g>` + hero("barF", 540, 1130, 0.8, "o"), "#28405A"));

// G1  21.12 - 22.88  27 tests
put("sG1", svg(card("cG1", 110, 350, 860, 620, [["27", 380, C.ink], ["TESTS", 150, C.stamp]]) + `<g id="tgG1">${tagChip(335, 1040, "ENGLAND · 1901–14")}</g>`, C.dgreen));

// G2  22.88 - 24.88  189 wickets
put("sG2", svg(rays("rG2", 540, 900, 24, "#CF9368") + card("cG2", 110, 350, 860, 640, [["189", 400, C.ink], ["WICKETS", 150, C.stamp]]) +
  `<g id="stumps"><g class="cut">${[0, 1, 2].map((i) => `<rect x="${506 + i * 34}" y="1040" width="22" height="220" fill="${C.paper}"/>`).join("")}</g><rect id="bail1" class="cut" x="506" y="1026" width="30" height="10" fill="${C.gold}"/><rect id="bail2" class="cut" x="546" y="1026" width="30" height="10" fill="${C.gold}"/></g><g id="gball">${ballP("gB2", 40)}</g>`, C.kraft2));

// G3  24.88 - 26.56  16 runs each
put("sG3", svg(rays("rG3", 540, 900, 24, "#B7D2E0") + card("cG3", 110, 350, 860, 620, [["16", 380, C.ink], ["RUNS EACH", 130, C.stamp]]) + `<g id="tgG3">${tagChip(324, 1040, "TEST AVERAGE 16.43")}</g>`, C.sky));

// H1  26.56 - 29.04  South Africa
put("sH1", svg(`<rect width="1080" height="1920" fill="#EBC08A"/><circle cx="800" cy="720" r="110" fill="${C.gold}"/><polygon points="0,1010 130,790 210,710 850,710 960,790 1080,1010" fill="#8A6A58"/><rect y="1010" width="1080" height="910" fill="${C.kraft}"/>` +
  card("cH1", 90, 330, 900, 260, [["SOUTH AFRICA", 130, C.ink]]) + `<g id="tgH1">${tagChip(340, 620, "TOUR OF 1913–14")}</g>` + hero("barH1", 540, 1120, 0.8, "smile"), "#EBC08A"));

// H2  29.04 - 32.0  49 wickets in 4 tests
put("sH2", svg(rays("rH2", 540, 900, 24, "#CF9368") + card("cH2", 110, 330, 860, 540, [["49", 330, C.ink], ["WICKETS", 130, C.stamp]]) +
  [0, 1, 2, 3].map((i) => `<g id="tb${i}">${board(130 + i * 210, 930, 190, 140, C.paper, "#CFC8B3")}${tx(225 + i * 210, 1020, 54, "TEST " + (i + 1), C.ink)}</g>`).join(""), C.kraft2));

// I1  32.0 - 33.44  the fifth test
put("sI1", svg(`<rect width="1080" height="1920" fill="#B9D4E0"/>` + [0, 1, 2, 3, 4].map((i) => slot("sl" + i, 135 + i * 165, 480, "T" + (i + 1), i === 4)).join("") +
  [0, 1, 2, 3].map((i) => tick("tk" + i, 210 + i * 165, 640)).join("") +
  `<g transform="translate(540 860) rotate(-8)"><g id="stI1"><rect x="-290" y="-85" width="580" height="170" fill="${C.paper}"/>${stampP("stI", "MISSED", 560, 150)}</g></g>` + hero("barI1", 540, 1190, 0.6, "flat"), "#B9D4E0"));

// I2  33.44 - 35.76  row about money
put("sI2", svg(rays("rI2", 540, 900, 24, "#CF9368") + `<g id="tgI2">${tagChip(60, 290, "REPORTEDLY")}</g>` + bubble("bubI1", 80, 400, 460, 160, ["£ £ £"], "left") + bubble("bubI2", 500, 640, 440, 160, ["NO."], "right") +
  hero("barI2", 380, 1110, 0.8, "frown"), C.kraft2));

// J1  35.76 - 37.76  best of his age
put("sJ1", svg(rays("rJ1", 540, 900, 24, "#E9BE55") + card("cJ1", 100, 330, 880, 520, [["BEST BOWLER", 130, C.ink], ["OF HIS AGE", 130, C.stamp]]) +
  star4("spJ1", 150, 960, 44) + star4("spJ2", 930, 1030, 56) + hero("barJ1", 540, 1170, 0.75, "grin"), "#F2CE6B"));

// J2  37.76 - 39.92  part-time by choice
put("sJ2", svg(rays("rJ2", 540, 900, 24, "#CF9368") + card("cJ2", 100, 330, 880, 330, [["PART-TIME", 190, C.ink]]) +
  `<g transform="translate(540 830) rotate(-6)"><g id="stJ"><rect x="-370" y="-100" width="740" height="200" fill="${C.paper}"/>${stampP("stJ2", "BY CHOICE", 700, 170)}</g></g>` + hero("barJ2", 540, 1180, 0.72, "smirk"), C.kraft2));

// K  39.92 - 42.6  the question (loop frame = A1)
put("sK", svg(rays("rK", 540, 860, 24, "#CF9368") + tagChip(60, 285, "SOUNDS LIKE A MYTH") +
  card("cK", 100, 360, 880, 330, [["GREATEST", 120, C.ink], ["BOWLER EVER?", 120, C.stamp]]) +
  hero("barK", 540, 1000, 0.95, "smirk", { arms: ballArm("bKarm", "bKb") }), C.kraft2));
