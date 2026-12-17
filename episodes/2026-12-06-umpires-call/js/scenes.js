// ---------- Umpire's Call: scenes ----------
const CREAMBG = "#E9E1CC", SKYB = "#BFD9E6", PITCH = "#D8C08A", FOG = "#DDE6EA";
const UMPK = { ...K.UMP, cap: "#EFE8D6", band: C.navy };
const INV = { cap: "#5A3A22", band: "#5A3A22", btn: "#5A3A22", shirt: C.paper, collar: "#DDD5C0", hair: "#5A3A22" };

// three stumps (centres cx-gap, cx, cx+gap), two bails on top
const stk = (p, cx, top, bot, sw, gap, bh) =>
  `<g class="cut">${[-gap, 0, gap].map((d, i) => `<rect id="${p}s${i}" x="${cx + d - sw / 2}" y="${top}" width="${sw}" height="${bot - top}" rx="${sw * 0.3}" fill="#F2E6C9" stroke="${C.ink}" stroke-width="${Math.max(3, sw * 0.08)}"/>`).join("")}</g>` +
  `<rect id="${p}b1" x="${cx - gap - sw / 2}" y="${top - bh}" width="${gap + sw / 2 - 2}" height="${bh}" rx="${bh * 0.4}" fill="${C.gold}" stroke="${C.ink}" stroke-width="${Math.max(2, bh * 0.15)}"/>` +
  `<rect id="${p}b2" x="${cx + 2}" y="${top - bh}" width="${gap + sw / 2 - 2}" height="${bh}" rx="${bh * 0.4}" fill="${C.gold}" stroke="${C.ink}" stroke-width="${Math.max(2, bh * 0.15)}"/>`;
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;
const dots = (cls, pts, r, col = C.gold) => pts.map(([x, y]) => `<circle class="${cls}" cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" stroke="${C.ink}" stroke-width="${Math.max(2, r * 0.25)}"/>`).join("");
const lerpPts = (a, b, n) => [...Array(n)].map((_, i) => [a[0] + ((b[0] - a[0]) * (i + 1)) / n, a[1] + ((b[1] - a[1]) * (i + 1)) / n]);

