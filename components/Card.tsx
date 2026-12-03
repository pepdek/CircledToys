import Link from "next/link";
import type { Light } from "@/lib/catalog";
import { CircleButton, CircleMark } from "./CircleButton";
import { VerdictLabel } from "./Verdict";
// Shared card markup. Grid re-exports it as a client component; rendering it as a server component made the home page heavier (HTML plus a serialized copy).
export function Card({ t, as: H = "h3" }: { t: Light; as?: "h3" | "h4" }) {
  return (
    <li className="flex flex-col gap-3 bg-white p-5">
      <p className="flex items-center gap-2 text-sm font-extrabold"><span className="bg-sun px-2 py-1">Ages {t.ages}</span><span className="text-ink/70">{t.year}</span>{t.v && <VerdictLabel v={t.v} small />}</p>
      <H className="text-xl font-black leading-tight"><span className="relative inline-block px-1 py-1"><Link href={`/toys/${t.slug}`} className="hover:underline">{t.name}</Link><CircleMark slug={t.slug} /></span></H>
      <p className="flex-1 text-[15px] leading-snug text-ink/80">{t.blurb}</p>
      <CircleButton slug={t.slug} name={t.name} />
      <a href={t.href} data-toy={t.slug} data-place="grid" target="_blank" rel="sponsored nofollow noopener" className="flex min-h-11 items-center justify-center font-semibold text-accent underline">
        {t.source === "Amazon" ? "Check price on Amazon" : "Find a used one on eBay"}<span className="sr-only"> for {t.name} (opens in new tab)</span>
      </a>
    </li>
  );
}
export const GRID = "grid grid-cols-1 gap-0.5 border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
