import type { InquiryInput } from "./inquiry-schema";
const schema =
  "CREATE TABLE IF NOT EXISTS project_inquiries (id TEXT PRIMARY KEY, created_at TEXT DEFAULT CURRENT_TIMESTAMP, name TEXT, business TEXT, email TEXT, url TEXT, need TEXT, budget TEXT, details TEXT)";
const insert =
  "INSERT INTO project_inquiries (id,name,business,email,url,need,budget,details) VALUES (?,?,?,?,?,?,?,?)";
export async function saveBrief(b: Omit<InquiryInput, "website">) {
  const fields = [b.id, b.name, b.business, b.email, b.url, b.need, b.budget, b.details];
  if (import.meta.env["VITE_STORAGE"] === "d1") {
    // @ts-expect-error provided by the Cloudflare worker runtime
    const { env } = await import("cloudflare:workers");
    await env.DB.prepare(schema).run();
    await env.DB.prepare(insert)
      .bind(...fields)
      .run();
  } else {
    const { DatabaseSync } = await import("node:sqlite");
    const db = new DatabaseSync(process.env["INQUIRY_DB"] || "inquiries.sqlite");
    try {
      db.exec(schema);
      db.prepare(insert).run(...fields);
    } finally {
      db.close();
    }
  }
}

// Atomic counters shared across Worker instances. Fail closed if storage is unavailable.
export async function reserveVoice(now: number) {
  if (import.meta.env["VITE_STORAGE"] !== "d1") return;
  // @ts-expect-error supplied by the hosting runtime
  const { env } = await import("cloudflare:workers");
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS voice_limits (bucket TEXT PRIMARY KEY, period INTEGER, attempts INTEGER)",
  ).run();
  for (const [bucket, duration, limit] of [
    ["minute", 60000, 5],
    ["day", 86400000, 30],
  ] as const) {
    const row = await env.DB.prepare(
      `INSERT INTO voice_limits VALUES (?, ?, 1)
 ON CONFLICT(bucket) DO UPDATE SET period=excluded.period,
 attempts=CASE WHEN period=excluded.period THEN attempts+1 ELSE 1 END
 RETURNING attempts`,
    )
      .bind(bucket, Math.floor(now / duration))
      .first();
    if (!row || row.attempts > limit) throw Error("Voice limit reached");
  }
}
