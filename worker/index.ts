import handler from "vinext/server/fetch-handler";
import { runWithConnectorBinding } from "../lib/connector-context";
import type { ConnectorBinding } from "../lib/connector-contract.mjs";
import { EmailMessage } from "cloudflare:email";
import { dailyLeadCheck } from "../server/lead-monitor.mjs";
import { isMainPage, marketPage } from "../server/market-page.mjs";

const worker = {
  fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext<{ CONNECTORS?: ConnectorBinding }>) {
    // Ana sayfa: Türkiye dışından açılırsa fiyatsız akış (vite.config.ts → assets.run_worker_first).
    const assets = (env as { ASSETS?: Fetcher }).ASSETS;
    if (assets && isMainPage(request)) return marketPage(request, assets);
    let binding = ctx.props?.CONNECTORS;
    // Local preview emulates the same request-scoped capability. This branch and
    // the auxiliary service binding are absent from production builds.
    if (import.meta.env.DEV && !binding && env.CONNECTORS) {
      const preview = env.CONNECTORS;
      const expiresAt = Date.now() + 60_000;
      binding = {
        async getContext() {
          if (Date.now() >= expiresAt) return { status: "request_context_expired" };
          return preview.getContext?.() ?? { status: "binding_unavailable" };
        },
        async invoke(connectorId, actionName, args) {
          if (Date.now() >= expiresAt) {
            return { status: "request_context_expired", message: "This request has expired. Please try again." };
          }
          return preview.invoke(connectorId, actionName, args);
        },
      };
    }
    return runWithConnectorBinding(binding, () => handler.fetch(request, env, ctx));
  },
  // Canlı izleme (Cron Trigger, vite.config.ts → triggers.crons): her gün Türkiye 18:07'de son 24 saatteki
  // teklif taleplerini sayar; hiç yoksa ya da veritabanına ulaşılamıyorsa NOTIFY_TO adresine e-posta gider.
  // Bildirim yapılandırılmamışsa sessizce atlanır; hata worker'ı düşürmez.
  scheduled(controller: ScheduledController, env: Cloudflare.Env, ctx: ExecutionContext) {
    ctx.waitUntil(
      dailyLeadCheck(env, controller.scheduledTime || Date.now(), { EmailMessage })
        .then((result) => console.log("izleme: gunluk kontrol", JSON.stringify(result)))
        .catch(() => undefined),
    );
  },
};

export default worker;
