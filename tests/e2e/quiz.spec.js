import { test, expect } from "@playwright/test";
import { blockHeavyAssets } from "./helpers.js";

test("quiz can be completed", async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await blockHeavyAssets(page);
  await page.goto("/#quiz", { waitUntil: "domcontentloaded" });
  await page.locator("section#quiz").waitFor();

  const progressText = await page.locator(".quiz-progress span").first().textContent();
  const totalMatch = progressText?.match(/\/\s*(\d+)/);
  const total = totalMatch ? Number(totalMatch[1]) : 1;

  for (let i = 0; i < total; i += 1) {
    await page.locator(".quiz-options .quiz-option").first().click();
    await page.locator(".quiz-controls .btn.primary").click();
  }

  await expect(page.locator(".quiz-result")).toBeVisible();
  await expect(page.locator(".quiz-result")).toContainText("Your score");
});
