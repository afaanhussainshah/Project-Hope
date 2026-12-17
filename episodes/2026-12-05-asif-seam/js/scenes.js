// ---------- scenes: one camera angle each ----------
// puppet placement wrapper: outer g is moved by the timeline, inner .boil jitters on twos
const place = (pid, x, y, s, inner) => `<g id="${pid}" transform="translate(${x} ${y}) scale(${s})"><g class="boil">${inner}</g></g>`;
const ASIF = { cap: P.bottle, beard: true, trim: P.bottle };

// --- worm's-eye hero (open + loop) ---
function worm(sid, pid) {
  const tower = (x0, x1, top, lean) =>
    `<g class="cut">${cardP(`${x0},1940 ${x0 + 90},1940 ${x1 + 20},${top} ${x1 - 12},${top}`, P.terraD, P.brickD)}${cardP(torn(x1 - 80, top - 120, 170, 120, 4, 34), P.paper, P.paperD)}${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${x1 - 56 + c * 40}" cy="${top - 92 + r * 34}" r="11" fill="${P.mustard}"/>`).join("")).join("")}</g>`;
  const dial = `<g id="${pid}Dial" transform="translate(800 470)"><g class="cut">${cardD("M-150 0 A150 150 0 0 1 150 0 L150 30 L-150 30Z", P.paper, P.paperD)}</g>
<path d="M-120 0 A120 120 0 0 1 -60 -104 L-30 -52 A60 60 0 0 0 -60 0Z" fill="${P.olive}"/><path d="M-60 -104 A120 120 0 0 1 60 -104 L30 -52 A60 60 0 0 0 -30 -52Z" fill="${P.mustard}"/><path d="M60 -104 A120 120 0 0 1 120 0 L60 0 A60 60 0 0 0 30 -52Z" fill="${P.terra}"/>
<g id="${pid}Needle"><rect x="-5" y="-118" width="10" height="118" rx="5" fill="${P.ink}"/></g>${brad(0, 0, 12)}${tw(0, 22, 30, "PACE", P.ink)}${tape(-150, -30, 90, -20)}</g>`;
  put(sid, svg(`${sunDisc(250, 560, 140)}${cloud(330, 420, 0.8)}${cloud(860, 760, 0.6)}${cloud(120, 900, 0.55)}
${tower(-60, 230, 360)}${tower(1050, 870, 330)}
${band(1520, 26, P.grass, P.grassD, 2)}
${place(pid, 540, 1110, 1.55, front(pid + "P", { ...ASIF, legK: 1.28, headK: 0.88, ball: true }))}
${grassTufts(1940, 26, P.olive, P.oliveD, 300)}${dial}`, P.sky));
}

function sceneRun() {
  put("s2", svg(`<g id="s2far">${sunDisc(860, 560, 110)}${band(820, 20, P.olive, P.oliveD, 3)}</g>
<g id="s2crowd"><g class="cut">${cardP(torn(-80, 690, 1300, 280, 6), P.brick, P.brickD)}</g>${crowd(730, 6, 34, [P.terra, P.mustard, P.paper, P.bottle, P.navy, P.plum, P.sky2])}</g>
<g id="s2boards">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g class="cut">${cardP(`${-80 + i * 200},950 ${110 + i * 200},950 ${110 + i * 200},1010 ${-80 + i * 200},1010`, [P.terra, P.mustard, P.bottle, P.paper][i % 4], P.ink)}</g>`).join("")}</g>
${band(1010, 6, P.grass, P.grassD, 5)}<rect x="-100" y="1130" width="1300" height="110" fill="${P.straw}"/><rect x="-100" y="1232" width="1300" height="10" fill="${P.strawD}"/>
${place("s2A", 260, 885, 0.95, side("s2P", { ...ASIF, ball: true }))}
<g id="s2fg">${grassTufts(1940, 30, P.olive, P.oliveD, 220, 2400)}</g>
${tag(540, 370, "PAKISTAN · RIGHT-ARM SEAM", 640, -2, "s2tag")}`, P.sky2));
}

