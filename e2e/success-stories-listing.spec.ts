import { expect, test } from "@playwright/test"

test.describe("Arabic success stories listing", () => {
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

    await page.getByRole("link", { name: "قصص النجاح" }).click()
    await expect(page).toHaveURL(/\/success-stories$/)
    await expect(
      page.getByRole("heading", { level: 1, name: "قصص النجاح" }),
    ).toBeVisible()
    await expect(
      page.getByText(
        "القصص الظاهرة هنا أمثلة توضيحية فقط. لا تمثل أشخاصاً حقيقيين، ولا تتضمن صوراً أو شهادات أو ادعاءات أثر.",
      ),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "نموذج عرض لقصة تدريبية في حلب",
      }),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", { level: 2, name: /WASH/ }),
    ).toBeVisible()
    await expect(
      page.getByRole("link", { name: /نموذج عرض لقصة تدريبية في حلب/ }),
    ).toHaveCount(0)

    const hrefs = await page
      .locator("a")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
      )
    expect(hrefs.some((href) => href.includes("/success-stories/"))).toBe(false)

    await expect(page.locator("main a, main button")).toHaveCount(0)

    await page.reload()
    await expect(
      page.getByRole("heading", { level: 1, name: "قصص النجاح" }),
    ).toBeVisible()

    await page.goto("/success-stories")
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "معاينة لنشاط مهني على الساحل",
      }),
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
