import { test } from "node:test";
import assert from "node:assert/strict";
import { ebayBand, ebayBandOf, ebayReferenceUsd, ebayTrusted, tcgplayerOfferCents } from "@/lib/import/sanity";

test("a TCGplayer low under half the market shows the market price", () => {
  // Hyperia City booster box, 2026-10-27: low $1.00, market $150.67.
  assert.equal(tcgplayerOfferCents([100], 15067), 15067);
  assert.equal(tcgplayerOfferCents([13999], 15067), 13999);
  assert.equal(tcgplayerOfferCents([], 15067), 15067);
  assert.equal(tcgplayerOfferCents([500], null), 500);
  assert.equal(tcgplayerOfferCents([1], 15), 1);
  assert.equal(tcgplayerOfferCents([], null), null);
});

test("eBay rows need a reference and must sit within 0.25x-4x of it", () => {
  // Stardust Trails booster pack, 2026-10-27: no TCGplayer price, stores ~$5-12,
  // eBay rows at $74-$129 were booster boxes.
  const ref = ebayReferenceUsd(null, [12, 5.5, 6.65].map((d) => d * 100));
  assert.equal(ref, 550);
  assert.equal(ebayTrusted(8263, ref), false);
  assert.equal(ebayTrusted(700, ref), true);
  assert.equal(ebayTrusted(700, null), false);
  assert.equal(ebayReferenceUsd(15067, [100]), 15067);
});

// The prices are this site's own of 22 Dec 2026: what the shops asked (cheapest, median), TCGplayer's market, the eBay row, in cents.
const from = (cheapest: number, median: number) => [cheapest, median - 1, median, median + 1, median + 500];

test("an eBay price is held to what five or more shops ask: neither too good to be true nor far over them", () => {
  const kept = (cents: number, shops: number[], market: number | null, rate = 1) => { const b = ebayBand(shops, market, rate); return cents >= b.min && cents <= b.max; };
  assert.equal(kept(14035, from(2499, 3997), 4070, 1.4412), false); // The Heist starter deck in Canada
  assert.equal(kept(10630, from(749, 849), 981, 1.4412), false); // a Welcome to Night City pack at the price of ten
  assert.equal(kept(2999, from(2999, 2999), 3185), true); // The Heist, Beta
  assert.equal(kept(10488, from(9499, 11750), 10029), true); // Welcome to Night City booster box
  assert.equal(kept(7000, from(9499, 11750), 10029), false);
  assert.equal(kept(7000, from(9499, 11750).slice(1), 10029), true, "four shops are too few to judge by");
});

test("the band reads each shop once, in the market's own currency, and never a paid row", () => {
  const row = (source: string, cents: number, market = "US", inStock = true) => ({ source, market, cents, inStock });
  const five = [8000, 9500, 10000, 11000, 12000];
  const rows = [row("s0", 9000), ...five.map((c, i) => row(`s${i}`, c)), row("sold", 2000, "US", false), row("ebay", 1000), row("tcgplayer", 1100), row("amazon", 1200), row("ca", 1300, "CA")];
  assert.deepEqual(ebayBandOf(rows, "US", 9000, 1), ebayBand(five, 9000));
  assert.deepEqual(ebayBand(five, 9000), { min: 6000, max: 18300 });
  assert.deepEqual(ebayBandOf(five.map((c, i) => row(`s${i}`, c, "CA")), "CA", 9000, 1.4), { min: 6000, max: 18900 + 1120 });
  assert.deepEqual(ebayBandOf(rows, "CA", 9000, 1.4), { min: 0, max: Infinity });
  assert.deepEqual(ebayBandOf(undefined, "US", 9000, 1), { min: 0, max: Infinity });
});
