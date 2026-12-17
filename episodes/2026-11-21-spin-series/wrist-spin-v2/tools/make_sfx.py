"""Synthesises the Finger Spin sound-effect bed (long tails) -> assets/sfx.wav
Run from the project folder:  python tools/make_sfx.py
Voiceover is NOT included. Grid: 127 BPM, bar 1.889s, first downbeat 0.25s.
"""
import numpy as np, wave

SR = 44100
DUR = 45.7
N = int(SR * DUR)
buf = np.zeros(N)
rng = np.random.default_rng(1992)


def add(t, x, g=1.0):
    i = int(t * SR)
    x = x[: max(0, N - i)]
    if len(x):
        buf[i : i + len(x)] += x * g


def lp(x, a):
    y = np.zeros_like(x); s = 0.0
    a = np.broadcast_to(a, x.shape)
    for i in range(len(x)):
        s += a[i] * (x[i] - s); y[i] = s
    return y


def echo(x, taps=((0.11, 0.5), (0.23, 0.3), (0.41, 0.18), (0.62, 0.1))):
    out = np.zeros(len(x) + int(0.7 * SR)); out[: len(x)] += x
    for d, g in taps:
        j = int(d * SR); out[j : j + len(x)] += x * g
    return out


def boom(dur=1.5, f0=110, f1=34, noise=0.35):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-9 * t)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-3.0 * t / dur * 2.2)
    nz = lp(rng.standard_normal(n), 0.05) * np.exp(-26 * t) * noise * 6
    s = s + nz
    s[: int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))
    return echo(s)


def whoosh(dur=0.9, lo=300, hi=3200, peak=0.35):
    n = int(dur * SR); t = np.arange(n) / SR; p = t / dur
    nz = rng.standard_normal(n)
    fc = lo + (hi - lo) * np.sin(np.pi * p) ** 1.5
    a1 = 1 - np.exp(-2 * np.pi * fc / SR); a2 = 1 - np.exp(-2 * np.pi * fc * 0.35 / SR)
    y = lp(nz, a1) - lp(nz, a2)
    env = np.where(p < peak, (p / peak) ** 1.5, np.exp(-4.2 * (p - peak) / (1 - peak)))
    return y * env * 6


def crack():
    n = int(0.9 * SR); t = np.arange(n) / SR
    click = (rng.standard_normal(n) - lp(rng.standard_normal(n), 0.2)) * np.exp(-90 * t)
    ring = (np.sin(2 * np.pi * 880 * t) + 0.6 * np.sin(2 * np.pi * 1330 * t)) * np.exp(-9 * t) * 0.5
    return echo(click * 0.9 + ring, ((0.07, 0.4), (0.17, 0.22), (0.31, 0.12)))


def thump():
    n = int(0.16 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 75 * t) * np.exp(-26 * t)


def riser(dur):
    n = int(dur * SR); t = np.arange(n) / SR; p = t / dur
    a = 0.02 + 0.5 * p ** 2
    y = rng.standard_normal(n) - lp(rng.standard_normal(n), 0.04 + 0.4 * p)
    return y * (p ** 2.2) * 0.5





WIPES = [6.0, 11.0, 12.8, 16.0, 19.3, 21.0, 24.3, 29.8, 32.3, 39.28]
ST = [(6.64, 1.5), (11.68, 1.0), (19.92, 1.0), (24.72, 1.5), (32.96, 1.5)]
def tick(g=0.5):
    n = int(0.12 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1400 * t) * np.exp(-40 * t) * g
def pop_(g=0.6):
    n = int(0.18 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (500 + 900 * np.exp(-30 * t)) * t) * np.exp(-22 * t) * g
for t_ in [0.05, 0.1, 0.18, 0.26, 0.34, 0.42, 0.5]: add(t_, pop_(0.7), 0.7)
for t_ in [0.85, 1.1, 1.35, 1.6, 1.85, 2.1]: add(t_, tick(0.9), 0.5)
add(1.84, whoosh(1.2, 400, 2600, 0.3), 0.35)
add(2.88, boom(1.3, 150, 45, 0.5), 1.0); add(2.9, whoosh(0.9, 800, 3500, 0.2), 0.6)
add(3.6, whoosh(0.5, 700, 2600, 0.4), 0.4)
for i in range(5): add(4.56 + i * 0.2, tick(1.0), 0.7)
for t_ in WIPES: add(t_ - 0.2, whoosh(0.4, 900, 3500, 0.5), 0.35)
for t_ in [6.15, 6.25, 6.35, 6.45, 6.55]: add(t_, tick(0.7), 0.4)
for t_, d in ST:
    add(t_ - 0.1, whoosh(d + 0.3, 350, 3200, 0.3), 0.5)
    add(t_ + d * 0.55, thump(), 0.6)
    add(t_ + d, boom(0.6, 180, 60, 0.4), 0.45)
for t_ in [7.68, 12.1, 20.0, 25.68, 33.6]: add(t_, whoosh(0.5, 700, 2400, 0.4), 0.25)
for t_ in [8.9, 27.6, 35.84]: add(t_, whoosh(0.45, 700, 2600, 0.4), 0.25)
for t_ in [9.3, 12.6, 20.9, 28.0, 36.9]: add(t_, tick(0.9), 0.7)
for t_ in [12.95, 13.05, 13.15, 14.3, 15.12, 16.2, 21.15, 21.3, 21.5, 30.0]: add(t_, pop_(0.6), 0.55)
add(14.0, whoosh(0.6, 600, 3000, 0.4), 0.4)
add(17.6, whoosh(0.9, 500, 3000, 0.3), 0.5)
add(18.32, boom(1.0, 150, 50, 0.5), 0.8)
add(21.6, whoosh(1.4, 350, 3000, 0.25), 0.55)
add(22.85, thump(), 0.8); add(22.85, crack(), 0.5)
add(31.1, whoosh(0.7, 500, 2600, 0.3), 0.5); add(31.4, thump(), 0.5)
add(39.28, whoosh(1.0, 500, 3000, 0.3), 0.5)
for i in range(6): add(39.35 + i * 0.07, pop_(0.6), 0.4)
add(40.32, boom(1.2, 140, 40, 0.5), 0.9)
add(42.56, boom(1.6, 130, 34, 0.5), 1.0)
for i in range(5): add(44.16 + i * 0.19, tick(0.8), 0.7)
add(45.0, boom(1.0, 120, 40, 0.4), 0.5)

buf /= max(1e-9, np.abs(buf).max()) / 0.85
out = (np.clip(buf, -1, 1) * 32767).astype("<i2")
with wave.open("assets/sfx.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print("sfx.wav", DUR, "s")
