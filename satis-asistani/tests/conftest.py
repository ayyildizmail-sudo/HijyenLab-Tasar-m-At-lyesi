import os
import sys
import tempfile
from pathlib import Path

import dotenv
import pytest

# Testler kurulu sistemin .env dosyasını OKUMAZ: gerçek mail şifresi, PANEL_HTTPS vb. testleri etkilemesin,
# testler gerçek sunucuya bağlanmasın. (ayarlar.py `from dotenv import load_dotenv` yaptığı için bu yeterli.)
dotenv.load_dotenv = lambda *a, **k: False

KOK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(KOK))
os.environ["VERITABANI"] = os.path.join(tempfile.mkdtemp(), "test.db")
os.environ["DENEME_MODU"] = "1"
os.environ["PANEL_SIFRESI"] = "test-sifre-uzun-1"
os.environ["GUNLUK_TANITIM_LIMITI"] = "2"
os.environ["MAIL_ADRESI"] = "info@hijyenlab.com"
os.environ["GONDERIM_PENCERESI"] = "0"
os.environ["CIKIS_URL_KOK"] = "https://ornek.test/cik"
os.environ["YASAK_TERIMLER"] = "Örnek Üretici A.Ş."


@pytest.fixture(autouse=True)
def mx_kontrolu_kapali(monkeypatch):
    import eposta
    monkeypatch.setattr(eposta, "mx_var_mi", lambda alan: None)  # testlerde gerçek DNS sorgusu yapılmaz


@pytest.fixture(autouse=True)
def temiz_db():
    import veritabani as vt
    if os.path.exists(os.environ["VERITABANI"]):
        os.remove(os.environ["VERITABANI"])
    vt.kur()
    yield