function sceneRake() {
  const rays = Array.from({ length: 16 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 32 * 2, b = a + Math.PI / 16;
    return `<polygon points="540,820 ${540 + 1800 * Math.cos(a)},${820 + 1800 * Math.sin(a)} ${540 + 1800 * Math.cos(b)},${820 + 1800 * Math.sin(b)}" fill="${P.sky}"/>`;
  }).join("");
  const rake = `<g class="cut">${lim(0, 0, 26, 640, P.straw, P.strawD)}${cardP("-170,-22 170,-22 170,24 -170,24", P.steel, P.ink)}${[...Array(11)].map((_, i) => `<rect x="${-160 + i * 31}" y="22" width="13" height="80" fill="${P.steel}"/>`).join("")}</g>`;
  put("s3", svg(`${rays}${band(1210, 10, P.straw, P.strawD, 4)}
${place("s3A", 390, 950, 1.06, front("s3P", { ...ASIF }))}
<g id="s3rake" transform="translate(760 600)">${rake}</g>
${tag(760, 420, "AS A RAKE", 300, 4, "s3tag")}`, P.sky2));
}

function sceneExpress() {
  const car = (x, w, f, l, loco) => `<g class="cut">${cardP(`${x},640 ${x + w},640 ${x + w},860 ${x},860`, f, l)}${[...Array(Math.floor(w / 110))].map((_, i) => `<rect x="${x + 30 + i * 110}" y="680" width="70" height="70" rx="8" fill="${P.paper}"/>`).join("")}<circle cx="${x + 60}" cy="872" r="26" fill="${P.ink}"/><circle cx="${x + w - 60}" cy="872" r="26" fill="${P.ink}"/>${loco ? `<path d="M${x + w} 640 Q${x + w + 120} 650 ${x + w + 130} 860 L${x + w} 860Z" fill="${f}"/>` : ""}</g>`;
  put("s4", svg(`${sunDisc(200, 470, 100)}${cloud(780, 430, 0.7)}${band(900, 14, P.olive, P.oliveD, 6)}
<rect x="-100" y="892" width="1300" height="12" fill="${P.ink}"/>
<g id="s4train">${car(-1500, 420, P.mustard, P.mustardD)}${car(-1060, 420, P.mustard, P.mustardD)}${car(-620, 500, P.terra, P.terraD, true)}${tx(-370, 840, 64, "EXPRESS", P.paper)}</g>
${band(1060, 8, P.grass, P.grassD, 7)}<rect x="-100" y="1150" width="1300" height="90" fill="${P.straw}"/>
${place("s4A", 540, 900, 0.85, side("s4P", { ...ASIF }))}`, P.sky));
}

// macro hand + ball
function sceneGrip() {
  const stitches = (x) => [...Array(14)].map((_, i) => `<rect x="${x - 14}" y="${520 + i * 34}" width="28" height="8" rx="3" fill="${P.paper}" transform="rotate(${x < 540 ? 28 : -28} ${x} ${524 + i * 34})"/>`).join("");
  const finger = (cls, x, r, len) => `<g class="${cls}" transform="rotate(${r} ${x} 1080)">${lim(x, 1080 - len, 74, len * 0.52, P.skin, P.skinD)}${lim(x, 1080 - len * 0.5, 80, len * 0.56, P.skin, P.skinD)}<ellipse cx="${x}" cy="${1080 - len + 34}" rx="24" ry="30" fill="${P.sky2}"/>${brad(x, 1080 - len * 0.48, 9)}</g>`;
  put("s5", svg(`<g class="cut">${cardP(torn(-60, 300, 600, 900, 14), P.bottleD, P.ink)}</g>
<g id="s5ball"><g class="cut"><circle cx="555" cy="770" r="300" fill="${P.redD}"/><circle cx="540" cy="760" r="300" fill="${P.red}"/></g><rect x="508" y="460" width="14" height="600" fill="${P.paper}"/><rect x="558" y="460" width="14" height="600" fill="${P.paper}"/>${stitches(515)}${stitches(565)}</g>
<g id="s5hand"><g class="cut">${cardD("M250 1940 Q200 1300 330 1120 Q450 1000 640 1030 Q820 1060 860 1250 Q880 1500 800 1940Z", P.skin, P.skinD)}</g>
${finger("f1", 470, -6, 620)}${finger("f2", 618, 4, 640)}
<g class="cut">${cardD("M300 1180 Q200 1060 260 980 Q300 930 350 990 Q390 1060 380 1140Z", P.skin, P.skinD)}</g></g>`, P.bottle));
}

