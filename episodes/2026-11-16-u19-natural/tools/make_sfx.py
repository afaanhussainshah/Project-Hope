"""Synthesises the reel's sound-effect bed (no samples, no downloads) -> assets/sfx.wav

Run from the project folder:  python tools/make_sfx.py
Voiceover is NOT included; it is added on top by the editor.
"""
import math, random, struct, wave, os

SR = 44100
DUR = 69.0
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


# --- tension bed: low drone + slow heartbeat ---
for i in range(N):
    t = i / SR
    trem = 0.75 + 0.25 * math.sin(2 * math.pi * 0.25 * t)
    d = 0.5 * math.sin(2 * math.pi * 55 * t) + 0.3 * math.sin(2 * math.pi * 82.5 * t) + 0.14 * math.sin(2 * math.pi * 110.3 * t)
    edge = min(1.0, t / 0.08, (DUR - t) / 0.08)
    buf[i] += d * trem * 0.11 * edge
beat = thud(0.22, 70, 38)
t = 0.5
while t < 0:
    add(t, beat, 0.2)
    add(t + 0.2, beat, 0.13)
    t += 1.0

# --- hits synced to the picture (kept light under the voiceover) ---
for ct in (1.55, 4.6, 10.1, 11.2, 15.35, 17.65, 19.5, 22.4, 28.6, 32.85, 38.0, 40.65, 44.6, 48.4, 51.85, 54.3, 56.3, 61.7, 65.1):
    add(ct - 0.12, whoosh(0.26), 0.45)
for wt in (25.2, 50.0, 58.4):
    add(wt - 0.18, whoosh(), 0.6)
for st in (0.32, 0.46, 5.82, 18.3, 39.75, 43.36, 53.28, 55.55, 57.55, 60.2):
    add(st + 0.12, thud(), 0.75)
add(14.46, thud(0.45, 160, 40), 0.9)
add(14.46, scratch(0.06), 0.8)
for k in range(5):
    add(15.45 + k * 0.4, noise(0.6, 200, 1800, "decay"), 0.5)
add(26.35, whoosh(0.28), 0.5)
add(27.3, click(), 0.5)
for k in range(9):
    add(38.55 + k * 0.12, click(), 0.3)
for k in range(5):
    add(41.2 + k * 0.4, scratch(0.1), 0.4)
for t in (54.3 + 2.0 * k / 12 for k in range(12)):
    add(t, click(), 0.25)
for t in (56.3 + 2.1 * k / 12 for k in range(12)):
    add(t, click(), 0.25)
add(68.5, noise(0.5, 100, 600, "hann"), 0.4)

peak = max(abs(s) for s in buf) or 1.0
scale = 0.7 / peak  # about -3 dBFS
out_path = os.path.join(os.path.dirname(__file__), "..", "assets", "sfx.wav")
with wave.open(out_path, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1.0, min(1.0, s * scale)) * 32767)) for s in buf))
print("wrote", os.path.normpath(out_path), "peak-scale", round(scale, 3))
