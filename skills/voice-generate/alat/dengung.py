"""Dengung ("mmm" pelan) di jeda bicara: pita 400-4000 Hz sepi, tetapi nada rendah tetap berbunyi.
python dengung.py berkas.wav ...            -> daftar jeda yang berdengung
python dengung.py json berkas.wav           -> {"jeda": total jeda, "lama": total yang berdengung}
python dengung.py bersih masuk.wav keluar.wav -> dengungnya diredam; panjang berkas tetap, jadi waktu tiap kata tidak bergeser
Masukan WAV 16 bit; butuh numpy."""
import sys, json, wave
import numpy as np
BATAS = -32  # dB terhadap suara bicaranya; di atas ini dengungnya terdengar

def baca(p):
    w = wave.open(p); assert w.getsampwidth() == 2, 'ubah dulu ke WAV 16 bit'
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).mean(1) / 32768, w.getframerate()

def cari(x, r, mini=.22):
    h = r // 100; n = r // 25; W = np.hanning(n); S = np.array([np.abs(np.fft.rfft(x[i:i + n] * W)) ** 2 for i in range(0, len(x) - n, h)])
    q = lambda a, b: 10 * np.log10(S[:, int(a * n / r):int(b * n / r)].sum(1) + 1e-9); lo, hi = q(75, 350), q(400, 4000); sepi = hi < np.percentile(hi, 95) - 30; o = []; i = 0
    while i < len(S):
        if not sepi[i]: i += 1; continue
        j = i
        while j < len(S) and sepi[j]: j += 1
        if (j - i) * .01 >= mini: o.append((round(i * .01 + .02, 2), round(j * .01 + .01, 2), round(float(np.median(lo[i:j]) - np.percentile(lo, 95)), 1)))
        i = j
    return o

def bersih(x, r):
    x = x.copy()
    for a, b, d in cari(x, r):
        i, j = int((a + .05) * r), int((b - .04) * r)
        if d <= BATAS or j <= i: continue
        g = np.full(j - i, .006); f = min(int(.06 * r), (j - i) // 2); g[:f] = np.linspace(1, .006, f); g[-f:] = np.linspace(.006, 1, f); x[i:j] *= g
    return x

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'json':
        o = cari(*baca(a[1])); print(json.dumps({'jeda': round(sum(v - u for u, v, _ in o), 2), 'lama': round(sum(v - u for u, v, d in o if d > BATAS), 2)}))
    elif a[0] == 'bersih':
        x, r = baca(a[1]); y = bersih(x, r)
        with wave.open(a[2], 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(r); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
        print('jeda berdengung diredam:', sum(d > BATAS for *_, d in cari(x, r)))
    else:
        for p in a: o = cari(*baca(p)); print(p, 'berdengung:', [z for z in o if z[2] > BATAS] or '-', f'dari {len(o)} jeda')
