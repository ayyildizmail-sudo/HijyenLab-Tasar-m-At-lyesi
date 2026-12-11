#!/usr/bin/env python3
"""Sadeleştirme TASLAĞI (11.12.2026 kararları) — yalnızca taslak üretir, derleme hattına bağlı değildir.

Kullanım: python3 araclar/taslak_sade.py <kaynak ana sayfa html> <çıktı html> [dil]
Kaynak: önizlemedeki ana sayfa (ör. wt-pages/ana-sayfa/index.html).

Yapı (sınıf/kimlik) üzerinden çalışır; dile bağlı metinler METIN[dil] sözlüğündedir.
Yeni sıra: açılış → referanslar → ürünler (baskısız kutusu + taşınan konular içinde) → atölye
→ tasarımdan pakete (4 adım, sade dil) → numune → belgeler (tek rozet şeridi) → SSS → iletişim.
Kaldırılan bölümler: baskısız (ürünlere katıldı), koku + oshibori kimler için, sıcak/soğuk. Pantone ve geri dönüşüm ana sayfada kalır.
"""
import json
import re
import sys

P = 'https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/'

METIN = {
    'tr': {
        'incele': 'İncele →',
        'kart_fiyat': 'Fiyat al →',
        'yr_vaat': ': Pantone C kodunuzu ya da logonuzu gönderin, ambalaj görseliniz 2 saatte hazır.',
        'yr_vaat_yeni': '.',
        'urun_fiyat': 'Logonuzla fiyat alın',
        'bz_bas': 'Logo şart değil:',
        'bz_metin': 'Bütün ürünlerimizi baskısız, beyaz ambalajda 1 koliden gönderiyoruz. Klişe ücreti yok, her çeşitten koli alınabilir.',
        'bz_koli': 'Koli: rulo 400 adet (25×25 cm’de 500) · katlı 625 · mendil 1.000 · oshibori 250',
        'bz_link': 'Baskısız fiyat isteyin →',
        'daha_bas': 'Daha fazlası:',
        'daha': [
            ('Koku seçenekleri', 'sayfa/blog/ifra-nedir-islak-havlu-kokulari/'),
            ('Sıcak ve soğuk servis', 'sayfa/sicak-soguk-havlu-servisi/'),
            ('Oshibori kimler için', 'sayfa/oshibori/'),
        ],
        'at_h2': 'Ambalajınızı tasarlayın,<br>fiyatınızı hemen görün',
        'at_giris': 'Ürününüzü seçin, logonuzu yükleyin; ambalajınızı ve fiyat teklifinizi anında görün. Üyelik yok, teklif bağlayıcı değil.',
        'at_sure': 'Üretim: tasarım onayından sonra yaklaşık 25 gün',
        'bk_h2': 'Tasarımdan pakete, hepsi bizde',
        'bk_giris': 'Her adım kendi tesisimizde; renk de süre de bizim kontrolümüzde.',
        'bk_adim': [
            ('Tasarımı onaylarsınız', 'Logonuzla ambalaj görselini ücretsiz hazırlarız; onaylayana kadar değişiklik ücretsiz.'),
            ('Baskı kalıbı hazırlanır', 'Kalıp bir kez yapılır; tekrar siparişte yeniden ücret alınmaz.'),
            ('Ambalajınız basılır', 'Kendi baskı hattımızda, onayladığınız renklerle basılır.'),
            ('Paketlenir, yola çıkar', 'Renkli ambalajlara koruyucu mat ya da parlak kaplama yapılır, her havlu tek tek paketlenir.'),
        ],
        'nm_giris': 'Kumaşı elinizde görün, sıcak ve serin deneyin. Numuneler ücretsiz, kargo bizden.',
        'nm_adim3': '<b>Kapınıza gelsin:</b> numune kutunuz kargoyla adresinize gönderilir, kargo masrafı bizden.',
        'sr_h2': 'Belgeli üretim, her ülkeye ihracat',
        'sr_giris': 'ISO belgeli üretimimizle ürünlerimizi her ülkeye gönderiyoruz.',
        'sss_not': 'Cevabını bulamadınız mı? <a href="#iletisim">Bize yazın →</a>',
        'sss_numune': 'Evet. İşletmenizi ve ilgilendiğiniz ürünleri yazın; numuneleriniz ücretsiz, kargo masrafı bizden.',
        'il_alt2_p': 'Bilgilerinizi yazın; mesajınız WhatsApp’tan bize ulaşır, size dönelim.',
        # SSS: kalacak soruların başlıklarından ayırt edici parçalar (sırayla)
        'sss_kalan': ['en az kaç adet', 'Fiyatı nasıl', 'Üretim ve teslim', 'Ücretsiz numune', 'Klişe ücreti',
                      'Logo dosyam yoksa', 'Fatura kesiyor'],
    },
}

