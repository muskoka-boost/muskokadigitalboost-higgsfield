import { createFileRoute } from "@tanstack/react-router";
import { canonicalOrigin, isProductionHost } from "../seo";
export const Route = createFileRoute("/robots.txt")({ server: { handlers: {
  GET: async ({ request }) => new Response(isProductionHost(request.url)
    ? "User-agent: *\nAllow: /\nDisallow: /inbox\nDisallow: /app\nDisallow: /api/\n\nSitemap: " + canonicalOrigin + "/sitemap.xml\n"
    : "User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } })
} } });
