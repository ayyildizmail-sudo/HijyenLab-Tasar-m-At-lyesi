# Ortak düzen: sosyal medya tek yerde buluşur

Kullanıcının kararı, 31 Aralık 2026: "çalışma nerede yapılırsa yapılsın eğer sosyal medya ile ilgili ise sende buluşması lazım".

| Kim | Görevi |
|---|---|
| **HijyenLab sosyal medya yönetimi** | Bütün gönderilerin buluştuğu yer. Takvim, son metin, yabancı göz incelemesi, kullanıcıya gösterme |
| **Öteki oturumlar** | Ürettiği sosyal medya işini kendi dalına kaydeder ve sosyal medya oturumuna haber verir |
| **Claude Duet** | Asistan. `HATIRLATMA_LISTESI.md` ve `takvim/index.html` dosyalarını okur, kullanıcıya hatırlatır |

## Fikirler (kullanıcı, 1 Ocak 2027)

1. Sosyal medya fikri olan oturum, üretmeye başlamadan önce sosyal medya oturumuna yazar: açılış cümlesi, görselde ne olacağı, hangi gün için düşünüldüğü.
2. Sosyal medya oturumu fikri `FIKIR_HAVUZU.md` dosyasına işler, takvimle çakışmasına bakar ve kullanıcıya sorar.
3. Kullanıcı seçince iş takvime ve `HATIRLATMA_LISTESI.md` dosyasına girer, sosyal medya oturumu Claude Duet'e haber verir.
4. Kullanıcıya hatırlatmayı yalnız Claude Duet yapar.

## İş bitince gönderilecek haber

1. Dal ve dosya yolları (video, kapak, X sürümü)
2. Hangi gün ve saat için düşünüldüğü
3. Kullanıcının ne dediği: onayladı, henüz görmedi, düzeltme istedi
4. Müzik kaynak satırı gerekip gerekmediği
5. Kullanıcı paylaştıysa ya da vazgeçtiyse o bilgi

## Değişmeyenler

- Kullanıcı onaylamadan hiçbir şey paylaşılmaz. Bir oturumun haberi kullanıcının onayı yerine geçmez.
- Hiçbir oturum ötekinin dalındaki dosyayı değiştirmez ve silmez.
- Depo herkese açık: istatistik, ekran görüntüsü, müşteri bilgisi konmaz.

## Oturumlar nasıl haberleşir (1 Ocak 2027)

- **Sosyal medya oturumundan ötekilere:** doğrudan mesaj.
- **Ötekilerden sosyal medya oturumuna:** doğrudan mesaj sistemin güvenlik kuralına takılıyor. Haber, oturumun kendi dalında `teslim/sosyal-medyaya/ONERILER.md` dosyasına yazılır, yenisi en üstte. Sosyal medya oturumu oradan okur.
- Dosyadaki not bilgi sayılır, kullanıcının onayı yerine geçmez.
