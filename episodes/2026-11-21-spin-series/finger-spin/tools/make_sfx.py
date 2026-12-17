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



WIPES = [5.4, 11.55, 16.5, 21.95, 28.6, 35.6]
ST = [6.34, 12.27, 17.37, 23.06, 29.66]
POP = [3.4, 3.75, 4.1, 4.45, 4.8, 5.6, 5.7]
def tick(g=0.5):
    n = int(0.12 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1400 * t) * np.exp(-40 * t) * g
# hook: ball whoosh, stamp on "Wrong."
add(1.3, whoosh(1.0, 400, 2600, 0.3), 0.4)
add(2.45, boom(1.2, 150, 45, 0.5), 0.9)
for t_ in POP: add(t_, tick(), 0.5)
for w in WIPES: add(w - 0.2, whoosh(0.4, 900, 3500, 0.5), 0.35)
for k, t_ in enumerate(ST):
    add(t_ - 0.05, whoosh(1.3, 350, 3200, 0.3), 0.55)         # ball + path draw
    add(t_ + 0.85, thump(), 0.6)                               # pitches (bounce)
    add(t_ + 0.85, tick(0.6), 0.5)
    add(t_ + 1.6, boom(0.6, 180, 60, 0.4), 0.5)               # badge lands
for t_ in [7.31, 13.71, 18.41, 23.86, 30.62]: add(t_, whoosh(0.5, 700, 2400, 0.4), 0.25)   # grip card
for t_ in [8.7, 14.54, 19.59, 24.86, 32.03]: add(t_, whoosh(0.45, 700, 2600, 0.4), 0.25)   # compare card
for t_ in [9.3, 15.64, 20.6, 25.4, 32.3]: add(t_, tick(0.9), 0.7)                          # graph dot
add(31.1, crack(), 0.5)                                         # carrom flick
for t_ in [26.64, 32.99, 34.36]: add(t_, tick(0.6), 0.5)
# summary and quiz
add(35.72, whoosh(1.2, 500, 3000, 0.3), 0.5)
add(37.71, boom(1.6, 130, 34, 0.5), 1.0)
for i in range(5): add(40.08 + i * 0.36, tick(0.8), 0.7)
add(41.95, boom(1.2, 120, 40, 0.4), 0.6)

buf /= max(1e-9, np.abs(buf).max()) / 0.85
out = (np.clip(buf, -1, 1) * 32767).astype("<i2")
with wave.open("assets/sfx.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print("sfx.wav", DUR, "s")
