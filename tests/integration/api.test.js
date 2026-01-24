import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { startPhpServer } from "../helpers/php-server.js";

describe.sequential("API endpoints", () => {
  const dataFile = path.resolve(process.cwd(), "data", "characters.json");
  let originalData = "";
  let server;
  let baseUrl;

  beforeAll(async () => {
    originalData = readFileSync(dataFile, "utf8");
    server = await startPhpServer({ port: 4174, root: process.cwd() });
    baseUrl = server.baseUrl;
  });

  afterAll(() => {
    if (server) {
      server.stop();
    }
    if (originalData) {
      writeFileSync(dataFile, originalData);
    }
  });

  it("returns a character list", async () => {
    const response = await fetch(`${baseUrl}/api/characters.php`);
    expect(response.ok).toBe(true);
    const data = await response.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  it("rejects invalid payloads", async () => {
    const response = await fetch(`${baseUrl}/api/save-characters.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{not json}"
    });
    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.ok).toBe(false);
  });

  it("rejects empty character submissions", async () => {
    const response = await fetch(`${baseUrl}/api/save-characters.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify([{ name: "  ", role: "", power: "" }])
    });
    expect(response.status).toBe(422);
    const data = await response.json();
    expect(data.ok).toBe(false);
  });

  it("accepts valid submissions and persists them", async () => {
    const payload = [
      { name: "Test Shinigami", role: "Captain", power: "Test Bankai" },
      { name: "Test Quincy", role: "Quincy", power: "Test Arrow" }
    ];

    const response = await fetch(`${baseUrl}/api/save-characters.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    expect(response.ok).toBe(true);
    const saved = await response.json();
    expect(saved.ok).toBe(true);
    expect(saved.count).toBe(payload.length);

    const verify = await fetch(`${baseUrl}/api/characters.php`);
    const data = await verify.json();
    const names = data.map((row) => row.name);
    expect(names).toContain("Test Shinigami");
  });
});
