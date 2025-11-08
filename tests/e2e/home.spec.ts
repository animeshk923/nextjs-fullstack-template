import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test("should load and display the homepage", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Next.js/);
    await expect(page.getByRole("heading")).toBeVisible();
  });

  test("should navigate to documentation", async ({ page }) => {
    await page.goto("/");

    const docLink = page.getByRole("link", { name: /documentation/i });
    await expect(docLink).toBeVisible();
  });
});
