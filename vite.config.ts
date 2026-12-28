import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";

/**
 * Adds the tags that need an absolute URL. Vercel sets
 * VERCEL_PROJECT_PRODUCTION_URL at build time; elsewhere they are left out.
 */
function siteUrlTags(): Plugin {
  return {
    name: "site-url-tags",
    transformIndexHtml() {
      const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
      if (!domain) return [];

      const url = `https://${domain}/`;
      const image = `${url}my-image.webp`;

      return [
        { tag: "link", attrs: { rel: "canonical", href: url } },
        { tag: "meta", attrs: { property: "og:url", content: url } },
        { tag: "meta", attrs: { property: "og:image", content: image } },
        { tag: "meta", attrs: { property: "og:image:alt", content: "Chisom Jude" } },
      ].map((tag) => ({ ...tag, injectTo: "head" as const }));
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlTags()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3005",
        changeOrigin: true,
      },
    },
  },
});
