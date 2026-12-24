import { env } from 'cloudflare:workers';
import { requireAdminUser } from '../admin-auth';
import { capabilities, ownerAllowed } from '../../server/lead-service.mjs';
import { notifyConfigured } from '../../server/lead-notify.mjs';
import { renderAdminPage, renderOwnerSetupPage } from '../../server/admin-page.mjs';
export const dynamic = 'force-dynamic';
export async function GET() {
 const identity = await requireAdminUser('/admin');
 if (!identity) return new Response('Yetkisiz erişim. Cloudflare Access girişi gerekli.', { status: 401, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } });
 return new Response(ownerAllowed(identity, env) ? renderAdminPage({ ...capabilities(env), notifyEnabled: notifyConfigured(env) }) : renderOwnerSetupPage({subject:identity.userId,email:identity.email}), {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",'Referrer-Policy':'no-referrer'}});
}
