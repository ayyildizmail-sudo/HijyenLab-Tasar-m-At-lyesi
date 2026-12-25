"""Mail okuma (IMAP), gönderme (SMTP) ve yardımcı kontroller.

- Gelen kutusu salt okunur açılır, mailler BODY.PEEK[] ile çekilir: hiçbir mail "okundu" olmaz.
- Son işlenen UID ve UIDVALIDITY saklanır; ayrıca Message-ID ile tekrar önlenir.
- Okunamayan mail kutuyu durdurmaz: kenara ayrılır, diğerlerine geçilir, sonraki kontrollerde yeniden denenir.
- Gönderilen mail IMAP "Gönderilmiş" klasörüne de kopyalanır (telefondan bütün yazışma görünür).
"""
import os
import email
import imaplib
import mimetypes
import re
import smtplib
import ssl
import time
from datetime import datetime, timedelta
from email.header import decode_header
from email.message import EmailMessage, Message
from email.utils import formataddr, formatdate, make_msgid, parseaddr
from html import unescape
from pathlib import Path
from zoneinfo import ZoneInfo

from ayarlar import AYAR

LISTEDEN_CIK_KONU = "LISTEDEN-CIK"
TR = ZoneInfo("Europe/Istanbul")

def alt_bilgi() -> str:
    """Tanıtım/hatırlatma alt bilgisi: çıkış yolu + gönderenin tanıtıcı bilgileri (unvan, MERSİS, adres)."""
    kimlik = " · ".join(x for x in ("İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.",
                                    f"MERSİS: {AYAR.firma_mersis}" if AYAR.firma_mersis else "",
                                    AYAR.firma_vergi,
                                    AYAR.firma_adres, "hijyenlab.com", "0 (542) 569 98 69") if x)
    return ("\n\n--\n"
            "Bu maili işletmenizin herkese açık kurumsal iletişim adresine gönderdik. "
            "Bir daha mail almak istemezseniz bu maile \"ÇIKAR\" yazarak cevap vermeniz yeterli; "
            "adresinizi hemen listemizden sileriz.\n" + kimlik)


# --- Ayrıştırma ------------------------------------------------------------------

def _temiz(s: str) -> str:
    """Veritabanına yazılamayan bozuk harfleri (yarım kodlanmış karakter, NUL) ayıklar."""
    return s.encode("utf-16", "surrogatepass").decode("utf-16", "replace").replace("\x00", "")


def _baslik(msg: Message, ad: str) -> str:
    """Başlığın ham hali, her zaman düz metin. Kodlanmadan yazılmış Türkçe harfler de okunur."""
    for k, v in msg.raw_items():
        if k.lower() == ad.lower():
            ham = str(v).encode("utf-8", "surrogateescape")
            try:
                metin = ham.decode("utf-8")
            except UnicodeDecodeError:
                metin = ham.decode("cp1254", "replace")
            return _temiz(re.sub(r"[\r\n]+", "", metin)).strip()
    return ""


def _coz(deger: str | None) -> str:
    """=?utf-8?...?= biçimindeki kodlanmış metni açar; açılamazsa olduğu gibi bırakır."""
    if not deger:
        return ""
    try:
        parcalar = []
        for ham, kod in decode_header(deger):
            if isinstance(ham, bytes):
                try:
                    ham = ham.decode(kod or "utf-8", "replace")
                except LookupError:
                    ham = ham.decode("utf-8", "replace")
            parcalar.append(ham)
        return _temiz("".join(parcalar))
    except Exception:
        return _temiz(str(deger))


_ADRES = r"[^\s<>@,;:\"()]+@[^\s<>@,;:\"()]+"


def _ad_ve_adres(msg: Message, ad: str) -> tuple[str, str]:
    """(görünen ad, adres). Önce adres ayrılır, ad sonra çözülür: "Soyad, Ad" yazımındaki virgül adresi bozmasın."""
    ham = _baslik(msg, ad)
    if not ham:
        return "", ""
    gorunen, adres = parseaddr(ham)
    if not re.fullmatch(_ADRES, adres):
        m = re.search(rf"<\s*({_ADRES})\s*>", ham) or re.search(rf"({_ADRES})", ham)
        adres, gorunen = (m.group(1), ham[:m.start()]) if m else ("", ham)
    return _coz(gorunen).strip(' "\t'), _temiz(adres).lower()


