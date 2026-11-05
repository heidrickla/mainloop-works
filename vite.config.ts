import { readFileSync } from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const dataFile = path.resolve(import.meta.dirname, "src/data/projects.json");

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// The meta description comes from the same projects.json the page renders,
// which scripts/fetch-projects.mjs writes before every dev or build run.
function projectsMeta(): Plugin {
  return {
    name: "projects-meta",
    transformIndexHtml(html) {
      const { summary } = JSON.parse(readFileSync(dataFile, "utf8")) as { summary: string };
      return html.replaceAll("%PROJECTS_SUMMARY%", escapeHtml(summary));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), projectsMeta()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
});