KALDIR = ['hl-bz', 'hl-ek-u', 'hl-ss2']
SIRA = ['hl-ac', 'hl-ref', 'hl-urunler', 'hl-at', 'hl-bk', 'hl-ek-b', 'hl-nm', 'hl-sr', 'hl-sss', 'hl-il']


def bolumler(t):
    """{ilk sınıf: (başlangıç, bitiş)}; bölümler iç içe değildir."""
    d = {}
    for m in re.finditer(r'<section class="([^"\s]+)', t):
        e = t.find('</section>', m.start()) + len('</section>')
        d[m.group(1)] = (m.start(), e)
    return d


def sil(s, desen, n=None):
    s2, k = re.subn(desen, '', s, flags=re.S)
    if n is not None:
        assert k == n, (desen, k)
    return s2


def blok_sil(s, bas):
    """bas ile açılan <div>'i iç içe div'leri sayarak kapanışına kadar siler."""
    i = s.find(bas)
    assert i >= 0, bas
    j, d = i, 0
    for m in re.finditer(r'<div\b|</div>', s[i:]):
        d += 1 if m.group(0) == '<div' else -1
        if d == 0:
            j = i + m.end()
            break
    return s[:i].rstrip() + s[j:]


def baslik_etiketleri(s):
    # Başlığın hemen üstündeki küçük etiket (ürün kartlarındaki "60 gr/m²" etiketlerine dokunmaz)
    return re.sub(r'<span class="hl-etiket">[^<]*</span>\s*(?=<h2)', '', s)


def acilis(s, M):
    s = sil(s, r'\s*<div class="hl-ust">.*?</div>', 1)
    s = sil(s, r'\s*<p class="hl-alt">.*?</p>', 1)
    s = sil(s, r'\s*<div class="hl-liste".*?</button></div>', 1)
    s = sil(s, r'\s*<p class="hl-tkr">.*?</p>', 1)
    s = sil(s, r'\s*<nav class="hl-kisa".*?</nav>', 1)
    return s


def urunler(s, bz, M):
    # Isıtıcının WhatsApp düğmesi kalkar; diğer kartlarda küçük 'Fiyat al' bağlantısı (data-urun ön seçimi korunur)
    s = sil(s, r'\s*<a class="hl-kart-buton hl-ikincil"[^>]*>.*?</a>', 1)
    s = re.sub(r'<a class="hl-kart-buton"([^>]*data-urun="[^"]*"[^>]*)>.*?</a>',
               lambda m: f'<a class="hl-kart-buton hl-sd-kucuk"{m.group(1)}>{M["kart_fiyat"]}</a>', s, flags=re.S)
    s = re.sub(r'(<a class="hl-detay".*?</a>)(\s*<a class="hl-kart-buton hl-sd-kucuk".*?</a>)?',
               lambda m: f'<div class="hl-sd-ba">{m.group(1)}{m.group(2) or ""}</div>', s, flags=re.S)
    s = re.sub(r'(<a class="hl-detay"[^>]*>)[^<]*(</a>)', lambda m: m.group(1) + M['incele'] + m.group(2), s)
    # Baskısız bölümünden yalnızca bilgi kutusu
    gorsel = re.search(r'<img src="([^"]*baskisiz-rulo-islak-havlu\.webp)"', bz).group(1)
    daha = ' · '.join(f'<a href="{P}{u}">{a}</a>' for a, u in M['daha'])
    ek = (f'\n  <div class="hl-sd-bz" id="baskisiz"><img src="{gorsel}" alt="" width="580" height="306" loading="lazy">'
          f'<div><p class="hl-sd-bz-b"><b>{M["bz_bas"]}</b> {M["bz_metin"]}</p><p class="hl-sd-bz-k">{M["bz_koli"]}</p>'
          f'<a href="#iletisim">{M["bz_link"]}</a></div></div>'
          f'\n  <p class="hl-sd-fiyat"><a class="hl-fiyat-b" href="#hl-atolye-uygulama">{M["urun_fiyat"]}</a></p>'
          f'\n  <p class="hl-sd-daha"><b>{M["daha_bas"]}</b> {daha}</p>\n')
    i = s.rfind('</div>', 0, s.rfind('</div>'))  # .hl-ic kapanışından önce
    i = s.rfind('</section>')
    j = s.rfind('</div>', 0, i)
    return s[:j] + ek + s[j:]


