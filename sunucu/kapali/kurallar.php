<?php
// Talep kuralları: server/lead-service.mjs ile birebir aynı sonucu verir (tests/php-server.test.mjs ikisini karşılaştırır).
// Ürün sayıları kurallar.json'dan okunur; o dosyayı scripts/sync-commercial-rules.mjs üretir, elle değiştirilmez.
const HL_IZIN = 'lead-v1';
const HL_DILLER = ['en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'];
const HL_PALET_KOLI = 36;
// Tarayıcıdaki (JavaScript) boşluk karakterleri; PHP'nin trim() işlevi yalnız bir kısmını tanır.
const HL_BOSLUK = '\x{09}-\x{0d}\x{20}\x{a0}\x{1680}\x{2000}-\x{200a}\x{2028}\x{2029}\x{202f}\x{205f}\x{3000}\x{feff}';

function hl_ticari() {
    static $k = null;
    if ($k === null) $k = json_decode((string) file_get_contents(__DIR__ . '/kurallar.json'), true);
    if (!is_array($k)) throw new RuntimeException('kurallar.json');
    return $k;
}
function hl_kirp($v) { return preg_replace('/^[' . HL_BOSLUK . ']+|[' . HL_BOSLUK . ']+$/Du', '', $v); }
// Uzunluk tarayıcıdaki gibi sayılır (emoji 2 sayılır).
function hl_uzunluk($v) { return (int) preg_match_all('/[^\x80-\xBF]/', $v) + (int) preg_match_all('/[\xF0-\xF7]/', $v); }
function hl_metin($v, $enCok, $enAz = 0) {
    return is_string($v) && hl_uzunluk($v) <= $enCok && hl_uzunluk(hl_kirp($v)) >= $enAz && !preg_match('/[\x00-\x08\x0b\x0c\x0e-\x1f]/', $v);
}
function hl_renk($v) { return is_string($v) && preg_match('/^#[0-9a-f]{6}$/iD', $v) === 1; }
function hl_tam($v, $alanlar) {
    if (!($v instanceof stdClass)) return false;
    $var = array_map('strval', array_keys(get_object_vars($v)));
    return count($var) === count($alanlar) && !array_diff($var, $alanlar);
}
function hl_var($v, $alan) { return $v instanceof stdClass && property_exists($v, $alan); }
function hl_arasi($v, $a, $b) { return is_int($v) && $v >= $a && $v <= $b; }
// 5200.0 tarayıcıda tam sayıdır; PHP'de de öyle sayılsın.
function hl_sayilar($v) {
    if (is_float($v)) return floor($v) === $v && abs($v) <= 9007199254740991 ? (int) $v : $v;
    if (is_array($v)) return array_map('hl_sayilar', $v);
    if ($v instanceof stdClass) { foreach (get_object_vars($v) as $k => $x) $v->{$k} = hl_sayilar($x); }
    return $v;
}

