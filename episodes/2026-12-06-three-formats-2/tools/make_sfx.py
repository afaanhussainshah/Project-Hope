"""Synth sound bed for the reel (no samples, no downloads) -> assets/sfx.wav

Run from the episode folder:  python tools/make_sfx.py
Paper-theatre palette: soft card pops, rustles for foreground sweeps, wood knocks, stamp thuds,
a short crowd swell. Everything sits well under the voiceover (index.html plays it at 0.55).
"""
import json, math, random, struct, wave, os, sys

SR = 44100
rng = random.Random(7)
here = os.path.dirname(os.path.abspath(__file__))
ev_path = os.path.join(here, "sfx_events.json")
cfg = json.load(open(ev_path))
DUR = cfg["duration"]
N = int(SR * DUR)
buf = [0.0] * N


def add(t, samples, gain=1.0):
    i0 = int(t * SR)
    for i, s in enumerate(samples):
        j = i0 + i
        if 0 <= j < N:
            buf[j] += s * gain


def env_noise(dur, lo, hi, shape):
    out, a, b = [], 0.0, 0.0
    n = int(dur * SR)
    ah, al = min(0.99, 2 * math.pi * hi / SR), min(0.99, 2 * math.pi * lo / SR)
    for i in range(n):
        x = i / n
        w = rng.random() * 2 - 1
        a += ah * (w - a)
        b += al * (w - b)
        if shape == "hann":
            e = math.sin(math.pi * x) ** 2
        elif shape == "swell":
            e = math.sin(math.pi * x) ** 1.2
        else:
            e = math.exp(-7 * x) * min(1.0, i / 30)
        out.append((a - b) * e * 3.0)
    return out


def tone(dur, f0, f1, decay=9.0, click=0.3):
    out, ph = [], 0.0
    n = int(dur * SR)
    for i in range(n):
        x = i / n
        f = f1 + (f0 - f1) * math.exp(-8 * x)
        ph += 2 * math.pi * f / SR
        e = math.exp(-decay * x) * min(1.0, i / 40)
        out.append((math.sin(ph) + (rng.random() * 2 - 1) * click * math.exp(-80 * x)) * e)
    return out


SOUNDS = {
    "pop": lambda: [s * 0.8 for s in tone(0.12, 900, 420, 14, 0.5)],          # card pops up / lands light
    "slap": lambda: [a + b for a, b in zip(env_noise(0.09, 800, 5000, "decay"), tone(0.09, 260, 140, 18, 0.2))],
    "thud": lambda: tone(0.32, 130, 45, 7, 0.4),                                 # stomp / stamp
    "knock": lambda: [s * 0.9 for s in tone(0.1, 1400, 700, 22, 0.6)],          # bat on ball
    "rustle": lambda: env_noise(0.42, 600, 4200, "hann"),                         # foliage sweeps past lens
    "flap": lambda: [s * 0.7 for s in env_noise(0.22, 400, 2500, "hann")],      # cloth / card flip
    "clunk": lambda: [a * 0.7 + b for a, b in zip(env_noise(0.16, 200, 1500, "decay"), tone(0.16, 180, 90, 12, 0.3))],
    "crowd": lambda: env_noise(1.1, 300, 2200, "swell"),
    "tick": lambda: [s * 0.5 for s in tone(0.04, 2400, 2000, 30, 0.2)],
}
GAIN = {"pop": 0.35, "slap": 0.45, "thud": 0.7, "knock": 0.6, "rustle": 0.32, "flap": 0.35, "clunk": 0.45, "crowd": 0.22, "tick": 0.3}
for t, kind in cfg["events"]:
    add(t, SOUNDS[kind](), GAIN[kind])

peak = max(1e-6, max(abs(s) for s in buf))
k = min(1.0, 0.8 / peak)
out = os.path.join(here, "..", "assets", "sfx.wav")
with wave.open(out, "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, s * k)) * 32767)) for s in buf))
print("wrote", out, f"{DUR}s", len(cfg["events"]), "events")
