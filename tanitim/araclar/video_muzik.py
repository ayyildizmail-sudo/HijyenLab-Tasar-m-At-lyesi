"""Tanıtım videosu için fon müziği (tamamen burada sentezlenir; telifsiz, örnek/kayıt kullanılmaz).

Sakin, kurumsal bir akor dizisi (Re majör: D–A–Bm–G), yumuşak pad, Karplus-Strong arpej, bas ve hafif ritim.
Sahne geçişleri 4 ölçüde bir değil; müzik akışkan kalsın diye sahnelere kilitlenmez. Son 3 saniyede yavaşça söner.

Kullanım (tanitim/ klasöründen): python araclar/video_muzik.py [süre_sn]  ->  video/_muzik.wav
"""
import sys
import wave
from pathlib import Path

import numpy as np
from scipy.signal import lfilter

SR = 48000
BPM = 96
VURUS = 60 / BPM
OLCU = 4 * VURUS
KOK = Path(__file__).resolve().parents[1]

# MIDI notaları: akor (kök, üçlü, beşli) + bas
AKORLAR = [(62, 66, 69, 50), (61, 64, 69, 45), (62, 66, 71, 47), (62, 67, 71, 43)]  # D, A/C#, Bm, G
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
rng = np.random.default_rng(7)


def zarf(n, atak, birak):
    e = np.ones(n)
    a, r = int(atak * SR), int(birak * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e


def alcak_gecis(x, kesim):
    a = np.exp(-2 * np.pi * kesim / SR)
    return lfilter([1 - a], [1, -a], x)


def pad(frekanslar, sure):
    n = int(sure * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for f in frekanslar:
        for sapma in (-0.12, 0.0, 0.11):          # hafif akortsuz üç ses: geniş, sıcak doku
            ff = f * 2 ** (sapma / 12)
            faz = rng.uniform(0, 2 * np.pi)
            y += (2 / np.pi) * np.arcsin(np.sin(2 * np.pi * ff * t + faz))   # üçgen dalga
    y = alcak_gecis(y, 2200)
    return y * zarf(n, 0.9, 1.0) / (len(frekanslar) * 3)


def pluck(f, sure, parlaklik=0.5):
    n = int(sure * SR); p = int(SR / f)
    tampon = rng.uniform(-1, 1, p); y = np.zeros(n)
    tampon = alcak_gecis(tampon, 3000 + 4000 * parlaklik)
    for i in range(n):                              # Karplus-Strong
        y[i] = tampon[i % p]
        tampon[i % p] = 0.996 * 0.5 * (tampon[i % p] + tampon[(i + 1) % p])
    return y * zarf(n, 0.002, 0.05)


def bas(f, sure):
    n = int(sure * SR); t = np.arange(n) / SR
    y = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)
    return y * zarf(n, 0.02, 0.4) * np.exp(-t * 0.6)


def kick(sure=0.35):
    n = int(sure * SR); t = np.arange(n) / SR
    f = 50 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def hat(sure=0.08):
    n = int(sure * SR)
    g = rng.uniform(-1, 1, n)
    g = g - alcak_gecis(g, 7000)                    # yüksek geçiren
    return g * np.exp(-np.arange(n) / SR * 60)


def ekle(iz, ses, bas_sn, kazanc=1.0):
    i = int(bas_sn * SR)
    if i >= len(iz): return
    j = min(len(iz), i + len(ses))
    iz[i:j] += ses[:j - i] * kazanc


def reverb(x, karisim=0.25):
    y = np.zeros_like(x)
    for gecikme, g in ((1557, .84), (1617, .83), (1491, .84), (1422, .82), (1277, .83), (1356, .82)):
        b = np.zeros(gecikme + 1); b[gecikme] = 1
        a = np.zeros(gecikme + 1); a[0] = 1; a[gecikme] = -g
        y += lfilter(b, a, x)
    for gecikme, g in ((225, .5), (556, .5)):        # allpass
        b = np.zeros(gecikme + 1); b[0] = -g; b[gecikme] = 1
        a = np.zeros(gecikme + 1); a[0] = 1; a[gecikme] = -g
        y = lfilter(b, a, y)
    y = alcak_gecis(y, 5000)
    return x * (1 - karisim) + y / 6 * karisim * 2


def muzik(sure):
    n = int(sure * SR)
    L, R = np.zeros(n), np.zeros(n)
    olcu_sayisi = int(np.ceil(sure / OLCU))
    desen = [0, 1, 2, 4, 2, 1, 0, 2]                # arpej sırası (akor sesleri + oktav)
    for o in range(olcu_sayisi):
        t0 = o * OLCU
        k1, k2, k3, b = AKORLAR[o % 4]
        son = t0 + OLCU >= sure - 3.2
        p = pad([hz(k1), hz(k2), hz(k3), hz(k1 + 12)], OLCU + (3.5 if son else 1.0))
        ekle(L, p, t0, .38); ekle(R, p, t0, .38)
        ekle(L, bas(hz(b), OLCU), t0, .13); ekle(R, bas(hz(b), OLCU), t0, .13)
        if son:
            break
        if o >= 1:                                   # arpej 2. ölçüde girer
            sesler = [k1 + 12, k2 + 12, k3 + 12, k1 + 24, k3 + 24]
            for i, d in enumerate(desen):
                pl = pluck(hz(sesler[d]), VURUS * 1.6, parlaklik=.4 + .2 * (i % 2))
                aci = .35 + .3 * ((i % 4) / 3)       # hafif sağ-sol gezinme
                ekle(L, pl, t0 + i * VURUS / 2, .6 * (1 - aci) * 2)
                ekle(R, pl, t0 + i * VURUS / 2, .6 * aci * 2)
        if o >= 2:                                   # ritim 3. ölçüde girer
            for v in (0, 2):
                ekle(L, kick(), t0 + v * VURUS, .22); ekle(R, kick(), t0 + v * VURUS, .22)
        if o >= 4:
            for v in range(4):
                h = hat()
                ekle(L, h, t0 + (v + .5) * VURUS, .09); ekle(R, h, t0 + (v + .5) * VURUS, .12)
    L, R = reverb(L), reverb(R)
    L, R = L - alcak_gecis(L, 45), R - alcak_gecis(R, 45)   # 45 Hz altı uğultuyu kes
    kar = np.ones(n)
    kar[:int(.6 * SR)] = np.linspace(0, 1, int(.6 * SR))
    kar[-int(3 * SR):] *= np.linspace(1, 0, int(3 * SR)) ** 1.5
    st = np.stack([L * kar, R * kar], 1)
    return st / np.max(np.abs(st)) * 0.89


if __name__ == "__main__":
    sure = float(sys.argv[1]) if len(sys.argv) > 1 else 36.0
    ses = (muzik(sure) * 32767).astype("<i2")
    cikti = KOK / "video" / "_muzik.wav"
    with wave.open(str(cikti), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(ses.tobytes())
    print("hazır:", cikti)
