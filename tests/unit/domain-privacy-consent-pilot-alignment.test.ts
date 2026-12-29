import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

async function readRoute(route: string) {
  const sourcePath = fileURLToPath(new URL(`../../src/routes/${route}.tsx`, import.meta.url));
  return readFile(sourcePath, "utf8");
}

test("domain guide distinguishes manifest status, deployment alias, and fresh acceptance", async () => {
  const source = await readRoute("domains");

  expect(source).toContain("Existing alias · release provenance unresolved");
  expect(source).toContain("LIVE_PRODUCTION");
  expect(source).toContain("newest deployment candidate");
  expect(source).toContain("did not rerun those user flows");
  expect(source).not.toContain("Live bounded pilot");
});

test("privacy notice identifies manifest limits and missing technical disclosures", async () => {
  const source = await readRoute("privacy");

  expect(source).toContain("capability manifest marks authentication, Dashboard");
  expect(source).toContain("LIVE_PRODUCTION");
  expect(source).toContain(
    "does not establish which capabilities the currently aliased release serves",
  );
  expect(source).toContain("that release's source provenance is unresolved");
  expect(source).toContain(
    "authenticated-record persistence, session restoration, or sign-out behavior have not been re-tested",
  );
  expect(source).toContain("does not yet document every pilot data flow");
  expect(source).toContain(
    "Privacy information for the meUus public foundation, browser-local Journey, and the meUus.app domain alias, whose served capabilities remain unverified.",
  );
  expect(source).not.toContain("bounded authenticated app pilot.");
  expect(source).toContain("Do not submit sensitive personal information");
  expect(source).not.toContain("authenticated records, and Growth Paths");
});

test("consent page does not present manifest status as fresh acceptance", async () => {
  const source = await readRoute("consent");

  expect(source).toContain("capability manifest marks authentication, Dashboard");
  expect(source).toContain(
    "not fresh end-to-end acceptance and does not establish which capabilities the currently aliased release serves",
  );
  expect(source).toContain("that release's source provenance is unresolved");
  expect(source).toContain("DLAS service");
  expect(source).toContain("Do not submit sensitive personal information through a feature");
  expect(source).not.toContain("A bounded authenticated app pilot is live");
});

test("consent metadata names the app domain alias without implying a verified feature release", async () => {
  const source = await readRoute("consent");

  expect(source).toContain("meUus.app domain alias.");
  expect(source).not.toContain("bounded app release.");
  expect(source).not.toContain("bounded authenticated app pilot.");
});

test("privacy and consent explain the manual join email handoff", async () => {
  const privacy = await readRoute("privacy");
  const consent = await readRoute("consent");
  const join = await readRoute("join");

  for (const source of [privacy, consent]) {
    expect(source).toContain("/join");
    expect(source).toContain("hello@meuus.org");
    expect(source).toContain("optional phone");
    expect(source).toMatch(/does not submit|not submitted/);
    expect(source).toMatch(/unless the visitor|only if the visitor/);
  }

  expect(join).toContain("No backend is wired yet");
  expect(join).toContain("window.location.href = `mailto:hello@meuus.org");
  for (const field of ['name="name"', 'name="email"', 'name="phone"', 'name="message"']) {
    expect(join).toContain(field);
  }
});
