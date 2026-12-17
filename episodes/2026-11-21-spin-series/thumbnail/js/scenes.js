// Thumbnail v2: layout copied from the reference (thinking lead, four reactors, board + WRONG stamp) on an off-white background
const IND = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B", stubble: 1 };
const ENG = { cap: C.navy, band: "#101A24", btn: "#C9A25E", shirt: "#EFE8D6", hair: "#6A4A2A", bigNose: 1 };
const AUS1 = { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.gold, collar: "#174D3A", hair: "#B0804C" };
const PAK = { cap: C.pak, band: "#1F5A24", btn: C.paper, shirt: C.pak, collar: "#1F5A24", skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B", long: 1 };
const SL = { cap: "#22418F", band: "#16306B", btn: C.gold, shirt: "#22418F", collar: C.gold, skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B", long: 1 };
const DY = 100; // centre the whole group vertically in the 1920 frame
const skin = "#E9B990", skin2 = "#D69E73";
// thinking hand under the chin (local rig space of the lead)
const hand = `<g class="cut"><ellipse cx="70" cy="238" rx="86" ry="52" transform="rotate(-28 70 238)" fill="${skin}" stroke="${skin2}" stroke-width="5"/>
<ellipse cx="-34" cy="196" rx="24" ry="62" transform="rotate(22 -34 196)" fill="${skin}" stroke="${skin2}" stroke-width="5"/>
<ellipse cx="6" cy="206" rx="24" ry="58" transform="rotate(12 6 206)" fill="${skin}" stroke="${skin2}" stroke-width="5"/></g>`;
const tick = (x, y, a, c = "#C9A25E", w = 9, l = 46) => `<path d="M${x} ${y} l${l * Math.cos(a)} ${l * Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
put("sT", svg(`<rect width="1080" height="1920" fill="#F8F4EA"/>
<g id="c1w"><g class="bob">${guy("c1", { ...IND, m: "flat" })}</g></g>
<g id="c4w"><g class="bob">${guy("c4", { ...PAK, m: "flat" })}</g></g>
<g id="c2w"><g class="bob">${guy("c2", { ...ENG, m: "flat" })}</g></g>
<g id="c5w"><g class="bob">${guy("c5", { ...SL, m: "flat" })}</g></g>
<g id="c3w"><g class="bob">${guy("c3", { ...AUS1, m: "flat", fg: hand })}</g></g>
${tx(800, 530 + DY, 250, "?", C.ink)}
${tick(300, 470 + DY, -0.5)}${tick(325, 438 + DY, -1.0)}${tick(45, 612 + DY, -2.0, "#C9A25E", 7, 34)}${tick(88, 584 + DY, -1.2, "#C9A25E", 7, 34)}${tick(1000, 578 + DY, -1.9, "#C9A25E", 7, 34)}${tick(1040, 556 + DY, -1.1, "#C9A25E", 7, 34)}
<g id="tb">${board(40, 880 + DY, 1000, 480, C.kraft, C.kraftD)}${tx(540, 1060 + DY, 225, "SPINNERS", C.ink)}${tx(540, 1250 + DY, 200, "JUST TURN?", C.stamp)}</g>
<g transform="translate(800 1470) rotate(-9)">${stampP("tst", "WRONG", 500, 160)}</g>
${tick(520, 1440, 0.5, C.stamp, 9, 44)}${tick(500, 1482, 0.0, C.stamp, 9, 44)}${tick(520, 1522, -0.5, C.stamp, 9, 44)}`, "#F8F4EA"));
