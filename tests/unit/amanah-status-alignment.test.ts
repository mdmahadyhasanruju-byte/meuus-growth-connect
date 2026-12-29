import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

test("Amanah distinguishes the bounded authenticated app pilot from the full ecosystem", async () => {
  const sourcePath = fileURLToPath(new URL("../../src/routes/amanah.tsx", import.meta.url));
  const source = await readFile(sourcePath, "utf8");

  expect(source).toContain("bounded authenticated");
  expect(source).toContain("session restoration");
  expect(source).toContain("Complete ecosystem app");
  expect(source).toContain("Public AI analysis or advice runtime");
  expect(source).toContain("DLAS engine or runtime");
  expect(source).toContain("`meuus.org/status` remains the current");

  for (const staleBlanketClaim of [
    '"Full app"',
    '"Backend"',
    '"Accounts"',
    '"Dashboards"',
  ]) {
    expect(source).not.toContain(staleBlanketClaim);
  }
});
