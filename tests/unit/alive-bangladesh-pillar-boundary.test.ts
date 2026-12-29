import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

test("aLive Bangladesh separates a preserved prototype from an operating public service", async () => {
  const sourcePath = fileURLToPath(new URL("../../src/data/pillars.ts", import.meta.url));
  const source = await readFile(sourcePath, "utf8");
  const aLive = source.slice(source.indexOf('slug: "alive-bangladesh"'));

  expect(aLive).toContain("narrow, evidence-linked coordinator prototype");
  expect(aLive).toContain("synthetic fixtures and text-only browser checks");
  expect(aLive).toContain(
    "current production availability and real-world field validation are not verified",
  );
  expect(aLive).toContain("not a national service, government platform, public-impact dashboard");
});

test("aLive pillar links only to preserved source and historical synthetic evidence", async () => {
  const routePath = fileURLToPath(new URL("../../src/routes/pillars.$slug.tsx", import.meta.url));
  const source = await readFile(routePath, "utf8");
  const aLiveBlock = source.slice(
    source.indexOf('p.slug === "alive-bangladesh"'),
    source.indexOf("{/* SERVICES */}"),
  );

  expect(aLiveBlock).toContain("Preserved prototype record");
  expect(aLiveBlock).toContain(
    "A bounded prototype exists; a live public service is not verified.",
  );
  expect(aLiveBlock).toContain("Inspect preserved prototype source");
  expect(aLiveBlock).toContain("docs/TEST_EVIDENCE.md");
  expect(aLiveBlock).toContain("docs/LIVE_E2E_TEST.md");
  expect(aLiveBlock.replace(/\s+/g, " ")).toContain("They are not current production verification");
  expect(aLiveBlock).not.toContain("alive-bangladesh-coordinator-meta-a.vercel.app");
});
