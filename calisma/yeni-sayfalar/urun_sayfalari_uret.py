# Ürün sayfaları (rulo, katlı, ıslak mendil) TR taslakları: Oshibori sayfasının şablonu ve stiliyle
import re, os, shutil, sys
K = '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma'
OSH = open(K + '/yeni-sayfalar/oshibori/kaynak-tr.html', encoding='utf-8').read()
STIL = re.search(r'<style>.*?</style>', OSH, re.S).group(0)
YUKARI = OSH[OSH.index('<button type="button" class="hl-yukari"'):]
FONT = '<link href="https://fonts.googleapis.com/css2?family=Blinker:wght@400;600;700&display=swap" rel="stylesheet">'
EK = '<style>.sv.o{background:linear-gradient(135deg,#f4f6fb,#e6ebf5)}.sv.o b{color:#5b6570}.olcu{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 4px}.olcu span{background:#fff;border:1px solid #dfe6f5;border-radius:14px;padding:8px 14px;font-weight:700;color:var(--lac)}.olcu span em{font-style:normal;display:block;font-size:12.5px;color:var(--gri);font-weight:600}.olcu span.on{background:var(--lac);color:#fff;border-color:var(--lac)}.olcu span.on em{color:#dfe6ff}.olcek3{display:grid;grid-template-columns:745fr 619fr 531fr;gap:14px;align-items:end;background:#fff;border-radius:22px;padding:18px 14px;box-shadow:0 8px 24px rgba(20,40,90,.07)}.olcek3>div{text-align:center;border-radius:14px;padding:8px 4px}.olcek3>div.on{background:var(--zemin);box-shadow:inset 0 0 0 2px var(--buz)}.olcek3 img{width:100%;height:auto;display:block}.olcek3 b{display:block;font-size:15px;line-height:1.25;color:#0b2286;margin-top:6px}.olcek3 span{display:block;font-size:13px;line-height:1.35;color:#5b6570}</style>'
L = lambda hl, t, st='': f'<a href="#" data-hl="{hl}" onclick="return false"{st}>{t}</a>'
KOKU = '''<section class="koku"><div class="ic">
  <div class="bas"><div><span class="etiket">Koku seçenekleri</span><h2 style="margin-top:12px">Kokusunu siz seçin</h2></div><p>Logolu {ad} dört koku arasından seçim yapın.</p></div>
  <div class="kg">
    <div class="kk f"><span class="rz">En çok tercih edilen</span><div class="y"><img src="g/koku-flambeau.png" alt="Flambeau çiçeği"></div><span class="ai">Çiçeksi</span><h3>Flambeau çiçeği</h3><p>Yumuşak, zarif bir çiçek ferahlığı</p></div>
    <div class="kk l"><div class="y"><img src="g/koku-limon.png" alt="Limon dilimi"></div><span class="ai">Narenciye</span><h3>Limon</h3><p>Klasik, canlı limon tazeliği</p></div>
    <div class="kk m"><div class="y"><img src="g/koku-mandalina.png" alt="Mandalina dilimi"></div><span class="ai">Narenciye</span><h3>Bodrum Mandalinası</h3><p>Tatlı, güneşli Ege mandalinası</p></div>
    <div class="kk c"><div class="y"><img src="g/koku-cay.png" alt="Yeşil çay yaprakları"></div><span class="ai">Ferah</span><h3>Yeşil Çay</h3><p>Temiz, dingin ve hafif</p></div>
  </div>
  <div class="kalt"><div><img src="g/ifra-logo.png" alt="IFRA logosu"><span><b>Kokularımız IFRA uyumludur.</b> Talep edilirse kolonyalı üretim de yapılabilir.</span></div><div><span class="art">+</span><span><b>Özel kokunuz mu var?</b> En az 20.000 adette markanıza özel koku hazırlıyoruz.</span></div></div>
</div></section>'''
SICAK = '''<section class="bolum z"><div class="ic"><h2>Sıcak ya da soğuk servis</h2><p>Aynı havlu, iki karşılama: kışın sıcak, yazın serin.</p>
  <div class="servis">
    <div class="sv s"><img src="g/isitici.jpg" alt="BM41 ıslak havlu ısıtıcısı"><div><b>70–80°C</b><h3>Sıcak havlu</h3><p>BM41 ısıtıcımız paketleri ambalajıyla birlikte termostatla yaklaşık 70–80°C'de sıcak tutar; 60–70 paket alır. Isıtıcı yoksa mikrodalgada ortalama 10 saniye.</p></div></div>
    <div class="sv c"><img src="g/buzdolabi.jpg" alt="Buzdolabında soğuk havlu"><div><b>+4°C</b><h3>Soğuk havlu</h3><p>Buzdolabında +4°C'de bekletilir; sıcak günlerde misafirinize ferahlık sunar.</p></div></div>
  </div><p style="margin-top:18px">''' + L('isitici', 'Islak havlu ısıtıcısını inceleyin →', ' style="color:var(--lac);font-weight:700"') + '''</p></div></section>'''
