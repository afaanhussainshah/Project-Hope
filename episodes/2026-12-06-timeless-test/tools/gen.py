"""Writes index.html from tools/spec.json (scenes, captions, durations). Run from the episode folder: python tools/gen.py"""
import json, os

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
S = json.load(open(os.path.join(here, "spec.json"), encoding="utf-8"))

HEAD = """<!doctype html>
<html lang="en" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Anton"; src: url("assets/fonts/Anton-Regular.ttf") format("truetype"); font-weight: 400; font-style: normal; }
      @font-face { font-family: "Special Elite"; src: url("assets/fonts/SpecialElite-Regular.ttf") format("truetype"); font-weight: 400; font-style: normal; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #143d30; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; font-family: "Anton", sans-serif; }
      .scene { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; overflow: hidden; z-index: 1; }
      .gag { z-index: 20; }
      .cam, .cam svg { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; display: block; }
      .cut { filter: drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.25)); }
      #wipe { position: absolute; left: 0; top: -190px; width: 1500px; height: 2300px; z-index: 12; }
      .cap { position: absolute; left: 60px; width: 900px; bottom: 500px; z-index: 10; text-align: center; }
      .cap span { position: relative; display: inline-block; max-width: 900px; padding: 12px 30px 16px; background: #f6f1e4; color: #1b1b1b;
        font-size: 82px; line-height: 1.05; letter-spacing: 1px; text-transform: uppercase; filter: drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.25)); }
      .cap span::before { content: ""; position: absolute; left: 50%; top: -18px; width: 120px; height: 34px; margin-left: -60px; background: #e3b23c;
        transform: rotate(-3deg); clip-path: polygon(0 0, 100% 8%, 97% 100%, 3% 90%); }
      .cap b { font-weight: 400; color: #c1121f; }
    </style>
  </head>
  <body>
"""
o = [f'    <div id="root" data-composition-id="main" data-start="0" data-duration="{S["dur"]}" data-width="1080" data-height="1920">']
for sid, st, en, *rest in S["scenes"]:
    d = en - st
    cls = "clip scene gag" if rest and rest[0] == "gag" else "clip scene"
    trk = 5 if "gag" in cls else 0
    o.append(f'      <div id="{sid}" class="{cls}" data-start="{st}" data-duration="{round(d, 3)}" data-track-index="{trk}"><div class="cam"></div></div>')
o.append(f'      <audio id="vo" src="assets/voiceover.mp3" data-start="0" data-duration="{S["vo"]}" data-volume="1" data-track-index="3"></audio>')
o.append(f'      <audio id="sfx" src="assets/sfx.wav" data-start="0" data-duration="{S["dur"]}" data-volume="{S.get("sfxVol", 0.5)}" data-track-index="2"></audio>')
o.append('      <div id="wipe"><svg width="1500" height="2300" viewBox="0 0 1500 2300"><rect width="1500" height="2300" fill="#C9A25E"/><rect width="44" height="2300" fill="#A67C44"/><rect x="1456" width="44" height="2300" fill="#A67C44"/><rect x="60" y="0" width="14" height="2300" fill="#B98E52"/><rect x="1426" y="0" width="14" height="2300" fill="#B98E52"/></svg></div>')
for i, (st, en, t) in enumerate(S["caps"]):
    d = en - st
    o.append(f'      <div id="c{i}" class="clip cap" data-start="{st}" data-duration="{round(d, 3)}" data-track-index="1"><span>{t}</span></div>')
o.append("    </div>")
for js in ["lib", "props", "kit", "scenes", "timeline"]:
    o.append(f'    <script src="js/{js}.js"></script>')
o.append("  </body>\n</html>\n")
open(os.path.join(root, "index.html"), "w", encoding="utf-8", newline="\n").write(HEAD + "\n".join(o))
print("index.html:", len(S["scenes"]), "scenes,", len(S["caps"]), "captions, root", S["dur"], "s")
