import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

async function readRoute(route: string) {
  const path = fileURLToPath(new URL(`../../src/routes/${route}.tsx`, import.meta.url));
  return readFile(path, "utf8");
}

test("app source manifest is not presented as proof of features on the older public alias", async () => {
  const status = await readRoute("status");
  const app = await readRoute("app");
  const domains = await readRoute("domains");

  for (const source of [status, app, domains]) {
    expect(source).toContain("older READY");
    expect(source).toContain("source commit");
    expect(source).toContain("unresolved");
  }

  expect(status).toContain("manifest does not establish which capabilities that currently aliased release serves");
  expect(app).toContain("this manifest does not establish which features that");
  expect(app).toContain("served capabilities remain unverified");
  expect(domains).toContain("does not establish which features that alias serves");
});
