-- Türkiye talebinde özel koku (en çok 60 karakter, en az 20.000 adet) için custom_fragrance sütunu.
-- Özel kokulu tam talepte standart koku (fragrance) boştur; bu yüzden lead_complete kısıtı
-- "fragrance VEYA custom_fragrance dolu" olacak şekilde genişletilir. SQLite kısıtı yerinde değiştiremediği için
-- tablo 0004 ile aynı yedekle-geri yükle yöntemiyle yeniden kurulur: D1 yabancı anahtarları her zaman uyguladığı için
-- lead_status_audit önce yedeklenir, sonra aynen geri yüklenir. Mevcut kayıtlar ve geçmiş birebir korunur.
CREATE TABLE `__new_leads` (
	`id` text PRIMARY KEY NOT NULL,
	`kind` text NOT NULL,
	`print_mode` text DEFAULT 'printed' NOT NULL,
	`created_at` integer NOT NULL,
	`expires_at` integer NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`product_id` text,
	`quantity` integer,
	`fragrance` text,
	`contact_json` text NOT NULL,
	`design_json` text,
	`phone_key` text NOT NULL,
	`consent_version` text NOT NULL,
	`payload_hash` text NOT NULL,
	`heater_quantity` integer,
	`lang` text,
	`market_json` text,
	`is_repeat` integer DEFAULT 0 NOT NULL,
	`custom_fragrance` text,
	CONSTRAINT "lead_print_mode" CHECK("__new_leads"."print_mode" IN ('printed','unprinted')),
	CONSTRAINT "lead_unprinted_design" CHECK("__new_leads"."print_mode" != 'unprinted' OR "__new_leads"."design_json" IS NULL),
	CONSTRAINT "lead_kind" CHECK("__new_leads"."kind" IN ('complete','contact_request')),
	CONSTRAINT "lead_status" CHECK("__new_leads"."status" IN ('new','contacted','quote_sent','closed')),
	CONSTRAINT "lead_revision" CHECK("__new_leads"."revision" >= 0 AND "__new_leads"."revision" <= 9007199254740991),
	CONSTRAINT "lead_expiry" CHECK("__new_leads"."expires_at" > "__new_leads"."created_at"),
	CONSTRAINT "lead_quantity" CHECK("__new_leads"."quantity" IS NULL OR ("__new_leads"."quantity" >= 1 AND "__new_leads"."quantity" <= 1000000)),
	CONSTRAINT "lead_product" CHECK("__new_leads"."product_id" IS NULL OR "__new_leads"."product_id" IN ('BM12','BM11','BM13','BM15','BM545','BM21','OSHIBORI')),
	CONSTRAINT "lead_fragrance" CHECK("__new_leads"."fragrance" IS NULL OR "__new_leads"."fragrance" IN ('flambau','green_tea','bodrum_mandarin','lemon')),
	CONSTRAINT "lead_heater" CHECK("__new_leads"."heater_quantity" IS NULL OR ("__new_leads"."heater_quantity" >= 1 AND "__new_leads"."heater_quantity" <= 20 AND "__new_leads"."product_id" IS NOT NULL AND "__new_leads"."product_id" != 'BM21')),
	CONSTRAINT "lead_lang" CHECK("__new_leads"."lang" IS NULL OR "__new_leads"."lang" IN ('tr','en','de','fr','es','ru','ro','ar','el','bg','it')),
	CONSTRAINT "lead_repeat" CHECK("__new_leads"."is_repeat" IN (0,1)),
	CONSTRAINT "lead_custom_fragrance" CHECK("__new_leads"."custom_fragrance" IS NULL OR (length("__new_leads"."custom_fragrance") BETWEEN 1 AND 60 AND "__new_leads"."fragrance" IS NULL AND "__new_leads"."print_mode" = 'printed')),
	CONSTRAINT "lead_complete" CHECK("__new_leads"."kind" != 'complete' OR ("__new_leads"."product_id" IS NOT NULL AND "__new_leads"."quantity" IS NOT NULL AND ("__new_leads"."fragrance" IS NOT NULL OR "__new_leads"."custom_fragrance" IS NOT NULL) AND ("__new_leads"."print_mode" = 'unprinted' OR "__new_leads"."design_json" IS NOT NULL)))
);
--> statement-breakpoint
INSERT INTO `__new_leads`("id", "kind", "print_mode", "created_at", "expires_at", "status", "revision", "product_id", "quantity", "fragrance", "contact_json", "design_json", "phone_key", "consent_version", "payload_hash", "heater_quantity", "lang", "market_json", "is_repeat") SELECT "id", "kind", "print_mode", "created_at", "expires_at", "status", "revision", "product_id", "quantity", "fragrance", "contact_json", "design_json", "phone_key", "consent_version", "payload_hash", "heater_quantity", "lang", "market_json", "is_repeat" FROM `leads`;--> statement-breakpoint
CREATE TABLE `__lead_audit_backup` AS SELECT * FROM `lead_status_audit`;--> statement-breakpoint
DROP TABLE `lead_status_audit`;--> statement-breakpoint
DROP TABLE `leads`;--> statement-breakpoint
ALTER TABLE `__new_leads` RENAME TO `leads`;--> statement-breakpoint
CREATE INDEX `leads_created_idx` ON `leads` (`created_at`);--> statement-breakpoint
CREATE INDEX `leads_phone_created_idx` ON `leads` (`phone_key`,`created_at`);--> statement-breakpoint
CREATE INDEX `leads_expiry_idx` ON `leads` (`expires_at`);
--> statement-breakpoint
CREATE TABLE `lead_status_audit` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`lead_id` text NOT NULL,
	`actor_id` text NOT NULL,
	`changed_at` integer NOT NULL,
	`from_status` text NOT NULL,
	`to_status` text NOT NULL,
	`from_revision` integer NOT NULL,
	FOREIGN KEY (`lead_id`) REFERENCES `leads`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `lead_status_audit` SELECT * FROM `__lead_audit_backup`;--> statement-breakpoint
DROP TABLE `__lead_audit_backup`;