function seamBall(sid, k) {
  const stitch = (dx) => [...Array(11)].map((_, i) => `<rect x="${dx - 11}" y="${-215 + i * 40}" width="22" height="7" rx="3" fill="${P.paper}" transform="rotate(${dx < 0 ? 28 : -28} ${dx} ${-212 + i * 40})"/>`).join("");
  const mini = (x, y, i) => `<g class="${k}mini" transform="translate(${x} ${y})"><g>${ball(62, 90)}</g></g>`;
  put(sid, svg(`${[...Array(8)].map((_, i) => `<polygon points="540,700 ${540 + 1800 * Math.cos(i * 0.785)},${700 + 1800 * Math.sin(i * 0.785)} ${540 + 1800 * Math.cos(i * 0.785 + 0.39)},${700 + 1800 * Math.sin(i * 0.785 + 0.39)}" fill="${P.sky}"/>`).join("")}
<path d="M240 700 A300 300 0 0 1 840 700" fill="none" stroke="${P.mustard}" stroke-width="16" stroke-dasharray="4 26"/>${tw(540, 360, 44, "90°", P.terraD)}
<g id="${k}ball" transform="translate(540 700)"><g class="cut"><circle cx="12" cy="14" r="235" fill="${P.redD}"/><circle r="235" fill="${P.red}"/></g><g id="${k}seam" transform="rotate(38)"><rect x="-30" y="-232" width="12" height="464" fill="${P.paper}"/><rect x="18" y="-232" width="12" height="464" fill="${P.paper}"/>${stitch(-24)}${stitch(24)}</g></g>
<g id="${k}level" transform="translate(540 1090)"><g class="cut">${cardP("-260,-38 260,-38 260,38 -260,38", P.mustard, P.mustardD)}</g><rect x="-80" y="-22" width="160" height="44" rx="22" fill="${P.paper}"/><line x1="-26" y1="-22" x2="-26" y2="22" stroke="${P.ink}" stroke-width="4"/><line x1="26" y1="-22" x2="26" y2="22" stroke="${P.ink}" stroke-width="4"/><circle id="${k}bub" cx="-50" cy="0" r="17" fill="${P.olive}"/></g>
${mini(170, 470)}${mini(310, 380)}${mini(770, 380)}${mini(910, 470)}
${k === "s21" ? stamp("s21stamp", 540, 1090, "IT HAPPENED", 700, 104, -7) : ""}`, P.sky2));
}

function sceneLand() {
  put("s7", svg(`${cloud(220, 420, 0.7)}${cloud(860, 520, 0.5)}
<g class="cut">${cardP(torn(-80, 820, 1300, 140, 6), P.brick, P.brickD)}</g>${crowd(840, 3, 40, [P.terra, P.mustard, P.paper, P.bottle, P.plum])}
${band(960, 4, P.grass, P.grassD, 8)}
<polygon points="450,960 630,960 1240,1940 -160,1940" fill="${P.straw}"/><polygon points="455,968 625,968 630,976 450,976" fill="${P.paper}"/>
<g>${[0, 1, 2].map((i) => `<rect x="${528 + i * 10}" y="912" width="5" height="52" fill="${P.paper}"/>`).join("")}</g>
<polygon points="300,1250 780,1250 790,1268 290,1268" fill="${P.paper}"/>
<g id="s7dust">${[...Array(7)].map((_, i) => `<circle class="dst" cx="${540 + (i - 3) * 60}" cy="${1120 + (i % 2) * 20}" r="${30 + (i % 3) * 10}" fill="${P.strawD}"/>`).join("")}</g>
<g id="s7crack" opacity="0"><path d="M540 1140 L470 1190 L430 1180 M540 1140 L610 1200 L660 1196 M540 1140 L548 1230" stroke="${P.strawD}" stroke-width="8" fill="none"/></g>
<g id="s7ball" transform="translate(540 300)"><g id="s7sq">${ball(110, 90)}<g transform="rotate(90)">${[...Array(7)].map((_, i) => `<rect x="${-96 + i * 30}" y="-16" width="6" height="32" fill="${P.paperD}"/>`).join("")}</g></g></g>`, P.sky));
}

