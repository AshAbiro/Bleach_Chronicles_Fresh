import { test, expect } from "@playwright/test";
import { blockHeavyAssets } from "./helpers.js";

test("character explorer search and filters", async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await blockHeavyAssets(page);
  await page.goto("/#characters", { waitUntil: "domcontentloaded" });
  await page.locator("section#characters").waitFor();

  const search = page.locator("#characters input[type='search']");
  await search.fill("Ichigo");
  const cards = page.locator(".character-card");
  await expect(cards.first()).toContainText("Ichigo Kurosaki");

  await search.fill("");
  await page.getByRole("button", { name: "Filter by faction: Quincy" }).click();
  await expect(cards.first()).toContainText("Quincy");
});
