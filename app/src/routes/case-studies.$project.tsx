import { createFileRoute, notFound } from "@tanstack/react-router";
import { studies } from "../cases";
import { book } from "../scroll-scrub-scenes";
import { SiteLinks } from "../site-links";
import {BookingTracker} from '../leads';
import "../mdb.css";
import "../repair.css";
import "../proof.css";
export const Route = createFileRoute("/case-studies/$project")({
  loader: ({ params }) => {
    const index = studies.findIndex((s) => s.slug === params.project);
    if (index < 0) throw notFound();
    return { s: studies[index]!, next: studies[(index + 1) % studies.length]! };
  },
  head: ({ loaderData: d }) => ({
    meta: [
      { title: `${d?.s.name} | Website case study | Muskoka Digital Boost` },
      { name: "description", content: d?.s.intro },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Project,
});
function Project() {
  const { s, next } = Route.useLoaderData();
  return (
    <main className="mdb reading study">
      <a href="/#work">← All projects</a>
      <article>
        <small>Website design / {s.sector}</small>
        <h1>{s.name}</h1>
        <h2>{s.title}</h2>
        <p>{s.intro}</p>
        <figure>
          <a href={"/mdb-work/" + s.image + ".webp"} target="_blank" rel="noreferrer">
            <img src={"/mdb-work/" + s.image + ".webp"} alt={s.alt} />
          </a>
          <figcaption>
            <span>Homepage · Select to enlarge</span>
            <a href={"https://" + s.site + "/"} target="_blank" rel="noreferrer">
              Visit website ↗
            </a>
          </figcaption>
        </figure>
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
          <a href={book}>Book a Strategy Call</a>
          <a href={"/case-studies/" + next.slug}>Next: {next.name} →</a>
        </div>
      </article>
      <SiteLinks />
      <BookingTracker />
    </main>
  );
}
