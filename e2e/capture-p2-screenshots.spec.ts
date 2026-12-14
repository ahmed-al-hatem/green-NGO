import { test } from "@playwright/test"

const routes = [
  { name: "home", path: "/", width: 360 },
  { name: "home", path: "/", width: 390 },
  { name: "home", path: "/", width: 1280 },
  { name: "programs", path: "/programs", width: 360 },
  { name: "programs", path: "/programs", width: 390 },
  { name: "programs", path: "/programs", width: 1280 },
  {
    name: "program-detail",
    path: "/programs/prog_agri_aleppo",
    width: 360,
  },
  {
    name: "program-detail",
    path: "/programs/prog_agri_aleppo",
    width: 390,
  },
  {
    name: "program-detail",
    path: "/programs/prog_agri_aleppo",
    width: 1280,
  },
]

for (const capture of routes) {
  test(`screenshot ${capture.name} @ ${capture.width}px`, async ({ page }) => {
    await page.setViewportSize({ width: capture.width, height: 900 })
    await page.goto(capture.path)
    await page.waitForLoadState("networkidle")
    await page.screenshot({
      path: `docs/qa/p2-programs/${capture.name}-${capture.width}.png`,
      fullPage: true,
    })
  })
}