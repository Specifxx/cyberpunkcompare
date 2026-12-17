import type { Post } from "./types";

// Facts: Pre-Release Kit contents (6 Welcome to Night City packs, 3 stamped Legends, a limited promo and dice) from ICv2's
// Retail Edition announcement (14 Oct 2026) and Face to Face Games' listing; starter deck MSRP US$29.99 and the 24-pack box from
// WeirdCo (as in the starter deck and packs posts). Prices: TCGplayer market and the lowest US store price this site read on
// 17 December 2026; the live numbers come from the {{price}} tokens. No pull rates: WeirdCo has not published them.
export const post: Post = {
  slug: "cyberpunk-tcg-pre-release-kit-vs-starter-deck-vs-booster-box",
  title: "Cyberpunk TCG Pre-Release Kit vs starter deck vs booster box: the cheapest way to start",
  description: "Three ways into Welcome to Night City: a ready-to-play starter deck, a Pre-Release Kit (6 packs and 3 Legends) or a 24-pack box. What each gives you and costs today.",
  date: "2026-12-17",
  keywords: ["cyberpunk tcg pre-release kit", "cyberpunk tcg pre release kit contents", "cyberpunk tcg how to start", "cyberpunk tcg starter deck or booster box", "cheapest way to start cyberpunk tcg", "cyberpunk tcg welcome to night city pre-release kit price"],
  image: { src: "/blog/cyberpunk-tcg-pre-release-kit-vs-starter-deck-vs-booster-box.jpg", alt: "Cyberpunk TCG Pre-Release Kit vs starter deck vs booster box, with each product's price on 17 December 2026" },
  html: `
<p>Short answer: if you want to <b>play this week</b>, buy a <b>starter deck</b>: it is the cheapest complete deck. If you want <b>packs and Legends</b> without spending a box's worth, the <b>Pre-Release Kit</b> is the middle step. A <b>booster box</b> is the cheapest price per pack, but only worth it if you want to open 24 packs.</p>

<h2>What each one is, 17 December 2026 (US)</h2>
<table>
<thead><tr><th></th><th>Starter deck</th><th>Pre-Release Kit</th><th>Retail booster box</th></tr></thead>
<tbody>
<tr><td>What is inside</td><td>A ready-to-play deck with three Legends</td><td>6 booster packs, 3 stamped Legends, a limited promo card and dice</td><td>24 booster packs</td></tr>
<tr><td>TCGplayer market</td><td>US$23.41 (Embracing Power), US$27.88 (The Heist)</td><td>US$32.48</td><td>US$102.84</td></tr>
<tr><td>Lowest store price we found</td><td>US$19.99</td><td>US$30.00</td><td>US$94.99</td></tr>
<tr><td>Per pack</td><td>no packs</td><td>about US$5.41, Legends and promo free</td><td>about US$4.29</td></tr>
</tbody>
</table>
<p>A loose Retail pack is {{price:714496}} at TCGplayer market today, so six loose packs cost more than a whole Pre-Release Kit. The kit's packs are cheaper than loose ones, and it adds three Legends and a promo on top.</p>

<h2>Pick the starter deck if you want to play</h2>
<p>Both Retail decks have an MSRP of US$29.99 and sell below it: <a href="/card/starter-deck-embracing-power-retail">Embracing Power</a> is {{price:714498}} and <a href="/card/starter-deck-the-heist-retail">The Heist</a> {{price:714499}} at TCGplayer market. It is the only product here that is a legal deck out of the box. Which one suits you is in <a href="/blog/cyberpunk-tcg-starter-decks-the-heist-vs-embracing-power">The Heist vs Embracing Power</a>.</p>

<h2>Pick the Pre-Release Kit for packs and Legends</h2>
<p>The <a href="/card/welcome-to-night-city-pre-release-kit">Pre-Release Kit</a> ({{price:727957}} at TCGplayer market) was made for the pre-release weekend of 30 October 2026, and stores still sell it. It is not a ready deck: you build one from the six packs and three Legends, the way pre-release events play. That makes it a good second purchase after a starter deck, or a gift for someone who likes opening packs. Only a handful of stores list it, so check stock before you plan around it.</p>

<h2>Pick the booster box to open a lot</h2>
<p>At {{price:714495}} for 24 packs, a <a href="/card/welcome-to-night-city-retail-booster-box">Retail booster box</a> is the lowest price per pack, and it has fallen over the last month. It is the right buy for building a full collection or chasing the Iconic Rares, not for a first look at the game. More in <a href="/blog/how-many-packs-in-a-cyberpunk-tcg-booster-box">how many packs are in a box</a>, and if a Beta box tempts you, read <a href="/blog/cyberpunk-tcg-beta-vs-retail-booster-box">Beta vs Retail</a> first.</p>

<h2>Before you buy</h2>
<ul>
<li>Every product page compares stores in your currency, cheapest in stock first. Add postage: the cheapest price is not always the cheapest delivered.</li>
<li>Set 2, Edgerunners: Burn Bright, is coming in spring 2027. Welcome to Night City cards stay in the game; see <a href="/blog/cyberpunk-tcg-edgerunners-burn-bright-set-2">what we know about Set 2</a>.</li>
</ul>
`,
  faq: [
    { q: "What is in a Cyberpunk TCG Pre-Release Kit?", a: "Six Welcome to Night City booster packs, three stamped Legends, a limited promo card and dice. It is not a ready-built deck." },
    { q: "What is the cheapest way to start Cyberpunk TCG?", a: "A Retail starter deck: about US$20 to 28 on 17 December 2026, below its US$29.99 MSRP, and the only product that is a full deck out of the box." },
    { q: "Is a Pre-Release Kit better value than loose packs?", a: "On 17 December 2026 yes: the kit's market price (US$32.48) was less than six loose packs at TCGplayer market (about US$44.76), and it adds three Legends and a promo card." },
  ],
};