function sceneDrone() {
  const pathIn = "M560 1110 C 700 900, 680 650, 548 430", pathAw = "M540 1110 C 380 900, 380 650, 532 430";
  const dashed = (d, m, col) => `<mask id="${m}"><path class="mk" d="${d}" stroke="#fff" stroke-width="60" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></mask><path d="${d}" stroke="${col}" stroke-width="18" fill="none" stroke-dasharray="34 22" stroke-linecap="round" mask="url(#${m})"/>`;
  put("s8", svg(`${[...Array(12)].map((_, i) => `<rect x="${-100 + i * 110}" y="-100" width="55" height="2200" fill="${P.grassD}" opacity=".5"/>`).join("")}
<g class="cut">${cardP("330,180 750,180 750,1700 330,1700", P.straw, P.strawD)}</g>
<rect x="300" y="420" width="480" height="10" fill="${P.paper}"/><rect x="300" y="1130" width="480" height="10" fill="${P.paper}"/>
${[0, 1, 2].map((i) => `<circle cx="${524 + i * 16}" cy="404" r="8" fill="${P.ink}"/>`).join("")}
<g id="s8bowler" transform="translate(540 1190)"><ellipse cx="0" cy="0" rx="90" ry="44" fill="${P.paper}"/><circle cx="0" cy="-6" r="38" fill="${P.bottle}"/><rect x="60" y="-110" width="30" height="110" rx="15" fill="${P.paper}" transform="rotate(10 75 0)"/></g>
<g id="s8in">${dashed(pathIn, "m8a", P.terra)}</g><g id="s8aw">${dashed(pathAw, "m8b", P.bottle)}</g>
<g id="s8q" transform="translate(540 820)"><g class="cut">${cardP(torn(-90, -110, 180, 200, 8, 40), P.paper, P.paperD)}</g>${tx(0, 60, 170, "?", P.terra)}</g>
${tag(820, 760, "IN", 150, 4, "s8tIn")}${tag(250, 760, "AWAY", 220, -4, "s8tAw")}`, P.grass));
}

function sceneSplit() {
  const panel = (x, k, lab) => `<clipPath id="${k}c"><rect x="${x}" y="300" width="455" height="920"/></clipPath>
<g class="cut">${cardP(torn(x - 6, 294, 467, 932, 8), P.paper, P.paperD)}</g>
<g clip-path="url(#${k}c)"><rect x="${x}" y="300" width="455" height="920" fill="${P.sky}"/>${sunDisc(x + 360, 470, 70)}${band(1040, 6, P.grass, P.grassD, k === "L" ? 2 : 9).replace("M-80", `M${x - 80}`)}
${place("s9" + k, x + 200, 920, 0.74, side("s9P" + k, { ...ASIF, ball: true }))}</g>${tag(x + 228, 380, lab, 180, -3)}`;
  put("s9", svg(`${panel(70, "L", "IN")}${panel(555, "R", "AWAY")}`, P.mustard));
}

