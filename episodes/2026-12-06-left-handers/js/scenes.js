// ---------- C6 Left-Handers: stat-wars, flat papercut ----------
const LEFT = C.stamp;
const pers = (id, x, y, s, fill = C.paper, o = {}) => {
  const bat = o.bat ? `<g transform="rotate(${o.bat > 1 ? 28 : -28} ${o.bat > 1 ? 70 : -70} 40)"><rect x="${o.bat > 1 ? 62 : -78}" y="-40" width="16" height="150" rx="6" fill="${C.wood}"/><rect x="${o.bat > 1 ? 56 : -84}" y="-70" width="28" height="60" rx="8" fill="${C.kraft}"/></g>` : "";
  const ball = o.ball ? `<circle cx="-82" cy="30" r="22" fill="${C.stamp}"/><path d="M-100 20 Q-82 30 -64 20" stroke="#fff" stroke-width="3" fill="none"/>` : "";
  return `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})"><g class="cut">${bat}${ball}
<path d="M-58 105 Q-62 -10 -30 -35 L30 -35 Q62 -10 58 105Z" fill="${fill}"/>
<circle cx="0" cy="-82" r="42" fill="${o.skin || "#E9B990"}"/>
<path d="M-42 -88 Q-40 -132 0 -128 Q40 -132 42 -88 Q10 -110 -42 -88Z" fill="${o.hair || "#2A1A10"}"/></g></g></g>`;
};
const lbl = (x, y, w, h, big, small, fill = C.paper, col = C.ink, bigCol = C.stamp) =>
  `<g>${board(x, y, w, h, fill, C.kraftD)}${tx(x + w / 2, small ? y + h - 28 : y + h / 2 + 40, small ? 100 : 130, big, bigCol)}${small ? tx(x + w / 2, y + 64, small.length > 8 ? 44 : 56, small, col) : ""}</g>`;

