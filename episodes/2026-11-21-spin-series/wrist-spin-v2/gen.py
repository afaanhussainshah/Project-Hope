p='index.html'; s=open(p,encoding='utf-8').read()
head=s[:s.index('<div id="root"')]
caps=[
(0.0,1.44,"EVERYONE SAYS <b>WRIST</b> SPIN"),(1.44,1.44,"IS JUST <b>LEG SPIN</b>"),(2.88,0.72,"<b>WRONG.</b>"),(3.6,0.96,"ONE <b>WRIST</b>."),(4.56,1.52,"<b>FIVE</b> DIFFERENT BALLS"),
(6.08,1.6,"1. <b>LEG BREAK</b>"),(7.68,1.12,"<b>SPUN</b> BY THE WRIST"),(8.8,0.8,"TURNS <b>AWAY</b>"),(9.6,1.52,"RIGHT-HAND <b>BATTER</b>"),
(11.12,1.76,"2. THE <b>GOOGLY</b>"),(12.88,0.64,"SAME <b>LOOK</b>"),(13.52,1.52,"TURNS THE <b>OTHER WAY</b>"),(15.12,0.96,"INTO THE <b>BATTER</b>"),
(16.08,2.24,"<b>BOSANQUET</b> FIRST BOWLED IT"),(18.32,1.04,"IN <b>1900</b>"),
(19.36,1.68,"3. THE <b>TOP-SPINNER</b>"),(21.04,1.04,"<b>NO TURN</b> AT ALL"),(22.08,0.72,"IT <b>DIPS</b>"),(22.8,1.36,"THEN BOUNCES <b>HIGHER</b>"),
(24.16,1.52,"4. THE <b>FLIPPER</b>"),(25.68,1.92,"SQUEEZED OUT <b>BENEATH</b>"),(27.6,2.24,"SKIDS <b>LOW</b> AND STRAIGHT"),(29.84,1.6,"<b>REPUTEDLY</b> INVENTED BY"),(31.44,0.88,"CLARRIE <b>GRIMMETT</b>"),
(32.32,2.08,"5. <b>LEFT-ARM</b> WRIST SPIN"),(34.4,1.44,"ONCE CALLED <b>CHINAMAN</b>"),(35.84,1.68,"STOCK BALL <b>TURNS IN</b>"),(37.52,1.76,"RIGHT-HAND <b>BATTER</b>"),
(39.28,1.04,"SAME <b>WRIST</b>"),(40.32,2.24,"<b>FIVE</b> WAYS TO LOSE STUMPS"),(42.56,1.6,"WHICH ONE <b>SCARES</b> YOU MOST?"),(44.16,1.32,"<b>1 TO 5</b>"),
]
scenes=[("sI",0,6.05),("sS",6.0,39.5),("kA",12.8,3.38),("kB",16.0,3.45),("kE",21.0,3.45),("kC",29.8,2.65)]
o=['<div id="root" data-composition-id="main" data-start="0" data-duration="45.5" data-width="1080" data-height="1920">']
for i,st,d in scenes:
    o.append(f'      <div id="{i}" class="clip scene" data-start="{st}" data-duration="{d}" data-track-index="{0 if i in ("sI","sS") else 4}"><div class="cam"></div></div>')
o.append('      <audio id="vo" src="assets/voiceover.mp3" data-start="0" data-duration="45.32" data-volume="1" data-track-index="3"></audio>')
o.append('      <audio id="sfx" src="assets/sfx.wav" data-start="0" data-duration="45.5" data-volume="0.8" data-track-index="2"></audio>')
o.append('      <div id="wipe"><svg width="1500" height="2300" viewBox="0 0 1500 2300"><rect width="1500" height="2300" fill="#C9A25E"/><rect width="44" height="2300" fill="#A67C44"/><rect x="1456" width="44" height="2300" fill="#A67C44"/><rect x="60" y="0" width="14" height="2300" fill="#B98E52"/><rect x="1426" y="0" width="14" height="2300" fill="#B98E52"/></svg></div>')
for st,d,t in caps:
    o.append(f'      <div class="clip cap" data-start="{st}" data-duration="{d}" data-track-index="1"><span>{t}</span></div>')
o.append('    </div>\n    <script src="js/lib.js"></script>\n    <script src="js/props.js"></script>\n    <script src="js/scenes.js"></script>\n    <script src="js/timeline.js"></script>\n  </body>\n</html>\n')
open(p,'w',encoding='utf-8').write(head+"\n".join(o))
