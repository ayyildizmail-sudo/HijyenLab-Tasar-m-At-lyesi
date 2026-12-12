declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    ADMIN_USER_IDS?: string;
    LEAD_COLLECTION_ENABLED?: string;
    ANALYTICS_ENABLED?: string;
    LEAD_RETENTION_DAYS?: string;
    ANALYTICS_RETENTION_DAYS?: string;
    BUCKET?: R2Bucket;
    // Workers Rate Limiting bağlamaları (vite.config.ts → ratelimits).
    LEADS_RL?: { limit(options: { key: string }): Promise<{ success: boolean }> };
    FRAGRANCE_RL?: { limit(options: { key: string }): Promise<{ success: boolean }> };
  }
}
