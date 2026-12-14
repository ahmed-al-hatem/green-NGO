import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const distDir = join(process.cwd(), "dist")
const htmlPath = join(distDir, "index.html")
const assetsDir = join(distDir, "assets")
const failures = []

function fail(message) {
  failures.push(message)
}

if (!existsSync(htmlPath)) {
  fail(`missing ${htmlPath}`)
} else {
  const html = readFileSync(htmlPath, "utf8")

  if (!html.includes('lang="ar"')) {
    fail('dist/index.html does not contain lang="ar"')
  }

  if (!html.includes('dir="rtl"')) {
    fail('dist/index.html does not contain dir="rtl"')
  }
}

if (!existsSync(assetsDir)) {
  fail(`missing ${assetsDir}`)
} else {
  const assets = readdirSync(assetsDir)
  const hasJs = assets.some((name) => name.endsWith(".js"))
  const hasCss = assets.some((name) => name.endsWith(".css"))

  if (!hasJs) {
    fail("dist/assets does not contain a built .js file")
  }

  if (!hasCss) {
    fail("dist/assets does not contain a built .css file")
  }
}

if (failures.length > 0) {
  console.error("smoke-shell failed:")
  for (const message of failures) {
    console.error(`- ${message}`)
  }
  process.exit(1)
}

console.log("smoke-shell: dist/index.html has lang=ar and dir=rtl; built JS and CSS exist.")