// ---------- hook / loop frame: tracker view from behind the bowler ----------
const hookSet = (p, withBoard) => {
  let s = flat(SKYB) + cloud(200, 640, 0.7) + grass(820) +
    `<g class="cut"><polygon points="420,960 660,960 900,1700 180,1700" fill="${PITCH}"/></g><rect x="405" y="1000" width="270" height="8" fill="#fff"/>` +
    stk(p, 540, 790, 985, 14, 24, 9);
  if (withBoard) {
    s += `<g class="cut"><path id="${p}Tube" d="M640 1220 L560 1060 L552 1002" fill="none" stroke="${C.stamp}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    s += `<g id="${p}Hit">${star4("hkHitS", 552, 1002, 30, "#fff")}</g>`;
    s += dots("hkDot", lerpPts([552, 1002], [574, 884], 5), 8);
    s += `<clipPath id="${p}zc"><rect x="509" y="790" width="62" height="195"/></clipPath>`;
    s += `<g id="${p}Ball"><circle cx="574" cy="880" r="17" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/></g>`;
    s += `<g id="${p}Zn"><rect x="509" y="790" width="62" height="195" fill="none" stroke="${C.stamp}" stroke-width="3" stroke-dasharray="7 5"/></g>`;
    s += `<g clip-path="url(#${p}zc)"><g id="${p}Hl"><circle cx="574" cy="880" r="17" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/></g></g>`;
    s += `<g id="${p}Chip">${tagChip(616, 812, "HITTING")}</g>`;
    s += `<g transform="translate(540 690) rotate(-6)"><g id="${p}St">${stampP(p + "Stp", "NOT OUT", 460, 130)}</g></g>`;
    s += hookBoard("hkB", "HITTING.", "STILL NOT OUT.", 285, 300);
  }
  return svg(s, SKYB);
};
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// 1: side-on, tracked up to the pad, a guess after it
const pad = `<g class="cut"><rect x="-58" y="-260" width="116" height="250" rx="36" fill="#F4EFE2"/></g>${[-30, 0, 30].map((d) => `<rect x="${d - 5}" y="-236" width="10" height="210" rx="5" fill="#DDD5C0"/>`).join("")}<rect x="-58" y="-180" width="116" height="18" fill="#2B2B2B"/><g class="cut"><path d="M-62 -14 L50 -14 Q100 -8 106 14 L106 22 L-62 22Z" fill="#F4EFE2"/></g><rect x="-66" y="20" width="176" height="12" rx="5" fill="${C.ink}"/>`;
const PB_TUBE = "M80 640 L430 1138 L582 1000";
put("sB", svg(flat(SKYB) + cloud(880, 600, 0.6) + `<rect y="1150" width="1080" height="770" fill="${C.pitch}"/><g class="cut"><rect y="1150" width="1080" height="36" fill="${PITCH}"/></g>` +
  stk("pb", 870, 840, 1150, 24, 0, 14) +
  `<g transform="translate(640 1130)">${pad}</g>` +
  `<g class="cut"><path id="pbTube" d="${PB_TUBE}" fill="none" stroke="${C.stamp}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></g>` +
  `<g id="pbB"><circle r="24" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/></g>` +
  `<g id="pbHit">${star4("pbHitS", 590, 1000, 46, "#fff")}</g>` +
  `<g id="pbFog">${cloud(780, 980, 0.62, FOG)}${cloud(880, 1090, 0.5, FOG)}${cloud(730, 1100, 0.42, FOG)}</g>` +
  dots("pbDot", lerpPts([600, 990], [866, 930], 7), 13) +
  `<g id="pbcT">${tagChip(120, 560, "TRACKED")}</g><g id="pbcP">${tagChip(640, 760, "PREDICTION")}</g>` +
  beatTag("pbTg", 1, "THE GUESS"), SKYB));

// the wicket zone, front-on: stumps x 390-690, y 560-1220
const wkt = (p, o = {}) => {
  let s = flat(SKYB) + grass(1220) + stk(p, 540, 560, 1220, 64, 118, 30);
  if (o.ghost) s += `<rect x="382" y="556" width="316" height="8" fill="${C.stamp}" opacity=".5"/>`;
  s += `<g id="${p}Zg"><rect id="${p}Z" x="390" y="560" width="300" height="660" fill="${C.stamp}" fill-opacity=".07" stroke="${C.stamp}" stroke-width="8" stroke-dasharray="26 16"/></g>`;
  if (o.ball) {
    s += `<g transform="translate(690 760)"><g id="${p}B">${ballP(p + "bb", 70)}</g></g>`;
    s += `<clipPath id="${p}zc"><rect x="390" y="560" width="300" height="660"/></clipPath><g clip-path="url(#${p}zc)"><g id="${p}hl"><circle cx="690" cy="760" r="70" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/></g></g>`;
  }
  return svg(s + (o.extra || "") + (o.tag ? beatTag(p + "Tg", o.tag[0], o.tag[1]) : ""), SKYB);
};
put("sC", wkt("zc", { ball: true, tag: [2, "THE ZONE"], extra: `<g id="zcR">${tx(830, 650, 96, "50%", C.stamp)}</g>` }));
put("sD", wkt("zd", { ball: true, tag: [3, "THE CALL"],
  extra: `<g id="zdR">${tx(832, 650, 54, "UNDER 50%", C.stamp)}</g><g transform="translate(540 960) rotate(-6)"><g id="zdSt">${stampP("zdStp", "CALL STANDS", 600, 140)}</g></g>` }));