function hl_tasarim_gecerli($v) {
    if (!($v instanceof stdClass)) return false;
    $ek = [];
    foreach (['quoteGround', 'inkCount', 'frontTextStyle', 'groundPantone', 'originalInkCount', 'finish'] as $a) if (hl_var($v, $a)) $ek[] = $a;
    if (!hl_tam($v, array_merge(['background', 'frontInkColors', 'frontText', 'frontFont', 'rearText', 'rearInkColor', 'qrEnabled', 'qrUrl'], $ek))) return false;
    if (hl_var($v, 'quoteGround') && !in_array($v->quoteGround, ['white', 'colored'], true)) return false;
    if (hl_var($v, 'inkCount') && !hl_arasi($v->inkCount, 0, 6)) return false;
    if (hl_var($v, 'finish') && !in_array($v->finish, ['matte', 'gloss'], true)) return false;
    if (hl_var($v, 'originalInkCount') && !hl_arasi($v->originalInkCount, 1, 12)) return false;
    if (hl_var($v, 'groundPantone') && !(hl_metin($v->groundPantone, 40, 1) && !preg_match('/[\r\n\t]/', $v->groundPantone))) return false;
    if (hl_var($v, 'frontTextStyle') && !(in_array($v->frontTextStyle, ['simple', 'classic', 'bold'], true)
        && $v->frontFont === ($v->frontTextStyle === 'classic' ? 'serif' : 'sans-serif') && hl_metin($v->frontText, 240, 1))) return false;
    if (!hl_renk($v->background) || !is_array($v->frontInkColors) || count($v->frontInkColors) > 8) return false;
    foreach ($v->frontInkColors as $r) if (!hl_renk($r)) return false;
    return hl_metin($v->frontText, 500) && in_array($v->frontFont, ['sans-serif', 'serif', 'monospace', 'cursive'], true) && hl_metin($v->rearText, 1000)
        && ($v->rearInkColor === '' || hl_renk($v->rearInkColor)) && is_bool($v->qrEnabled) && hl_metin($v->qrUrl, 2048);
}
// Görselsiz fiyat akışı: yalnız müşterinin beyan ettiği zemin ve renk sayısı.
function hl_beyan_mi($v) { return hl_var($v, 'source') && $v->source === 'declared'; }
function hl_beyan_gecerli($v) {
    return hl_tam($v, array_merge(['source', 'ground', 'inkCount'], hl_var($v, 'finish') ? ['finish'] : []))
        && (!hl_var($v, 'finish') || in_array($v->finish, ['matte', 'gloss'], true)) && in_array($v->ground, ['white', 'colored'], true) && hl_arasi($v->inkCount, 1, 3);
}
function hl_ozel_koku_olur($v) {
    $k = hl_ticari();
    return $v->printMode === 'printed' || (in_array($v->productId, $k['products'], true) && $k['unprintedFragrance'][$v->productId] === null);
}
function hl_ozel_koku_adet($urun) { $k = hl_ticari()['customFragranceMinimum']; return isset($k[(string) $urun]) ? $k[(string) $urun] : $k['BM12']; }
function hl_ozel_koku_palet($urun) { $k = hl_ticari()['customFragrancePallets']; return isset($k[(string) $urun]) ? $k[(string) $urun] : $k['BM12']; }
function hl_koli_ici($urun) { $k = hl_ticari()['cartons']; return is_string($urun) && isset($k[$urun]) ? $k[$urun] : 0; }

function hl_pazar_gecerli($v) {
    $m = $v->market;
    if (!hl_tam($m, ['lang', 'country', 'cartons', 'customFragrance'])) return false;
    if (!(in_array($m->lang, HL_DILLER, true) || $m->lang === 'tr') || !is_string($m->country) || !preg_match('/^[A-Z]{2}$/D', $m->country) || !hl_metin($m->customFragrance, 60)) return false;
    if (!hl_arasi($m->cartons, 1, 2000)) return false;
    $koli = hl_koli_ici($v->productId);
    if (!$koli || $v->quantity !== $m->cartons * $koli) return false;
    return hl_kirp($m->customFragrance) === '' || ($m->cartons >= hl_ozel_koku_palet($v->productId) * HL_PALET_KOLI
        && $v->fragrance === null && $v->kind === 'contact_request' && hl_ozel_koku_olur($v));
}

