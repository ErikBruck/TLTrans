import { test, expect } from "@playwright/test";

const viewports = [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

for (const viewport of viewports) {
  test.describe(`${viewport.width}px viewport`, () => {
    test.use({ viewport });

    test("keeps core pages and controls usable", async ({ page }) => {
      // Exercise representative hero, content, and carousel layouts at this viewport.
      for (const path of ["/", "/kontakt", "/galerii"]) {
        await page.goto(path);
        await expect(page.locator("main")).toBeVisible();
      }

      // The breakpoint should expose either the mobile drawer or desktop navigation.
      if (viewport.width < 1024) {
        const menuButton = page.getByRole("button", { name: "Open page navigation" });
        await expect(menuButton).toBeVisible();
        await menuButton.click();
        await expect(page.getByRole("list", { name: "Page navigation" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Selected language: Eesti" })).toBeVisible();
        const closeButton = page.getByRole("button", { name: "Close page navigation" });
        await closeButton.focus();
        await page.keyboard.press("Enter");
        await expect(page.getByRole("button", { name: "Open page navigation" })).toBeVisible();
      } else {
        await expect(page.getByRole("list", { name: "Page navigation" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Selected language: Eesti" })).toBeVisible();
      }

      // Confirm the horizontally scrollable thumbnail strip remains interactive.
      await expect(page.getByText("1 / 8", { exact: true })).toBeVisible();
      const lastThumbnail = page.getByRole("button", { name: "Show Veokipilt 8" });
      await lastThumbnail.click();
      await expect(page.getByText("8 / 8", { exact: true })).toBeVisible();
      await expect(lastThumbnail).toHaveAttribute("aria-current", "true");
    });
  });
}
