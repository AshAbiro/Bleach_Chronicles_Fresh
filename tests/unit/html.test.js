/* @vitest-environment jsdom */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";

const html = readFileSync(path.resolve(process.cwd(), "index.php"), "utf8");
const dom = new JSDOM(html);
const { document } = dom.window;

describe("index.php markup", () => {
  it("exposes the main app mount", () => {
    const app = document.querySelector("main#app");
    expect(app).not.toBeNull();
  });

  it("includes essential metadata", () => {
    const description = document.querySelector('meta[name="description"]');
    const theme = document.querySelector('meta[name="theme-color"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    expect(description?.getAttribute("content")).toBeTruthy();
    expect(theme?.getAttribute("content")).toBeTruthy();
    expect(canonical?.getAttribute("href")).toContain("Bleach_Chronicles");
  });

  it("renders a skip link for keyboard users", () => {
    const skip = document.querySelector("a.skip-link");
    expect(skip?.getAttribute("href")).toBe("#app");
  });

  it("defines navigation links with anchor targets", () => {
    const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
    expect(navLinks.length).toBeGreaterThan(5);
    const hrefs = navLinks.map((link) => link.getAttribute("href") ?? "");
    hrefs.forEach((href) => expect(href.startsWith("#")).toBe(true));
    const unique = new Set(hrefs);
    expect(unique.size).toBe(hrefs.length);
  });

  it("keeps icon buttons labeled for accessibility", () => {
    const buttons = Array.from(document.querySelectorAll("button.icon-button"));
    expect(buttons.length).toBeGreaterThan(0);
    buttons.forEach((button) => {
      expect(button.getAttribute("aria-label")).toBeTruthy();
    });
  });
});
