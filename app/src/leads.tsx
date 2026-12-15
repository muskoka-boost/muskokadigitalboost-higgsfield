import { useState, useRef, useEffect } from "react";
import "./leads.css";
export function count(event: string) {
  void fetch("/api/review", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "count", event }),
  }).catch(() => {});
}
export function BookingTracker() {
  useEffect(() => {
    function click(e: MouseEvent) {
      if (e.target instanceof Element && e.target.closest('a[href="/#inquiry"]'))
        count("Booking click");
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
export function Inquiry({ source, summary }: { source: string; summary: string }) {
  const id = useRef(""),
    [busy, B] = useState(false),
    [receipt, R] = useState(""),
    [error, E] = useState("");
  return (
    <section className="block leads" id="inquiry">
      <small>Review only • No email delivery</small>
      <h2>Request a strategy call.</h2>
      <p>
        Test with fictional details and an example.com address only. This saves a test record in the
        private review inbox. It does not book an appointment.
      </p>
      {receipt ? (
        <div className="console">
          <h3>Test inquiry saved.</h3>
          <p>Confirmation preview only. No email sent.</p>
          <p style={{ whiteSpace: "pre-wrap" }}>{receipt}</p>
          <button onClick={() => R("")}>Start another test</button>
        </div>
      ) : (
        <form
          className="console"
          onSubmit={async (e) => {
            e.preventDefault();
            if (busy) return;
            const f = new FormData(e.currentTarget);
            const include = f.has("attach") && !!summary;
            id.current ||= crypto.randomUUID();
            B(true);
            E("");
            try {
              const r = await fetch("/api/review", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  action: "submit",
                  id: id.current,
                  name: f.get("name"),
                  company: f.get("company"),
                  email: f.get("email"),
                  brief: String(f.get("brief")) + (include ? "\n\n" + summary : ""),
                  source: include ? source : "Direct",
                }),
              });
              if (!r.ok)
                throw Error(
                  r.status === 422
                    ? "Check your fields and use a test email at example.com."
                    : "Could not confirm the save. Please retry.",
                );
              R((await r.json()).receipt);
              id.current = "";
            } catch (err) {
              E((err as Error).message);
            } finally {
              B(false);
            }
          }}
        >
          <div className="fields">
            <label>
              Test name
              <input name="name" required maxLength={70} />
            </label>
            <label>
              Example business
              <input name="company" required maxLength={90} />
            </label>
          </div>
          <label>
            Test email
            <input
              name="email"
              required
              type="email"
              maxLength={160}
              placeholder="owner@example.com"
            />
          </label>
          <label>
            What should customers do on your site?
            <textarea required name="brief" maxLength={900} />
          </label>
          {summary && (
            <label key={summary}>
              <input type="checkbox" name="attach" /> Include this {source.toLowerCase()} with the
              inquiry<p>{summary}</p>
            </label>
          )}
          <p>
            <a href="/privacy">Privacy Policy</a>
          </p>
          <button disabled={busy}>{busy ? "Saving…" : "Save test inquiry"}</button>
          <p role="alert">{error}</p>
        </form>
      )}
    </section>
  );
}
