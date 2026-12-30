// Run after the build: tells browsers what these pages may load, in dist/_headers.
// The small script inside each page is named by its fingerprint, worked out here, so a new Glide version can't break it.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dist = new URL("dist/", import.meta.url);
const inside = new Set();
for (const f of readdirSync(dist)) {
  if (!f.endsWith(".html")) continue;
  for (const [, code] of readFileSync(new URL(f, dist), "utf8").matchAll(/<script>([\s\S]*?)<\/script>/g))
    inside.add(`'sha256-${createHash("sha256").update(code).digest("base64")}'`);
}
if (inside.size > 5) throw new Error(`${inside.size} different scripts inside the pages: expected one or two.`);
const rule = [
  "default-src 'self'",
  `script-src 'self' ${[...inside].join(" ")} 'unsafe-eval' https://static.cloudflareinsights.com`, // the lessons run what people type, so 'unsafe-eval'
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' https: data: blob:",
  "media-src 'self' https: data: blob:",
  "font-src 'self' https: data:",
  "connect-src 'self' https:",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'",
].join("; ");
const file = new URL("_headers", dist);
const was = readFileSync(file, "utf8");
if (!was.startsWith("/*\n") || !was.includes("\n/sw.js\n")) throw new Error("public/_headers doesn't look as expected.");
writeFileSync(file, was
  .replace("/*\n", () => `/*\n  Content-Security-Policy: ${rule}\n  Strict-Transport-Security: max-age=31536000\n`)
  // The helper that keeps pictures for offline use fetches them from anywhere.
  .replace("\n/sw.js\n", "\n/sw.js\n  ! Content-Security-Policy\n"));
console.log("Headers written.");
