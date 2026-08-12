import { test, expect } from "@playwright/test";

const routes = [
  { label: "Avaleht", path: "/" },
  { label: "Teenused", path: "/teenused" },
  { label: "Hinnapäring", path: "/hinnaparing" },
  { label: "Kontakt", path: "/kontakt" },
  { label: "Meist", path: "/meist" },
  { label: "Galerii", path: "/galerii" },
];

test.describe("Desktop navigation", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("exposes every main route and identifies the active page", async ({ page }) => {
    await page.goto("/");
    const navigation = page.getByRole("list", { name: "Page navigation" });

    // Use the navbar's accessible list and links instead of styling selectors.
    await expect(navigation).toBeVisible();
    for (const route of routes) {
      const link = navigation.getByRole("link", { name: route.label, exact: true });
      await expect(link).toHaveAttribute("href", route.path);
    }

    // Load each URL directly and confirm the navbar announces the active route.
    for (const route of routes) {
      await page.goto(route.path);
      const currentLink = page
        .getByRole("list", { name: "Page navigation" })
        .getByRole("link", { name: route.label, exact: true });
      await expect(currentLink).toHaveAttribute("aria-current", "page");
    }
  });

  test("returns home through the logo", async ({ page }) => {
    await page.goto("/kontakt");

    await page.getByRole("link").filter({ has: page.getByAltText("logo") }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe("Mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens, navigates, and closes the mobile menu", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Open page navigation" });

    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await menuButton.click();
    await expect(page.getByRole("button", { name: "Close page navigation" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    const navigation = page.getByRole("list", { name: "Page navigation" });
    await expect(navigation).toBeVisible();
    await navigation.getByRole("link", { name: "Kontakt", exact: true }).click();

    await expect(page).toHaveURL(/\/kontakt$/);
    await expect(page.getByRole("button", { name: "Open page navigation" })).toBeVisible();
  });

  test("allows keyboard users to open the menu", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Open page navigation" });

    await menuButton.focus();
    await expect(menuButton).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("list", { name: "Page navigation" })).toBeVisible();
  });
});
