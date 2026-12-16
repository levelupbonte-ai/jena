// Cloudflare hosting (Workers Builds). Deployed by: cd cloudflare && npm install && npx cf deploy ../dist
import { defineConfig } from "cf/config";
export default defineConfig({
  worker: {
    name: "jenna",
    compatibilityDate: "2026-12-01",
    domains: ["jenna.levelstudio.page"],
    assets: { notFoundHandling: "single-page-application" },
  },
});
