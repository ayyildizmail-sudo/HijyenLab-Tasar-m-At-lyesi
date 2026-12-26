"""Tek sayfalık 'Referanslarımız' (A4): kurumlar ve işletmeler için bastığımız paketler, mockup üzerinde.

Kullanım (tanitim/ klasöründen): python araclar/referanslar.py && node referans_pdf.js
Görseller: varliklar/kurumsal/ (kurum örnek çalışmaları) ve varliklar/gercek/ (araclar/gercek_logolar.py).
Bütün müşterilerden referans izni alındı (kullanıcı teyidi).
"""
from html import escape as e
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]

# (görsel, ad); görsel "k:<ad>" = varliklar/kurumsal/<ad>.jpg, "c:<ad>" = varliklar/cesitler/<ad>_katli.jpg
GRUPLAR = [
    ("Oteller", [("k:ciragan", "Çırağan Palace"), ("k:fourseasons", "Four Seasons"), ("k:hilton", "Hilton"), ("k:marriott", "Marriott"),
                 ("k:sheraton", "Sheraton"), ("k:swissotel", "Swissôtel"), ("k:mandarin", "Mandarin Oriental"),
                 ("k:movenpick", "Mövenpick"), ("k:doubletree", "DoubleTree by Hilton"), ("k:rixos", "Rixos"),
                 ("k:titanic", "Titanic"), ("k:merit", "Merit"), ("k:divan", "Divan"), ("k:barut", "Barut Hotels"),
                 ("k:tui", "TUI Magic Life")]),
    ("Restoran, kafe ve güzellik", [("k:novikov", "Novikov Bodrum"), ("k:sahan", "Sahan"), ("k:lacivert", "Lacivert"), ("k:garson_sukru", "Garson Şükrü"),
                 ("k:gurkan_sef", "Gürkan Şef"), ("k:yedi_mehmet", "7 Mehmet"), ("c:kazancilar", "Tarihi Kazancılar"), ("c:sarihan", "Sarıhan Fresh"),
                 ("c:zehra_bora", "Zehra Bora")]),
    ("Kamu kurumları", [("k:ibb", "İstanbul Büyükşehir Bld."), ("k:istanbul_valiligi", "İstanbul Valiliği"),
                 ("k:ankara_bb", "Ankara Büyükşehir Bld."), ("k:ankara_valiligi", "Ankara Valiliği"),
                 ("k:cankaya", "Çankaya Belediyesi"), ("k:beykoz", "Beykoz Belediyesi"),
                 ("k:iletisim_baskanligi", "İletişim Başkanlığı"), ("k:tubitak_bilgem", "TÜBİTAK BİLGEM"),
                 ("k:botas", "BOTAŞ"), ("k:jandarma", "Jandarma Eğitim K."), ("k:sosyal_hizmetler", "Sosyal Hizmetler"),
                 ("k:kars_emniyet", "Kars Emniyet"), ("k:kars_polisevi", "Kars Polisevi"),
                 ("k:bodrum_ozel_egitim", "Bodrum Özel Eğitim M.")]),
    ("Şirketler", [("k:akbank", "Akbank"), ("k:denizbank", "DenizBank"), ("k:turk_telekom", "Türk Telekom"),
                 ("k:vestel", "Vestel"), ("k:petrol_ofisi", "Petrol Ofisi"), ("k:total", "Total"),
                 ("k:stone", "Stone Group"), ("k:cevheri", "Cevheri"), ("c:orkun", "Orkun Group")]),
]

CSS = """@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Inter",sans-serif;color:#2C3640;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.s{width:210mm;height:297mm;position:relative;overflow:hidden}
.bas{background:#DEE5F9;border-bottom:1.6mm solid #1638C4;padding:10mm 16mm 6mm;display:flex;justify-content:space-between;align-items:flex-end}
.bas img{width:38mm}.bas h1{font-family:"Inter Display","Inter",sans-serif;font-size:22pt;color:#0B2286;text-align:right;line-height:1.1}
.bas h1 span{display:block;font-size:10pt;font-weight:500;color:#1638C4;margin-top:1mm}
.ic{padding:5mm 16mm 0}h2{font-size:11pt;color:#0B2286;margin:4.5mm 0 2mm;display:flex;justify-content:space-between;align-items:baseline}
h2 span{font-size:8.5pt;font-weight:400;color:#5F6B76}
.g8{display:grid;grid-template-columns:repeat(7,1fr);gap:1.4mm 2.4mm}.g8 figcaption{font-size:6.8pt}.g8 img{aspect-ratio:1.75;object-fit:cover}.g3b{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm 14mm;padding:0 10mm}.g3b img{aspect-ratio:2.1;object-fit:contain}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:1mm 3mm}
figure{text-align:center}figure img{width:100%;display:block}.g3 img{aspect-ratio:1.6;object-fit:cover}.g4 img{aspect-ratio:1.7;object-fit:contain}
figcaption{font-size:7.6pt;font-weight:600;color:#0B2286;line-height:1.2;margin-top:.3mm}
.alt{position:absolute;left:0;right:0;bottom:0;background:#0B2286;color:#F4F8FF;padding:4mm 16mm;display:flex;justify-content:space-between;align-items:center;font-size:9pt}
.alt b{color:#fff;font-size:10pt}.alt .qr>span{white-space:nowrap}.not{position:absolute;left:16mm;right:16mm;bottom:21mm;font-size:7pt;color:#5F6B76}
.alt{gap:6mm}.alt a{color:inherit;text-decoration:none}.alt .qr{display:flex;align-items:center;gap:3mm}.alt .qr img{width:15mm;height:15mm;background:#fff;padding:1.6mm;border-radius:1mm;display:block}.alt .vq{position:relative;color:#fff;text-decoration:none}.alt .vq i{position:absolute;left:-3mm;right:-3mm;top:100%;text-align:center;font-style:normal;font-size:6pt;margin-top:.4mm;white-space:nowrap}.alt{padding:3mm 12mm 3mm 16mm}
.vaka{display:grid;grid-template-columns:62mm 1fr;gap:6mm;align-items:center;border:1px solid #E6EBF5;border-radius:3mm;padding:5mm 6mm;margin-top:6mm;background:#F4F8FF}
.vaka img{width:100%;display:block}.vaka small{font-size:8pt;font-weight:600;color:#1638C4;text-transform:uppercase;letter-spacing:.08em}
.vaka h3{font-size:15pt;color:#0B2286;margin:1mm 0 2mm}.vaka p{font-size:10pt;line-height:1.45;color:#2C3640}.vaka p+p{margin-top:1.5mm}
.giris{font-size:11pt;line-height:1.5;color:#2C3640;margin-top:6mm}"""


