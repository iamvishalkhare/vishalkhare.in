// Redraws the sharing card and icons in public/. Run after changing the name or tagline:
//   npm run build && npx astro preview & node scripts/make-images.mjs
import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: "reduce",
  colorScheme: "light",
});
await page.goto("http://localhost:4321/");
await page.addStyleTag({
  content: `.top, .hero-side, main > section:not(.hero) , footer { display: none !important }
    .hero-text { display: block !important; padding: 52px 64px 0 !important }
    h1 { font-size: 136px !important; white-space: nowrap }
    .hero .tagline { font-size: 38px !important; margin-top: 22px !important; white-space: nowrap }
    .hero canvas { height: 330px !important; margin-top: 18px }`,
});
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
await page.screenshot({ path: "public/og.png" });

const svg = await readFile("public/favicon.svg", "utf8");
for (const [size, file] of [
  [32, "favicon.png"],
  [180, "apple-touch-icon.png"],
]) {
  await page.setViewportSize({ width: size, height: size });
  // iOS rounds the corners itself, so its icon is a full square.
  const art = size === 180 ? svg.replace(' rx="14"', "") : svg;
  await page.setContent(`<style>body{margin:0}svg{display:block;width:100vw}</style>${art}`);
  await page.screenshot({ path: `public/${file}`, omitBackground: true });
}
await browser.close();
