// ---------- props.js: custom props for Toss Controversy reel ----------

// Gold coin prop (centered on 0,0)
const coinP = (id, r = 70, side = "heads") => {
  const isHeads = side === "heads";
  return `<g id="${id}" class="cut" data-layout-ignore="true">
    <ellipse cx="4" cy="6" rx="${r}" ry="${r}" fill="#543A0C" opacity="0.45"/>
    <circle r="${r}" fill="#D89E28" stroke="#FEE180" stroke-width="${r * 0.08}"/>
    <circle r="${r}" fill="#E8B938"/>
    <circle r="${r}" fill="#B88214" stroke-width="3" stroke-dasharray="6 4" fill="none"/>
    ${isHeads
      ? `<path d="M-18 -26 Q0 -40 18 -26 Q26 -10 20 12 L14 36 H-14 L-20 12 Q-26 -10 -18 -26Z" fill="#996B0E"/>
         <circle cx="0" cy="-14" r="14" fill="#FDEBA8"/>
         <text x="0" y="44" font-family="Anton" font-size="${r * 0.28}" fill="#996B0E" text-anchor="middle" data-layout-ignore="true">HEADS</text>`
      : `<text x="0" y="14" font-family="Anton" font-size="${r * 0.75}" fill="#996B0E" text-anchor="middle" data-layout-ignore="true">1</text>
         <path d="M-36 20 Q-44 -10 -22 -32 M36 20 Q44 -10 22 -32" stroke="#996B0E" stroke-width="5" fill="none" stroke-linecap="round"/>
         <text x="0" y="44" font-family="Anton" font-size="${r * 0.28}" fill="#996B0E" text-anchor="middle" data-layout-ignore="true">TAILS</text>`
    }
  </g>`;
};

// Handheld broadcast microphone (held by character hand at 0,0; capsule head points up to -76)
const handheldMic = (id, rot = 0, scale = 1.0, skin = "#E2B38A") => `
<g id="${id}" class="cut" data-layout-ignore="true" transform="scale(${scale}) rotate(${rot})">
  <!-- Handle -->
  <rect x="-8" y="-12" width="16" height="84" rx="4" fill="#1C1E24"/>
  <!-- Broadcast cube with ACC logo -->
  <rect x="-24" y="-52" width="48" height="40" rx="6" fill="#D62828"/>
  <rect x="-18" y="-46" width="36" height="28" rx="3" fill="#FFFFFF"/>
  <text x="0" y="-26" font-family="Anton" font-size="18" fill="#D62828" text-anchor="middle" data-layout-ignore="true">ACC</text>
  <!-- Capsule mesh head -->
  <ellipse cx="0" cy="-76" rx="20" ry="26" fill="#3D4454" stroke="#8A93A6" stroke-width="2"/>
  <ellipse cx="0" cy="-76" rx="15" ry="20" fill="#242834"/>
  <rect x="-16" y="-60" width="32" height="7" fill="#C8CDD8" rx="2"/>
  <!-- Fingers gripping the handle -->
  <rect x="-14" y="-2" width="28" height="12" rx="6" fill="${skin}"/>
  <rect x="-14" y="14" width="28" height="12" rx="6" fill="${skin}"/>
  <rect x="-14" y="30" width="28" height="12" rx="6" fill="${skin}"/>
</g>`;

// Stadium background for Doha Qatar
const dohaStadium = (h = 820) => {
  let s = `<rect width="1080" height="1920" fill="#0A0E22"/>`;
  const tower = (x, y) => {
    let bulbs = "";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 5; c++) {
        bulbs += `<circle cx="${x - 60 + c * 30}" cy="${y - 30 + r * 30}" r="11" fill="#FFF2CE"/>`;
      }
    }
    return `
      <rect x="${x - 8}" y="${y + 40}" width="16" height="1000" fill="#15192C"/>
      <rect x="${x - 85}" y="${y - 50}" width="170" height="110" rx="8" fill="#1D223B"/>
      ${bulbs}
      <ellipse cx="${x}" cy="${y}" rx="280" ry="280" fill="#FFF4D0" opacity="0.18" style="mix-blend-mode:screen"/>
      <polygon points="${x - 80},${y} ${x + 80},${y} ${x + 240},1920 ${x - 240},1920" fill="#FFF4D0" opacity="0.12" style="mix-blend-mode:screen"/>
    `;
  };
  s += tower(160, h - 380);
  s += tower(920, h - 380);
  s += `<path d="M-20 ${h - 180} Q540 ${h - 280} 1100 ${h - 180} V${h + 60} H-20Z" fill="#161B33"/>`;
  const crowdCols = [C.ind, C.pak, C.saff, C.gold, C.paper, "#3C4872"];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 22; c++) {
      s += `<circle cx="${c * 50 + (r % 2 ? 25 : 0)}" cy="${h - 150 + r * 36}" r="12" fill="${crowdCols[(r * 5 + c) % crowdCols.length]}" opacity="0.75"/>`;
    }
  }
  s += `<rect y="${h + 20}" width="1080" height="42" fill="#202644"/>`;
  s += `<text x="540" y="${h + 50}" font-family="Anton" font-size="28" fill="${C.gold}" text-anchor="middle" letter-spacing="4" data-layout-ignore="true">ACC MEN'S ASIA CUP RISING STARS · DOHA 2026</text>`;
  s += `<rect y="${h + 62}" width="1080" height="${1920 - h}" fill="#1B4D25"/>`;
  for (let i = 0; i < 7; i++) {
    s += `<rect y="${h + 62 + i * 160}" width="1080" height="80" fill="#23602F" opacity="0.6"/>`;
  }
  s += `<polygon points="440,${h + 62} 640,${h + 62} 780,1920 300,1920" fill="#D2B57B"/>`;
  s += `<path d="M380 ${h + 380} H700 M320 1500 H760" stroke="#FFF" stroke-width="8" opacity="0.7"/>`;
  return s;
};

