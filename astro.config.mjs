import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://clinica-dental-web-mu.vercel.app",
  server: { port: 4321 },
  image: { layout: "constrained" },
});
