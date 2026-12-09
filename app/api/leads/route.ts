import { env } from 'cloudflare:workers';
import { EmailMessage } from 'cloudflare:email';
import { handleLeadIngest } from '../../../server/lead-service.mjs';
import { notifyNewLead } from '../../../server/lead-notify.mjs';
export const dynamic = 'force-dynamic';
// Yeni talep kaydedilince (201) ürün sahibine kişisel veri içermeyen kısa bir bildirim e-postası gider.
// "Tekrar" olarak işaretlenen talepte (aynı telefon/e-posta, 24 saatte 3'ten fazla) e-posta gitmez.
async function handle(request: Request) {
  return handleLeadIngest(request, env, env.DB, Date.now(), {}, {
    onCreated: (lead: unknown, id: string, now: number, meta?: { repeat?: boolean }) => notifyNewLead(env, lead, id, now, { EmailMessage, repeat: meta?.repeat === true }),
  });
}
export { handle as GET, handle as POST, handle as PUT, handle as PATCH, handle as DELETE, handle as OPTIONS };
