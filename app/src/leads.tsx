import { pagePath, isStaticSite } from "./site-path";
import { useState, useRef, useEffect } from "react";
import "./leads.css";
export function count(event: string) {
  if (isStaticSite) return;
  void fetch("/api/review", {
    method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "count", event }),
  }).catch(() => {});
}
export function BookingTracker() {
  useEffect(() => {
    if (isStaticSite) return;
    const inquiryPath = pagePath("/#inquiry");
    function click(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      if (e.target.closest("a")?.getAttribute("href") === inquiryPath) count("Booking click");
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
const endpoint = "https://formspree.io/f/xdajpwvp";
export function Inquiry({ source, summary }: { source: string; summary: string }) {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const errorRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);
  useEffect(() => { if (sent) successRef.current?.focus(); }, [sent]);
  useEffect(() => { if (error) errorRef.current?.focus(); }, [error]);
  return <section className="block leads contactSection" id="inquiry" aria-labelledby="inquiry-title">
    <div className="contactIntro">
      <small>Let’s talk about your business</small>
      <h2 id="inquiry-title">Tell us what you want to improve.</h2>
      <p>Share a little about your business and where you want to go next. We’ll review your request and follow up by email to arrange a conversation.</p>
      <p>A request is the first step. No appointment is booked until a time is confirmed.</p>
      <a href="mailto:asuter@muskokadigitalboost.ca">Prefer email? asuter@muskokadigitalboost.ca ↗</a>
    </div>
    {sent ? <div className="console contactSuccess" role="status" tabIndex={-1} ref={successRef}>
      <h3>Your request has been sent.</h3><p>Thank you for contacting Muskoka Digital Boost. We’ll review your message and reply to the email you provided to discuss the next step.</p>
      <p>No appointment has been booked yet.</p><button onClick={() => setSent(false)}>Send another inquiry</button>
    </div> : <form className="console contactForm" action={endpoint} method="POST" aria-busy={busy}
      onSubmit={async e => {
        e.preventDefault();
        if (submitting.current) return;
        const form = e.currentTarget;
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        if (String(data.get("_gotcha") || "")) return;
        if (data.has("attach") && summary) data.set("tool_summary", source + "\n" + summary);
        data.delete("attach");
        data.set("landing_page", window.location.origin + window.location.pathname);
        submitting.current = true; setBusy(true); setError("");
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 20000);
        try {
          const response = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" }, signal: controller.signal });
          if (!response.ok) throw new Error("Could not confirm your request.");
          setSent(true);
        } catch {
          setError("We couldn’t confirm your request. Your details are still here. Try again, or email asuter@muskokadigitalboost.ca. If a request already arrived, we’ll treat the retry as the same inquiry.");
        } finally { clearTimeout(timer); submitting.current = false; setBusy(false); }
      }}>
      <input type="hidden" name="_subject" value="New strategy call request — Muskoka Digital Boost" />
      <div className="formTrap" aria-hidden="true"><label>Leave this field empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="fields">
        <label>Your name <span aria-hidden="true">*</span><input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Business name<input name="company" autoComplete="organization" maxLength={100} /></label>
      </div>
      <label>Email address <span aria-hidden="true">*</span><input name="email" required type="email" autoComplete="email" inputMode="email" spellCheck={false} maxLength={200} /></label>
      <label>What would you like help with?<select name="service" defaultValue="Website design">
        {["Website design", "Local SEO", "Google Ads", "Monthly marketing", "Something else / not sure yet"].map(s => <option key={s}>{s}</option>)}
      </select></label>
      <label>Your website <span className="optional">(optional)</span><input name="website" type="url" inputMode="url" autoComplete="url" spellCheck={false} placeholder="https://yourbusiness.ca" maxLength={500} /></label>
      <label>What would you like to improve? <span aria-hidden="true">*</span><textarea name="message" required maxLength={3500} aria-describedby="inquiry-help" /></label>
      <p id="inquiry-help">Tell us what you do, where you work and what you’d like more customers to do. Fields marked * are required.</p>
      {summary && <div className="attachReport"><label><input type="checkbox" name="attach" /> Include my planning-tool results</label><details><summary>Review the results</summary><p>{summary}</p></details></div>}
      <p className="consent">By sending this request, you agree we may contact you about it. Your details are processed by Formspree. <a href={pagePath("/privacy")}>Read our privacy policy</a>.</p>
      <button type="submit" disabled={busy}>{busy ? "Sending…" : "Request a Strategy Call →"}</button>
      <p ref={errorRef} tabIndex={-1} role="alert" className="formError">{error}</p>
    </form>}
  </section>;
}
