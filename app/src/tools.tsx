import { useState, useEffect, useRef } from "react";
import { book } from "./scroll-scrub-scenes";
import { count, Inquiry } from "./leads";
const cash = (x: number) =>
  x.toLocaleString("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
const plans = ["Local Visibility", "Growth Engine", "Market Leader"],
  prices = [1500, 2750, 4500];
const additions: [string, number, number][] = [
  ["Booking calendar", 450, 1200],
  ["Online store", 1800, 4500],
  ["Copywriting", 500, 1400],
  ["Local SEO setup", 1000, 1800],
  ["CRM integration", 600, 1800],
  ["Brand refresh", 800, 2200],
];
const steps = [
  "Can a mobile visitor call with one tap?",
  "Does the first screen name your service and town?",
  "Can someone find a relevant completed project?",
  "Does a test inquiry arrive in your inbox?",
];
const fixes = [
  "Add a clearly labelled phone link and try it on a phone.",
  "Specify the service and coverage area near your headline.",
  "Link a relevant case study next to the offer.",
  "Check notification routing and test the form end to end.",
];
const priorities = [
  "Compress the largest opening image and defer nonessential scripts.",
  "Check keyboard navigation, form labels and colour contrast.",
  "Review titles, descriptions and whether important pages can be indexed.",
  "Update dependencies and inspect browser errors.",
];
const tabs = ["Free website audit", "Website estimate", "ROI calculator", "Find a plan"];
const names = [
  "Sale value ($)",
  "Leads per month",
  "Close rate (%)",
  "Gross margin (%)",
  "Monthly fee ($)",
  "Monthly ad spend ($)",
];
export function Tools() {
  const [tab, T] = useState(0),
    [text, R] = useState(""),
    [kind, K] = useState("Direct"),
    [pending, B] = useState(false),
    [msg, M] = useState(""),
    [url, U] = useState(""),
    [page, L] = useState(""),
    [pages, N] = useState(5),
    [extras, X] = useState<number[]>([]),
    [v, V] = useState([3000, 20, 25, 45, 2750, 500]),
    [scenario, S] = useState(100),
    [checks, C] = useState(["", "", "", ""]);
  const ctrl = useRef<AbortController | null>(null),
    cache = useRef(new Map<string, { until: number; text: string }>()),
    pause = useRef(0);
  useEffect(() => () => ctrl.current?.abort(), []);
  function clear() {
    ctrl.current?.abort();
    ctrl.current = null;
    B(false);
    M("");
    R("");
    K("Direct");
  }
  function result(type: string, body: string) {
    R(body);
    K(type);
    count(type);
  }
  const total = (idx: 1 | 2) =>
    3500 +
    Math.max(0, pages - 5) * (idx === 1 ? 175 : 325) +
    extras.reduce((sum, i) => sum + additions[i]![idx], 0);
  const [sale, leads, rate, margin, fee, ads] = v as [
    number,
    number,
    number,
    number,
    number,
    number,
  ];
  const customers = (leads * Math.min(100, (rate * scenario) / 100)) / 100,
    rev = sale * customers,
    spend = fee + ads,
    contribution = (sale * margin) / 100,
    profit = (rev * margin) / 100 - spend;
  const roi = `${cash(profit)} per month after marketing\nExpected customers: ${customers.toFixed(1)} • Monthly revenue: ${cash(rev)} • Annualized revenue: ${cash(rev * 12)}\nMarketing spend: ${cash(spend)} • ROI: ${spend ? ((100 * profit) / spend).toFixed(1) + "%" : "undefined without spend"}\nBreak-even customers: ${!spend ? 0 : contribution ? Math.ceil(spend / contribution) : "not attainable"} • Cost per customer: ${customers ? cash(spend / customers) : "not available"} • Break-even cost per lead: ${cash((contribution * Math.min(100, (rate * scenario) / 100)) / 100)}`;
  async function audit() {
    clear();
    let parsed: URL;
    try {
      parsed = new URL(url.includes("://") ? url.trim() : "https://" + url.trim());
      if (
        !["http:", "https:"].includes(parsed.protocol) ||
        parsed.password ||
        parsed.username ||
        !/\.[a-z]{2,}$/i.test(parsed.hostname) ||
        /\.(internal|localhost|local)$/i.test(parsed.hostname)
      )
        throw Error();
    } catch {
      M("Enter a valid public address such as https://example.ca");
      return;
    }
    const target = parsed.origin + parsed.pathname;
    L(target);
    const last = cache.current.get(target);
    if (last && last.until > Date.now()) {
      R(last.text);
      K("Audit report");
      M("Recent report, cached for ten minutes.");
      return;
    }
    if (pause.current > Date.now()) {
      M("Google is temporarily limiting checks. Try the guided check below.");
      return;
    }
    const run = new AbortController();
    ctrl.current = run;
    const timer = setTimeout(() => run.abort(), 45000);
    B(true);
    try {
      const r = await fetch(
        "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?strategy=mobile&category=performance&category=accessibility&category=seo&category=best-practices&url=" +
          encodeURIComponent(target),
        { signal: run.signal, referrerPolicy: "no-referrer" },
      );
      if (ctrl.current !== run) return;
      if (r.status === 429) {
        pause.current = Date.now() + Math.max(60, Number(r.headers.get("Retry-After")) || 0) * 1000;
        M("Google is temporarily limiting checks. Use the guided check or open PageSpeed.");
        return;
      }
      if (!r.ok) throw Error();
      const d = (await r.json()).lighthouseResult;
      if (ctrl.current !== run) return;
      if (d.runtimeError) throw Error();
      const rows = ["performance", "accessibility", "seo", "best-practices"]
        .map((id, i) => ({ category: d.categories[id], fix: priorities[i] }))
        .filter((x) => typeof x.category?.score === "number")
        .sort((a, b) => a.category.score - b.category.score);
      if (!rows.length) throw Error();
      const issues = Object.values<any>(d.audits || {})
        .filter(
          (a) =>
            a.scoreDisplayMode !== "informative" &&
            typeof a.score === "number" &&
            a.score < 0.9 &&
            a.title,
        )
        .sort((a, b) => a.score - b.score)
        .slice(0, 5);
      const report = [
        target + " • Mobile • " + new Date().toLocaleDateString("en-CA"),
        ...rows.map(
          ({ category: c, fix }) =>
            `${c.title}: ${Math.round(c.score * 100)}/100. ${c.score < 0.9 ? fix : "Maintain and retest after changes."}`,
        ),
        "Lighthouse findings to review:",
        ...issues.map((a) => a.title + (a.displayValue ? " (" + a.displayValue + ")" : "")),
        ...(!issues.length ? ["No flagged items returned. Check key actions manually."] : []),
      ].join("\n");
      cache.current.set(target, { text: report, until: Date.now() + 600000 });
      result("Audit report", report);
    } catch {
      if (ctrl.current === run)
        M("Mobile scores unavailable. Use the guided check below or open PageSpeed.");
    } finally {
      clearTimeout(timer);
      if (ctrl.current === run) {
        ctrl.current = null;
        B(false);
      }
    }
  }
  return (
    <>
      <section className="block" id="tools">
        <h2>Plan your next move.</h2>
        <div className="tabs">
          {tabs.map((s, i) => (
            <button
              key={s}
              aria-pressed={tab === i}
              onClick={() => {
                if (i !== tab) {
                  clear();
                  T(i);
                }
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="console">
          {tab === 0 && (
            <>
              <h3>What slows down your mobile site?</h3>
              <p>
                Test a public page you manage. Google receives the address without its query or
                fragment. Scores are lab checks, not rankings.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  audit();
                }}
              >
                <label>
                  Public page URL
                  <input
                    required
                    value={url}
                    inputMode="url"
                    onChange={(e) => {
                      clear();
                      U(e.target.value);
                      L("");
                      C(["", "", "", ""]);
                    }}
                    placeholder="https://example.ca"
                  />
                </label>
                <button disabled={pending}>
                  {pending ? "Running mobile checks…" : "Check my website"}
                </button>
                <p role="status">{msg}</p>
                {page && (
                  <a
                    href={"https://pagespeed.web.dev/?url=" + encodeURIComponent(page)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open Google PageSpeed ↗
                  </a>
                )}
              </form>
              <details>
                <summary>Guided conversion check · no Google scores required</summary>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    clear();
                    result(
                      "Guided check",
                      "Self-assessment only. " +
                        checks.filter((x) => x === "Yes").length +
                        " of 4 confirmed.\n" +
                        checks
                          .map(
                            (v, i) =>
                              steps[i] +
                              " " +
                              v +
                              ". " +
                              (v === "Yes" ? "Keep testing after changes." : fixes[i]),
                          )
                          .join("\n"),
                    );
                  }}
                >
                  {steps.map((s, i) => (
                    <label key={s}>
                      {s}
                      <select
                        required
                        value={checks[i]}
                        onChange={(e) => {
                          clear();
                          C(checks.map((x, j) => (i === j ? e.target.value : x)));
                        }}
                      >
                        <option value="">Choose an answer</option>
                        <option>Yes</option>
                        <option>No</option>
                        <option>Not sure</option>
                      </select>
                    </label>
                  ))}
                  <button>Build guided report</button>
                </form>
              </details>
            </>
          )}
          {tab === 1 && (
            <>
              <h3>Estimate a website project</h3>
              <p>
                Illustrative CAD range, not a quote. Assumes up to five pages at the $3,500 starting
                price. Each extra page adds $175 to $325. Hosting, taxes and software excluded.
              </p>
              <label>
                Pages: {pages}
                <input
                  type="range"
                  min={1}
                  max={40}
                  value={pages}
                  onChange={(e) => {
                    clear();
                    N(+e.target.value);
                  }}
                />
              </label>
              {additions.map(([s, a, b], i) => (
                <label key={s}>
                  <input
                    type="checkbox"
                    checked={extras.includes(i)}
                    onChange={(e) => {
                      clear();
                      X(e.target.checked ? [...extras, i] : extras.filter((x) => x !== i));
                    }}
                  />
                  {s} · {cash(a)} to {cash(b)}
                </label>
              ))}
              <div className="results" aria-live="polite">
                <strong>
                  {cash(total(1))} to {cash(total(2))}
                </strong>
              </div>
              <button
                onClick={() =>
                  result(
                    "Estimate",
                    `${pages} pages • ${extras.map((i) => additions[i]![0]).join(", ") || "Base build"}\nIllustrative: ${cash(total(1))} to ${cash(total(2))} CAD`,
                  )
                }
              >
                Save estimate
              </button>
            </>
          )}
          {tab === 2 && (
            <>
              <h3>What could a new lead be worth?</h3>
              <p>
                Illustrative CAD projections before overhead and taxes. ROI uses gross profit less
                fees and ads, divided by total marketing spend.
              </p>
              <div className="fields">
                {names.map((s, i) => (
                  <label key={s}>
                    {s}
                    <input
                      type="number"
                      step="any"
                      min={0}
                      max={i === 2 || i === 3 ? 100 : 10000000}
                      value={v[i]}
                      onChange={(e) => {
                        clear();
                        V(
                          v.map((x, j) =>
                            i === j ? Math.max(0, Math.min(+e.target.max, +e.target.value)) : x,
                          ),
                        );
                      }}
                    />
                  </label>
                ))}
              </div>
              <label>
                Close-rate scenario
                <select
                  value={scenario}
                  onChange={(e) => {
                    clear();
                    S(+e.target.value);
                  }}
                >
                  <option value={80}>Conservative (20% lower)</option>
                  <option value={100}>Base</option>
                  <option value={120}>Optimistic (20% higher, capped at 100%)</option>
                </select>
              </label>
              <div className="results report" aria-live="polite">
                <strong>{cash(profit)} / month</strong>
                {roi}
              </div>
              <button
                onClick={() =>
                  result(
                    "ROI scenario",
                    `Illustration • ${leads} leads at ${Math.min(100, (rate * scenario) / 100).toFixed(1)}% close rate\n${roi}`,
                  )
                }
              >
                Save scenario
              </button>
            </>
          )}
          {tab === 3 && (
            <form
              onChange={clear}
              onSubmit={(e) => {
                e.preventDefault();
                const [industry, site, goal, volume, budget] = Array.from(
                  e.currentTarget.querySelectorAll("select"),
                ).map((s) => s.selectedIndex) as [number, number, number, number, number];
                const cap = [1000, 1500, 2750, 4500][budget]!,
                  level = Math.max(goal, volume === 2 ? 1 : 0),
                  fit = Math.min(level, budget - 1);
                const line =
                  fit < 0
                    ? "No monthly plan fits yet. Start with a scope review."
                    : plans[fit] + " from " + cash(prices[fit]!) + "/month.";
                result(
                  "Plan match",
                  `${line} Budget: ${cash(cap)} CAD/month before ad spend. ${level > fit ? "The wider scope would start at " + cash(prices[level]!) + "/month." : ""}\nFirst 30 days: ${site ? "Plan a separate website build from $3,500." : "Test your existing contact path."} ${["Add local jobs and a photo-based quote request.", "Show rates and link guests directly to availability.", "Update store hours and connect product pages to directions.", "Choose one high-value service and a clear next step."][industry]}\nDays 31 to 60: ${["Build a service page around local searches.", "Test one search campaign after confirming ad budget.", "Coordinate search and social around one offer."][goal]}\nDays 61 to 90: Review ${["each inquiry personally", "weekly lead quality and follow-up time", "lead routing and response capacity"][volume]}. Target: ${["1 to 5", "6 to 15", "16+"][volume]} inquiries/month, not guaranteed.`,
                );
              }}
            >
              <div className="fields">
                {[
                  ["Industry", "Trades", "Hospitality", "Retail", "Other"],
                  ["Website", "Existing site", "No site"],
                  ["Priority", "Local discovery", "More inquiries", "Multiple channels"],
                  ["Monthly lead target", "1 to 5", "6 to 15", "16+"],
                  ["Monthly budget (CAD)", "1000", "1500", "2750", "4500"],
                ].map(([s, ...opts]) => (
                  <label key={s}>
                    {s}
                    <select>
                      {opts.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
              <button>Match my plan</button>
            </form>
          )}
          {text && (
            <div className="report" role="status">
              <h3>{kind}</h3>
              {text}
              <div className="actions">
                <button
                  onClick={() => {
                    const u = URL.createObjectURL(
                      new Blob(
                        [
                          "Muskoka Digital Boost • " +
                            kind +
                            "\n\n" +
                            text +
                            "\n\nmuskokadigitalboost.ca",
                        ],
                        { type: "text/plain" },
                      ),
                    );
                    const a = document.createElement("a");
                    a.href = u;
                    a.download = "MDB-" + kind + ".txt";
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(u), 2000);
                  }}
                >
                  Download report
                </button>
                <a href={book}>Include in a test inquiry ↓</a>
              </div>
            </div>
          )}
          <a className="talk" href={book}>
            Book a Strategy Call · test mode ↗
          </a>
        </div>
        <h3>Monthly support</h3>
        {plans.map((p, i) => (
          <details key={p}>
            <summary>
              {p} · from {cash(prices[i]!)} CAD
            </summary>
            <p>
              {
                [
                  "Local SEO, profile improvements, website updates and four social posts.",
                  "One Google Ads campaign, local search, eight posts and lead tracking.",
                  "Multi-channel campaigns, two articles, twelve or more posts and lead routing.",
                ][i]
              }
            </p>
          </details>
        ))}
        <p>
          Advertising spend, hosting and third-party costs are separate.{" "}
          <a href="https://muskokadigitalboost.ca/#pricing">Full pricing ↗</a>
        </p>
      </section>
      <Inquiry source={kind} summary={text} />
    </>
  );
}