function hl_talep_gecerli($v) {
    $k = hl_ticari();
    $ek = [];
    foreach (['heaterQuantity', 'market', 'customFragrance', 'quoteCode', 'quoteTotal'] as $a) if (hl_var($v, $a)) $ek[] = $a;
    if (!hl_tam($v, array_merge(['requestId', 'kind', 'printMode', 'consent', 'productId', 'quantity', 'fragrance', 'contact', 'design'], $ek))) return false;
    if (!in_array($v->printMode, ['printed', 'unprinted'], true) || !in_array($v->kind, ['complete', 'contact_request'], true)) return false;
    if (!is_string($v->requestId) || !preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iD', $v->requestId)) return false;
    if (!hl_tam($v->consent, ['accepted', 'version']) || $v->consent->accepted !== true || $v->consent->version !== HL_IZIN) return false;
    $eksik = $v->kind === 'contact_request'; $baskisiz = $v->printMode === 'unprinted'; $yd = hl_var($v, 'market'); $beyan = hl_beyan_mi($v->design);

    $ozel = '';
    if (hl_var($v, 'customFragrance')) {
        if ($yd || !hl_metin($v->customFragrance, 60)) return false;
        $ozel = hl_kirp($v->customFragrance);
    }
    if ($ozel !== '' && ($v->fragrance !== null || !hl_ozel_koku_olur($v) || ($v->quantity !== null && $v->quantity < hl_ozel_koku_adet(is_string($v->productId) ? $v->productId : '')))) return false;

    if (!(in_array($v->productId, $k['products'], true) || ($eksik && $v->productId === null))) return false;
    if (!(hl_arasi($v->quantity, 1, 1000000) || ($eksik && $v->quantity === null))) return false;
    if (!(in_array($v->fragrance, $k['fragrances'], true) || (($eksik || $ozel !== '') && $v->fragrance === null))) return false;
    if ($baskisiz ? $v->design !== null : !(($eksik && $v->design === null) || ($beyan ? hl_beyan_gecerli($v->design) : hl_tasarim_gecerli($v->design)))) return false;

    $sabit = $v->productId === null ? null : $k['unprintedFragrance'][$v->productId];
    if ($baskisiz && $sabit && $v->fragrance !== null && $v->fragrance !== $sabit) return false;
    if ($baskisiz && $v->quantity !== null) { $koli = hl_koli_ici($v->productId); if (!$koli || $v->quantity < $koli || $v->quantity % $koli !== 0) return false; }
    if ($yd && !hl_pazar_gecerli($v)) return false;
    if (!$yd && !$eksik && !$baskisiz && $v->quantity < $k['minimumWhite'][$v->productId]) return false;
    if (!$yd && !$eksik && $beyan && $v->design->ground === 'colored' && $v->quantity < $k['minimumColored'][$v->productId]) return false;
    // Isıtıcı: 1–20 adet, ıslak mendil (BM21) ile birlikte olmaz.
    if (hl_var($v, 'heaterQuantity') && $v->heaterQuantity !== null && (!hl_arasi($v->heaterQuantity, 1, 20) || $v->productId === null || $v->productId === 'BM21')) return false;

    $c = $v->contact;
    if (!hl_tam($c, ['companyName', 'contactName', 'phone', 'email', 'province', 'district']) || !hl_metin($c->companyName, 120, $eksik && !$yd ? 0 : 1)
        || !hl_metin($c->contactName, 120, 1) || !hl_metin($c->email, 254) || !hl_metin($c->province, 80) || !hl_metin($c->district, 80)) return false;
    $rakam = is_string($c->phone) ? strlen(preg_replace('/[^0-9]/', '', $c->phone)) : 0;
    $telefon = hl_metin($c->phone, 32, 1) && preg_match('/^\+?[0-9 ()-]+$/D', $c->phone) && $rakam >= 7 && $rakam <= 15;
    $eposta = preg_match('/^[^' . HL_BOSLUK . '@]+@[^' . HL_BOSLUK . '@]+\.[^' . HL_BOSLUK . '@]+$/Du', $c->email) === 1;
    // Yurt dışı: e-posta zorunlu, telefon isteğe bağlı. Türkiye: telefon zorunlu, e-posta isteğe bağlı.
    if ($yd) return $eposta && ($c->phone === '' || $telefon) && $c->province === '' && $c->district === '';
    return $telefon && ($c->email === '' || $eposta);
}
function hl_teklif_kodu($v) { return is_string($v) && preg_match('/^HL-[A-HJ-NP-Z2-9]{6}$/D', $v) ? $v : null; }
// Müşterinin ekranındaki tutar (kuruş). Yalnız Türkiye tam talebinde; geçersizse yok sayılır, talebi reddettirmez.
function hl_tutar($v) {
    $q = hl_var($v, 'quoteTotal') ? $v->quoteTotal : null;
    // heaterKurus: ısıtıcının TL tutarı (kargosuyla); totalKurus'a dahil değildir.
    $isi = is_object($q) && hl_var($q, 'heaterKurus');
    if ($isi && !(hl_var($v, 'heaterQuantity') && $v->heaterQuantity && hl_arasi($q->heaterKurus, 1, 100000000000))) return null;
    return $v->kind === 'complete' && !hl_var($v, 'market') && hl_tam($q, array_merge(['totalKurus', 'plateIncluded'], $isi ? ['heaterKurus'] : [])) && hl_arasi($q->totalKurus, 1, 100000000000) && is_bool($q->plateIncluded) ? $q : null;
}

// ---- İçerik kuralı (frontend/content-safety.js) ----
const HL_YASAK = ['siktir git', 'orospu çocuğu', 'fuck you', 'motherfucker', 'son of a bitch', 'fick dich', 'hurensohn', 'va te faire foutre', 'hijo de puta', 'vaffanculo', 'сука блядь', 'иди нахуй', 'ابن القحبة'];
function hl_sade($v) {
    if (class_exists('Normalizer')) { $n = Normalizer::normalize($v, Normalizer::FORM_KC); if ($n !== false) $v = $n; }
    $v = function_exists('mb_strtolower') ? mb_strtolower($v, 'UTF-8') : strtolower($v);
    $v = preg_replace(['/\x{130}/u', '/[\x{200b}-\x{200f}\x{202a}-\x{202e}\x{2060}-\x{206f}\x{feff}]/u', '/i\x{307}/u', '/[' . HL_BOSLUK . ']+/u'], ['i', '', 'i', ' '], $v);
    return hl_kirp($v);
}
function hl_harfler($v) { return preg_replace('/[^\p{L}\p{N}]/u', '', hl_sade($v)); }
function hl_alinti_mi($v) {
    $v = hl_kirp(preg_replace('/[.!?…]+$/Du', '', $v));
    foreach ([['"', '"'], ["'", "'"], ['“', '”'], ['‘', '’'], ['«', '»'], ['‹', '›'], ['„', '“'], ['「', '」'], ['『', '』']] as $c)
        if (strlen($v) > strlen($c[0]) + strlen($c[1]) && strncmp($v, $c[0], strlen($c[0])) === 0 && substr($v, -strlen($c[1])) === $c[1]) return true;
    return false;
}
function hl_metin_durumu($v) {
    $s = hl_sade($v);
    if ($s === '') return 'temiz';
    $harf = hl_harfler($s);
    foreach (HL_YASAK as $y) if ($harf === hl_harfler($y)) return hl_alinti_mi($s) ? 'bak' : 'yasak';
    foreach (HL_YASAK as $y) {
        $p = hl_sade($y); $i = strpos($s, $p);
        if ($i !== false && !preg_match('/[\p{L}\p{N}]$/Du', substr($s, 0, $i)) && !preg_match('/^[\p{L}\p{N}]/u', substr($s, $i + strlen($p)))) return 'bak';
    }
    return 'temiz';
}
function hl_icerik($v) {
    $sonuc = 'temiz';
    foreach ($v as $x) {
        $d = is_string($x) ? hl_metin_durumu($x) : (is_array($x) || $x instanceof stdClass ? hl_icerik($x) : 'temiz');
        if ($d === 'yasak') return $d;
        if ($d === 'bak') $sonuc = $d;
    }
    return $sonuc;
}

// ---- Satış paneline giden talep (server/lead-forward.mjs + kendi sunucu ekleri) ----
const HL_URUNLER = [
    'BM12' => '25 × 30 cm Rulo Islak Havlu', 'BM11' => '30 × 30 cm Rulo Islak Havlu', 'BM13' => '30 × 35 cm Rulo Islak Havlu', 'BM15' => '25 × 25 cm Rulo Islak Havlu',
    'BM21' => '7 × 12 cm Islak Mendil', 'BM545' => '20 × 25 cm Katlı Islak Havlu', 'OSHIBORI' => 'Oshibori · 22,5 × 24,5 cm Pamuk Havlu',
];
const HL_KOKULAR = ['flambau' => 'Flambeau', 'green_tea' => 'Yeşil Çay', 'bodrum_mandarin' => 'Bodrum Mandalinası', 'lemon' => 'Limon'];
// Müşterinin yazdığı alan tek satırda kalır: içindeki satır sonu panel notuna sahte satır ekleyemez.
function hl_tek_satir($v) { return is_string($v) ? hl_kirp(preg_replace('/[' . HL_BOSLUK . '\x{85}]+/u', ' ', $v)) : ''; }

function hl_tl($kurus) { return number_format($kurus / 100, 2, ',', '.') . ' TL'; }
function hl_panel_talebi($v, $id, $tekrar = '') {
    $c = $v->contact; $yd = hl_var($v, 'market') ? $v->market : null; $baskisiz = $v->printMode === 'unprinted'; $d = $baskisiz ? null : $v->design;
    $koku = hl_var($v, 'customFragrance') && $v->customFragrance !== '' ? $v->customFragrance : ($yd ? $yd->customFragrance : '');
    $koku = hl_tek_satir($koku); $tutar = hl_tutar($v);
    $n = [$tekrar === '' ? '' : 'Tekrar: ' . $tekrar, 'Baskı: ' . ($baskisiz ? 'Baskısız' : 'Logolu / baskılı')];
    $n[] = $koku !== '' ? 'Özel koku: ' . $koku : ($v->fragrance ? 'Koku: ' . HL_KOKULAR[$v->fragrance] : '');
    if ($tutar) $n[] = 'Müşterinin gördüğü tutar: ' . hl_tl($tutar->totalKurus) . ' (KDV' . ($tutar->plateIncluded ? '' : ' ve klişe') . ' hariç)';
    if ($d) {
        $zemin = hl_beyan_mi($d) ? $d->ground : (hl_var($d, 'quoteGround') ? $d->quoteGround : ''); $fon = hl_var($d, 'background') ? $d->background : '';
        $ton = hl_var($d, 'groundPantone') ? ' (Pantone ' . $d->groundPantone . ')' : ($fon !== '' && strtolower($fon) !== '#ffffff' ? ' (' . $fon . ')' : '');
        if ($zemin !== '') $n[] = 'Zemin: ' . ($zemin === 'white' ? 'Beyaz' : 'Renkli' . $ton);
        if (hl_var($d, 'finish')) $n[] = 'Ambalaj kaplaması: ' . ($d->finish === 'gloss' ? 'Parlak selefon' : 'Mat selefon');
        if (hl_var($d, 'inkCount')) $n[] = 'Baskı rengi sayısı: ' . $d->inkCount . ($zemin === 'colored' ? ' (renkli zemin dahil)' : '');
    }
    if ($yd) $n[] = 'Yurt dışı · dil ' . $yd->lang;
    if (hl_var($v, 'heaterQuantity') && $v->heaterQuantity) $n[] = 'Isıtıcı: ' . $v->heaterQuantity . ' adet' . ($tutar && hl_var($tutar, 'heaterKurus') ? ' · ' . hl_tl($tutar->heaterKurus) . ' (KDV hariç, kargosu dahil; görülen tutara ek)' : '');
    $n[] = 'Atölye talep no: ' . $id;
    // Uzun olabilen yazılar en sonda: panel notu 4000 karakterde keser.
    if ($d && !hl_beyan_mi($d)) {
        if (hl_tek_satir($d->frontText) !== '') $n[] = 'Ön yazı: ' . hl_tek_satir($d->frontText);
        if (hl_tek_satir($d->rearText) !== '') $n[] = 'Arka yazı: ' . hl_tek_satir($d->rearText);
        if ($d->frontInkColors) $n[] = 'Logo renkleri: ' . implode(', ', $d->frontInkColors);
        if ($d->qrEnabled && hl_tek_satir($d->qrUrl) !== '') $n[] = 'QR bağlantısı: ' . hl_tek_satir($d->qrUrl);
    }
    $not = implode("\n", array_filter($n, function ($x) { return $x !== ''; }));
    if (preg_match('/^.{4000}/su', $not, $m)) $not = $m[0];
    $yer = array_filter([hl_tek_satir($c->province), hl_tek_satir($c->district)], function ($x) { return $x !== ''; });
    $kod = hl_var($v, 'quoteCode') ? hl_teklif_kodu($v->quoteCode) : null;
    return [
        'musteri_izni' => true, 'firma' => hl_tek_satir($c->companyName), 'ad' => hl_tek_satir($c->contactName), 'eposta' => hl_tek_satir($c->email), 'telefon' => hl_tek_satir($c->phone),
        'sehir' => $yd ? $yd->country : implode(' / ', $yer), 'urun' => $v->productId === null ? '' : HL_URUNLER[$v->productId],
        'adet' => $yd ? $yd->cartons . ' koli' : ($v->quantity ? (string) $v->quantity : ''), 'not' => $not, 'tasarim_no' => $kod === null ? $id : $kod,
    ];
}
