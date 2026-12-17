// ---------- cast ----------
const WAL = { cap: "#7B1E2B", band: "#4E1019", btn: C.gold, shirt: "#7B1E2B", collar: C.gold, skin: "#8A5A3A", sk2: "#76492D", hair: "#1B1B1B", stubble: 1 };
const MAR = { cap: "#1B1B1B", band: "#3A3A3A", btn: C.paper, shirt: "#262626", collar: C.paper, hair: "#6A4A2A", stubble: 1 };
const crownSvg = (id) => `<g id="${id}" class="cut"><polygon points="-110,0 -110,-120 -55,-60 0,-140 55,-60 110,-120 110,0" fill="${C.gold}"/><rect x="-110" y="-16" width="220" height="26" fill="#C79A26"/><circle cx="-110" cy="-124" r="12" fill="${C.stamp}"/><circle cx="0" cy="-144" r="12" fill="${C.stamp}"/><circle cx="110" cy="-124" r="12" fill="${C.stamp}"/></g>`;
const duck = (cls, x, y) => `<g class="${cls}"><g class="cut"><ellipse cx="${x}" cy="${y}" rx="40" ry="50" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/></g>${tx(x, y + 24, 68, "0", C.stamp)}</g>`;
const bar = (cls, x, base, w, h, fill) => `<rect class="${cls}" x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${fill}"/>`;

// A 0 - 5.3  hook: Walsh, crown, STAT WARS
put("sA", svg(`${cloud(190, 520, 1.1)}${cloud(900, 640, 0.9)}${grass(1230)}
<g id="chipA">${board(190, 300, 700, 120, C.gold, C.kraftD)}${tx(540, 392, 84, "STAT WARS", C.ink)}</g>
${at(540, 930, 1.12, guy("walA", { ...WAL, m: "smile", extra: crownSvg("crownA") }))}
<g id="s43" transform="translate(540 1215) rotate(-6)"><rect x="-250" y="-70" width="500" height="140" fill="${C.paper}"/>${stampP("s43i", "43 DUCKS", 460, 130)}</g>`, "#A9C8D8"));

// B 5.3 - 9.4  Walsh 519
put("sB", svg(`<g id="cardB">${board(110, 400, 860, 800, C.paper, C.kraftD)}${tape(470, 386, 140)}${tw(540, 520, 62, "COURTNEY WALSH", C.ink)}
${tx(540, 880, 380, "519", C.stamp, "middle", 'id="n519"')}${tx(540, 1010, 100, "TEST WICKETS", C.ink)}
<g class="cut">${[470, 528, 586].map((x) => `<rect class="stp" x="${x}" y="1060" width="24" height="100" fill="${C.wood}"/>`).join("")}<rect x="474" y="1050" width="52" height="8" fill="${C.gold}"/><rect x="532" y="1050" width="52" height="8" fill="${C.gold}"/></g></g>`, "#E8C9A0"));

// C 9.4 - 13.3  43 ducks
(() => {
  let g = "";
  for (let i = 0; i < 43; i++) g += duck("dk", 140 + (i % 9) * 100, 650 + Math.floor(i / 9) * 130);
  put("sC", svg(`<g id="hdC">${tx(540, 510, 140, "43 TEST DUCKS", C.ink)}${tw(540, 565, 38, "ZERO RUNS. OUT.", C.stamp)}</g>${g}`, "#D9B88A"));
})();

// D 13.3 - 19.2  185 innings
put("sD", svg(`<g id="hdD">${tw(540, 440, 54, "WALSH · TEST INNINGS BATTED", C.ink)}</g>
<g class="cut"><rect x="90" y="780" width="900" height="170" fill="${C.paper}"/></g>${bar("bar4", 100, 940, 880, 150, C.blue)}
${tx(540, 700, 300, "185", C.ink, "middle", 'id="n185"')}${tx(540, 1080, 96, "MORE INNINGS", C.ink)}${tx(540, 1180, 96, "MORE CHANCES", C.stamp)}`, "#BFD9E6"));

