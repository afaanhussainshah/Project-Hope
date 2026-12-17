"""Synthesises the reel's sound effects (no samples, no downloads, no music) -> assets/sfx.wav

Events live in tools/sfx.json: {"dur": seconds, "events": [[time, sound, gain], ...]}.
Sounds: thud, heavy, stamp, whoosh, scratch, rip, click, tick, pop, clang, flip.
Run from the episode folder:  python tools/make_sfx.py
"""
import json, math, os, random, struct, wave

here = os.path.dirname(os.path.abspath(__file__))
spec = json.load(open(os.path.join(here, "sfx.json"), encoding="utf-8"))
SR = 44100
DUR = spec["dur"]
N = int(SR * DUR)
buf = [0.0] * N
rng = random.Random(2026)


def add(t, samples, gain=1.0):
    i0 = int(t * SR)
    for i, s in enumerate(samples):
        j = i0 + i
        if 0 <= j < N:
            buf[j] += s * gain


def thud(dur=0.32, f0=120.0, f1=42.0):
    out, ph = [], 0.0
    n = int(dur * SR)
    for i in range(n):
        x = i / n
        f = f1 + (f0 - f1) * math.exp(-6 * x)
        ph += 2 * math.pi * f / SR
        env = math.exp(-5.5 * x) * min(1.0, i / 60)
        click = (rng.random() * 2 - 1) * math.exp(-90 * x) * 0.5
        out.append((math.sin(ph) + click) * env)
    return out


def noise(dur, lo, hi, shape="hann", sweep=0.0):
    out, a, b = [], 0.0, 0.0
    n = int(dur * SR)
    for i in range(n):
        x = i / n
        k = 1.0 + sweep * math.sin(math.pi * x)
        ah = min(0.99, 2 * math.pi * hi * k / SR)
        al = min(0.99, 2 * math.pi * lo * k / SR)
        w = rng.random() * 2 - 1
        a += ah * (w - a)
        b += al * (w - b)
        if shape == "hann":
            env = math.sin(math.pi * x) ** 2
        elif shape == "rise":
            env = x ** 2.5 * (1 - x ** 12)
        else:
            env = math.exp(-6 * x) * min(1.0, i / 40)
        out.append((a - b) * env * 3.0)
    return out


def tone(dur, f, decay=8.0, partials=((1, 1.0),)):
    n = int(dur * SR)
    return [sum(g * math.sin(2 * math.pi * f * m * i / SR) for m, g in partials) * math.exp(-decay * i / n) * min(1.0, i / 30) for i in range(n)]


def mix(*parts):
    n = max(len(p) for p in parts)
    return [sum(p[i] for p in parts if i < len(p)) for i in range(n)]


SOUNDS = {
    "thud": lambda: thud(0.22, 130, 50),
    "heavy": lambda: thud(0.42, 110, 36),
    "stamp": lambda: mix(thud(0.36, 150, 40), [s * 0.5 for s in noise(0.08, 1800, 7000, "hann")]),
    "whoosh": lambda: noise(0.36, 300, 2200, "hann", sweep=1.6),
    "scratch": lambda: noise(0.08, 1800, 7000, "hann"),
    "rip": lambda: noise(0.4, 900, 6000, "decay"),
    "click": lambda: noise(0.02, 2500, 9000, "decay"),
    "tick": lambda: [s * 0.6 for s in noise(0.015, 3000, 10000, "decay")],
    "pop": lambda: tone(0.09, 520, 9, ((1, 0.6), (2, 0.2))),
    "flip": lambda: noise(0.05, 1200, 5000, "hann"),
    "clang": lambda: tone(0.9, 410, 5, ((1, 0.5), (2.76, 0.35), (5.4, 0.2), (8.9, 0.1))),
}
cache = {}
for ev in spec["events"]:
    t, name, g = ev[0], ev[1], ev[2]
    if name not in cache:
        cache[name] = SOUNDS[name]()
    add(t, cache[name], g)

peak = max(abs(s) for s in buf) or 1.0
scale = 0.7 / peak
out_path = os.path.join(here, "..", "assets", "sfx.wav")
with wave.open(out_path, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1.0, min(1.0, s * scale)) * 32767)) for s in buf))
print("wrote", os.path.normpath(out_path), len(spec["events"]), "events")
