// ---------- jointed split-pin puppets ----------
// Every limb is its own card with a darker lip; every joint is a brass brad.
// side(): profile, facing right, hip at (0,0), feet ~+272, head top ~-340.
// front(): front or back view, same scale.
const brad = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#B8862E"/><circle cx="${x - 2}" cy="${y - 2}" r="${r * 0.38}" fill="#F0CF7A"/>`;
const lim = (x, y, w, h, f, l) =>
  `<rect x="${x - w / 2 + 4}" y="${y + 5}" width="${w}" height="${h}" rx="${w / 2}" fill="${l}"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="${f}"/>`;

function headSide(o) {
  const sk = o.skin || P.skin, skD = o.skinD || P.skinD, hair = o.hair || P.hair;
  let top = "";
  if (o.cap) top = cardD("M-48 -292 Q-44 -344 8 -342 Q58 -340 60 -298Z", o.cap, o.capD || P.bottleD, 3, 4) + cardP("50,-304 102,-298 98,-287 50,-292", o.cap, o.capD || P.bottleD, 2, 4);
  else if (o.helmet) top = cardD("M-56 -270 Q-58 -352 6 -352 Q66 -350 66 -290 L66 -276 L-56 -262Z", o.helmet, o.helmetD || P.navyD, 3, 4) + `<path d="M58 -282 L80 -280 L80 -236 L58 -238 M58 -266 L80 -264 M58 -250 L80 -248" stroke="${P.steel}" stroke-width="6" fill="none"/>`;
  else top = `<path d="M-46 -288 Q-44 -338 10 -336 Q58 -334 60 -300 L40 -306 Q10 -318 -22 -302 L-30 -262 Q-46 -262 -46 -288Z" fill="${hair}"/>`;
  return `<g class="hd">
${lim(0, -240, 30, 44, skD, skD)}
<g class="cut">${cardD("M-40 -275 Q-40 -330 8 -330 Q58 -330 58 -282 Q58 -258 68 -262 L72 -258 Q60 -246 56 -238 Q46 -220 10 -220 Q-40 -222 -40 -275Z", sk, skD, 3, 4)}</g>
<circle cx="-6" cy="-272" r="11" fill="${skD}"/>
${o.beard ? `<path d="M-32 -258 Q-24 -220 14 -219 Q46 -222 56 -244 Q40 -236 22 -238 Q-6 -238 -32 -258Z" fill="${hair}"/>` : ""}
${o.bigBeard ? `<path d="M-36 -266 Q-36 -196 12 -194 Q58 -198 60 -250 Q42 -236 22 -238 Q-8 -238 -36 -266Z" fill="${hair}"/>` : ""}
<circle cx="34" cy="-284" r="6" fill="${P.ink}"/><rect x="22" y="-302" width="28" height="6" rx="3" fill="${hair}"/>
<rect x="38" y="-247" width="16" height="4" rx="2" fill="${P.ink}" opacity=".7"/>
${top}
</g>`;
}
function armSide(cls, sleeve, sk, held = "") {
  return `<g class="${cls}">${lim(0, -204, 40, 132, sleeve, P.paperD)}
<g class="fo">${lim(0, -88, 32, 114, sk, P.skinD)}<g class="hand"><circle cx="2" cy="34" r="21" fill="${sk}"/>${held}</g>${brad(0, -80)}</g>${brad(0, -190)}</g>`;
}
function legSide(cls, pant, pantD) {
  return `<g class="${cls}">${lim(0, -8, 46, 146, pant, pantD)}
<g class="sh">${lim(0, 122, 40, 136, pant, pantD)}<g class="cut">${cardD("M-24 240 L34 240 Q66 246 66 266 L-24 266Z", P.paper, P.paperD, 3, 4)}</g><rect x="-24" y="264" width="90" height="8" rx="3" fill="${P.ink}"/>${brad(0, 130)}</g>${brad(0, 2)}</g>`;
}
// o: {skin, shirt, trim, pants, cap, helmet, beard, ball}
function side(id, o = {}) {
  const sh = o.shirt || P.paper, tr = o.trim || P.bottle, pa = o.pants || P.paper, paD = o.pantsD || P.paperD;
  const shB = o.shirtB || P.paperD, skB = P.skinD;
  const held = o.ball ? `<g transform="translate(6 50)">${ball(17, 90)}</g>` : o.bat ? `<g transform="translate(0 30) rotate(${o.batR || 0})">${lim(0, -10, 16, 70, P.ink, P.ink)}${lim(0, 50, 46, 210, P.straw, P.strawD)}</g>` : "";
  return `<g id="${id}" class="pup">
${legSide("lB", P.paperD, P.strawD)}
${legSide("lF", pa, paD)}
<g class="up">
${armSide("aB", shB, skB)}
<g class="cut">${cardD("M-42 12 L44 12 L54 -150 Q50 -208 2 -212 Q-50 -208 -54 -150Z", sh, P.paperD, 4, 6)}</g>
<path d="M16 -211 L32 -180 L44 -206Z" fill="${tr}"/><rect x="-44" y="-6" width="90" height="16" fill="${tr}"/>
${headSide(o)}
${armSide("aF", sh, o.skin || P.skin, held)}
</g></g>`;
}

