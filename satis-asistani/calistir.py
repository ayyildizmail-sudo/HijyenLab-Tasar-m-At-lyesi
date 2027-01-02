"""Komut satırı.

  python calistir.py panel                 Onay panelini açar (önerilen kullanım)
  python calistir.py bul Bodrum            Bodrum'daki işletmeleri bulur
  python calistir.py gelen                 Gelen kutusunu işler
  python calistir.py tanitim 10            10 işletme için tanıtım taslağı yazar
  python calistir.py hatirlatma            Cevap vermeyenlere hatırlatma taslağı yazar
  python calistir.py ice-aktar liste.csv   CSV'den işletme ekler
  python calistir.py teklif-takip          10 gün önce gönderilen, cevapsız tekliflere takip taslağı
  python calistir.py yedek                 Veritabanı + teklifler + ekler yedeği (yedekler/ klasörü)
  python calistir.py birlestir             Eski mükerrer müşteri kayıtlarını birleştirir
  python calistir.py otomatik              Gelen kutusu + hatırlatma + teklif takibi + günlük yedek
                                           + haftalık şifreli dış yedek (DIS_YEDEK_ADRESI yazılıysa)
                                           + 1 yılı dolan Atölye taleplerini siler
  python calistir.py dis-yedek             Şifreli dış yedeği şimdi gönderir (haftayı beklemeden)
  python calistir.py yedek-coz dosya.enc   Şifreli dış yedeği açar (şifre sorulur, ekranda görünmez)
  python calistir.py deneme-sifirla        Deneme modu kayıtlarını sıfırlar (gerçek gönderime geçmeden önce)

Müşteriye hiçbir komut mail GÖNDERMEZ; gönderim yalnızca panelden onayla yapılır. (Tek istisna: şifreli
dış yedek, .env'deki DIS_YEDEK_ADRESI'ne, yani kendi adresinize gider.)
"""
import sys

import islemler
import musteri_bul
import veritabani as vt


def main(arg: list[str]) -> None:
    vt.kur()
    komut = arg[0] if arg else "panel"
    if komut == "panel":
        import panel
        panel.calistir()
    elif komut == "bul" and len(arg) > 1:
        print(musteri_bul.bul(" ".join(arg[1:])))
    elif komut == "gelen":
        print(islemler.gelen_kutusunu_isle())
    elif komut == "tanitim":
        print(islemler.tanitim_taslaklari_olustur(int(arg[1]) if len(arg) > 1 else 10), "taslak hazır")
    elif komut == "hatirlatma":
        print(islemler.hatirlatma_taslaklari_olustur(), "hatırlatma hazır")
    elif komut == "ice-aktar" and len(arg) > 1:
        print(musteri_bul.csv_ice_aktar(arg[1]), "işletme eklendi")
    elif komut == "teklif-takip":
        print(islemler.teklif_takip_taslaklari_olustur(), "teklif takibi hazır")
    elif komut == "yedek":
        import yedek
        yedek.yedek_al()
    elif komut == "birlestir":
        with vt.baglanti() as con:
            print(vt.mukerrerleri_birlestir(con), "mükerrer kayıt birleştirildi")
    elif komut == "otomatik":
        import yedek
        try:                        # yedekten önce: silinen kayıt yeni yedeğe girmesin
            with vt.baglanti() as con:
                print("Süresi dolan Atölye talepleri:", vt.eski_atolye_taleplerini_sil(con), "silindi")
        except Exception as h:
            print("Süresi dolan Atölye talepleri: HATA:", h)
        import atolye_dosya
        try:
            with vt.baglanti() as con:
                print("Talebi silinen logo dosyaları:", atolye_dosya.sahipsizleri_sil(con), "silindi")
        except Exception as h:
            print("Talebi silinen logo dosyaları: HATA:", h)
        try:
            yedek.gunluk_yedek()
        except Exception as h:      # yedek hatası diğer işleri durdurmasın
            print("Yedek: HATA:", h)
        import dis_yedek
        try:
            print("Dış yedek:", dis_yedek.haftalik_dis_yedek())
        except vt.IsMesgul as h:
            print("Dış yedek:", h)
        except Exception as h:
            print("Dış yedek: HATA:", h)
        for ad, is_ in (("Gelen kutusu", islemler.gelen_kutusunu_isle),
                        ("Hatırlatma", islemler.hatirlatma_taslaklari_olustur),
                        ("Teklif takibi", islemler.teklif_takip_taslaklari_olustur)):
            try:
                print(ad + ":", is_())
            except vt.IsMesgul as h:   # aynı iş panelde çalışıyorsa bu sefer atlanır
                print(ad + ":", h)
            except Exception as h:     # ör. şifreler henüz girilmemişse; sonraki iş yine çalışır
                print(ad + ": HATA:", h)
    elif komut == "dis-yedek":
        import dis_yedek
        print("Dış yedek:", dis_yedek.haftalik_dis_yedek(zorla=True))
    elif komut == "yedek-coz" and len(arg) > 1:
        import getpass
        from pathlib import Path
        import dis_yedek
        kaynak = Path(arg[1])
        hedef = Path(arg[2]) if len(arg) > 2 else kaynak.with_name(kaynak.name.removesuffix(".enc"))
        if hedef.exists():
            sys.exit(f"{hedef} zaten var; başka bir çıktı adı verin.")
        hedef.write_bytes(dis_yedek.coz(kaynak.read_bytes(), getpass.getpass("Yedek şifresi: ")))
        print(f"Açıldı: {hedef}")
    elif komut == "deneme-sifirla":
        with vt.baglanti() as con:
            print(vt.deneme_kayitlarini_sifirla(con), "işletme yeniden 'yeni' yapıldı")
    else:
        print(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