ADIMLAR = '''<section class="bolum"><div class="ic"><h2>Nasıl sipariş verilir?</h2>
  <div class="adimlar">
    <div class="adim"><h3>Logonuzu gönderin</h3><p>Dosya, fotoğraf ya da ekran görüntüsü yeterli.</p></div>
    <div class="adim"><h3>Ücretsiz tasarım</h3><p>Ambalaj görseliniz en geç 2 saatte hazır.</p></div>
    <div class="adim"><h3>Üretim</h3><p>Kendi tesisimizde; siz onay vermeden baskıya başlamıyoruz.</p></div>
    <div class="adim"><h3>Teslim</h3><p>Türkiye'nin her yerine ve dünyanın her ülkesine.</p></div>
  </div>
  <h2 style="margin-top:46px">Neden HijyenLab?</h2>
  <div class="rozetler"><span>Kendi tesisimizde üretim ve baskı</span><span>ISO 9001 · 14001 · 22000 · 45001</span><span>CE ve GMP uygun</span><span>IFRA uyumlu kokular</span><span>Ücretsiz numune, kargo bizden</span></div>
</div></section>'''


OLC = [('rulo', 'olcek-rulo-k.jpg', 745, 'Rulo ıslak havlu', 'Paket 17 cm · havlu 25×30 cm'), ('katli', 'olcek-katli-k.jpg', 619, 'Katlı ıslak havlu', 'Paket 14 cm · havlu 20×25 cm'), ('mendil', 'olcek-mendil-k.jpg', 531, 'Islak mendil', 'Paket 7×12 cm · mendil 16×18 cm')]


def olcek(kod):
    return '<div class="olcek3">' + ''.join(f'<div class="{"on" if k == kod else ""}"><img src="g/{g}" alt="{a} paketi"><b>{a}</b><span>{s}</span></div>' for k, g, w, a, s in OLC) + '</div>'


