const TEAL = "#1E4D5C", ORG = "#E8833A", CREAM = "#F2D8A0", BRICK = "#B24A3A";
const ARR = (x, y, rot, col) => `<g transform="translate(${x} ${y}) rotate(${rot})" class="cut"><polygon points="-70,-26 20,-26 20,-60 90,0 20,60 20,26 -70,26" fill="${col}"/></g>`;

// A 0-3.2  slow bowling "cancelled"
put("sA", svg(`<g id="aTag">${board(310, 285, 460, 90, C.gold, C.kraftD)}${tx(540, 355, 60, "MYTH CHECK", C.ink)}</g>
<g id="aBoard">${board(110, 420, 860, 380, C.paper, C.kraft2)}${tape(470, 404, 140)}${tx(540, 660, 270, "T20", C.ink)}${tw(540, 750, 44, "FIRST WORLD CUP · 2007", C.brickD)}</g>
<g id="aSnail">${at(520, 1060, 1.0, snailP("sn1"))}</g>${stampBox("aStamp", "CANCELLED", C.stamp, 640, 120, "translate(560 960) rotate(-12)")}`, TEAL));

// B 3.2-5.68  crowned snail
put("sB", svg(`<g id="bBan">${board(160, 300, 760, 150, C.paper, C.kraft2)}${tape(470, 284, 140)}${tx(540, 415, 100, "SLOW RULES T20", C.ink)}</g>
<g id="bSn">${at(540, 960, 1.4, snailP("sn2", true))}</g>`, ORG));

// C 5.68-8.64  20 overs, attack
(() => {
  let dots = "";
  for (let i = 0; i < 20; i++) dots += `<g class="od" transform="translate(${150 + (i % 10) * 86} ${(i < 10 ? 640 : 740)}) scale(.78)">${ballP("od" + i, 40)}</g>`;
  put("sC", svg(`<g id="cBoard">${board(110, 310, 860, 240, C.paper, C.kraft2)}${tx(540, 490, 190, "20 OVERS", C.ink)}</g>${dots}
${stampBox("cAtk", "ATTACK!", C.stamp, 600, 150, "translate(540 1010) rotate(-6)")}`, CREAM));
})();

// D 8.64-10.8  straight = predictable
put("sD", svg(`${pitchP()}<g>${pathDots("pd", 0, C.red)}</g><g id="dBall">${at(0, 0, 1, ballP("dB", 36))}</g>
<g id="dTag">${board(600, 560, 400, 110, C.paper, C.kraft2)}${tx(800, 640, 62, "PREDICTABLE", C.ink)}</g>`, TEAL));

// E 10.8-12.88  leg-break turns away
put("sE", svg(`${pitchP()}<g>${pathDots("pe", 150, C.red)}</g><g id="eBall">${at(0, 0, 1, ballP("eB", 36))}</g>
<g id="eTag">${board(80, 540, 400, 110, C.paper, C.kraft2)}${tx(280, 620, 66, "LEG-BREAK", C.ink)}</g>${ARR(820, 880, 0, C.gold)}`, TEAL));

// F 12.88-15.36  googly back in
put("sF", svg(`${pitchP()}<g>${pathDots("pf", -150, C.gold)}</g><g id="fBall">${at(0, 0, 1, ballP("fB", 36))}</g>
<g id="fTag">${board(600, 540, 400, 110, C.gold, C.kraftD)}${tx(800, 620, 80, "GOOGLY", C.ink)}</g>${ARR(260, 880, 180, C.gold)}`, TEAL));

// G 15.36-17.84  same action, opposite direction
put("sG", svg(`${pitchP()}<g>${pathDots("pg1", 170, C.red)}${pathDots("pg2", -170, C.gold)}</g>
<g id="gB1">${at(0, 0, 1, ballP("gB1b", 36))}</g><g id="gB2">${at(0, 0, 1, ballP("gB2b", 36))}</g>
<g id="gTag">${board(220, 290, 640, 100, C.paper, C.kraft2)}${tx(540, 365, 66, "SAME ACTION", C.ink)}</g>
<g id="gOpp">${board(200, 1160, 680, 10, C.kraft, C.kraft)}</g>`, TEAL));

