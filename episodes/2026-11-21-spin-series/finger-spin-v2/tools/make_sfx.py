"""Synthesises the Finger Spin sound-effect bed (long tails) -> assets/sfx.wav
Run from the project folder:  python tools/make_sfx.py
Voiceover is NOT included. Grid: 127 BPM, bar 1.889s, first downbeat 0.25s.
"""
import numpy as np, wave

SR = 44100
DUR = 43.6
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




WIPES = [5.4, 11.5, 13.5, 15.62, 16.5, 18.2, 22.0, 26.25, 28.6, 34.1, 37.65]
ST = [6.24, 12.24, 17.28, 22.72, 29.36]
def tick(g=0.5):
    n = int(0.12 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1400 * t) * np.exp(-40 * t) * g
def pop_(g=0.6):
    n = int(0.18 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (500 + 900 * np.exp(-30 * t)) * t) * np.exp(-22 * t) * g
# intro: characters pop in one by one, question marks, spinning ball, stamp on "Wrong."
for t_ in [0.05, 0.1, 0.18, 0.26, 0.34, 0.42, 0.5]: add(t_, pop_(0.7), 0.7)
for t_ in [0.85, 1.05, 1.25, 1.45, 1.65, 1.85]: add(t_, tick(0.9), 0.5)
add(1.28, whoosh(1.2, 400, 2600, 0.3), 0.35)
add(2.48, boom(1.3, 150, 45, 0.5), 1.0); add(2.5, whoosh(0.9, 800, 3500, 0.2), 0.6)
add(3.12, whoosh(0.5, 700, 2600, 0.4), 0.4)
for i in range(5): add(4.24 + i * 0.2, tick(1.0), 0.7)
for t_ in WIPES: add(t_ - 0.2, whoosh(0.4, 900, 3500, 0.5), 0.35)
for t_ in [5.55, 5.65, 5.75, 5.85, 5.95]: add(t_, tick(0.7), 0.4)
for k, t_ in enumerate(ST):
    d = 0.9 if k == 2 else 1.5
    add(t_ - 0.1, whoosh(d + 0.3, 350, 3200, 0.3), 0.5)
    add(t_ + d * 0.55, thump(), 0.6)
    add(t_ + d, boom(0.6, 180, 60, 0.4), 0.45)
for t_ in [7.28, 15.7, 17.7, 23.84, 30.56]: add(t_, whoosh(0.5, 700, 2400, 0.4), 0.25)
for t_ in [9.0, 15.85, 24.8, 32.88]: add(t_, whoosh(0.45, 700, 2600, 0.4), 0.25)
for t_ in [9.5, 16.0, 18.0, 25.4, 33.2]: add(t_, tick(0.9), 0.7)
add(31.0, crack(), 0.5)
# cutaways
for t_ in [13.62, 13.7, 13.8, 18.45, 18.65, 26.4, 34.25, 35.6]: add(t_, pop_(0.6), 0.55)
add(14.3, whoosh(0.6, 600, 3000, 0.4), 0.4)
add(19.52 - 0.05, whoosh(1.3, 350, 3600, 0.22), 0.6); add(21.7, crack(), 0.9); add(21.7, boom(1.4, 120, 36, 0.4), 0.8)
add(27.05, whoosh(0.9, 500, 3000, 0.3), 0.5)
add(34.75, crack(), 0.45); add(36.4, crack(), 0.45)
# summary and quiz
add(37.76, whoosh(1.2, 500, 3000, 0.3), 0.5)
for i in range(6): add(37.75 + i * 0.07, pop_(0.6), 0.4)
add(40.0, boom(1.6, 130, 34, 0.5), 1.0)
for i in range(5): add(42.08 + i * 0.19, tick(0.8), 0.7)
add(42.9, boom(1.0, 120, 40, 0.4), 0.5)

buf /= max(1e-9, np.abs(buf).max()) / 0.85
out = (np.clip(buf, -1, 1) * 32767).astype("<i2")
with wave.open("assets/sfx.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print("sfx.wav", DUR, "s")
