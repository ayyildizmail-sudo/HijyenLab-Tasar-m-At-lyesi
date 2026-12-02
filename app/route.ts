import html from '../frontend/index.html?raw';

// The page CSP lives in a <meta> tag, but frame-ancestors only works as an HTTP header.
// Only hijyenlab.com may embed the workshop (iframe); everything else is refused (clickjacking).
const metaCsp = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html)?.[1] ?? "default-src 'self'";
const FRAME_ANCESTORS = "frame-ancestors 'self' https://www.hijyenlab.com https://hijyenlab.com";
const PAGE_HEADERS: Record<string, string> = {
  'Content-Type': 'text/html; charset=utf-8',
  'Content-Security-Policy': metaCsp.replace(/;\s*$/, '') + '; ' + FRAME_ANCESTORS,
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000',
  'Cache-Control': 'no-cache',
};
export function GET() { return new Response(html, { headers: PAGE_HEADERS }); }
