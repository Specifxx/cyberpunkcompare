// The Beta vs Retail guide (DECISIONS.md, 2027-01-01): the answer first, live prices for both boxes, and no store named.
import { test } from "node:test";
import assert from "node:assert/strict";
import { post } from "../src/content/blog/beta-vs-retail";
import { post as market } from "../src/content/blog/beta-market-before-retail";
import { renderPost } from "../src/lib/post-render";
import { priceOf } from "../src/lib/data";
import { SITE } from "../src/site.config";

const html = renderPost(post.html);

test("the first line answers it, and both boxes link to their prices", () => {
  assert.match(html.trim(), /^<p><b>The Beta box has 36 packs and the Retail box has 24\.<\/b>/);
  assert.match(html, /href="\/card\/welcome-to-night-city-beta-booster-box"/);
  assert.match(html, /href="\/card\/welcome-to-night-city-retail-booster-box"/);
});

test("every token is filled", () => {
  assert.doesNotMatch(html, /\{\{|NaN|undefined/);
  assert.match(renderPost("{{perpack:714495:24}}"), /^\$\d+\.\d\d$|^—$/);
  assert.match(renderPost("{{from:714495}}"), /^From \$[\d,.]+ at \d+ US stores?$|^No US store in stock today$/);
  assert.equal(renderPost("{{perpack:1:24}}"), "—");
});

test("it names no store as the place to buy", () => {
  const sellers = new Set([714346, 714495].flatMap((id) => priceOf(id).offers.map((o) => o.source)));
  for (const s of SITE.stores.filter((x) => sellers.has(x.key) && x.key !== "tcgplayer")) assert.ok(!html.includes(s.name), s.name);
});

test("no post calls the Retail box 36 packs", () => {
  assert.doesNotMatch(market.html + JSON.stringify(market.faq), /same 36 packs/);
});