HTML_EN_FAZLA = 500_000


def _betikleri_sil(html: str) -> str:
    """<script> ve <style> bölümlerini tek geçişte çıkarır (kapanmayan etiketlerle dolu mail işlemi uzatamaz)."""
    kucuk, parca, i = html.lower(), [], 0
    if len(kucuk) != len(html):      # 'İ' küçülünce uzar; konumlar kaymasın
        kucuk = html.translate(str.maketrans("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"))
    for m in re.finditer(r"<(script|style)\b", kucuk):
        if m.start() < i:
            continue
        son = kucuk.find(f"</{m.group(1)}", m.end())
        parca += [html[i:m.start()], " "]
        if son < 0:
            i = len(html)
            break
        i = son
    return "".join(parca) + html[i:]


def html_to_text(html: str) -> str:
    html = _betikleri_sil(html[:HTML_EN_FAZLA])
    html = re.sub(r"(?i)<br\s*/?>|</p>|</div>|</tr>", "\n", html)
    metin = unescape(re.sub(r"<[^<>]+>", " ", html))
    return re.sub(r"[ \t]+", " ", re.sub(r"\n\s*\n+", "\n\n", metin)).strip()


def govde_metni(msg: Message) -> str:
    duz, html = None, None
    for p in (msg.walk() if msg.is_multipart() else [msg]):
        if p.get_content_maintype() == "multipart" or "attachment" in str(p.get("Content-Disposition", "")):
            continue
        try:
            icerik = p.get_payload(decode=True)
        except Exception:
            continue
        if icerik is None:
            continue
        try:
            metin = icerik.decode(p.get_content_charset() or "utf-8", errors="replace")
        except Exception:            # bilinmeyen / bozuk karakter seti
            metin = icerik.decode("utf-8", errors="replace")
        metin = _temiz(metin)
        if p.get_content_type() == "text/plain" and duz is None:
            duz = metin
        elif p.get_content_type() == "text/html" and html is None:
            html = metin
    if duz:
        return duz.strip()
    return html_to_text(html) if html else ""


ALINTI_BASLANGICI = re.compile(
    r"^(On .{5,200} wrote:|.{5,200} tarihinde .{0,200}(şunu )?yazdı:|-{2,}\s*Original Message\s*-{2,}|"
    r"-{2,}\s*Orijinal [Iİ]leti\s*-{2,}|From: .+|Kimden: .+|Gönderen: .+)\s*$", re.M | re.I)


def alintiyi_kirp(metin: str) -> str:
    """Modele yalnız yeni yazılan kısmı vermek için eski yazışmayı keser."""
    m = ALINTI_BASLANGICI.search(metin)
    if m and m.start() > 0:
        metin = metin[:m.start()]
    metin = "\n".join(s for s in metin.splitlines() if not s.lstrip().startswith(">"))
    return re.sub(r"\n{3,}", "\n\n", metin).strip()


def ek_adlari(msg: Message) -> list[str]:
    return [_coz(str(p.get_filename())) for p in msg.walk() if p.get_filename()]


GORSEL_UZANTILARI = (".png", ".jpg", ".jpeg", ".webp", ".gif")
EK_EN_FAZLA_BAYT = 10 * 1024 * 1024


def gorsel_ekleri(msg: Message, en_fazla: int = 5) -> list[tuple[str, bytes]]:
    """Logo olabilecek resim ekleri (ad, içerik). Teklif formunda hazır logo olarak sunulur."""
    sonuc = []
    for p in msg.walk():
        ad = _coz(str(p.get_filename())) if p.get_filename() else ""
        if not ad or not ad.lower().endswith(GORSEL_UZANTILARI):
            continue
        icerik = p.get_payload(decode=True)
        if icerik and len(icerik) <= EK_EN_FAZLA_BAYT:
            sonuc.append((ad, icerik))
        if len(sonuc) >= en_fazla:
            break
    return sonuc


