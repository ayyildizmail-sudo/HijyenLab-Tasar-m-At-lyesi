-- Müşterinin dili ve yabancı pazar bilgisi (ülke, koli sayısı, özel koku adı).
-- Yalnız ADD COLUMN: mevcut kayıtlar ve lead_status_audit geçmişi olduğu gibi kalır.
-- Eski kayıtlarda lang NULL'dur ve Türkçe sayılır; market_json yalnız yabancı dildeki taleplerde doludur.
ALTER TABLE `leads` ADD `lang` text CONSTRAINT "lead_lang" CHECK("lang" IS NULL OR "lang" IN ('tr','en','de','fr','es','ru','ro','ar','el','bg','it'));
--> statement-breakpoint
ALTER TABLE `leads` ADD `market_json` text;
