import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs"
import { resolve } from "node:path"

import tailwindcss from "@tailwindcss/postcss"
import preserveDirectives from "rollup-preserve-directives"
import { defineConfig } from "vite"

import pkg from "./package.json" with { type: "json" }

// Every dependency and peer stays an import in dist, never bundled.
const external = [
  ...Object.keys(pkg.dependencies),
  ...Object.keys(pkg.peerDependencies),
]
const isExternal = (id: string) =>
  external.some((dep) => id === dep || id.startsWith(`${dep}/`))

export default defineConfig({
  css: {
    postcss: { plugins: [tailwindcss()] },
  },
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      cssFileName: "styles",
    },
    // One stylesheet for the whole library: dist/styles.css.
    cssCodeSplit: false,
    sourcemap: true,
    minify: false,
    // Same CSS minifier as Next.js; keeps dist/styles.css small.
    cssMinify: "lightningcss",
    // Tailwind CSS v4's own browser baseline. Older browsers are not supported.
    cssTarget: ["chrome111", "edge111", "safari16.4", "firefox128"],
    rollupOptions: {
      external: isExternal,
      output: {
        // One output file per source module keeps each file's "use client".
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
    },
  },
  plugins: [
    preserveDirectives(),
    {
      // Put styles/index.css (layer order, tokens, base) at the top of
      // dist/styles.css without a CSS import in src/index.ts, which tsc would
      // otherwise copy into dist/index.d.ts.
      name: "prepend-global-styles",
      transform(code, id) {
        if (id === resolve(import.meta.dirname, "src/index.ts")) {
          return { code: `import "./styles/index.css"\n${code}`, map: null }
        }
      },
    },
    {
      name: "copy-theme-css",
      closeBundle() {
        cpSync(
          resolve(import.meta.dirname, "src/styles/theme.css"),
          resolve(import.meta.dirname, "dist/theme.css")
        )
      },
    },
    {
      // Ship each component's usage guideline as dist/docs/<Name>.md, so
      // people and coding agents can read it in node_modules.
      name: "copy-guidelines",
      closeBundle() {
        const components = resolve(import.meta.dirname, "src/components")
        const docs = resolve(import.meta.dirname, "dist/docs")
        mkdirSync(docs, { recursive: true })
        for (const name of readdirSync(components)) {
          const guideline = resolve(components, name, `${name}.md`)
          if (existsSync(guideline)) {
            cpSync(guideline, resolve(docs, `${name}.md`))
          }
        }
      },
    },
  ],
})
