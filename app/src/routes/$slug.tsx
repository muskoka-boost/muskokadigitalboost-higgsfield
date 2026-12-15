import { createFileRoute, notFound } from "@tanstack/react-router";
import { pages, groups } from "../directory";
import { book } from "../scroll-scrub-scenes";
import "../mdb.css";
import "../repair.css";
import policies from "../policies.json";
import { SiteLinks } from "../site-links";
import {BookingTracker} from '../leads';
export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const p =
      pages.find((x) => x.slug === params.slug) ??
      policies.find((x) => x.slug === params.slug.replace(/\.html$/, ""));
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p }) => ({
    meta: [
      { title: `${p?.title} | Muskoka Digital Boost` },
      { name: "description", content: p?.intro },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Page,
});
function Page() {
  const p = Route.useLoaderData();
  return (
    <main className="mdb reading">
      <BookingTracker />
      <a href="/">← Muskoka Digital Boost</a>
      <article>
        <small>{groups[p.g]}</small>
        <h1>
          {p.g === 2 ? "Digital marketing in " : ""}
          {p.title}
        </h1>
        <p>{p.intro}</p>
        {"rows" in p ? (
          (p.rows as string[][]).map(([q, a]) =>
            p.slug === "faq" && q?.endsWith("?") ? (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ) : (
              <section key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </section>
            ),
          )
        ) : (
          <p>{p.body}</p>
        )}
        {p.slug === "privacy" && (
          <aside>
            <h3>Using this review site</h3>
            <p>
              The optional website check sends the submitted page address without query parameters
              to Google PageSpeed. The service area map loads from OpenStreetMap. This review site stores fictional test requests, optional attached results and unsent confirmation previews in a private inbox. Do not enter real personal information. First-party daily counters record completed reports, saved estimates, saved scenarios, plan matches and booking clicks without storing visitor identifiers. No marketing pixels are used.
            </p>
          </aside>
        )}
        <div className="pair">
          <a href={book}>Book a Strategy Call</a>
          <a href="/#work">Explore work ↓</a>
        </div>
      </article>
      {p.g !== 4 && <h3>Related reading</h3>}
      {pages
        .filter((a) => a.g === p.g && a.slug !== p.slug)
        .slice(0, 3)
        .map((a) => (
          <a className="rowlink" key={a.slug} href={"/" + a.slug}>
            {a.title} ↗
          </a>
        ))}
      <SiteLinks />
    </main>
  );
}
