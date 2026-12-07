// Yönetici kimliği: şirketin Cloudflare hesabında Cloudflare Access (ACCESS_TEAM_DOMAIN + ACCESS_AUD tanımlıysa),
// aksi halde eski ChatGPT Sites kimliği (geriye dönük uyumluluk). Access tanımlıyken Sites başlıkları yok sayılır.
import { env } from "cloudflare:workers";
import { headers } from "next/headers";
import { accessConfigured, verifyAccessRequest } from "../server/access-auth.mjs";
import { getChatGPTUser, requireChatGPTUser, type ChatGPTUser } from "./chatgpt-auth";

export type AdminUser = ChatGPTUser;

export function usesAccess(): boolean {
  return accessConfigured(env as unknown as Record<string, unknown>);
}

// Kendi Cloudflare hesabında (HOSTING=own-cloudflare) Sites başlıkları kimseyce silinmez, taklit edilebilir:
// Access ayarı eksikse panel tamamen kapalı kalır, eski kimliğe asla geri dönülmez.
function ownCloudflare(): boolean {
  return (env as unknown as Record<string, unknown>).HOSTING === "own-cloudflare";
}

export async function getAdminUser(): Promise<AdminUser | null> {
  if (ownCloudflare() && !usesAccess()) return null;
  if (usesAccess()) {
    const h = await headers();
    return verifyAccessRequest({ headers: h } as unknown as Request, env as unknown as Record<string, unknown>);
  }
  return getChatGPTUser();
}

// Sayfa için: Access'te kimlik yoksa null döner (Access zaten girişe yönlendirir); Sites'ta giriş sayfasına yönlendirir.
export async function requireAdminUser(returnTo: string): Promise<AdminUser | null> {
  if (usesAccess() || ownCloudflare()) return getAdminUser();
  return requireChatGPTUser(returnTo);
}
