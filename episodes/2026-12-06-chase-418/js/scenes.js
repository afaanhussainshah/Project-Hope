// ---------- cast ----------
const WI = { cap: "#7B1E3A", band: "#5A1228", btn: C.gold, shirt: "#7B1E3A", collar: C.gold, skin: "#B27A4F", sk2: "#9C6641", hair: "#1B1B1B", stubble: 1 };
const AUS = { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.gold, collar: "#174D3A", hair: "#B0804C", stubble: 1 };
const IND = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B", stubble: 1 };
const SAF = { cap: C.saf, band: C.gold, btn: C.gold, shirt: C.saf, collar: C.gold, skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B" };
const BAT = { cap: C.navy, band: "#101A24", btn: C.kraft, shirt: C.paper, hair: "#6A4A2A" };
const hero = (id, o, m) => at(540, 1010, 0.7, guy(id, { ...o, m }));
const tagTop = (str, y = 300) => `<g class="cut">${board(190, y, 700, 96, C.paper, C.kraftD)}</g>${tx(540, y + 70, 60, str, C.ink)}`;
const asOf = (x = 540, y = 400) => `<g id="asof">${board(x - 250, y, 500, 70, C.gold, C.kraftD)}${tw(x, y + 50, 38, "AS OF DEC 2026", C.ink)}</g>`;
const stadium = (c) => `<rect width="1080" height="1920" fill="${c}"/>${rays("rays", 540, 700, 24, "rgba(255,255,255,.14)")}`;

// A 0-3.5  150 years
put("sA", svg(`${stadium(C.sky)}${cloud(180, 420, 1)}${cloud(900, 560, 0.8)}
<g id="yr1">${board(110, 560, 380, 330, C.kraft2)}${tape(240, 546, 120)}${tx(300, 740, 130, "1877", C.ink)}${tw(300, 830, 38, "FIRST TEST", C.ink)}</g>
<g id="yr2">${board(590, 560, 380, 330, C.kraft2)}${tape(720, 546, 120)}${tx(780, 740, 130, "2026", C.ink)}${tw(780, 830, 38, "TODAY", C.ink)}</g>
<g id="arrow"><polygon points="490,700 560,700 560,670 620,725 560,780 560,750 490,750" fill="${C.stamp}" class="cut"/></g>
<g id="big150">${board(190, 960, 700, 200, C.paper)}${tx(540, 1110, 150, "~150 YEARS", C.ink)}</g>
<g id="serTag">${tagTop("STAT WARS")}</g>`, C.sky));

// B 3.5-7.1  418
put("sB", svg(`${stadium("#2B3340")}
<g id="sbd">${board(100, 520, 880, 560, C.navy, "#101A24")}${tw(540, 610, 44, "HIGHEST SUCCESSFUL TEST CHASE", C.gold)}${tx(540, 900, 330, "418", C.paper)}${tw(540, 1010, 44, "WEST INDIES v AUSTRALIA", "#9FB4C4")}</g>
<g id="rec">${stampP("recS", "STILL THE RECORD", 640, 150)}</g>
${asOf(540, 400).replace('id="asof"', 'id="asof"')}`.replace('<g id="rec">', '<g id="rec" transform="translate(540 1170) rotate(-6)">'), "#2B3340"));

// C 7.1-10.8  WI did it
put("sC", svg(`${stadium("#E7C97A")}${cloud(180, 420, 1, "#F6F1E4")}
<g id="antT">${board(110, 330, 860, 250, C.paper)}${tx(540, 450, 120, "ANTIGUA 2003", C.ink)}${tw(540, 530, 44, "SIR VIV RICHARDS STADIUM", C.stamp)}</g>
<g id="wiS">${board(250, 640, 580, 140, "#7B1E3A", "#5A1228")}${tx(540, 750, 110, "WI  418/7", C.gold)}</g>
${hero("wiC", WI, "grin")}`, "#E7C97A"));

// D 10.8-12.4  v Australia
put("sD", svg(`${stadium("#C9D6A8")}${cloud(900, 420, 1, "#F6F1E4")}
<g id="vsT">${board(150, 420, 780, 260, "#174D3A", "#0F3B2C")}${tx(540, 560, 110, "v AUSTRALIA", C.gold)}${tw(540, 640, 42, "TARGET: 418", C.paper)}</g>
${hero("ausD", AUS, "frown")}`, "#C9D6A8"));

// E 12.4-16.2  only four teams
put("sE", svg(`${stadium(C.sky2)}${cloud(160, 400, 0.9)}${cloud(930, 480, 0.8)}
<g id="four">${board(260, 340, 560, 520, C.kraft2)}${tape(440, 326, 200)}${tx(540, 700, 440, "4", C.ink)}</g>
<g id="fourL">${board(110, 890, 860, 140, C.paper)}${tx(540, 1000, 80, "TEAMS HAVE CHASED 400+", C.ink)}</g>
<g id="mini">${[0, 1, 2, 3].map((i) => `<g class="cut mc"><circle cx="${195 + i * 230}" cy="1130" r="62" fill="${[ "#174D3A", C.blue, "#7B1E3A", C.saf][i]}"/><path d="M${165 + i * 230} 1130 l22 24 l42 -48" stroke="${C.paper}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")}</g>
${asOf(540, 1190).replace("1190", "1190")}`, C.sky2));

// F1-F4  the four chases
const chase = (id, bg, o, team, yr, score, venue, m) =>
  put(id, svg(`${stadium(bg)}
<g id="${id}b">${board(110, 330, 860, 440, o.cap, o.band)}${tx(540, 470, 100, team + " " + yr, C.paper)}${tx(540, 650, 170, score, C.gold)}${tw(540, 730, 40, venue, C.paper)}</g>
${hero(id + "g", o, m)}`, bg));
chase("sF1", "#E9D9A0", AUS, "AUSTRALIA", "1948", "404/3", "v ENGLAND, HEADINGLEY", "grin");
chase("sF2", "#B9CFE6", IND, "INDIA", "1976", "406/4", "v WEST INDIES, PORT OF SPAIN", "smile");
chase("sF3", "#E7C97A", WI, "WEST INDIES", "2003", "418/7", "v AUSTRALIA, ANTIGUA", "grin");
chase("sF4", "#CFE3C4", SAF, "SOUTH AFRICA", "2008", "414/4", "v AUSTRALIA, PERTH", "grin");

// G 25-26.5  why so rare
put("sG", svg(`${stadium("#BFC7D1")}
<g id="qm">${board(260, 340, 560, 520, C.paper)}${tx(540, 760, 460, "?", C.stamp)}</g>
${hero("batG", BAT, "wobble")}`, "#BFC7D1"));

// H 26.5-28.9  worn pitch with cracks
put("sH", svg(`${stadium("#9DB88A")}
<g id="pitchH"><g class="cut"><polygon points="${torn(250, 330, 580, 880, 10, 60)}" fill="#D9BF86"/></g>
<rect x="250" y="380" width="580" height="10" fill="${C.paper}"/><rect x="250" y="1160" width="580" height="10" fill="${C.paper}"/>
<g id="cracks" stroke="${C.ink}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M330 520 L400 600 L370 680 L450 760"/><path d="M640 450 L590 560 L660 640 L610 760 L690 860"/><path d="M420 900 L500 980 L470 1060 L560 1120"/><path d="M400 600 L480 590"/><path d="M660 640 L740 660"/></g></g>`, "#9DB88A"));

// I 28.9-31.1  rough for spinners
put("sI", svg(`${stadium("#9DB88A")}
<g id="pitchI"><g class="cut"><polygon points="${torn(250, 330, 580, 880, 10, 60)}" fill="#D9BF86"/></g>
<rect x="250" y="380" width="580" height="10" fill="${C.paper}"/>
<g id="rough">${dirtPile("dp", 1.5).replace('transform="scale(1.5)"', 'transform="translate(540 800) scale(1.9)"')}</g>
<g id="arc"><path id="arcP" d="M540 380 Q560 700 480 800 Q380 900 250 1090" stroke="${C.stamp}" stroke-width="10" fill="none" stroke-dasharray="26 18"/></g>
<g id="spBall">${ballP("spb", 52)}</g></g>`, "#9DB88A"));

// J 31.1-34.3  scoreboard staring
put("sJ", svg(`${stadium("#4A5566")}
<g id="stBoard">${board(120, 330, 840, 560, C.navy, "#101A24")}
<g transform="translate(540 520)">${[-130, 130].map((x) => `<g class="ce"><circle cx="${x}" cy="0" r="80" fill="#fff" stroke="${C.ink}" stroke-width="8"/><circle class="cp" cx="${x}" cy="30" r="34" fill="${C.ink}"/></g>`).join("")}</g>
${tx(540, 790, 130, "TARGET 418", C.gold)}</g>
${at(540, 1130, 0.6, guy("batJ", { ...BAT, m: "o" }))}`, "#4A5566"));

// K 34.3-37.8  hardest job
put("sK", svg(`${stadium("#E7C97A")}
<g id="inn">${board(120, 340, 840, 380, C.kraft2)}${tape(440, 326, 200)}${tw(540, 440, 54, "TEST CRICKET", C.ink)}${tx(540, 640, 190, "4TH INNINGS", C.ink)}</g>
<g id="hard">${stampP("hardS", "HARDEST JOB", 700, 170)}</g>
${hero("batK", BAT, "flat")}`.replace('<g id="hard">', '<g id="hard" transform="translate(540 790) rotate(-7)">'), "#E7C97A"));

// L 37.8-40.2  which team
put("sL", svg(`${stadium(C.sky)}${cloud(170, 430, 1)}${cloud(920, 520, 0.9)}
<g id="nxt">${board(190, 340, 700, 440, C.navy, "#101A24")}${tx(540, 590, 300, "418", C.paper)}${tw(540, 700, 44, "WHO BREAKS IT?", C.gold)}</g>
${asOf(540, 262)}
${hero("batL", WI, "smirk")}`, C.sky));
