// ---------- scenes.js: visual layout of scenes ----------

const person = (id, team, arms = "", armsFg = "") => `
<g id="${id}w">
  <g class="bob">
    ${guy(id, { ...team, m: "flat", arms, armsFg })}
  </g>
</g>`;

// =========================================================
// SCENE 1: THE TOSS INTRO (0 - 4.5s)
// =========================================================
put("s1", svg(`
  ${dohaStadium(620)}
  <g id="s1Board">
    ${board(150, 160, 780, 340, C.kraft, C.kraftD)}
    ${tape(440, 138, 200, -2)}
    <text x="540" y="270" font-family="Anton" font-size="76" fill="#1E52A8" text-anchor="middle">INDIA A</text>
    <text x="540" y="336" font-family="Anton" font-size="42" fill="${C.ink}" text-anchor="middle">VS</text>
    <text x="540" y="420" font-family="Anton" font-size="76" fill="#0A4220" text-anchor="middle">PAKISTAN A</text>
    <g transform="translate(0 30)">
      ${tagChip(540 - 240, 420, "ACC ASIA CUP · DOHA 2026", C.gold, C.ink)}
    </g>
  </g>

  <!-- Name Tags above characters -->
  <g transform="translate(140 800)">${tagChip(0, 0, "TILAK VARMA (IND)", C.indD, "#FFF")}</g>
  <g transform="translate(425 760)">${tagChip(0, 0, "MATCH REFEREE", "#1C1E24", C.gold)}</g>
  <g transform="translate(690 800)">${tagChip(0, 0, "ABDUL SAMAD (PAK)", C.pakD, "#FFF")}</g>

  <!-- Captains and Referee (Ref holds coin in right hand, mic at chest in left hand) -->
  <g transform="translate(260 1080) scale(0.80)">
    ${person("tilak1", KIT_IND)}
  </g>

  <g transform="translate(540 1040) scale(0.80)">
    ${person("ref1", KIT_REF,
      arm("ref1Arm", 160, 240, 80, 260, "#2B2F3D", KIT_REF.skin, coinP("s1CoinHand", 28, "heads")),
      arm("ref1MicArm", -160, 240, 110, -15, "#2B2F3D", KIT_REF.skin, handheldMic("s1Mic", 10, 1.1, KIT_REF.skin))
    )}
  </g>

  <g transform="translate(820 1080) scale(0.80)">
    ${person("samad1", KIT_PAK)}
  </g>
`, "#0A0E22"));


// =========================================================
// SCENE 2: THE COIN FLIP (4.5 - 9.0s)
// =========================================================
put("s2", svg(`
  <rect width="1080" height="1920" fill="#0C122C"/>
  ${cloud(160, 160, 1.2)}
  ${cloud(900, 190, 1.0)}
  <rect y="1060" width="1080" height="860" fill="#1B4D25"/>
  <ellipse cx="540" cy="1140" rx="460" ry="90" fill="#D2B57B"/>

  <polygon points="500,1920 580,1920 840,0 240,0" fill="#FFF4D0" opacity="0.10" style="mix-blend-mode:screen"/>

  <!-- Heads call bubble from Samad -->
  <g id="s2CallBubble" data-layout-allow-overlap="true">
    ${speechBubble("s2Bb", 760, 620, 420, 150, "CALLS: HEADS!", "", 40, true)}
  </g>

  <!-- Flying Coin -->
  <g id="s2CoinGroup">
    <g transform="translate(540 1020)">
      ${coinP("s2CoinHeads", 105, "heads")}
    </g>
  </g>

  <!-- Coin shadow on turf -->
  <ellipse id="s2CoinShadow" cx="540" cy="1140" rx="100" ry="26" fill="#0E2E16" opacity="0.6"/>

  <g transform="translate(180 1120) scale(0.80)">
    ${person("tilak2", KIT_IND)}
  </g>
  <g transform="translate(900 1120) scale(0.80)">
    ${person("samad2", KIT_PAK)}
  </g>

  <g transform="translate(360 80)">
    ${tagChip(0, 0, "THE COIN GOES UP", C.gold, C.ink)}
  </g>
`, "#0C122C"));


