// Stores the seating chart and guest list in Netlify Blobs so everyone who opens the site sees the same thing.
// Optional: set an EDIT_PIN environment variable in Netlify to require a PIN before saving.
import { getStore } from "@netlify/blobs";

const KEY = "chart";
const SEAT_COUNT = 40;
const STATUSES = new Set(["yes", "wait", "no"]);
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
const str = (v) => String(v ?? "").slice(0, 160);

export default async (req) => {
  const store = getStore({ name: "seating", consistency: "strong" });
  const pinRequired = Boolean(process.env.EDIT_PIN);
  const current = (await store.get(KEY, { type: "json" })) || { seats: Array(SEAT_COUNT).fill(""), parties: null, updated: 0 };

  if (req.method === "GET") return json({ ...current, pinRequired });

  if (req.method === "PUT") {
    if (pinRequired && req.headers.get("x-edit-pin") !== process.env.EDIT_PIN) {
      return json({ error: "pin" }, 401);
    }
    let body;
    try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
    if (!Array.isArray(body.seats) || body.seats.length !== SEAT_COUNT) return json({ error: `need ${SEAT_COUNT} seats` }, 400);
    if (!Array.isArray(body.parties) || body.parties.length > 300) return json({ error: "bad guest list" }, 400);
    if ((body.base || 0) !== (current.updated || 0)) return json(current, 409); // someone saved in between
    const seats = body.seats.map((s) => str(s).slice(0, 80));
    const parties = [];
    for (const p of body.parties) {
      if (!p || !STATUSES.has(p.status) || !str(p.inv).trim()) return json({ error: "bad party" }, 400);
      parties.push({ inv: str(p.inv), invDiet: str(p.invDiet), guest: str(p.guest), guestDiet: str(p.guestDiet), status: p.status });
    }
    const next = { seats, parties, updated: Date.now() };
    await store.setJSON(KEY, next);
    return json(next);
  }

  return json({ error: "method not allowed" }, 405);
};

export const config = { path: "/api/seating" };