function headFront(o) {
  const sk = o.skin || P.skin, skD = o.skinD || P.skinD, hair = o.hair || P.hair;
  let top = "", face = "";
  if (!o.back) {
    face = `<circle cx="-20" cy="-288" r="6" fill="${P.ink}"/><circle cx="20" cy="-288" r="6" fill="${P.ink}"/>
<rect x="-34" y="-306" width="26" height="6" rx="3" fill="${hair}" transform="rotate(${o.brow || 0} -21 -303)"/><rect x="8" y="-306" width="26" height="6" rx="3" fill="${hair}" transform="rotate(${-(o.brow || 0)} 21 -303)"/>
<path d="M-4 -280 Q-8 -262 6 -262" stroke="${skD}" stroke-width="6" fill="none" stroke-linecap="round"/>
${o.beard ? `<path d="M-50 -280 Q-50 -224 0 -222 Q50 -224 50 -280 Q40 -244 0 -244 Q-40 -244 -50 -280Z" fill="${hair}"/>` : ""}
${o.bigBeard ? `<path d="M-52 -286 Q-56 -186 0 -184 Q56 -186 52 -286 Q44 -246 0 -246 Q-44 -246 -52 -286Z" fill="${hair}"/>` : ""}
<g class="mouth"><rect x="-14" y="-246" width="28" height="5" rx="2.5" fill="${P.ink}" opacity=".75"/></g>`;
  }
  if (o.cap) top = cardD("M-58 -300 Q-56 -350 0 -352 Q56 -350 58 -300Z", o.cap, o.capD || P.bottleD, 3, 4) + (o.back ? "" : `<ellipse cx="0" cy="-300" rx="64" ry="12" fill="${o.capD || P.bottleD}"/>`);
  else if (o.helmet) top = cardD("M-64 -276 Q-66 -360 0 -362 Q66 -360 64 -276Z", o.helmet, o.helmetD || P.navyD, 3, 4) + (o.back ? cardD("M-62 -232 Q-70 -362 0 -362 Q70 -362 62 -232 Q0 -214 -62 -232Z", o.helmet, o.helmetD || P.navyD, 3, 4) + `<rect x="-50" y="-262" width="100" height="14" rx="6" fill="${o.helmetD || P.navyD}"/>` : `<path d="M-48 -266 H48 M-48 -250 H48 M-48 -234 H48 M-20 -270 V-228 M20 -270 V-228" stroke="${P.steel}" stroke-width="6" fill="none"/>`);
  else top = o.back ? `<path d="M-54 -276 Q-56 -342 0 -342 Q56 -342 54 -276 Q30 -262 0 -262 Q-30 -262 -54 -276Z" fill="${hair}"/>` : `<path d="M-54 -290 Q-54 -344 0 -344 Q54 -344 54 -290 L40 -312 Q0 -326 -40 -312Z" fill="${hair}"/>`;
  return `<g class="hd">${lim(0, -244, 34, 46, skD, skD)}
<circle cx="-52" cy="-280" r="12" fill="${skD}"/><circle cx="52" cy="-280" r="12" fill="${skD}"/>
<g class="cut">${cardD("M-52 -286 Q-52 -340 0 -340 Q52 -340 52 -286 Q52 -226 0 -222 Q-52 -226 -52 -286Z", o.back ? (o.helmet || hair) : sk, o.back ? (o.helmetD || P.ink) : skD, 3, 4)}</g>
${face}${top}</g>`;
}
function armFront(cls, x, sleeve, sk, held = "") {
  return `<g class="${cls}">${lim(x, -200, 40, 128, sleeve, P.paperD)}
<g class="fo">${lim(x, -86, 33, 116, sk, P.skinD)}<g class="hand"><circle cx="${x}" cy="${34}" r="21" fill="${sk}"/>${held}</g>${brad(x, -78)}</g>${brad(x, -188)}</g>`;
}
function legFront(cls, x, pant, pantD) {
  return `<g class="${cls}">${lim(x, -8, 52, 148, pant, pantD)}
<g class="sh">${lim(x, 122, 46, 136, pant, pantD)}<g class="cut">${cardD(`M${x - 30} 246 L${x + 30} 246 Q${x + 36} 272 ${x + 30} 274 L${x - 30} 274 Q${x - 36} 272 ${x - 30} 246Z`, P.paper, P.paperD, 3, 4)}</g>${brad(x, 130)}</g>${brad(x, 2)}</g>`;
}
// o: {back, skin, shirt, trim, pants, cap, helmet, beard, bigBeard, legK, headK, ball, bat}
function front(id, o = {}) {
  const sh = o.shirt || P.paper, tr = o.trim || P.bottle, pa = o.pants || P.paper, paD = o.pantsD || P.paperD, sk = o.skin || P.skin;
  const lk = o.legK || 1, hk = o.headK || 1;
  const heldR = o.ball ? `<g transform="translate(84 52)">${ball(17, 90)}</g>` : "";
  const bat = o.bat ? `<g class="bat" transform="translate(0 40)">${lim(0, -30, 18, 80, P.ink, P.ink)}${lim(0, 40, 58, 230, P.straw, P.strawD)}</g>` : "";
  return `<g id="${id}" class="pup">
<g transform="scale(${lk})">${legFront("lL", -36, pa, paD)}${legFront("lR", 36, pa, paD)}</g>
<g class="up" transform="translate(0 ${(1 - lk) * 0})">
${o.back && o.bat ? bat : ""}
<g class="cut">${cardD("M-72 14 L72 14 L86 -166 Q82 -212 40 -216 L-40 -216 Q-82 -212 -86 -166Z", sh, P.paperD, 4, 6)}</g>
${o.back ? "" : `<path d="M-26 -216 L0 -178 L26 -216Z" fill="${tr}"/>`}<rect x="-74" y="-4" width="148" height="16" fill="${tr}"/>
${o.back && o.num ? tx(0, -70, 70, o.num, tr) : ""}
<g transform="translate(0 -230) scale(${hk}) translate(0 230)">${headFront(o)}</g>
${armFront("aL", -86, sh, sk)}${armFront("aR", 86, sh, sk, heldR)}
${!o.back && o.bat ? bat : ""}
</g></g>`;
}
