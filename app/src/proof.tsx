import "./proof.css";
type Feedback = { quote: string; attribution: string; approved: boolean };
const feedback: Feedback[] = [];
export function Testimonials({ entries = feedback }: { entries?: Feedback[] }) {
  const quotes = entries.filter(
    (e) => e.approved === true && e.quote.trim() && e.attribution.trim(),
  );
  if (!quotes.length) return null;
  return (
    <section className="block feedback" id="testimonials" aria-labelledby="feedback-title">
      <h2 id="feedback-title">In our clients’ words</h2>
      {quotes.map(({ quote, attribution }) => (
        <figure key={attribution + quote}>
          <blockquote>{quote}</blockquote>
          <figcaption>{attribution}</figcaption>
        </figure>
      ))}
    </section>
  );
}
export function Founder() {
  return (
    <section id="studio" className="block founder" aria-labelledby="founder-title">
      <div>
        <small>A note from the founder</small>
        <h2 id="founder-title">What makes someone choose you?</h2>
      </div>
      <div>
        <p>
          When I look at a business website, I start with a simple question: what would I need to
          know before I picked up the phone?
        </p>
        <p>
          For a cottage owner, it might be whether a crew can reach a property by water. For a
          family planning a weekend away, it might be the full price of their stay.
        </p>
        <p>
          That’s where I start with businesses across Muskoka and Simcoe County. I want to hear the
          questions your customers ask every week. Then we can put those answers where people look
          for them, from a Google search to the page where they request a quote.
        </p>
        <p>If we speak, bring one question you’re tired of answering. We’ll start there.</p>
        <a href="mailto:asuter@muskokadigitalboost.ca">Send me your question ↗</a>
      </div>
    </section>
  );
}
