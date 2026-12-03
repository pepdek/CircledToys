import type { Verdict } from "@/lib/verdicts";
import { VERDICT_LABEL } from "@/lib/verdicts";
const GLYPH: Record<Verdict, string> = { new: "M4 12l5 5L20 6", used: "M20 12a8 8 0 1 1-3-6.2M20 4v5h-5", skip: "M5 5l14 14M19 5L5 19" };
export function VerdictLabel({ v, small = false }: { v: Verdict; small?: boolean }) {
  return (
    <span className={`vlabel vlabel-${v}${small ? " vlabel-sm" : ""} ${small ? "" : "text-2xl"}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className={small ? "h-3.5 w-3.5" : "h-6 w-6"} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d={GLYPH[v]} /></svg>
      {VERDICT_LABEL[v]}
    </span>
  );
}
