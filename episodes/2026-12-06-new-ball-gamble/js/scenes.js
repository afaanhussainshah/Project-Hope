// ---------- A10 The New-Ball Gamble ----------
const CAPT = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", hair: "#3A2616", stubble: 1 };
const BATR = { cap: C.stamp, band: "#8E1018", btn: C.paper, shirt: "#EFE8D6", hair: "#5A3A22" };
const oldBall = (id, r = 120) => {
  let s = `<g id="${id}" class="cut"><circle r="${r}" fill="#7E3B30"/>`;
  [[-0.35, -0.3, 0.34, 0.22], [0.3, 0.2, 0.4, 0.26], [-0.1, 0.55, 0.3, 0.18], [0.45, -0.45, 0.22, 0.16]].forEach(([x, y, w, h]) => (s += `<ellipse cx="${x * r}" cy="${y * r}" rx="${w * r}" ry="${h * r}" fill="#A58577" opacity=".85"/>`));
  s += `<path d="M${-r * 0.7} ${-r * 0.45} Q${r * 0.05} ${-r * 0.05} ${-r * 0.7} ${r * 0.5}" stroke="#D8C9B8" stroke-width="${r * 0.07}" stroke-dasharray="${r * 0.14} ${r * 0.1}" fill="none"/>`;
  return s + "</g>";
};
const spark = (c, x, y, r) => star4(c, x, y, r, C.gold);
const card4 = (id, x, y, w, h, fill, lip, inner) => `<g id="${id}">${board(x, y, w, h, fill, lip)}${inner}</g>`;
const feat = (id, x, y, label, icon) => `<g id="${id}">${board(x, y, 440, 330, C.paper, "#CFC6AE")}${at(x + 220, y + 130, 1, icon)}${tx(x + 220, y + 295, 76, label, C.ink)}</g>`;
const sky = "#BFD9E6";

// A 0-3.7  80 overs + new ball in a box
put("sA", svg(`<g id="aTag">${tagChip(80, 290, "MYTH CHECK · THE NEW BALL")}</g>
<g id="aBoard">${board(110, 400, 860, 470, C.navy, "#0F1822")}${tw(540, 490, 46, "OVERS BOWLED", "#C9D3D9")}${tx(540, 760, 300, "80", C.gold)}</g>
<g id="aBall">${at(540, 920, 1, ballP("nbA", 120))}</g>
<g id="aBox">${board(250, 1010, 580, 240, C.kraft2, C.kraftD)}${tw(540, 1150, 44, "NEW BALL", C.ink)}</g>
${spark("aSp", 330, 820, 40)}${spark("aSp", 770, 790, 54)}${spark("aSp", 700, 960, 26)}`, C.dgreen));

// B 3.7-5.68  captain says no
put("sB", svg(`${at(540, 960, 1.2, guy("capB", { ...CAPT, m: "flat" }))}<g id="bB">${bubble("bubB", 330, 330, 420, 150, ["NO."], "left")}</g>`, C.kraft2));

// C 5.68-10.28  what a new ball gives
const shineI = `${star4("", 0, 0, 90, C.gold)}${star4("", 76, -64, 34, C.gold)}${star4("", -84, 52, 26, C.gold)}`;
const seamI = `<circle r="84" fill="${C.red}" class="cut"/><path d="M-30 -74 Q34 0 -30 74" stroke="${C.paper}" stroke-width="8" stroke-dasharray="15 11" fill="none"/><path d="M6 -78 Q70 0 6 78" stroke="${C.paper}" stroke-width="8" stroke-dasharray="15 11" fill="none"/>`;
const swingI = `<path d="M-110 70 Q-20 -110 100 -30" stroke="${C.ink}" stroke-width="16" fill="none" stroke-linecap="round"/><polygon points="116,-30 66,-78 52,-6" fill="${C.ink}"/><circle cx="-110" cy="70" r="26" fill="${C.red}"/>`;
const bounceI = `<rect x="-120" y="64" width="240" height="14" fill="${C.ink}"/><path d="M-100 -50 Q-70 64 -20 64 Q20 -70 80 -60" stroke="${C.ink}" stroke-width="12" stroke-dasharray="20 14" fill="none"/><polygon points="80,-96 110,-44 50,-44" fill="${C.ink}"/><circle cx="-20" cy="40" r="24" fill="${C.red}"/>`;
put("sC", svg(`<g id="cBall">${at(540, 1150, 1, ballP("nbC", 100))}</g>${feat("fc1", 80, 330, "SHINE", shineI)}${feat("fc2", 560, 330, "HARD SEAM", seamI)}${feat("fc3", 80, 700, "SWING", swingI)}${feat("fc4", 560, 700, "BOUNCE", bounceI)}`, C.dgreen));

