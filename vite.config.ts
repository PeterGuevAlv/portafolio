import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Render define esta variable al compilar; sirve para la imagen que aparece al compartir el enlace.
const url = process.env.RENDER_EXTERNAL_URL;

export default defineConfig({
  plugins: [
    react(),
    {
      name: "vista-previa-al-compartir",
      transformIndexHtml: () =>
        url
          ? [
              { tag: "meta", attrs: { property: "og:url", content: url }, injectTo: "head" },
              { tag: "meta", attrs: { property: "og:image", content: `${url}/compartir.png` }, injectTo: "head" },
              { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" }, injectTo: "head" },
            ]
          : [],
    },
  ],
});
