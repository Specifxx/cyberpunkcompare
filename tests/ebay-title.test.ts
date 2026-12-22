// An eBay row opens every price table, so its listing must be THIS sealed product: whole, undamaged, the right set and design
// (lib/import/ebay-title.ts, 2026-12-23). Every title below is a real eBay title this site had saved on 22 Dec 2026, on the
// product it stood for: the wrong ones were on the site.
import { test } from "node:test";
import assert from "node:assert/strict";
import type { Product, SetInfo } from "@/lib/site-types";
import { listingMatches, pickBest, searchFilter, searchParams, useListingNames, useSetEditions, type ItemSummary } from "@/lib/import/ebay";
import { refusedTitle } from "@/lib/import/ebay-title";

/** A set, its code, and the products of it the titles below are about or could be taken for. */
const CATALOGUE: [string, string, ...string[]][] = [
  ["Welcome to Night City - Beta", "welcome-to-night-city-beta", "Welcome to Night City - Beta Booster Box", "Welcome to Night City - Beta Booster Pack"],
  ["Pre-Release Beta", "PRR", "Pre-Release Beta - Beta Event Kit"],
  ["Welcome to Night City - Retail", "welcome-to-night-city-retail", "Welcome to Night City - Retail Booster Box", "Welcome to Night City - Retail Booster Pack"],
];
const sets: SetInfo[] = CATALOGUE.map(([name, code], i) => ({ id: i + 1, name, code, slug: String(i + 1), releasedOn: null, productCount: 1, upcoming: false }));
const products: Product[] = CATALOGUE.flatMap(([, , ...names], i) => names.map((name) => ({ setId: i + 1, name }))).map((p, i) => ({ id: i + 1, slug: "", kind: "sealed", number: null, rarity: null, attrs: {}, sealedType: "x", image: null, tcgUrl: "", printings: [], ...p }));
const named = (name: string) => products.find((p) => p.name === name) ?? assert.fail(`no product ${name}`);
useSetEditions(sets);
const names = useListingNames(products, sets);

const RIGHT: [string, string][] = [
  ["Pre-Release Beta - Beta Event Kit", "Cyberpunk TCG Beta Event Kit: Welcome To Night City Pre-Release"],
  ["Welcome to Night City - Beta Booster Box", "Cyberpunk 2077 TCG Welcome to Night City Sealed Beta Booster Box"],
  ["Welcome to Night City - Beta Booster Pack", "Cyberpunk 2077 TCG (Welcome to Night City) Sealed Beta Booster Pack x1"],
];

/** A product, a title that is not it, and what gives the title away. */
const WRONG: [string, string, string][] = [
  ["Welcome to Night City - Beta Booster Box", "Welcome to Night City - Beta Booster Display Cyberpunk TCG Box With 34 Packs", "opened"],
];

test("a right listing keeps its row, however its seller words it", () => {
  for (const [name, title] of RIGHT) {
    assert.equal(refusedTitle(named(name), title, names), null, `${name} ← ${title}`);
    assert.equal(listingMatches(named(name), title), true, `${name} ← ${title}`);
  }
});

test("a part of it, an opened or damaged one, several, or another product never opens a price table", () => {
  for (const [name, title, why] of WRONG) {
    assert.equal(listingMatches(named(name), title), false, `${name} ← ${title}`);
    assert.ok((refusedTitle(named(name), title, names) ?? "listingMatches").startsWith(why), `${why}: ${name} ← ${title}: ${refusedTitle(named(name), title, names)}`);
  }
});

test("no product's own name is refused, and none is taken for another product's", () => {
  for (const p of products) {
    assert.equal(refusedTitle(p, p.name, names), null, p.name);
    for (const q of products) if (q !== p) assert.equal(listingMatches(p, q.name), false, `${p.name} ← ${q.name}`);
  }
});

const box = named("Welcome to Night City - Beta Booster Box");
const good = "Cyberpunk TCG Welcome to Night City Beta Booster Box Factory Sealed";

test("damage, parts and warnings are read in the title; a seller's praise is not", () => {
  assert.equal(refusedTitle(box, good, names), null);
  for (const said of ["Small Tear", "BOX ONLY", "- please read", "SEE DESCRIPTION", "(READ)", "crushed corner", "Dented", "missing shrink", "opened box", "AS IS", "break spot", "resealed", "pre owned", "with minor damage", "Half", "MP", "bulk"])
    assert.notEqual(refusedTitle(box, `${good} ${said}`, names), null, said);
  for (const fine of ["NM", "Ships from USA box in box", "36 Packs", "Free Shipping", "In Hand", "US Seller", "unopened", "x1", "with protector"]) assert.equal(refusedTitle(box, `${good} ${fine}`, names), null, fine);
  // Without the catalogue's names the title's own words are still read.
  assert.equal(refusedTitle(box, good, null), null);
  assert.match(refusedTitle(box, `${good} NO PACKS`, null) ?? "", /^part/);
});

test("a listing eBay itself files as used, opened or graded is passed over for the next one, and so is one outside the shops' band", () => {
  const it = (price: string, condition?: string): ItemSummary => ({
    title: good, price: { value: price, currency: "USD" }, condition,
    itemLocation: { country: "US" }, shippingOptions: [{ shippingCost: { value: "0.00", currency: "USD" } }], itemWebUrl: `https://www.ebay.com/itm/${price}`,
  });
  assert.equal(pickBest(box, "US", [it("200.00", "Used"), it("210.00", "Ungraded"), it("220.00", "Open box"), it("230.00", "Graded"), it("300.00", "New/Factory Sealed")])?.cents, 30000);
  assert.equal(pickBest(box, "US", [it("300.00", "Brand New")])?.cents, 30000);
  assert.equal(pickBest(box, "US", [it("300.00")])?.cents, 30000, "a seller who set no condition is read by the title");
  // The fake at the bottom is passed over, not the product (sanity.ts ebayBand).
  assert.equal(pickBest(box, "US", [it("220.00", "New"), it("289.00", "New")], { min: 25875, max: 65000 })?.cents, 28900);
  assert.equal(pickBest(box, "US", [it("649.99", "New")], { min: 0, max: 46800 }), null);
});

test("one call reads the 50 cheapest listings of the category, in any language its seller filed", () => {
  const p = searchParams(box, "US", 100);
  assert.equal(p.get("limit"), "50");
  assert.equal(p.get("category_ids"), "2536");
  assert.equal(p.has("aspect_filter"), false);
  assert.equal(p.get("filter"), searchFilter("US", 100));
});
