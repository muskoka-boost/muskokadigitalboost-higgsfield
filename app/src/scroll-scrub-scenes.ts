import { createElement as el } from "react";
import type { ScrollScrubScene } from "@/components/scroll-scrub/scroll-scrub";
export const book = "/#inquiry";
export const scrollScrubTheme = {
  accent: "#f4eee2",
  ink: "#ffffff",
  background: "#0c1212",
  muted: "#f0f2ee",
};
const path = "/assets/world/scene-01";
export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    id: "shore",
    scroll: 2.3,
    label: "Home",
    clip: path + ".mp4",
    mobileClip: path + "-mobile.mp4",
    poster: path + "-poster.webp",
    mobilePoster: path + "-mobile-poster.webp",
    title: "Great businesses deserve to be found.",
    body: "We build websites and run local search campaigns that help Muskoka and Simcoe County businesses win inquiries.",
    actions: el(
      "div",
      { className: "pair" },
      el("a", { href: book }, "Book a Strategy Call"),
      el("a", { href: "#work" }, "Explore work ↓"),
    ),
  },
];
