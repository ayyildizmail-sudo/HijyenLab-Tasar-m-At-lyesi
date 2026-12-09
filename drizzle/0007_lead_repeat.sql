-- Aynı telefonla (ya da telefonsuz yabancı talepte aynı e-postayla) 24 saatte 3'ten fazla gelen talep
-- artık reddedilmez; kaydedilir ve "tekrar" olarak işaretlenir (is_repeat=1). Tekrar taleplerde bildirim e-postası gitmez.
-- Yalnız ADD COLUMN: mevcut kayıtlar ve lead_status_audit geçmişi olduğu gibi kalır (yeni sütun 0).
ALTER TABLE `leads` ADD `is_repeat` integer DEFAULT 0 NOT NULL CONSTRAINT "lead_repeat" CHECK("is_repeat" IN (0,1));
