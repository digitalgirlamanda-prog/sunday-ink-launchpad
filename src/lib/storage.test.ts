import { it, expect } from "vitest";
import { saveBrief } from "./storage.server";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync } from "node:fs";
it("stores a consultation with its package and rejects duplicate IDs", async () => {
  const path = mkdtempSync("/tmp/ink-") + "/test.sqlite";
  process.env["INQUIRY_DB"] = path;
  const record = {
    name: "Demo",
    business: "Test",
    id: crypto.randomUUID(),
    email: "test@example.org",
    url: "",
    need: "AI Receptionist Pro",
    budget: "Not sure yet",
    details: "Consultation",
  } as const;
  await saveBrief(record);
  await expect(saveBrief(record)).rejects.toThrow();
  const db = new DatabaseSync(path);
  expect(db.prepare("select * from project_inquiries").get()).toMatchObject(record);
  db.close();
});
