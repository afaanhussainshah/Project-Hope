"""Synthesises the reel's sound-effect bed (30s) -> assets/sfx.wav
Run from the project folder:  python tools/make_sfx.py
"""
import math, random, struct, wave, os

SR = 44100
DUR = 30.0
N = int(SR * DUR)
buf = [0.0] * N
rng = random.Random(2026)


def add(t, samples, gain=1.0):
    i0 = int(t * SR)
    for i, s in enumerate(samples):
        j = i0 + i
        if 0 <= j < N:
            buf[j] += s * gain


def thud(dur=0.28, f0=120.0, f1=40.0):
    out, ph = [], 0.0
    n = int(dur * SR)
    for i in range(n):
        x = i / n
        f = f1 + (f0 - f1) * math.exp(-6 * x)
        ph += 2 * math.pi * f / SR
        env = math.exp(-5.5 * x) * min(1.0, i / 60)
        click = (rng.random() * 2 - 1) * math.exp(-90 * x) * 0.4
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
        else:  # decay
            env = math.exp(-6 * x) * min(1.0, i / 40)
        out.append((a - b) * env * 2.8)
    return out


def whoosh(dur=0.3):
    return noise(dur, 350, 2400, "hann", sweep=1.5)


def coin_ping(dur=0.6, freq=2100.0):
    out = []
    n = int(dur * SR)
    for i in range(n):
        x = i / n
        env = math.exp(-7.0 * x)
        s = math.sin(2 * math.pi * freq * (i / SR)) + 0.4 * math.sin(2 * math.pi * (freq * 1.5) * (i / SR))
        out.append(s * env)
    return out


def coin_spin(dur=1.4):
    out = []
    n = int(dur * SR)
    for i in range(n):
        t = i / SR
        wobble = 8.0 + 12.0 * (i / n)
        amp = math.sin(2 * math.pi * wobble * t) ** 2
        env = math.sin(math.pi * (i / n))
        s = math.sin(2 * math.pi * 1800 * t) * amp * env * 0.5
        out.append(s)
    return out


def slap():
    return [a + b for a, b in zip(thud(0.18, 170, 55), noise(0.18, 1200, 5000, "decay") + [0.0] * 10)]


# --- Low tension drone + heartbeat ---
for i in range(N):
    t = i / SR
    d = 0.4 * math.sin(2 * math.pi * 60 * t) + 0.2 * math.sin(2 * math.pi * 90 * t)
    edge = min(1.0, t / 0.1, (DUR - t) / 0.4)
    buf[i] += d * 0.05 * edge

# Heartbeat under hook (0.5 to 4.0) and climax (15.0 to 22.0)
hb = thud(0.2, 75, 40)
for t_hb in [1.0, 1.8, 2.6, 3.4, 15.2, 16.0, 16.8, 17.6, 18.4, 19.2]:
    add(t_hb, hb, 0.25)
    add(t_hb + 0.18, hb, 0.15)

# --- Coin toss at 4.6s ---
add(4.55, whoosh(0.35), 0.5)
add(4.6, coin_ping(0.7, 2400), 0.7)
add(4.7, coin_spin(1.6), 0.45)
add(6.4, slap(), 0.75)  # coin caught/lands

# --- Slaps / card pops ---
for st in (0.1, 2.8, 6.4, 9.2, 14.2, 18.2, 21.5, 25.4):
    add(st, slap(), 0.7)

# --- Whooshes at scene cuts ---
for ct in (4.4, 9.0, 14.0, 20.8, 25.2):
    add(ct, whoosh(0.25), 0.4)

# --- Dramatic whistle / correction chime at 21.5s ---
add(21.4, coin_ping(0.9, 1750), 0.6)
add(21.5, slap(), 0.9)

peak = max(abs(s) for s in buf) or 1.0
scale = 0.7 / peak
out_path = os.path.join(os.path.dirname(__file__), "..", "assets", "sfx.wav")
with wave.open(out_path, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1.0, min(1.0, s * scale)) * 32767)) for s in buf))
print("Wrote", os.path.normpath(out_path), "duration:", DUR)
