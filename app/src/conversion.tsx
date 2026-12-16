import { pagePath } from "./site-path";
import { book } from "./scroll-scrub-scenes";

const plans = [
  { name: "Local Visibility", price: "$1,500", fit: "For a business that needs a consistent local presence.", items: ["Monthly strategy and local SEO improvements", "Google Business Profile support, where eligible", "4 planned social posts each month", "Focused website updates and performance reporting"] },
  { name: "Growth Engine", price: "$2,750", fit: "For a business ready to build a steadier inquiry pipeline.", items: ["Everything in Local Visibility", "Management of one focused Google Ads campaign", "8 planned social posts each month", "SEO content, landing-page improvements and lead tracking"] },
  { name: "Market Leader", price: "$4,500", fit: "For an established business that needs broader marketing support.", items: ["Everything in Growth Engine", "Multi-channel planning and campaign management", "2 substantial SEO content pieces each month", "Up to 16 planned social posts and lead follow-up automation"] },
];
export function ProofStrip() {
  return <section className="proofStrip" aria-label="Local experience">
    <p>Based in Orillia. Working across Muskoka and Simcoe County.</p>
    <a href="#work">Explore work for local trades, service businesses and community organizations ↓</a>
  </section>;
}
export function Pricing() {
  return <section className="block pricing" id="pricing" aria-labelledby="pricing-title">
    <small>Clear starting points · CAD</small>
    <h2 id="pricing-title">Start with the foundation. Grow from there.</h2>
    <p>Choose a focused project or ongoing support. We confirm scope, responsibilities and costs in a written proposal before work begins.</p>
    <div className="projectPrice">
      <div><small>One-time project</small><h3>Website strategy &amp; build</h3><p>A clear message, responsive design and a path from the first visit to an inquiry.</p></div>
      <div><strong>From $3,500</strong><span>CAD · scoped to your business</span><a className="primaryLink" href={book}>Discuss my website →</a></div>
    </div>
    <h3>Monthly marketing support</h3>
    <div className="pricingGrid">{plans.map(p => <article key={p.name}>
      <h4>{p.name}</h4><p>{p.fit}</p>
      <p className="planPrice"><strong>{p.price}</strong><span>from / month · CAD</span></p>
      <ul>{p.items.map(item => <li key={item}>{item}</li>)}</ul>
      <a href={book}>Discuss {p.name} →</a>
    </article>)}</div>
    <details><summary>Other one-time projects</summary><dl className="projectList">
      <div><dt>SEO foundation sprint</dt><dd>From $1,500 CAD</dd></div>
      <div><dt>Campaign launch setup</dt><dd>From $1,250 CAD</dd></div>
      <div><dt>Conversion landing page</dt><dd>From $1,250 CAD</dd></div>
    </dl></details>
    <p className="priceNote">Advertising spend, photography and video production, printing, premium software, hosting and other third-party costs are separate. Final pricing depends on scope. Rankings and lead volume are not guaranteed.</p>
  </section>;
}
export function Process() {
  return <section className="block process" id="process" aria-labelledby="process-title">
    <small>How we work together</small><h2 id="process-title">Know what happens next.</h2>
    <ol className="processGrid">
      <li><span>01</span><h3>Talk about the business</h3><p>Bring your website, your priorities and the questions customers ask. We identify what needs attention first.</p></li>
      <li><span>02</span><h3>Agree on the plan</h3><p>Review the proposed scope, price, timeline and approval stages before committing to the work.</p></li>
      <li><span>03</span><h3>Build, review and launch</h3><p>Review the work at agreed stages. We check the customer journey and confirm handoff and support responsibilities.</p></li>
    </ol>
  </section>;
}
export function QuickFAQ() {
  return <section className="block quickFAQ" aria-labelledby="questions-title">
    <h2 id="questions-title">Before we talk.</h2>
    <details><summary>Can you improve my existing website?</summary><p>Yes. We can assess the current site and recommend focused improvements or a rebuild, depending on the business goal.</p></details>
    <details><summary>Do I need a monthly plan?</summary><p>No. A one-time website or focused project can stand alone. Ongoing support is scoped separately.</p></details>
    <details><summary>What will the first conversation cover?</summary><p>Your business, what customers need to do, your current website and the scope and budget that make sense. Sending a request does not commit you to a project.</p></details>
    <a className="textLink" href={pagePath("/faq")}>Read all frequently asked questions →</a>
  </section>;
}