def kart(gorsel, isim):
    tur, ad = gorsel.split(":")
    if (KOK / f"varliklar/cesitler/{ad}_katli.jpg").exists():   # sıkı kırpılmış katlı paket tercih edilir
        tur = "c"
    yol = f"varliklar/kurumsal/{ad}.jpg" if tur == "k" else f"varliklar/cesitler/{ad}_katli.jpg"
    return f'<figure><img src="{yol}" alt="{e(isim)}"><figcaption>{e(isim)}</figcaption></figure>'


VAKALAR = [  # Hakan Bey teyidi, 10 Aralık 2026. Rakam yazılmaz.
    ("Restoran", "Novikov Bodrum", "varliklar/cesitler/novikov_katli.jpg",
     "Markasının kırmızı zemininde, logolu ve tek tek paketli ıslak havlu.",
     "Yemekten sonra masaya bırakılıyor; misafirin masadan kalkmadan önce gördüğü son şey Novikov'un logosu."),
    ("Otel", "Hilton", "varliklar/vaka/hilton_renkli.jpg",
     "Renkli zeminli, logolu ve tek tek paketli ıslak havlu.",
     "Restoranlarda, odalarda, havuz başında ve plajda misafire aynı tasarımla sunuluyor."),
    ("Otel ve spa", "Çırağan Palace Kempinski", "varliklar/cesitler/ciragan_katli.jpg",
     "Koyu renkli zemin üzerinde, sarayın logosuyla tek tek paketli ıslak havlu.",
     "Restoranlardan odalara, havuzdan spa ve hamama kadar otelin her alanında kullanılıyor."),
]

ALT = ('<div class="alt"><span><b>Logonuzu gönderin; görseli en geç 2 saatte, ücretsiz.</b></span>'
       '<span class="qr"><span><a href="tel:+905425699869">0 (542) 569 98 69</a> · '
       '<a href="mailto:info@hijyenlab.com">info@hijyenlab.com</a> · <a href="https://hijyenlab.com">hijyenlab.com</a></span>'
       '<a href="https://hijyenlab.com"><img src="varliklar/qr_hijyenlab.svg" alt="hijyenlab.com QR kodu"></a>'
       '<a class="vq" href="https://www.instagram.com/hijyenlab/reel/DhPrnO8RfKr/"><img src="varliklar/qr_video.svg" alt="Video QR kodu"><i>Videoyu izleyin</i></a></span></div>')


def vaka_karti(sektor, ad, gorsel, urun, kullanim):
    return (f'<div class="vaka"><img src="{gorsel}" alt="{e(ad)} logolu ıslak havlu"><div><small>{e(sektor)}</small>'
            f'<h3>{e(ad)}</h3><p>{e(urun)}</p><p>{e(kullanim)}</p></div></div>')


def sayfa():
    bolumler = "".join(f'<h2>{e(b)}</h2><div class="g8">' + "".join(kart(g, i) for g, i in l) + "</div>"
                       for b, l in GRUPLAR)
    bas = '<div class="bas"><img src="varliklar/hijyenlab_logo.svg" alt="HijyenLab"><h1>{}<span>{}</span></h1></div>'
    return (f'<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Logolu Islak Havlu Referansları | HijyenLab</title>'
            f'<style>{CSS}</style></head><body><section class="s">'
            + bas.format("Referanslarımız", "Müşterilerimiz için ürettiğimiz logolu ıslak havlu ve mendiller")
            + f'<div class="ic">{bolumler}</div>'
            f'<p class="not">Logolar müşterilerimizin izniyle kullanılmıştır; markalar sahiplerine aittir. Görseller baskılı paketlerin temsili sunumudur.</p>'
            + ALT + '</section><section class="s">'
            + bas.format("Müşterilerimiz nasıl kullanıyor", "Üç işletme, üç kullanım")
            + '<div class="ic"><p class="giris">Aynı ürün, her işletmede kendi markasının rengiyle ve kendi misafirinin '
            'anında. Sizin işletmeniz için de logolu paketin görselini ücretsiz hazırlayalım.</p>'
            + "".join(vaka_karti(*v) for v in VAKALAR) + '</div>'
            '<p class="not">Bilgiler müşterilerimizin izniyle paylaşılmıştır. Görseller baskılı paketlerin temsili sunumudur.</p>'
            + ALT + '</section></body></html>')


if __name__ == "__main__":
    (KOK / "referanslar.html").write_text(sayfa(), encoding="utf-8")
    print("hazır: referanslar.html")
