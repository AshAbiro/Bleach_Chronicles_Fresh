import { test, expect } from "@playwright/test";
import { blockHeavyAssets } from "./helpers.js";

test("home renders core sections and navigation", async ({ page }) => {
  await blockHeavyAssets(page);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator("section#tybw").waitFor();

  await expect(page.locator(".site-header")).toBeVisible();
  await expect(page.locator("section#tybw")).toBeVisible();
  await expect(page.locator("section#story")).toBeVisible();
  await expect(page.locator("section#characters")).toBeVisible();

  await page.click(".nav-links a[href='#characters']");
  await expect(page).toHaveURL(/#characters$/);

  const cards = page.locator(".character-card");
  await expect(cards.first()).toBeVisible();
});
