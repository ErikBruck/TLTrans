import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the primary content and branding", async ({ page }) => {
    // Verify the document and the visible hero content a visitor sees first.
    await expect(page).toHaveTitle("TL-Trans");
    await expect(
      page.getByRole("heading", { level: 1, name: /A tradition of trust/i }),
    ).toBeVisible();
    await expect(page.getByText(/Professionaalne transporditeenus/i)).toBeVisible();
    await expect(page.getByAltText("logo")).toBeVisible();

    // The background video should remain muted, looping, and mobile-friendly.
    const backgroundVideo = page.locator("video");
    await expect(backgroundVideo).toHaveCount(1);
    expect(await backgroundVideo.evaluate((video) => video.muted)).toBe(true);
    await expect(backgroundVideo).toHaveAttribute("loop", "");
    await expect(backgroundVideo).toHaveAttribute("playsinline", "");
  });

  test("opens the quote request from the primary call to action", async ({ page }) => {
    await page.getByRole("link", { name: "Küsi hinnapakkumist", exact: true }).click();

    await expect(page).toHaveURL(/\/hinnaparing$/);
    await expect(page.getByRole("heading", { level: 1, name: "Hinnapäring" })).toBeVisible();
  });

  test("opens the services page from the secondary call to action", async ({ page }) => {
    await page
      .getByRole("main")
      .getByRole("link", { name: "Teenused", exact: true })
      .click();

    await expect(page).toHaveURL(/\/teenused$/);
    await expect(page.getByRole("heading", { level: 1, name: "Teenused" })).toBeVisible();
  });
});