// E 19.2 - 22.9  rate, crown moves
put("sE", svg(`${tx(540, 760, 170, "DUCKS", C.ink, "middle", 'id="eq1"')}<rect id="eqL" x="250" y="810" width="580" height="20" fill="${C.ink}"/>${tx(540, 1000, 170, "INNINGS", C.ink, "middle", 'id="eq2"')}

<g id="crownE">${at(540, 580, 1.1, crownSvg("crownEi"))}</g>`, "#F0D9A8"));

// F 22.9 - 28.6  Martin
put("sF", svg(`${grass(1180)}${cloud(900, 480, 0.8)}<g id="hdF">${board(110, 380, 860, 110, C.paper, C.kraftD)}${tx(540, 465, 66, "CHRIS MARTIN · NEW ZEALAND", C.ink)}</g>
${at(540, 880, 1.02, guy("marF", { ...MAR, m: "flat" }))}
<g id="crownF">${at(540, 640, 0.9, crownSvg("crownFi"))}</g>
<g id="st36" transform="translate(300 1185) rotate(-5)"><rect x="-200" y="-64" width="400" height="128" fill="${C.paper}"/>${stampP("st36i", "36 DUCKS", 380, 120)}</g>
<g id="st104" transform="translate(770 1185) rotate(4)"><rect x="-220" y="-64" width="440" height="128" fill="${C.paper}"/>${stampP("st104i", "104 INNINGS", 420, 120, C.blue)}</g>`, "#B9D4E0"));

// G 28.6 - 33.4  123 runs
put("sG", svg(`<g id="cardG">${board(110, 430, 860, 780, C.paper, C.kraftD)}${tape(470, 416, 140)}${tw(540, 540, 56, "CHRIS MARTIN · TESTS", C.ink)}
${tx(540, 910, 400, "123", C.stamp, "middle", 'id="n123"')}${tx(540, 1040, 100, "TOTAL RUNS", C.ink)}${tw(540, 1130, 44, "WHOLE CAREER", C.blue)}</g>`, "#1C2B3A"));

// H 33.4 - 37.4  totals vs rates
put("sH", svg(`<g id="g8a"><g id="hdHa">${tx(540, 500, 120, "TOTAL DUCKS", C.ink)}</g>
${bar("b8a", 220, 1130, 240, 430, "#7B1E2B")}${bar("b8a", 620, 1130, 240, 360, C.ink)}
${tx(340, 1040, 160, "43", C.paper)}${tx(740, 1040, 160, "36", C.paper)}${tx(340, 1200, 66, "WALSH", C.ink)}${tx(740, 1200, 66, "MARTIN", C.ink)}</g>
<g id="g8b"><g id="hdHb">${tx(540, 500, 120, "PER 100 INNINGS", C.ink)}</g>
${bar("b8b", 220, 1130, 240, 232, "#7B1E2B")}${bar("b8b", 620, 1130, 240, 346, C.stamp)}
${tx(340, 1040, 160, "23", C.paper)}${tx(740, 1040, 160, "35", C.paper)}${tx(340, 1200, 66, "WALSH", C.ink)}${tx(740, 1200, 66, "MARTIN", C.ink)}</g>`, "#F0D9A8"));

// I 37.4 - 40.6  number eleven
put("sI", svg(`<g id="shirtI"><g class="cut"><polygon points="300,420 440,380 640,380 780,420 960,640 840,740 780,660 780,1190 300,1190 300,660 240,740 120,640" fill="${C.blue}"/><path d="M440 380 Q540 470 640 380" fill="${C.paper}"/></g>
${tx(540, 590, 90, "YOURS?", C.paper)}${tx(540, 1040, 400, "11", C.paper, "middle", 'id="n11"')}</g>`, "#E8A87C"));
