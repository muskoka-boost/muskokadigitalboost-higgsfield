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
        <small>Your local studio · Orillia, Ontario</small>
        <h2 id="founder-title">Built around your business. Close to home.</h2>
      </div>
      <div>
        <p>
          A local business needs a website that answers real customer questions and makes the next step clear.
        </p>
        <p>
          For a cottage owner, it might be whether a crew can reach a property by water. For a
          family planning a weekend away, it might be the full price of their stay.
        </p>
        <p>
          Muskoka Digital Boost is based in Orillia and works with businesses across Muskoka and Simcoe County. Start with the questions your customers ask every week, then connect those answers to the pages, searches and campaigns that lead to an inquiry.
        </p>
        <p>Bring one question you’re tired of answering. We’ll use it to start the conversation about your website.</p>
        <a href="mailto:asuter@muskokadigitalboost.ca">Send me your question ↗</a>
      </div>
    </section>
  );
}
