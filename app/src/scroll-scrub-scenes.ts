import { pagePath, sitePath } from "./site-path";
import { createElement as el } from "react";
import type { ScrollScrubScene } from "@/components/scroll-scrub/scroll-scrub";
export const book = pagePath("/#inquiry");
export const scrollScrubTheme = {
  accent: "#f4eee2",
  ink: "#ffffff",
  background: "#0c1212",
  muted: "#f0f2ee",
};
const path = sitePath("/assets/world/scene-01");
export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    id: "shore",
    scroll: 1.35,
    label: "Home",
    clip: path + ".mp4",
    mobileClip: path + "-mobile.mp4",
    poster: path + "-poster.webp",
    mobilePoster: path + "-mobile-poster.webp",
    kicker: "Web design & local marketing · Muskoka + Simcoe County",
    title: "Websites that turn local interest into inquiries.",
    body: "Website design, local SEO and Google Ads for trades, hospitality and service businesses. Based in Orillia, working across Muskoka and Simcoe County.",
    actions: el(
      "div",
      { className: "pair" },
      el("a", { href: book }, "Request a Strategy Call"),
      el("a", { href: "#work" }, "Explore work ↓"),
    ),
  },
];
