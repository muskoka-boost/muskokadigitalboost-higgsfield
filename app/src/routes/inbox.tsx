import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import "../mdb.css";
import "../leads.css";
export const Route = createFileRoute("/inbox")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex,nofollow" },
      { title: "Test inbox | Muskoka Digital Boost" },
    ],
  }),
  component: Inbox,
});
type Lead = {
  id: string;
  name: string;
  email: string;
  company: string;
  source: string;
  brief: string;
  receipt: string;
  stage: string;
  note: string;
  created: number;
};
function Inbox() {
  const key = useRef(""),
    [data, D] = useState<{ leads: Lead[]; counts: { event: string; total: number }[] } | null>(
      null,
    ),
    [msg, M] = useState(""),
    [stage, S] = useState("All"),
    [busy, B] = useState(false);
  const stages = ["New", "Qualified", "Call requested", "Proposal", "Won", "Closed"];
  async function load(changes?: object) {
    B(true);
    M("");
    try {
      const r = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Inbox-Key": key.current },
        body: JSON.stringify(changes ? { ...changes, action: "update" } : { action: "list" }),
      });
      if (!r.ok) {
        if (r.status === 403) {
          key.current = "";
          D(null);
        }
        throw Error(
          r.status === 403 ? "Check the inbox access key." : "Inbox unavailable. Try again.",
        );
      }
      D(await r.json());
      M(changes ? "Changes saved." : "Inbox updated.");
    } catch (e) {
      M((e as Error).message);
    } finally {
      B(false);
    }
  }
  return (
    <main className="mdb reading leads">
      <a href="/">← Review site</a>
      <h1>Test inbox</h1>
      <p>Review only. No emails are sent.</p>
      <p role="status">{msg}</p>
      {!data ? (
        <form
          className="console"
          onSubmit={(e) => {
            e.preventDefault();
            key.current = String(new FormData(e.currentTarget).get("key")).trim();
            e.currentTarget.reset();
            load();
          }}
        >
          <label>
            Inbox access key
            <input required type="password" name="key" autoComplete="off" />
          </label>
          <button disabled={busy}>Open inbox</button>
        </form>
      ) : (
        <>
          <div className="tabs">
            <button disabled={busy} onClick={() => load()}>
              Refresh
            </button>
            <button
              disabled={busy}
              onClick={() => {
                key.current = "";
                D(null);
                M("");
              }}
            >
              Lock inbox
            </button>
          </div>
          <h3>First-party totals</h3>
          <p>Actions, not unique visitors. All review activity.</p>
          {data.counts.map((c) => (
            <div key={c.event} className="rowlink">
              {c.event}
              <strong>{c.total}</strong>
            </div>
          ))}
          <div className="console">
            <label>
              Latest 100 test inquiries
              <select value={stage} onChange={(e) => S(e.target.value)}>
                {["All", ...stages].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            {!data.leads.some((l) => stage === "All" || l.stage === stage) && (
              <p>No matching inquiries.</p>
            )}
            {data.leads
              .filter((l) => stage === "All" || l.stage === stage)
              .map((l) => (
                <details key={l.id}>
                  <summary>
                    {l.company} · {l.stage} · {l.source}
                  </summary>
                  <p>
                    {l.name} · {l.email} · {new Date(l.created).toLocaleString()}
                  </p>
                  <p style={{ whiteSpace: "pre-wrap" }}>{l.brief}</p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      load({ ...Object.fromEntries(new FormData(e.currentTarget)), id: l.id });
                    }}
                  >
                    <label>
                      Stage
                      <select name="stage" defaultValue={l.stage}>
                        {stages.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Internal notes
                      <textarea name="note" maxLength={1000} defaultValue={l.note} />
                    </label>
                    <button disabled={busy}>Save changes</button>
                  </form>
                  <h3>Confirmation preview · not sent</h3>
                  <p style={{ whiteSpace: "pre-wrap" }}>{l.receipt}</p>
                </details>
              ))}
          </div>
        </>
      )}
    </main>
  );
}