def sayfa(d):
    kart = ''.join(f'<div class="kart"><div class="ikon">{i}</div><h3>{h}</h3><p>{p}</p></div>' for i, h, p in d['neden'])
    kim = ''.join(f'<div class="kart"><div class="ikon">{i}</div><h3>{h}</h3><p>{p}</p></div>' for i, h, p in d['kimler'])
    tab = ''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a, b in d['teknik'])
    sss = ''.join(f'<details{" open" if n == 0 else ""}><summary>{q}</summary><p>{a}</p></details>' for n, (q, a) in enumerate(d['sss']))
    ilgili = ''.join(L(h, t) for h, t in d['ilgili'])
    return f'''<!doctype html><html lang="tr"><meta charset="utf-8"><!-- adres: {d["adres"]} -->
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{d["sekme"]}</title><meta name="claude:viewport-fit-sides" content="cover">
{FONT}
{STIL}
{EK}
<div class="not">Taslak önizleme · Yalnızca size özel, sitede yayında değil. Üst menü ve alt bilgi sitedeki WordPress temasından gelecek.</div>
<header class="wp"><div class="ic"><b>HijyenLab</b><nav><span>Ana sayfa</span><span>Ürünler ▾</span><span>Referanslar</span><span>Tasarım Atölyesi</span><span>İletişim</span></nav></div></header>
<main>
<div class="ic yol">{L("ana", "Ana sayfa")} › {L("urunler", "Ürünler")} › {d["kisa"]}</div>
<section class="ic kahraman">
  <div><span class="etiket">{d["etiket"]}</span>
  <h1>{d["h1"]}<small>{d["alt"]}</small></h1>
  <p>{d["giris"]}</p>
  {d.get("olcu", "")}
  {L("fiyat", "Logonuzla fiyat alın").replace("<a ", '<a class="btn f" ')}{L("numune", "Ücretsiz numune isteyin").replace("<a ", '<a class="btn b" ')}</div>
  <div class="gorsel"><img src="g/{d["kahraman_g"]}" alt="{d["kahraman_alt"]}"></div>
</section>
<section class="bolum z"><div class="ic iki">
  <div class="gorsel" style="background:#fff"><img src="g/{d["cift_g"]}" alt="{d["cift_alt"]}"></div>
  <div><h2>{d["ne_h"]}</h2>{d["ne_p"]}</div>
</div></section>
<section class="bolum"><div class="ic"><h2>{d["neden_h"]}</h2>
  <div class="kartlar">{kart}</div></div></section>
{KOKU.format(ad=d["koku_ad"])}
{d["servis"]}
<section class="bolum"><div class="ic iki">
  <div><h2>Teknik bilgiler</h2><table>{tab}</table></div>
  <div><h3 style="color:var(--lac);margin:0 0 10px;font-size:21px">Paketler gerçek boyut oranında</h3>{olcek(d["kod"])}</div>
</div></section>
<section class="bolum z"><div class="ic"><h2>Kimler için?</h2>
  <div class="kartlar">{kim}</div></div></section>
{ADIMLAR}
<section class="bolum z"><div class="ic"><h2>Sık sorulan sorular</h2>
  {sss}
  <div class="bant"><div><h2>{d["bant"]}</h2><p>En geç ertesi gün kargoda, kargo masrafı bizden.</p></div><div>{L("numune", "Ücretsiz numune isteyin").replace("<a ", '<a class="btn a" ')}{L("wa", "WhatsApp'tan yazın").replace("<a ", '<a class="btn w" ')}</div></div>
  <b style="color:var(--lac)">İlgili sayfalar</b><div class="ilgili">{ilgili}</div>
</div></section>
</main>
<footer class="alt">Alt bilgi (WordPress temasından)</footer>
{YUKARI}'''