def geri_donen_mi(msg: Message) -> bool:
    gonderen = _ad_ve_adres(msg, "From")[1]
    return (gonderen.startswith(("mailer-daemon", "postmaster"))
            or (msg.get_content_type() == "multipart/report"
                and (msg.get_param("report-type") or "").lower() == "delivery-status"))


def _dsn(msg: Message) -> str:
    for p in msg.walk():
        if p.get_content_type() == "message/delivery-status":
            yuk = p.get_payload()
            return "\n".join(x.as_string() for x in yuk) if isinstance(yuk, list) else str(yuk)
    return ""


def geri_donen_adresi_bul(msg: Message) -> str | None:
    m = re.search(r"Final-Recipient:\s*rfc822;\s*<?([^\s>]+)", _dsn(msg), re.I)
    return m.group(1).lower() if m else None


def geri_donen_kalici_mi(msg: Message) -> bool:
    """Adres gerçekten yok mu? Yalnız 5.1.x türü hatalar kalıcıdır. Dolu kutu (5.2.2), reddedilen içerik (5.7.x)
    ya da geçici sorun adresi engellemez."""
    ham = _dsn(msg)
    if re.search(r"^Action:\s*(delayed|relayed|delivered|expanded)", ham, re.I | re.M) or \
            re.search(r"^Status:\s*(4\.|5\.[2-7]\.)", ham, re.I | re.M):
        return False
    return bool(re.search(r"\b5\.1\.(1|2|3|6|10)\b|user unknown|unknown (user|recipient)|no such (user|mailbox|recipient|"
                          r"address)|(user|mailbox|address|account)[^\n]{0,40}(does not|doesn't) exist|address not found|"
                          r"(kullanici|kullanıcı|adres|hesap)[^\n]{0,30}(bulunamadi|bulunamadı)",
                          ham or govde_metni(msg)[:20000], re.I))


def geri_donen_gecici_mi(msg: Message) -> bool:
    """Sunucu hâlâ deniyor (Action delayed / Status 4.x.x): mail henüz geri dönmüş değil."""
    return bool(re.search(r"^Action:\s*(delayed|relayed|delivered|expanded)|^Status:\s*4\.", _dsn(msg), re.I | re.M))


def _dene(fonk, *a, varsayilan=None):
    """Mailin bir bölümü (ör. ekleri) okunamıyorsa geri kalanı kaybolmasın."""
    try:
        return fonk(*a)
    except Exception:
        return varsayilan


def mail_ayristir(ham: bytes) -> dict:
    msg = email.message_from_bytes(ham)
    kimden_ad, kimden = _ad_ve_adres(msg, "From")
    metin = govde_metni(msg)[:20000]
    oto = _baslik(msg, "Auto-Submitted").lower()
    return {
        "message_id": _baslik(msg, "Message-ID") or None,
        "yanit_id": _baslik(msg, "In-Reply-To") or None,
        "referanslar": " ".join(_baslik(msg, "References").split()) or None,
        "kimden": kimden,
        "kimden_ad": kimden_ad,
        "kime": _ad_ve_adres(msg, "To")[1],
        # İletişim formları noreply@ adresinden gönderir, müşterinin adresi Reply-To'dadır
        "yanit_adresi": _ad_ve_adres(msg, "Reply-To")[1],
        "konu": _coz(_baslik(msg, "Subject")),
        "metin": metin,
        "yeni_metin": alintiyi_kirp(metin),
        "ekler": _dene(ek_adlari, msg, varsayilan=[]),
        "gorsel_ekler": _dene(gorsel_ekleri, msg, varsayilan=[]),
        "otomatik": bool((oto and oto != "no") or _baslik(msg, "X-Autoreply")
                         or _baslik(msg, "Precedence").lower() in ("bulk", "junk", "auto_reply")),
        "toplu": bool(_baslik(msg, "List-Unsubscribe")),      # bülten: altındaki "unsubscribe" bize yazılmış değil
        "geri_donen": geri_donen_mi(msg),
        "geri_donen_adres": _dene(geri_donen_adresi_bul, msg),
        "geri_donen_kalici": _dene(geri_donen_kalici_mi, msg, varsayilan=False),
        "geri_donen_gecici": _dene(geri_donen_gecici_mi, msg, varsayilan=False),
    }


