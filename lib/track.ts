// GA4 events. Safe to call before gtag.js loads: events queue in dataLayer. Never put list IDs in anything sent here.
type W = { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
export const track = (name: string, params: Record<string, string | number> = {}) => {
  try {
    const w = window as unknown as W;
    w.dataLayer = w.dataLayer || [];
    w.gtag = w.gtag || function () { w.dataLayer!.push(arguments); }; // gtag needs the Arguments object, not an array
    w.gtag("event", name, params);
  } catch { /* analytics must never break the page */ }
};
/** Shared list links look like /l/<id>. The id is the key to someone's list, so it must never leave the browser. */
export const scrub = (u: string) => {
  if (!u) return u;
  try { const x = new URL(u); if (x.pathname.startsWith("/l/")) x.pathname = "/l"; x.hash = ""; return x.toString(); } catch { return ""; }
};
