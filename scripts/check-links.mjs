// Opens every external link in the built page. Some sites block automated checks:
// those are listed as "check by hand" rather than broken.
import { readFile } from "node:fs/promises";

const html = await readFile("dist/index.html", "utf8");
const links = [...new Set([...html.matchAll(/<a [^>]*href="(https?:[^"]+)"/g)].map((m) => m[1]))];
let broken = 0;
await Promise.all(
  links.map(async (url) => {
    let result;
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      result = r.ok ? "ok" : [404, 410].includes(r.status) ? "BROKEN" : "check by hand";
      result += ` (${r.status})`;
    } catch (e) {
      result = `check by hand (${e.cause?.code ?? e.name})`;
    }
    if (result.startsWith("BROKEN")) broken++;
    console.log(result.padEnd(32), url);
  }),
);
process.exit(broken ? 1 : 0);