def okunamayan_mail(uid: int, hata: str, ham: bytes = b"") -> dict:
    """Ayrıştırılamayan ya da sunucudan çekilemeyen mailin yerine geçen kayıt (gönderen ve konu okunabiliyorsa yazılır)."""
    m = {"uid": uid, "okunamadi": hata, "kimden": "", "konu": "", "metin": "", "message_id": None, "kime": ""}
    try:
        msg = email.message_from_bytes(ham)
        m.update(kimden=_ad_ve_adres(msg, "From")[1], konu=_coz(_baslik(msg, "Subject")),
                 message_id=_baslik(msg, "Message-ID") or None)
    except Exception:
        pass
    return m


# Listeden çıkma tespiti. Yalnız KESİN ve ticari söz içermeyen istekler kendiliğinden kara listeye alınır.
# Sipariş, adet, fiyat geçen ya da başka anlama gelebilecek her ifade ("BM12'yi listeden çıkarın") insana sorulur.
def _sade(s: str) -> str:
    return s.replace("İ", "i").replace("I", "ı").lower().translate(str.maketrans("çğıöşü", "cgiosu"))


_KIME = r"(beni|bizi|adresimi|adresimizi|mailimi|mailimizi|e-?postami|e-?postamizi)"
_CIKAR = r"(cikar|sil|kaldir)\w*"
_SOHBET = r"(gondermeyin|gondermeyiniz|atmayin|atmayiniz|yollamayin|yollamayiniz)"
_TEK_SATIR = re.compile(r"^\W*(lutfen\s+)?(cikar|cikarin|cikariniz|cikartin|cikart|sil|silin|unsubscribe(\s+me|\s+us)?|stop|"
                        r"listeden\s+cik(ar|arin)?|aboneligi(mi|mizi)?\s+iptal\s+edin(iz)?|abonelikten\s+cik\w*|"
                        r"uyelikten\s+cik\w*)(\s+lutfen)?\W*$")
_KESIN = re.compile(
    _KIME + r"\s+(\w+\s+){0,4}(liste|abone|sistem|kayit)\w*\s+(\w+\s+)?" + _CIKAR + "|"
    r"(adresimi|adresimizi|mailimi|mailimizi|e-?postami|e-?postamizi)\s+(\w+\s+){0,3}" + _CIKAR + "|"
    r"(mail|e-?posta|ileti\w*)\s+listenizden|listenizden\s+(beni\s+|bizi\s+)?(cikar|sil|cikmak)|"
    r"(liste|uyelik|abonelik)(den|ten)\s+(cikmak|ayrilmak)\s+ist|"
    r"(^|[.!?\n]\s*|lutfen\s+)listeden\s+(cikar|sil)|"   # önünde nesne yoksa ("BM12'yi listeden...") kesin
    r"(mail|e-?posta|ileti)\w*\s+(almak\s+)?istemiyor|"
    r"(mail|e-?posta|ileti|reklam|tanitim)\w*\s+" + _SOHBET + "|"
    r"bir\s+daha\s+(bize\s+|bana\s+)?(mail\s+|e-?posta\s+)?(gondermeyin|yazmayin|atmayin)|"
    r"(bize|bana)\s+(bir\s+daha\s+|artik\s+|lutfen\s+)?(yazmayin|mail\s+gondermeyin)|"
    r"(bizi|beni)\s+(bir\s+daha\s+|artik\s+|lutfen\s+)?rahatsiz\s+etmeyin|"
    r"(^|[.!?\n]\s*|lutfen\s+|liste\w*\s+)cikarilmak\s+ist|"
    r"(^|[.!?\n]\s*)(lutfen\s+)?(artik\s+)?(yazmayin(iz)?|rahatsiz\s+etmeyin(iz)?)(\s+artik|\s+lutfen)?\s*([.!\n]|$)|"
    r"abonelig\w*\s+iptal\s+ed|"
    r"(remove|delete|take)\s+(me|us|my|our)\b.{0,40}\b(list|database|mailing)|unsubscribe\s+(me|us)|"
    r"(do\s+not|don'?t|stop)\s+(e-?mail|contact|writ|send)\w*")
