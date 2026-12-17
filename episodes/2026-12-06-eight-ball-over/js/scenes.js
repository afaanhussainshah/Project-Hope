// ---------- helpers for this episode ----------
const BG = C.dgreen;
const ball = (cls, x, y, r) =>
  `<g class="${cls}"><circle cx="${x + 5}" cy="${y + 6}" r="${r}" fill="rgba(0,0,0,.3)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.red}"/><path d="M${x - r * 0.62} ${y - r * 0.45} A${r * 0.75} ${r * 0.75} 0 0 1 ${x - r * 0.1} ${y - r * 0.8}" stroke="#D9574A" stroke-width="${r * 0.1}" fill="none" stroke-linecap="round"/><path d="M${x - r * 0.1} ${y - r * 0.97} Q${x + r * 0.3} ${y} ${x - r * 0.1} ${y + r * 0.97}" stroke="${C.paper}" stroke-width="${r * 0.07}" fill="none" stroke-dasharray="${r * 0.14} ${r * 0.1}"/></g>`;
const row = (cls, n, cx, y, r, gap) => Array.from({ length: n }, (_, i) => ball(cls, cx + (i - (n - 1) / 2) * gap, y, r)).join("");
const slot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="none" stroke="${C.gold}" stroke-width="6" stroke-dasharray="14 10"/>`;
const chip = () => `<g class="cut"><rect x="300" y="290" width="480" height="64" fill="${C.gold}"/>${tx(540, 342, 46, "SOUNDS LIKE A MYTH", C.ink, "middle", 'letter-spacing="3"')}</g>`;
const ovCard = (id, x, y, w, h, fill, title, tcol = C.paper) => `<g id="${id}">${board(x, y, w, h, fill, "#0d241c")}${tx(x + w / 2, y + 92, 84, title, tcol)}</g>`;

// A 0 - 4.9  six balls become eight
put("sA", svg(
  chip() +
  `<g id="aBoard">${board(100, 420, 880, 380, C.navy, "#0b141c")}${tw(540, 505, 44, "AUSTRALIA · ONE OVER", C.gold)}</g>` +
  [6, 7].map((i) => slot(176 + i * 104 + 0, 650, 44)).map((s, k) => `<g id="aSl${k}">${s.replace("176", "176")}</g>`).join("") +
  row("aB", 6, 540 - 104 * 1, 650, 44, 104).replace(/x/g, "x") +
  `<g id="aX">${[6, 7].map((i) => ball("aXb", 176 + i * 104, 650, 44)).join("")}</g>` +
  `<g id="a6">${tx(330, 1190, 380, "6", C.paper)}<line x1="190" y1="1100" x2="470" y2="880" stroke="${C.stamp}" stroke-width="30" stroke-linecap="round"/></g>` +
  `<g id="a8">${tx(740, 1190, 380, "8", C.gold)}</g>`, BG));

// B 4.9 - 11.9  never fixed: 4, 5, 6
(() => {
  const card = (id, n, cx, balls) => {
    const x = cx - 120;
    let b = "";
    balls.forEach((rowN, ri) => (b += row("bb" + id, rowN, cx, 820 + ri * 66, 26, 62)));
    return `<g id="${id}">${board(x, 480, 240, 520, C.paper, C.kraftD)}${tx(cx, 740, 240, n, C.ink)}${b}</g>`;
  };
  put("sB", svg(
    `<g id="bStamp">${stampP("bSt", "NEVER FIXED", 760, 170)}</g>`.replace('id="bStamp"', 'id="bStamp" transform="translate(540 760) rotate(-6)"') +
    card("bC4", "4", 190, [2, 2]) + card("bC5", "5", 540, [3, 2]) + card("bC6", "6", 830, [3, 3]), BG));
})();

// C 11.9 - 16.9  Australia eight until 1979
put("sC", svg(
  `<g id="cCard">${board(120, 400, 840, 460, C.navy, "#0b141c")}${tx(540, 510, 110, "AUSTRALIA", C.paper)}${row("cB", 4, 540, 640, 44, 112)}${row("cB", 4, 540, 760, 44, 112)}</g>` +
  `<g id="cTests">${tw(540, 925, 50, "IN TESTS, UNTIL", C.gold)}</g>` +
  `<g id="c79">${tx(540, 1210, 300, "1979", C.paper)}</g>`, BG));

// D 16.9 - 22.5  England, NZ, SA
(() => {
  const cd = (id, y, fill, name, yr) => `<g id="${id}">${board(110, y, 860, 270, fill, "#0d241c")}${tx(160, y + 120, 112, name, C.paper, "start")}${yr ? tx(930, y + 120, 112, yr, C.gold, "end") : ""}${row("dB" + id, 8, 540, y + 205, 26, 100)}</g>`;
  put("sD", svg(cd("dEng", 330, C.navy, "ENGLAND", "1939") + cd("dNz", 660, "#222", "NEW ZEALAND", "") + cd("dSa", 990, C.saf, "S. AFRICA", ""), BG));
})();

// E 22.5 - 28.4  not comparable
put("sE", svg(
  `<g id="eTag">${tagChip(300, 300, "RUNS PER OVER")}</g>` +
  `<g id="e6">${board(110, 400, 860, 330, C.paper, C.kraftD)}${tx(160, 520, 120, "6-BALL OVER", C.ink, "start")}${row("eB6", 6, 540, 640, 38, 120)}</g>` +
  `<g id="e8">${board(110, 800, 860, 330, C.paper, C.kraftD)}${tx(160, 920, 120, "8-BALL OVER", C.ink, "start")}${row("eB8", 8, 540, 1040, 36, 100)}</g>` +
  `<g id="eNe"><g transform="translate(400 330) scale(.6)"><rect x="680" y="800" width="240" height="46" fill="${C.stamp}"/><rect x="680" y="900" width="240" height="46" fill="${C.stamp}"/><rect x="760" y="760" width="46" height="230" fill="${C.stamp}" transform="rotate(25 783 875)"/></g></g>`, BG));

// F 28.4 - 32.8  six became standard
put("sF", svg(
  `<g id="f6">${tx(540, 1070, 760, "6", C.gold)}</g>` +
  `<g id="fTag">${tw(540, 340, 60, "WORLD STANDARD", C.paper)}</g>` +
  `<g id="fSt">${stampP("fS", "UNDER 50 YEARS", 700, 130).replace('<g id="fS">', '<g id="fS" transform="translate(540 1200) rotate(-5)">')}</g>`, BG));

// G 32.8 - 35.71  question
put("sG", svg(
  `<g id="gC">${board(110, 400, 860, 640, C.paper, C.kraftD)}${tx(540, 640, 300, "T20", C.ink)}${tx(540, 820, 150, "8-BALL OVERS?", C.stamp)}${row("gB", 8, 540, 940, 34, 100)}</g>`, BG));
