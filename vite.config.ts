import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig } from "vite";
import Metadata from "./src/Metadata.tsx";
import Resume from "./src/Resume.tsx";

const localPort = 20200;

export default defineConfig(({ command, mode }) => {
  const production = command === "build" && mode === "production";
  return {
    server: { port: localPort },
    preview: { port: localPort },
    plugins: [tailwindcss(), {
      name: "render-cv",
      transformIndexHtml: {
        order: "pre",
        /**
         * Render the full CV into Vite's HTML entry before it processes local assets.
         * @param html The source HTML template.
         * @returns The document for the current build mode.
         */
        handler(html) {
          const analytics = production
            ? `<script>${readFileSync(new URL("./src/analytics.js", import.meta.url), "utf8")}</script>
    <noscript><img src="/t.gif?nojs=1" width="1" height="1" alt="" hidden referrerpolicy="no-referrer"></noscript>`
            : "";
          return html
            .replace("<!--cv-metadata-->", () => renderToStaticMarkup(createElement(Metadata)))
            .replace("<!--cv-resume-->", () => renderToStaticMarkup(createElement(Resume)))
            .replace("<!--cv-analytics-->", () => analytics);
        },
      },
    }],
  };
});
