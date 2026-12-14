import { expect, test } from "@playwright/test"

test.describe("Arabic projects listing", () => {
  test("opens from nav, survives refresh and a direct visit, and stays a list", async ({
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

    await page.getByRole("link", { name: "المشاريع" }).click()
    await expect(page).toHaveURL(/\/projects$/)
    await expect(
      page.getByRole("heading", { level: 1, name: "المشاريع" }),
    ).toBeVisible()
    await expect(
      page.getByText("البرنامج مجال عمل مستمر. المشروع مبادرة محددة بمدة."),
    ).toBeVisible()
    await expect(
      page.getByText(
        "المشاريع الظاهرة هنا أمثلة. ليست مبادرات معتمدة، ولا تتضمن أثراً أو تمويلاً.",
      ),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", { level: 2, name: "توزيع بذور تجريبي في حلب" }),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", { level: 2, name: /GIS/ }),
    ).toBeVisible()
    await expect(
      page.getByRole("link", { name: /توزيع بذور تجريبي في حلب/ }),
    ).toHaveCount(0)

    const hrefs = await page
      .locator("a")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
      )
    expect(hrefs.some((href) => href.includes("/projects/"))).toBe(false)

    await page.reload()
    await expect(
      page.getByRole("heading", { level: 1, name: "المشاريع" }),
    ).toBeVisible()

    await page.goto("/projects")
    await expect(
      page.getByRole("heading", { level: 2, name: "ورشة صيانة أدوات على الساحل" }),
    ).toBeVisible()

    await page.keyboard.press("Tab")
    await expect(
      page.getByRole("link", { name: "انتقل إلى المحتوى الرئيسي" }),
    ).toBeFocused()

    for (const width of [360, 1280]) {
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
