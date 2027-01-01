import type { Post } from "./types";

// Facts: WeirdCo (supply policy 7 Aug 2026, release schedule 19 Jun 2026), GAMA Expo 2026 MSRPs, TCGplayer's catalogue (category 92).
// Written before the Retail release, rewritten 2027-01-01 around what people search for: the difference, the two MSRPs, which to buy.
export const post: Post = {
  slug: "cyberpunk-tcg-beta-vs-retail-booster-box",
  title: "Cyberpunk TCG Beta vs Retail booster box: 36 packs or 24?",
  description: "The Beta box has 36 packs and a US$180 MSRP, the Retail box 24 packs and US$119.90. See today's price of each, the price per pack and which one to buy.",
  date: "2026-11-01",
  updated: "2027-01-01",
  keywords: ["cyberpunk tcg beta vs retail", "cyberpunk tcg beta booster box", "cyberpunk tcg retail booster box", "welcome to night city retail booster box", "cyberpunk tcg booster box msrp", "cyberpunk tcg beta box worth it"],
  html: `
<p><b>The Beta box has 36 packs and the Retail box has 24.</b> Both open the same first set, Welcome to Night City, in the same 12-card packs. Beta was the limited Kickstarter printing of September 2026 and costs far more today. Retail is the open printing that stores have sold since 6 November 2026. To open or play, buy Retail. Beta is for collectors.</p>

<h2>Beta and Retail side by side</h2>
<table>
<thead><tr><th></th><th>Beta box</th><th>Retail box</th></tr></thead>
<tbody>
<tr><td>Packs</td><td><b>36</b></td><td><b>24</b></td></tr>
<tr><td>Cards in a pack</td><td>12</td><td>12</td></tr>
<tr><td>MSRP</td><td>US$180</td><td>US$119.90</td></tr>
<tr><td>MSRP per pack</td><td>US$5.00</td><td>US$5.00</td></tr>
<tr><td>TCGplayer market price today</td><td><b>{{price:714346}}</b></td><td><b>{{price:714495}}</b></td></tr>
<tr><td>Market price per pack today</td><td>{{perpack:714346:36}}</td><td>{{perpack:714495:24}}</td></tr>
<tr><td>In stock today</td><td>{{from:714346}}</td><td>{{from:714495}}</td></tr>
<tr><td>Released</td><td>September 2026, to Kickstarter backers and launch stores</td><td>6 November 2026, to stores everywhere</td></tr>
<tr><td>Every price</td><td><a href="/card/welcome-to-night-city-beta-booster-box">Compare Beta box prices</a></td><td><a href="/card/welcome-to-night-city-retail-booster-box">Compare Retail box prices</a></td></tr>
</tbody>
</table>
<p>Prices are read from the stores every day. Shipping is added at each store's checkout.</p>

<h2>Are the cards different?</h2>
<p>Mostly no. The ordinary cards are the same for play in both printings. The chase cards are where they part: Beta has Iconic card numbers that Retail does not, and the Iconic cards the two share have different artwork. Our <a href="/blog/cyberpunk-tcg-rarities-explained">rarities guide</a> shows which symbol is which.</p>

<h2>Which box should you buy?</h2>
<ul>
<li><b>To play, draft or open packs:</b> Retail. You pay about {{perpack:714495:24}} a pack at today's market price, against {{perpack:714346:36}} for Beta.</li>
<li><b>To collect or keep sealed:</b> Beta. WeirdCo's supply policy says it will not reprint the same set or configuration, so no more Beta boxes are coming. That does not mean the price can only go up.</li>
<li><b>To open a lot of packs:</b> look at the <a href="/card/welcome-to-night-city-retail-booster-box-case">Retail case</a>, {{price:714494}} at TCGplayer's market price. Divide a store's case price by the boxes its listing states, then compare that with a single box.</li>
<li><b>For one card:</b> neither. Buying the single card is usually cheaper than opening boxes for it.</li>
</ul>
<p>WeirdCo has not published pull rates for either box, so treat any odds you read as somebody's count, not a promise.</p>

<h2>How to tell which one a listing is</h2>
<ol>
<li><b>Beta</b>, <b>36 packs</b> or "Kickstarter" in the title means the Beta box.</li>
<li><b>Retail</b>, <b>24 packs</b> or just "Booster Box" means the Retail box.</li>
<li>If a listing says none of these and asks a Beta price, ask the seller for the pack count before you pay.</li>
</ol>
<p>On this site they are two products with two price lists. A store's listing counts for Beta only when its title says so.</p>

<h2>Loose packs</h2>
<p>A Beta pack is {{price:714347}} and a Retail pack {{price:714496}} at TCGplayer's market price today: <a href="/card/welcome-to-night-city-beta-booster-pack">Beta pack prices</a>, <a href="/card/welcome-to-night-city-retail-booster-pack">Retail pack prices</a>.</p>
<p>More on the Retail box: <a href="/blog/cyberpunk-tcg-retail-booster-box-price-now">is now a good time to buy?</a></p>
`,
  faq: [
    { q: "What is the difference between the Cyberpunk TCG Beta and Retail booster box?", a: "The Beta box has 36 packs and was a limited printing for Kickstarter backers and launch stores in September 2026. The Retail box has 24 packs and has been in stores since 6 November 2026. Both hold 12-card packs of Welcome to Night City, but some Iconic cards are only in Beta." },
    { q: "What is the MSRP of a Cyberpunk TCG booster box?", a: "US$119.90 for the Retail box of 24 packs and US$180 for the Beta box of 36. Both work out at US$5 a pack." },
    { q: "How many packs are in a Cyberpunk TCG booster box?", a: "24 in a Retail box and 36 in a Beta box. Every pack has 12 cards." },
    { q: "Will the Beta booster box be reprinted?", a: "WeirdCo says it will not reprint the same set or configuration again." },
  ],
};
