import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { caseChipOn } from "../src/lib/case-chip";

test("the chip starts 2 Jan 2027 only", () => {
  assert.equal(caseChipOn(Date.parse("2027-01-01T23:59:00Z")), false);
  assert.equal(caseChipOn(Date.parse("2027-01-02T00:00:00Z")), true);
});

test("the Case available chip: box tiles only, bx-only, from 2 Jan, opens the case page", () => {
  const tile = readFileSync("src/components/ProductTile.tsx", "utf8");
  assert.match(tile, /sealedTier\(p\.sealedType \?\? ""\) === 1 && caseChipOn\(\)/);
  assert.match(tile, /className="bx-only pc-chip"/);
  const tracker = readFileSync("src/components/BxTracker.tsx", "utf8");
  assert.match(tracker, /window\.addEventListener\("click", onChip, true\)/);
  assert.match(tracker, /href\.startsWith\("\/"\)/);
});
