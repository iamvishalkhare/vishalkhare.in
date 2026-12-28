import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://vishalkhare.in",
  // One small page: inlining the CSS saves a round trip before the first paint.
  build: { inlineStylesheets: "always", assets: "assets" },
  devToolbar: { enabled: false },
});