// =========================================================
// SCENE 3: THE WRONG CALL (9.0 - 14.0s)
// =========================================================
put("s3", svg(`
  <rect width="1080" height="1920" fill="#141824"/>
  ${dohaStadium(920)}

  <!-- Announcement Board with absolute coordinates -->
  <g id="s3AnnounceCard">
    ${board(150, 170, 780, 360, C.paper, "#DDD5C0")}
    ${tape(440, 148, 200, 2)}
    <text x="540" y="250" font-family="Anton" font-size="34" fill="${C.stamp}" text-anchor="middle" letter-spacing="2">MATCH REFEREE ANNOUNCES:</text>
    <text x="540" y="370" font-family="Anton" font-size="110" fill="${C.stamp}" text-anchor="middle">"TAILS!"</text>
    <text x="540" y="465" font-family="Anton" font-size="52" fill="#1E52A8" text-anchor="middle">INDIA WINS THE TOSS</text>
  </g>

  <!-- WRONG CALL Stamp with intentional overlap -->
  <g id="s3Stamp" data-layout-allow-overlap="true">
    <g transform="translate(540 640) rotate(-8)">
      ${stampP("s3St", "WRONG CALL!", 580, 160, C.stamp, "BUT IT LANDED HEADS")}
    </g>
  </g>

  <!-- Referee holding mic right up to mouth to announce -->
  <g transform="translate(360 1060) scale(0.82)">
    ${person("ref3", KIT_REF, "", arm("ref3Arm", -160, 240, 145, -40, "#2B2F3D", KIT_REF.skin, handheldMic("s3Mic", 14, 1.15, KIT_REF.skin)))}
  </g>

  <!-- Samad Disbelief Reaction on right corner -->
  <g id="s3SamadReact" transform="translate(840 1060) scale(0.82)">
    ${person("samad3", KIT_PAK)}
  </g>
`, "#141824"));


// =========================================================
// SCENE 4: SAMAD STEPS IN & POINTS (14.0 - 20.5s)
// =========================================================
put("s4", svg(`
  <rect width="1080" height="1920" fill="#0E1624"/>
  <rect y="700" width="1080" height="1220" fill="#1C5228"/>
  ${cloud(220, 240, 1.0)}

  <!-- Big Speech bubble: "IT'S HEADS! IT'S HEADS!" -->
  <g id="s4ShoutBubble" data-layout-allow-overlap="true">
    ${speechBubble("s4Bb", 540, 360, 680, 210, '"IT\'S HEADS!"', '"IT\'S HEADS!"', -140, true)}
  </g>

  <!-- Samad pointing right arm at coin, holding mic directly to mouth with left arm -->
  <g transform="translate(300 1020) scale(0.85)">
    ${person("samad4", KIT_PAK,
      arm("samad4Arm", 160, 240, 260, -90, KIT_PAK.shirt, KIT_PAK.skin),
      arm("samad4MicArm", -160, 240, 145, -40, KIT_PAK.shirt, KIT_PAK.skin, handheldMic("s4Mic", 14, 1.15, KIT_PAK.skin))
    )}
    <g transform="translate(-110 -220)">
      ${tagChip(0, 0, "ABDUL SAMAD", C.pakD, "#FFF")}
    </g>
  </g>

  <!-- The Coin on the ground & Loupe -->
  <g transform="translate(740 1040)">
    ${coinP("s4CoinGround", 85, "heads")}
    ${zoomLoupe("s4Loupe", 0, 0, 140)}
    <g transform="translate(0 200)">
      ${tagChip(-110, 0, "CONFIRMED: HEADS", C.gold, C.ink)}
    </g>
  </g>

  <g transform="translate(80 80)" data-layout-ignore="true">
    <rect x="0" y="0" width="220" height="52" rx="8" fill="${C.stamp}"/>
    <circle cx="32" cy="26" r="12" fill="#FFF"/>
    <text x="120" y="37" font-family="Anton" font-size="30" fill="#FFF" text-anchor="middle">LIVE ON MIC</text>
  </g>
`, "#0E1624"));


