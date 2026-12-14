import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ossperf.com",
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