RULO = dict(
    adres='/rulo-islak-havlu/', sekme='Rulo Islak Havlu Taslağı', kisa='Rulo ıslak havlu',
    etiket='En çok tercih edilen ürünümüz', h1='Logolu rulo ıslak havlu', alt='Rulo ıslak mendil · 25×30 cm ve diğer ölçüler',
    giris='Küçük paketten büyük havlu: 17 cm\'lik paketten 25×30 cm\'lik bir havlu çıkar. Yırtılmayan, tüy bırakmayan kumaşıyla misafirinizin ellerini tazeler; logonuz masada kalır.',
    olcu='<div class="olcu"><span>25×25<em>cm</em></span><span class="on">25×30<em>en çok tercih edilen</em></span><span>30×30<em>cm</em></span><span>30×35<em>cm</em></span></div>',
    kahraman_g='olcek-rulo.jpg', kahraman_alt='Logolu rulo ıslak havlu paketi, 25×30 cm',
    cift_g='rulo.jpg', cift_alt='Beyaz zeminli ve renkli zeminli logolu rulo ıslak havlu paketleri',
    ne_h='Rulo ıslak havlu nedir?',
    ne_p='<p>Rulo ıslak havlu, diğer adıyla rulo ıslak mendil, sarılarak tek tek paketlenmiş büyük bir ıslak havludur. Restoranlarda yemekten önce ya da sonra, otellerde karşılamada misafire sunulur.</p><p>HijyenLab rulo ıslak havlu, 60 gr/m² dokumasız (nonwoven) kumaştan üretilir. Bu kumaş sayesinde hem yumuşak hem dayanıklıdır; kullanırken yırtılmaz, tüy bırakmaz. Ölçüler açılmış havlunun ölçüsüdür.</p>',
    neden_h='Neden rulo ıslak havlu?',
    neden=[('✋', 'Büyük ve dayanıklı', '25×30 cm havlu; yırtılmaz, tüy bırakmaz.'), ('✓', 'Hijyenik', 'Tek tek paketli; her misafire yeni bir havlu.'),
           ('★', 'Markanız masada', 'Logonuz ambalajın üzerine basılır, beyaz ya da renkli zeminle.'), ('☀', 'Sıcak ya da soğuk', 'Isıtıcıda yaklaşık 70–80°C sıcak, buzdolabında +4°C serin.')],
    koku_ad='rulo ıslak havluda', servis=SICAK,
    teknik=[('Ölçüler', '25×25 · 25×30 · 30×30 · 30×35 cm (açılmış havlu)'), ('Paket', '17 cm, tek tek paketli'), ('Malzeme', '60 gr/m² dokumasız (nonwoven) kumaş'),
            ('Baskı', 'Logonuz ambalajın üzerine, beyaz ya da renkli zemin'), ('Koku', 'Flambeau, Limon, Bodrum Mandalinası, Yeşil Çay'),
            ('En az sipariş (logolu)', '5.200 adet · 25×25\'te 5.000 · renkli zeminde 10.000'), ('Baskısız', 'En az 1 koli (koli içi 400 adet · 25×25\'te 500)'),
            ('Üretim ve teslim', 'Onaydan sonra ~25 gün · tekrar siparişte ~20 gün'), ('Servis', 'Sıcak (yaklaşık 70–80°C) ya da soğuk (+4°C)')],
    kod='rulo',
    kimler=[('🍽', 'Restoranlar', 'Yemek öncesi ve sonrası; özellikle et, balık ve kebap restoranlarında.'), ('🏨', 'Oteller', 'Karşılamada, restoranda ve havuz başında.'),
            ('☕', 'Kafeler', 'Masada tazelik; logonuz her masada.'), ('🏢', 'Kurumlar ve şirketler', 'Toplantı, ikram ve etkinliklerde.')],
    sss=[('Rulo ıslak havlu ile ıslak mendil arasındaki fark nedir?', 'Rulo ıslak havlu 25×25 ile 30×35 cm arasında büyük bir havludur ve sarılarak paketlenir. Islak mendil 16×18 cm\'lik küçük bir mendildir, paketi 7×12 cm\'dir.'),
         ('Hangi ölçüyü seçmeliyim?', 'En çok tercih edilen ölçü 25×30 cm\'dir. Daha büyük bir havlu isterseniz 30×30 ya da 30×35 cm, daha ekonomik bir seçenek için 25×25 cm uygundur.'),
         ('Rulo ıslak havlu nasıl ısıtılır?', 'BM41 ıslak havlu ısıtıcısında ambalajıyla birlikte termostatla yaklaşık 70–80°C\'de sıcak tutulur. Isıtıcı yoksa mikrodalgada ortalama 10 saniyede ısınır.'),
         ('Logolu rulo ıslak havlu için en az kaç adet sipariş verilir?', 'Logolu siparişte en az 5.200 adet; 25×25 cm\'de 5.000, renkli zeminde 10.000 adet. Baskısız ürünlerde en az 1 koli yeterlidir.'),
         ('Ücretsiz numune alabilir miyim?', 'Evet. İşletmenizi yazın; numuneniz en geç ertesi gün kargoda, kargo masrafı bizden.'),
         ('Klişe ücreti her siparişte alınır mı?', 'Hayır. Klişe bir kez hazırlanır; aynı tasarımla tekrar siparişte yeniden ücret alınmaz.')],
    bant='Rulo ıslak havlu numunenizi hemen isteyin',
    ilgili=[('katli', 'Katlı ıslak havlu'), ('mendil', 'Logolu ıslak mendil'), ('osh', 'Oshibori'), ('isitici', 'Islak havlu ısıtıcısı'), ('sicak', 'Sıcak ve soğuk havlu servisi')])

