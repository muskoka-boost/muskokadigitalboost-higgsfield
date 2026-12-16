import { mkdir, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { pages } from "../src/directory.ts";
import { studies } from "../src/cases.ts";
import worker from "../dist/server/server.js";

const base = process.env.PAGES_BASE;
const origin = process.env.PAGES_ORIGIN;
if (!base?.startsWith("/") || !base.endsWith("/") || !origin) {
  throw new Error("Set PAGES_BASE and PAGES_ORIGIN to the GitHub Pages location.");
}
const routes = [
  "",
  ...pages.map((page) => page.slug + "/"),
  ...studies.map((study) => "case-studies/" + study.slug + "/"),
  "faq/", "privacy/", "terms/",
];
const output = "dist/client";
for (const path of new Set(routes)) {
  const result = await worker.fetch(new Request(new URL(base + path, origin)), {}, {});
  const html = await result.text();
  if (!result.ok || !html.includes("<h1")) {
    throw new Error("Could not render /" + path + " (HTTP " + result.status + "): " + html.slice(0, 120));
  }
  const file = join(output, path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
await writeFile(join(output, ".nojekyll"), "");
console.log("Rendered " + new Set(routes).size + " public pages.");