_OLASI = re.compile(
    r"listeden\s+(cikar|sil)|istemiyoruz|istemiyorum|ilgilenmiyoruz|unsubscribe|"
    r"kvkk|kisisel\s+veri\w*|verilerimi\w*\s+(\w+\s+)?sil|adresimi\s+nereden|spam\s+(yap|gonder|mail)|sikayet\s+edecegi|"
    r"\b(abmelden|austragen|abbestellen|keine\s+(weiteren\s+)?(e-?mails?|werbung)|desabonn\w*|désabonn\w*|désinscri\w*|"
    r"desinscri\w*|ne\s+plus\s+recevoir|darme\s+de\s+baja|darse\s+de\s+baja|no\s+(me|nos)\s+(envie|escriba)\w*|"
    r"cancellatemi|cancellami|disiscri\w*|uitschrijven|afmelden)\b|отпис|не\s+пишите|удалите|إلغاء|لا\s+ترسل|الغاء")
# Bunlardan biri geçiyorsa mail bir iş maili olabilir: kendiliğinden listeden çıkarılmaz
_TICARI = re.compile(
    r"siparis|\badet|\btane\b|\bkoli\b|fiyat|teklif|numune|fatura|odeme|havale|teslim|kargo|\btl\b|ne\s+kadar|\bkac\b|"
    r"\border|\bquot|\bprice|\bpcs\b|\bsample|\d{3,}\s*(adet|tane|koli)|\bbm\s?-?\d{2,3}\b|islak|havlu|mendil|"
    r"telefon|\barayin|whatsapp|yerine")


def _ilk_metin(govde: str) -> str:
    """Yeni yazılan kısım (alıntı hariç), sadeleştirilmiş."""
    return _sade(alintiyi_kirp(govde))[:2000]


def _ilk_satir(govde: str) -> str:
    for satir in alintiyi_kirp(govde).splitlines():
        if satir.strip():
            return _sade(satir.strip())[:200]
    return ""


def _yeni_konu(konu: str) -> str:
    """Yanıtlardaki konu bizim yazdığımız konudur ("Ynt: ... teklifiniz"); müşterinin sözü sayılmaz."""
    s = _sade(konu or "").strip()
    return "" if re.match(r"(ynt|re|yan|cvp|cevap|yanit|aw|fw|fwd|ilt)\s*:", s) else s


def is_sozu_var_mi(konu: str, govde: str) -> bool:
    """Sipariş, adet, fiyat gibi sözler geçiyor mu?"""
    return bool(_TICARI.search(_yeni_konu(konu)) or _TICARI.search(_ilk_metin(govde)))


def _cikis_sozu_var_mi(konu: str, govde: str) -> bool:
    return bool(LISTEDEN_CIK_KONU in (konu or "").upper() or _KESIN.search(_yeni_konu(konu))
                or _TEK_SATIR.match(_yeni_konu(konu)) or _TEK_SATIR.match(_ilk_satir(govde))
                or _KESIN.search(_ilk_metin(govde)))


def listeden_cikma_mi(konu: str, govde: str, toplu: bool = False) -> bool:
    """Kesin listeden çıkma isteği: sınıflandırmaya gerek kalmadan kara listeye alınır."""
    return (not toplu and _cikis_sozu_var_mi(konu, govde) and not is_sozu_var_mi(konu, govde)
            and len(_ilk_metin(govde).split()) <= 60)


def olasi_cikis_mi(konu: str, govde: str, toplu: bool = False) -> bool:
    """Belki listeden çıkma isteği: otomatik işlem yapılmaz, insan 3 iş günü içinde bakmalı."""
    if toplu:
        return False
    return bool(_cikis_sozu_var_mi(konu, govde) or _OLASI.search(_ilk_metin(govde)) or _OLASI.search(_yeni_konu(konu)))


# --- IMAP ----------------------------------------------------------------------

def _imap() -> imaplib.IMAP4_SSL:
    if not (AYAR.imap_sunucu and AYAR.mail_sifresi):
        raise RuntimeError("IMAP ayarları eksik (.env dosyasında IMAP_SUNUCU ve MAIL_SIFRESI).")
    imap = imaplib.IMAP4_SSL(AYAR.imap_sunucu, AYAR.imap_port, ssl_context=ssl.create_default_context(),
                             timeout=IMAP_BEKLEME_SN)
    try:
        imap.login(AYAR.mail_adresi, AYAR.mail_sifresi)
    except Exception:
        imap.shutdown()
        raise
    return imap


