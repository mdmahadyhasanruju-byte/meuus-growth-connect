import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

async function readRoute(route: string) {
  const sourcePath = fileURLToPath(new URL(`../../src/routes/${route}.tsx`, import.meta.url));
  return readFile(sourcePath, "utf8");
}

test("domain guide distinguishes the bounded app pilot from the wider ecosystem", async () => {
  const source = await readRoute("domains");

  expect(source).toContain("Live bounded pilot");
  expect(source).toContain("A bounded");
  expect(source).toContain("meUus.app pilot is live");
  expect(source).toContain("not mean every feature");
  expect(source).not.toContain("every feature, app, knowledge hub, AI system, DLAS service, account, dashboard, or");
});

test("privacy notice identifies the pilot and states its own documentation limits", async () => {
  const source = await readRoute("privacy");

  expect(source).toContain("bounded authenticated app pilot");
  expect(source).toContain("authenticated records");
  expect(source).toContain("does not yet document every pilot data flow");
  expect(source).toContain("Do not submit sensitive personal information");
  expect(source).not.toContain("does not currently provide live AI analysis, full DLAS services, accounts, dashboards");
  expect(source).not.toContain("Future app, DLAS, AI, and account features");
});

test("consent page distinguishes live pilot flows from future services", async () => {
  const source = await readRoute("consent");

  expect(source).toContain("A bounded authenticated app pilot is live");
  expect(source).toContain("authenticated-record flows");
  expect(source).toContain("full DLAS");
  expect(source).toContain("Do not submit sensitive personal information through a feature");
  expect(source).not.toContain("AI, DLAS, app, account, and cloud features are not fully live");
});
