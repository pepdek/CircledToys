// Claimable lists. Stores toy slugs and random tokens only: no names, no emails.
import { getStore } from "@netlify/blobs";
import { createHash, randomBytes, randomInt } from "node:crypto";

const ABC = "23456789abcdefghjkmnpqrstuvwxyz"; // no 0/o/1/l/i, so links survive being read aloud
const newId = () => Array.from({ length: 8 }, () => ABC[randomInt(ABC.length)]).join("");
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
const isSlug = (s: unknown): s is string => typeof s === "string" && /^[a-z0-9-]{1,100}$/.test(s);
const isToken = (s: unknown): s is string => typeof s === "string" && /^[A-Za-z0-9-]{16,64}$/.test(s);
const cleanToys = (v: unknown) => Array.isArray(v) && v.length <= 100 && v.every(isSlug) ? [...new Set(v)] : null;
type List = { toys: string[]; owner: string };

export default async (req: Request) => {
  const [, , , id, sub] = new URL(req.url).pathname.split("/"); // /api/lists/:id/claims
  const store = getStore({ name: "lists", consistency: "strong" });
  const body = req.method === "GET" ? {} : await req.json().catch(() => ({}));

  if (!id) {
    const toys = cleanToys(body.toys);
    if (req.method !== "POST" || !toys?.length) return json({ error: "bad request" }, 400);
    const key = randomBytes(18).toString("hex");
    for (let i = 0; i < 3; i++) {
      const newList = newId();
      const { modified } = await store.setJSON(`list/${newList}`, { toys, owner: hash(key) }, { onlyIfNew: true });
      if (modified) return json({ id: newList, key }, 201);
    }
    return json({ error: "try again" }, 503);
  }

  if (!/^[a-z0-9]{8}$/.test(id)) return json({ error: "not found" }, 404);
  const list = (await store.get(`list/${id}`, { type: "json" })) as List | null;
  if (!list) return json({ error: "not found" }, 404);
  const ownerKey = req.headers.get("x-owner-key");
  const isOwner = !!ownerKey && hash(ownerKey) === list.owner;

  if (!sub && req.method === "PUT") {
    const toys = cleanToys(body.toys);
    if (!isOwner) return json({ error: "not yours" }, 403);
    if (!toys) return json({ error: "bad request" }, 400);
    await store.setJSON(`list/${id}`, { ...list, toys });
    return json({ ok: true });
  }

  if (!sub && req.method === "GET") {
    // The list's maker never receives claims, so the surprise holds.
    if (isOwner) return json({ toys: list.toys, owner: true, claimed: [], mine: [] });
    const me = req.headers.get("x-claimer");
    const { blobs } = await store.list({ prefix: `claim/${id}/` });
    const claims = await Promise.all(blobs.map(async b => [b.key.split("/")[2], await store.get(b.key)] as const));
    const live = claims.filter(([slug, who]) => who && list.toys.includes(slug));
    return json({ toys: list.toys, owner: false, claimed: live.map(c => c[0]), mine: live.filter(c => c[1] === me).map(c => c[0]) });
  }

  if (sub === "claims" && (req.method === "POST" || req.method === "DELETE")) {
    const { slug, claimer } = body;
    if (isOwner) return json({ error: "this is your list" }, 403);
    if (!isSlug(slug) || !isToken(claimer) || !list.toys.includes(slug)) return json({ error: "bad request" }, 400);
    const k = `claim/${id}/${slug}`;
    if (req.method === "POST") {
      // onlyIfNew: when two people tap at once, exactly one wins.
      const { modified } = await store.set(k, claimer, { onlyIfNew: true });
      return modified || (await store.get(k)) === claimer ? json({ ok: true }) : json({ error: "taken" }, 409);
    }
    if ((await store.get(k)) === claimer) await store.delete(k);
    return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
};

export const config = {
  path: ["/api/lists", "/api/lists/:id", "/api/lists/:id/claims"],
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
