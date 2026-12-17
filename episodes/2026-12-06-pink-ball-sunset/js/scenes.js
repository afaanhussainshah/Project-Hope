// ---------- Pink-ball sunset scenes (flat colour, cut-paper only) ----------
const PINK = "#F06A9B", PINKD = "#C9457A";
const BAT = { cap: C.navy, band: "#101A24", btn: C.gold, shirt: C.paper };
const BOWL = { cap: C.green, band: "#0F3B2C", btn: C.gold, shirt: C.green, collar: "#0F3B2C", hair: "#3A2616" };
const CAPT = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B" };
const bands = (cols, y0 = 0, y1 = 1920) => {
  const h = (y1 - y0) / cols.length;
  return cols.map((c, i) => `<rect x="0" y="${(y0 + i * h).toFixed(0)}" width="1080" height="${Math.ceil(h) + 1}" fill="${c}"/>`).join("");
};
const pinkBall = (id, r = 100) =>
  `<g id="${id}" class="cut"><circle r="${r}" fill="${PINK}"/><path d="M${-r * 0.62} ${-r * 0.5} A${r * 0.75} ${r * 0.75} 0 0 1 ${-r * 0.1} ${-r * 0.82}" stroke="#F79BBB" stroke-width="${r * 0.09}" fill="none" stroke-linecap="round"/><path d="M${-r * 0.2} ${-r} Q${r * 0.25} 0 ${-r * 0.2} ${r}" stroke="${C.paper}" stroke-width="${r * 0.05}" fill="none"/>${[-0.8, -0.55, -0.3, -0.05, 0.2, 0.45, 0.7].map((k) => `<line x1="${-r * 0.3}" y1="${r * k}" x2="${r * -0.05}" y2="${r * k + 6}" stroke="${C.paper}" stroke-width="${r * 0.045}"/>`).join("")}</g>`;
const plainBall = (id, r, col) =>
  `<g id="${id}" class="cut"><circle r="${r}" fill="${col}"/><path d="M${-r * 0.2} ${-r} Q${r * 0.25} 0 ${-r * 0.2} ${r}" stroke="${col === "#FFFFFF" ? "#CFC8B4" : "#F2CE6B"}" stroke-width="${r * 0.05}" fill="none"/></g>`;
const tower = (x, base, h, on = "#F6E7A3", off = "#8A93A0", cls = "") => {
  let s = `<g class="cut"><rect x="${x - 14}" y="${base - h}" width="28" height="${h}" fill="#4A5560"/><rect x="${x - 80}" y="${base - h - 110}" width="160" height="110" fill="#38424C"/></g>`;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) s += `<circle class="${cls}" cx="${x - 48 + c * 48}" cy="${base - h - 74 + r * 52}" r="17" fill="${off}" data-on="${on}"/>`;
  return s;
};
const tag = (x, y, str, col = C.paper, size = 40) => {
  const w = str.length * (size * 0.58) + 50;
  return `<g class="cut"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${size + 36}" fill="${col}"/>${tw(x, y + size + 6, size, str, col === C.stamp ? C.paper : C.ink)}</g>`;
};
const seriesTag = () => `<g id="ser">${tag(540, 310, "MYTH CHECK · PINK BALL", C.gold, 38)}</g>`;
const hill = (y, col) => `<polygon points="0,${y} 220,${y - 80} 520,${y - 20} 820,${y - 110} 1080,${y - 30} 1080,1920 0,1920" fill="${col}"/>`;
const sun = (id, cx, cy, r, col = "#F2A33A") => `<g id="${id}" class="cut"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/></g>`;

// A 0-3.2 night, batter at the crease
put("sA", svg(bands(["#17283A", "#1D3348", "#254058"], 0, 1250) + tower(150, 1250, 520) + tower(930, 1250, 520) + grass(1250) +
  `<rect x="440" y="1250" width="200" height="670" fill="#D9C79A"/>` + seriesTag() +
  at(540, 850, 0.78, guy("batA", { ...BAT, m: "flat" })) +
  `<g id="clockA">${tag(850, 520, "DAY-NIGHT TEST", C.paper, 34)}</g>`, "#17283A"));
// B 3.2-5.8 sunset stamp
put("sB", svg(bands(["#F7C873", "#F5B25C", "#F29A4C", "#E9794A", "#D95E48"], 0, 1250) + sun("sunB", 540, 1060, 250) + hill(1180, "#5B3552") +
  `<rect y="1180" width="1080" height="740" fill="#46283F"/>` +
  `<g id="sunStamp" transform="translate(540 640) rotate(-6)">${stampP("ssS", "SUNSET", 640, 220)}</g>` + tag(540, 330, "NOT NIGHT", C.paper, 40), "#F7C873"));
