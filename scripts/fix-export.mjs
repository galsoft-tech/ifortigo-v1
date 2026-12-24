// On Windows, Next's static export writes prefetch files as `__next.page/__PAGE__.txt`,
// but the browser asks for `__next.page.__PAGE__.txt`. Copy each to the expected name.
import { copyFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

function flatten(dir, prefix, target) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) flatten(path, `${prefix}.${name}`, target)
    else copyFileSync(path, join(target, `${prefix}.${name}`))
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (!statSync(path).isDirectory()) continue
    if (name.startsWith("__next.")) flatten(path, name, dir)
    else walk(path)
  }
}

walk("out")
