// ---------- Home Advantage Is Shrinking: scenes ----------
const CREAMBG = "#E9E1CC", SKYB = "#BFD9E6", WIN = C.pak, LOSS = C.stamp;
const GOLDF = "#E3B23C";

// paper flag on a pole; group origin = pole top, rotate about it
const flag = (id, x, y, col, str, w = 150, h = 76, fc = C.paper) =>
  `<g id="${id}" transform="translate(${x} ${y}) rotate(0)"><g id="${id}i"><g class="cut"><line x1="0" y1="0" x2="0" y2="120" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><polygon points="4,0 ${w},${h * 0.1} ${w - 14},${h * 0.5} ${w},${h * 0.92} 4,${h}" fill="${col}"/></g>${tx(w * 0.5 + 2, h * 0.7, h * 0.52, str, fc)}</g></g>`;

// the fortress: two towers + keep + gate. o.crack draws the cracks, o.home / o.away pick the flags
function castle(p, o = {}) {
  const bat = (x0, x1, y) => { let s = ""; for (let x = x0; x < x1 - 20; x += 62) s += `<rect x="${x}" y="${y}" width="40" height="44" fill="${C.brick}"/>`; return s; };
  const bricks = (x, y, w, h) => { let s = ""; for (let yy = y + 54; yy < y + h - 4; yy += 54) s += `<rect x="${x}" y="${yy}" width="${w}" height="5" fill="${C.brickD}"/>`; return s; };
  let s = `<g id="${p}Cs"><g class="cut">`;
  s += `<rect x="170" y="800" width="220" height="380" fill="${C.brick}"/>${bat(170, 390, 756)}`;
  s += `<rect x="690" y="800" width="220" height="380" fill="${C.brick}"/>${bat(690, 910, 756)}`;
  s += `<rect x="340" y="900" width="400" height="280" fill="${C.brick}"/>${bat(340, 740, 856)}`;
  s += `</g>${bricks(170, 800, 220, 380)}${bricks(690, 800, 220, 380)}${bricks(340, 900, 400, 280)}`;
  s += `<rect x="256" y="870" width="28" height="80" rx="8" fill="${C.ink}"/><rect x="796" y="870" width="28" height="80" rx="8" fill="${C.ink}"/>`;
  s += `<path d="M470 1180 L470 1080 Q540 1000 610 1080 L610 1180Z" fill="${C.ink}"/><rect x="470" y="1100" width="140" height="8" fill="#3B3B3B"/>`;
  s += `</g>`;
  s += `<g id="${p}Br"><rect x="300" y="752" width="42" height="44" fill="${C.brick}" stroke="${C.ink}" stroke-width="3"/></g>`;
  if (o.crack) {
    const d1 = "M540 900 L520 960 L558 1010 L526 1070 L560 1124", d2 = "M300 800 L280 866 L318 928 L292 990";
    s += `<path id="${p}Cr" d="${d1}" fill="none" stroke="${C.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path id="${p}Cr2" d="${d2}" fill="none" stroke="${C.ink}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (o.home) s += flag(p + "Fh", 540, 760, C.stamp, "HOME", 150, 76);
  if (o.away) s += flag(p + "Fa", 230, 640, GOLDF, "AWAY", 150, 76, C.ink) + flag(p + "Fb", 800, 640, GOLDF, "AWAY", 150, 76, C.ink);
  return s;
}
const castleBg = () => flat(SKYB) + cloud(170, 620, 0.7) + cloud(900, 700, 0.6) + grass(1180);

// ---------- A: hook ----------
const hookSet = (p, withBoard) =>
  svg(castleBg() + castle(p, { crack: withBoard, home: true }) +
    `<g id="${p}Sw">${tagChip(423, 628, "STAT WARS")}</g>` +
    hookBoard(p + "B", "WINNING AWAY IS", "GETTING EASIER.", 285, 300), SKYB);
put("sA", hookSet("hk", true));

// ---------- B / C / D: home win-loss ratio, one bar vs one bar ----------
const BASE = 1120, LH = 260, BX = 230, LX = 590, BW = 260;
function stat(p, period, ratio, num, prev) {
  const hh = LH * ratio, top = BASE - hh, ltop = BASE - LH;
  let s = labBg(BASE);
  s += `<g id="${p}Per"><g class="cut"><rect x="200" y="285" width="680" height="120" rx="18" fill="${C.paper}"/></g>${tx(540, 385, 100, period, C.ink)}</g>`;
  s += `<g id="${p}Src">${tagChip(181, 428, "ESPN, JUN 2025 · HOME W/L RATIO")}</g>`;
  (prev || []).forEach(([pr, lab], i) => {
    const ph = LH * pr;
    s += `<g class="${p}Gh"><rect x="${BX}" y="${BASE - ph}" width="${BW}" height="${ph}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="16 10"/>${tw(BX + BW / 2, BASE - ph - 16, 34, lab, C.ink)}</g>`;
  });
  s += `<g id="${p}Bars"><g id="${p}Hb" class="cut"><rect x="${BX}" y="${top}" width="${BW}" height="${hh}" rx="14" fill="${WIN}"/></g>` +
    `<g id="${p}Lb" class="cut"><rect x="${LX}" y="${ltop}" width="${BW}" height="${LH}" rx="14" fill="${LOSS}"/></g></g>`;
  s += `<g id="${p}Hn">${tx(BX + BW / 2, top + 125, num.length > 3 ? 96 : 120, num, C.paper)}</g>`;
  s += `<g id="${p}Ln">${tx(LX + BW / 2, ltop + 135, 130, "1", C.paper)}</g>`;
  s += `<g id="${p}Lab">${tw(BX + BW / 2, BASE + 62, 38, "HOME WINS", C.ink)}${tw(LX + BW / 2, BASE + 62, 38, "HOME LOSSES", C.ink)}</g>`;
  return svg(s, CREAMBG);
}
put("sB", stat("b", "2013–19", 2.0, "≈2.0"));
put("sC", stat("c", "2019–25", 1.49, "1.49", [[2.0, "2013–19: ≈2.0"]]));
put("sD", stat("d", "WTC 2023–25", 1.17, "1.17", [[2.0, "≈2.0"], [1.49, "1.49"]]));

