import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"
import fs from "node:fs"

// Safely load .figma configuration if present, otherwise fall back to empty object
let siteConfiguration: FigmaSiteConfiguration = {}
const configPath = path.resolve(__dirname, "./.figma/make/site.json")
if (fs.existsSync(configPath)) {
  try {
    siteConfiguration = JSON.parse(fs.readFileSync(configPath, "utf-8"))
  } catch (e) {
    console.warn("Could not read .figma/make/site.json, using defaults.")
  }
}

export default defineConfig(({ mode }) => {
  const isDev = mode === "development"

  return {
    // Points to your frontend directory
    root: path.resolve(__dirname, "./Frontend"),
    publicDir: path.resolve(__dirname, "./Frontend/public"),
    
    // Standard relative base for production deployments
    base: "/",

    build: {
      // Relative to `root` (./Frontend), "../dist" places the folder at the repository root
      outDir: "../dist",
      emptyOutDir: true,
      sourcemap: isDev ? "inline" : false,
      minify: !isDev,
    },
    plugins: [
      react(),
      tailwindcss(),
      figmaSiteConfiguration(siteConfiguration),
      figmaErrorOverlayReplay(),
      figmaReactRefreshBoundaryFallback(),
      figmaMakeKitPlugin({ storiesGlob: "/src/**/*.stories.{ts,tsx,js,jsx}" }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./Frontend/src"),
      },
    },
    server: {
      host: "0.0.0.0",
      port: 5173,
    },
    preview: {
      host: "0.0.0.0",
      port: 4173,
    },
  }
})

type FigmaSiteConfiguration = {
  title?: string
  description?: string
  language?: string
  robots?: {
    index?: boolean
  }
  icons?: {
    icon?: string
  }
  openGraph?: {
    image?: string
  }
  analytics?: {
    googleAnalyticsId?: string
  }
  customScripts?: {
    headStart?: string
    headEnd?: string
    bodyStart?: string
    bodyEnd?: string
  }
  accessibility?: {
    addBypassLinks?: boolean
  }
}

function figmaSiteConfiguration(config: FigmaSiteConfiguration): Plugin {
  function sanitizeHtmlValue(value: string | undefined): string {
    return value?.replace(/[^a-zA-Z0-9_-]/g, "") || ""
  }
  function escapeHtmlText(value: string): string {
