import { isStaticSite, pagePath } from "../site-path";
import { pageHead } from "../seo";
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
    links: pageHead("/" + (p?.slug ?? "")).links,
    meta: [
      { title: `${p?.title} | Muskoka Digital Boost` },
      { name: "description", content: p?.intro },
      ...pageHead("/" + (p?.slug ?? "")).meta,
    ],
  }),
  component: Page,
});
function Page() {
  const p = Route.useLoaderData();
  return (
    <main className="mdb reading">
      <BookingTracker />
      <a href={pagePath("/")}>← Muskoka Digital Boost</a>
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
                <h2>{q}</h2>
                <p>{a}</p>
              </section>
            ),
          )
        ) : (
          <p>{p.body}</p>
        )}
        {p.slug === "privacy" && (
          <aside>
            <h2>Website tools and inquiries</h2>
            <p>
              The optional website check sends the submitted page address without query parameters
              to Google PageSpeed. The service area map loads from OpenStreetMap. Contact requests are sent to Formspree, the same form-processing service used by our main website. We receive the details you submit and any planning results you choose to attach, so we can respond to your inquiry. An inquiry does not book an appointment. {!isStaticSite && " First-party daily counters record completed reports, saved estimates, saved scenarios, plan matches and booking clicks without storing visitor identifiers."} No marketing pixels are used.
            </p>
          </aside>
        )}
        <div className="pair">
          <a href={book}>Request a Strategy Call</a>
          <a href={pagePath("/#work")}>Explore work ↓</a>
        </div>
      </article>
      {p.g !== 4 && <h2>Related reading</h2>}
      {pages
        .filter((a) => a.g === p.g && a.slug !== p.slug)
        .slice(0, 3)
        .map((a) => (
          <a className="rowlink" key={a.slug} href={pagePath("/" + a.slug)}>
            {a.title} ↗
          </a>
        ))}
      <SiteLinks />
    </main>
  );
}
