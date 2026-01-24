import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { blockHeavyAssets } from "./helpers.js";

test("home meets basic accessibility rules", async ({ page }) => {
  await blockHeavyAssets(page);
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await page.locator("section#tybw").waitFor();

  const results = await new AxeBuilder({ page })
    .include("main#app")
    .withRules([
      "document-title",
      "html-has-lang",
      "image-alt",
      "link-name",
      "button-name",
      "label"
    ])
    .analyze();

  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
});
