import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/netlify-db";
import { arrivals } from "../../db/schema.ts";

const json = (body, status = 200) => Response.json(body, {
  status,
  headers: { "cache-control": "no-store" },
});

export default async (req) => {
  const editPin = process.env.EDIT_PIN;

  if (req.method === "GET") {
    const db = drizzle();
    const entries = await db.select({ name: arrivals.name, at: arrivals.at, walkin: arrivals.walkin }).from(arrivals);
    return json({ arrivals: entries.map((entry) => ({ ...entry, at: entry.at.getTime() })), pinRequired: Boolean(editPin) });
  }

  if (req.method === "POST") {
    if (editPin && req.headers.get("x-edit-pin") !== editPin) return json({ error: "pin" }, 401);
    let body;
    try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 120 || name.includes("\0") || typeof body.in !== "boolean") {
      return json({ error: "valid name and check-in status required" }, 400);
    }
    const db = drizzle();
    const nameKey = name.toLowerCase();
    if (body.in) {
      const entry = { name, at: new Date(), walkin: body.walkin === true };
      await db.insert(arrivals).values({ nameKey, ...entry }).onConflictDoUpdate({ target: arrivals.nameKey, set: entry });
      return json({ ...entry, at: entry.at.getTime() });
    }
    await db.delete(arrivals).where(eq(arrivals.nameKey, nameKey));
    return json({ name, removed: true });
  }

  return json({ error: "method not allowed" }, 405);
};

export const config = { path: "/api/checkin" };