function scenePOV() {
  put("s10", svg(`${cloud(200, 400, 0.6)}${cloud(900, 480, 0.5)}
<g class="cut">${cardP(torn(-80, 640, 1300, 190, 6), P.brick, P.brickD)}</g>${crowd(660, 5, 40, [P.terra, P.mustard, P.paper, P.bottle, P.plum])}
<g class="cut">${cardP(torn(390, 600, 300, 230, 5), P.paper, P.paperD)}</g>
${band(830, 3, P.grass, P.grassD, 4)}
<polygon points="470,840 610,840 1060,1940 20,1940" fill="${P.straw}"/>
${[0, 1, 2].map((i) => `<rect x="${530 + i * 9}" y="800" width="5" height="46" fill="${P.paper}"/>`).join("")}
${place("s10A", 540, 760, 0.3, front("s10P", { ...ASIF, ball: true }))}
<g id="s10qs">${[[700, 520], [860, 450], [560, 430]].map(([x, y], i) => `<g class="s10q" transform="translate(${x} ${y})"><g class="cut">${cardP(torn(-55, -80, 110, 130, 6, 30), P.paper, P.paperD)}</g>${tx(0, 30, 100, "?", P.terra)}</g>`).join("")}</g>
<g id="s10helm"><g class="cut">${cardD("M-120 1940 Q-140 1260 220 1140 Q520 1090 600 1420 L640 1940Z", P.navy, P.navyD, -6, 8)}</g><path d="M180 1180 Q420 1130 560 1330" stroke="${P.navyD}" stroke-width="22" fill="none"/>
<g class="cut">${cardD("M600 1940 Q700 1700 980 1660 Q1160 1650 1200 1940Z", P.paper, P.paperD)}</g></g>`, P.sky));
}

function sceneStumps() {
  const stump = (id, x) => `<g id="${id}"><g class="cut">${lim(x, 780, 76, 1300, P.paper, P.paperD)}</g></g>`;
  put("s11", svg(`${sunDisc(820, 560, 90)}${band(900, 8, P.grass, P.grassD, 5)}<polygon points="470,900 610,900 760,1940 320,1940" fill="${P.straw}"/>
${place("s11A", 540, 850, 0.36, front("s11P", { ...ASIF }))}
${stump("st1", 380)}${stump("st2", 540)}${stump("st3", 700)}
<g id="bl1"><g class="cut">${lim(460, 756, 150, 30, P.mustard, P.mustardD).replace(/rx="75"/g, 'rx="14"')}</g></g><g id="bl2"><g class="cut">${lim(620, 756, 150, 30, P.mustard, P.mustardD).replace(/rx="75"/g, 'rx="14"')}</g></g>
<g id="s11cnt" transform="translate(540 450)"><g class="cut">${cardP(torn(-230, -130, 460, 200, 8), P.bottleD, P.ink)}</g>${tx(0, 40, 160, "0", P.paper, "middle", 'id="cntT"')}${tw(0, 110, 34, "TEST WICKETS", P.ink)}</g>`, P.sky2));
}

function sceneBoard() {
  const tile = (x, y, v, id) => `<g id="${id}" transform="translate(${x} ${y})"><g class="cut">${cardP("-70,-90 70,-90 70,90 -70,90", P.paper, P.paperD)}</g><rect x="-70" y="-2" width="140" height="4" fill="${P.paperD}"/>${tx(0, 50, 140, v, P.ink)}</g>`;
  put("s12", svg(`${[...Array(10)].map((_, i) => `<rect x="${-100 + i * 130}" y="-100" width="65" height="2200" fill="${P.oliveD}" opacity=".35"/>`).join("")}
<g class="cut">${cardP(torn(110, 300, 860, 520, 8), P.bottleD, P.ink)}</g>
${tw(290, 400, 46, "TESTS", P.paper)}${tw(760, 400, 46, "WICKETS", P.paper)}
${tile(220, 560, "2", "tl1")}${tile(370, 560, "3", "tl2")}${tile(610, 560, "1", "tl3")}${tile(760, 560, "0", "tl4")}${tile(910, 560, "6", "tl5")}
${band(1150, 6, P.oliveD, P.bottleD, 3)}
${place("s12A", 540, 990, 0.62, front("s12P", { ...ASIF }))}`, P.olive));
}