def atolye(s, M):
    s = re.sub(r'(<h2 id="hl-at-b">).*?(</h2>)', lambda m: m.group(1) + M['at_h2'] + m.group(2), s, count=1, flags=re.S)
    s = re.sub(r'(<p class="hl-giris">).*?(</p>)', lambda m: m.group(1) + M['at_giris'] + m.group(2), s, count=1, flags=re.S)
    s = sil(s, r'\s*<ol class="hl-adim">.*?</ol>', 1)
    s = sil(s, r'\s*<p class="hl-guv">.*?</p>', 1)
    s = re.sub(r'(<p class="hl-sure">).*?(</p>)', lambda m: m.group(1) + M['at_sure'] + m.group(2), s, count=1, flags=re.S)
    s = sil(s, r'\s*<ul class="hl-tik">.*?</ul>', 1)
    s = sil(s, r'\s*<p class="hl-onay2">.*?</p>', 1)
    return s


def baski(s, M):
    s = re.sub(r'(<h2 id="hl-bka-b">).*?(</h2>)', lambda m: m.group(1) + M['bk_h2'] + m.group(2), s, count=1, flags=re.S)
    s = re.sub(r'(<p class="hl-giris">).*?(</p>)', lambda m: m.group(1) + M['bk_giris'] + m.group(2), s, count=1, flags=re.S)
    adimlar = iter(M['bk_adim'])

    def adim(m):
        h, p = next(adimlar)
        return f'<h3>{h}</h3><p>{p}</p>'
    s = re.sub(r'<h3>[^<]*</h3><p>.*?</p>', adim, s, flags=re.S)
    return s


def numune(s, M):
    s = sil(s, r'\s*<p class="hl-kanit">.*?</p>', 1)
    s = re.sub(r'(<p class="hl-giris">).*?(</p>)', lambda m: m.group(1) + M['nm_giris'] + m.group(2), s, count=1, flags=re.S)
    s = re.sub(r'<span><b>[^<]*</b> <span class="hl-kargo-gun">.*?</span>[^<]*</span>',
               '<span>' + M['nm_adim3'] + '</span>', s, count=1, flags=re.S)
    s = sil(s, r'\s*<a class="hl-b hl-wa".*?</a>', 1)
    s = sil(s, r'<script>[^<]*hl-kargo-gun.*?</script>', 1)
    return s


def belgeler(s, M):
    s = re.sub(r'(<h2 id="hl-sr-baslik">).*?(</h2>)', lambda m: m.group(1) + M['sr_h2'] + m.group(2), s, count=1, flags=re.S)
    s = re.sub(r'(<p class="hl-giris">).*?(</p>)', lambda m: m.group(1) + M['sr_giris'] + m.group(2), s, count=1, flags=re.S)
    s = sil(s, r'\s*<ul class="hl-maddeler">.*?</ul>', 1)
    s = sil(s, r'\s*<div class="hl-harita".*?</svg>\s*</div>', 1)
    return s


def sss(s, M):
    kalan = M['sss_kalan']
    def tut(m):
        bas = m.group(1)
        return m.group(0) if any(k in bas for k in kalan) else ''
    s = re.sub(r'\s*<details class="hl-s"><summary><span>(.*?)</span>.*?</details>', tut, s, flags=re.S)
    assert s.count('<details class="hl-s"') == len(kalan), s.count('<details class="hl-s"')
    s = re.sub(r'(Ücretsiz numune[^<]*</span><i aria-hidden="true"></i></summary><p>).*?(</p>)',
               lambda m: m.group(1) + M['sss_numune'] + m.group(2), s, count=1, flags=re.S)
    s = re.sub(r'(<p class="hl-not">).*?(</p>)', lambda m: m.group(1) + M['sss_not'] + m.group(2), s, count=1, flags=re.S)
    return s