IMAP_BEKLEME_SN = 30     # sunucu bu kadar süre hiç cevap vermezse vazgeçilir; sonraki kontrolde yeniden denenir
TOPLAM_OKUMA_SN = 480    # tek kontrolde en fazla bu kadar okunur; kalan mailler sonraki kontrole kalır (iş kilidi 15 dk)
ILK_TARAMA_GUN = 3   # ilk bağlantıda (veya klasör yeniden numaralanınca) yalnız son 3 günün mailleri işlenir


def _mail_cek(imap: imaplib.IMAP4_SSL, uid: int) -> dict:
    """Tek maili çeker ve ayrıştırır. Bağlantı hatası dışındaki her sorunda 'okunamadi' işaretli kayıt döner."""
    ham = b""
    try:
        durum, parca = imap.uid("fetch", str(uid), "(BODY.PEEK[])")
        ham = next((p[1] for p in parca or [] if isinstance(p, tuple)), b"")
        if durum != "OK" or not ham:
            return okunamayan_mail(uid, "mail sunucusu bu maili vermedi")
        return mail_ayristir(ham) | {"uid": uid}
    except (imaplib.IMAP4.abort, OSError):
        raise
    except Exception as h:
        return okunamayan_mail(uid, str(h) or type(h).__name__, ham)


def yeni_mailleri_getir(son_uid: int, kayitli_uidvalidity: int | None, klasor: str = "INBOX", en_fazla: int = 200,
                        tekrar: list[int] | None = None) -> tuple[int | None, int, list[dict]]:
    """Son işlenen UID'den sonraki mailleri okundu yapmadan getirir.
    İlk bağlantıda bütün posta kutusu geçmişi değil, yalnız son ILK_TARAMA_GUN günün mailleri alınır.
    tekrar: önceki kontrollerde okunamamış maillerin numaraları; yeni maillerden SONRA bir kez daha denenir.
    Okunamayan mail 'okunamadi' alanıyla döner, diğerlerini durdurmaz.
    Dönüş: (uidvalidity, yeni_son_uid, mailler)"""
    with _imap() as imap:
        durum, _ = imap.select(klasor, readonly=True)
        if durum != "OK":
            raise RuntimeError(f"Mail klasörü açılamadı: {klasor}")
        _, veri = imap.response("UIDVALIDITY")
        uidvalidity = int(veri[0]) if veri and veri[0] else None
        ilk = kayitli_uidvalidity is None or uidvalidity != kayitli_uidvalidity
        if ilk:
            son_uid, tekrar = 0, []
            tarih = _imap_tarihi(datetime.now(TR) - timedelta(days=ILK_TARAMA_GUN))
            _, veri = imap.uid("search", None, f"SINCE {tarih}")
        else:
            _, veri = imap.uid("search", None, f"UID {son_uid + 1}:*")
        uidler = sorted(int(x) for x in (veri[0] or b"").split() if int(x) > son_uid)[:en_fazla]
        if tekrar:       # bu arada silinmiş olanlar yeniden denenmez
            _, veri = imap.uid("search", None, "UID " + ",".join(str(u) for u in tekrar))
            uidler += [int(x) for x in (veri[0] or b"").split() if int(x) in tekrar]
        mailler, yeni_son, basla = [], son_uid, time.monotonic()
        for uid in uidler:
            if time.monotonic() - basla > TOPLAM_OKUMA_SN:
                break
            try:
                m = _mail_cek(imap, uid)
            except (imaplib.IMAP4.abort, OSError) as h:   # bağlantı koptu: bu maile kadar okunanlar kaybolmasın
                mailler.append(okunamayan_mail(uid, f"mail sunucusuyla bağlantı koptu: {h}"))
                yeni_son = max(yeni_son, uid)
                try:
                    imap.shutdown()
                except OSError:
                    pass
                imap.state = "LOGOUT"       # kopmuş bağlantıda çıkış komutu denenmesin: o da hata verip sonucu kaybettirir
                break
            mailler.append(m)
            yeni_son = max(yeni_son, uid)
        if ilk and not uidler:   # ilk bağlantıda yeni mail yoksa: bundan sonrası için en son UID'den başla
            _, veri = imap.uid("search", None, "ALL")
            tum = [int(x) for x in (veri[0] or b"").split()]
            yeni_son = max(tum) if tum else 0
        return uidvalidity, yeni_son, mailler


