import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

async function readRoute(route: string) {
  const sourcePath = fileURLToPath(new URL(`../../src/routes/${route}.tsx`, import.meta.url));
  return readFile(sourcePath, "utf8");
}

test("foundation page explains the connected ecosystem without stale execution instructions", async () => {
  const source = await readRoute("foundation");

  expect(source).toContain('createFileRoute("/foundation")');
  expect(source).toContain("Connecting");
  expect(source).toContain("Claim ≤ Evidence");
  expect(source).toContain("meuus.org");
  expect(source).toContain("meuussoul.com");
  expect(source).toContain("meuus.app");
  expect(source).toContain("The designated application surface for reflection and action.");
  expect(source).toContain(
    "current alias release provenance and feature-level acceptance remain under verification",
  );
  expect(source).toContain(
    "repository capability records do not establish what the live alias serves",
  );
  expect(source).toContain("rujbel.org");

  for (const layer of [
    "Language",
    "Knowledge",
    "Evidence",
    "Memory",
    "Learning",
    "Creation",
    "Profile",
    "Opportunity",
    "Value",
    "AI",
  ]) {
    expect(source).toContain(`"${layer}"`);
  }

  for (const step of [
    "Understand",
    "Learn",
    "Reflect",
    "Choose",
    "Act",
    "Review",
    "Grow",
    "Help, receive help, and create value",
    "Connect with U",
    "Become US",
  ]) {
    expect(source).toContain(`"${step}"`);
  }

  for (const role of ["UNDERSTAND", "LEARN", "REFLECT · ACT", "FOUNDER ARCHIVE"]) {
    expect(source).toContain(role);
  }

  for (const pillar of [
    "Legal Hub",
    "Business Hub",
    "Unemployment Buster",
    "Mind Beautifier",
    "Drug Buster",
    "Family Harmony",
    "Green Solutions",
    "Idea Lab",
    "aLive Bangladesh",
  ]) {
    expect(source).toContain(pillar);
  }

  expect(source).toContain("Check current status");
  expect(source).not.toContain("Countdown");
  expect(source).not.toContain("21 July 2026");
  expect(source).not.toContain("NEXT_SEVEN");
  expect(source).not.toContain("Before Founding");
  expect(source).not.toContain("family property");
});

test("global page presents geographic horizons without unsupported market counters", async () => {
  const source = await readRoute("global");

  expect(source).toContain('createFileRoute("/global")');
  expect(source).toContain("not a launch schedule");
  expect(source).toContain("market-size estimate");
  expect(source).toContain(
    "No live hiring, counselling, placement, or remittance service is implied.",
  );

  for (const unsupportedCounter of [
    "170M+",
    "3M+ diaspora",
    "1.8B+ region",
    "Billions",
    "Infinite",
  ]) {
    expect(source).not.toContain(unsupportedCounter);
  }
});