def iletisim(s, M):
    s = sil(s, r'\s*<p class="hl-giris">.*?</p>', 1)
    s = re.sub(r'(<p class="hl-tekrar hl-kurumsal">)([^<]*)<a .*?</a>', r'\1\2', s, count=1, flags=re.S)
    s = re.sub(r'(<h3>[^<]*</h3><p>)[^<]*(</p>)', lambda m: m.group(1) + M['il_alt2_p'] + m.group(2), s, count=1)
    return s


def sss_semasi(t, M):
    """FAQPage JSON-LD'yi görünen sorularla eşitle."""
    def duz(m):
        try:
            d = json.loads(m.group(2))
        except Exception:
            return m.group(0)
        hedef = d if isinstance(d, dict) else None
        if not hedef or hedef.get('@type') != 'FAQPage':
            return m.group(0)
        q = [x for x in hedef['mainEntity'] if any(k in x['name'] for k in M['sss_kalan'])]
        for x in q:
            if 'Ücretsiz numune' in x['name']:
                x['acceptedAnswer']['text'] = M['sss_numune']
        hedef['mainEntity'] = q
        return m.group(1) + json.dumps(d, ensure_ascii=False) + m.group(3)
    return re.sub(r'(<script type="application/ld\+json">)(.*?)(</script>)', duz, t, flags=re.S)


STIL = '''<style id="hl-sade">/* sadeleştirme taslağı */
html body section.hl-ref,html body section.hl-at,html body section.hl-nm,html body section.hl-sss{background:#f4f8ff;background-image:none}
html body section.hl-urunler,html body section.hl-bk{background:#fff;background-image:none}
html body section.hl-ref .hl-l{mix-blend-mode:multiply}
html body .hl-urunler .hl-sd-bz{display:flex;gap:18px;align-items:center;margin:28px auto 0;max-width:900px;background:#f4f8ff;border:1px solid #dbe5f5;border-radius:16px;padding:16px 20px;font-family:Blinker,Helvetica,Arial,sans-serif}
html body .hl-urunler .hl-sd-bz img{width:150px;height:auto;flex:none}
html body .hl-urunler .hl-sd-bz p{margin:0 0 6px;font-size:16px;line-height:1.45;color:#383838}
html body .hl-urunler .hl-sd-bz .hl-sd-bz-k{font-size:14px;color:#5f6b76}
html body .hl-urunler .hl-sd-bz a{color:#1638c4;font-weight:700;text-decoration:none;display:inline-block;padding:8px 0}
html body .hl-urunler .hl-sd-fiyat{text-align:center;margin:28px 0 0}
html body .hl-urunler .hl-fiyat-b{display:inline-block;background:#a8420c;color:#fff;font:700 18px Blinker,Helvetica,Arial,sans-serif;padding:15px 34px;border-radius:999px;text-decoration:none}
html body .hl-urunler .hl-sd-daha{text-align:center;margin:22px auto 0;max-width:900px;font:16px/1.9 Blinker,Helvetica,Arial,sans-serif;color:#5f6b76}
html body .hl-urunler .hl-sd-daha a{color:#1638c4;text-decoration:none;font-weight:600;padding:10px 2px}
html body .hl-sr .hl-belgeler{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 18px;margin-top:18px}
html body .hl-sr .hl-belgeler>li{flex:0 0 auto;width:auto;max-width:150px;padding:0;background:none;border:0;box-shadow:none;font-size:13px;text-align:center;flex-direction:column;align-items:center;gap:6px}
html body .hl-sr .hl-belgeler .hl-muhur{width:64px;height:64px}
html body .hl-sr .hl-ust{display:block;text-align:center}
html body .hl-sr .hl-giris{margin-inline:auto;text-align:center}
html body .hl-sr{padding-block:44px}
html body .hl-il .hl-kanal em{display:none}
@media(max-width:760px){
 html body button.hl-yukari{display:none!important}
 html body .hl-urunler .hl-sd-bz{flex-direction:column;align-items:flex-start;text-align:left}
 html body .hl-urunler .hl-sd-bz img{width:120px}
 html body .hl-sr .hl-belgeler>li{max-width:76px;font-size:11.5px}
 html body .hl-sr .hl-belgeler .hl-muhur{width:52px;height:52px}
 html body .hl-il .hl-kartlar{gap:8px}
 html body .hl-il .hl-kartlar .hl-kanal{padding:10px 14px;min-height:0}
 html body .hl-il .hl-sosyal{display:none}
}
html body .hl-urunler .hl-kart-buton.hl-sd-kucuk{display:inline-flex!important;align-items:center;align-self:flex-start!important;min-height:44px;width:auto!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;color:#a8420c!important;font-weight:700;font-size:16px!important;text-decoration:underline;text-underline-offset:3px}
html body .hl-urunler .hl-sd-ba{display:flex;flex-wrap:wrap;align-items:center;gap:4px 22px;margin-top:auto;padding-top:8px}
html body .hl-urunler .hl-sd-ba .hl-detay{display:inline-flex;align-items:center;min-height:44px;line-height:1.2;margin:0!important;padding:0}
html body .hl-ek-b .hl-yr{margin-top:0}
html body .hl-ek-b .hl-yr .yr-yeni{position:static;display:inline-block;align-self:flex-start;margin:0 0 6px;background:#e3f6f6}
</style>
'''