function scenePodium() {
  const box = (x0, x1, top, n, name) => `<g class="cut">${cardP(`${x0},${top} ${x1},${top} ${x1 + 40},${top - 40} ${x0 + 40},${top - 40}`, P.paper, P.paperD, 0, 0)}${cardP(`${x0},${top} ${x1},${top} ${x1},1240 ${x0},1240`, P.terra, P.terraD)}${cardP(`${x1},${top} ${x1 + 40},${top - 40} ${x1 + 40},1200 ${x1},1240`, P.terraD, P.brickD, 0, 0)}</g>${tx((x0 + x1) / 2, top + 150, 130, n, P.paper)}${tw((x0 + x1) / 2, top + 210, 36, name, P.paper)}`;
  put("s13", svg(`${[...Array(12)].map((_, i) => `<polygon points="540,1000 ${540 + 2000 * Math.cos(i * 0.5236)},${1000 + 2000 * Math.sin(i * 0.5236)} ${540 + 2000 * Math.cos(i * 0.5236 + 0.26)},${1000 + 2000 * Math.sin(i * 0.5236 + 0.26)}" fill="${P.sky2}"/>`).join("")}
${box(100, 380, 1010, "2", "ASIF")}${box(400, 680, 920, "1", "STEYN")}${box(700, 940, 1090, "3", "")}
${place("s13B", 540, 920 - 278 * 0.6, 0.6, front("s13S", { cap: P.proteaG, capD: P.bottleD, trim: P.proteaG, skin: "#E2B48A", hair: "#6B4A2B" }))}
${place("s13A", 240, 1010 - 278 * 0.6, 0.6, front("s13P", { ...ASIF }))}
${tag(540, 360, "TEST RANKINGS · 2010", 560, -2, "s13tag")}`, P.sky));
}

function sceneAB() {
  put("s14", svg(`${cloud(780, 400, 0.6)}<g class="cut">${cardP(torn(-80, 560, 1300, 150, 6), P.brick, P.brickD)}</g>${crowd(580, 4, 40, [P.terra, P.mustard, P.paper, P.bottle, P.plum])}
<g class="cut">${cardP(torn(640, 520, 240, 190, 5), P.paper, P.paperD)}</g>
${band(710, 3, P.grass, P.grassD, 6)}<polygon points="700,712 820,712 1240,1940 180,1940" fill="${P.straw}"/>
${place("s14A", 760, 680, 0.26, front("s14P", { ...ASIF, ball: true }))}
${place("s14B", 330, 1180, 1.55, front("s14AB", { back: true, helmet: P.proteaG, helmetD: P.bottleD, bat: true, trim: P.proteaG }))}
${tag(740, 380, "AB DE VILLIERS", 420, 3, "s14tag")}`, P.sky2));
}

function sceneAmla() {
  put("s15", svg(`${sunDisc(820, 520, 150)}${cloud(250, 470, 0.7)}
<g class="cut">${cardP("990,1940 1080,1940 900,330 870,330", P.terraD, P.brickD)}${cardP(torn(800, 220, 170, 120, 4, 34), P.paper, P.paperD)}</g>
${band(1500, 20, P.grass, P.grassD, 4)}
${place("s15A", 540, 1100, 1.32, front("s15P", { bigBeard: true, trim: P.proteaG, legK: 1.22, headK: 0.92, bat: true, hair: "#1E1510" }))}
${grassTufts(1940, 24, P.olive, P.oliveD, 260)}
${tag(300, 380, "HASHIM AMLA", 380, -3, "s15tag")}`, P.sky));
}

