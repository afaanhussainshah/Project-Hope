// ---------- cast ----------
const STE = { cap: C.saf, band: C.gold, btn: C.gold, shirt: C.saf, collar: C.gold, hair: "#B0804C", stubble: 1 };
const AND = { cap: C.navy, band: "#101A24", btn: C.paper, shirt: "#EFE8D6", collar: "#DDD5C0", hair: "#9A7A4A" };
const bg = (c) => `<rect width="1080" height="1920" fill="${c}"/>`;
const card = (id, x, y, w, h, fill = C.paper) => `<g id="${id}">${board(x, y, w, h, fill, C.kraftD)}</g>`;
const bigNum = (id, x, y, s, str, col = C.ink) => `<g id="${id}">${tx(x, y, s, str, col)}</g>`;

// 1  Steyn + 42
put("s1", svg(bg(C.dgreen) + at(330, 780, 0.95, guy("ste1", { ...STE, m: "grin" })) +
  card("c1", 480, 560, 520, 520, C.paper) + tape(680, 540, 120) +
  tw(740, 650, 44, "BALLS PER", C.ink) + tw(740, 700, 44, "WICKET", C.ink) + bigNum("n1", 740, 930, 330, "42", C.stamp) + tw(740, 1030, 38, "DALE STEYN · TESTS", C.ink), C.dgreen));

// 2  strike rate vs average
put("s2", svg(bg(C.dgreen) +
  card("c2a", 100, 470, 880, 330, C.gold) + tape(480, 450, 140) + tx(540, 690, 190, "STRIKE RATE", C.ink) +
  `<g id="gt"><polygon points="440,850 640,850 540,950" fill="${C.paper}"/></g>` +
  card("c2b", 250, 1020, 580, 200, C.kraft2) + tx(540, 1160, 120, "AVERAGE", C.kraftD), C.dgreen));

// 3  average = runs / wickets
put("s3", svg(bg("#1C2B3A") +
  card("c3", 90, 480, 900, 640, C.paper) + tape(470, 462, 140) +
  tx(540, 610, 100, "AVERAGE", C.stamp) + `<rect x="200" y="660" width="680" height="10" fill="${C.ink}"/>` +
  tx(540, 790, 130, "RUNS", C.ink) + `<rect x="200" y="840" width="680" height="10" fill="${C.ink}"/>` + tx(540, 990, 130, "WICKETS", C.ink) +
  `<g id="b3">${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="translate(${160 + i * 160} 1210)">${ballP("rb" + i, 48)}</g>`).join("")}</g>`, "#1C2B3A"));

// 4  five-day clock
(() => {
  let d = "";
  for (let i = 0; i < 5; i++) d += `<g id="day${i}">${board(70 + i * 190, 520, 170, 260, i % 2 ? C.kraft2 : C.kraft, C.kraftD)}${tx(155 + i * 190, 620, 44, "DAY", C.ink)}${tx(155 + i * 190, 740, 110, String(i + 1), C.ink)}</g>`;
  put("s4", svg(bg(C.dgreen) + d + tx(540, 960, 56, "20 WICKETS NEEDED", C.paper) +
    `<g id="wk">${Array.from({ length: 20 }, (_, i) => `<circle class="wkd" cx="${150 + (i % 10) * 86}" cy="${1040 + Math.floor(i / 10) * 90}" r="32" fill="${C.paper}"/>`).join("")}</g>` +
    `<g id="draw" transform="translate(540 1230) rotate(-6)">${stampP("drawS", "DRAW", 380, 130)}</g>`, C.dgreen));
})();

// 5  Steyn strike rate
put("s5", svg(bg(C.dgreen) + at(540, 620, 1.0, guy("ste5", { ...STE, m: "smile" })) +
  card("c5", 160, 950, 760, 230, C.paper) + tape(480, 932, 120) + tx(540, 1060, 56, "STEYN STRIKE RATE", C.ink) + tx(540, 1165, 100, "42.3", C.stamp), C.dgreen));

// 6  Anderson strike rate
put("s6", svg(bg("#1C2B3A") + at(540, 620, 1.0, guy("and6", { ...AND, m: "flat" })) +
  card("c6", 160, 950, 760, 230, C.paper) + tape(480, 932, 120) + tx(540, 1060, 56, "ANDERSON STRIKE RATE", C.ink) + tx(540, 1165, 100, "56.8", C.stamp), "#1C2B3A"));

// 7  20 wickets, bars
put("s7", svg(bg(C.dgreen) +
  tw(60, 400, 36, "BALLS FOR 20 WICKETS", C.paper, "start") +
  `<g id="bS">${board(60, 470, 560, 150, C.gold, C.kraftD)}${tx(90, 575, 80, "STEYN 846", C.ink, "start")}</g>` +
  `<g id="bA">${board(60, 700, 840, 150, C.paper, C.kraftD)}${tx(90, 805, 80, "ANDERSON 1,136", C.ink, "start")}</g>` +
  `<g id="gap">${board(120, 960, 840, 230, C.stamp, "#7A1A14")}${tx(540, 1070, 90, "+290 BALLS", C.paper)}${tx(540, 1150, 60, "≈ 48 OVERS SLOWER", C.paper)}</g>`, C.dgreen));

// 8  Anderson longevity
put("s8", svg(bg("#1C2B3A") + at(300, 780, 0.9, guy("and8", { ...AND, m: "smile" })) +
  card("c8", 440, 620, 560, 480, C.paper) + tape(660, 602, 120) + bigNum("n8", 720, 880, 220, "704", C.stamp) + tx(720, 990, 56, "TEST WICKETS", C.ink) + tw(720, 1050, 34, "ANDERSON · LONGEVITY", C.ink), "#1C2B3A"));

// 9  Steyn speed
put("s9", svg(bg(C.dgreen) + at(300, 780, 0.9, guy("ste9", { ...STE, m: "grin" })) +
  card("c9", 440, 620, 560, 480, C.gold) + tape(660, 602, 120) + tx(720, 740, 56, "FASTEST OF ALL", C.ink) + tx(720, 810, 56, "400-WICKET BOWLERS", C.ink) +
  bigNum("n9", 720, 970, 180, "42.3", C.stamp) + tw(720, 1050, 34, "439 WKTS · BALLS / WKT", C.ink), C.dgreen));

// 10  who gets the new ball
put("s10", svg(bg("#143D30") +
  at(270, 760, 0.62, guy("ste10", { ...STE, m: "smirk" })) + at(810, 760, 0.62, guy("and10", { ...AND, m: "smirk" })) +
  `<g id="nb" transform="translate(540 1080)">${ballP("nbB", 80)}</g>` + `<g id="q">${tx(540, 1125, 100, "?", C.gold)}</g>`, "#143D30"));

// persistent source tag
const srcTag = `<g id="srcT">${tagChip(60, 292, "STATSGURU, DEC 2026 · MIN 400 WICKETS", C.paper)}</g>`;
document.querySelector("#src").innerHTML = svg(srcTag, "none").replace(/<rect width="1080" height="1920" fill="none"\/>/, "");