// ---------- E: series won vs lost, a see-saw that barely tips ----------
put("sE", svg(labBg(1180) +
  tx(540, 470, 112, "HOME TEAMS", C.ink) + tx(540, 600, 100, "WTC 2023–25", C.stamp) +
  `<g class="cut"><polygon points="430,1180 540,1052 650,1180" fill="${C.steel}"/></g>` +
  `<g transform="translate(540 1040)"><g id="ePl" transform="rotate(0)"><g class="cut"><rect x="-420" y="0" width="840" height="30" rx="8" fill="${C.kraftD}"/></g>` +
  `<g id="eW">${card(-390, -300, 370, 300, WIN)}${tx(-205, -125, 190, "11", C.paper)}${tx(-205, -48, 50, "SERIES WON", C.paper)}</g>` +
  `<g id="eL">${card(20, -300, 370, 300, LOSS)}${tx(205, -125, 190, "10", C.paper)}${tx(205, -48, 50, "SERIES LOST", C.paper)}</g></g></g>`, CREAMBG));

// ---------- F: why: three reasons ----------
const fcard = (id, y, icon, text) =>
  `<g id="${id}">${card(110, y, 860, 220)}<g transform="translate(240 ${y + 110})">${icon}</g>${tx(360, y + 142, 90, text, C.ink, "start")}</g>`;
const icoDraw = `<rect x="-62" y="-40" width="124" height="22" rx="4" fill="${C.ink}"/><rect x="-62" y="16" width="124" height="22" rx="4" fill="${C.ink}"/><g id="fX"><line x1="-76" y1="-64" x2="76" y2="64" stroke="${C.stamp}" stroke-width="16" stroke-linecap="round"/></g>`;
const icoWatch = `<circle r="62" fill="${C.paper}" stroke="${C.ink}" stroke-width="9"/><rect x="-14" y="-88" width="28" height="22" rx="5" fill="${C.ink}"/><circle r="6" fill="${C.ink}"/><g id="fHand" transform="rotate(0)"><line x1="0" y1="0" x2="0" y2="-42" stroke="${C.stamp}" stroke-width="9" stroke-linecap="round"/></g>`;
const icoPitch = `<rect x="-48" y="-78" width="96" height="156" rx="8" fill="#D8C08A" stroke="${C.ink}" stroke-width="7"/><path id="fCr" d="M-4 -78 L-22 -34 L16 -2 L-14 34 L8 78" fill="none" stroke="${C.stamp}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
put("sF", svg(flat(CREAMBG) +
  fcard("fa", 300, icoDraw, "FEWER DRAWS") + fcard("fb", 560, icoWatch, "FASTER TESTS") + fcard("fc", 820, icoPitch, "RESULT PITCHES"), CREAMBG));

// ---------- G: visitors win, the fortress cracks ----------
put("sG", svg(castleBg() + castle("g", { crack: true, home: true, away: true }), SKYB));

// ---------- Q: quiz ----------
put("sQ", svg(castleBg() + castle("q", { crack: true, away: true }) +
  hookBoard("qB", "GREATEST AWAY", "SERIES WIN?", 285, 300) +
  `<g id="qChip">${tagChip(412, 628, "COMMENT IT")}</g>` +
  `<g id="qSp">${star4("qS1", 860, 600, 26, C.gold)}${star4("qS1", 220, 600, 22, C.gold)}${star4("qS1", 1000, 740, 16, C.gold)}</g>`, SKYB));
