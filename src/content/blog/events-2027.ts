import type { Post } from "./types";
import { storyBars, storyFigures, storyShelf, storyTimeline } from "@/lib/story";

// New-year guide, 29 Dec 2026 (owner's ask). One question: what is on in Cyberpunk TCG in 2027, and what to buy for it. Events: ICv2, "Weird Co.
// unveils Cyberpunk TCG major event schedule" (64002) and "First Cyberpunk TCG Edgerunner event" (64107, 15 Dec 2026). Event tiers:
// cyberpunktcg.com/op. Set 2 dates: WeirdCo's Bluesky post of 30 Oct 2026. MSRPs: WeirdCo at GAMA Expo 2026, as in the Beta vs Retail post. Prices:
// TCGplayer market in this site's daily history, 1 Nov and 28 Dec 2026, written as dated figures. The events' deck format is not published, so none is given.
export const post: Post = {
  slug: "cyberpunk-tcg-2027-events-and-set-2-dates",
  title: "Cyberpunk TCG in 2027: event dates, Set 2 and what to buy first",
  description: "Six big Cyberpunk TCG events run from Warsaw on 30 January to London in March, then Set 2 lands on 2 April. Every date, and what packs and decks cost now.",
  date: "2026-12-29",
  keywords: ["cyberpunk tcg 2027", "cyberpunk tcg events 2027", "edgerunner open regional dates", "cyberpunk tcg tournament schedule", "cyberpunk tcg burn bright release date", "cyberpunk tcg booster box price", "cyberpunk tcg world championship"],
  html: `
<p>Cyberpunk TCG has six large events between 30 January and 21 March 2027: Warsaw, San Diego, Montreal, Paris, Melbourne and London. Prerelease weekend for the second set, <b>Edgerunners: Burn Bright</b>, begins on 26 March, and the set comes out on 2 April. Until then there is one set to buy, and its Retail booster box is US$104, less than its US$119.90 list price.</p>
${storyShelf([
  { src: 714495, alt: "Welcome to Night City Retail booster box", href: "/card/welcome-to-night-city-retail-booster-box" },
  { src: 714499, alt: "The Heist starter deck, Retail", href: "/card/starter-deck-the-heist-retail" },
  { src: 714498, alt: "Embracing Power starter deck, Retail", href: "/card/starter-deck-embracing-power-retail" },
  { src: 727957, alt: "Welcome to Night City Pre-Release Kit", href: "/card/welcome-to-night-city-pre-release-kit" },
  { src: 714346, alt: "Welcome to Night City Beta booster box", href: "/card/welcome-to-night-city-beta-booster-box" },
])}

<h2>Every Cyberpunk TCG date for 2027 so far</h2>
${storyTimeline([
  { when: "30 to 31 January", title: "Warsaw, Poland", text: "Edgerunner Open Regional at Warsaw EXPO XXI." },
  { when: "5 to 7 February", title: "San Diego, USA", text: "At the San Diego Convention Center. The only 2027 US date announced." },
  { when: "12 to 14 February", title: "Montreal, Canada", text: "At the Palais des Congrès de Montréal." },
  { when: "19 to 21 February", title: "Paris, France", text: "At Paris Montreuil Expo." },
  { when: "26 to 28 February", title: "Melbourne, Australia", text: "At the Melbourne Convention and Exhibition Centre." },
  { when: "19 to 21 March", title: "London, England", text: "At ExCeL London, the last one before the new set." },
  { when: "26 March", title: "Burn Bright prerelease events", text: "At local shops, a week before release." },
  { when: "2 April", title: `<a href="/blog/cyberpunk-tcg-edgerunners-burn-bright-set-2">Edgerunners: Burn Bright</a>`, text: "The second set, built around the anime." },
])}
<p>The event dates come from <a href="https://icv2.com/articles/news/view/64002/weird-co-unveils-cyberpunk-tcg-major-event-schedule" rel="nofollow">ICv2's report of WeirdCo's schedule</a>. The set dates are from <a href="https://bsky.app/profile/cyberpunktcg.bsky.social/post/3mz4bp375cs25" rel="nofollow">WeirdCo's own post</a>. Check the organizer's page before you book travel.</p>

<h2>What is an Edgerunner Open Regional?</h2>
<p>It is the game's large open tournament. The first was in Chicago on 11 to 13 December 2026, and <a href="https://icv2.com/articles/news/view/64107/first-cyberpunk-tcg-edgerunner-event-books-burn-bright-cards-previewed" rel="nofollow">more than 1,000 people came</a>. Players win credits for a prize wall, and the best results earn invites to two bigger events: the Black Sapphire Invitational and the Cyberpunk TCG World Championship. Neither of those has a date yet.</p>
<p>You don't have to travel to play. WeirdCo's <a href="https://cyberpunktcg.com/op" rel="nofollow">event list</a> has three levels at local shops:</p>
<ul>
<li><b>Night City Brawl:</b> a weekly night where you bring your own deck.</li>
<li><b>Night City Showdown:</b> a competitive shop tournament, usually once per set.</li>
<li><b>Night City District Open:</b> 64 to 128 players, starting with Set 2, so not before April.</li>
</ul>

<h2>What does it cost to get ready?</h2>
${storyFigures([
  { show: "$24", label: "Embracing Power starter deck" },
  { show: "$31", label: "The Heist starter deck" },
  { show: "$104", label: "Retail box, 24 packs" },
])}
<p>Those are TCGplayer market prices on 28 December 2026. A starter deck is the only product you can play straight out of the box, and Embracing Power is under its US$29.99 list price. Which one suits you is in <a href="/blog/cyberpunk-tcg-starter-decks-the-heist-vs-embracing-power">The Heist vs Embracing Power</a>. For a tournament deck, buy the single cards you are missing from a shop that sells them. A box gives you 24 packs of whatever turns up.</p>

<h2>How prices moved in the game's first two months in shops</h2>
<p>The Retail edition went on sale on 6 November 2026. Here is each product just before that, on 1 November, and on 28 December.</p>
${storyBars("TCGplayer market price, 28 December 2026. The pale end of each bar is the price on 1 November.", [
  { label: "Beta booster box, 36 packs", value: 289, show: "$289", before: 340, beforeShow: "$340 on 1 November, down 15%" },
  { label: "Retail booster box, 24 packs", value: 104, show: "$104", before: 155, beforeShow: "$155 on 1 November, down 33%" },
  { label: "Pre-Release Kit", value: 34, show: "$34", before: 55, beforeShow: "$55 on 1 November, down 37%" },
  { label: "The Heist starter deck", value: 31, show: "$31", before: 44, beforeShow: "$44 on 1 November, down 29%" },
])}
<p>Most of the Retail box's fall came in the first week. It was US$106 two days after release, climbed to about US$124 at the start of December, and has stayed between US$100 and US$105 since the middle of the month. People who paid the pre-order price paid about US$50 more than people who waited a week.</p>
<p>The Beta box has held up better because it won't be printed again, but at US$289 you are paying about US$8 a pack for the same 172 cards. Each Retail pack works out at US$4.33. The differences are in <a href="/blog/cyberpunk-tcg-beta-vs-retail-booster-box">Beta vs Retail</a>.</p>

<h2>Should you buy now or wait for Burn Bright?</h2>
<p>If you want to play this winter, buy now. Every event before April uses the one set that exists, and its box already costs less than list price.</p>
<p>If you mainly like the anime, wait. WeirdCo has not published a price or a pack count for Burn Bright, so any pre-order price you see today is a shop's own guess. The first set also shows why a week's patience can pay. When shops do open pre-orders, they appear on our <a href="/preorders">pre-orders page</a>.</p>

<h2>What we'd do</h2>
<ul>
<li><b>New to the game:</b> one starter deck, then a Night City Brawl at a local shop before you spend more.</li>
<li><b>Going to a Regional:</b> build from single cards, and leave the box for fun.</li>
<li><b>Collecting packs:</b> a Retail box near US$100 is as low as we have recorded. Check today's figure with <a href="/tools/is-this-a-good-price">is this a good price?</a></li>
<li><b>Burn Bright:</b> decide after WeirdCo names a price, and compare shops in release week before you order.</li>
</ul>
`,
  faq: [
    { q: "Where are the 2027 Cyberpunk TCG events?", a: "Edgerunner Open Regionals are in Warsaw (30 to 31 January), San Diego (5 to 7 February), Montreal (12 to 14 February), Paris (19 to 21 February), Melbourne (26 to 28 February) and London (19 to 21 March)." },
    { q: "When is the next Cyberpunk TCG set?", a: "Edgerunners: Burn Bright releases on 2 April 2027, with prerelease events from 26 March." },
    { q: "When is the Cyberpunk TCG World Championship?", a: "WeirdCo has not given a date. Invites can be won at Edgerunner Open Regionals." },
    { q: "How much is a Cyberpunk TCG booster box?", a: "On 28 December 2026 the 24-pack Retail box was US$104 on TCGplayer's market and the 36-pack Beta box US$289." },
  ],
};
