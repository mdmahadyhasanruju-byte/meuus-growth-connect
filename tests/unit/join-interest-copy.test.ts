import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

test("join page distinguishes shared responsibility from ownership or guaranteed placement", async () => {
  const rolesPath = fileURLToPath(new URL("../../src/data/roles.ts", import.meta.url));
  const joinPath = fileURLToPath(new URL("../../src/routes/join.tsx", import.meta.url));
  const roles = await readFile(rolesPath, "utf8");
  const join = await readFile(joinPath, "utf8");

  expect(roles).toContain(
    "Take shared responsibility for product, growth, technology, or operations end-to-end",
  );
  expect(roles).toContain('commitment: "End-to-end responsibility · Long-term"');
  expect(roles).not.toContain('commitment: "Full ownership · Long-term"');
  expect(join).toContain("Interest is reviewed manually; a role or place is not guaranteed.");
  expect(join).not.toContain("If the intention is real, there is a seat.");
});
