import { expect, test } from "@playwright/test"

test.describe("programs fixture — empty (CI)", () => {
  test.skip(!process.env.CI, "GitHub Actions only")

  test("shows empty list copy on /programs", async ({ page }) => {
    await page.goto("/programs")
    await expect(
      page.getByRole("heading", { level: 1, name: "البرامج" }),
    ).toBeVisible()
    await expect(page.getByText("لا توجد برامج للعرض.")).toBeVisible()
    await expect(
      page.getByRole("link", { name: /التدريب الزراعي في حلب/ }),
    ).toHaveCount(0)
  })
})