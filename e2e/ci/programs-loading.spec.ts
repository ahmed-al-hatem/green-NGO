import { expect, test } from "@playwright/test"

test.describe("programs fixture — loading (CI)", () => {
  test.skip(!process.env.CI, "GitHub Actions only")

  test("keeps loading status without showing program cards", async ({ page }) => {
    await page.goto("/programs")
    await expect(
      page.getByRole("heading", { level: 1, name: "البرامج" }),
    ).toBeVisible()

    const loading = page.getByRole("status", { name: /جارٍ التحميل/ })
    await expect(loading).toBeVisible()
    await expect(loading).toContainText("جارٍ التحميل")
    await expect(
      page.getByRole("link", { name: /التدريب الزراعي في حلب/ }),
    ).toHaveCount(0)
    await expect(loading).toBeVisible()
  })
})