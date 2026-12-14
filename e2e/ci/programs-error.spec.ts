import { expect, test } from "@playwright/test"

test.describe("programs fixture — error (CI)", () => {
  test.skip(!process.env.CI, "GitHub Actions only")

  test("shows error alert and retry on /programs", async ({ page }) => {
    await page.goto("/programs")
    await expect(page.getByRole("alert")).toContainText("تعذّر تحميل البرامج.")
    await expect(
      page.getByRole("button", { name: "إعادة المحاولة" }),
    ).toBeVisible()
    await expect(
      page.getByRole("link", { name: /التدريب الزراعي في حلب/ }),
    ).toHaveCount(0)
  })
})