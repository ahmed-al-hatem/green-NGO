/**
 * Relative luminance contrast for primary button text on primary fill.
 * DESIGN.md target: primary #0F6E4C on #F7FBF8 foreground (>= 4.5:1).
 */

function hexToRgb(hex) {
  const normalized = hex.replace("#", "")
  return [
    Number.parseInt(normalized.slice(0, 2), 16),
    Number.parseInt(normalized.slice(2, 4), 16),
    Number.parseInt(normalized.slice(4, 6), 16),
  ]
}

function luminance([r, g, b]) {
  const channels = [r, g, b].map((value) => {
    const srgb = value / 255
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

function contrast(hexA, hexB) {
  const l1 = luminance(hexToRgb(hexA))
  const l2 = luminance(hexToRgb(hexB))
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

const primary = "#0F6E4C"
const primaryForeground = "#F7FBF8"
const ratio = contrast(primaryForeground, primary)

if (ratio < 4.5) {
  console.error(
    `Primary button contrast ${ratio.toFixed(2)}:1 is below 4.5:1 (${primaryForeground} on ${primary})`,
  )
  process.exit(1)
}

console.log(
  `Primary button contrast OK: ${ratio.toFixed(2)}:1 (${primaryForeground} on ${primary})`,
)