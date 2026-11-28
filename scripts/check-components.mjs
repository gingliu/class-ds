// Fails when a component in packages/ui/src/components is incomplete:
// every <Name>/ folder needs its files, a usage guideline, a story file that
// shows that guideline, and an export from packages/ui/src/index.ts
// (see "Component conventions" and "Storybook" in AGENTS.md).
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const componentsDir = join(root, "packages/ui/src/components")
const storiesDir = join(root, "apps/storybook/stories")
const indexSource = readFileSync(join(root, "packages/ui/src/index.ts"), "utf8")

const names = readdirSync(componentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

const problems = []

for (const name of names) {
  const dir = join(componentsDir, name)
  for (const file of [`${name}.tsx`, `${name}.module.css`, "index.ts"]) {
    if (!existsSync(join(dir, file))) problems.push(`${name}: missing ${file}`)
  }
  if (!existsSync(join(dir, `${name}.md`))) {
    problems.push(`${name}: missing usage guideline ${name}.md`)
  }

  const storyFile = join(storiesDir, `${name}.stories.tsx`)
  if (!existsSync(storyFile)) {
    problems.push(`${name}: missing apps/storybook/stories/${name}.stories.tsx`)
  } else {
    const story = readFileSync(storyFile, "utf8")
    if (!story.includes(`${name}/${name}.md?raw`)) {
      problems.push(
        `${name}: ${name}.stories.tsx doesn't import ${name}.md?raw`
      )
    }
    if (!/usage\(\{[\s\S]*?\bguideline\b[\s\S]*?\}\)/.test(story)) {
      problems.push(
        `${name}: ${name}.stories.tsx doesn't pass guideline to usage()`
      )
    }
  }

  if (!indexSource.includes(`export * from "./components/${name}"`)) {
    problems.push(`${name}: not exported from packages/ui/src/index.ts`)
  }
}

if (problems.length) {
  console.error(
    `Incomplete components:\n${problems.map((p) => `  - ${p}`).join("\n")}`
  )
  process.exit(1)
}
console.log(`All ${names.length} components are complete: ${names.join(", ")}`)
