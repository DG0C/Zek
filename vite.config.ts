import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Auto-detect the correct root directory (handles Frontend, frontend, or repo root)
function getProjectRoot(): string {
  const candidates = ["Frontend", "frontend", "."]
  for (const dir of candidates) {
    const fullPath = path.resolve(__dirname, dir)
    if (fs.existsSync(path.join(fullPath, "index.html"))) {
      return fullPath
    }
  }
  return __dirname
}

const projectRoot = getProjectRoot()
const isSubfolder = projectRoot !== __dirname

export default defineConfig({
  root: projectRoot,
  publicDir: path.join(projectRoot, "public"),
  base: "/",
  build: {
    outDir: isSubfolder ? path.resolve(__dirname, "dist") : "dist",
    emptyOutDir: true,
    sourcemap: false,
    minify: true,
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.join(projectRoot, "src"),
    },
  },
})
