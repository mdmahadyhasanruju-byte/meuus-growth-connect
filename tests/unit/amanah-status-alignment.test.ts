import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

test("Amanah reports manifest-recorded app capabilities without claiming fresh acceptance", async () => {
  const sourcePath = fileURLToPath(new URL("../../src/routes/amanah.tsx", import.meta.url));
  const source = await readFile(sourcePath, "utf8");

  expect(source).toContain("capability manifest marks authentication, Dashboard");
  expect(source).toContain("LIVE_PRODUCTION");
  expect(source).toContain("newest deployment candidate is BLOCKED");
  expect(source).toContain("This website review did not rerun the user flows");
  expect(source).toContain("exact source-to-deployment commit provenance remains unresolved");
  expect(source).not.toContain("session restoration, and sign-out");

  for (const staleBlanketClaim of [
    '"Full app"',
    '"Backend"',
    '"Accounts"',
    '"Dashboards"',
  ]) {
    expect(source).not.toContain(staleBlanketClaim);
  }
});
