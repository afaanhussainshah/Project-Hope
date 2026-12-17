// ---------- expressive split-pin puppets ----------
// Big readable faces: eyes with movable pupils (blink = eyes scaleY), two brows, 7 mouth cards (m0..m6).
// front(): hip at (0,0), feet ~+262, head centre (0,-322).  side(): profile facing right, same scale.
// Joints (class): up (torso), hd (head), aL/aR (+ .fo forearm), lL/lR (+ .sh shin); side: aF/aB, lF/lB.
const lim = (x, y, w, h, f, l) =>
  `<rect x="${x - w / 2 + 4}" y="${y + 5}" width="${w}" height="${h}" rx="${w / 2}" fill="${l}"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="${f}"/>`;

// cast presets
const CAST = {
  test: { kit: [P.paper, P.paperD], trim: P.maroon, pants: [P.paper, P.paperD], skin: 1, top: "cap", capC: [P.bottle, P.bottleD], tache: true, hairC: P.hairG },
  odi: { kit: [P.blue, P.blueD], trim: P.yellow, pants: [P.blue, P.blueD], skin: 2, top: "part", hairC: P.hair },
  t20: { kit: [P.orange, P.orangeD], trim: P.teal, pants: [P.teal, P.tealD], skin: 3, top: "band", hairC: P.hair, bandC: P.yellow },
  ump: { kit: [P.white, P.whiteD], trim: P.ink, pants: [P.ink, P.ink], skin: 1, top: "hat", coat: true, hairC: P.hairG },
};
const skinOf = (o) => [[P.skin1, P.skin1D], [P.skin2, P.skin2D], [P.skin3, P.skin3D]][(o.skin || 1) - 1];

function mouths(cx, cy, k = 1) {
  const m = (i, inner) => `<g class="m${i}"${i === 0 ? "" : ' opacity="0"'}>${inner}</g>`;
  const s = (d) => `<path d="${d}" stroke="${P.ink}" stroke-width="${6 * k}" fill="none" stroke-linecap="round"/>`;
  return `<g class="mth" transform="translate(${cx} ${cy}) scale(${k})">
${m(0, s("M-22 -6 Q0 16 22 -6"))}
${m(1, `<path d="M-32 -10 L32 -10 Q30 26 0 28 Q-30 26 -32 -10Z" fill="${P.ink}"/><path d="M-26 -10 L26 -10 L24 0 L-24 0Z" fill="${P.white}"/><ellipse cx="0" cy="18" rx="12" ry="6" fill="${P.pink}"/>`)}
${m(2, `<ellipse cx="0" cy="2" rx="12" ry="15" fill="${P.ink}"/>`)}
${m(3, `<rect x="-18" y="-3" width="36" height="7" rx="3.5" fill="${P.ink}"/>`)}
${m(4, s("M-20 10 Q0 -10 20 10"))}
${m(5, `<ellipse cx="0" cy="6" rx="19" ry="27" fill="${P.ink}"/><ellipse cx="0" cy="22" rx="11" ry="7" fill="${P.pink}"/>`)}
${m(6, s("M-20 2 Q4 8 24 -10"))}
</g>`;
}
function hairTop(o, back) {
  const hc = o.hairC || P.hair;
  switch (o.top) {
    case "cap": {
      const [c, cd] = o.capC;
      return cardD("M-82 -346 Q-80 -420 0 -422 Q80 -420 82 -346Z", c, cd, 3, 5) + (back ? "" : `<g class="cut">${cardD("M-86 -352 Q0 -372 86 -352 Q104 -340 96 -332 Q0 -348 -96 -332 Q-104 -340 -86 -352Z", cd, P.ink, 2, 4)}</g>`) + `<circle cx="0" cy="-421" r="8" fill="${cd}"/>`;
    }
    case "part": return `<path d="M-84 -330 Q-90 -414 -10 -416 Q76 -420 84 -342 Q60 -376 18 -380 Q-30 -382 -60 -360 Q-72 -346 -84 -330Z" fill="${hc}"/>`;
    case "band": return `<path d="M-80 -350 L-70 -398 L-48 -380 L-36 -424 L-12 -392 L6 -430 L24 -394 L46 -420 L54 -382 L78 -396 L82 -350 Q0 -372 -80 -350Z" fill="${hc}"/>${cardR(-84, -368, 168, 26, o.bandC || P.yellow, P.yellowD, 12, 2, 4)}`;
    case "hat": return `<g class="cut">${cardD("M-120 -350 Q0 -380 120 -350 Q124 -336 110 -334 Q0 -352 -110 -334 Q-124 -336 -120 -350Z", P.white, P.whiteD, 2, 5)}${cardD("M-66 -352 Q-64 -420 0 -422 Q64 -420 66 -352Z", P.white, P.whiteD, 2, 4)}</g><rect x="-66" y="-372" width="132" height="12" fill="${P.ink}"/>`;
    case "afro": return `<g class="cut">${[[-70, -380, 50], [-30, -420, 54], [24, -424, 54], [66, -386, 50], [-86, -330, 36], [86, -334, 36], [0, -400, 50]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hc}"/>`).join("")}</g>`;
    case "mullet": return `<path d="M-84 -320 Q-92 -418 -4 -420 Q80 -420 86 -330 Q92 -260 70 -236 L64 -300 Q40 -372 -20 -372 Q-66 -366 -76 -300 L-80 -236 Q-96 -260 -84 -320Z" fill="${hc}"/>`;
    default: return "";
  }
}
function head(o) {
  const [sk, skD] = skinOf(o);
  if (o.back) return `<g class="hd">${lim(0, -250, 38, 50, skD, skD)}<circle cx="-80" cy="-318" r="14" fill="${skD}"/><circle cx="80" cy="-318" r="14" fill="${skD}"/>
