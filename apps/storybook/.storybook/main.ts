import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/postcss"

// Absolute package paths, so addons resolve inside the npm workspace.
function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)))
}

const uiSource = fileURLToPath(
  new URL("../../../packages/ui/src/index.ts", import.meta.url)
)

const config: StorybookConfig = {
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.@(ts|tsx)"],
  addons: [
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-themes"),
    getAbsolutePath("storybook-addon-pseudo-states"),
  ],
  framework: getAbsolutePath("@storybook/react-vite"),
  async viteFinal(viteConfig) {
    const { mergeConfig } = await import("vite")
    return mergeConfig(viteConfig, {
      // Stories import "@class-ds/ui" like a consumer would, but get the
      // package source (not dist), so component edits hot-reload.
      resolve: { alias: [{ find: /^@class-ds\/ui$/, replacement: uiSource }] },
      // Same CSS pipeline as the library build: CSS Modules + Tailwind v4.
      css: { postcss: { plugins: [tailwindcss()] } },
    })
  },
}

export default config
