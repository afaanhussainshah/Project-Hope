"""Rewrites the body of index.html (scenes, audio, captions). Run from the episode folder."""
p = 'index.html'; s = open(p, encoding='utf-8').read()
head = s[:s.index('<div id="root"')]
END, VO = 42.7, 42.45
caps = [
 (0.0, 2.62, "CATCH IT? <b>IT'S OUT</b>"), (2.64, 0.62, "<b>WRONG.</b>"), (3.28, 1.82, "NOT IF YOU <b>BUNNY HOP</b>"),
 (5.12, 3.1, "1. BIG BASH, <b>2023</b>"), (8.24, 2.22, "NESER <b>TOSSES IT UP</b>"), (10.48, 1.34, "LANDS <b>OUTSIDE</b>"),
 (11.84, 2.06, "JUMPS, <b>PALMS IT BACK</b>"), (13.92, 2.06, "CATCHES IT. <b>OUT.</b>"),
 (16.0, 3.74, "2. THE <b>MCC</b> SAID HE'D&hellip;"), (19.76, 1.42, "GONE <b>TOO FAR</b>"),
 (21.2, 1.82, "3. <b>NEW LAW</b>"), (23.04, 1.98, "JUMP FROM <b>OUTSIDE</b>"), (25.04, 1.26, "<b>ONE TOUCH</b> IN THE AIR"), (26.32, 2.7, "THEN <b>LAND INSIDE</b>"),
 (29.04, 2.38, "4. PUSH IT UP <b>INSIDE</b>"), (31.44, 1.82, "STEP OUT, <b>DIVE BACK</b>"), (33.28, 1.02, "<b>STILL A CATCH</b>"),
 (34.32, 1.42, "NESER'S CATCH <b>TODAY?</b>"), (35.76, 1.18, "JUST A <b>BOUNDARY</b>"), (36.96, 2.06, "SAME CATCH. <b>NEW LAW.</b>"),
 (39.04, 1.56, "GOOD RULE OR <b>KILLJOY?</b>"), (40.6, END - 40.6, "<b>1 OR 2</b>"),
]
scenes = [("sA", 0, 5.12), ("sB", 5.12, 10.88), ("sC", 16.0, 5.2), ("sD", 21.2, 7.84), ("sE", 29.04, 5.28), ("sF", 34.32, 2.64), ("sQ", 36.96, END - 36.96)]
gags = [("g1", 3.84, 0.27)]
o = [f'<div id="root" data-composition-id="main" data-start="0" data-duration="{END}" data-width="1080" data-height="1920">']
for i, st, d in scenes:
    o.append(f'      <div id="{i}" class="clip scene" data-start="{st}" data-duration="{round(d, 3)}" data-track-index="0"><div class="cam"></div></div>')
for i, st, d in gags:
    o.append(f'      <div id="{i}" class="clip scene gag" data-start="{st}" data-duration="{d}" data-track-index="4"><div class="cam"></div></div>')
o.append(f'      <audio id="vo" src="assets/voiceover.mp3" data-start="0" data-duration="{VO}" data-volume="1" data-track-index="3"></audio>')
o.append(f'      <audio id="sfx" src="assets/sfx.wav" data-start="0" data-duration="{END}" data-volume="0.55" data-track-index="2"></audio>')
o.append('      <div id="wipe"><svg width="1500" height="2300" viewBox="0 0 1500 2300"><rect width="1500" height="2300" fill="#C9A25E"/><rect width="44" height="2300" fill="#A67C44"/><rect x="1456" width="44" height="2300" fill="#A67C44"/><rect x="60" y="0" width="14" height="2300" fill="#B98E52"/><rect x="1426" y="0" width="14" height="2300" fill="#B98E52"/></svg></div>')
for k, (st, d, t) in enumerate(caps):
    o.append(f'      <div id="c{k}" class="clip cap" data-start="{st}" data-duration="{round(d, 3)}" data-track-index="1"><span>{t}</span></div>')
o.append('    </div>\n    <script src="js/lib.js"></script>\n    <script src="js/props.js"></script>\n    <script src="js/scenes.js"></script>\n    <script src="js/timeline.js"></script>\n  </body>\n</html>\n')
open(p, 'w', encoding='utf-8').write(head + "\n".join(o))
print("ok", len(caps), "captions")
