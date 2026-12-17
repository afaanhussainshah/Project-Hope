"""Synthesises the reel's sound-effect bed (no samples, no downloads) -> assets/sfx.wav

Run from the project folder:  python tools/make_sfx.py
Voiceover is NOT included; it is added on top by the editor.
"""
import math, random, struct, wave, os

SR = 44100
DUR = 39.6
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


# --- low bed: soft drone, heartbeat under the hook ---
for i in range(N):
    t = i / SR
    trem = 0.75 + 0.25 * math.sin(2 * math.pi * 0.25 * t)
    d = 0.5 * math.sin(2 * math.pi * 55 * t) + 0.3 * math.sin(2 * math.pi * 82.5 * t)
    edge = min(1.0, t / 0.08, (DUR - t) / 0.3)
    buf[i] += d * trem * 0.07 * edge
beat = thud(0.22, 70, 38)
t = 3.4
while t < 8.0:
    add(t, beat, 0.22)
    add(t + 0.2, beat, 0.14)
    t += 0.9

# --- paper: slaps, wipes, snips, tear ---
def slap():
    return [a + b for a, b in zip(thud(0.18, 180, 60), noise(0.18, 1200, 6000, "decay") + [0.0] * 10)]
for st in (0.0, 1.93, 2.4, 6.11, 9.15, 11.75, 12.31, 21.65, 27.3, 35.6):
    add(st + 0.08, slap(), 0.8)
for ct in (3.26, 10.8, 13.17, 20.62, 23.03, 25.91, 30.43, 35.35, 37.4):
    add(ct - 0.1, whoosh(0.22), 0.35)
for wt in (8.36, 16.68, 28.64, 33.06):
    add(wt - 0.22, rip(0.45), 0.55)
for sn in (18.5, 18.78, 19.32, 19.6):
    add(sn, click(), 0.6)
add(26.55, rip(0.5), 0.8)
for k in range(9):
    add(10.85 + k * 0.05, scratch(0.05), 0.25)
add(24.28 + 0.3, thud(0.12, 220, 120), 0.4)

# --- rain bed 15.5 -> 28.6 (overlapping hann grains = steady hiss) ---
t = 15.45
while t < 28.4:
    add(t, noise(1.2, 1400, 7000, "hann"), 0.22 if t > 15.9 else 0.12)
    t += 0.6
for k in range(40):
    add(15.6 + rng.random() * 12.8, noise(0.03, 2500, 9000, "decay"), 0.25)

# --- crowd jeer 28.64 -> 30.4 ---
for k in range(4):
    add(28.6 + k * 0.35, noise(1.0, 180, 900, "hann"), 0.5)
n = int(1.8 * SR)
for i in range(n):
    x = i / n
    buf[int(28.66 * SR) + i] += 0.12 * math.sin(2 * math.pi * (150 + 8 * math.sin(2 * math.pi * 5 * x)) * i / SR) * math.sin(math.pi * x)

peak = max(abs(s) for s in buf) or 1.0
scale = 0.7 / peak  # about -3 dBFS
out_path = os.path.join(os.path.dirname(__file__), "..", "assets", "sfx.wav")
with wave.open(out_path, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1.0, min(1.0, s * scale)) * 32767)) for s in buf))
print("wrote", os.path.normpath(out_path), "peak-scale", round(scale, 3))
