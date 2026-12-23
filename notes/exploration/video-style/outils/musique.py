"""Musique d'un film. Demande numpy et ffmpeg.
  python3 musique.py ecoute <morceau> [tempo min] [tempo max]  tempo (cherché entre 100 et 180), durée d'une mesure, niveau toutes les 4 mesures
  python3 musique.py coupe  <morceau> <départ s> <durée s> <sortie.m4a> [fondu de fin s]
La coupe est un seul passage continu : ne jamais recoller deux passages (consigne de Perig).
Le départ se choisit pour que le moment fort du morceau tombe sur le moment fort du film."""
import subprocess, sys
import numpy as np
def lire(f, sr, ch, *a): return np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, *a, '-ac', str(ch), '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').reshape(-1, ch)
if len(sys.argv) < 3: sys.exit(__doc__)
if sys.argv[1] == 'ecoute':
    sr, H = 22050, 256; x = lire(sys.argv[2], sr, 1)[:, 0]; w = np.hanning(1024).astype('f4'); f = np.fft.rfftfreq(1024, 1 / sr)
    P = np.concatenate([np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x[i:i + 2 ** 21 + 1023], 1024)[::H] * w, axis=1)).astype('f4') for i in range(0, len(x) - 1024, 2 ** 21)]).T
    d = np.maximum(0, np.diff(np.log1p(50 * P), axis=1)); e = d[f < 130].sum(0) + .3 * d.sum(0); fr = sr / H
    def peigne(b):
        p = 60 / b * fr; k = np.arange(int(len(e) / p) - 1); return max((e[np.minimum((o + k * p).round().astype(int), len(e) - 1)].mean(), o) for o in np.arange(0, p, 1))
    lo, hi = (float(sys.argv[3]), float(sys.argv[4])) if len(sys.argv) > 4 else (100, 180); C = sorted(((peigne(b)[0], b) for b in np.arange(lo, hi, .25)), reverse=True); T = []
    for v, b in C:
        if len(T) < 3 and all(abs(b - t) > 2 for t in T): T.append(b)
    B = max((peigne(b)[0], b) for b in np.arange(T[0] - .4, T[0] + .4, .02))[1]; o = peigne(B)[1] / fr; m = 240 / B
    print(f'durée {len(x) / sr:.1f} s ; {B:.2f} temps par minute (autres candidats : {T[1]:.1f}, {T[2]:.1f}) ; premier temps {o:.2f} s ; une mesure = {m:.3f} s')
    print('Lecture : « grave » qui monte = la batterie ou la basse entre ; « grave » qui tombe = suspension. En décibels.')
    for i in range(int((len(x) / sr - o) / m / 4)):
        a = int((o + i * 4 * m) * sr); s = x[a:a + int(4 * m * sr)]; F = np.abs(np.fft.rfft(s)) ** 2; q = np.fft.rfftfreq(len(s), 1 / sr); g = lambda l, h: 10 * np.log10(F[(q >= l) & (q < h)].sum() / len(s) ** 2 + 1e-12)
        print(f'{o + i * 4 * m:6.1f} s  tout {20 * np.log10(s.std() + 1e-9):6.1f}  grave {g(30, 120):6.1f}  milieu {g(300, 2000):6.1f}  aigu {g(5000, 11000):6.1f}')
elif sys.argv[1] == 'coupe':
    f, a, d, out = sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]; F = float(sys.argv[6]) if len(sys.argv) > 6 else 8; sr = 48000
    x = lire(f, sr, 2, '-ss', str(a), '-t', str(d)).copy(); n = int(min(1.5, d / 4) * sr); k = int(min(F, d / 2) * sr)
    if len(x) < d * sr - sr / 10: sys.exit(f'le morceau est trop court : {len(x) / sr:.1f} s à partir de {a} s, il en faut {d}')
    if a > 0: x[:n] *= np.linspace(0, 1, n)[:, None]
    x[-k:] *= (np.cos(np.linspace(0, np.pi / 2, k)) ** 1.6)[:, None]
    x *= min(10 ** (-17 / 20) / x.std(), 4)  # niveau moyen des sept premières vidéos, environ -17 dB
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', '-', '-af', 'alimiter=limit=0.9:level=false', '-c:a', 'aac', '-b:a', '192k', out], input=x.astype('f4').tobytes(), check=True); print(out, f'{d:.1f} s')
else: sys.exit(__doc__)
