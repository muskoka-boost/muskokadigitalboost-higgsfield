import { createFileRoute } from "@tanstack/react-router";
import { canonicalUrl } from "../seo";
import { pages } from "../directory";
import { studies } from "../cases";
export const Route = createFileRoute("/sitemap.xml")({ server: { handlers: {
  GET: async () => {
    const paths = ["/", ...pages.map(p => "/" + p.slug), ...studies.map(s => "/case-studies/" + s.slug), "/faq", "/privacy", "/terms"];
    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      [...new Set(paths)].map(path => "<url><loc>" + canonicalUrl(path).replaceAll("&", "&amp;") + "</loc></url>").join("") + "</urlset>";
    return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
  }
} } });
