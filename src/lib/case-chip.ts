// "Case available" on a booster box tile (ProductTile.tsx; boxes and cases W7, DECISIONS.md) starts on 2 January 2027.
export const CASE_CHIP_FROM = "2027-01-02T00:00:00Z";
export const caseChipOn = (now: number = Date.now()): boolean => now >= Date.parse(CASE_CHIP_FROM);
