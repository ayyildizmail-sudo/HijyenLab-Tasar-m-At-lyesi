"""Panel güvenliği: kalıcı giriş engeli, oturum süreleri, HTTPS, arama motoru engeli, güvenlik başlıkları."""
import time

import veritabani as vt


def _panel():
    import panel
    return panel


def _giris(c, sifre="test-sifre-uzun-1", ip="10.0.0.1"):
    return c.post("/giris", data={"sifre": sifre}, environ_base={"REMOTE_ADDR": ip})


def test_hatali_giris_engeli_kalici_ve_ip_basina():
    p = _panel()
    c = p.app.test_client()
    for _ in range(5):
        assert _giris(c, "yanlis").status_code == 200
    assert _giris(c).status_code == 429                       # doğru şifre de 15 dk engelli
    yeni = p.app.test_client()                                # yeni oturum / yeniden başlatma: engel sürer
    assert _giris(yeni).status_code == 429
    with vt.baglanti() as con:                                # engel veritabanında
        assert vt.giris_engelli_mi(con, "10.0.0.1", time.time())
    assert _giris(p.app.test_client(), ip="10.0.0.2").status_code == 302   # başka IP (siz) girebilir


def test_engel_15_dakika_sonra_kalkar_ve_basarili_giris_sayaci_siler():
    p = _panel()
    simdi = time.time()
    with vt.baglanti() as con:
        for _ in range(5):
            vt.hatali_giris_kaydet(con, "10.0.0.3", simdi - 16 * 60)
        assert not vt.giris_engelli_mi(con, "10.0.0.3", simdi)
    c = p.app.test_client()
    for _ in range(4):
        _giris(c, "yanlis", ip="10.0.0.4")
    assert _giris(c, ip="10.0.0.4").status_code == 302
    with vt.baglanti() as con:
        assert con.execute("SELECT COUNT(*) FROM giris_denemesi WHERE ip='10.0.0.4'").fetchone()[0] == 0


def test_30_dakika_hareketsizlikte_oturum_kapanir():
    p = _panel()
    c = p.app.test_client()
    _giris(c)
    assert c.get("/").status_code == 200
    with c.session_transaction() as s:
        s["son_islem"] = time.time() - 29 * 60
    assert c.get("/").status_code == 200                      # 29 dk: açık (ve süre yenilenir)
    with c.session_transaction() as s:
        s["son_islem"] = time.time() - 31 * 60
    r = c.get("/")
    assert r.status_code == 302 and "/giris" in r.headers["Location"]
    assert c.get("/").status_code == 302                      # oturum gerçekten silindi


def test_oturum_en_cok_8_saat():
    p = _panel()
    c = p.app.test_client()
    _giris(c)
    with c.session_transaction() as s:
        s["giris_zamani"] = time.time() - 8 * 3600 - 5
        s["son_islem"] = time.time()                          # aktif olsa bile
    assert c.get("/").status_code == 302


def test_robots_ve_noindex():
    p = _panel()
    c = p.app.test_client()
    r = c.get("/robots.txt")                                  # şifresiz
    assert r.status_code == 200 and "Disallow: /" in r.get_data(as_text=True)
    for yol in ("/giris", "/robots.txt", "/"):
        assert "noindex" in c.get(yol).headers["X-Robots-Tag"]
    assert '<meta name="robots" content="noindex, nofollow">' in c.get("/giris").get_data(as_text=True)
    assert '<meta name="robots" content="noindex, nofollow">' in c.get("/cik?t=yok").get_data(as_text=True)


def test_guvenlik_basliklari():
    p = _panel()
    h = p.app.test_client().get("/giris").headers
    assert h["X-Frame-Options"] == "DENY"
    assert "frame-ancestors 'none'" in h["Content-Security-Policy"]
    assert h["X-Content-Type-Options"] == "nosniff"
    assert h["Referrer-Policy"] == "same-origin"
    assert "Strict-Transport-Security" not in h               # yerelde (HTTP) HSTS gönderilmez
    c = p.app.test_client()
    _giris(c)
    assert c.get("/").headers["Cache-Control"] == "no-store"


def test_https_yonlendirme_ve_hsts(monkeypatch):
    p = _panel()
    monkeypatch.setattr(p, "HTTPS", True)
    c = p.app.test_client()
    r = c.get("/giris?x=1", base_url="http://panel.hijyenlab.com")
    assert r.status_code == 308 and r.headers["Location"] == "https://panel.hijyenlab.com/giris?x=1"
    r = c.post("/cik?t=abc", base_url="http://panel.hijyenlab.com")
    assert r.status_code == 308                               # POST da yönlenir (yöntem korunur)
    r = c.get("/giris", base_url="https://panel.hijyenlab.com")
    assert r.status_code == 200 and "max-age=31536000" in r.headers["Strict-Transport-Security"]


def test_cik_sifresiz_kalir():
    p = _panel()
    r = p.app.test_client().get("/cik?t=bilinmeyen-token-123456")
    assert r.status_code in (200, 400) and "/giris" not in r.headers.get("Location", "")
