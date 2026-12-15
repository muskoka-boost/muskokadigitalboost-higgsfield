import { createFileRoute } from "@tanstack/react-router";

import { z } from "zod";
const event = z.enum([
  "Audit report",
  "Guided check",
  "Estimate",
  "ROI scenario",
  "Plan match",
  "Booking click",
]);
const test = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(1).max(70),
  company: z.string().trim().min(1).max(90),
  email: z
    .string()
    .email()
    .max(160)
    .regex(/@example\.(com|org|net)$/i),
  brief: z.string().trim().min(1).max(3500),
  source: z.union([event, z.literal("Direct")]),
});
const edit = z.object({
  id: z.string().uuid(),
  stage: z.enum(["New", "Qualified", "Call requested", "Proposal", "Won", "Closed"]),
  note: z.string().max(1000),
});
function reply(value: unknown, status = 200) {
  return Response.json(value, { status, headers: { "Cache-Control": "private, no-store" } });
}
export const Route = createFileRoute("/api/review")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (
          !request.headers.get("content-type")?.startsWith("application/json") ||
          request.headers.get("sec-fetch-site") === "cross-site" ||
          Number(request.headers.get("content-length")) > 20000
        )
          return reply({}, 400);
        const { bindings } = await import('../../lib/bindings.server');
        const { DB, MDB_INBOX_KEY } = bindings();
        if (!DB) return reply({}, 503);
        const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
        if (!b) return reply({}, 400);
        if (b.action === "count") {
          const r = event.safeParse(b.event);
          if (!r.success) return reply({}, 400);
          await DB.prepare(
            `INSERT INTO review_counts(day,event) VALUES(date('now'),?) ON CONFLICT(day,event) DO UPDATE SET count=count+1`,
          )
            .bind(r.data)
            .run();
          return reply({ ok: true });
        }
        if (b.action === "submit") {
          const r = test.safeParse(b);
          if (!r.success) return reply({}, 422);
          const { id, name, company, email, brief, source } = r.data;
          const receipt = `Subject: We received your strategy request\n\nHi ${name},\n\nThank you for reaching out about ${company}. We’ve received your inquiry. We’ll review it and follow up to arrange a time. No appointment has been booked yet.\n\nMuskoka Digital Boost`;
          await DB.prepare(
            "INSERT INTO review_inquiries(id,created,name,company,email,brief,source,receipt) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING",
          )
            .bind(id, Date.now(), name, company, email, brief, source, receipt)
            .run();
          return reply({ ok: true, receipt });
        }
        if (!MDB_INBOX_KEY || request.headers.get("X-Inbox-Key") !== MDB_INBOX_KEY)
          return reply({}, 403);
        if (b.action === "update") {
          const r = edit.safeParse(b);
          if (!r.success) return reply({}, 400);
          await DB.prepare("UPDATE review_inquiries SET stage=?,note=? WHERE id=?")
            .bind(r.data.stage, r.data.note, r.data.id)
            .run();
        } else if (b.action !== "list") return reply({}, 400);
        const leads = await DB.prepare(
          "SELECT * FROM review_inquiries ORDER BY created DESC LIMIT 100",
        ).all();
        const counts = await DB.prepare(
          `SELECT event,sum(count) as total FROM review_counts GROUP BY event UNION ALL SELECT 'Test inquiries',count(*) FROM review_inquiries`,
        ).all();
        return reply({ leads: leads.results, counts: counts.results });
      },
    },
  },
});