<g class="cut">${cardC(0, -322, 82, o.hairC || P.hair, P.ink, 3, 5)}</g>${hairTop(o, true)}</g>`;
  const tache = o.tache ? `<path d="M-40 -298 Q-20 -312 0 -302 Q20 -312 40 -298 Q30 -286 0 -294 Q-30 -286 -40 -298Z" fill="${o.hairC || P.hair}"/>` : "";
  const fake = o.fakeTache ? `<path d="M-52 -300 Q-26 -320 0 -304 Q26 -320 52 -300 Q60 -280 40 -282 Q20 -296 0 -292 Q-20 -296 -40 -282 Q-60 -280 -52 -300Z" fill="${P.ink}"/>` : "";
  return `<g class="hd">${lim(0, -250, 38, 50, skD, skD)}
<circle cx="-80" cy="-318" r="15" fill="${skD}"/><circle cx="80" cy="-318" r="15" fill="${skD}"/>
<g class="cut">${cardD("M-80 -330 Q-80 -406 0 -406 Q80 -406 80 -330 Q80 -250 0 -244 Q-80 -250 -80 -330Z", sk, skD, 3, 5)}</g>
<circle cx="-50" cy="-292" r="13" fill="${P.pink}" opacity=".45"/><circle cx="50" cy="-292" r="13" fill="${P.pink}" opacity=".45"/>
<g class="eyes"><g class="bk"><ellipse cx="-29" cy="-332" rx="17" ry="20" fill="${P.white}"/><ellipse cx="29" cy="-332" rx="17" ry="20" fill="${P.white}"/>
<g class="pu"><circle cx="-27" cy="-330" r="9" fill="${P.ink}"/><circle cx="31" cy="-330" r="9" fill="${P.ink}"/><circle cx="-24" cy="-334" r="3" fill="${P.white}"/><circle cx="34" cy="-334" r="3" fill="${P.white}"/></g></g></g>
<path d="M-8 -312 Q0 -298 10 -310" stroke="${skD}" stroke-width="6" fill="none" stroke-linecap="round"/>
${mouths(0, -276)}${tache}${fake}
<g class="bL"><rect x="-46" y="-370" width="34" height="9" rx="4.5" fill="${o.hairC || P.hair}"/></g><g class="bR"><rect x="12" y="-370" width="34" height="9" rx="4.5" fill="${o.hairC || P.hair}"/></g>
${o.shades ? `<g class="shades"><rect x="-54" y="-348" width="46" height="30" rx="8" fill="${P.ink}"/><rect x="8" y="-348" width="46" height="30" rx="8" fill="${P.ink}"/><rect x="-10" y="-340" width="20" height="6" fill="${P.ink}"/></g>` : ""}
${hairTop(o, false)}</g>`;
}
function heldProp(h) {
  if (!h) return "";
  if (h === "bat") return `<g class="prop" transform="translate(0 30) rotate(0)">${batC(240)}</g>`;
  if (h.startsWith("ball")) return `<g class="prop" transform="translate(0 36)">${ball(20, h.split(":")[1] || "red")}</g>`;
  if (h === "redcard") return `<g class="prop" transform="translate(-2 -40) rotate(-8)">${cardR(-30, -50, 60, 86, P.red, P.redD, 6, 3, 4)}</g>`;
  if (h === "umbrella") return `<g class="prop" transform="translate(0 20)"><rect x="-4" y="-260" width="8" height="270" fill="${P.ink}"/><g class="cut">${cardD("M-150 -250 Q0 -400 150 -250 Q120 -270 100 -246 Q75 -272 50 -246 Q25 -272 0 -246 Q-25 -272 -50 -246 Q-75 -272 -100 -246 Q-120 -270 -150 -250Z", P.maroon, P.maroonD, 3, 6)}</g></g>`;
  return h;
}
function armF(cls, x, sleeve, sk, skD, held, glove) {
  const hand = glove ? `<g class="cut">${cardR(x - 24, 16, 48, 44, P.white, P.whiteD, 14, 2, 4)}</g>` : `<circle cx="${x}" cy="36" r="22" fill="${sk}"/>`;
  return `<g class="${cls}">${lim(x, -204, 44, 132, sleeve[0], sleeve[1])}
