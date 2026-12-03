// Published verdicts only: drafts are stripped by scripts/build-verdicts.mjs.
import raw from "@/data/verdicts.json";
export type Verdict = "new" | "used" | "skip";
export type Source = { type: "inspection"; on: string } | { type: "url"; url: string };
export type Claim = { text: string; source: Source };
export type VerdictData = {
  verdict: Verdict; one_line: string; edition?: string; then: string; now: string;
  changed?: Claim[]; breaks?: Claim[]; check_used?: Claim[]; works?: Claim[];
  week_test?: { kids: number; ages: number[]; days: number; result: string; note?: string };
  instead?: string[]; checked_on: string;
};
const all = raw as Record<string, VerdictData>;
export const verdictOf = (slug: string): VerdictData | undefined => all[slug];
export const verdicts = Object.entries(all).map(([slug, v]) => ({ slug, ...v }));
export const VERDICT_LABEL: Record<Verdict, string> = { new: "Buy new", used: "Buy used", skip: "Skip" };
