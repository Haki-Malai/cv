import tailwindcss from "@tailwindcss/vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig } from "vite";
import Metadata, { tagManagerId } from "./src/Metadata.tsx";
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
          const fallback = production
            ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${tagManagerId}" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>`
            : "";
          return html
            .replace("<!--cv-metadata-->", () => renderToStaticMarkup(createElement(Metadata, { production })))
            .replace("<!--cv-noscript-->", fallback)
            .replace("<!--cv-resume-->", () => renderToStaticMarkup(createElement(Resume)));
        },
      },
    }],
  };
});
