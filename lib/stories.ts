import { readFileSync } from "node:fs";
import { join } from "node:path";
// docs/toy-stories.md is the source: "## slug" then one paragraph. Server-only (read at build time).
const text = readFileSync(join(process.cwd(), "docs/toy-stories.md"), "utf8");
export const stories = new Map([...text.matchAll(/^## (\S+)\n(.+)$/gm)].map(m => [m[1], m[2].trim()]));
