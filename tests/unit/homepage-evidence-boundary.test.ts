import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

test("the public homepage does not overstate authenticated app acceptance", async () => {
  const sourcePath = fileURLToPath(new URL("../../src/routes/index.tsx", import.meta.url));
  const source = await readFile(sourcePath, "utf8");
  const normalized = source.toLowerCase();

  expect(source).toContain(
    "The repository capability manifest records authentication, Dashboard, Profile, and Growth Paths as LIVE_PRODUCTION.",
  );
  expect(source).toContain("This record is not fresh end-to-end acceptance");
  expect(source).toContain("persistence, session restoration, and sign-out remain unverified");
  expect(source).toContain("End-to-end flow acceptance pending");
  expect(source).toContain("Repository capability record");

  for (const unsupportedClaim of [
    "Verified app sign-in",
    "Session restored",
    "Verified authenticated flow",
    "Live bounded pilot",
    "Bounded pilot",
  ]) {
    expect(normalized).not.toContain(unsupportedClaim.toLowerCase());
  }
});

test("the homepage does not equate the capability manifest with the currently aliased deployment", async () => {
  const sourcePath = fileURLToPath(new URL("../../src/routes/index.tsx", import.meta.url));
  const source = await readFile(sourcePath, "utf8");

  expect(source).toContain(
    "does not establish which capabilities the currently aliased deployment serves",
  );
});
