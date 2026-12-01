import { defineConfig } from "astro/config";

export default defineConfig({
  server: { port: 4321 },
  image: { layout: "constrained" },
});
