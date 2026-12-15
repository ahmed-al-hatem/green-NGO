import { expect, test } from "@playwright/test"

test.describe("success stories fixture — error (CI)", () => {
  test.skip(!process.env.CI, "GitHub Actions only")

  test("shows an error alert and retry on /success-stories", async ({
    page,
  }) => {
    await page.goto("/success-stories")
    await expect(page.getByRole("alert")).toContainText(
      "تعذّر تحميل قصص النجاح.",
    )
    await expect(
      page.getByRole("button", { name: "إعادة المحاولة" }),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "نموذج عرض لقصة تدريبية في حلب",
      }),
    ).toHaveCount(0)
  })
})