KATLI = dict(
    adres='/katli-islak-havlu/', sekme='Katlı Islak Havlu Taslağı', kisa='Katlı ıslak havlu',
    etiket='20×25 cm · küçük paket', h1='Logolu katlı ıslak havlu', alt='14 cm\'lik paketten 20×25 cm havlu',
    giris='Rulo havluyla aynı kumaştan, katlanarak paketlenmiş 20×25 cm ıslak havlu. Küçük, yassı paketi masada az yer kaplar; logonuz misafirinizin elinde.',
    kahraman_g='olcek-katli.jpg', kahraman_alt='Logolu katlı ıslak havlu paketi, 20×25 cm',
    cift_g='katli.jpg', cift_alt='Beyaz zeminli ve renkli zeminli logolu katlı ıslak havlu paketleri',
    ne_h='Katlı ıslak havlu nedir?',
    ne_p='<p>Katlı ıslak havlu, sarılmak yerine katlanarak tek tek paketlenmiş bir ıslak havludur. Paketi rulo havludan küçük ve yassıdır; masada, tepside ve paket serviste kolayca yer bulur.</p><p>HijyenLab katlı ıslak havlu, rulo havlumuzla aynı 60 gr/m² dokumasız (nonwoven) kumaştan üretilir: yumuşak ve dayanıklıdır, kullanırken yırtılmaz, tüy bırakmaz.</p>',
    neden_h='Neden katlı ıslak havlu?',
    neden=[('▭', 'Küçük, yassı paket', '14 cm\'lik paket; masada ve tepside az yer kaplar.'), ('✋', 'Rulo kalitesinde kumaş', '60 gr/m² dokumasız kumaş; yırtılmaz, tüy bırakmaz.'),
           ('★', 'Markanız masada', 'Logonuz ambalajın üzerine basılır, beyaz ya da renkli zeminle.'), ('☀', 'Sıcak ya da soğuk', 'Isıtıcıda yaklaşık 70–80°C sıcak, buzdolabında +4°C serin.')],
    koku_ad='katlı ıslak havluda', servis=SICAK,
    teknik=[('Ölçü', '20×25 cm (açılmış havlu)'), ('Paket', '14 cm, tek tek paketli'), ('Malzeme', '60 gr/m² dokumasız (nonwoven) kumaş'),
            ('Baskı', 'Logonuz ambalajın üzerine, beyaz ya da renkli zemin'), ('Koku', 'Flambeau, Limon, Bodrum Mandalinası, Yeşil Çay'),
            ('En az sipariş (logolu)', '5.000 adet · renkli zeminde 10.000'), ('Baskısız', 'En az 1 koli (koli içi 625 adet)'),
            ('Üretim ve teslim', 'Onaydan sonra ~25 gün · tekrar siparişte ~20 gün'), ('Servis', 'Sıcak (yaklaşık 70–80°C) ya da soğuk (+4°C)')],
    kod='katli',
    kimler=[('🍽', 'Restoranlar', 'Yemek öncesi ve sonrası; masada az yer kaplayan bir seçenek.'), ('🛵', 'Paket servis', 'Yassı paketi sipariş poşetine kolayca girer.'),
            ('🏨', 'Oteller', 'Oda servisinde ve restoranda.'), ('🏢', 'Kurumlar ve şirketler', 'Yemekhanede, toplantıda ve ikramda.')],
    sss=[('Katlı ıslak havlu ile rulo ıslak havlu arasındaki fark nedir?', 'İkisi de aynı 60 gr/m² kumaştan üretilir. Rulo havlu sarılarak paketlenir ve 25×25 ile 30×35 cm arasında ölçüleri vardır; katlı havlu 20×25 cm\'dir ve katlanarak daha küçük, yassı bir pakete girer.'),
         ('Katlı ıslak havlu ısıtılabilir mi?', 'Evet. BM41 ısıtıcıda ambalajıyla birlikte yaklaşık 70–80°C\'de sıcak tutulur; ısıtıcı yoksa mikrodalgada ortalama 10 saniyede ısınır. Buzdolabında +4°C\'de soğuk da servis edilebilir.'),
         ('Logolu katlı ıslak havlu için en az kaç adet sipariş verilir?', 'Logolu siparişte en az 5.000 adet, renkli zeminde 10.000 adet. Baskısız ürünlerde en az 1 koli yeterlidir.'),
         ('Ücretsiz numune alabilir miyim?', 'Evet. İşletmenizi yazın; numuneniz en geç ertesi gün kargoda, kargo masrafı bizden.'),
         ('Klişe ücreti her siparişte alınır mı?', 'Hayır. Klişe bir kez hazırlanır; aynı tasarımla tekrar siparişte yeniden ücret alınmaz.')],
    bant='Katlı ıslak havlu numunenizi hemen isteyin',
    ilgili=[('rulo', 'Rulo ıslak havlu'), ('mendil', 'Logolu ıslak mendil'), ('osh', 'Oshibori'), ('isitici', 'Islak havlu ısıtıcısı')])

