"""Synthesises the reel's sound-effect bed (no samples, no downloads) -> assets/sfx.wav

Run from the project folder:  python tools/make_sfx.py
Voiceover is NOT included; it is added on top by the editor.
"""
import math, random, struct, wave, os

SR = 44100
DUR = 42.7
N = int(SR * DUR)
buf = [0.0] * N
rng = random.Random(2018)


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
    """Band-limited noise: one-pole low-pass minus a slower low-pass. sweep moves the band."""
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
        else:  # decay
            env = math.exp(-6 * x) * min(1.0, i / 40)
        out.append((a - b) * env * 3.0)
    return out


def whoosh(dur=0.36):
    return noise(dur, 300, 2200, "hann", sweep=1.6)


def scratch(dur=0.08):
    return noise(dur, 1800, 7000, "hann")


def rip(dur=0.4):
    base = noise(dur, 900, 6000, "decay")
    gate, out = 1.0, []
    for i, s in enumerate(base):
        if i % 90 == 0:
            gate = 0.25 + rng.random()
        out.append(s * gate)
    return out


def click():
    out = noise(0.02, 2500, 9000, "decay")
    return out + [0.0] * int(0.045 * SR) + [s * 0.7 for s in noise(0.02, 2000, 8000, "decay")]


def hum(dur=1.5, f=1240.0):
    out = []
    n = int(dur * SR)
    for i in range(n):
        x = i / n
        env = min(1.0, i / 800, (n - i) / 800)
        v = 1 + 0.004 * math.sin(2 * math.pi * 6 * i / SR)
        out.append((math.sin(2 * math.pi * f * v * i / SR) * 0.6 + math.sin(2 * math.pi * f * 2 * i / SR) * 0.15) * env)
    return out


# --- The Bunny Hop Ban: sparse hits under the voice (no bed, no music) ---
for wt in (5.12, 16.0, 21.2, 29.04, 34.32, 36.96):
    add(wt - 0.2, whoosh(0.42), 0.5)
for st in (2.64, 15.12, 34.7, 36.0):
    add(st + 0.12, thud(), 0.8)
for sl in (7.04, 16.96):
    add(sl, thud(0.2, 110, 50), 0.45)
for pt in (9.28, 10.48, 11.84, 13.92):
    add(pt + 0.05, click()[:900], 0.3)
add(3.84, whoosh(0.26), 0.5)
add(23.7, noise(0.5, 400, 2600, "rise", sweep=1.0), 0.3)
add(25.28, thud(0.12, 220, 120), 0.4)
add(27.2, thud(0.2, 100, 45), 0.5)
add(32.24, whoosh(0.4), 0.35)
add(32.95, thud(0.15, 160, 80), 0.4)
add(39.04, click(), 0.35)
add(42.25, click(), 0.35)

peak = max(abs(s) for s in buf) or 1.0
scale = 0.7 / peak  # about -3 dBFS
out_path = os.path.join(os.path.dirname(__file__), "..", "assets", "sfx.wav")
with wave.open(out_path, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1.0, min(1.0, s * scale)) * 32767)) for s in buf))
print("wrote", os.path.normpath(out_path), "peak-scale", round(scale, 3))
