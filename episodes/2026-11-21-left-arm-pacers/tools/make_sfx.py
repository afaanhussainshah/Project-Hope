"""Synthesises the Left-Arm Pacers sound-effect bed (long tails) -> assets/sfx.wav
Run from the project folder:  python tools/make_sfx.py
Voiceover is NOT included. Grid: 127 BPM, bar 1.889s, first downbeat 0.25s.
"""
import numpy as np, wave

SR = 44100
DUR = 33.2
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


BAR, T0 = 1.889, 0.25
MODS = [7.80, 11.58, 15.36, 19.13, 22.91]
WIPES = [4.03, 7.80, 11.58, 15.36, 19.13, 22.91, 26.69, 30.46]

# hook: low throb + paper slap on the question mark
for k in range(8):
    add(0.25 + k * 0.472, thump(), 0.35)
add(2.3, boom(0.7, 160, 60, 0.5), 0.45)
# angle scene: whoosh along the ball, riser into the 7.80 slam
add(4.10, whoosh(1.2, 400, 2600, 0.3), 0.4)
add(5.35, whoosh(1.2, 500, 3000, 0.3), 0.45)
add(5.91, riser(1.89), 0.7)
add(7.80, boom(1.8, 130, 32, 0.5), 1.0)
for m in MODS:
    tr, th = m + 1.89, m + 3.60
    for k in range(4):
        add(m + 0.15 + k * 0.472, thump(), 0.3)       # run-up steps
    add(m + 0.05, whoosh(0.5, 600, 2200, 0.5), 0.25)  # name card
    add(tr - 0.05, whoosh(1.05, 350, 3600, 0.22), 0.7)  # release + swing
    add(th, crack(), 0.9)
    add(th, boom(1.4, 120, 36, 0.4), 0.8)
for w in WIPES:
    add(w - 0.2, whoosh(0.4, 900, 3500, 0.5), 0.3)
# payoff: crowd swell + three card slams on the words
n = int(3.9 * SR); t = np.arange(n) / SR
crowd = lp(rng.standard_normal(n), 0.03) * np.sin(np.pi * np.minimum(t / 3.9, 1)) ** 1.2
add(26.69, crowd * 3.0, 0.5)
for t_ in (26.72, 27.52, 28.56):
    add(t_, boom(0.8, 150, 50, 0.6), 0.65)
# close: final slam on LETHAL with a long tail
add(31.60, boom(2.2, 140, 30, 0.6), 1.0)
add(31.60, crack(), 0.6)

buf /= max(1e-9, np.abs(buf).max()) / 0.85
out = (np.clip(buf, -1, 1) * 32767).astype("<i2")
with wave.open("assets/sfx.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print("sfx.wav", DUR, "s")
