// ---------- cast ----------
const MUR = { cap: "#8D153A", band: "#5E0E26", btn: C.gold, shirt: "#1F3E73", collar: C.gold, skin: "#B9814F", sk2: "#A06B3E", hair: "#1B1B1B" };
const MAR = "#8D153A", AUS = "#2E7D32", GREY = "#BDB39B";
const SRC = "SOURCE: ESPNCRICINFO STATS ANALYSIS";

// 10x10 grid: n coloured squares, optional gold extras (wins)
const grid = (cls, n, col, extra = 0) => {
  let s = "";
  for (let i = 0; i < 100; i++) {
    const x = 180 + (i % 10) * 72, y = 560 + Math.floor(i / 10) * 72;
    const k = i < n ? `${cls} on` : i < n + extra ? `${cls}x on` : "off";
    const f = i < n ? col : i < n + extra ? C.gold : GREY;
    s += `<rect class="${k}" x="${x}" y="${y}" width="62" height="62" fill="${f}"/>`;
  }
  return `<g class="cut">${s}</g>`;
};
const statBoard = (title, sub, stampTxt, stampCol) =>
  board(90, 330, 900, 940, C.kraft, C.kraftD) + tape(450, 316, 180) +
  tx(150, 450, 62, title, C.ink, "start") + tw(150, 505, 28, sub, "#5A4A2E", "start") +
  `<g id="${stampCol === MAR ? "stM" : "stW"}" transform="translate(830 425) rotate(-6)">${stampP("st" + stampTxt, stampTxt, 250, 120, stampCol)}</g>`;

// A  0 - 3.92  Murali + 800
put("sA", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysA", 540, 1000, 24, "#CF9368")}
<g id="bd800">${board(170, 290, 740, 400, C.paper, "#CFC6AC")}${tx(540, 560, 290, "800", MAR)}${tw(540, 640, 44, "TEST WICKETS", C.ink)}</g>` +
  at(540, 1060, 1.1, guy("mA", { ...MUR, m: "grin" })), C.kraft2));

// B  3.92 - 7.84  the scarier number
put("sB", svg(`<rect width="1080" height="1920" fill="${C.sky}"/>${rays("raysB", 540, 800, 24, "#B7D2E0")}${cloud(190, 300, 0.7)}${cloud(900, 1180, 0.8)}
<g id="bdB">${board(110, 360, 860, 820, C.kraft, C.kraftD)}${tape(450, 346, 180)}${tx(540, 520, 100, "HOW MUCH OF", C.ink)}${tx(540, 650, 120, "SRI LANKA'S", MAR)}${tx(540, 780, 100, "ATTACK", C.ink)}${tx(540, 910, 100, "WAS HE?", C.ink)}</g>
<g id="qB" transform="translate(540 1060)">${tx(0, 70, 190, "?%", C.stamp)}</g>`, C.sky));

// C  7.84 - 14.8  40% (+ wins)
put("sC", svg(`<rect width="1080" height="1920" fill="${C.dgreen}"/><g id="bdC">${statBoard("SRI LANKA'S WICKETS", "EACH SQUARE = 1% · GOLD = EXTRA IN WINS", "~40%", MAR)}</g>${grid("tm", 40, MAR, 2)}<g id="srcC">${tagChip(90, 272, SRC)}</g>
<g id="winTag" transform="translate(790 1245) rotate(3)">${stampP("wn", "~42% IN WINS", 330, 80, "#8A6A10")}</g>`, C.dgreen));

// D  14.8 - 20  Warne 28%
put("sD", svg(`<rect width="1080" height="1920" fill="${C.dgreen}"/><g id="bdD">${statBoard("AUSTRALIA'S WICKETS", "EACH SQUARE = 1% · SHANE WARNE'S SHARE", "28%", AUS)}</g>${grid("tw", 28, AUS)}<g id="srcD">${tagChip(90, 272, SRC)}</g>`, C.dgreen));

// E  20 - 22.96  Warne's backup
put("sE", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysE", 540, 900, 24, "#CF9368")}${tx(540, 400, 84, "WARNE'S SIDE", AUS)}
${["MCGRATH", "GILLESPIE", "LEE"].map((n, i) => `<g id="nm${i}">${board(130, 450 + i * 250, 820, 200, C.paper, "#CFC6AC")}${tx(540, 590 + i * 250, 130, n, C.ink)}</g>`).join("")}`, C.kraft2));

// F  22.96 - 25.84  Murali alone
put("sF", svg(`<rect width="1080" height="1920" fill="${C.kraft}"/>
${[0, 1, 2].map((i) => `<g id="em${i}"><g class="cut"><rect x="${110 + i * 290}" y="330" width="250" height="170" fill="none" stroke="${C.kraftD}" stroke-width="10" stroke-dasharray="26 16"/></g>${tx(235 + i * 290, 450, 120, "—", C.kraftD)}</g>`).join("")}` +
  at(540, 1040, 1.2, guy("mF", { ...MUR, m: "flat" })), C.kraft));

// G  25.84 - 30.24  carrying the attack
const sign = `<g id="sgn"><g class="cut"><rect x="-330" y="-560" width="660" height="230" fill="${C.paper}"/><rect x="-330" y="-560" width="660" height="26" fill="${C.stamp}"/></g>${tx(0, -440, 84, "SRI LANKA'S", MAR)}${tx(0, -360, 84, "BOWLING ATTACK", C.ink)}</g>`;
put("sG", svg(`<rect width="1080" height="1920" fill="${C.sky}"/>${rays("raysG", 540, 900, 24, "#B7D2E0")}${cloud(900, 400, 0.6)}` +
  at(540, 1050, 1.08, guy("mG", { ...MUR, m: "grin", arms: arm("mAL", -175, 290, -200, -560, "#173060", "#B9814F") + arm("mAR", 175, 290, 200, -560, "#173060", "#B9814F"), fg: sign })), C.sky));

// H  30.24 - 32.84  the question
put("sH", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysH", 540, 880, 24, "#CF9368")}<g id="bdH">${board(100, 290, 880, 980, C.paper, "#CFC6AC")}${tape(450, 276, 180)}
${["WHO CARRIED", "THEIR TEAM'S", "BOWLING", "THE MOST?"].map((t, i) => tx(540, 440 + i * 120, 110, t, i == 3 ? C.stamp : C.ink)).join("")}
<g id="rM">${tx(540, 1010, 80, "MURALI ~40%", MAR)}</g><g id="rW">${tx(540, 1105, 80, "WARNE 28%", AUS)}</g>${tw(540, 1200, 28, SRC, "#5A4A2E")}</g>`, C.kraft2));
