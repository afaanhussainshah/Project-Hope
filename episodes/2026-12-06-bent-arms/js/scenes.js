// ---------- Bent Arms: scenes ----------
const SAR = { ...K.WI }, MUR = { ...K.SL };
const SCI = { cap: "#5A3A22", band: "#5A3A22", btn: "#5A3A22", shirt: C.paper, collar: "#DDD5C0", hair: "#5A3A22" };
const ball = (id, r) => ballP(id, r);

// hook / loop frame: generic spinner, arm up with marker dots, giant protractor behind
const hookSet = (p, withBoard) =>
  svg(
    labBg(1310) + protractor(520, 1270, 430) +
      at(470, 940, 1, guy(p, { ...K.GEN, m: "smile", arms: bendArm(p + "Arm", 175, 250, { rot: 12, L1: 260, L2: 240, sleeve: C.blue, sf: 0.5, dots: true, wedge: "cw", wedgeR: 150, held: ball(p + "b", 34) }) })) +
      (withBoard ? hookBoard("hkB", "EVERYONE", "BENDS", 285, 300) : ""),
    "#E9E1CC"
  );
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// FILE 1: the ICC films the bowlers
put("sB", svg(labBg() + placeTag(540, 455, fileTag("f1", "LAB FILE · 1", "CHAMPIONS TROPHY", "2004")) +
  camTripod("camL", 230, 840) + camTripod("camR", 850, 840, true) +
  at(540, 1020, 0.62, guy("bB", { ...K.GEN, m: "flat", arms: bendArm("bBArm", 175, 250, { rot: 12, L1: 260, L2: 240, sf: 0.5, dots: true, held: ball("bBb", 34) }) })), "#E9E1CC"));

// the line-up: 23 bowlers, 3 rows, a tag each
const KITS = [K.IND, K.AUS, K.PAK, K.ENG, K.SL, K.NZ, K.SA, K.BAN, K.ZIM, K.GEN];
const RED = [0, 2, 3, 5, 6, 8, 10, 13, 14, 16, 18, 20, 22];
const MPOS = [];
for (let i = 0; i < 23; i++) {
  const r = i < 8 ? 0 : i < 16 ? 1 : 2, c = r === 2 ? i - 16 : i % 8;
  MPOS.push([r === 2 ? 196 + c * 108 : 142 + c * 108, [560, 790, 1020][r]]);
}
const MOUTH = ["flat", "smile", "flat", "smirk", "smile", "flat", "o", "smile"];
let lineup = labBg(1300);
[560, 790, 1020].forEach((y) => (lineup += board(70, y + 98, 940, 58)));
for (let i = 0; i < 23; i++) {
  const [x, y] = MPOS[i], kit = i === 11 ? SAR : KITS[i % KITS.length];
  const armS = arm("mA" + i, 190, 280, 70, -560, kit.shirt, skinOf(kit)) + `<circle class="md" cx="225" cy="0" r="34" fill="#fff" stroke="${C.ink}" stroke-width="9"/>`;
  lineup += `<g id="m${i}" class="mw">${at(x, y, 0.26, guy("mb" + i, { ...kit, m: MOUTH[i % 8], arms: armS }))}<g transform="translate(${x} ${y + 128})"><rect class="tf" x="-38" y="-18" width="76" height="36" rx="6" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/>${RED.includes(i) ? `<rect class="tb" x="-38" y="-18" width="76" height="36" rx="6" fill="${C.stamp}" stroke="${C.ink}" stroke-width="3"/>` : ""}</g></g>`;
}
lineup += `<g id="cnt">${board(330, 285, 420, 175)}${tape(475, 266, 130)}${tx(540, 418, 124, `<tspan fill="${C.stamp}">13</tspan> / 23`, C.ink)}</g>`;
put("sL", svg(lineup, "#E9E1CC"));

// Sarwan: dead straight, gold 0° tag
const zeroTag = `<g transform="translate(30 4)"><g id="sarTagW"><g id="sarTag" transform="rotate(-4)"><line x1="0" y1="0" x2="0" y2="62" stroke="${C.ink}" stroke-width="5"/><g class="cut"><rect x="-82" y="60" width="164" height="104" rx="18" fill="${C.gold}"/></g>${tx(0, 145, 82, "0°", C.ink)}</g></g></g>`;
put("sS", svg(labBg() + protractor(520, 1210, 430) + nameChip("sarN", 90, 300, "R. SARWAN · WEST INDIES") +
  at(470, 880, 1, guy("sar", { ...SAR, m: "flat", arms: bendArm("sarArm", 175, 250, { rot: 4, L1: 260, L2: 240, sleeve: SAR.shirt, skin: SAR.skin, sf: 0.5, dots: true, tag: zeroTag, held: ball("sarb", 34) }) })), "#E9E1CC"));