MENDIL_SERVIS = '''<section class="bolum z"><div class="ic"><h2>Nerede, nasıl kullanılır?</h2><p>Cebe sığan paketiyle ıslak mendil, markanızı masadan çıkıp müşterinizin yanına taşır.</p>
  <div class="servis">
    <div class="sv c"><img src="g/olcek-mendil.jpg" alt="Logolu ıslak mendil paketi"><div><b>2</b><h3>Paket serviste</h3><p>Her siparişe 2 ıslak mendil koymanız yeterli; logonuz müşterinizin sofrasına kadar gider.</p></div></div>
    <div class="sv o"><img src="g/mendil.jpg" alt="Beyaz ve renkli zeminli ıslak mendil paketleri"><div><b>7×12</b><h3>Masada ve promosyonda</h3><p>Küçük paketi masada az yer kaplar; fuar, etkinlik ve promosyonlarda çok tercih edilir.</p></div></div>
  </div><p style="margin-top:18px">Islak mendil oda sıcaklığında kullanılır; sıcak servis önerilmez. Sıcak servis için ''' + L('rulo', 'rulo ıslak havlu', ' style="color:var(--lac);font-weight:700"') + ', ' + L('katli', 'katlı ıslak havlu', ' style="color:var(--lac);font-weight:700"') + ' ya da ' + L('osh', 'Oshibori', ' style="color:var(--lac);font-weight:700"') + ''' kullanın.</p></div></section>'''

