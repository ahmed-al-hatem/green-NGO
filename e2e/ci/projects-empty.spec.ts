import { expect, test } from "@playwright/test"

test.describe("projects fixture — empty (CI)", () => {
  test.skip(!process.env.CI, "GitHub Actions only")

  test("shows an empty list and a way back to programs", async ({ page }) => {
    await page.goto("/projects")
    await expect(
      page.getByRole("heading", { level: 1, name: "المشاريع" }),
    ).toBeVisible()
    await expect(page.getByText("لا توجد مشاريع للعرض.")).toBeVisible()
    await expect(
      page.getByRole("link", { name: "الانتقال إلى البرامج" }),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", { level: 2, name: "توزيع بذور تجريبي في حلب" }),
    ).toHaveCount(0)
  })
})