<g class="fo">${lim(x, -88, 36, 118, sk, skD)}<g class="hand" transform="translate(${x} 0)"><g transform="translate(${-x} 0)">${hand}</g>${heldProp(held)}</g>${brad(x, -80)}</g>${brad(x, -192)}</g>`;
}
function legF(cls, x, pant, pads) {
  const pad = pads ? `<g class="cut">${cardR(x - 32, 100, 64, 150, P.white, P.whiteD, 18, 3, 5)}</g>${[-14, 0, 14].map((d) => `<rect x="${x + d - 2}" y="112" width="4" height="124" fill="${P.whiteD}"/>`).join("")}` : "";
  return `<g class="${cls}">${lim(x, -8, 54, 148, pant[0], pant[1])}
<g class="sh">${lim(x, 120, 48, 136, pant[0], pant[1])}${pad}<g class="cut">${cardD(`M${x - 32} 248 L${x + 32} 248 Q${x + 40} 276 ${x + 32} 278 L${x - 32} 278 Q${x - 40} 276 ${x - 32} 248Z`, P.white, P.whiteD, 3, 4)}</g>${brad(x, 128)}</g>${brad(x, 2)}</g>`;
}
// o = {...CAST.x, back, hold (right hand), holdL (left hand), pads, gloves, shades, num, kitOverride}
function front(id, o = {}) {
  const [sk, skD] = skinOf(o), kit = o.kit || [P.paper, P.paperD], tr = o.trim || P.maroon, pa = o.pants || kit;
  const coat = o.coat ? `<g class="cut">${cardD("M-90 30 L-96 150 L96 150 L90 30 L84 -170 Q80 -214 40 -218 L-40 -218 Q-80 -214 -84 -170Z", P.white, P.whiteD, 4, 6)}</g><path d="M0 -218 L0 150" stroke="${P.whiteD}" stroke-width="5"/>` : "";
  return `<g id="${id}" class="pup">
