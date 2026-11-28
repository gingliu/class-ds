import { withThemeByClassName } from "@storybook/addon-themes"
import type { Preview } from "@storybook/react-vite"

import { ComponentDocsPage } from "../stories/docs-page"

import "./preview.css"
// Library globals from source (layer order, tokens, base defaults). Imported
// as its own module, not via @import, so its `@reference "./reference.css"`
// resolves next to it.
import "../../../packages/ui/src/styles/index.css"

const preview: Preview = {
  // Toolbar switch that puts `.light` / `.dark` on <html>, like next-themes.
  decorators: [
    withThemeByClassName({
      themes: { light: "light", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
  parameters: {
    layout: "centered",
    // The canvas colour comes from the design tokens (body bg-background).
    backgrounds: { disable: true },
    controls: { expanded: true, sort: "requiredFirst" },
    // Shared docs page: import-and-use section and the usage guideline, fed
    // by each story file's `usage(...)` parameters (stories/docs-page.tsx).
    docs: { page: ComponentDocsPage },
  },
}

export default preview
