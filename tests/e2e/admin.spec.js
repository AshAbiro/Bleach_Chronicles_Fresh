import { test, expect } from "@playwright/test";
import { blockHeavyAssets } from "./helpers.js";

test("admin can add and save a character", async ({ page, request }) => {
  const originalResponse = await request.get("/api/characters.php");
  const original = await originalResponse.json();

  try {
    await blockHeavyAssets(page);
    await page.goto("/admin.php", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toHaveText("Character Editor");

    await page.click("#addRow");
    const newRow = page.locator(".admin-row").last();
    const inputs = newRow.locator("input");
    await inputs.nth(0).fill("E2E Test Character");
    await inputs.nth(1).fill("Tester");
    await inputs.nth(2).fill("Validation Surge");

    await page.click("#saveRows");
    await expect(page.locator("#adminStatus")).toContainText("Saved");
  } finally {
    await request.post("/api/save-characters.php", {
      data: original
    });
  }
});
