import * as workers from 'cloudflare:workers';
import { EmailMessage } from 'cloudflare:email';
import { handleLeadIngest } from '../../../server/lead-service.mjs';
import { notifyNewLead } from '../../../server/lead-notify.mjs';
import { forwardLead } from '../../../server/lead-forward.mjs';
import { watchLeadResponse } from '../../../server/lead-monitor.mjs';
export const dynamic = 'force-dynamic';
// Yeni talep kaydedilince (201) ürün sahibine kişisel veri içermeyen kısa bir bildirim e-postası gider.
// "Tekrar" olarak işaretlenen talepte (aynı telefon/e-posta, 24 saatte 3'ten fazla) e-posta gitmez.
// Canlı izleme: talep sunucu hatasıyla (5xx) kaydedilemezse saatte en çok bir uyarı e-postası gider.
// İzleme yanıttan sonra arka planda çalışır (waitUntil); hatası talebin yanıtını asla değiştirmez.
function watch(request: Request, response: Response | null) {
  try {
    const cache = (globalThis as { caches?: { default?: unknown } }).caches?.default;
    const job = watchLeadResponse(request, response, workers.env, Date.now(), { EmailMessage, cache });
    if (typeof workers.waitUntil === 'function') workers.waitUntil(job);
  } catch { /* izleme talebi bozmaz */ }
}
async function handle(request: Request) {
  const env = workers.env;
  let response: Response;
  try {
    response = await handleLeadIngest(request, env, env.DB, Date.now(), {}, {
      onCreated: (lead: unknown, id: string, now: number, meta?: { repeat?: boolean }) => {
        const repeat = meta?.repeat === true;
        // Satış paneline aktarım yanıttan sonra arka planda yürür; anahtar girilmemişse kapalıdır.
        if (typeof workers.waitUntil === 'function') workers.waitUntil(forwardLead(env, lead, id, { repeat }));
        return notifyNewLead(env, lead, id, now, { EmailMessage, repeat });
      },
    });
  } catch (error) {
    watch(request, null);
    throw error;
  }
  if (response.status >= 500) watch(request, response);
  return response;
}
export { handle as GET, handle as POST, handle as PUT, handle as PATCH, handle as DELETE, handle as OPTIONS };
