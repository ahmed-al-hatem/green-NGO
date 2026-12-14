import { expect, test } from "@playwright/test"

test.describe("projects fixture — error (CI)", () => {
  test.skip(!process.env.CI, "GitHub Actions only")

  test("shows an error alert and retry on /projects", async ({ page }) => {
    await page.goto("/projects")
    await expect(page.getByRole("alert")).toContainText("تعذّر تحميل المشاريع.")
    await expect(
      page.getByRole("button", { name: "إعادة المحاولة" }),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", { level: 2, name: "توزيع بذور تجريبي في حلب" }),
    ).toHaveCount(0)
  })
})