// Character templates
const KIT_IND = { cap: C.indD, band: C.ind, btn: C.saff, shirt: C.ind, collar: C.indD, skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B", stubble: 1 };
const KIT_PAK = { cap: C.pakD, band: C.pak, btn: C.paper, shirt: C.pak, collar: C.pakD, skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B" };
const KIT_REF = { cap: "#11141E", band: "#383D50", btn: C.gold, shirt: "#2B2F3D", collar: "#1D202B", skin: "#E2B38A", sk2: "#C5966E", hair: "#4A3B32" };

// Stamp with double border
const stampP = (id, text, w = 460, h = 140, col = C.stamp, sub = "") => `
<g id="${id}" class="cut" data-layout-allow-overlap="true">
  <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="12" fill="rgba(246,241,228,0.96)" stroke="${col}" stroke-width="12"/>
  <rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="6" fill="none" stroke="${col}" stroke-width="4"/>
  <text x="0" y="${sub ? -h * 0.05 : h * 0.22}" font-family="Anton" font-size="${sub ? h * 0.48 : h * 0.65}" fill="${col}" text-anchor="middle" data-layout-allow-overlap="true">${text}</text>
  ${sub ? `<text x="0" y="${h * 0.35}" font-family="Anton" font-size="${h * 0.24}" fill="${col}" text-anchor="middle" letter-spacing="2" data-layout-allow-overlap="true">${sub}</text>` : ""}
</g>`;

// Speech bubble
const speechBubble = (id, cx, cy, w, h, text1, text2 = "", tailX = -40, tailDown = true) => {
  const halfW = w / 2, halfH = h / 2;
  const tail = tailDown
    ? `<polygon points="${cx + tailX},${cy + halfH - 4} ${cx + tailX - 25},${cy + halfH + 60} ${cx + tailX + 35},${cy + halfH - 4}" fill="${C.paper}"/>`
    : `<polygon points="${cx + tailX},${cy - halfH + 4} ${cx + tailX - 25},${cy - halfH - 60} ${cx + tailX + 35},${cy - halfH + 4}" fill="${C.paper}"/>`;
  return `
  <g id="${id}" class="cut" data-layout-allow-overlap="true">
    <rect x="${cx - halfW}" y="${cy - halfH}" width="${w}" height="${h}" rx="28" fill="${C.paper}"/>
    ${tail}
    <text x="${cx}" y="${text2 ? cy - 8 : cy + 18}" font-family="Anton" font-size="${text2 ? 56 : 64}" fill="${C.stamp}" text-anchor="middle">${text1}</text>
    ${text2 ? `<text x="${cx}" y="${cy + 54}" font-family="Anton" font-size="${text2.length > 15 ? 42 : 52}" fill="${C.ink}" text-anchor="middle">${text2}</text>` : ""}
  </g>`;
};

// Tag chip (label)
const tagChip = (x, y, str, col = C.paper, txtCol = C.ink) => {
  const w = str.length * 18 + 36;
  return `
<g class="cut" data-layout-ignore="true">
  <rect x="${x}" y="${y}" width="${w}" height="48" rx="8" fill="${col}"/>
  <text x="${x + w / 2}" y="${y + 34}" font-family="Anton" font-size="26" fill="${txtCol}" text-anchor="middle" letter-spacing="1">${str}</text>
</g>`;
};

// Zoom loupe / magnifying circle to highlight the coin on the grass
const zoomLoupe = (id, cx, cy, r = 160) => `
<g id="${id}" class="cut" data-layout-ignore="true">
  <circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="none" stroke="${C.gold}" stroke-width="16"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFF" stroke-width="4"/>
  <line x1="${cx + r * 0.7}" y1="${cy + r * 0.7}" x2="${cx + r * 1.5}" y2="${cy + r * 1.5}" stroke="${C.ink}" stroke-width="32" stroke-linecap="round"/>
  <line x1="${cx + r * 0.7}" y1="${cy + r * 0.7}" x2="${cx + r * 1.5}" y2="${cy + r * 1.5}" stroke="${C.gold}" stroke-width="16" stroke-linecap="round"/>
</g>`;
