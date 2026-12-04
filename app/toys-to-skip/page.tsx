import fs from "node:fs";
import Link from "next/link";
import { meta } from "@/lib/meta";
// The page is docs/skip-list.md, rendered as is: edit the doc, not this file.
const LAST_CHECKED = ""; // set to e.g. "December 3, 2026" once every toy and source has been checked; shows on the page when filled in
const lines = fs.readFileSync("docs/skip-list.md", "utf8").split("\n");
const field = (k: string) => lines.find(l => l.startsWith(`**${k}:**`))!.replace(`**${k}:**`, "").trim();
export const metadata = meta(field("Page title"), field("Meta description"), "/toys-to-skip");

const inline = (s: string) => s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((p, i) => {
  const b = p.match(/^\*\*(.+)\*\*$/), l = p.match(/^\[(.+)\]\((.+)\)$/);
  if (b) return <strong key={i}>{b[1]}</strong>;
  if (!l) return p;
  return l[2].startsWith("/") ? <Link key={i} href={l[2]} className="text-accent underline">{l[1]}</Link>
    : <a key={i} href={l[2]} target="_blank" rel="noopener" className="text-accent underline">{l[1]}<span className="sr-only"> (opens in new tab)</span></a>;
});
const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());

export default function Skip() {
  const out: React.ReactNode[] = [];
  const body = lines.slice(lines.findIndex(l => l.startsWith("## ")));
  for (let i = 0; i < body.length; i++) {
    const l = body[i];
    if (!l.trim()) continue;
    if (l.startsWith("## ")) out.push(<h2 key={i} className="mt-8 text-2xl font-black">{l.slice(3)}</h2>);
    else if (l.startsWith("### ")) out.push(<h3 key={i} className="mt-4 text-xl font-extrabold">{l.slice(4)}</h3>);
    else if (l.startsWith("|")) {
      const rows: string[][] = [];
      while (i < body.length && body[i].startsWith("|")) rows.push(cells(body[i++]));
      i--;
      const [head, , ...rest] = rows;
      out.push(
        <div key={i} className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead><tr>{head.map(h => <th key={h} className="border-b-2 border-ink p-2">{h}</th>)}</tr></thead>
            <tbody>{rest.map((r, j) => <tr key={j} className="align-top">{r.map((c, k) => k ? <td key={k} className="border-b border-ink/20 p-2">{inline(c)}</td> : <th key={k} scope="row" className="border-b border-ink/20 p-2">{inline(c)}</th>)}</tr>)}</tbody>
          </table>
        </div>);
    } else if (/^\d+\. /.test(l)) {
      const items: string[] = [];
      while (i < body.length && /^\d+\. /.test(body[i])) items.push(body[i++].replace(/^\d+\. /, ""));
      i--;
      out.push(<ol key={i} className="list-decimal space-y-1 pl-6">{items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ol>);
    } else out.push(<p key={i}>{inline(l)}</p>);
  }
  return (
    <article className="max-w-3xl space-y-4 text-[17px] leading-relaxed">
      <h1 className="text-4xl font-black">Toys to skip</h1>
      {LAST_CHECKED && <p className="text-sm font-semibold">Last checked: {LAST_CHECKED}</p>}
      {out}
    </article>
  );
}
