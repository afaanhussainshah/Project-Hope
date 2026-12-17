// ---------- foreground sweep pieces (they pass right in front of the lens to hide a cut) ----------
(function () {
  const S = (inner) => `<svg viewBox="0 0 1700 2200" width="1700" height="2200" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const blob = (cx, cy, r, f) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`;
  // foliage mass: solid core with bumpy edges and blades poking out
  let g = `<rect x="260" y="0" width="1180" height="2200" fill="${P.leafD}"/>`;
  for (let y = 0; y <= 2200; y += 170) { g += blob(260, y + 40, 150 + (y % 3) * 20, P.leaf) + blob(1440, y + 100, 150 + (y % 4) * 15, P.leaf); }
  for (let y = 60; y <= 2200; y += 260) g += blob(800 + ((y * 7) % 300) - 150, y, 230, P.olive);
  g += blades(80, 380, 2200, 26, 900, P.grass, P.grassD, -30) + blades(1320, 1640, 2200, 26, 900, P.grass, P.grassD, 30);
  document.querySelector("#fg-grass").innerHTML = S(g);
  // tree trunk in dusk plum, bark grooves, a knot
  let t = `<path d="M330 2200 Q380 1200 300 0 L1400 0 Q1330 1100 1380 2200Z" fill="${P.plumD}"/><path d="M420 2200 Q460 1200 400 0 L1300 0 Q1240 1100 1290 2200Z" fill="${P.plum}"/>`;
  for (let i = 0; i < 6; i++) t += `<path d="M${520 + i * 130} 0 Q${560 + i * 130 + (i % 2 ? 40 : -40)} 1100 ${520 + i * 130} 2200" stroke="${P.plumD}" stroke-width="14" fill="none"/>`;
  t += `<ellipse cx="850" cy="1100" rx="90" ry="130" fill="${P.plumD}"/><ellipse cx="850" cy="1100" rx="50" ry="80" fill="${P.nightD}"/>`;
  document.querySelector("#fg-trunk").innerHTML = S(t);
  // stadium pillar: stone column with bands and rivets
  let p = `<rect x="300" y="0" width="1100" height="2200" fill="${P.stoneD}"/><rect x="380" y="0" width="940" height="2200" fill="${P.stone}"/>`;
  for (let y = 120; y < 2200; y += 360) p += `<rect x="300" y="${y}" width="1100" height="60" fill="${P.stoneD}"/>${[440, 640, 840, 1040, 1240].map((x) => `<circle cx="${x}" cy="${y + 30}" r="12" fill="${P.steel}"/>`).join("")}`;
  p += `<rect x="560" y="0" width="80" height="2200" fill="${P.stoneD}" opacity=".5"/><rect x="1080" y="0" width="80" height="2200" fill="${P.stoneD}" opacity=".5"/>`;
  document.querySelector("#fg-pillar").innerHTML = S(p);
})();
