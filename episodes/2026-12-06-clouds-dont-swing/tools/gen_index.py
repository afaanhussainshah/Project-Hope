"""Rewrites the body of index.html (scenes, audio, captions). Run from the episode folder."""
p = 'index.html'; s = open(p, encoding='utf-8').read()
head = s[:s.index('<div id="root"')]
END, VO = 46.1, 45.87
caps = [
 (0.0, 1.82, "EVERYONE: <b>BOWL FIRST</b>"), (1.84, 2.06, "CLOUDY? IT'LL <b>SWING</b>"),
 (3.92, 0.7, "<b>WRONG.</b>"), (4.64, 1.74, "SCIENTISTS <b>TESTED IT</b>"),
 (6.4, 2.0, "1. IN <b>2012</b>"), (8.4, 2.46, "INTO A <b>WEATHER CHAMBER</b>"),
 (10.88, 1.74, "FROM <b>BONE DRY</b>"), (12.62, 1.28, "TO <b>FULLY HUMID</b>"),
 (13.92, 1.8, "2. A <b>LASER SCANNER</b>"), (15.74, 1.36, "CHECKED <b>EVERY BALL</b>"),
 (17.12, 1.5, "HUMIDITY DIDN'T"), (18.64, 1.18, "CHANGE ITS <b>SHAPE</b>"),
 (19.84, 1.74, "3. <b>THE SWING?</b>"), (21.6, 1.48, "FULL HUMIDITY <b>CUT IT</b>"), (23.1, 2.48, "BY ABOUT <b>5 MM</b>"),
 (25.6, 1.9, "SO WHAT <b>SWINGS</b> IT?"), (27.52, 1.02, "<b>THE SEAM.</b>"), (28.56, 1.82, "ANGLE IT <b>20°</b>"),
 (30.4, 1.9, "AROUND <b>70 MPH</b>"), (32.32, 1.66, "THE <b>AIR</b> DOES THE REST"),
 (34.0, 1.1, "SCIENTISTS THINK&hellip;"), (35.12, 2.38, "CLOUDS = <b>CALMER AIR?</b>"), (37.52, 1.66, "<b>NOBODY'S PROVED IT</b>"),
 (39.2, 1.82, "CLOUDS LOOK GOOD <b>ON TV</b>"), (41.04, 1.5, "<b>SEAM</b> DOES THE WORK"),
 (42.56, 1.4, "STILL BOWLING FIRST?"), (43.98, END - 43.98, "<b>1 OR 2</b>"),
]
scenes = [("sA", 0, 6.4), ("sB", 6.4, 7.52), ("sC", 13.92, 5.92), ("sD", 19.84, 5.76), ("sE", 25.6, 8.4), ("sF", 34.0, 5.2), ("sG", 39.2, 3.36), ("sQ", 42.56, END - 42.56)]
gags = [("g1", 39.84, 0.27)]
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
