export const canonicalOrigin = "https://muskokadigitalboost.ca";
export function canonicalUrl(path: string) { return new URL(path, canonicalOrigin).href; }
export function pageHead(path: string) {
  const url = canonicalUrl(path);
  return { links: [{ rel: "canonical", href: url }], meta: [{ property: "og:url", content: url }] };
}
export function isProductionHost(url: string) {
  return ["muskokadigitalboost.ca", "www.muskokadigitalboost.ca"].includes(new URL(url).hostname);
}
