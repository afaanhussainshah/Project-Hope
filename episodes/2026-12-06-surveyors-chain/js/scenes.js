// ---------- cast ----------
const SUR = { cap: "#7A5A33", band: "#4E3720", btn: C.gold, shirt: "#E3D5A8", collar: "#C9A25E", hair: "#3A2616", stubble: 1 };
const GUN = { cap: "#1F2A33", band: "#12191F", btn: "#1F2A33", shirt: "#F1EBDA", collar: "#FFFFFF", hair: "#5A3A22", beard: 1, long: 1 };

// ---------- props ----------
const chainBar = (id, x, y, w, h) => {
  let s = `<g id="${id}" class="cut">`;
  const sw = w / 100;
  for (let i = 0; i < 100; i++) s += `<rect x="${(x + i * sw).toFixed(2)}" y="${y}" width="${(sw + 0.4).toFixed(2)}" height="${h}" fill="${i % 2 ? "#B98A1F" : C.gold}"/>`;
  for (let i = 0; i <= 10; i++) s += `<circle cx="${x + i * sw * 10}" cy="${y + h / 2}" r="${h * 0.42}" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>`;
  return s + "</g>";
};
const dim = (x1, x2, y, str, col = C.ink, up = true) =>
  `<g><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="8"/><line x1="${x1}" y1="${y - 24}" x2="${x1}" y2="${y + 24}" stroke="${col}" stroke-width="8"/><line x1="${x2}" y1="${y - 24}" x2="${x2}" y2="${y + 24}" stroke="${col}" stroke-width="8"/>${tx((x1 + x2) / 2, up ? y - 40 : y + 84, 72, str, col)}</g>`;
const stumps = (x, y, h = 150, k = 1) => {
  let s = "";
  [-26, 0, 26].forEach((d) => (s += `<rect x="${x + d * k - 7 * k}" y="${y - h}" width="${14 * k}" height="${h}" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/>`));
  return `<g class="cut">${s}<rect x="${x - 22 * k}" y="${y - h - 8}" width="${22 * k}" height="8" fill="${C.wood}"/><rect x="${x + 2 * k}" y="${y - h - 8}" width="${22 * k}" height="8" fill="${C.wood}"/></g>`;
};
const ptsOf = (a) => a.map((p) => p.join(",")).join(" ");

// ---------- scenes ----------
// A  0 - 3.5  the surveyor and the question
put("sA", svg(`<rect y="0" width="1080" height="1920" fill="#A9C8D8"/>${cloud(200, 420, 1)}${cloud(860, 520, 0.8)}${grass(940)}
<polygon points="${ptsOf([[470, 960], [610, 960], [790, 1400], [290, 1400]])}" fill="#D8BF86"/>
<g id="stA">${stumps(540, 1000, 70, 0.6)}</g>${stumps(540, 1400, 120, 0.9).replace("<g class=", '<g id="stA2" class=')}
${at(540, 660, 0.78, guy("surA", { ...SUR, m: "smile" }))}
<g id="qm">${tx(830, 1180, 300, "?", C.stamp, "middle", `transform="rotate(10 830 1180)"`)}</g>`, "#A9C8D8"));

// B1  3.5 - 7.5  Gunter c.1620
put("sB1", svg(`<rect width="1080" height="1920" fill="#D69E73"/>
<g id="yr">${board(130, 330, 820, 330, C.paper, C.kraftD)}${tape(470, 316, 140)}${tx(540, 560, 250, "c. 1620", C.ink)}</g>
<g id="gnm">${board(150, 1090, 780, 150, C.gold, C.kraftD)}${tw(540, 1190, 56, "EDMUND GUNTER · SURVEYOR", C.ink)}</g>
${at(540, 790, 0.78, guy("gunB", { ...GUN, m: "smile" }))}`, "#D69E73"));

// B2  7.5 - 10.8  the chain: 66 ft, 100 links
put("sB2", svg(`<rect width="1080" height="1920" fill="${C.kraft}"/>
<g id="b2a">${board(70, 380, 820, 130, C.paper, C.kraftD).replace('class="cut"', 'class="cut"')}</g>
${chainBar("chB", 90, 740, 860, 100)}
<g id="d66">${dim(90, 950, 690, "66 FEET", C.ink, true)}</g>
<g id="d100">${dim(90, 950, 940, "100 LINKS", C.stamp, false)}</g>`.replace(/<g id="b2a">.*?<\/g><\/g>/s, ""), C.kraft));

// C  10.8 - 15.4  land in chains; 10 chains = furlong
(() => {
  const f = [
    ["#6F9A4B", [[130, 340], [470, 330], [450, 560], [140, 580]]],
    ["#D8BF86", [[470, 330], [950, 345], [940, 520], [450, 560]]],
    ["#628C42", [[140, 580], [450, 560], [520, 790], [150, 800]]],
    ["#8FB35A", [[450, 560], [940, 520], [950, 800], [520, 790]]],
  ];
  let m = f.map(([c, p]) => `<polygon points="${ptsOf(p)}" fill="${c}" stroke="${C.paper}" stroke-width="6"/>`).join("");
  let blocks = "";
  for (let i = 0; i < 10; i++) blocks += `<g class="cb10"><rect x="${90 + i * 86}" y="930" width="82" height="100" fill="${i % 2 ? "#B98A1F" : C.gold}" stroke="${C.ink}" stroke-width="4"/>${tx(90 + i * 86 + 41, 1000, 56, i + 1, C.ink)}</g>`;
  put("sC", svg(`<rect width="1080" height="1920" fill="#E6D3A6"/>
<g id="map" class="cut">${m}</g>${chainBar("chC", 90, 840, 860, 56).replace('class="cut"', 'class="cut"')}
<g id="blk" class="cut">${blocks}</g>
<g id="fur">${dim(90, 950, 1100, "1 FURLONG", C.stamp, false)}</g>`, "#E6D3A6"));
})();