def _imap_tarihi(gun: datetime) -> str:
    return f"{gun.day:02d}-{'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()[gun.month - 1]}-{gun.year}"


def _gonderilmis_klasoru(imap: imaplib.IMAP4_SSL) -> str | None:
    if AYAR.gonderilmis_klasoru:
        return AYAR.gonderilmis_klasoru
    _, liste = imap.list()
    adaylar = []
    for satir in liste or []:
        s = satir.decode(errors="replace")
        ad = s.rsplit(' "', 1)[-1].strip('"') if ' "' in s else s.split()[-1]
        if "\\Sent" in s:
            return ad
        adaylar.append(ad)
    for ad in adaylar:
        if ad.lower().split("/")[-1].split(".")[-1] in ("sent", "sent items", "sent messages", "gönderilmiş", "gonderilmis"):
            return ad
    return None


def gonderilmise_kopyala(msg: EmailMessage) -> None:
    with _imap() as imap:
        klasor = _gonderilmis_klasoru(imap)
        if klasor:
            durum, _ = imap.append(f'"{klasor}"', "\\Seen", imaplib.Time2Internaldate(time.time()), msg.as_bytes())
            if durum != "OK":
                raise RuntimeError("mail sunucusu kopyayı kabul etmedi")


# --- Gönderme --------------------------------------------------------------------

