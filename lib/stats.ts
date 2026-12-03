import { CAT_COPY } from "./copy";
import type { Toy } from "./catalog";
const top = (m: Record<string, number>, n: number) => Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n).map(e => e[0]);
const list = (a: string[]) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
export function describe(items: Toy[]) {
  const c: Record<string, number> = {}, f: Record<string, number> = {};
  items.forEach(t => { t.cats.forEach(x => (c[x] = (c[x] || 0) + 1)); f[t.tags[0]] = (f[t.tags[0]] || 0) + 1; });
  const fr = top(f, 4).map(x => x.replace(/-/g, " "));
  return `The shelf is strongest in ${list(top(c, 3).map(x => CAT_COPY[x].label.toLowerCase()))}, with franchises such as ${list(fr)} anchoring the aisle. Our top picks: ${items.slice(0, 3).map(t => t.name).join("; ")}.`;
}
