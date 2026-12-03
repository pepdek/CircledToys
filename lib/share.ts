// The browser side of shared lists. Ownership and claims are random tokens kept in localStorage.
export type Share = { id: string; key: string };
const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };

export function myShare(): Share | null {
  try { return JSON.parse(get("circled-share") || "null"); } catch { return null; }
}
export function claimerToken() {
  let t = get("circled-claimer");
  if (!t) { t = crypto.randomUUID(); set("circled-claimer", t); }
  return t;
}
export const shortLink = (id: string) => `${location.origin}/l/${id}`;

async function call(path: string, method = "GET", body?: unknown, headers: Record<string, string> = {}) {
  const r = await fetch(`/api/lists${path}`, { method, headers: { "content-type": "application/json", ...headers }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, data: await r.json().catch(() => ({})) };
}

/** Create the short link the first time; afterwards keep the same link and update what's on it. */
export async function publish(toys: string[]): Promise<Share> {
  const cur = myShare();
  if (cur) {
    const { status } = await call(`/${cur.id}`, "PUT", { toys }, { "x-owner-key": cur.key });
    if (status === 200) return cur;
    if (status !== 404) throw new Error("save failed");
  }
  const { status, data } = await call("", "POST", { toys });
  if (status !== 201) throw new Error("create failed");
  set("circled-share", JSON.stringify(data));
  return data;
}

export type Shared = { toys: string[]; owner: boolean; claimed: string[]; mine: string[] };
export async function load(id: string): Promise<Shared | null> {
  const s = myShare();
  const headers: Record<string, string> = s?.id === id ? { "x-owner-key": s.key } : { "x-claimer": claimerToken() };
  const { status, data } = await call(`/${id}`, "GET", undefined, headers);
  if (status === 404) return null;
  if (status !== 200) throw new Error("load failed");
  return data;
}
export const setClaim = (id: string, slug: string, on: boolean) =>
  call(`/${id}/claims`, on ? "POST" : "DELETE", { slug, claimer: claimerToken() }).then(r => r.status);