function sceneJimmy() {
  const net = [...Array(14)].map((_, i) => `<line x1="${-60 + i * 90}" y1="-100" x2="${-60 + i * 90}" y2="2100" stroke="${P.paperD}" stroke-width="3"/><line x1="-100" y1="${200 + i * 90}" x2="1200" y2="${200 + i * 90}" stroke="${P.paperD}" stroke-width="3"/>`).join("");
  put("s16", svg(`${net}${band(1200, 6, P.grass, P.grassD, 3)}
<g class="cut">${cardP(torn(560, 400, 430, 540, 8), P.bottleD, P.ink)}</g>
<g id="s16draw"><g class="dr" transform="translate(775 600)"><circle r="110" fill="none" stroke="${P.paper}" stroke-width="8"/><line x1="0" y1="-110" x2="0" y2="110" stroke="${P.paper}" stroke-width="8" stroke-dasharray="14 10"/></g>
<g class="dr">${tw(775, 800, 52, "UPRIGHT!", P.paper)}</g><g class="dr"><path d="M640 860 Q775 900 910 860" stroke="${P.mustard}" stroke-width="8" fill="none"/></g></g>
${place("s16A", 320, 960, 1.0, front("s16P", { cap: P.navy, capD: P.navyD, trim: P.navy, skin: "#E2B48A", hair: "#3A2A1E" }))}
<g id="s16book" transform="translate(410 1000)"><g class="cut">${cardP("-70,-60 70,-60 70,60 -70,60", P.paper, P.paperD)}</g>${[0, 1, 2].map((i) => `<rect x="-50" y="${-30 + i * 24}" width="${100 - i * 20}" height="6" fill="${P.navy}"/>`).join("")}</g>
${tag(320, 380, "JAMES ANDERSON", 440, -2, "s16tag")}`, P.mustard));
}

function sceneLords() {
  const win = (x, y) => `<path d="M${x} ${y + 70} L${x} ${y + 20} Q${x + 20} ${y} ${x + 40} ${y + 20} L${x + 40} ${y + 70}Z" fill="${P.paper}" opacity=".9"/>`;
  const tower = (x) => `${cardP(`${x},560 ${x + 170},560 ${x + 170},1080 ${x},1080`, P.brick, P.brickD)}${cardD(`M${x - 10} 566 Q${x + 85} 440 ${x + 180} 566Z`, P.plum, P.plumD)}`;
  put("s17", svg(`<g id="s17tilt" transform="rotate(-9 540 900)">${cloud(250, 420, 0.8, P.duskL, P.dusk)}${cloud(850, 520, 0.6, P.duskL, P.dusk)}
<g class="cut">${cardP("150,700 930,700 930,1080 150,1080", P.brick, P.brickD)}${tower(60)}${tower(850)}${cardP("140,690 940,690 940,720 140,720", P.paper, P.paperD)}</g>
${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => win(250 + i * 60, 760)).join("")}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => win(250 + i * 60, 900)).join("")}
${band(1080, 6, P.oliveD, P.bottleD, 2)}<rect x="-200" y="1160" width="1500" height="100" fill="${P.strawD}"/>
${place("s17A", 260, 960, 0.6, side("s17P", { ...ASIF, ball: true }))}</g>
${tag(540, 380, "LORD'S · AUGUST 2010", 560, -3, "s17tag")}`, P.dusk));
}

