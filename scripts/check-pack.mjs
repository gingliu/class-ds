// Fails when the @class-ds/ui tarball would ship anything besides dist/,
// LICENSE, README.md and package.json, or ships no dist/ at all.
// Run after `npm run build`.
import { execFileSync } from "node:child_process"

const output = execFileSync(
  "npm",
  ["pack", "--dry-run", "--json", "--workspace", "packages/ui"],
  { encoding: "utf8" }
)
const [pack] = JSON.parse(output)
const files = pack.files.map((file) => file.path)

const allowed = new Set(["LICENSE", "README.md", "package.json"])
const extra = files.filter(
  (path) => !path.startsWith("dist/") && !allowed.has(path)
)
const missing = [...allowed].filter((path) => !files.includes(path))
const hasDist = files.some((path) => path.startsWith("dist/"))

const problems = [
  ...extra.map((path) => `unexpected file: ${path}`),
  ...missing.map((path) => `missing file: ${path}`),
  ...(hasDist ? [] : ["no dist/ files: run npm run build first"]),
]

if (problems.length) {
  console.error(
    `${pack.name} tarball is wrong:\n${problems.map((p) => `  - ${p}`).join("\n")}`
  )
  process.exit(1)
}
console.log(
  `${pack.name}@${pack.version} tarball: ${files.length} files, only dist/ plus ${[...allowed].join(", ")}`
)
