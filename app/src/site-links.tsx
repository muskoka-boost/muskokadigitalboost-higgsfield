import { pagePath } from "./site-path";
import { book } from "./scroll-scrub-scenes";
export function SiteLinks() {
  return (
    <nav className="siteLinks" aria-label="Site links">
      <a href={pagePath("/")}>Home</a>
      <a href={pagePath("/#work")}>Work</a>
      <a href={pagePath("/#services")}>Services</a>
      <a href={pagePath("/#pricing")}>Pricing</a>
      <a href={pagePath("/#tools")}>Planning tools</a>
      <a href={pagePath("/#guides")}>Local guides</a>
      <a href={pagePath("/faq")}>FAQ</a>
      <a href={pagePath("/privacy")}>Privacy Policy</a>
      <a href={pagePath("/terms")}>Website Terms</a>
      <a href={book}>Contact ↗</a>
    </nav>
  );
}
