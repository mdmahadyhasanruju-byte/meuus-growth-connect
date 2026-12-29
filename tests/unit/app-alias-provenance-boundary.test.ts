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

  expect(status).toContain(
    "manifest does not establish which capabilities that currently aliased release serves",
  );
  expect(app).toContain("this manifest does not establish which features that");
  expect(app).toContain("served capabilities remain unverified");
  expect(domains).toContain("repository manifest is not proof of the features served by the alias");
});

test("shared navigation and app gateway do not label the unresolved alias as a live pilot", async () => {
  const navigationPath = fileURLToPath(new URL("../../src/data/navigation.ts", import.meta.url));
  const app = await readRoute("app");
  const navigation = await readFile(navigationPath, "utf8");

  expect(navigation).toContain("Domain alias · source provenance unresolved");
  expect(navigation).not.toContain("Live bounded pilot · meuus.app");
  expect(app).toContain("Reflect + Act · Domain alias · source unresolved");
  expect(app).toContain("availability on the current public alias is unverified");
  expect(app).not.toContain("Live bounded pilot");
  expect(app).not.toContain("private, authorized-account pilot");
});
