import { test, expect } from "@playwright/test";

test.describe("Gallery carousel", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/galerii");
  });

  test("shows all thumbnails and identifies the active image", async ({ page }) => {
    const thumbnails = page.getByRole("button", { name: /^Show Veokipilt \d+$/ });

    await expect(thumbnails).toHaveCount(8);
    await expect(page.getByText("1 / 8", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Show Veokipilt 1" })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  test("selects an image from the thumbnail strip", async ({ page }) => {
    const fifthThumbnail = page.getByRole("button", { name: "Show Veokipilt 5" });

    await fifthThumbnail.click();
    await expect(page.getByText("5 / 8", { exact: true })).toBeVisible();
    await expect(fifthThumbnail).toHaveAttribute("aria-current", "true");
  });

  test("supports Left and Right Arrow navigation with wraparound", async ({ page }) => {
    // Give the carousel a real keyboard focus target before using its global shortcuts.
    await page.getByRole("button", { name: "Show Veokipilt 1" }).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByText("8 / 8", { exact: true })).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(page.getByText("1 / 8", { exact: true })).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(page.getByText("2 / 8", { exact: true })).toBeVisible();
  });

  test("keeps thumbnail controls keyboard accessible", async ({ page }) => {
    const thirdThumbnail = page.getByRole("button", { name: "Show Veokipilt 3" });

    await thirdThumbnail.focus();
    await expect(thirdThumbnail).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByText("3 / 8", { exact: true })).toBeVisible();
  });
});
