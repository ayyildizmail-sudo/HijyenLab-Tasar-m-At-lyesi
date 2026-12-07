import { env } from 'cloudflare:workers';
import { handleAdminStats } from '../../../../server/lead-service.mjs';
import { getAdminUser as getChatGPTUser } from '../../../admin-auth';
export const dynamic = 'force-dynamic';
async function handle(request: Request) { return handleAdminStats(request, env, env.DB, await getChatGPTUser()); }
export { handle as GET, handle as POST, handle as PUT, handle as PATCH, handle as DELETE, handle as OPTIONS };
