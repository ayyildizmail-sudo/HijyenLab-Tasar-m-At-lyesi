import vinext from "vinext";
import { defineConfig } from "vite";
import hostingConfig from "./.openai/hosting.json";
import { readExecutionProfile } from "./scripts/execution-profile.mjs";
import { configureToolEnvironment } from "./scripts/tool-environment.mjs";
import { sites } from "./scripts/vite/sites-vite-plugin";
import { connectorPreview } from "./scripts/vite/connector-preview-plugin.mjs";

const SITE_CREATOR_PLACEHOLDER_DATABASE_ID =
  "00000000-0000-4000-8000-000000000000";

const { d1, r2 } = hostingConfig;

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";
const managedLinux = readExecutionProfile() === "managed-linux";

// Şirketin kendi Cloudflare hesabına yayın (HL_DEPLOY=cloudflare): gerçek D1 kimliği, Worker adı ve
// atolye alt alan adı ortam değişkenlerinden gelir (.github/workflows/deploy.yml). Gizli değer yoktur.
const ownCloudflare = process.env.HL_DEPLOY === "cloudflare";
if (ownCloudflare && !/^[0-9a-f-]{36}$/.test(process.env.HL_D1_DATABASE_ID || "")) {
  throw new Error("HL_DEPLOY=cloudflare: HL_D1_DATABASE_ID (D1 veritabanı kimliği) eksik veya hatalı.");
}
const ownDeployConfig = ownCloudflare
  ? {
      name: process.env.HL_WORKER_NAME || "hijyenlab-atolye",
      ...(process.env.HL_DOMAIN
        ? { routes: [{ pattern: process.env.HL_DOMAIN, custom_domain: true }] }
        : {}),
      workers_dev: !process.env.HL_DOMAIN,
      // Yeni talep bildirimi: Cloudflare Email Routing ile yalnız doğrulanmış tek adrese gönderir.
      ...(process.env.HL_NOTIFY_TO
        ? { send_email: [{ name: "NOTIFY_EMAIL", destination_address: process.env.HL_NOTIFY_TO }] }
        : {}),
      // Canlı izleme: günlük kontrol her gün Türkiye 18:07 = UTC 15:07 (worker/index.ts → scheduled,
      // server/lead-monitor.mjs → DAILY_CRON ile aynı olmalı). Bildirim kapalıysa kontrol sessizce atlanır.
      triggers: { crons: ["7 15 * * *"] },
      vars: {
        HOSTING: "own-cloudflare",
        LEAD_COLLECTION_ENABLED: process.env.HL_LEAD_COLLECTION_ENABLED || "true",
        LEAD_RETENTION_DAYS: process.env.HL_LEAD_RETENTION_DAYS || "365",
        ANALYTICS_ENABLED: process.env.HL_ANALYTICS_ENABLED || "false",
        ANALYTICS_RETENTION_DAYS: process.env.HL_ANALYTICS_RETENTION_DAYS || "30",
        ACCESS_TEAM_DOMAIN: process.env.HL_ACCESS_TEAM_DOMAIN || "",
        ACCESS_AUD: process.env.HL_ACCESS_AUD || "",
        ADMIN_USER_IDS: process.env.HL_ADMIN_USER_IDS || "[]",
        NOTIFY_TO: process.env.HL_NOTIFY_TO || "",
        NOTIFY_FROM: process.env.HL_NOTIFY_FROM || "",
        PANEL_URL: process.env.HL_DOMAIN ? "https://" + process.env.HL_DOMAIN + "/admin" : "",
      },
    }
  : {};

const localBindingConfig = {
  ...ownDeployConfig,
  main: "./worker/index.ts",
  // This app collects preferences, not request telemetry.
  observability: { enabled: false },
  // Kalıcı, adres başına hız sınırı (Workers Rate Limiting): talep 60 sn'de 5, koku tercihi 60 sn'de 20.
  ratelimits: [
    { name: "LEADS_RL", namespace_id: "1001", simple: { limit: 5, period: 60 as const } },
    { name: "FRAGRANCE_RL", namespace_id: "1002", simple: { limit: 20, period: 60 as const } },
  ],
  compatibility_flags: ["nodejs_compat"],
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: ownCloudflare ? process.env.HL_D1_DATABASE_NAME || "hijyenlab-atolye" : "site-creator-d1",
          database_id: ownCloudflare ? process.env.HL_D1_DATABASE_ID : SITE_CREATOR_PLACEHOLDER_DATABASE_ID,
          migrations_dir: "drizzle",
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: "site-creator-r2",
        },
      ]
    : [],
};

export default defineConfig(async ({ command }) => {
  configureToolEnvironment(process.cwd());

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import("@cloudflare/vite-plugin");

  return {
    server: {
      ...(managedLinux
        ? { host: "0.0.0.0", allowedHosts: ["terminal.local"] }
        : {}),
      ...(isCodexSeatbeltSandbox
        ? { watch: { useFsEvents: false, usePolling: true } }
        : {}),
    },
    plugins: [
      vinext(),
      sites({ mockAuth: !managedLinux }),
      connectorPreview(),
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        inspectorPort: false,
        config: {
          ...localBindingConfig,
          ...(command === "serve"
            ? {
                services: [
                  {
                    binding: "CONNECTORS",
                    service: "sites-connector-preview",
                    entrypoint: "ConnectorPreview",
                  },
                ],
              }
            : {}),
        },
        ...(command === "serve"
          ? {
              auxiliaryWorkers: [
                {
                  config: {
                    name: "sites-connector-preview",
                    main: "./scripts/connector-preview/worker.mjs",
                    compatibility_date: "2026-05-15",
                  },
                },
              ],
            }
          : {}),
      }),
    ],
  };
});