// A 0-2.9  1 in 10 people
(() => {
  let inner = tx(540, 470, 200, "1 IN 10", C.paper) + tw(540, 540, 40, "PEOPLE ARE LEFT-HANDED", C.gold);
  const xs = [220, 380, 540, 700, 860];
  for (let i = 0; i < 10; i++) inner += pers("pA" + i, xs[i % 5], i < 5 ? 770 : 1000, 1.0, i === 7 ? LEFT : C.paper);
  inner += `<g id="lblA">${board(330, 1090, 420, 80, C.gold, C.kraftD)}${tx(540, 1152, 60, "LEFT-HANDED", C.ink)}</g>`;
  put("sA", svg(inner, C.dgreen));
})();
// B 2.9-7.4  1 in 6 Test batters
(() => {
  let inner = tx(540, 480, 200, "1 IN 6", C.ink) + tw(540, 570, 40, "TEST BATTERS BAT LEFT-HANDED", C.navy);
  const xs = [260, 540, 820];
  for (let i = 0; i < 6; i++) inner += pers("pB" + i, xs[i % 3], i < 3 ? 760 : 1050, 1.2, i === 4 ? LEFT : C.paper, { bat: i === 4 ? 1 : 0 });
  put("sB", svg(inner, C.sky));
})();
// C 7.4-13.2  top 50
(() => {
  let inner = tx(540, 470, 190, "TOP 50", C.paper) + tw(540, 540, 40, "HIGHEST RUN-SCORERS", C.gold);
  const lefts = new Set();
  const order = [3, 7, 12, 15, 19, 22, 26, 28, 31, 34, 37, 41, 44, 46, 5, 17, 39];
  order.forEach((n) => lefts.add(n));
  for (let i = 0; i < 50; i++) inner += `<circle id="dC${i}" class="dC${lefts.has(i) ? " dL" : ""}" cx="${171 + (i % 10) * 82}" cy="${640 + Math.floor(i / 10) * 80}" r="29" fill="${C.paper}"/>`;
  inner += `<g id="pctC">${tx(540, 1130, 170, "34%", C.gold)}</g>`;
  put("sC", svg(`<g class="cut">${inner}</g>`, C.dgreen));
})();
// D1 13.2-17.1  bowlers practise vs right-handers
(() => {
  let inner = tx(540, 440, 120, "NETS", C.paper) + tw(540, 510, 40, "BOWLERS PRACTISE AGAINST…", C.gold);
  inner += pers("bwD", 270, 760, 1.6, C.blue, { ball: 1 });
  [620, 780, 920].forEach((x, i) => (inner += pers("rD" + i, x, 880, 1.0)));
  inner += `<g id="bD">${board(560, 1020, 380, 100, C.paper, C.kraftD)}${tx(750, 1096, 60, "RIGHT-HANDERS", C.ink)}</g>`;
  inner += `<circle id="ballD" cx="330" cy="790" r="20" fill="${C.stamp}"/>`;
  put("sD1", svg(inner, C.navy));
})();
// D2 17.1-21.8  routine vs awkward lines
(() => {
  const panel = (id, x, lab, col, path, pid, word) => `<g id="${id}">${board(x, 360, 420, 640, C.pitch, C.pitchD)}
<rect x="${x + 120}" y="360" width="180" height="640" fill="#C9B58A"/>
${[0, 1, 2].map((k) => `<rect x="${x + 180 + k * 28}" y="880" width="12" height="80" fill="${C.paper}"/>`).join("")}
<path id="${pid}" d="${path}" stroke="${col}" stroke-width="14" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"/>
${tx(x + 210, 440, 60, lab, C.paper)}
<g id="${id}w">${board(x + 40, 1040, 340, 90, col, C.kraftD)}${tx(x + 210, 1108, 62, word, C.paper)}</g></g>`;
  const inner = panel("rtD", 60, "RIGHT-HANDER", C.blue, "M270 480 Q250 700 258 870", "lnR", "ROUTINE") +
    panel("lfD", 600, "LEFT-HANDER", LEFT, "M850 480 Q640 640 810 870", "lnL", "AWKWARD");
  put("sD2", svg(inner, C.navy));
})();
// E 21.8-24.2  rarity is an advantage
put("sE", svg(`${pers("pE", 540, 760, 2.4, LEFT, { bat: 1 })}<g id="plE">${board(120, 1010, 840, 190, C.gold, C.kraftD)}${tx(540, 1100, 80, "RARITY", C.ink)}${tx(540, 1180, 80, "= ADVANTAGE", C.stamp)}</g>`, C.sky));
// F 24.2-29.4  twist
put("sF", svg(`${tx(540, 450, 170, "THE TWIST", C.gold)}${pers("pF", 540, 740, 1.7, LEFT, { bat: 1 })}
<g id="bF1">${lbl(90, 990, 400, 190, "LEFT", "BATS")}</g><g id="bF2">${lbl(590, 990, 400, 190, "RIGHT", "EVERYTHING ELSE", C.paper, C.ink, C.blue)}</g>`, C.dgreen));
// G 29.4-33.2  Ganguly
put("sG", svg(`<g id="nmG">${board(110, 360, 860, 150, C.paper, C.kraftD)}${tx(540, 470, 100, "SOURAV GANGULY", C.ink)}</g>
${pers("pG", 540, 800, 1.6, C.blue, { bat: 1 })}
<g id="bG1">${lbl(80, 990, 410, 190, "LEFT", "BATTED")}</g><g id="bG2">${lbl(590, 990, 410, 190, "RIGHT", "BOWLED", C.paper, C.ink, C.blue)}</g>`, C.kraft2));
// H 33.2-36.05  question
put("sH", svg(`<g id="hL">${pers("pH1", 300, 790, 1.6, LEFT, { bat: 1 })}${lbl(100, 880, 400, 170, "LEFTY")}</g>
<g id="hR">${pers("pH2", 780, 790, 1.6, C.paper)}${lbl(580, 880, 400, 170, "RIGHTY", "", C.paper, C.ink, C.blue)}</g>
${tx(540, 430, 110, "HOW DO YOU BAT?", C.ink)}`, C.sky));
