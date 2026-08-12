import { test, expect } from "@playwright/test";

test.describe("Contact page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/kontakt");
  });

  test("shows the company's contact methods", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1, name: "Kontakt" })).toBeVisible();
    await expect(page.getByRole("link", { name: "+372 5559 5100" }).first()).toHaveAttribute(
      "href",
      "tel:+37255595100",
    );
    await expect(page.getByRole("link", { name: "info@tl-trans.ee" }).first()).toHaveAttribute(
      "href",
      "mailto:info@tl-trans.ee",
    );
  });

  test("embeds the company location map", async ({ page }) => {
    // The iframe title provides a stable, accessible locator without loading Google itself.
    await expect(page.getByTitle("Google Map")).toBeVisible();
    await expect(page.getByText("Laagri, Estonia", { exact: true })).toBeVisible();
  });
});

test.describe("Quote request form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/hinnaparing");
  });

  test("accepts customer details without sending a real request", async ({ page }) => {
    // Field names are the form's stable submission contract.
    const name = page.locator('[name="from_name"]');
    const email = page.locator('[name="from_email"]');
    const message = page.locator('[name="message"]');

    await name.fill("Test User");
    await email.fill("test@example.com");
    await message.fill("Test transport request");

    await expect(name).toHaveValue("Test User");
    await expect(email).toHaveValue("test@example.com");
    await expect(message).toHaveValue("Test transport request");
    await expect(page.getByRole("button", { name: "Saada" })).toBeEnabled();
  });

  test("marks all quote request fields as required", async ({ page }) => {
    await expect(page.locator('[name="from_name"]')).toHaveAttribute("required", "");
    await expect(page.locator('[name="from_email"]')).toHaveAttribute("required", "");
    await expect(page.locator('[name="message"]')).toHaveAttribute("required", "");
  });

  test("reveals the FAQ answers on demand", async ({ page }) => {
    const question = page.getByText("Kas ma saan lisada erisoove?", { exact: true });
    const answer = page.getByText(/Lisage kõik erisoovid/i);

    await expect(answer).toBeHidden();
    await question.click();
    await expect(answer).toBeVisible();
  });
});