// D 10.28-11.84  obvious?
put("sD", svg(`<g id="dTick"><g class="cut"><circle cx="540" cy="760" r="270" fill="${C.paper}"/></g><path d="M400 760 L500 870 L700 620" stroke="${C.pitch}" stroke-width="72" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
<g id="dQ">${tx(780, 560, 260, "?", C.gold)}</g>`, C.dgreen));

// E 11.84-15.26  hard ball, flies off the bat
put("sE", svg(`<g id="ePre"><g id="eBigBall">${at(540, 740, 1, ballP("nbE", 180))}</g><g id="eHard" transform="translate(540 1060) rotate(-8)">${stampP("hardS", "HARD", 520, 170)}</g></g>
<g id="ePost"><rect y="1110" width="1080" height="810" fill="${C.pitch}"/>
<g class="cut"><rect x="720" y="960" width="260" height="150" fill="${C.kraft}"/></g>${tx(850, 1062, 56, "BOUNDARY", C.ink)}
<g id="eBat"><g class="cut"><rect x="226" y="770" width="48" height="260" rx="12" fill="#E3C98B"/><rect x="238" y="1030" width="24" height="70" rx="8" fill="${C.wood}"/></g></g>
<g id="eTrail">${[0, 1, 2].map((i) => `<circle class="tr" cx="${520 + i * 130}" cy="${860 - i * 130}" r="${40 - i * 8}" fill="${C.red}" opacity="0"/>`).join("")}</g>
<g id="eBall">${ballP("nbE2", 52)}</g>
<g id="eFour">${card4("fourC", 640, 420, 260, 240, C.gold, "#B98A1F", tx(770, 600, 190, "4", C.ink))}</g></g>`, sky));

// F 15.26-17.26  set batter loves it
put("sF", svg(`<g id="fChip">${tagChip(80, 300, "SET BATTER")}</g>${at(540, 960, 1.2, guy("batF", { ...BATR, m: "smile" }))}
<g id="fHeart" class="cut" transform="translate(540 500)"><path d="M0 70 C-110 -10 -80 -90 -30 -80 C-8 -76 0 -50 0 -50 C0 -50 8 -76 30 -80 C80 -90 110 -10 0 70Z" fill="${C.stamp}" transform="scale(1.3)"/></g>`, C.kraft2));

// G 17.26-20.0  old ball question marks
put("sG", svg(`<g id="gChip">${tagChip(80, 300, "THE OLD BALL")}</g><g id="gBall">${at(540, 840, 1, oldBall("obG", 200))}</g>
${tx(250, 640, 190, "?", C.gold, "middle", 'class="qm"')}${tx(830, 600, 230, "?", C.gold, "middle", 'class="qm"')}${tx(800, 1100, 160, "?", C.gold, "middle", 'class="qm"')}`, C.dgreen));

// H 20.0-21.02  reversing
put("sH", svg(`<path d="M110 1100 L900 520" stroke="${C.ink}" stroke-width="10" stroke-dasharray="26 20" fill="none" opacity=".45"/>${tw(300, 760, 40, "EXPECTED", "#5A5A5A")}
<path id="hPath" d="M110 1100 L520 800 Q760 640 900 900" stroke="${C.stamp}" stroke-width="16" fill="none" stroke-linecap="round"/>
<g id="hBall">${at(0, 0, 1, oldBall("obH", 52))}</g><g id="hLab">${tx(780, 1040, 110, "REVERSE", C.stamp)}</g>`, sky));

// I 21.02-22.62  grip for the spinner (top-down)
put("sI", svg(`${grass(0)}<rect x="330" y="300" width="420" height="950" fill="#D7B87A" class="cut"/><ellipse cx="540" cy="900" rx="110" ry="90" fill="#8A6A3A"/>
<path id="iPath" d="M540 420 L540 900 L270 1120" stroke="${C.stamp}" stroke-width="12" stroke-dasharray="22 16" fill="none"/>
<g id="iBall">${at(0, 0, 1, oldBall("obI", 46))}</g><g id="iLab">${tx(300, 1220, 100, "GRIP", C.paper)}</g>`, C.pitch));

