// Published verdicts only: drafts live in drafts/verdicts (gitignored) and never reach the build.
import raw from "@/data/verdicts.json";
export type Verdict = "new" | "used" | "skip";
export type Source = { type: "url"; url: string } | { type: "inspection"; on: string };
/** One claim: what, which edition it applies to, and where it comes from. */
export type Claim = { text: string; edition: string; sources: Source[] };
export type Owner = Claim & { sentiment: "good" | "bad" };
export type Recall = Claim & { found?: boolean };
export type VerdictData = {
  level: "researched" | "tested"; verdict: Verdict; one_line: string; edition?: string;
  then: string; now: string; then_sources?: Source[]; now_sources?: Source[];
  changed?: Claim[]; breaks?: Claim[]; works?: Claim[]; owners_say?: Owner[]; recalls?: Recall[]; used_checks?: Claim[];
  week_test?: { kids: number; ages: number[]; days: number; result: string; note?: string };
  instead?: string[]; checked_on: string;
};
const all = raw as unknown as Record<string, VerdictData>;
export const verdictOf = (slug: string): VerdictData | undefined => all[slug];
export const verdicts = Object.entries(all).map(([slug, v]) => ({ slug, ...v }));
export const VERDICT_LABEL: Record<Verdict, string> = { new: "Buy new", used: "Buy used", skip: "Skip" };
export const RESEARCHED_NOTE = "Researched with AI, checked by us. Not hands-on tested.";
export const isStale = (v: VerdictData) => Date.now() - Date.parse(v.checked_on) > 183 * 864e5; // about six months
