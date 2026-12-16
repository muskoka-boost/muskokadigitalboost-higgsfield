export const isStaticSite = import.meta.env.VITE_GITHUB_PAGES === "1";

export function sitePath(path: string) {
  const base = import.meta.env.BASE_URL ?? "/";
  return base + path.replace(/^\//, "");
}

export function pagePath(path: string) {
  const [pathname, hash] = path.split("#", 2);
  const withSlash = isStaticSite && !pathname.endsWith("/") ? pathname + "/" : pathname;
  return sitePath(withSlash) + (hash ? "#" + hash : "");
}
