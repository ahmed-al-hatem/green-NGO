import { expect, test } from "@playwright/test"

test.describe("success stories fixture — empty (CI)", () => {
  test.skip(!process.env.CI, "GitHub Actions only")

  test("shows an empty list and a way back to programs", async ({ page }) => {
    await page.goto("/success-stories")
    await expect(
      page.getByRole("heading", { level: 1, name: "قصص النجاح" }),
    ).toBeVisible()
    await expect(page.getByText("لا توجد قصص نجاح للعرض.")).toBeVisible()
    await expect(
      page.getByRole("link", { name: "الانتقال إلى البرامج" }),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "نموذج عرض لقصة تدريبية في حلب",
      }),
    ).toHaveCount(0)
  })
})