// FILE 2: the old limits (also the base for the 15° drop)
const OLD = [["FAST", 10, "10°"], ["MEDIUM", 7.5, "7.5°"], ["SPIN", 5, "5°"]];
const oldCards = (p) => OLD.map(([lab, a, s], i) => {
  const x = 105 + i * 280, y = 690;
  return `<g id="${p}${i}"${p === "rc" ? " data-layout-ignore" : ""}>${card(x, y, 250, 370)}${tw(x + 125, y + 62, 40, lab, C.ink)}${protractor(x + 125, y + 230, 100, { step: 10, num: 90, fs: 18 })}${wedge(x + 125, y + 230, 100, 0, a, C.stamp)}${tx(x + 125, y + 335, 78, s, C.stamp)}</g>`;
}).join("");
put("sO", svg(flat(C.kraft2) + placeTag(540, 445, fileTag("f2", "LAB FILE · 2", "THE OLD LIMITS", "BY TYPE OF BOWLER")) + oldCards("oc") +
  `<g id="ocHi"><rect x="653" y="678" width="274" height="394" rx="24" fill="none" stroke="${C.stamp}" stroke-width="12"/></g>`, C.kraft2));

// elbow macro on a real protractor: 0° along the forearm, red line at the 5° limit
const macro = (p, kit, o = {}) => {
  const cx = 470, cy = 1000, R = 390;
  const [lx0, ly0] = pt(cx, cy, R * 0.82, 5), [lx1, ly1] = pt(cx, cy, R + 14, 5), [lt, lu] = pt(cx, cy, R + 40, 5);
  return protractor(cx, cy, R, { num: 10, step: 5, fs: 26 }) + (o.zone ? `<g id="${p}Z">${wedge(cx, cy, R - 4, 0, 15, C.gold)}</g>` : "") +
    bendArm(p + "Arm", 60, cy, { rot: 90, L1: cx - 60, L2: 250, w: 96, sleeve: kit.shirt, skin: skinOf(kit), sf: 0.62, wedge: o.wedge, wedgeR: R - 8, held: o.ball ? ball(p + "b", 40) : "" }) +
    (o.limit ? `<g id="${p}Lim"><line x1="${f1(lx0)}" y1="${f1(ly0)}" x2="${f1(lx1)}" y2="${f1(ly1)}" stroke="${C.stamp}" stroke-width="8"/>${tw(f1(lt), f1(lu + 10), 32, "5°", C.stamp)}</g>` : "");
};
put("sM", svg(flat(C.green) + nameChip("muN", 90, 300, "M. MURALITHARAN · DOOSRA") + macro("mu", MUR, { limit: true, wedge: "ccw", ball: true }) +
  readout("mu14", 400, 925, 140, "14°"), C.green));

// FILE 3: the scientists
put("sF", svg(labBg() + placeTag(540, 445, fileTag("f3", "LAB FILE · 3", "THE FIX")) +
  at(540, 990, 0.95, guy("sci", { ...SCI, m: "flat", extra: glasses, fg: clipboard(-215, 300) })), "#E9E1CC"));

// the eye can't see it
put("sE", svg(labBg() + giantEye("eye", 540, 600, 720, 300) +
  bendArm("eArm", 230, 1040, { rot: 90, L1: 300, L2: 280, w: 78, sleeve: C.blue, sf: 0.6, bend: -7 }) +
  `<g id="eQ"><g transform="translate(560 860)"><g class="cut"><circle r="52" fill="${C.kraft}"/></g>${tx(0, 38, 100, "?", C.stamp)}</g></g>`, "#E9E1CC"));

// under 15°: the zone the eye can't see
put("sZ", svg(flat(C.green) + macro("z", K.GEN, { zone: true }) + `<g id="zLb">${label("zL", 700, 520, "CAN'T SEE IT", 800, 930)}</g>`, C.green));

// 15° for everyone: one big protractor lands on the three old ones
put("sR", svg(flat(C.kraft2) + oldCards("rc") +
  `<g id="big">${card(150, 610, 780, 500)}${protractor(540, 1040, 290, { num: 30 })}${wedge(540, 1040, 286, 0, 15, C.stamp)}${tx(540, 980, 150, "15°", C.stamp)}</g>` +
  `<g transform="translate(540 455) rotate(-6)"><g id="evSt">${stampP("evStp", "FOR EVERYONE", 720, 150)}</g></g>`, C.kraft2));

// sounds like a myth. it happened.
put("sH", svg(labBg() + hookBoard("hmB", "SOUNDS LIKE", "A MYTH.", 330, 330, C.ink) +
  `<g transform="translate(540 870) rotate(-8)"><g id="ihSt">${stampP("ihStp", "IT HAPPENED", 720, 170)}</g></g>`, "#E9E1CC"));

// quiz: Murali, legend or loophole
put("sQ", svg(flat(C.green) + nameChip("quN", 90, 300, "M. MURALITHARAN · SRI LANKA") +
  at(290, 820, 0.72, guy("mu2", { ...MUR, m: "smile", arms: bendArm("mu2Arm", 175, 250, { rot: 10, L1: 250, L2: 230, sleeve: MUR.shirt, skin: MUR.skin, sf: 0.5, held: ball("mu2b", 34) }) })) +
  quizCard("qc1", 525, 560, 430, 170, 1, "LEGEND") + quizCard("qc2", 525, 770, 430, 170, 2, "LOOPHOLE"), C.green));
