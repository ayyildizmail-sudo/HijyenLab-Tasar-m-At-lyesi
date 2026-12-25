// Ana sayfa ("/") Türkiye dışından açılırsa sayfaya fiyatsız akış işareti konur: <meta name="hl-market" content="abroad">.
// frontend/i18n/i18n.js bu işareti okur; Türkçe sayfada da TL fiyatı yerine teklif isteme formu açılır.
// Ülke yalnız Cloudflare'in o istek için bildirdiği koddur; kaydedilmez, tarayıcıya gönderilmez.
// Ülke bilinmiyorsa (boş, XX, Tor için T1) sayfa olduğu gibi kalır, fiyat görünür.
export const MARKET_META = '<meta name="hl-market" content="abroad">';
const LOCAL = new Set(['localhost', '127.0.0.1', '[::1]']);
// Bilgisayarda denemede Cloudflare ülkesi gerçek değildir; yalnız elle verilen cf-ipcountry başlığı geçerlidir.
export function visitorCountry(request) {
  const code = LOCAL.has(new URL(request.url).hostname) ? request.headers.get('cf-ipcountry') : request.cf?.country;
  return typeof code === 'string' && /^[A-Z]{2}$/.test(code) && code !== 'XX' ? code : null;
}
export function isMainPage(request) {
  const { pathname } = new URL(request.url);
  return ['GET', 'HEAD'].includes(request.method) && (pathname === '/' || pathname === '/index.html');
}
export async function marketPage(request, assets) {
  const country = visitorCountry(request);
  if (!country || country === 'TR') return assets.fetch(request);
  // Koşullu istek 304 döndürüp tarayıcıda saklı fiyatlı sayfayı açtırmasın.
  const headers = new Headers(request.headers);
  for (const name of ['if-none-match', 'if-modified-since']) headers.delete(name);
  const page = await assets.fetch(new Request(request, { headers }));
  if (page.status !== 200 || !/^text\/html/i.test(page.headers.get('content-type') || '')) return page;
  const out = new Headers(page.headers);
  for (const name of ['etag', 'last-modified', 'content-length']) out.delete(name);
  out.set('Cache-Control', 'private, no-cache');
  if (request.method === 'HEAD') return new Response(null, { status: 200, headers: out });
  return new Response((await page.text()).replace(/<head>/i, m => m + MARKET_META), { status: 200, headers: out });
}
