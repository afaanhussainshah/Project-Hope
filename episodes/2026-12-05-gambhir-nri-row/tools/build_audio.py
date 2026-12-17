"""Builds assets/mix.wav: voiceover pieces + Gambhir presser snippets + gag/hit SFX, laid on the reel timeline.
Run from the episode folder:  python tools/build_audio.py
"""
import math, subprocess, wave
import numpy as np

SR = 44100
DUR = 36.0
VO = "assets/voiceover.mp3"
GAM = "assets/clips/gambhir-short.mp3"
rng = np.random.default_rng(2026)


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


vo, gam = load(VO), load(GAM)
buf = np.zeros(int(SR * DUR), dtype=np.float32)


def put(t, x, g=1.0):
    i = int(t * SR)
    x = x[: max(0, len(buf) - i)]
    buf[i:i + len(x)] += x * g


def cut(src, a, b, fade=0.012):
    x = src[int(a * SR):int(b * SR)].copy()
    n = int(fade * SR)
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    return x


def rms(x):
    return float(np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)))


# ---- speech: (source, in, out, at) ----
VOSEG = [(0.00, 6.10, 0.00), (6.08, 7.22, 9.45), (7.20, 11.40, 12.30), (11.36, 15.80, 19.60), (15.76, 19.52, 25.55), (19.60, 22.28, 32.95)]
GSEG = [(14.28, 16.30, 6.20), (19.70, 20.80, 8.22), (47.06, 48.56, 10.70), (47.06, 48.56, 18.00), (55.64, 56.99, 29.40)]
vref = rms(vo)
gain_g = vref / rms(np.concatenate([cut(gam, a, b) for a, b, _ in GSEG]))
for a, b, t in VOSEG:
    put(t, cut(vo, a, b))
for a, b, t in GSEG:
    put(t, cut(gam, a, b), gain_g)


# ---- synth sfx ----
def env_decay(n, k=6.0):
    return np.exp(-k * np.linspace(0, 1, n))


def thud(d=0.3, f0=120, f1=42):
    n = int(d * SR); x = np.linspace(0, 1, n)
    f = f1 + (f0 - f1) * np.exp(-6 * x)
    return (np.sin(np.cumsum(2 * np.pi * f / SR)) * np.exp(-5.5 * x)).astype(np.float32)


def band(d, lo, hi, shape="hann"):
    n = int(d * SR); w = rng.uniform(-1, 1, n)
    spec = np.fft.rfft(w); fr = np.fft.rfftfreq(n, 1 / SR)
    spec[(fr < lo) | (fr > hi)] = 0
    y = np.fft.irfft(spec, n)
    y /= np.max(np.abs(y)) + 1e-9
    x = np.linspace(0, 1, n)
    e = np.sin(np.pi * x) ** 2 if shape == "hann" else np.exp(-7 * x)
    return (y * e).astype(np.float32)


def whoosh(d=0.36):
    return band(d, 300, 2400) * 0.8


def rip(d=0.4):
    y = band(d, 900, 6000, "decay")
    gate = np.repeat(0.25 + rng.random(len(y) // 90 + 1), 90)[: len(y)]
    return y * gate


def tone(d, f0, f1, wob=0.0, k=3.0):
    n = int(d * SR); x = np.linspace(0, 1, n)
    f = f0 + (f1 - f0) * x + wob * np.sin(2 * np.pi * 14 * x * d)
    return (np.sin(np.cumsum(2 * np.pi * f / SR)) * np.exp(-k * x) * np.minimum(1, x * 200)).astype(np.float32)


boing = lambda: tone(0.5, 220, 520, wob=90, k=4)
slide_down = lambda: tone(0.85, 1300, 260, k=1.2) * 0.5
squeal = lambda: tone(0.22, 2600, 2900, k=2) * 0.12

H = [
    # wipes
    *[(t - 0.15, whoosh(), 0.55) for t in (6.15, 12.25, 19.55, 25.5, 32.9)],
    # hook: portraits pop, roasted punch
    (1.12, thud(0.25), 0.5), (1.95, thud(0.2), 0.35), (2.1, thud(0.2), 0.35), (2.25, thud(0.2), 0.35),
    # TV cut-ins
    (6.15, squeal(), 1.0), (29.35, squeal(), 1.0), (8.3, thud(0.2), 0.4), (8.55, thud(0.2), 0.4),
    # bag rips + SO-CALLED stamps
    (10.75, rip(), 0.7), (11.0, thud(0.4, 150, 40), 0.9), (18.05, rip(), 0.7), (18.3, thud(0.4, 150, 40), 0.9),
    (25.9, rip(), 0.7), (26.3, thud(0.3, 150, 40), 0.6), (26.42, boing(), 0.5),
    # score cards
    (13.74, thud(), 0.65), (15.26, thud(), 0.65), (21.2, thud(), 0.65), (22.64, thud(), 0.65),
    (27.5, thud(), 0.6), (28.35, thud(0.4, 150, 40), 0.9), (28.4, band(0.9, 400, 3000), 0.35),
    # gag 1 Kohli: the cards bonk his head
    (17.15, thud(0.3, 160, 50), 0.8), (17.2, boing(), 0.35),
    # gag 2 Gavaskar sinks
    (24.55, slide_down(), 1.0),
    # gag 3 chase
    *[(30.95 + k * 0.11, band(0.06, 1800, 7000), 0.5) for k in range(16)], (31.05, boing(), 0.4), (32.55, whoosh(0.3), 0.5),
    # close: tickets
    (33.03, thud(0.25), 0.6), (33.7, thud(0.25), 0.6), (35.7, thud(), 0.4),
]
for t, x, g in H:
    put(t, x, g)

buf /= max(1.0, float(np.max(np.abs(buf))) / 0.89)
pcm = (np.clip(buf, -1, 1) * 32767).astype("<i2")
with wave.open("assets/mix.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("mix.wav", DUR, "s, gambhir gain", round(gain_g, 2))
