// ---------- Out Off a Wide: scenes ----------
const CREAMBG = "#EBDDBE", SKYB = "#BFD9E6";
const UMPK = { ...K.UMP, cap: "#EFE8D6", band: C.navy };
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;

// ---------- hook / loop frame: umpire signals wide ----------
const hookSet = (p, withBoard) => {
  let s = flat(SKYB) + cloud(190, 700, 0.7) + cloud(880, 640, 0.55) + grass(1040) +
    at(540, 880, 0.78, guy(p + "u", { ...UMPK, m: "flat", arms: arm(p + "L", -175, 250, -140, 260, UMPK.shirt, "#E9B990") + arm(p + "R", 175, 250, 140, 260, UMPK.shirt, "#E9B990") }));
  if (withBoard) {
    s += `<g id="hkBall" transform="translate(850 830)">${ballP("hkbb", 62)}</g>`;
    s += `<g transform="translate(230 800) rotate(-8)"><g id="hkSt">${stampP("hkStp", "OUT", 280, 120)}</g></g>`;
    s += hookBoard("hkB", "OUT OFF A BALL", "THAT DOESN'T COUNT?", 285, 330);
  }
  return svg(s, SKYB);
};
put("sA", hookSet("hk", true));
put("sX", hookSet("hx", false));

// ---------- the dismissal menu: 3x3 tiles ----------
const WAYS = [["BOWLED"], ["CAUGHT"], ["LBW"], ["STUMPED"], ["RUN OUT"], ["HIT", "WICKET"], ["HIT BALL", "TWICE"], ["OBSTRUCTING"], ["TIMED OUT"]];
const tileX = (i) => 90 + (i % 3) * 310, tileY = (i) => 560 + Math.floor(i / 3) * 200;
const menu = (p, q = false) => {
  let s = `<g id="${p}b">`;
  WAYS.forEach((w, i) => {
    const x = tileX(i), y = tileY(i), cx = x + 140;
    s += `<g class="tile ${p}tile" id="${p}t${i}">${card(x, y, 280, 170)}`;
    if (q) s += tx(cx, y + 125, 130, "?", C.stamp);
    else if (w.length === 1) s += tx(cx, y + 100, w[0].length > 9 ? 44 : 56, w[0], C.ink);
    else s += tx(cx, y + 76, 50, w[0], C.ink) + tx(cx, y + 136, 50, w[1], C.ink);
    s += `<rect id="${p}d${i}" x="${x}" y="${y}" width="280" height="170" rx="18" fill="${C.ink}" opacity="0"/>`;
    s += `<rect id="${p}h${i}" x="${x + 5}" y="${y + 5}" width="270" height="160" rx="14" fill="none" stroke="${C.pak}" stroke-width="10" opacity="0"/>`;
    s += `<g id="${p}k${i}" opacity="0"><circle cx="${x + 246}" cy="${y + 34}" r="30" fill="${C.pak}" stroke="${C.ink}" stroke-width="4"/><path d="M${x + 230} ${y + 34} L${x + 242} ${y + 48} L${x + 264} ${y + 18}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    s += `<g id="${p}x${i}" opacity="0"><path d="M${x + 24} ${y + 22} L${x + 256} ${y + 148} M${x + 256} ${y + 22} L${x + 24} ${y + 148}" stroke="${C.stamp}" stroke-width="16" stroke-linecap="round"/></g>`;
    s += `</g>`;
  });
  return s + `</g>`;
};
const hdr = (id, str) => `<g id="${id}">${tx(540, 495, 78, str, C.stamp)}</g>`;

// 1: the wide is not one of the six
let six = "";
for (let k = 0; k < 6; k++) six += `<g transform="translate(${190 + k * 140} 745)"><g class="six">${ballP("sx" + k, 50)}</g></g>`;
put("sB", svg(flat(SKYB) + cloud(880, 520, 0.6) + grass(1180) + beatTag("wbTg", 1, "THE WIDE") +
  `<g id="wbSix">${card(90, 600, 900, 290)}${tx(540, 668, 52, "THE SIX LEGAL BALLS", C.ink)}${six}</g>` +
  `<g transform="translate(320 1040)"><g id="wbBall"><g class="cut"><circle r="70" fill="#CFC8B4" stroke="${C.ink}" stroke-width="6" stroke-dasharray="16 11"/></g></g></g>` +
  `<g id="wbChip">${tagChip(400, 1015, "WIDE · NOT COUNTED")}</g>` +
  `<g transform="translate(740 1135) rotate(-5)"><g id="wbOut">${stampP("wbOutp", "STILL OUT", 330, 110)}</g></g>` +
  `<g id="wbFour">${tagChip(300, 1110, "FOUR WAYS", C.gold)}</g>`, SKYB));

put("sC", svg(flat(SKYB) + hdr("mwH", "OUT OFF A WIDE") + menu("mw") +
  `<g id="mwC">${tagChip(300, 1150, "LEFT THE CREASE")}</g>`, SKYB));
put("sD", svg(flat(CREAMBG) + beatTag("mnTg", 2, "THE NO-BALL") + hdr("mnH", "OUT OFF A NO-BALL") + menu("mn"), CREAMBG));

// 3: handled the ball folds into obstructing
const bigTile = (id, y, str, fs) => `<g id="${id}">${card(180, y, 720, 190)}${tx(540, y + 118, fs, str, C.ink)}</g>`;
put("sE", svg(flat(CREAMBG) + beatTag("hdTg", 3, "HANDLED THE BALL") +
  bigTile("hdT", 500, "HANDLED THE BALL", 72) +
  `<g transform="translate(560 705) rotate(-7)"><g id="hdGn" data-layout-allow-overlap>${stampP("hdGnp", "GONE", 300, 100)}</g></g>` +
  `<g id="hdAr"><path id="hdArp" d="M540 775 L540 880" stroke="${C.ink}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M505 850 L540 895 L575 850" stroke="${C.ink}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>` +
  bigTile("obT", 920, "OBSTRUCTING THE FIELD", 58) +
  `<g transform="translate(810 830) rotate(6)"><g id="hdY">${stampP("hdYp", "2017", 240, 100, C.blue)}</g></g>`, CREAMBG));

// 4: ten becomes nine
let tens = "";
for (let k = 0; k < 10; k++) tens += `<g class="tenc" id="tc${k}"><circle cx="${144 + k * 88}" cy="1000" r="34" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/>${tx(144 + k * 88, 1014, 40, k + 1, C.ink)}</g>`;
put("sF", svg(flat(C.green) + beatTag("tnTg", 4, "THE COUNT") +
  `<g id="tnNum">${tx(540, 770, 330, "10", C.paper)}</g>` +
  `<g id="tnLn"><path id="tnLnp" d="M250 600 L830 740" stroke="${C.stamp}" stroke-width="22" stroke-linecap="round" fill="none"/></g>` +
  `<g transform="translate(540 790) rotate(-5)"><g id="tnNine">${tx(0, 20, 330, "9", C.gold)}</g></g>` +
  tx(540, 880, 60, "WAYS TO GET OUT", C.paper) + tens, C.green));

// quiz
put("sQ", svg(flat(C.green) + hdr("qzH", "NAME ALL NINE").replace(C.stamp, C.gold) + menu("qz", true), C.green));
