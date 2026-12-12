-- Teklif kodu (HL-XXXXXX, frontend/reorder.js) ve müşteri ekranındaki ön teklif tutarı talebe eklenir.
-- Kod yalnız panelde arama ve WhatsApp mesajıyla eşleştirme içindir; müşteriye açık sorgu ucu yoktur.
-- quote_json yalnız sunucunun doğruladığı {"totalKurus":<tamsayı>,"plateIncluded":<true/false>} biçimini taşır; görsel/logo kaydedilmez.
-- D1 uzun GLOB desenini reddeder ("LIKE or GLOB pattern too complex"); bu yüzden kısa desenli "izin verilmeyen karakter yok" denetimi kullanılır.
-- Yalnız ADD COLUMN + CREATE INDEX: mevcut kayıtlar ve lead_status_audit geçmişi olduğu gibi kalır (yeni sütunlar NULL).
ALTER TABLE `leads` ADD `quote_code` text CONSTRAINT "lead_quote_code" CHECK("quote_code" IS NULL OR (length("quote_code") = 9 AND substr("quote_code", 1, 3) = 'HL-' AND substr("quote_code", 4) NOT GLOB '*[^A-HJ-NP-Z2-9]*'));
--> statement-breakpoint
ALTER TABLE `leads` ADD `quote_json` text CONSTRAINT "lead_quote_json" CHECK("quote_json" IS NULL OR (length("quote_json") <= 200 AND json_valid("quote_json")));
--> statement-breakpoint
CREATE INDEX `leads_quote_code_idx` ON `leads` (`quote_code`);