// H 17.84-21.28  can't read the hand
(() => {
  const skin = "#E9B990", sk2 = "#D69E73";
  const fingers = [[-100, -190, 44], [-48, -230, 46], [8, -240, 46], [64, -210, 44]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${-y + 40}" rx="22" fill="${skin}"/>`).join("");
  const hand = `<g id="hHand" class="cut"><rect x="-120" y="-20" width="240" height="220" rx="60" fill="${skin}"/>${fingers}<rect x="-190" y="40" width="110" height="46" rx="23" fill="${skin}" transform="rotate(-30 -150 60)"/><rect x="-60" y="190" width="120" height="120" fill="${sk2}"/></g>`;
  const q = (id, x, y, r) => `<g id="${id}" transform="translate(${x} ${y}) rotate(${r})">${board(-70, -90, 140, 150, C.paper, C.kraft2)}${tx(0, 40, 130, "?", C.stamp)}</g>`;
  put("sH", svg(`<g id="hWrap">${at(540, 780, 1.55, hand.replace("</g>", `<g transform="translate(10 -70)">${ballP("hBall", 70)}</g></g>`))}</g>
${q("hq1", 190, 480, -10)}${q("hq2", 880, 560, 9)}${q("hq3", 160, 960, 8)}${q("hq4", 900, 1000, -7)}`, BRICK));
})();

// I 21.28-24.16  mis-hit does not carry
put("sI", svg(`<rect y="980" width="1080" height="400" fill="${C.pitch}"/><rect y="980" width="1080" height="14" fill="${C.pitchD}"/>
<g class="cut"><rect x="900" y="900" width="14" height="120" fill="${C.kraftD}"/><path d="M910 905 Q620 960 330 905" stroke="${C.gold}" stroke-width="0" fill="none"/></g>
<g id="iRope"><rect x="870" y="1000" width="210" height="24" fill="${C.paper}"/><rect x="870" y="1000" width="210" height="24" fill="none"/>${tw(975, 1070, 38, "ROPE", C.ink)}</g>
${at(660, 850, 0.4, guy("fld", { cap: TEAL, band: "#143542", shirt: C.paper, m: "o" }))}
<g id="iDots">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const u = i / 8; return `<circle class="id" cx="${200 + u * 400}" cy="${940 - 380 * 4 * u * (1 - u) * 0.9}" r="12" fill="${C.red}"/>`; }).join("")}</g>
<g id="iBall">${at(0, 0, 1, ballP("iB", 36))}</g>
${stampBox("iStamp", "CAUGHT", C.stamp, 460, 120, "translate(420 520) rotate(-8)")}${cloud(250, 400, 1.1)}${cloud(850, 340, .9)}`, C.sky));

// J 24.16-26.56  Rashid Khan
put("sJ", svg(`<g id="jPlate">${board(150, 300, 780, 170, C.paper, C.kraft2)}${tape(470, 284, 140)}${tx(540, 430, 120, "RASHID KHAN", C.ink)}</g>
<g id="jGuy">${at(540, 780, 1.1, guy("rk", { cap: "#1F3E73", band: "#14284D", btn: C.paper, shirt: "#2F5DA8", collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B", stubble: 1, m: "smirk" }))}</g>`, "#2F5DA8"));

// K 26.56-28.88  quick through the air, hard to read
(() => {
  let streaks = "";
  for (let i = 0; i < 5; i++) streaks += `<rect class="sk" x="${-60 - i * 40}" y="${620 + i * 46}" width="${420 - i * 40}" height="22" rx="11" fill="${C.paper}"/>`;
  put("sK", svg(`<g id="kRun">${streaks}${at(560, 700, 1, ballP("kB", 100))}</g>
<g id="kQ">${[[220, 980, -8], [540, 1030, 6], [850, 980, -5]].map(([x, y, r], i) => `<g class="kq" transform="translate(${x} ${y}) rotate(${r})">${board(-80, -100, 160, 170, C.paper, C.kraft2)}${tx(0, 50, 150, "?", C.stamp)}</g>`).join("")}</g>`, ORG));
})();

// L 28.88-30.8  wickets in the middle overs
(() => {
  let boxes = "";
  for (let i = 0; i < 20; i++) {
    const mid = i >= 6 && i <= 14;
    boxes += `<g transform="translate(${95 + (i % 10) * 90} ${i < 10 ? 560 : 680})"><g class="ov${mid ? " mid" : ""}"><rect width="80" height="100" fill="${mid ? C.gold : C.paper}" opacity="${mid ? 1 : 0.55}"/>${tx(40, 70, 52, i + 1, C.ink)}</g></g>`;
  }
  put("sL", svg(`<g id="lTitle">${board(220, 310, 640, 110, C.paper, C.kraft2)}${tx(540, 392, 70, "20-OVER INNINGS", C.ink)}</g>${boxes}
<g id="lW">${stumpsP(540, 1010, 1.6)}</g>${tw(540, 1100, 40, "OVERS 7–15 HIGHLIGHTED", C.paper)}`, TEAL));
})();

// M 30.8-34.64  slow isn't easy / is unpredictable
put("sM", svg(`<g id="mA">${board(100, 330, 880, 300, C.paper, C.kraft2)}${tx(540, 530, 150, "SLOW = EASY", C.ink)}</g>
${stampBox("mX", "NOPE", C.stamp, 380, 110, "translate(780 650) rotate(-12)")}
<g id="mB">${board(100, 760, 880, 340, C.gold, C.kraftD)}${tape(470, 744, 140)}${tx(540, 870, 90, "SLOW =", C.ink)}${tx(540, 1030, 150, "UNPREDICTABLE", C.ink, "middle", 'textLength="780" lengthAdjust="spacingAndGlyphs"')}</g>`, CREAM));

// N 34.64-37.56  which leg-spinner would you least want to face?
put("sN", svg(`<g id="nTag">${board(150, 290, 780, 90, C.gold, C.kraftD)}${tx(540, 357, 48, "SEND TO YOUR FANTASY-LEAGUE GROUP", C.ink, "middle", 'textLength="720" lengthAdjust="spacingAndGlyphs"')}</g>
<g id="nGuy">${at(540, 700, 1.05, guy("bat", { cap: C.navy, band: "#101A24", btn: C.gold, shirt: C.paper, hair: "#6A4A2A", m: "wobble" }))}</g>
${[[170, 560, -9], [900, 520, 8], [150, 900, 7], [920, 900, -8]].map(([x, y, r], i) => `<g class="nq" transform="translate(${x} ${y}) rotate(${r})">${board(-60, -80, 120, 130, C.paper, C.kraft2)}${tx(0, 36, 110, "?", C.stamp)}</g>`).join("")}`, BRICK));
