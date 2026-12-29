import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

async function readRoute(name: string) {
  const sourcePath = fileURLToPath(new URL(`../../src/routes/${name}.tsx`, import.meta.url));
  return readFile(sourcePath, "utf8");
}

test("status separates an existing app alias from current deployment acceptance", async () => {
  const source = await readRoute("status");

  expect(source).toContain("Existing production alias");
  expect(source).toContain("LIVE_PRODUCTION");
  expect(source).toContain("BLOCKED");
  expect(source).toContain("This website review did not rerun user flows");
  expect(source).toContain("source commit recorded for the older READY domain alias is unresolved");
  expect(source).not.toContain(
    ["The public meuus.app production pilot has verified", " sign-in"].join(""),
  );
});

test("domains describe the bounded app release without treating the alias as feature proof", async () => {
  const source = await readRoute("domains");

  expect(source).toContain("Existing alias · release provenance unresolved");
  expect(source).toContain("Production alias");
  expect(source).toContain("newest deployment candidate");
  expect(source).toContain("did not rerun those user flows");
  expect(source).not.toContain(["status: ", '"Live bounded pilot"'].join(""));
});

test("the app gateway distinguishes manifest status from fresh acceptance evidence", async () => {
  const source = await readRoute("app");

  expect(source).toContain("MANIFEST_RECORDED_CAPABILITIES");
  expect(source).toContain("Manifest status is not the same as a fresh acceptance test.");
  expect(source).toContain(
    "has an alias to an older READY deployment; served capabilities remain unverified.",
  );
  expect(source).toContain("newest deployment candidate is BLOCKED");
  expect(source).not.toContain("Live bounded pilot");
  expect(source).not.toContain("The current app supports an authenticated starting point");
});

test("Amanah lists broader systems as not live without denying the bounded app release", async () => {
  const source = await readRoute("amanah");
  const notLiveBlock = source.match(/const CURRENT_NOT_LIVE = \[([\s\S]*?)\] as const;/)?.[1] ?? "";

  expect(source).toContain("The `meuus.app` domain has an existing");
  expect(source).toContain("LIVE_PRODUCTION");
  expect(source).toContain("newest deployment candidate is BLOCKED");
  expect(notLiveBlock).toContain("The complete operating meUus ecosystem");
  expect(notLiveBlock).not.toContain('"Full app"');
  expect(notLiveBlock).not.toContain('"Backend"');
  expect(notLiveBlock).not.toContain('"Accounts"');
  expect(notLiveBlock).not.toContain('"Dashboards"');
});
