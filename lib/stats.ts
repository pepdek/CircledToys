import { CAT_COPY } from "./copy";
type Named = { cats: string[]; name: string };
export function describe(items: Named[]) {
  const c: Record<string, number> = {};
  items.forEach(t => t.cats.forEach(x => (c[x] = (c[x] || 0) + 1)));
  const top = Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([x]) => CAT_COPY[x].label.toLowerCase());
  return `Mostly ${top.join(", ")}. Try ${items.slice(0, 3).map(t => t.name).join("; ")} first.`;
}