def pantone(s, M):
    # Başlık üstü küçük etiket ve tekrar eden '2 saatte' vaadi kalkar
    s = re.sub(r'<span>[^<]*</span>(\s*<h3 id="hl-yr-b">)', r'\1', s, count=1)
    # 'Yeni · 2027' rozeti mockup'ın üstünden alınıp yazı tarafına, yılın üstüne taşınır
    s = re.sub(r'(<span class="yr-yeni">[^<]*</span>)(.*?<div class="yr-m">)', r'\2\1', s, count=1, flags=re.S)
    return s.replace(M['yr_vaat'], M['yr_vaat_yeni'])


def sadelestir(t, dil='tr'):
    M = METIN[dil]
    d = bolumler(t)
    for k in SIRA + KALDIR:
        assert k in d, k
    par = {k: t[a:b] for k, (a, b) in d.items()}
    bz = par['hl-bz']
    yeni = {
        'hl-ac': acilis(par['hl-ac'], M),
        'hl-ref': par['hl-ref'],
        'hl-urunler': urunler(par['hl-urunler'], bz, M),
        'hl-at': atolye(par['hl-at'], M),
        'hl-bk': baski(par['hl-bk'], M),
        'hl-ek-b': pantone(par['hl-ek-b'], M),
        'hl-nm': numune(par['hl-nm'], M),
        'hl-sr': belgeler(par['hl-sr'], M),
        'hl-sss': sss(par['hl-sss'], M),
        'hl-il': iletisim(par['hl-il'], M),
    }
    yeni = {k: baslik_etiketleri(v) for k, v in yeni.items()}
    a_ac, b_ac = d['hl-ac']
    ilk = min(a for a, _ in d.values())
    son = max(b for _, b in d.values())
    assert ilk == a_ac
    # Açılıştan sonraki alt şerit, yukarı düğmesi, çerez bandı ve ölçüm kodları (bölüm dışı) korunur
    ara = t[b_ac:d['hl-ref'][0]]
    ara = re.sub(r'<!-- HijyenLab · [^>]*-->\s*', '', ara)
    govde = yeni['hl-ac'] + ara + STIL + '\n'.join(yeni[k] for k in SIRA[1:])
    out = t[:ilk] + govde + t[son:]
    out = re.sub(r'<style id="hl-d4-sira">.*?</style>\n?', '', out, flags=re.S)
    out = sss_semasi(out, M)
    return out


if __name__ == '__main__':
    kay, cik = sys.argv[1], sys.argv[2]
    dil = sys.argv[3] if len(sys.argv) > 3 else 'tr'
    t = open(kay, encoding='utf-8').read()
    open(cik, 'w', encoding='utf-8').write(sadelestir(t, dil))
    print('yazıldı', cik)
