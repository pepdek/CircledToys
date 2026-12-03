"use client";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { scrub, track } from "@/lib/track";
const ID = process.env.NEXT_PUBLIC_GA_ID || "G-NKX2J73650";
const PROD = process.env.NODE_ENV === "production";

export function Analytics() {
  const path = usePathname(), last = useRef("");
  // Config first (effects run in order), then our own page_view: GA's automatic one would send /l/<id> URLs and referrers.
  useEffect(() => {
    if (!PROD) return;
    const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
    w.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    w.gtag("js", new Date());
    w.gtag("config", ID, { send_page_view: false });
  }, []);
  useEffect(() => {
    if (!PROD) return;
    const loc = scrub(location.href);
    track("page_view", { page_location: loc, page_title: document.title, page_referrer: last.current || scrub(document.referrer) });
    last.current = loc;
  }, [path]);
  // One delegated listener sees every affiliate link. The link is never wrapped or redirected, and the beacon doesn't delay it.
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[rel~=sponsored]") as HTMLAnchorElement | null;
      if (!a) return;
      const merchant = /ebay\./.test(a.hostname) ? "ebay" : /amazon\./.test(a.hostname) ? "amazon" : a.hostname;
      track("outbound_click", { toy: a.dataset.toy || "unknown", merchant, placement: a.dataset.place || "unknown", transport_type: "beacon" });
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);
  return PROD ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" /> : null;
}
