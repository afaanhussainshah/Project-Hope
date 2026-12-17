p='index.html'; s=open(p,encoding='utf-8').read()
head=s[:s.index('<div id="root"')].replace('top: 1570px','top: 1420px').replace('top: 1390px','top: 1420px')
caps=[
(0.0,1.28,"EVERYONE <b>SAYS</b> SPINNERS"),(1.28,1.2,"JUST <b>TURN</b> THE BALL"),(2.48,0.64,"<b>WRONG.</b>"),(3.12,1.12,"FINGER <b>SPIN</b> HAS"),(4.24,1.44,"<b>FIVE</b> DIFFERENT TRICKS"),
(5.68,1.56,"1. <b>OFF BREAK</b>"),(7.28,1.76,"FINGERS <b>ROLL</b> OVER"),(9.04,0.88,"IT TURNS <b>IN</b>"),(9.92,1.76,"RIGHT-HAND <b>BATTER</b>"),
(11.68,2.0,"2. <b>LEFT-ARM</b> ORTHODOX"),(13.68,0.8,"SAME <b>ACTION</b>"),(14.48,0.96,"<b>MIRROR</b> IMAGE"),(15.44,1.2,"IT TURNS <b>AWAY</b>"),
(16.64,1.76,"3. THE <b>ARM BALL</b>"),(18.4,1.12,"LOOKS LIKE A <b>SPINNER</b>"),(19.52,0.96,"DOESN&rsquo;T <b>SPIN</b>"),(20.48,1.6,"SKIDS <b>STRAIGHT</b> ON"),
(22.08,1.6,"4. THE <b>DOOSRA</b>"),(23.84,0.96,"OFF-SPIN <b>ACTION</b>"),(24.8,1.6,"TURNS THE <b>OTHER WAY</b>"),(26.4,2.32,"MADE FAMOUS BY <b>SAQLAIN</b>"),
(28.72,1.84,"5. THE <b>CARROM BALL</b>"),(30.56,2.32,"<b>THUMB</b> + MIDDLE FINGER"),(32.88,1.36,"LIKE A CARROM <b>STRIKER</b>"),(34.24,1.28,"<b>JACK IVERSON</b> USED IT"),(35.52,2.24,"<b>MENDIS</b> BROUGHT IT BACK"),
(37.76,1.12,"<b>FIVE</b> BALLS"),(38.88,1.12,"ONE <b>ACTION</b>"),(40.0,2.08,"WHICH ONE WOULD YOU <b>REFUSE</b> TO FACE?"),(42.08,1.3,"<b>1 TO 5</b>"),
]
scenes=[("sI",0,5.45),("sS",5.4,38.0),("kA",13.5,2.12),("kE",18.2,3.8),("kB",26.25,2.35),("kC",34.1,3.55)]
o=['<div id="root" data-composition-id="main" data-start="0" data-duration="43.4" data-width="1080" data-height="1920">']
for i,st,d in scenes:
    o.append(f'      <div id="{i}" class="clip scene" data-start="{st}" data-duration="{d}" data-track-index="{0 if i in ("sI","sS") else 4}"><div class="cam"></div></div>')
o.append('      <audio id="vo" src="assets/voiceover.mp3" data-start="0" data-duration="43.23" data-volume="1" data-track-index="3"></audio>')
o.append('      <audio id="sfx" src="assets/sfx.wav" data-start="0" data-duration="43.4" data-volume="0.8" data-track-index="2"></audio>')
o.append('      <div id="wipe"><svg width="1500" height="2300" viewBox="0 0 1500 2300"><rect width="1500" height="2300" fill="#C9A25E"/><rect width="44" height="2300" fill="#A67C44"/><rect x="1456" width="44" height="2300" fill="#A67C44"/><rect x="60" y="0" width="14" height="2300" fill="#B98E52"/><rect x="1426" y="0" width="14" height="2300" fill="#B98E52"/></svg></div>')
for st,d,t in caps:
    o.append(f'      <div class="clip cap" data-start="{st}" data-duration="{d}" data-track-index="1"><span>{t}</span></div>')
o.append('    </div>\n    <script src="js/lib.js"></script>\n    <script src="js/props.js"></script>\n    <script src="js/scenes.js"></script>\n    <script src="js/timeline.js"></script>\n  </body>\n</html>\n')
open(p,'w',encoding='utf-8').write(head+"\n".join(o))