// =========================================================
// SCENE 5: THE REVERSAL & NO HANDSHAKE (20.5 - 25.5s)
// =========================================================
put("s5", svg(`
  <rect width="1080" height="1920" fill="#101528"/>
  ${dohaStadium(820)}

  <g id="s5OverturnCard">
    ${board(160, 140, 760, 290, C.paper, "#DDD5C0")}
    ${tape(440, 120, 200, -2)}
    <text x="540" y="210" font-family="Anton" font-size="34" fill="${C.ink}" text-anchor="middle" letter-spacing="2">OFFICIAL DECISION</text>
    <text x="540" y="295" font-family="Anton" font-size="78" fill="#0A4220" text-anchor="middle">PAKISTAN WINS TOSS</text>
    <text x="540" y="370" font-family="Anton" font-size="36" fill="${C.ink}" text-anchor="middle">ELECTS TO BAT FIRST</text>
  </g>

  <!-- SLAM STAMP: CALL REVERSED with intentional overlap -->
  <g id="s5ReversedStamp" data-layout-allow-overlap="true">
    <g transform="translate(540 500) rotate(-5)">
      ${stampP("s5St", "CALL REVERSED!", 560, 150, C.stamp, "SAMAD'S CALL UPHELD")}
    </g>
  </g>

  <!-- STRICT NO-HANDSHAKE PROTOCOL BANNER -->
  <g id="s5NoHandshake">
    <g transform="translate(540 680)" data-layout-ignore="true">
      <rect x="-340" y="-36" width="680" height="72" rx="14" fill="#1C2030" stroke="${C.gold}" stroke-width="4"/>
      <text x="0" y="10" font-family="Anton" font-size="30" fill="${C.gold}" text-anchor="middle" letter-spacing="2">⚠️ STRICT NO-HANDSHAKE PROTOCOL</text>
    </g>
  </g>

  <g transform="translate(540 1060) scale(0.80)">
    ${person("ref5", KIT_REF)}
  </g>

  <g transform="translate(220 1090) scale(0.80)">
    ${person("tilak5", KIT_IND)}
  </g>

  <g transform="translate(860 1090) scale(0.80)">
    ${person("samad5", KIT_PAK)}
  </g>
`, "#101528"));


// =========================================================
// SCENE 6: KICKER & DEBATE (25.5 - 30.0s)
// =========================================================
put("s6", svg(`
  <rect width="1080" height="1920" fill="#080C1B"/>
  ${cloud(140, 160, 1.1)}
  ${cloud(920, 140, 0.9)}

  <g id="s6TopBoard">
    ${board(140, 150, 800, 240, C.kraft, C.kraftD)}
    ${tape(440, 130, 200, 3)}
    <text x="540" y="240" font-family="Anton" font-size="76" fill="${C.ink}" text-anchor="middle">THE COIN DOESN'T LIE.</text>
    <text x="540" y="325" font-family="Anton" font-size="52" fill="#8F0D17" text-anchor="middle">EVEN WHEN THE REFEREE DOES.</text>
  </g>

  <g id="s6GiantCoin">
    <g transform="translate(540 550) scale(1.4)">
      ${coinP("s6Coin", 110, "heads")}
    </g>
  </g>

  <g id="s6QuizCard">
    ${board(140, 770, 800, 340, C.paper, "#DDD5C0")}
    ${tape(430, 750, 220, -2)}
    <text x="540" y="845" font-family="Anton" font-size="34" fill="${C.ink}" text-anchor="middle" letter-spacing="2">WHAT SHOULD HAPPEN NEXT?</text>
    
    <rect x="180" y="885" width="720" height="85" rx="12" fill="#E8EDF5"/>
    <circle cx="240" cy="928" r="28" fill="${C.ind}"/>
    <text x="240" y="939" font-family="Anton" font-size="34" fill="#FFF" text-anchor="middle">1</text>
    <text x="300" y="938" font-family="Anton" font-size="42" fill="${C.ink}" text-anchor="start">AUTOMATE THE COIN TOSS</text>

    <rect x="180" y="990" width="720" height="85" rx="12" fill="#E8EDF5"/>
    <circle cx="240" cy="1033" r="28" fill="${C.pak}"/>
    <text x="240" y="1044" font-family="Anton" font-size="34" fill="#FFF" text-anchor="middle">2</text>
    <text x="300" y="1043" font-family="Anton" font-size="42" fill="${C.ink}" text-anchor="start">KEEP THE HUMAN DRAMA</text>
  </g>

  <g transform="translate(540 1230)" data-layout-ignore="true">
    <text x="0" y="0" font-family="Anton" font-size="44" fill="${C.gold}" text-anchor="middle">DROP 1 OR 2 IN THE COMMENTS 👇</text>
  </g>
`, "#080C1B"));
