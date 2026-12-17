"""Synthesises the reel's sound-effect bed (no samples, no downloads) -> assets/sfx.wav

Run from the project folder:  python tools/make_sfx.py
Voiceover is NOT included; it is added on top by the editor.
"""
import math, random, struct, wave, os

SR = 44100
DUR = 41.0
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


# --- sparse hits under the voice ---
for wt in (5.3, 9.4, 13.3, 19.2, 22.9, 28.6, 33.4, 37.4):
    add(wt - 0.18, whoosh(0.3), 0.5)
for t0, g in ((4.4, 0.7), (4.55, 0.7), (7.04, 0.8), (17.2, 0.6), (24.4, 0.6), (25.3, 0.7), (26.8, 0.7), (29.6, 0.8), (34.0, 0.5), (36.0, 0.5), (38.0, 0.7)):
    add(t0, thud(0.28), g)
for k in range(43):
    add(9.9 + k * 0.04, click(), 0.12)
add(22.4, whoosh(0.3), 0.5)

peak = max(abs(s) for s in buf) or 1.0
scale = 0.7 / peak  # about -3 dBFS
out_path = os.path.join(os.path.dirname(__file__), "..", "assets", "sfx.wav")
with wave.open(out_path, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1.0, min(1.0, s * scale)) * 32767)) for s in buf))
print("wrote", os.path.normpath(out_path), "peak-scale", round(scale, 3))