function sceneCrease() {
  const notes = [...Array(9)].map((_, i) => `<g class="note" transform="translate(${120 + i * 105} -200)"><g class="cut">${cardP("-60,-34 60,-34 60,34 -60,34", P.olive, P.oliveD, 3, 4)}</g><rect x="-48" y="-24" width="96" height="48" fill="none" stroke="${P.paper}" stroke-width="4"/>${tx(0, 18, 46, "£", P.paper)}</g>`).join("");
  put("s18", svg(`<g transform="rotate(-6 540 900)"><g class="cut">${cardP(torn(-200, 480, 1500, 140, 6), P.plum, P.plumD)}</g>${crowd(500, 3, 40, [P.duskL, P.dusk, P.plumD, P.paperD])}
${band(620, 4, P.oliveD, P.bottleD, 3)}<rect x="-300" y="700" width="1700" height="1500" fill="${P.straw}"/>
<g class="cut">${cardP(torn(-200, 1050, 1500, 30, 6, 60), P.paper, P.paperD)}</g>
<g id="s18dust">${[...Array(6)].map((_, i) => `<circle class="dst" cx="${400 + i * 55}" cy="${990 + (i % 2) * 14}" r="${26 + (i % 3) * 8}" fill="${P.strawD}"/>`).join("")}</g>
<g id="s18boot" transform="translate(540 870)"><g class="cut">${cardD("M-90 120 Q-110 -40 -60 -160 Q0 -240 60 -160 Q110 -40 90 120 Q0 160 -90 120Z", P.paper, P.paperD)}</g>
${[0, 1, 2, 3].map((i) => `<rect x="-40" y="${-100 + i * 36}" width="80" height="8" rx="4" fill="${P.ink}"/>`).join("")}<path d="M-92 110 Q0 150 92 110" stroke="${P.ink}" stroke-width="12" fill="none"/></g></g>
${stamp("s18stamp", 540, 360, "NO BALL", 520, 110, -8)}
<g id="s18notes">${notes}</g>`, P.dusk));
}

function sceneJail() {
  const bars = [...Array(8)].map((_, i) => `<g class="bar"><g class="cut">${lim(120 + i * 120, 240, 40, 1100, P.night, "#1B1826")}</g></g>`).join("");
  put("s19", svg(`${cloud(250, 460, 0.7, P.dusk, P.plumD)}${band(1180, 6, P.plumD, "#2E1E29", 2)}
${place("s19A", 540, 950, 1.0, front("s19P", { ...ASIF, brow: -12 }))}
<g id="s19bars">${bars}<g class="cut">${cardP("60,260 1020,260 1020,300 60,300", P.night, "#1B1826")}${cardP("60,1220 1020,1220 1020,1250 60,1250", P.night, "#1B1826")}</g></g>
${stamp("s19stamp", 540, 430, "7-YEAR BAN", 640, 104, -8)}`, P.plum));
}

function sceneWalk() {
  const stars = [...Array(30)].map(() => `<circle cx="${(rnd() * 1080).toFixed(0)}" cy="${(260 + rnd() * 400).toFixed(0)}" r="${3 + rnd() * 4}" fill="${P.cloud}"/>`).join("");
  put("s20", svg(`${stars}<g class="cut"><path d="M860 440 A80 80 0 1 1 780 360 A60 60 0 1 0 860 440Z" fill="${P.cloud}"/></g>
<g class="cut">${cardP("200,700 880,700 880,920 200,920", P.nightL, "#1B1826")}${cardP("140,620 300,620 300,920 140,920", P.nightL, "#1B1826")}${cardP("780,620 940,620 940,920 780,920", P.nightL, "#1B1826")}</g>
${[...Array(9)].map((_, i) => `<rect x="${250 + i * 66}" y="760" width="30" height="40" fill="${P.mustard}"/>`).join("")}
${band(920, 4, P.bottleD, "#16241B", 3)}<polygon points="470,920 610,920 980,1940 100,1940" fill="${P.strawD}"/>
${place("s20A", 540, 980, 0.72, front("s20P", { ...ASIF, back: true }))}
<g id="s20ball" transform="translate(540 1170)">${ball(56, 90)}</g>
${tag(540, 380, "LAST TEST · AGED 27", 520, -2, "s20tag")}`, P.night));
}

function buildScenes() {
  worm("s1", "s1A"); sceneRun(); sceneRake(); sceneExpress(); sceneGrip(); seamBall("s6", "s6"); sceneLand(); sceneDrone();
  sceneSplit(); scenePOV(); sceneStumps(); sceneBoard(); scenePodium(); sceneAB(); sceneAmla(); sceneJimmy();
  sceneLords(); sceneCrease(); sceneJail(); sceneWalk(); seamBall("s21", "s21"); worm("s22", "s22A");
}
buildScenes();
