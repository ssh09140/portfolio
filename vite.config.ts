import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { published } from "./src/data/projects";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", ["VITE_SITE_ORIGIN", "CF_PAGES_URL"]);
  const originValue = env.VITE_SITE_ORIGIN || env.CF_PAGES_URL;
  const origin = originValue ? new URL(originValue).origin : undefined;
  return {
    plugins: [
      react(),
      {
        name: "portfolio-sharing",
        transformIndexHtml() {
          return [
            {
              tag: "meta",
              attrs: {
                property: "og:image",
                content: (origin || "") + "/share.png",
              },
              injectTo: "head",
            },
          ];
        },
        generateBundle() {
          if (!env.VITE_SITE_ORIGIN) return;
          const paths = [
            "/",
            "/about",
            "/projects",
            "/resume",
            ...published.map((p) => "/projects/" + encodeURIComponent(p.slug)),
          ];
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source:
              '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
              paths
                .map((path) => "<url><loc>" + origin + path + "</loc></url>")
                .join("") +
              "</urlset>",
          });
        },
      },
    ],
  };
});
