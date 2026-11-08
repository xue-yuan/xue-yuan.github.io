// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://xueyuan.dev",
  build: {
    // The stylesheet is tiny; inlining it removes a render-blocking request.
    inlineStylesheets: "always",
  },
});