// J 22.62-23.68  keeping low
put("sJ", svg(`<rect y="1160" width="1080" height="760" fill="${C.pitch}"/>
<g id="jBall">${at(0, 0, 1, oldBall("obJ", 58))}</g>
<g id="jBat"><g class="cut"><rect x="590" y="500" width="150" height="500" rx="24" fill="#E3C98B"/><rect x="640" y="300" width="50" height="210" rx="10" fill="${C.wood}"/></g></g>
<g id="jDust">${[0, 1, 2].map((i) => `<circle class="jd" cx="${250 + i * 70}" cy="1130" r="${30 - i * 6}" fill="#D7C9A3" opacity="0"/>`).join("")}</g>`, sky));

// K 23.68-26.54  take it now, batters cash in
put("sK", svg(`<g id="kBall">${at(540, 560, 1, ballP("nbK", 130))}</g><g id="kChip">${tagChip(80, 300, "TAKE IT NOW")}</g>
${card4("kc1", 70, 780, 270, 290, C.gold, "#B98A1F", tx(205, 990, 210, "4", C.ink))}${card4("kc2", 405, 780, 270, 290, C.stamp, "#8E1018", tx(540, 990, 210, "6", C.paper))}${card4("kc3", 740, 780, 270, 290, C.gold, "#B98A1F", tx(875, 990, 210, "4", C.ink))}
${[0, 1, 2, 3, 4, 5, 6].map((i) => `<g class="coin" transform="translate(${130 + i * 125} ${1150 + (i % 3) * 30})"><circle r="38" fill="${C.gold}" class="cut"/><circle r="24" fill="none" stroke="#B98A1F" stroke-width="8"/></g>`).join("")}`, C.dgreen));

// L 26.54-29.44  wait, old ball keeps working
put("sL", svg(`<g id="lChip">${tagChip(80, 300, "OR WAIT")}</g><g class="cut"><rect x="0" y="1150" width="1080" height="800" fill="${C.pitch}"/></g>
<g id="lStumps">${[700, 770, 840].map((x) => `<g class="cut"><rect x="${x - 15}" y="780" width="30" height="370" fill="${C.wood}"/></g>`).join("")}<g id="lBail1" class="cut"><rect x="696" y="760" width="80" height="18" fill="#E3C98B"/></g><g id="lBail2" class="cut"><rect x="780" y="760" width="80" height="18" fill="#E3C98B"/></g></g>
<g id="lBall">${at(0, 0, 1, oldBall("obL", 80))}</g><g id="lWk" transform="translate(500 560) rotate(-8)">${stampP("wkS", "WICKET", 460, 140)}</g>`, sky));

// M 29.44-32.5  not a gift, a bet
put("sM", svg(`<g id="mGift"><g class="cut"><rect x="330" y="700" width="420" height="340" fill="${C.stamp}"/><rect x="510" y="700" width="60" height="340" fill="${C.gold}"/><rect x="330" y="700" width="420" height="60" fill="#8E1018"/></g><g class="cut"><ellipse cx="480" cy="650" rx="70" ry="44" fill="${C.gold}"/><ellipse cx="600" cy="650" rx="70" ry="44" fill="${C.gold}"/></g></g>
<g id="mX"><path d="M300 560 L780 1100 M780 560 L300 1100" stroke="${C.ink}" stroke-width="46" stroke-linecap="round"/></g>
<g id="mChips">${[0, 1, 2].map((i) => `<g class="cut"><ellipse cx="540" cy="${1100 - i * 70}" rx="230" ry="60" fill="${["#8E1018", C.paper, C.gold][i]}"/><rect x="310" y="${1100 - i * 70}" width="460" height="56" fill="${["#8E1018", C.paper, C.gold][i]}"/><ellipse cx="540" cy="${1156 - i * 70}" rx="230" ry="60" fill="${["#8E1018", C.paper, C.gold][i]}"/></g>`).join("")}${at(540, 760, 1, ballP("nbM", 140))}</g>`, C.dgreen));

// N 32.5-35.63  your call
put("sN", svg(`<g id="nChip">${tagChip(80, 290, "YOUR CALL")}</g>${at(540, 760, 0.95, guy("capN", { ...CAPT, m: "flat" }))}
<g id="nB1">${board(70, 1030, 400, 190, C.stamp, "#8E1018")}${tx(270, 1170, 120, "TAKE IT", C.paper)}</g><g id="nB2">${board(530, 1030, 400, 190, C.pitch, "#4E7A32")}${tx(730, 1170, 120, "WAIT", C.paper)}</g>`, C.kraft2));
