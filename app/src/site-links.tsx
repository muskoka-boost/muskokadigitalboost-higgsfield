import { book } from "./scroll-scrub-scenes";
export function SiteLinks() {
  return (
    <nav className="siteLinks" aria-label="Site links">
      <a href="/">Home</a>
      <a href="/#work">Work</a>
      <a href="/#services">Services</a>
      <a href="/#pricing">Pricing</a>
      <a href="/#tools">Planning tools</a>
      <a href="/#guides">Local guides</a>
      <a href="/faq">FAQ</a>
      <a href="/privacy">Privacy Policy</a>
      <a href="/terms">Website Terms</a>
      <a href={book}>Contact ↗</a>
    </nav>
  );
}
