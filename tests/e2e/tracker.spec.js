import { test, expect } from "@playwright/test";
import { blockHeavyAssets } from "./helpers.js";

test("tracker updates progress and persists", async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await blockHeavyAssets(page);
  await page.goto("/#tracker", { waitUntil: "domcontentloaded" });
  await page.locator("section#tracker").waitFor();

  const firstCard = page.locator(".tracker-card").first();
  const countLabel = firstCard.locator(".tracker-controls span").first();
  await expect(countLabel).toContainText("0 /");

  await firstCard.getByRole("button", { name: "+" }).click();
  await expect(countLabel).toContainText("1 /");

  const stored = await page.evaluate(() => localStorage.getItem("bleach.tracker"));
  expect(stored).toContain(":1");
});