${legF("lL", -36, pa, o.pads)}${legF("lR", 36, pa, o.pads)}
<g class="up">
<g class="cut">${cardD("M-76 16 L76 16 L88 -168 Q84 -214 42 -218 L-42 -218 Q-84 -214 -88 -168Z", kit[0], kit[1], 4, 6)}</g>
${o.back ? (o.num ? tx(0, -66, 76, o.num, tr) : "") : `<path d="M-28 -218 L0 -176 L28 -218Z" fill="${tr}"/>`}<rect x="-77" y="-6" width="154" height="16" fill="${tr}"/>
${o.vest ? `<path d="M-60 -200 L0 -120 L60 -200 L66 0 L-66 0Z" fill="${o.vest}"/><path d="M-60 -200 L0 -120 L60 -200" stroke="${tr}" stroke-width="8" fill="none"/>` : ""}
${coat}
${head(o)}
${armF("aL", -88, o.coat ? [P.white, P.whiteD] : kit, sk, skD, o.holdL, o.gloves)}${armF("aR", 88, o.coat ? [P.white, P.whiteD] : kit, sk, skD, o.hold, o.gloves)}
</g></g>`;
}

// ---- side profile (facing right)
function headSide(o) {
  const [sk, skD] = skinOf(o), hc = o.hairC || P.hair;
  let top = "";
  if (o.top === "cap") top = cardD("M-70 -350 Q-66 -420 8 -420 Q72 -418 76 -352Z", o.capC[0], o.capC[1], 3, 5) + cardP("66,-360 128,-352 124,-340 66,-344", o.capC[1], P.ink, 2, 4);
  else if (o.top === "hat") top = `<g class="cut">${cardD("M-100 -348 Q10 -372 124 -346 Q126 -334 112 -334 Q10 -350 -96 -334 Q-110 -336 -100 -348Z", P.white, P.whiteD, 2, 5)}${cardD("M-60 -352 Q-56 -420 8 -420 Q70 -418 70 -352Z", P.white, P.whiteD, 2, 4)}</g><rect x="-60" y="-372" width="130" height="12" fill="${P.ink}"/>`;
  else if (o.top === "band") top = `<path d="M-74 -330 L-70 -396 L-46 -384 L-30 -428 L-6 -394 L16 -432 L32 -392 L60 -414 L70 -356 Q0 -378 -74 -330Z" fill="${hc}"/>${cardP("-76,-362 76,-370 76,-344 -76,-336", o.bandC || P.yellow, P.yellowD, 2, 4)}`;
  else if (o.top === "afro") top = `<g class="cut">${[[-50, -390, 54], [0, -424, 54], [50, -400, 46], [-80, -336, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hc}"/>`).join("")}</g>`;
  else top = `<path d="M-74 -316 Q-76 -410 6 -414 Q74 -414 80 -350 L50 -364 Q10 -380 -30 -360 L-42 -300 Q-70 -296 -74 -316Z" fill="${hc}"/>`;
  return `<g class="hd">${lim(0, -250, 38, 50, skD, skD)}
<g class="cut">${cardD("M-70 -326 Q-70 -404 6 -404 Q80 -404 82 -334 Q82 -312 98 -306 L100 -298 Q86 -290 84 -276 Q74 -246 14 -244 Q-70 -246 -70 -326Z", sk, skD, 3, 5)}</g>
<circle cx="-14" cy="-318" r="15" fill="${skD}"/><circle cx="46" cy="-290" r="12" fill="${P.pink}" opacity=".45"/>
<g class="eyes"><g class="bk"><ellipse cx="50" cy="-334" rx="14" ry="19" fill="${P.white}"/><g class="pu"><circle cx="56" cy="-332" r="8.5" fill="${P.ink}"/><circle cx="59" cy="-336" r="2.8" fill="${P.white}"/></g></g></g>
<g class="bR"><rect x="34" y="-370" width="34" height="9" rx="4.5" fill="${hc}"/></g>
${mouths(74, -270, 0.62)}
${o.tache ? `<path d="M58 -292 Q78 -302 96 -292 Q86 -282 60 -284Z" fill="${hc}"/>` : ""}${o.fakeTache ? `<path d="M50 -294 Q80 -312 104 -292 Q100 -276 80 -284 Q66 -280 50 -294Z" fill="${P.ink}"/>` : ""}
${top}</g>`;
}
function armS(cls, sleeve, sk, skD, held, glove) {
  const hand = glove ? `<g class="cut">${cardR(-22, 16, 44, 42, P.white, P.whiteD, 14, 2, 4)}</g>` : `<circle cx="2" cy="36" r="22" fill="${sk}"/>`;
  return `<g class="${cls}">${lim(0, -204, 42, 132, sleeve[0], sleeve[1])}
<g class="fo">${lim(0, -88, 34, 116, sk, skD)}<g class="hand">${hand}${heldProp(held)}</g>${brad(0, -80)}</g>${brad(0, -192)}</g>`;
}
function legS(cls, pant, pads) {
  const pad = pads ? `<g class="cut">${cardR(-6, 100, 46, 150, P.white, P.whiteD, 16, 3, 5)}</g>` : "";
  return `<g class="${cls}">${lim(0, -8, 48, 146, pant[0], pant[1])}
<g class="sh">${lim(0, 120, 42, 136, pant[0], pant[1])}${pad}<g class="cut">${cardD("M-26 244 L36 244 Q70 250 70 272 L-26 272Z", P.white, P.whiteD, 3, 4)}</g>${brad(0, 128)}</g>${brad(0, 2)}</g>`;
}
function side(id, o = {}) {
  const [sk, skD] = skinOf(o), kit = o.kit || [P.paper, P.paperD], tr = o.trim || P.maroon, pa = o.pants || kit;
  const dark = (c) => [c[1], c[1]];
  return `<g id="${id}" class="pup">
${legS("lB", dark(pa), o.pads)}${legS("lF", pa, o.pads)}
<g class="up">
${armS("aB", dark(o.coat ? [P.white, P.whiteD] : kit), skD, skD, o.holdB, o.gloves)}
<g class="cut">${cardD(o.coat ? "M-56 150 L64 150 L60 -150 Q54 -210 4 -214 Q-52 -210 -58 -150Z" : "M-48 14 L50 14 L58 -150 Q54 -210 4 -214 Q-52 -210 -58 -150Z", o.coat ? P.white : kit[0], o.coat ? P.whiteD : kit[1], 4, 6)}</g>
${o.coat ? "" : `<path d="M20 -212 L38 -180 L50 -206Z" fill="${tr}"/><rect x="-50" y="-6" width="102" height="16" fill="${tr}"/>`}
${headSide(o)}
${armS("aF", o.coat ? [P.white, P.whiteD] : kit, sk, skD, o.hold, o.gloves)}
</g></g>`;
}
// placement wrapper: outer g is what the timeline moves
const place = (pid, x, y, s, inner, flip = false) => `<g id="${pid}" transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
