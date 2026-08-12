import { test, expect } from "@playwright/test";

async function chooseLanguage(page, currentLanguage, nextLanguage) {
  const selector = page.getByRole("button", {
    name: `Selected language: ${currentLanguage}`,
  });

  await selector.click();
  const menu = page.getByRole("menu", { name: "Choose language" });
  await expect(menu).toBeVisible();
  await menu.getByRole("menuitemradio", { name: new RegExp(`^${nextLanguage}`) }).click();
  await expect(page.getByRole("button", { name: `Selected language: ${nextLanguage}` })).toBeVisible();
}

test.describe("Language selector", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("lists every supported language and marks the current selection", async ({ page }) => {
    await page.goto("/kontakt");
    await page.getByRole("button", { name: "Selected language: Eesti" }).click();

    const menu = page.getByRole("menu", { name: "Choose language" });
    const languages = ["Eesti", "English", "Finnish", "Russian"];

    // All existing languages remain exposed as an accessible radio menu.
    for (const language of languages) {
      await expect(menu.getByRole("menuitemradio", { name: new RegExp(`^${language}`) })).toBeVisible();
    }
    await expect(menu.getByRole("menuitemradio", { name: /^Eesti/ })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  test("updates page content and selected state when the language changes", async ({ page }) => {
    await page.goto("/kontakt");

    await chooseLanguage(page, "Eesti", "English");
    await expect(page.getByRole("heading", { level: 1, name: "Contact" })).toBeVisible();

    // Reopen the menu to verify the selected language is announced correctly.
    await page.getByRole("button", { name: "Selected language: English" }).click();
    await expect(page.getByRole("menuitemradio", { name: /^English/ })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  test("opens with the keyboard and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const selector = page.getByRole("button", { name: "Selected language: Eesti" });

    await selector.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("menu", { name: "Choose language" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu", { name: "Choose language" })).toBeHidden();
    await expect(selector).toBeFocused();
  });
});

test.describe("Mobile language selector", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("changes language from inside the mobile navigation", async ({ page }) => {
    await page.goto("/kontakt");
    await page.getByRole("button", { name: "Open page navigation" }).click();

    await chooseLanguage(page, "Eesti", "English");
    await expect(page.getByRole("heading", { level: 1, name: "Contact" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Selected language: English" })).toBeVisible();
  });
});