// D  15.4 - 19.2  an acre
put("sD", svg(`<rect width="1080" height="1920" fill="#C9D9A8"/>
<g class="cut"><rect id="acre" x="110" y="700" width="860" height="86" fill="#6F9A4B" stroke="${C.paper}" stroke-width="8"/></g>
${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<rect x="${110 + i * 86 + 40}" y="706" width="10" height="74" fill="#628C42"/>`).join("")}
<g id="dw">${dim(110, 970, 560, "1 FURLONG LONG", C.ink, true)}</g>
<g id="dc"><line x1="1010" y1="700" x2="1010" y2="786" stroke="${C.stamp}" stroke-width="8"/><line x1="988" y1="700" x2="1032" y2="700" stroke="${C.stamp}" stroke-width="8"/><line x1="988" y1="786" x2="1032" y2="786" stroke="${C.stamp}" stroke-width="8"/></g>
<g id="dcl">${tx(540, 920, 110, "1 CHAIN WIDE", C.stamp)}</g>
<g id="ac">${stampP("acS", "1 ACRE", 520, 170)}</g>`.replace('<g id="ac">', '<g id="ac" transform="translate(540 1130) rotate(-6)">'), "#C9D9A8"));

// E  19.2 - 22.7  one chain on the grass = 22 yards
put("sE", svg(`${grass(0, 1920)}
<g class="cut"><rect x="90" y="860" width="860" height="140" fill="#D8BF86"/></g>
${stumps(110, 970, 120, 0.8)}${stumps(930, 970, 120, 0.8)}
${chainBar("chE", 90, 700, 860, 100)}
<g id="ey">${stampP("eyS", "22 YARDS", 600, 170)}</g>`.replace('<g id="ey">', '<g id="ey" transform="translate(540 1180) rotate(-5)">'), C.pitch));

// F1  22.7 - 26.8  1744 Laws
(() => {
  let lines = "";
  for (let i = 0; i < 9; i++) lines += `<rect x="${200 + (i % 3) * 8}" y="${640 + i * 54}" width="${540 - (i % 4) * 60}" height="14" rx="6" fill="#A99F86"/>`;
  put("sF1", svg(`${brickBg()}
<g id="doc">${board(150, 330, 780, 900, C.paper, C.kraftD)}${tape(470, 316, 140)}${tw(540, 430, 54, "THE LAWS OF CRICKET", C.ink)}${lines}</g>
<g id="yr44">${stampP("y44", "1744", 400, 190)}</g>
<g id="seal"><circle r="70" fill="${C.stamp}"/><circle r="46" fill="none" stroke="#E57A72" stroke-width="6"/></g>`.replace('<g id="yr44">', '<g id="yr44" transform="translate(540 1000) rotate(-8)">').replace('<g id="seal">', '<g id="seal" transform="translate(790 1130)">'), C.brick));
})();

// F2  26.8 - 29.1  wicket to wicket
put("sF2", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${cloud(250, 480, 1)}${cloud(850, 560, 0.8)}${grass(860)}
<g class="cut"><rect x="70" y="1090" width="880" height="70" fill="#D8BF86"/></g>
${stumps(150, 1090, 190, 1.2)}${stumps(880, 1090, 190, 1.2)}
<g id="f2d">${dim(150, 880, 1280, "22 YARDS", C.stamp, true)}</g>`, "#BFD9E6"));

// G  29.1 - 33.2  every pitch on Earth
(() => {
  const pins = [[400, 560, -20], [660, 520, 25], [470, 740, 70], [720, 720, -50], [560, 900, 10], [380, 880, 40], [680, 940, -30]];
  const ps = pins.map(([x, y, r]) => `<g class="pn" transform="translate(${x} ${y}) rotate(${r})"><rect x="-34" y="-9" width="68" height="18" fill="#F2CE6B" stroke="${C.ink}" stroke-width="3"/></g>`).join("");
  put("sG", svg(`<rect width="1080" height="1920" fill="#1F5A6B"/>
<g id="globe" class="cut"><clipPath id="gcl"><circle cx="540" cy="720" r="340"/></clipPath><circle cx="540" cy="720" r="340" fill="#4A93B8"/>
<g clip-path="url(#gcl)"><path d="M300 560 Q420 440 540 560 Q480 700 400 780 Q320 700 300 560Z" fill="#6F9A4B"/><path d="M600 520 Q760 460 820 620 Q780 800 660 900 Q600 740 600 520Z" fill="#8FB35A"/><path d="M330 900 Q450 840 520 980 Q460 1040 360 1020Z" fill="#628C42"/></g>${ps}</g>
${chainBar("chG", 90, 1210, 860, 90)}`, "#1F5A6B"));
})();

// H  33.2 - 35.4  quiz night
put("sH", svg(`<rect width="1080" height="1920" fill="#D69E73"/>
<g id="qb">${board(110, 330, 860, 800, "#1F4A3A", C.kraftD)}${tape(470, 316, 140)}${tw(540, 450, 66, "★ QUIZ NIGHT ★", C.gold)}${tw(540, 590, 62, "Q: WHY IS A PITCH", C.paper)}${tw(540, 680, 62, "22 YARDS LONG?", C.paper)}</g>
<g id="qa">${stampP("qaS", "A: ONE CHAIN", 640, 170, C.gold)}</g>`.replace('<g id="qa">', '<g id="qa" transform="translate(540 930) rotate(-4)">'), "#D69E73"));