// C 5.8-7.4 why a pink ball
put("sC", svg(`<rect width="1080" height="1920" fill="#EFE8D6"/>${rays("rC", 540, 780, 20, "#F6D3DD")}` + at(540, 780, 2.3, pinkBall("pbC", 100)) +
  `<g id="qC">${tx(780, 480, 300, "?", C.stamp)}</g>` + tag(540, 330, "WHY PINK?", C.gold, 44), "#EFE8D6"));
// D 7.4-10.3 red ball under lights
put("sD", svg(bands(["#17283A", "#1D3348"], 0, 1250) + tower(200, 1250, 380) + tower(540, 1250, 380) + tower(880, 1250, 380) + grass(1250, 670) +
  at(540, 1020, 1, `<g id="rbD">${plainBall("rbi", 105, C.red)}</g>`) + `<g id="tgD">${tag(540, 520, "RED BALL, UNDER LIGHTS", C.paper, 34)}</g>` +
  `<g id="qD" opacity="0">${tx(540, 1230, 180, "?", C.paper)}</g>`, "#17283A"));
// E 10.3-13.2 white ball vs white clothes
put("sE", svg(`<rect width="1080" height="1920" fill="#8FA3AE"/>` + `<g id="shE" class="cut"><path d="M140 1300 Q130 800 360 700 L720 700 Q950 800 940 1300Z" fill="#F6F1E4"/><path d="M450 700 L540 840 L630 700Z" fill="#DDD5C0"/></g>` +
  at(540, 1000, 1, plainBall("wbE", 120, "#FFFFFF")) + `<g id="tgE">${tag(540, 380, "WHITE BALL, WHITE KIT", C.paper, 34)}</g>`, "#8FA3AE"));
// F 13.2-16.7 lacquer
put("sF", svg(`<rect width="1080" height="1920" fill="#D69E73"/>` + at(600, 860, 2.0, pinkBall("pbF", 100)) +
  `<g id="tinF" class="cut"><rect x="110" y="1000" width="260" height="280" rx="14" fill="#A67C44"/><rect x="95" y="975" width="290" height="50" rx="10" fill="#C9A25E"/><rect x="140" y="1070" width="200" height="130" fill="${C.paper}"/>${tx(240, 1155, 52, "LACQUER", C.stamp)}</g>` +
  `<g id="shineF"><rect x="-60" y="580" width="90" height="620" fill="#FFFFFF" opacity=".55" transform="rotate(20 0 880)"/></g>` + `<g id="tgF">${tag(540, 330, "EXTRA LACQUER", C.gold, 44)}</g>`, "#D69E73"));
// G 16.7-19.0 swings longer (players say)
put("sG", svg(bands(["#BFD9E6", "#A9C8D8"], 0, 1920) + cloud(200, 520, 1.1) + cloud(880, 620, 0.9) + `<rect y="1200" width="1080" height="720" fill="${C.pitch}"/>` +
  `<path id="swP" d="M120 1100 C 420 1100 520 700 960 640" stroke="${C.ink}" stroke-width="10" stroke-dasharray="26 22" fill="none"/>` +
  `<g id="gB">${at(0, 0, 1, pinkBall("pbG", 70))}</g>` + `<g id="tgG">${tag(540, 330, "PLAYERS SAY", C.stamp, 46)}</g>`, "#BFD9E6"));
// H 19.0-20.9 twilight begins
put("sH", svg(bands(["#F7C873", "#F5B25C", "#F29A4C", "#E9794A", "#B9535E", "#7D4468"], 0, 1250) + sun("sunH", 540, 1180, 200, "#F08A3C") + hill(1230, "#46283F") + `<rect y="1230" width="1080" height="690" fill="#38213A"/>` +
  tower(180, 1260, 420) + tower(900, 1260, 420) + `<g id="tgH">${tag(540, 380, "TWILIGHT", C.paper, 60)}</g>`, "#F7C873"));
// I 20.9-23.8 sky fades, lights not on yet
put("sI", svg(bands(["#7D4468", "#5A3A66"], 0, 1250) + `<g id="dkI"><rect width="1080" height="1250" fill="#3A2A5A" opacity="0"/></g>` +
  tower(180, 1250, 620, "#F6E7A3", "#8A93A0", "lampI") + tower(540, 1250, 620, "#F6E7A3", "#8A93A0", "lampI") + tower(900, 1250, 620, "#F6E7A3", "#8A93A0", "lampI") +
  `<rect y="1250" width="1080" height="670" fill="#2E2236"/>` + `<g id="tgI">${tag(540, 330, "LIGHTS: NOT ON YET", C.paper, 36)}</g>`, "#7D4468"));
