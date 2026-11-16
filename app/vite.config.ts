import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// The built site is committed at the repo root, because GitHub Pages serves
// that folder as-is. Hashed bundles go to ../build; images stay in ../assets
// (public/assets is a symlink to it, so the build must not copy it onto itself).
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  build: { outDir: "..", emptyOutDir: false, assetsDir: "build", copyPublicDir: false },
})
