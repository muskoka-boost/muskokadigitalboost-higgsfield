import { createFileRoute } from "@tanstack/react-router";
import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubScenes, scrollScrubTheme, book } from "../scroll-scrub-scenes";
import { useEffect, useState } from "react";
import { Tools } from "../tools";
import { pages, groups } from "../directory";

import "../mdb.css";
import { SiteLinks } from "../site-links";
import {BookingTracker} from '../leads';
import { Founder, Testimonials } from "../proof";
import { studies } from "../cases";
import "../repair.css";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex,nofollow" },
      { name: "theme-color", content: scrollScrubTheme.background },
    ],
    links: [
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "apple-touch-icon", href: "/icon180.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Muskoka Digital Boost",
          url: "https://muskokadigitalboost.ca/",
          email: "asuter@muskokadigitalboost.ca",
          areaServed: pages.filter((p) => p.g === 2).map((p) => p.title),
        }),
      },
    ],
  }),
  component: Home,
});
const path = "/mdb-work/";
const pieces = [
  [
    "glass",
    "Caliber Glass & Showers",
    "A finished installation gives homeowners a reference. They can browse more work, text a photo or request an estimate.",
    "caliberglassandshowers.ca",
  ],
  [
    "muskoka-blackout-tinting",
    "Muskoka Blackout Tinting",
    "A truck at dusk shows the finish. The Gravenhurst location and quote button answer the next two questions.",
    "muskokablackouttinting.ca",
  ],
  [
    "sat",
    "Satellite Specialists",
    "We lead with the signal problem and put the phone number within reach of someone who needs help now.",
    "satellitespecialists.ca",
  ],
  [
    "mobile-mechanic-on-the-go",
    "Mobile Mechanic On The Go",
    "The first screen answers whether the technician can come to your driveway.",
    "onthegomechanic.ca",
  ],
  [
    "volunteer-orillia",
    "Volunteer Orillia",
    "A directory built around availability. Find a weekend role, a one-time event or a student opportunity.",
    "volunteerorillia.ca",
  ],
  ["agency", "Muskoka Digital Boost", "Agency creative for local business owners."],
  [
    "concept1",
    "Loon / 08",
    "Cottage rental concept. A private dock gives guests a reason to check dates.",
  ],
  [
    "concept2",
    "Rockline",
    "Landscape concept. A difficult walk to the lake becomes a site visit request.",
  ],
  ["03", "Would you book this cottage?", "Agency Reel for rental owners. AI footage."],
  ["07", "Can a stranger find your shop?", "Agency Reel about local search. AI footage."],
  ["11", "What does your website show?", "Agency Reel for builders. AI footage."],
  ...["Cover", "The problem", "The decision", "The result", "Next step"].map((t, i) => [
    "slide0" + (i + 1),
    t,
    "Contractor carousel • " + (i + 1) + " of 5",
  ]),
];
function Work() {
  const [filter, F] = useState(0);
  return (
    <section className="block" id="work">
      <h2>What happens after the click?</h2>
      <div className="tabs">
        {["Websites", "Advertising", "Reels", "Social", "Search & leads"].map((a, i) => (
          <button key={a} aria-pressed={filter === i} onClick={() => F(i)}>
            {a}
          </button>
        ))}
      </div>
      {filter === 4 ? (
        <article className="console">
          <small>Rockline / Campaign concept</small>
          <h3>From a steep lot to a site visit.</h3>
          <p>
            Local SEO: A page on Muskoka shoreline steps compares stone, slope and access
            requirements.
          </p>
          <p>
            Google Ads: “Steep walk to the dock? Plan a stone path around your slope. Request a site
            visit.”
          </p>
          <p>
            Intake: Collect town, access notes and an optional photo. Record the traffic source and
            assign the inquiry to the estimator.
          </p>
          <p>
            Confirmation: “Thanks for the details. We’ll review access before arranging a visit. A
            photo looking uphill from the dock would help.”
          </p>
          <p>Measure cost per visit booked, then track estimates and signed jobs.</p>
        </article>
      ) : (
        <div className={"gallery f" + filter}>
          {pieces.map(
            ([id, name, copy, url], i) =>
              (i < 5 ? 0 : i < 8 ? 1 : i < 11 ? 2 : 3) === filter && (
                <article key={id}>
                  {filter === 2 ? (
                    <video
                      preload="none"
                      controls
                      playsInline
                      aria-label={name}
                      src={path + id + ".mp4"}
                      poster={path + id + ".webp"}
                    />
                  ) : (
                    <a href={path + id + ".webp"} target="_blank" rel="noreferrer">
                      <img src={path + id + ".webp"} alt={name + " • enlarge"} loading="lazy" />
                    </a>
                  )}
                  <div>
                    <h3>{name}</h3>
                    <p>{copy}</p>
                    {url && (
                      <div className="projectActions">
                        <a
                          href={"/case-studies/" + studies[i]!.slug}
                          aria-label={"Read case study: " + name}
                        >
                          Read case study →
                        </a>
                        <a href={"https://" + url} target="_blank" rel="noreferrer">
                          Visit website ↗
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ),
          )}
        </div>
      )}
    </section>
  );
}
function Home() {
  const [group, G] = useState(1);
  const [menu, M] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let off = false,
      clean = () => {};
    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (off) return;
        gsap.registerPlugin(ScrollTrigger);
        const l = new Lenis({ anchors: false, duration: 0.8 });
        const tick = (t: number) => l.raf(t * 1000);
        gsap.ticker.add(tick);
        l.on("scroll", ScrollTrigger.update);
        const ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>(".block h2").forEach((el) =>
            gsap.from(el, {
              y: 22,
              scrollTrigger: { trigger: el, start: "top 95%", end: "top 72%", scrub: true },
            }),
          );
        });
        clean = () => {
          ctx.revert();
          gsap.ticker.remove(tick);
          l.destroy();
        };
      },
    );
    return () => {
      off = true;
      clean();
    };
  }, []);
  return (
    <main className="mdb">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            M(false);
            e.currentTarget.querySelector("button")?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) M(false);
        }}
      >
        <a href="/">
          <img src={path + "logo.webp"} alt="MDB" />
          Muskoka Digital Boost
        </a>
        <button aria-controls="mainNav" onClick={() => M(!menu)} aria-expanded={menu}>
          {menu ? "Close" : "Menu"}
        </button>
        <nav id="mainNav" aria-label="Main" className={menu ? "open" : ""} onClick={() => M(false)}>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#tools">Audit & pricing</a>
          <a href="#guides">Local guides</a>
          <a href="#studio">About</a>
          <a href="/faq">FAQ</a>
          <a className="mobileBook" href={book}>
            Book a Strategy Call
          </a>
        </nav>
        <a className="call" href={book}>
          Book a Strategy Call
        </a>
      </header>
      <ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} />
      <Work />
      <BookingTracker />
      <Testimonials />
      <section className="block" id="services">
        <h2>From discovery to follow-up.</h2>
        {pages.slice(0, 7).map((p) => (
          <a key={p.slug} href={"/" + p.slug} className="rowlink">
            <strong>{p.title}</strong>
            <span>{p.intro}</span>↗
          </a>
        ))}
      </section>
      <Tools />
      <section id="guides" className="block">
        <h2>Local marketing guides.</h2>
        <div className="tabs">
          {groups.slice(1).map((g, i) => (
            <button key={g} aria-pressed={group === i + 1} onClick={() => G(i + 1)}>
              {g}
            </button>
          ))}
        </div>
        {group === 2 && (
          <iframe
            title="Explore Muskoka and Simcoe County"
            loading="lazy"
            width="100%"
            height="340"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-80.55%2C44.15%2C-78.75%2C45.54&amp;layer=mapnik"
          />
        )}
        <div className="guide">
          {pages
            .filter((p) => p.g === group)
            .map((p) => (
              <a key={p.slug} href={"/" + p.slug}>
                {p.title} ↗
              </a>
            ))}
        </div>
      </section>
      <Founder />
      <footer className="block">
        <small>Orillia, Ontario</small>
        <h2>Let’s talk about your business.</h2>
        <a href={book}>Book a Strategy Call ↗</a>
        <p>
          <a href="mailto:asuter@muskokadigitalboost.ca">asuter@muskokadigitalboost.ca</a>
        </p>
        <SiteLinks />
      </footer>
    </main>
  );
}
