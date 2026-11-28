import type * as UI from "@gingliu/ui"
import {
  Controls,
  Heading,
  Markdown,
  Primary,
  Source,
  Stories,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks"

// Read from the package itself, so the docs follow a rename of the package.
import { name as packageName } from "../../../packages/ui/package.json"

/** A value the library exports (components; not types). */
type Export = keyof typeof UI

export type Usage = {
  /** Named imports a consumer needs for this component, in usage order. */
  imports: Export[]
  /**
   * The component's usage guideline: `<Name>.md` beside the component in
   * packages/ui, imported with `?raw`. That file stays the only copy.
   */
  guideline?: string
}

/**
 * Story-file `parameters` that feed the docs page:
 *
 *   import guideline from "…/Button/Button.md?raw"
 *   parameters: usage({ imports: ["Button"], guideline })
 */
export function usage(value: Usage) {
  return { usage: value }
}

/**
 * The docs page every component gets (set in .storybook/preview.ts): title,
 * how to import and use it, the live example and props, the usage guideline
 * when there is one, then every story.
 */
export function ComponentDocsPage() {
  const { preparedMeta } = useOf("meta", ["meta"])
  const value = preparedMeta.parameters.usage as Usage | undefined

  return (
    <>
      <Title />
      {value && <ImportAndUse imports={value.imports} />}
      <Primary />
      <Controls />
      {value?.guideline && (
        // The page shows the component name already, so drop the file's H1.
        <Markdown>{value.guideline.replace(/^# .*\n+/, "")}</Markdown>
      )}
      <Stories />
    </>
  )
}

function ImportAndUse({ imports }: { imports: Export[] }) {
  const named =
    imports.length > 3
      ? `{\n${imports.map((name) => `  ${name},`).join("\n")}\n}`
      : `{ ${imports.join(", ")} }`

  return (
    <>
      <Heading>Import and use</Heading>
      <Markdown>
        {`Install the package (it isn't published to npm yet). It needs React 19.`}
      </Markdown>
      <Source language="bash" code={`npm install ${packageName}`} dark />
      <Markdown>
        {`Import the stylesheet once, at the root of your app, then import the component. The stylesheet has no CSS reset (use Tailwind's preflight or similar) and no fonts: set \`--font-sans\` and \`--font-heading\` in your app. For how to use the component, see the example and stories below; **Show code** under each one gives its source.`}
      </Markdown>
      <Source
        language="tsx"
        code={`// Once, at the root of your app\nimport "${packageName}/styles.css"\n\nimport ${named} from "${packageName}"`}
        dark
      />
    </>
  )
}
