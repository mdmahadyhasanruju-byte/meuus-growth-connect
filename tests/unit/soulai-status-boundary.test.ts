import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

test("the public SoulAI status page is informational and does not expose a chat route", async () => {
  const sourcePath = fileURLToPath(new URL("../../src/routes/soulai-test.tsx", import.meta.url));
  const source = (await readFile(sourcePath, "utf8")).replace(/\s+/g, " ");

  expect(source).toContain("This meUus.org page is informational only");
  expect(source).toContain("does not host a chat interface or submit");
  expect(source).toContain("separate production preview");
  expect(source.replace(/\s+/g, " ")).toContain(
    "A limited SoulAI Studio preview is configured; current message-flow functionality is not freshly verified.",
  );
  expect(source).not.toContain("preview is enabled");
  expect(source).toContain("soulai.meuussoul.com");
  expect(source).toContain("directly reachable without login or access control");
  expect(source).toContain("configured message flow is designed");
  expect(source.replace(/\s+/g, " ")).toContain("self-confirmation of age 18+ and active consent");
  expect(source).toContain("not a privacy barrier");
  expect(source).toContain("independent age verification");
  expect(source).toContain("last recorded successful consented");
  expect(source).toContain("2026-10-03");
  expect(source).toContain("No fresh interactive end-to-end test");
  expect(source).toContain("configuration does not prove the end-to-end request or");
  expect(source).not.toContain("After consent, the active conversation is");
  expect(source).toContain("noindex,nofollow");

  expect(source).not.toContain('href="https://soulai.meuussoul.com');
});
