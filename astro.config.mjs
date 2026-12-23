// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// ランディングページは Cloudflare 上の静的サイトとして公開するため、静的出力に固定する。
export default defineConfig({
  // 言語ごとのページを指す hreflang のリンクを、絶対 URL で書くために使う。
  site: "https://specdojo.org",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
