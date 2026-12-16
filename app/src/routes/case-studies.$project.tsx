import { pagePath, sitePath } from "../site-path";
import { pageHead } from "../seo";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { studies } from "../cases";
import { projectProof } from "../project-proof";
import { book } from "../scroll-scrub-scenes";
import { SiteLinks } from "../site-links";
import {BookingTracker} from '../leads';
import "../mdb.css";
import "../repair.css";
import "../proof.css";
import "../conversion.css";
export const Route = createFileRoute("/case-studies/$project")({
  loader: ({ params }) => {
    const index = studies.findIndex((s) => s.slug === params.project);
    if (index < 0) throw notFound();
    return { proof: projectProof[index]!, s: studies[index]!, next: studies[(index + 1) % studies.length]! };
  },
  head: ({ loaderData: d }) => ({
    links: pageHead("/case-studies/" + (d?.s.slug ?? "")).links,
    meta: [
      { title: `${d?.s.name} | Website case study | Muskoka Digital Boost` },
      { name: "description", content: d?.s.intro },
      ...pageHead("/case-studies/" + (d?.s.slug ?? "")).meta,
    ],
  }),
  component: Project,
});
function Project() {
  const { s, next, proof } = Route.useLoaderData();
  return (
    <main className="mdb reading study">
      <a href={pagePath("/#work")}>← All projects</a>
      <article>
        <small>Website design / {s.sector}</small>
        <h1>{s.name}</h1>
        <h2>{s.title}</h2>
        <p>{s.intro}</p>
        <figure>
          <a href={sitePath("/mdb-work/" + s.image + ".webp")} target="_blank" rel="noreferrer">
            <img src={sitePath("/mdb-work/" + s.image + ".webp")} alt={s.alt} />
          </a>
          <figcaption>
            <span>Homepage · Select to enlarge</span>
            <a href={"https://" + s.site + "/"} target="_blank" rel="noreferrer">
              Visit website ↗
            </a>
          </figcaption>
        </figure>
        <section className="caseProof" aria-labelledby="scope-title">
          <h2 id="scope-title">The challenge and what we built</h2><p>{proof.challenge}</p>
          <h3>Project scope</h3><ul>{proof.delivered.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>The customer journey</h3><p>{proof.outcome}</p>
        </section>
        <div className="decisions">
          <section>
            <h3>{s.idea}</h3>
            <p>{s.design}</p>
          </section>
          <section>
            <h3>{s.step}</h3>
            <p>{s.path}</p>
          </section>
        </div>
        <aside>
          <small>Design takeaway</small>
          <p>{s.lesson}</p>
        </aside>
        <div className="pair">
          <a href={book}>Request a Strategy Call</a>
          <a href={pagePath("/case-studies/" + next.slug)}>Next: {next.name} →</a>
        </div>
      </article>
      <SiteLinks />
      <BookingTracker />
    </main>
  );
}
