# Ana sayfa teslim dosyalarına (10 dil) ürün sayfası bağlantılarını ekler:
# rulo, katlı ve ıslak mendil kartlarına "yakından tanıyın" bağlantısı + alt menüye üç ürün sayfası.
# Ürün sayfaları yeni sayfalarla aynı gün yayına alınır (kullanıcı onayı 06.12).
# Kullanım: python3 baglantilar_urun.py <ceviri3 klasörü> [teslim klasörü]
import re, sys, json
C3 = sys.argv[1]
T = sys.argv[2] if len(sys.argv) > 2 else '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/teslim'
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg']
META = {'tr': json.load(open(f'{C3}/meta.json'))}
for L in DILLER[1:]:
    META[L] = json.load(open(f'{C3}/{L}.json'))['meta']
# (rulo kartı, katlı kartı, mendil kartı, alt menü: rulo, katlı, mendil)
MET = {
 'tr': ('Rulo ıslak havluyu yakından tanıyın →', 'Katlı ıslak havluyu yakından tanıyın →', 'Islak mendili yakından tanıyın →', 'Rulo ıslak havlu', 'Katlı ıslak havlu', 'Logolu ıslak mendil'),
 'en': ('Discover the roll wet towel →', 'Discover the folded wet towel →', 'Discover the wet wipe →', 'Roll wet towel', 'Folded wet towel', 'Wet wipe'),
 'de': ('Das feuchte Rolltuch näher kennenlernen →', 'Das gefaltete Feuchttuch näher kennenlernen →', 'Das Erfrischungstuch näher kennenlernen →', 'Feuchtes Rolltuch', 'Gefaltetes Feuchttuch', 'Erfrischungstuch'),
 'fr': ('Découvrir la serviette humide en rouleau →', 'Découvrir la serviette humide pliée →', 'Découvrir la lingette humide →', 'Serviette humide en rouleau', 'Serviette humide pliée', 'Lingette humide'),
 'es': ('Conozca la toalla húmeda en rollo →', 'Conozca la toalla húmeda plegada →', 'Conozca la toallita húmeda →', 'Toalla húmeda en rollo', 'Toalla húmeda plegada', 'Toallita húmeda'),
 'ru': ('Подробнее о рулонном полотенце →', 'Подробнее о сложенном полотенце →', 'Подробнее о влажной салфетке →', 'Рулонное влажное полотенце', 'Сложенное влажное полотенце', 'Влажная салфетка'),
 'ro': ('Descoperiți șervețelul umed rulou →', 'Descoperiți șervețelul umed pliat →', 'Descoperiți șervețelul umed în plic →', 'Șervețel umed rulou', 'Șervețel umed pliat', 'Șervețel umed în plic'),
 'ar': ('تعرّفوا على المنشفة المبللة الملفوفة ←', 'تعرّفوا على المنشفة المبللة المطوية ←', 'تعرّفوا على المنديل المبلل ←', 'منشفة مبللة ملفوفة', 'منشفة مبللة مطوية', 'منديل مبلل'),
 'el': ('Γνωρίστε την υγρή πετσέτα ρολό →', 'Γνωρίστε τη διπλωμένη υγρή πετσέτα →', 'Γνωρίστε το υγρό μαντηλάκι →', 'Υγρή πετσέτα ρολό', 'Διπλωμένη υγρή πετσέτα', 'Υγρό μαντηλάκι'),
 'bg': ('Повече за навитата мокра кърпа →', 'Повече за сгънатата мокра кърпа →', 'Повече за мократа кърпичка →', 'Навита мокра кърпа', 'Сгъната мокра кърпа', 'Мокра кърпичка'),
}
for L in DILLER:
    p = f'{T}/hijyenlab-ana-sayfa-{L}.html'
    t = open(p, encoding='utf-8').read()
    if 'data-hl-urun="rulo"' in t:
        print(L, 'zaten var'); continue
    m = MET[L]; a = [META[L][k]['adres'] for k in ('rulo', 'katli', 'mendil')]
    for kod, i in (('BM12', 0), ('BM545', 1), ('BM21', 2)):
        k = re.search(r'<a class="hl-kart-buton" href="[^"]*" data-urun="' + kod + '"', t)
        assert k, (L, kod)
        t = t[:k.start()] + f'<a class="hl-detay" data-hl-urun="{("rulo", "katli", "mendil")[i]}" href="{a[i]}">{m[i]}</a>\n        ' + t[k.start():]
    n = re.search(r'(<nav class="hl-alt-k"[^>]*>.*?)(</nav>)', t, re.S)
    assert n, (L, 'alt menü')
    ek = ''.join(f'<a href="{a[i]}">{m[3 + i]}</a>' for i in range(3))
    t = t[:n.end(1)] + ek + t[n.end(1):]
    assert 'id="hl-detay"' in t, (L, 'hl-detay stili yok')
    open(p, 'w', encoding='utf-8').write(t)
    print(L, 'tamam')
