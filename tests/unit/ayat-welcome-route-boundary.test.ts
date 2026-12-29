import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

test("the root route uses the intended permanent Ayat Al-Khalq redirect", async () => {
  const sourcePath = fileURLToPath(new URL("../../src/routes/index.tsx", import.meta.url));
  const source = await readFile(sourcePath, "utf8");

  expect(source).toContain('href: "https://meuus.org/ayat-al-khalq/"');
  expect(source).toContain("statusCode: 308");
});

test("the preserved homepage does not overstate app-flow verification", async () => {
  const sourcePath = fileURLToPath(new URL("../../src/routes/home.tsx", import.meta.url));
  const source = await readFile(sourcePath, "utf8");
  const normalized = source.toLowerCase();

  expect(source).toContain("This record is not fresh end-to-end acceptance");
  expect(source).toContain("persistence, session restoration, and sign-out remain unverified");
  expect(source).toContain("End-to-end flow acceptance pending");

  for (const unsupportedClaim of [
    "Verified app sign-in",
    "Session restored",
    "Verified authenticated flow",
    "Live bounded pilot",
  ]) {
    expect(normalized).not.toContain(unsupportedClaim.toLowerCase());
  }
});