MENDIL = dict(
    adres='/logolu-islak-mendil/', sekme='Logolu Islak Mendil Taslağı', kisa='Logolu ıslak mendil',
    etiket='Cebe sığan paket · 7×12 cm', h1='Logolu ıslak mendil', alt='Restoran, paket servis ve promosyon için',
    giris='Cebe sığan 7×12 cm\'lik paketinden 16×18 cm\'lik bir mendil çıkar. Masada ve paket serviste markanızı müşterinizin yanına taşır; promosyon ürünü olarak da çok tercih edilir.',
    kahraman_g='olcek-mendil.jpg', kahraman_alt='Logolu ıslak mendil paketi, 7×12 cm',
    cift_g='mendil.jpg', cift_alt='Beyaz zeminli ve renkli zeminli logolu ıslak mendil paketleri',
    ne_h='Logolu ıslak mendil nedir?',
    ne_p='<p>Logolu ıslak mendil, ambalajının üzerine işletmenizin logosu basılmış, tek tek paketli küçük bir ıslak mendildir. Restoran ve kafelerde masada, paket serviste siparişin yanında, fuar ve etkinliklerde promosyon olarak dağıtılır.</p><p>HijyenLab ıslak mendil, 50 gr/m² dokumasız (nonwoven) kumaştan üretilir. Paketi 7×12 cm, açılınca 16×18 cm\'dir.</p>',
    neden_h='Neden logolu ıslak mendil?',
    neden=[('▢', 'Cebe sığar', '7×12 cm\'lik paket; masada, poşette ve cepte yer kaplamaz.'), ('🛵', 'Paket servise uygun', 'Her siparişe 2 mendil; markanız sofrada.'),
           ('★', 'Markanız elde', 'Logonuz ambalajın üzerine basılır, beyaz ya da renkli zeminle.'), ('🎁', 'Promosyon ürünü', 'Fuar, etkinlik ve kampanyalarda çok tercih edilir.')],
    koku_ad='ıslak mendilde', servis=MENDIL_SERVIS,
    teknik=[('Paket', '7×12 cm, tek tek paketli'), ('Açılmış ölçü', '16×18 cm'), ('Malzeme', '50 gr/m² dokumasız (nonwoven) kumaş'),
            ('Baskı', 'Logonuz ambalajın üzerine, beyaz ya da renkli zemin'), ('Koku', 'Flambeau, Limon, Bodrum Mandalinası, Yeşil Çay'),
            ('En az sipariş (logolu)', '10.000 adet'), ('Baskısız', 'En az 1 koli (koli içi 1.000 adet)'),
            ('Üretim ve teslim', 'Onaydan sonra ~25 gün · tekrar siparişte ~20 gün'), ('Kullanım', 'Oda sıcaklığında; sıcak servis önerilmez')],
    kod='mendil',
    kimler=[('🛵', 'Paket servis', 'Restoran, pide, kebap ve dönerciler; her siparişe 2 mendil.'), ('🍽', 'Restoran ve kafeler', 'Masada, hesapla birlikte ya da tatlıdan sonra.'),
            ('🎪', 'Fuar ve etkinlikler', 'Standınızda dağıtılan, akılda kalan bir promosyon.'), ('🏢', 'Şirketler ve kurumlar', 'Toplantı, kampanya ve kurumsal hediyelerde.')],
    sss=[('Islak mendil ile rulo ıslak havlu arasındaki fark nedir?', 'Islak mendil 16×18 cm\'lik küçük bir mendildir, paketi 7×12 cm\'dir. Rulo ıslak havlu ise 25×25 ile 30×35 cm arasında büyük bir havludur ve sarılarak paketlenir.'),
         ('Paket serviste sipariş başına kaç ıslak mendil koymalıyım?', 'Sipariş başına 2 ıslak mendil yeterlidir.'),
         ('Islak mendil ısıtılabilir mi?', 'Islak mendilde sıcak servis önerilmez; oda sıcaklığında kullanılır. Sıcak servis için rulo ıslak havlu, katlı ıslak havlu ya da Oshibori kullanın.'),
         ('Logolu ıslak mendil için en az kaç adet sipariş verilir?', 'Logolu siparişte en az 10.000 adet. Baskısız ıslak mendilde en az 1 koli (1.000 adet) yeterlidir.'),
         ('Ücretsiz numune alabilir miyim?', 'Evet. İşletmenizi yazın; numuneniz en geç ertesi gün kargoda, kargo masrafı bizden.'),
         ('Klişe ücreti her siparişte alınır mı?', 'Hayır. Klişe bir kez hazırlanır; aynı tasarımla tekrar siparişte yeniden ücret alınmaz.')],
    bant='Islak mendil numunenizi hemen isteyin',
    ilgili=[('rulo', 'Rulo ıslak havlu'), ('katli', 'Katlı ıslak havlu'), ('osh', 'Oshibori')])

GORSEL = {'olcek-rulo.jpg': 'sicak-soguk/g', 'olcek-katli.jpg': 'sicak-soguk/g', 'olcek-mendil.jpg': 'sicak-soguk/g', 'rulo.jpg': 'sicak-soguk/g', 'katli.jpg': 'sicak-soguk/g',
          'mendil.jpg': 'sicak-soguk/g', 'rulolar.png': 'sicak-soguk/g', 'buzdolabi.jpg': 'oshibori/g', 'isitici.jpg': 'oshibori/g', 'ifra-logo.png': 'oshibori/g',
          'koku-cay.png': 'oshibori/g', 'koku-flambeau.png': 'oshibori/g', 'koku-limon.png': 'oshibori/g', 'koku-mandalina.png': 'oshibori/g', 'olcek-rulo-k.jpg': '../blog/g', 'olcek-katli-k.jpg': '../blog/g', 'olcek-mendil-k.jpg': '../blog/g'}
for ad, d in [('rulo', RULO), ('katli', KATLI), ('mendil', MENDIL)]:
    o = f'{K}/yeni-sayfalar/{ad}'
    os.makedirs(o + '/g', exist_ok=True)
    h = sayfa(d)
    open(f'{o}/kaynak-tr.html', 'w', encoding='utf-8').write(h)
    for g in set(re.findall(r'src="g/([^"]+)"', h)):
        shutil.copy(f'{K}/yeni-sayfalar/{GORSEL[g]}/{g}', f'{o}/g/{g}')
    print(ad, len(h))
