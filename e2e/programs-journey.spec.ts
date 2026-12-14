import { expect, test } from "@playwright/test"

test.describe("Arabic programs journey", () => {
  test("Home → programs → details → back, direct URL, unknown id", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (error) => errors.push(error.message))
    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(message.text())
      }
    })

    await page.goto("/")
    await expect(page.locator("html")).toHaveAttribute("lang", "ar")
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl")

    await page.getByRole("link", { name: "تعرّف على البرامج" }).click()
    await expect(
      page.getByRole("heading", { level: 1, name: "البرامج" }),
    ).toBeVisible()

    await page
      .getByRole("link", { name: /التدريب الزراعي في حلب/ })
      .click()
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "التدريب الزراعي في حلب",
      }),
    ).toBeVisible()

    await page.getByRole("link", { name: "العودة إلى البرامج" }).click()
    await expect(
      page.getByRole("heading", { level: 1, name: "البرامج" }),
    ).toBeVisible()

    await page.goto("/programs/prog_agri_aleppo")
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "التدريب الزراعي في حلب",
      }),
    ).toBeVisible()

    await page.goto("/programs/not-a-real-program")
    await expect(
      page.getByRole("heading", { level: 1, name: "البرنامج غير موجود" }),
    ).toBeVisible()
    await page.getByRole("link", { name: "العودة إلى البرامج" }).click()
    await expect(
      page.getByRole("heading", { level: 1, name: "البرامج" }),
    ).toBeVisible()

    expect(errors).toEqual([])
  })
})