def mail_olustur(kime: str, konu: str, metin: str, tanitim: bool = False, yanit_id: str | None = None,
                 referanslar: str | None = None, cikis_token: str | None = None,
                 ekler: list[str] | None = None) -> EmailMessage:
    msg = EmailMessage()
    msg["From"] = formataddr((AYAR.gonderen_adi, AYAR.mail_adresi))
    msg["To"] = kime
    msg["Subject"] = konu
    msg["Date"] = formatdate(localtime=True)
    msg["Message-ID"] = make_msgid(domain=AYAR.mail_adresi.split("@")[-1])
    if yanit_id:
        msg["In-Reply-To"] = yanit_id
        msg["References"] = " ".join(x for x in ((referanslar or "").split() + [yanit_id]) if x)
    if tanitim:
        cikis = [f"<mailto:{AYAR.mail_adresi}?subject={LISTEDEN_CIK_KONU}>"]
        if AYAR.cikis_url_kok.startswith("https://") and cikis_token:
            cikis.append(f"<{AYAR.cikis_url_kok}?t={cikis_token}>")
            msg["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click"  # RFC 8058: yalnız https bağlantı varken
        msg["List-Unsubscribe"] = ", ".join(cikis)
        metin = metin.rstrip() + alt_bilgi()
    msg.set_content(metin)
    for yol in ekler or []:
        dosya = Path(yol)
        tip = mimetypes.guess_type(dosya.name)[0] or "application/octet-stream"
        ana, alt = tip.split("/", 1)
        msg.add_attachment(dosya.read_bytes(), maintype=ana, subtype=alt, filename=dosya.name)
    return msg


class BelirsizGonderim(RuntimeError):
    """Mail sunucuya verilirken bağlantı koptu: gitmiş de olabilir, gitmemiş de. Kendiliğinden yeniden gönderilmez."""


def gonder(msg: EmailMessage) -> None:
    """DENEME_MODU açıkken hiçbir şey göndermez."""
    if not AYAR.deneme_modu:
        smtp_ile_gonder(msg)


def gonderilmise_kopyala_dene(msg: EmailMessage) -> str | None:
    """Gönderim kaydedildikten SONRA çağrılır. Kopya hatası gönderimi bozmaz; dönüş: varsa uyarı metni."""
    if AYAR.deneme_modu:
        return None
    try:
        gonderilmise_kopyala(msg)
    except Exception as h:
        return f"Mail gönderildi ama Gönderilmiş klasörüne kopyalanamadı: {h}"
    return None


def smtp_ile_gonder(msg: EmailMessage) -> None:
    """Maili SMTP ile gönderir (deneme modu kontrolü YOK; yalnız kendi adresimize giden dış yedek kullanır).
    Sunucu maili açıkça reddederse ya da bağlanılamazsa sıradan hata, mail verilirken koparsa BelirsizGonderim."""
    if not (AYAR.smtp_sunucu and AYAR.mail_sifresi):
        raise RuntimeError("SMTP ayarları eksik (.env dosyasında SMTP_SUNUCU ve MAIL_SIFRESI).")
    baglam = ssl.create_default_context()
    if AYAR.smtp_guvenlik == "ssl":
        s = smtplib.SMTP_SSL(AYAR.smtp_sunucu, AYAR.smtp_port, context=baglam, timeout=60)
    else:
        s = smtplib.SMTP(AYAR.smtp_sunucu, AYAR.smtp_port, timeout=60)
    try:
        if AYAR.smtp_guvenlik != "ssl":
            s.starttls(context=baglam)
        s.login(AYAR.mail_adresi, AYAR.mail_sifresi)
        try:
            s.send_message(msg)
        except smtplib.SMTPServerDisconnected as h:
            raise BelirsizGonderim(str(h)) from h
        except smtplib.SMTPException:      # alıcı, gönderen ya da içerik açıkça reddedildi
            raise
        except OSError as h:
            raise BelirsizGonderim(str(h) or type(h).__name__) from h
        try:
            s.quit()                       # mail teslim edildi; vedadaki hata önemsiz
        except Exception:
            pass
    finally:
        s.close()


# --- Gönderim öncesi kontroller -----------------------------------------------------

# Resmi tatiller (2429 sayılı Kanun). Sabit günler her yıl geçerli; arife günleri de tam gün sayılır.
SABIT_TATILLER = {"01-01", "04-23", "05-01", "05-19", "07-15", "08-30", "10-28", "10-29"}
# Dini bayramlar her yıl kayar. Kaynak: Diyanet takvimi (2027 doğrulandı, 10 Aralık 2026).
# Yeni yıl açıklanınca buraya ya da .env'de TATIL_GUNLERI=2028-02-25,2028-02-26 şeklinde eklenir.
DINI_TATILLER = {
    "2027-03-08", "2027-03-09", "2027-03-10", "2027-03-11",                 # Ramazan Bayramı (arife dahil)
    "2027-05-15", "2027-05-16", "2027-05-17", "2027-05-18", "2027-05-19",   # Kurban Bayramı (arife dahil)
}


def resmi_tatil_mi(gun) -> bool:
    ek = {g.strip() for g in os.getenv("TATIL_GUNLERI", "").split(",") if g.strip()}
    return gun.strftime("%m-%d") in SABIT_TATILLER or gun.isoformat() in DINI_TATILLER | ek


def gonderim_penceresinde_mi(an: datetime | None = None) -> bool:
    """Tanıtım/hatırlatma için: hafta içi 09:30–11:30 ve 14:00–16:30 (Türkiye saati), resmi tatiller hariç."""
    an = (an or datetime.now(TR)).astimezone(TR)
    if an.weekday() >= 5 or resmi_tatil_mi(an.date()):
        return False
    dk = an.hour * 60 + an.minute
    return 570 <= dk <= 690 or 840 <= dk <= 990


def mx_var_mi(alan: str) -> bool | None:
    """True: mail kabul ediyor; False: alan adı yok ya da hiç mail sunucusu yok;
    None: bilinmiyor (DNS zaman aşımı vb. ya da dnspython kurulu değil) -> kontrol atlanır, adres engellenmez."""
    try:
        import dns.resolver  # type: ignore
    except ImportError:
        return None
    try:
        return len(dns.resolver.resolve(alan, "MX", lifetime=5)) > 0
    except dns.resolver.NXDOMAIN:
        return False
    except dns.resolver.NoAnswer:
        try:   # MX yoksa standart gereği A kaydına teslim edilir
            return len(dns.resolver.resolve(alan, "A", lifetime=5)) > 0
        except (dns.resolver.NXDOMAIN, dns.resolver.NoAnswer):
            return False
        except Exception:
            return None
    except Exception:
        return None
