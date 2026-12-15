import { expect, test } from "@playwright/test"

test.describe("Arabic transparency page", () => {
  test("opens from nav, survives refresh and a direct visit, and stays empty", async ({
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

    await page.getByRole("link", { name: "الشفافية" }).click()
    await expect(page).toHaveURL(/\/transparency$/)
    await expect(
      page.getByRole("heading", { level: 1, name: "الشفافية" }),
    ).toBeVisible()
    await expect(
      page.getByText("تعرض هذه الصفحة الوثائق العامة المعتمدة عند نشرها."),
    ).toBeVisible()
    await expect(
      page.getByText("لا توجد وثائق منشورة للعرض حاليًا."),
    ).toBeVisible()

    await expect(page.locator("main a, main button")).toHaveCount(0)

    const hrefs = await page
      .locator("a")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
      )
    expect(hrefs.some((href) => href.includes("/transparency/"))).toBe(false)

    await page.reload()
    await expect(
      page.getByRole("heading", { level: 1, name: "الشفافية" }),
    ).toBeVisible()
    await expect(
      page.getByText("لا توجد وثائق منشورة للعرض حاليًا."),
    ).toBeVisible()

    await page.goto("/transparency")
    await expect(
      page.getByRole("heading", { level: 1, name: "الشفافية" }),
    ).toBeVisible()

    await page.keyboard.press("Tab")
    await expect(
      page.getByRole("link", { name: "انتقل إلى المحتوى الرئيسي" }),
    ).toBeFocused()

    for (const width of [360, 390, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      const overflows = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth + 1,
      )
      expect(overflows).toBe(false)
    }

    expect(errors).toEqual([])
  })
})