// J 23.8-26.5 batters say: hard to pick up
put("sJ", svg(bands(["#C98BA5", "#A8709A", "#8A5C8E"], 0, 1250) + `<rect y="1250" width="1080" height="670" fill="#2E2236"/>` +
  at(420, 930, 0.74, guy("batJ", { ...BAT, m: "frown" })) + `<g id="gJ">${at(820, 560, 1, pinkBall("pbJ", 54))}</g>` +
  `<g id="tgJ">${tag(540, 330, "BATTERS SAY", C.stamp, 46)}</g>`, "#A8709A"));
// K 26.5-28.3 seamers love it
put("sK", svg(bands(["#F29A4C", "#E9794A", "#B9535E"], 0, 1250) + `<rect y="1250" width="1080" height="670" fill="#38213A"/>` +
  at(540, 900, 0.8, guy("bowK", { ...BOWL, m: "grin" })) + `<g id="gK">${at(860, 620, 1, pinkBall("pbK", 60))}</g>` + `<g id="tgK">${tag(540, 330, "SEAMERS", C.gold, 52)}</g>`, "#E9794A"));
// L 28.3-33.0 captains time declarations
(() => {
  const seg = ["#F7C873", "#F5B25C", "#E9794A", "#46283F", "#17283A"];
  let strip = "";
  seg.forEach((c, i) => (strip += `<rect x="${110 + i * 172}" y="900" width="172" height="120" fill="${c}"/>`));
  put("sL", svg(`<rect width="1080" height="1920" fill="#EFE8D6"/>` +
    at(300, 760, 0.62, guy("capL", { ...CAPT, m: "smirk" })) +
    `<g id="decL">${board(520, 520, 450, 300, C.paper, "#BFB598")}${tx(745, 650, 90, "DECLARED", C.ink)}${tw(745, 730, 40, "innings closed", C.ink)}</g>` +
    `<g id="stripL" class="cut">${strip}</g><rect x="110" y="900" width="860" height="120" fill="none" stroke="${C.ink}" stroke-width="8"/>` +
    `<g id="hotL"><rect x="540" y="880" width="172" height="160" fill="none" stroke="${C.stamp}" stroke-width="12"/><path d="M626 1070 L626 1120" stroke="${C.stamp}" stroke-width="10"/>${tag(626, 1130, "BOWL HERE", C.stamp, 36)}</g>` +
    tw(196, 870, 30, "DAY", C.ink) + tw(884, 870, 30, "NIGHT", C.ink), "#EFE8D6"));
})();
// M 33.0-36.5 five days, one hour
(() => {
  let d = "";
  for (let i = 0; i < 5; i++) d += `<g class="dayC">${board(70 + i * 184, 560, 160, 220, C.kraft2, C.kraftD)}${tx(150 + i * 184, 690, 70, "D" + (i + 1), C.ink)}</g>`;
  put("sM", svg(`<rect width="1080" height="1920" fill="#D69E73"/><g id="daysM">${d}</g>` +
    `<g id="hourM"><g class="cut"><circle cx="540" cy="900" r="210" fill="${C.paper}"/><circle cx="540" cy="900" r="210" fill="none" stroke="${C.ink}" stroke-width="14"/><path d="M540 900 L540 760" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/><path d="M540 900 L640 950" stroke="${C.stamp}" stroke-width="16" stroke-linecap="round"/></g>${tx(540, 1200, 120, "1 HOUR", C.stamp)}</g>`, "#D69E73"));
})();
// N 36.5-40.44 bat or bowl
put("sN", svg(bands(["#F7C873", "#F5B25C", "#F29A4C", "#E9794A", "#D95E48"], 0, 1250) + sun("sunN", 540, 1000, 220) + hill(1180, "#5B3552") + `<rect y="1180" width="1080" height="740" fill="#46283F"/>` +
  `<g id="batN">${board(80, 560, 400, 330, C.paper, "#BFB598")}${tx(280, 770, 130, "BAT", C.ink)}</g>` +
  `<g id="bowN">${board(600, 560, 400, 330, C.paper, "#BFB598")}${tx(800, 770, 130, "BOWL", C.stamp)}</g>` + tag(540, 330, "MYTH CHECK · PINK BALL", C.gold, 38), "#F7C873"));
