import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ossperf.com",
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
});