// the umpire: out stays out, not out stays not out
const finger = `<g id="uFg"><rect x="-12" y="-84" width="24" height="84" rx="12" fill="#E9B990"/></g>`;
const callCard = (id, a, b) => `<g id="${id}">${card(140, 330, 800, 160)}${tx(540, 440, 92, `${a} <tspan font-family="Special Elite" font-size="44" fill="${C.ink}">STAYS</tspan> ${b}`, C.stamp)}</g>`;
put("sE", svg(flat(SKYB) + cloud(880, 760, 0.6) + grass(1220) +
  at(540, 960, 0.78, guy("ump", { ...UMPK, m: "flat", arms: arm("uA", -175, 250, -140, 260, UMPK.shirt, "#E9B990", finger) })) +
  callCard("ccO", "OUT", "OUT") + callCard("ccN", "NOT OUT", "NOT OUT") +
  `<g transform="translate(540 612) rotate(-6)"><g id="ucSt">${stampP("ucStp", "UMPIRE'S CALL", 700, 140)}</g></g>`, SKYB));

// 4: 2021, the zone grows to the top of the bails
put("sF", wkt("zf", { ghost: true, tag: [4, "THE BAILS"],
  extra: `<g transform="translate(790 335) rotate(-5)"><g id="zfY">${stampP("zfYp", "2021", 260, 110, C.stamp)}</g></g>` +
    `<g id="zfL">${tagChip(513, 453, "TOP OF BAILS")}</g>` }));

// the inventor: up to 10 mm
const ghostBall = `<circle r="150" fill="none" stroke="${C.ink}" stroke-width="6" stroke-dasharray="18 12"/>`;
let ruler = `<g id="gRu"><g class="cut"><rect x="470" y="960" width="490" height="78" rx="8" fill="${C.gold}"/></g>`;
for (let k = 0; k <= 11; k++) ruler += `<rect x="${f1(478 + k * 42)}" y="960" width="5" height="${k % 5 === 0 ? 40 : 24}" fill="${C.ink}"/>`;
ruler += `</g>`;
put("sG", svg(flat(CREAMBG) + `<rect y="1220" width="1080" height="700" fill="${C.kraft2}"/><rect y="1220" width="1080" height="14" fill="${C.kraftD}"/>` +
  nameChip("gN", 90, 300, "P. HAWKINS · HAWK-EYE INVENTOR") +
  at(280, 1010, 0.6, guy("inv", { ...INV, m: "flat", extra: glasses })) + ruler +
  `<g transform="translate(640 760)"><g id="gBall">${ballP("gBallb", 150)}</g><g id="gGh">${ghostBall}</g></g>` +
  `<g id="gBr"><path d="M790 600 L790 580 L832 580 L832 600" fill="none" stroke="${C.stamp}" stroke-width="7"/>${tx(811, 548, 58, "UP TO 10 MM", C.stamp)}</g>`, CREAMBG));

// same replay, two answers
const mini = (p, x) => `${card(x - 220, 560, 440, 620)}${stk(p, x, 700, 1060, 32, 60, 14)}<g transform="translate(${x + 92} 820)">${ballP(p + "bb", 36)}</g>`;
put("sH", svg(flat(C.green) +
  `<g id="srL">${mini("srl", 300)}<g transform="translate(300 1115) rotate(-4)">${stampP("srLs", "OUT", 300, 90)}</g></g>` +
  `<g id="srR">${mini("srr", 780)}<g transform="translate(780 1115) rotate(3)">${stampP("srRs", "NOT OUT", 330, 90, C.pak)}</g></g>`, C.green));

// quiz: keep it or scrap it
put("sQ", svg(flat(C.green) + nameChip("quN", 90, 300, "UMPIRE'S CALL") +
  at(250, 840, 0.72, guy("ump2", { ...UMPK, m: "flat" })) +
  quizCard("qc1", 470, 560, 480, 170, 1, "KEEP") + quizCard("qc2", 470, 770, 480, 170, 2, "SCRAP IT"), C.green));
