# Decisions

Newest at the bottom. The engine's own history (the lean Rift Compare
playbook, eBay planning, matching rules, caching, forum, reports, seasons) is
in the sister repos' DECISIONS.md (`Specifxx/GundamCompare`,
`Specifxx/lorcanacompare`, `Specifxx/ygocompare`); code comments that cite a
DECISIONS heading mean theirs unless it is below.

## Why a Cyberpunk TCG site — 2026-11-01

Owner asked whether Cyberpunk TCG was worth a site after affiliate sales of
Cyberpunk cards showed up (most likely RiftCompare visitors buying on eBay
within the 24-hour cookie). Research the same day: WeirdCo's Kickstarter
raised US$28.35M from 50,773 backers (the most-funded tabletop campaign);
Beta print shipped September 2026, retail release 6 November 2026; WeirdCo
will not reprint a set or configuration; the Beta box (US$180 MSRP) sold
around US$315 on TCGplayer in October with 223 eBay sales in 90 days.
TCGplayer lists it (category 92, since 31 August), Cardmarket supports it in
Europe. Of the 1,240 stores the sister sites track, 1,136 answered and 392
listed Cyberpunk TCG (243 with three or more products). No site compared store
prices for it (CHOOMDEX shows eBay and TCGplayer only). Owner: build it,
domain cyberpunkcompare.com.

Risks taken knowingly: a brand-new game with no track record and no date for
set 2; "Cyberpunk" in the domain is CD PROJEKT's trademark (owner's call).

## Beta and Retail are separate products, told apart by the title — 2026-11-01

TCGplayer lists Welcome to Night City twice, "- Beta" and "- Retail", with
identical card and sealed names, and the Beta box costs about twice the Retail
one. A Beta price on the Retail box's page (or the reverse) is the worst kind
of wrong match, and the 0.25×–4× plausibility guard cannot catch a 2× error.

Engine option `SITE.setEditions` (off for the other games): the edition word
is removed from set and sealed names for matching, and a title's edition must
equal the product's. A title is Beta when it says "Beta", "36 packs" or
"Kickstarter"/"backer"; otherwise it is Retail (the default edition) because
stores selling the release-week box call it plain "Booster Box"; a title that
points at both matches neither. The eBay pass applies the same rule, and its
searches name the edition only for Beta. Pinned by `tests/set-editions.test.ts`.

## Rarity codes spelled out — 2026-11-01

TCGplayer stores Cyberpunk TCG rarities as codes (C, UC, R, E, S, IL, IO, IS,
NR). Engine option `SITE.rarityNames` maps them at import, so pages, filters
and rarity matching read "Iconic Legend", not "IL". IO is "Iconic" (TCGplayer's
"other" Iconic cards); NR is Nova Rare (promos, box toppers, event prizes).

## Its own eBay app — 2026-11-01

Owner: Cyberpunk Compare gets a new eBay keyset; Gundam, Lorcana and YGO keep
their shared app and budgets unchanged. `dailyBudget` 2,500 (half a keyset, so
it can take a second site), cards from US$10, every sealed product. Runs at
00:17 UTC. A no-op until the secrets exist.

## 2026-11-02 — Self-updating price report

The owner wants growth that runs without him ("a more passive, working in the background solution"): no daily Reddit
posts. Links are the passive lever, and outreach needs a page worth linking to. `/price-report` is that page: one URL
for good, rebuilt from the committed data every release (`src/lib/market-report.ts`, pure, tested), so nobody writes
it. It says how often a US store undercuts TCGplayer's market price on cards from $5 and sealed from $10 (USD against
USD, never converted), lists the most valuable sealed products a US store has in stock (cases left out: almost none
are stocked), counts products in stock per market, shows the 30-day movers (7-day until a month of history exists) and
ends with a citation line. `revalidate = 86400`, in the sitemap and footer. The daily outreach task offers it to
writers and creators.

## 2026-11-02 — Black Friday page

`/black-friday` lists today's in-stock US store prices 8–60% under TCGplayer's market price (the same
`deals()` as the homepage and Deal Finder, stores only: eBay and Amazon rows are left out), sealed first, then cards, one row per product. One URL kept
every year so links and rankings carry over; it must be indexed weeks before the day (27 November 2026),
so it ships now. The homepage links it from 1 November to a week after Cyber Monday; the footer and
sitemap always do. Never a "was" price, a countdown, "ends soon" or an invented sale: we only know what a
store asked when we last read it. Dates and the split are pure (`src/lib/black-friday.ts`, tests in
`tests/black-friday.test.ts`). Part of the passive-growth plan (owner, 2026-11-02: no daily Reddit posts).

## 2026-11-02 — Free price widgets

`/embed/card/<slug>` is a live price badge any blog, deck guide or store can put in an `<iframe>`: the cheapest in-stock
store price in the chosen market (`?market=`, US by default; never TCGplayer, eBay, Amazon or a pre-order), else
TCGplayer's market price labelled as such. `/embed` lists the snippet (the iframe plus one plain text link, the only
part search engines credit) and a plain-HTML badge for the stores we compare. The daily outreach offers the widget
instead of asking for a link (owner, 2026-11-02: growth must be passive). The badge is a route handler reading only
`src/lib/data.ts`, noindex, cached a day by its CDN header; a missing slug answers 404 with a 5-minute cache.
RiftCompare has had the same widgets since 2026-09.

## 2026-11-02 — The monitor reports to Empire HQ; only red mails

The owner asked for one Monday email instead of a mail per site (the control tower, approved 2026-11-02). The ops
monitor now writes every result to `ops-status.json`, and its workflow force-pushes it as `status.json`, one orphan
commit, to this repo's public `ops-status` branch (never deployed, `vercel.json`). RiftCompare's ops monitor reads it
every three hours for Empire HQ (riftcompare.com/admin/hq) and the one Monday report, and mails the owner itself if
the file goes quiet for a day (a stopped monitor cannot mail). Only a FAILED check fails the run, which is GitHub's
email to the owner; warnings wait for HQ and Monday. The file carries status and the monitor's own sentences only,
the same as the public Actions log.


## 2026-11-02 — An announced set with written copy gets its pre-order page before any store lists it

`/preorders/<slug>` already built itself for every upcoming set with a sealed product. The gap was the months between
an announcement and the first store listing, when "<set> pre-order" is already searched: Gundam's GD07 Blazing Fist
had copy in `src/content/preorders.ts` but no page. `preorderSets` now takes a `curated` test, and `preorderSetList`
passes "has an entry in `PREORDER_COPY.sets`": such a set has its page while upcoming even with nothing sealed, saying
plainly that no store lists it yet. Promo groups and placeholders have no copy, so they still need a sealed product.
The header strip ("pre-orders are open") still waits for a real listing. Engine change, the same in all four repos.

## 2026-11-02 — Seasonal sale pages

`/boxing-day`, `/january-sales` and `/lunar-new-year` (owner-approved growth plan, 2026-11-02): one URL
each, kept every year like `/black-friday`, built weeks ahead so Google has indexed them before the day.
Dates, the year a page is about (it rolls over a week after the event) and the homepage window are pure
in `src/lib/sale-seasons.ts` (tests in `tests/sale-seasons.test.ts`); Lunar New Year is a published-date
table to 2040 (6 February 2027). The site covers several countries, so no page reads as one country's:
the opening sentence names every market we have stores in, and the page has one section per market,
in that market's own currency, never converted. Each section lists `storeDealsIn(market)`: the cheapest
in-stock store at least 10% (and at most 45%: past that it is likelier a wrong match than a sale) under
the median of three or more stores there, stores only; the US section also keeps the Black Friday
page's under-TCGplayer `deals()`. Never a "was" price, a countdown or an invented sale. The footer and
sitemap always link them; the homepage only from a few weeks before each event to two days after.

## 2026-11-02 — Price alerts through RiftCompare's shared service

The owner chose "Yes, one shared service" for email price alerts on the sister sites. This reverses part of
"No accounts, no database, no email" (2026-10-25): the site still has no accounts, no database and no mail key, but
the card page now has an "Email me when the price drops" form.

- **The form** (`components/PriceAlertForm.tsx`, the same file on every sister site; `PriceAlert.tsx` picks the
  visitor's market) posts `{site, productId, region, email, targetCents}` straight to
  `https://riftcompare.com/api/sister-alerts`. RiftCompare keeps the address (its own Neon project, private tables),
  sends one confirmation email (double opt-in), then checks daily. This site stores nothing and holds no key.
- **The prices** come from this site's own static `/alert-feed.json` (`lib/alert-feed.ts`), built with each deploy
  from the same files the pages read: per product, the lowest in-stock store or TCGplayer offer in each market, in
  that market's currency, never eBay, never converted; plus up to five of the site's own deals (store price under
  TCGplayer market) that another card site's alert email may end with. Served from the CDN (`revalidate` 86400),
  so it costs no function call.
- **Behind `SITE.priceAlerts`** (on for Gundam, Lorcana, YGO and Cyberpunk); the site's `key` must be registered in
  RiftCompare's `lib/sister-alerts/sites.ts`. The privacy page says what the form sends and links to RiftCompare's.
- RiftCompare's `sister-alerts.yml` fails (and its ops monitor reports it) when a site with alerts serves no fresh
  feed, so a broken feed here shows up there.

## Share buttons and shared lists (2026-11-02)

The owner wants word of mouth to drive growth. Every card and sealed page and
the quick view get a Share button (`components/ShareButton.tsx`): the phone's
own share sheet, else the link copied, no pop-up, no reward, no account. The
message names the real price gap in the visitor's market (`priceGap` in
`lib/share.ts`: cheapest and dearest in-stock item price from two different
sellers, never converted). The card page's share image
(`card/[slug]/opengraph-image.tsx`) draws the same gap for the US, the page's
baseline market; it is drawn on first request and kept a day (empty
`generateStaticParams`), so only cards someone shares cost a render.

Best Basket results get "Share this list": `/list?i=<id>*<qty>.<id>…` carries
the list in the URL (nothing stored), and `/list` is one static, noindex shell
that prices it in the visitor's market through `/api/basket`.

Every shared link carries `utm_source=share&utm_medium=<card|sealed|list>`.
The button sends a Vercel `share` event and `ShareArrival` one `share_visit`
event per tab when a shared link brings someone; RiftCompare's growth report
counts both per site. robots.txt allows `/*utm_source=share` (it blocks other
query strings) because X's and Reddit's preview fetchers obey robots.txt.

## Sites that grow each other: the family feed, cluster blocks and short footers (2026-11-02)

Owner, 2026-11-02: "We need each site to help each other grow as a team effort", and the
footer family lists were "a bit convoluted … I'm wondering if it actually helps". Plan:
"Sites that grow each other" in the consolidation doc (https://claude.ai/artifact/QjrWGrfBqH4sKctwdjwptK).

- **Three clusters** (`src/lib/family-network.ts`, the same file in every repo): card games
  (Rift, OP, Dex, MTG, Gundam, Lorcana, YGO, Cyberpunk), hobby (Wargame, Figure, Gunpla on
  Gundam Compare) and tech (Compare Empire, CamCompare). KaeYoung stays out.
- **The family feed.** Each site's own daily data job writes `family-feed.json` (its best real
  deals and pre-orders today, per region) beside the data it already commits, and copies its
  cluster sisters' feeds from raw.githubusercontent.com into `family-cluster.json`. Pages read
  the committed file: no database of another site, no request-time fetch, no new function. A
  feed older than four days, from the wrong site, with a link off its own host or a saving that
  isn't the arithmetic of its two prices is dropped (`validFeed`), so a block shows less, never a guess.
- **One block per page**, on the deals, Black Friday and pre-order pages: one tile per sister with
  its best item in the visitor's region, else the US price in its own currency. Labels never name
  a country. Plain followed links inside a cluster.
- **Footers: one short line.** The sites of our own cluster by name, then one "A Compare Empire
  site" link to https://compareempire.com/network, which lists every site. Why: nothing counts
  footer clicks, footer links get few, and Google gives little weight to sitewide links between
  one owner's look-alike sites (12 sites all cross-linked in every footer is the pattern it can
  read as a link scheme). Cross-traffic should come from the price blocks, which people have a
  reason to click.

## 2026-11-02 — Amazon Associates: following the Operating Agreement's Dos and Don'ts

The owner sent Amazon's own "Operating Agreement: Top Dos and Don'ts" page (2026-11-02: "make sure you
are following these instructions for all amazon affiliates"), and every site was audited against it.
The rules we keep, on every Compare Empire site:

- **Disclosure beside every Amazon link** ("Ad" / "Paid link"), and Amazon's statement "As an Amazon
  Associate I (we) earn from qualifying purchases." in the footer of every page.
- **Amazon's trademark notice** in the footer of every page: "Amazon and the Amazon logo are trademarks
  of Amazon.com, Inc. or its affiliates." No Amazon logo, screenshot, review or Amazon's own colours
  (its orange): the page "Don't use style or color of Amazon site which may cause confusion".
- **Links lead to a specific product** (an ASIN, or a search for that exact product's name), never a
  category or generic search: "All the links or buttons on your site should take customers to specific
  products on Amazon."
- **No Amazon link in a pop-up or layer**: the quick views show none; product pages carry the row.
- **Never Amazon prices in price tracking or alerts** ("Don't track prices or set price alerts"), and no
  Amazon link or trademark in any email, SMS or printed material.
- Every link tagged, rel="sponsored nofollow"; no incentive (cashback, discount) for buying through it.
- Engine: the footer carries the exact statement and trademark line; the quick view API sends no Amazon
  search; the Amazon row's button says "Check price" (not "View deal"); /go answers `no-store`.

## 2026-11-02 — Affiliates: the family's shared EPN campaign and TCGplayer link

Owner, 2026-11-02: Cyberpunk Compare uses the affiliate campaigns we already
have. eBay links carry EPN campaign 5339155912 (every Compare site's, from
RiftCompare's account) and TCGplayer links go through RiftCompare's Impact link
(`src/lib/affiliate.ts`, engine); the `cyberpunk-` prefix in `customid` /
`subId1` splits the earnings. The Impact site-verification meta copied from
YGO Compare is removed (it was YGO's), and the Chrome setup prompt has no
affiliate step. The eBay API keyset stays Cyberpunk's own (2026-11-01); the
affiliate campaign is not an API key.

## 2026-11-02 — Region switcher in the hero, with drawn flags

Owner: "the region switcher must be more prevalent on all sites, on the main home page hero, and have the
flags as well". The homepage hero now has a "Prices for" row of every region (flag + name, code on phones;
`MarketChooser`), the header menu shows the flag and code of the region in use (a native select laid
invisibly over them, so it stays keyboard- and screen-reader-friendly), and the price table's region pills
carry flags.

- **Flags are inline SVG (`src/components/Flag.tsx`), not emoji and not image files.** Windows draws a flag
  emoji as two letters ("US"), and image files would be new requests and hosting. No ids or clip paths, so
  a flag works inside a closed menu and many times on a page. The same file is in every Compare Empire
  repo that has a region switcher; keep the copies identical.
- Wording stays region-neutral: "Prices for", "Choose your region", never one country's spelling or name.

## 2026-11-02 — At most one production build every 12 hours, and no branch but production deploys

**Why.** The owner capped Vercel spend at $5–6 a day across every site. 1 November cost $11.82 (normally
$2–4), and Build CPU was the largest line ($4.26), followed by CDN requests and ISR writes, which every
build multiplies (a deploy empties the page cache, so the next crawl re-renders and re-writes every page).
The `[deploy]` gate itself held; its premise did not: sessions landed 7–14 `[deploy]` commits a day per site
(manual "release now" runs and `[deploy]` in merge subjects), RiftCompare, OP, MTG and DexCompare alike.
Compare Empire's site built on every push to its production branch (84 commits that day) and CamCompare on
every three-hourly price commit, because neither had the gate.

**What.**
- `scripts/vercel-ignore-build.sh` skips a production `[deploy]` commit when the last production
  deployment (`VERCEL_GIT_PREVIOUS_SHA`, set by Vercel in that step) is under 12 hours old; the commit
  rides the next release. `[urgent]` in the SUBJECT overrides it, and only when the owner says a release
  cannot wait. An unset or unreadable last deployment builds (fail open). `tests/deploy-gap.test.ts` pins it,
  and the file is the same in every Compare Empire repo.
- `vercel.json` `git.deploymentEnabled` starts with `"**": false` and enables only the production branch
  (Vercel: when a branch matches several rules, any `true` wins). No preview is built for any branch or pull
  request, `[preview]` included; the older per-branch `false` entries stay for orphan commits' own copies.
- So "push to prod" means land on the production branch; the release reaches visitors within a day.

## 2026-11-02 — 69 stores from the official Cyberpunk TCG store locator

Owner, 2026-11-02: "we need way more stores … 25+ per region, 200+ total". The
official locator (cyberpunktcg.com/stores, 4,392 signed-up stores; its public
`api.netdeck.gg/api/cyberpunk/retailers/stores` search, read from a runner with
our own user agent) gave 2,269 store websites in our markets. `probe-stores.ts`
(now skipping stores already listed) found 113 with a readable Shopify
Cyberpunk collection; every one shows a contact page and a refund policy, none
is on the banned list, and being in the official locator is the "known to
other buyers" sign (TCGEmpire docs/store-vetting.md). A trial import kept only
the 69 whose listings our matcher actually matched; the other 44 held only
Cyberpunk RED RPG, Combat Zone miniatures or merch. Singapore stays at one
store: of the locator's 24 Singapore stores, one has an online shop we can read
and it has no Cyberpunk collection.

## 2026-11-03 — Footers link only card sites to card sites; every other site lists no sisters

The owner asked whether linking every Compare Empire site together helps or is a risk for search and for how the
sites look. Verdict: a sitewide footer link between sites one person owns carries little ranking value (Google
discounts it), and a mesh of unrelated sites (camera, appliance and figure sites in a card site's footer) can read
as a link network and looks odd to a reader. The owner said do it.

- `footerSisters()` in `lib/family-network.ts` (same file in every repo) now returns the other card sites for a card
  site and nothing for any other site. Gundam's Gunpla side no longer pulls WargameCompare and FigureCompare into its
  footer; the engine footer's heading is "Other card games".
- WargameCompare, FigureCompare, CamCompare and Compare Empire show no sister list in their footers, only one
  "A Compare Empire site" link to compareempire.com/network (Compare Empire: its own /network), the one page that
  lists every site. KaeYoung still links none.
- Anchors stay the brand name only, and links stay plain followed links: they are honest links between sites with
  one owner, not paid, so no `sponsored`/`nofollow`.
- Kept: the "Other card games" / hobby / tech price blocks on deals, Black Friday and pre-order pages
  (`clusterSisters`). They sit on a few pages, show real prices a reader of that page may want, and are not sitewide.
## 2026-11-03 — The daily Price Duel: a sharing loop, not another push

**Why.** Every growth lever so far (outreach, posts, hubs, widgets, Bluesky) adds a fixed number of
visitors, so traffic grows in a straight line. The share buttons shipped on 2026-11-02 were tapped 14 times
in their first week across all sites and brought 0 visits: nobody shares a price comparison. People share a
score. A daily puzzle that is the same for everyone (the Wordle loop) gives players something to paste into
Discord, group chats and Reddit every day, and each paste is the invitation for the next player.

**What.**
- `/daily`: ten pairs of cards, tap the one worth more at TCGplayer's US market price (`refCents`, never
  converted, never a store price). Puzzle #1 is 2026-11-03 (`DAILY_EPOCH`, never changed: shared results
  carry the number); a new one at midnight UTC.
- No function, no database, no extra build: the page is ISR (a day, like every tool page) and carries the
  next seven days' puzzles; the client picks today's by UTC date. Cards are chosen by a hash of (day, id), so
  a build that adds or drops a card leaves a day's pairs almost unchanged, and a pair's prices are 1.25 to 8
  times apart, so a day's price moves don't flip an answer. Cards under US$1 or over US$2,000 and token sets
  are left out (`src/lib/daily.ts`, `tests/daily.test.ts`).
- The share text is the number, the score, the emoji grid, the streak and the link with
  `utm_source=share&utm_medium=daily`; it names no price, so it spoils nothing. Progress and the streak live
  in localStorage only. Events: `daily_done { score }` and `share { medium: daily }`, read by RiftCompare's
  growth report like every other share.
- Measure: share taps and share visits with medium `daily` in the weekly growth report. Drop it if it brings
  nothing in four weeks.

## 2026-11-03 — The Price Duel as a widget

**Why.** The growth plan's fourth loop: a widget on a creator's or club's page shows our name to their audience,
so it grows with their traffic. Creators want something that changes daily more than a static price badge.

**What.** `/embed/daily` is a script-free HTML widget: today's puzzle number and first pair (art and names,
prices hidden) and one link to `/daily?utm_source=embed&utm_medium=daily`. A route handler reading the date, so
its only cache is the CDN header, held until midnight UTC (`secondsToUtcMidnight`). It reads the same pool as
`/daily` (`src/lib/daily-data.ts`). The snippet is on `/embed` with the iframe and one plain text link.

## 2026-11-03 — The quick view shows the product's own link

**Why.** Owner: "quickview popup should have a link change as well for all sites, instead of using the same link". The
pop-up kept the list page's URL, so a copied or bookmarked link lost the product, and Back left the page instead of
closing the pop-up.

**What.** Opening a quick view pushes the product page's own existing URL (/card/<slug>) with `history.pushState`
(`src/lib/quick-view-url.ts`, the same file on every site). Back closes it and restores the list's URL, Forward reopens it,
closing it (×, Escape, the backdrop) steps back, so the history never fills with pop-ups. "See price history and details"
only hides the pop-up and navigates to the URL already shown, which Next turns into a replace: Back from the product page
goes to the list. The entry copies Next's own history state (`__NA` and the router tree), so the app router passes the
push through and the page under the pop-up never re-renders.

**SEO.** No new URL exists: the link is the canonical product page, which a reload, a share or a crawler gets in full
server HTML. Never a `?view=` or `#` variant (duplicate URLs, extra CDN copies). Pinned by `tests/quick-view-url.test.ts`.
## 2026-11-03 SEO audit: alt text, homepage title brand, ItemLists (engine)

Bill's network SEO audit (homepages only) found empty `alt` on product photos on every engine site and no brand in
Cyberpunk's title ("Cyberpunk TCG Card Prices — Compare 160 Stores": the long game name pushed " | Cyberpunk Compare" past
60 characters, and `fitTitle` then took the bare title). Every product photo, search thumbnail, ad tile and the logo now
has descriptive `alt` (the name). The homepage title ladder tries every candidate WITH the brand before any without, so
Cyberpunk reads "Cyberpunk TCG Card Prices — 160 Stores | Cyberpunk Compare". The homepage lists its shelf and chase cards
as an ItemList and sealed hubs got one like set pages'. Already in place and kept: Product + AggregateOffer on card,
sealed and kit pages, BreadcrumbList on every deep page, Organization/WebSite/FAQPage on the homepage, llms.txt.
hreflang is deliberately absent: the market is picked in the browser on ONE URL per page, so there are no regional
alternates to declare. `tests/seo-audit.test.ts` pins it.

## 2026-11-03 Sealed hero on the homepage (engine option `homeSealedHero`)

Bill: "if sealed products are driving most of our sales on some of our websites then for those websites we must make it
a big part of the home page and attention grab". The growth report for the week to 2026-11-02 says which: YGO Compare
earned A$39.93, A$38.40 of it from `preorders_pinned` eBay (sealed pre-orders); DexCompare and MTG Compare are
sealed-only and already open on sealed; OP Compare's money came from the card quick view and RiftCompare's from cards
and pre-orders together, so neither changes. On YGO the homepage opened with card ad strips and showed sealed fourth.

`SITE.homeSealedHero` (off by default) puts `components/SealedHero.tsx` straight under a shortened title block (on a
phone the header already has search and market, so the hero's paragraph, market chips, search box and button row are
hidden there): the newest booster box as a spotlight with its photo, cheapest store price, a Buy button through `/go`
(`home_sealed_hero`, `home_sealed_preorder`) and a labelled "Ad" eBay line (`home_sealed_hero_ebay`), then six more
boxes and each set on pre-order with its boxes. It replaces the plain sealed shelf. Built by `lib/sealed-hero.ts` from
the same committed data (a few set shards, no new read on any other page), every market's prices sent and the
visitor's picked in the browser like every price island. Store prices only in their own currency; eBay, Amazon and
TCGplayer are never "the cheapest store". A saving is shown only when real: the cheapest store against the middle
in-stock store of that market (3+ stores, 5–45%), or in the US against TCGplayer's market price (3–45%).
`tests/sealed-hero.test.ts` pins it. On for YGO and Cyberpunk (a sealed-first launch); Gundam and Lorcana have no
affiliate sales yet to say either way, so they keep the shelf. Judge it by `home_sealed_*` tags in the growth report.

## Rate us and "What people say", run by RiftCompare (2026-11-03)

Engine change, in all four repos. The owner wanted RiftCompare's rating pop-up on every site, each site's reviews public, and
every written review approved in RiftCompare's admin; star ratings count at once. The site stores nothing: the corner card
(`components/site-reviews/RateCard.tsx`, in the root layout) posts cross-origin to `https://riftcompare.com/api/site-reviews`
(keyed by `SITE.key`, which must be on RiftCompare's list), and the homepage's "What people say" reads the score and approved
reviews from `https://riftcompare.com/api/site-reviews/<key>` in the browser (public JSON, CDN six hours): no function, no data
read, no build step. The card copies RiftCompare's corner card, not its rating drive: never on arrival, after 4 pages and 3
minutes or on return from a store tab, at most three times 14 days apart, always closable; "Rate us" in the footer opens it.
While no ad script is on the page it says "We don't run banner ads, so if this helped, please leave us a review." (owner, same
day). No email asked for, never review markup. RiftCompare's DECISIONS.md, "Every site's reviews, approved in one queue".

## Amazon is the third pinned row (2026-11-03)

Engine change, in all four repos. The owner wants Amazon on every site "up there with eBay and TCGplayer", as "the third
row out of the three". The sealed product table's Amazon row (a tagged search of the visitor's own Amazon, no price) used to
sit right under the first eBay row, so on a product where eBay led it came before TCGplayer. `PriceTable` now puts it after
the last pinned row (eBay and TCGplayer, the cheaper first), or first when neither is shown. Still sealed only (a single
card's Amazon search finds the wrong thing), still product pages only (no Amazon in the quick view), never ranked, never
the cheapest.
## 2026-11-03 — Engine: several games on one site (`SITE.lines`), "series" numbers, BandaiCompare joins

BandaiCompare (`Specifxx/bandaicompare`, bandaicompare.com) runs this engine for three games at once: Union Arena,
Dragon Ball Super Fusion World and the Digimon Card Game. The engine gained, all off by default: `SITE.lines`
(several TCGplayer categories in one catalogue, each set tagged with its game, a hub per game at `/games/<slug>`,
per-game eBay words and TCGplayer links, ad strips that stay inside a game), `NumberStyle` "series" (Union Arena's
"REZ-1-053" beside the "code" numbers) and `SITE.disclaimer` (a not-affiliated sentence in the footer, /about and
/terms). This site sets none of them, so its pages, slugs and matching are unchanged. BandaiCompare is in the
family registry and in `sisterSites`; the sister-sites test now allows eleven or more. BandaiCompare's
DECISIONS.md has the reasons.

## The engine looks like RiftCompare: left rail, one concise homepage, one small ad pair (2026-11-03)

Engine change, in all four repos and BandaiCompare. The owner: "I kind of don't like the card engine … way too square …
too many ads … the homepage could be sorted much better … way too convoluted, make it much more concise", with
RiftCompare's homepage as the gold standard (minus accounts and Pro). What changed, and why each way:

- **A left navigation rail** (`components/SideNav.tsx`, `lib/nav.ts`) from 1024px up, like RiftCompare's, Dex's and OP's:
  the logo, a feature filter, and every section in three groups (Prices, Free tools, Guides & news). The header keeps the
  search, region and theme and, below lg, the logo and a scrolling row of the main sections. The page keeps
  `--sidenav-w` (15rem) of room (`globals.css`, `tests/sidenav.test.ts`). Every link is server HTML.
- **Rounder** (`tailwind.config.ts`): md 8, lg 12, xl 16, 2xl 20px; pill buttons and chips; cards rounded-2xl. Nothing
  else about the colours changed, so each site's own `src/content/site.css` still rules its look.
- **The homepage in RiftCompare's order**: a centred hero (logo, "<game> Card Prices", the promise, the search, region
  pills, six trending chips, one stat line), then Today's top deals, sealed, the newest set's chase cards, What people say,
  Guides, the FAQ. Gone from the page: the ad strips under the hero, the AdSense slot, the creators card, the Free tools
  grid, pre-orders, movers and set grids (all one click away in the rail). Every URL, title, description, H1 phrase,
  JSON-LD block and FAQ stayed, so nothing indexed moves.
- **Ads only where a visitor is already looking at a product** (owner: "get rid of the ads under the hero … have them
  show up on every card page and quick view open … a smaller section"): the small eBay + TCGplayer pair
  (`CompactCardAds`) under a card page's price and inside the quick view (`/api/quick` now carries six tiles each); the
  full-size strips, the homepage pair, the set-page pair and the site-wide footer pair are deleted. This overrides the
  2026-10-28 plan to measure the strips on 11-10. `/go` tags keep the `-mini` names, so the Monday digest still adds up.
  Never Amazon in the quick view (Amazon's agreement forbids it in a pop-up); nothing here changes that.
- **A living hero** (`components/HeroSparks.tsx`): drifting motes in the site's own colours that part around the pointer,
  a soft light under it, and a burst of sparks on a click or tap. One canvas, aria-hidden, under the content; it stops
  for reduced motion and while the hero is off screen. Sections ease up as they scroll in (`.sd`, `.sd-stagger`):
  scroll-driven CSS view timelines, transform only, never opacity, so no content is hidden from a crawler or a browser
  without them.
- **The creators bubble** (`components/creators/CreatorsBubble.tsx`): a small pill in the hero's corner into `/creators`
  (RiftCompare's), on sites with creators; the big homepage card is gone.

## A card's headline price is what it sells for; empty tools stay off the rail (2026-11-03)

Engine change from BandaiCompare (its DECISIONS.md, same date): `referenceCents` is TCGplayer's market
price only, never its mid or low (a product nobody has sold has only one seller's ask, and a $28,000
ask topped every "most valuable" list there). A product without a market price has no headline price
and ranks nowhere. Deals come from stores only, never an eBay row. Movers, Rising Cards and the monthly
report leave the rail, phone row, footer and tools hub until a week of history exists (`historyOn()`).
`tests/reference-price.test.ts`.

## Zero-data card pages are noindex; a schema price is good until tomorrow (2026-11-04)

From the owner's Gemini SEO research (the 20-action plan, 2026-11-04): a programmatic page with nothing of its
own is what Google's scaled-content and soft-404 rules describe. A card page with no TCGplayer market price AND
no store or eBay listing now carries `noindex, follow` (`src/lib/indexing.ts` `cardIndexable`, used by
`/card/[slug]`): still reachable and still passing links, out of the index. Cards of an upcoming set are kept
(no price because the set is not out; reveal-week searches are theirs), pack inserts stay out as before, and
nothing is deleted or moved (owner, 2026-11-03: narrow, never delete). The sitemap rule (`sitemapMinCardCents`)
is unchanged and stricter, so no sitemap URL is noindex. The card page's `AggregateOffer` also carries
`priceValidUntil` = tomorrow, as RiftCompare's does: prices refresh with the daily import. The rest of the
plan was already in place (Product + AggregateOffer, set hubs with set value, `/methodology`, tiered sitemaps
with lastmod, "Prices checked" times, llms.txt, no sister footers) or declined: EV calculators (no verified
pull rates, and we never invent a number), graded-tier pages (no graded data), footprint "isolation" (one
engine on purpose), /de and /ja editions (not yet). `tests/seo-audit.test.ts`.

## 2026-11-04 — No Product markup without an offer

Search Console (owner, 4 Nov) showed gundamcompare.com with 20 invalid Product
snippets, all "Either offers, review, or aggregateRating should be specified":
cards with a TCGplayer reference price (so indexed) but no in-stock US store
listing, for which the card page emitted a Product with `offers` undefined.
Google treats that as an error, not a thin item. The card page now renders the
Product block only when at least one in-stock US offer backs it (engine change,
synced from Gundam Compare); a card with only a reference price has no Product
markup rather than an invalid one. `tests/seo-audit.test.ts` pins it.

## 2026-11-04 — HBT Collectables is removed and banned: they asked not to be linked

HBT Collectables (hbtcollectables.com, AU) answered the store outreach email by sending it to their lawyers as
"unauthorised linking" under their site's terms. The owner's call: take them off every site, apologise, send them
no more visitors. Here the store leaves `src/content/stores.ts` (so `decodeOffer` drops any row of theirs an older
data commit still holds) and its rows leave `data/public/` (prices, summary counts, meta) and the research
files. Both hosts are on RiftCompare's `data/store-vetting/banned.json`, so the weekly vetting goes red if any
site lists them again. Not a judgement on the store: it does not want the traffic, so we don't send it. The
change rides the next daily data release.

## 2026-11-04 — List your store: stores come to us

The owner stopped cold email outreach ("not really doing anything") and set the aim: be popular enough that stores
ask us, and encourage the ones that do. Every Compare Empire site now has `/list-your-store` (shared
`ListYourStore.tsx` + the `ListStore` form in `ReportForms.tsx`), linked from the footer, `/contact` and the stores
page: what a store gets (free, no contract, never pays to rank), what we need (a readable shop, own currency,
established), and what happens next (checked within a few days, reply through the store's own contact details).
The request is filed as a `suggest-store` report with `issue: "owner"`; RiftCompare's daily reports triage puts
those first and asks for a reply within two days. No email is asked for (the reports branch is public); no pop-up,
no cold email. RiftCompare and OP Compare keep their `/stores/suggest` page (now the owner pitch) and redirect
`/list-your-store` to it.

## 2026-11-05: Amazon's own price on the sealed pages' Amazon row, from the Creators API

The owner's US Associates account was approved today and he asked for Amazon's API prices as price rows on every site.
In this engine (sealed products only; singles keep no Amazon row), two script-side steps and one reader:

- `scripts/amazon-asins.ts` runs in the daily refresh after the import (`refresh-prices.yml`), in every market with its
  own Amazon and our tag (US, UK, CA, AU, DE for the eurozone; Singapore has none). It searches Amazon for each sealed
  product with an in-stock store offer (most stores first, `AMAZON_SEARCH_BUDGET` a market a day) and keeps a result ONLY
  when the store matcher (`lib/import/match.ts` `matchSealed`) lands on that product: the rule that matches the stores
  matches Amazon, a wrong merge being worse than a missing price. ASINs and misses go in `data/amazon/asins-<MARKET>.json`
  (keyed by product id; ASINs may be stored; a miss is retried after 30 days) and ride the data commit;
  `status-<MARKET>.json` says what the last run did, and the ops monitor reads it ("Amazon ASIN finder": informational
  until access, a warning once a market's finder stops running).
- `scripts/fetch-amazon-prices.ts` runs first in every Vercel build, fetches today's prices for those ASINs (`getItems`,
  ten a call, one a second, `AMAZON_BUILD_CALLS` a market, 30 by default) into the git-ignored `data/amazon-live/`, and
  drops a price under 60% or over 160% of the product's in-stock store median. Prices are never committed: Amazon's
  licence lets a price be kept 24 hours and shown with its time.
- `lib/amazon-live.ts` `amazonCells` upgrades the card page's per-market Amazon searches to the item's own tagged page
  and, while under 24 hours old, its price; `PriceTable` shows it in the Amazon row (still third, under eBay and
  TCGplayer) with "as of <time> <market clock>" and the licence's disclaimer, and the browser hides the price after 24
  hours (`AmazonPrice.tsx`) because the page sits in the CDN for hours. The row stays an ad outside the store order:
  never ranked, never the cheapest, never in deals, movers, alerts, history, the feed, metadata or the quick view
  (`tests/amazon-api.test.ts` pins the reader to the card page and the client to the scripts). Both files are traced into
  the functions (`next.config.js`).

One credential serves every store: `AMAZON_CREATORS_AU_CLIENT_ID` / `_CLIENT_SECRET` / `_VERSION` as GitHub secrets and
Vercel Production variables (the same values on every site; `AMAZON_CREATORS_<MARKET>_*` would override for one store).
Access is per marketplace and opens by itself once that store's account has qualifying sales (about 10 in 30 days); a
refused store is skipped, so the feature costs nothing until then and switches on without a code change. Engine code, landed from
Lorcana Compare the same day.

## 2026-11-06 — Awin: a store that accepts the family pays from the next build, with no step by hand (engine)

**Decision (owner: "check if we are making the most of Awin, and if it's not there, just do it"):** the family's Awin
account (Compare Empire, publisher 3144410) is read each morning by Compare Empire's `scripts/awin-sync.ts`, which
publishes the programmes that accepted us, with their tracked domains, in its public `data/awin/programmes.json`. Each
engine site copies it in its build (`scripts/fetch-awin.ts` → `src/lib/awin-programmes.json`; the committed copy is an
empty list). The `/go` redirect's `tagged()` sends a link to a joined advertiser's own domain through its Awin deep link
(`clickref=<site>-<sub>`); every other store keeps its utm-tagged link. Order and prices never change.

## 2026-11-06 — Store thumbs up and down, one tally shared by every site

**Decision (owner: "a little mini area where you can rate a shop … thumbs up a store or thumbs down a store … across all
the sites you can now see that these stores are trusted"):** every store row carries two tiny thumbs beside the store's
name (`src/components/StoreVote.tsx`, the same file on every Compare Empire site), with counts once a store has votes and
a green "Trusted" mark from 3 thumbs up and 80% of the votes. RiftCompare keeps the votes and serves one public tally
(`riftcompare.com/api/store-votes`, CDN six hours), keyed by the store's host without "www.", so a shop listed on several
sites shares its thumbs; this site stores nothing and fetches the tally in the browser only (no function, no build
step). One vote per browser per store, a few per network, marketplaces (eBay, Amazon, TCGplayer…) get none. Votes never
order prices, hide a store or decide the cheapest. RiftCompare's DECISIONS.md, 2026-11-06, has the rules; change the
component there first and copy it.
## 2026-11-06 — Side rails: eBay left, TCGplayer right, the column a little thinner from 1280px (engine)

**Decision (owner: "I really like what the Dex Compare and MTG Compare engine have, where the actual site is a little
thinner and then you have the two ad banners, one for eBay, one for TCGplayer, on the sides … make sure that everything
else fits and is aligned"):** from 1280px (every regular 16:9 and 16:10 screen) the page column (`max-w-7xl`: the
header's contents, the pre-order strip, `main` and the footer) narrows to `min(80rem, 100% - 320px)` (`globals.css`, "The
side rails"), and `components/SideAds.tsx` fixes a 136px rail 12px outside each side of it, under the header to the
window's foot: real cards and sealed with today's eBay Buy It Now price in the visitor's market down the left (beside the
navigation rail; eBay US where a market has under four tiles), TCGplayer's market price down the right. Ten tiles each,
newest sets' leading products first (`cardAds({ limit: 10 })`, the card ad pair's own selection), scrolling inside the
rail. As the card ad pair, this overrides the 2026-11-03 "only the small pair" ad rule for wide screens only.

- Browser only. The rails mount after hydration, only while the window is 1280px+ and tall enough for one whole tile,
  and only then ask `/api/rails` (CDN-held six hours). Nothing is in the server HTML: no SEO change; CLS 0 because the
  room is CSS and a fixed element takes none. URLs, titles, metadata, h1/h2 and text are unchanged.
- Realigned for the thinner column: the homepage hero band fills the column (rounded) instead of bleeding to the window,
  so nothing runs under a rail; product and kit tile grids show five across from 1280px and six again from 1440px
  (`.tile-grid`). Below 1280px nothing changes.
- Every link is sponsored, through `/go` with its own tag (`side-ebay-rail`, `side-tcg-rail`, `-all`), labelled "Ad".
  `tests/side-ads.test.ts`.

## 2026-11-06 — Buy links open the store's checkout

**Decision (owner: "for all the sites that we can, send them directly to the checkout page, with the item in the
basket"):** an in-stock Shopify store row opens that store's checkout with the priced item in the cart, through
Shopify's cart permalink (`/cart/<variant id>:1`), as RiftCompare (#340) and OP Compare (#99) do. The engine's Shopify
reader has always stored `?variant=<id>` on every offer URL, so no import change is needed: `goHref` adds `c=1` to an
in-stock store row's `/go` link whose URL names a variant, and `/go` → `tagged(…, { checkout: true })` returns the cart
link with the usual referral tags plus `utm_content=checkout`. Awin stores keep their tracked product link (Awin is
asked first); eBay, TCGplayer, Amazon, sold-out rows and non-Shopify stores keep product pages. `buy_click` carries
`link_type`. `lib/checkout-link.ts`, `tests/checkout-link.test.ts`. Engine change: same in all three repos. Revert by
dropping the `c` flag in `goHref`.

## 2026-11-06 — The phone dock: the side rails' ads on screens too narrow for them

Owner: "how can we have those [eBay and TCGplayer side rail ads] on mobile phone … like I have a Z Fold 7 … but also iPhones.
How do we get those ads to show on phones in the best way that doesn't interrupt user experience, but will also potentially
get a couple of clicks."

**Pattern:** below the rails' width, one bar along the foot of the screen (`AdDock.tsx`, fed by the rails' own tiles in
`SideAds.tsx`), the phone buy bar's size and rules: 64px plus the safe area, slides on transform only (CLS 0), never on the
first screen (only after 60% of a screen is scrolled), hidden while any other ad unit, the footer, a dialog, the menu or the
keyboard is in view, never on a page with the buy bar (product pages keep their own units), ✕ for the visit. On a phone it
shows one tile at a time with a View button, eBay and TCGplayer taking turns: the next tile peeks at the edge and swipes, and
each time the dock comes back it shows the next one (nothing animates on its own). From 640px (tablets) both sides at once.
Nothing is in the server HTML and nothing is requested until the visitor scrolls a third of a screen: no SEO change.
Placements `listings-dock` / `tcgplayer-strip-dock` (or the site's equivalents) so its clicks can be read on their own.

**Why this pattern (viewport simulation, Playwright, a local build):** Galaxy Z Fold cover screen (411×960, ~21:9), iPhone SE,
iPhone 16 (393×852), iPhone 16 Pro Max (440×956), iPad (820×1180); home, browse, a guide and a product page, stopping every
half screen. Without the dock an ad unit was in view at 8–20% of stops; with it 75–90% on the home page and guides, ~70% on
browse, 0% on product pages (by design). Never two units in a phone screen because of the dock, layout shift unchanged, the
bar is 7% of the Fold cover screen and 10% of an iPhone SE (Better Ads' "large sticky ad" line is 30%). Rejected: an extra
in-flow strip (the pages already have one unit per screen at most and in-flow ads are what the visitor already scrolls past),
a corner chip that opens a sheet (an overlay, and a tap before any product shows), a ticker under the header (covers the top
of the page, where searchers land). Split halves (eBay | TCGplayer) were tried on phones first: at 375px each title was cut to
a word, so phones show one at a time.

**Measure:** the dock's placements against the strips' in the ~11-10 / ~11-17 checks. If pages per visit drop on phones,
raise DOCK_ARM or drop the dock from that site first.

## 2026-11-06 — A cart list on every site

**Decision (owner: "I really like the cart feature … all of our websites"; built on RiftCompare first, TCGEmpire
#346):** every store price row gets an "Add to cart" button, and the header a cart with its count on every width.
`/cart` (static, noindexed, out of the sitemap) groups the lines by store with ONE "Check out at <store>" button per
store: Shopify's cart permalink `/cart/<variant>:<qty>,…`, which fills that store's cart and opens its checkout. The
list lives in the visitor's browser only (`localStorage` `ce_cart_v1`): no account, no database, no function. The page
re-checks each line's price and stock from the store's own `/products/<handle>.js` in the browser (Shopify serves it
with CORS open) and leaves a sold-out line out. A line is cartable only when the row's own buy link already is a cart
permalink (the single-click checkout links), so Awin and partner stores, and rows whose variant we don't know, stay
"manual" lines on their own tracked links; eBay, Amazon, TCGplayer and Cardmarket are never lines. Shared files, the
same in every site (port fixes by hand): `src/lib/cart-list.ts`, `src/components/cart/*` (`cart-config.ts` is the
one per-site file; styles imported once from the root layout), `tests/cart-list.test.ts`.

## 2026-11-06 — eBay and Amazon rows are full price rows, on top, outlined

**Decision (owner: "eBay prices and Amazon prices should function exactly like a normal store price row. So you can also
add to cart … if it's in stock … it just sits on the very top. And it has a different colored outline"):** the eBay row
is always the first row, with a green outline, and Amazon the second, with an amber one. Both carry everything a store
row has: the stock line, the store thumbs (one tally per eBay / Amazon domain, `ebay.com.au`, `amazon.com`…) and the
cart button. They are "manual" cart lines on their own tagged links (`src/lib/cart-list.ts`), never a Shopify checkout;
an Amazon line's price is dropped from the visitor's list after 24 hours (Amazon's licence), and the cart then says to
see today's price on Amazon. With no Amazon price the row reads "Also check on Amazon", a tagged link. Unchanged: neither
is counted as a store, "Best price", a deal, an alert price or the reference price; TCGplayer and Cardmarket stay
references (no thumbs, no cart line); no Amazon link in a pop-up.
On this engine (Lorcana, Cyberpunk, Bandai) TCGplayer, when pinned, now sits under Amazon: `pinnedOrder` no longer puts
a cheaper TCGplayer row above eBay (it did from 2026-10-27).


## 2026-11-06: one price story on a product page (shopper review)

A shopper review of Cyberpunk Compare found a box page that disagreed with itself. Engine fixes, in all three sites:
the card page's summary sentence names the cheapest in-stock **US** listing (it sorted every currency by its number
and printed "£93.99" on a US page); a lone in-stock listing is tagged "Only listing", never "Best price" (one $1,200
TCGplayer row on an $800 card); a list tile's price is labelled "market" (it is TCGplayer's market price, per the
reference-price rule, while the homepage shelf shows the cheapest store); and the homepage sealed shelf says
"Pre-order at <store>" when its cheapest store is a pre-order of a product already out ($107.95 at Flipside on the
home page, absent from the box page's in-stock table).

## 2026-11-06: The quick view carries the tagged Amazon link (owner)

Since 2026-11-02 the quick view showed no Amazon link (or, on KaeYoung and ScentCompare, an "Amazon" row that opened our
own product page), read as Amazon's ban on links in pop-ups. The owner noticed the quick view sends nobody to Amazon and
chose (2026-11-06) to put the product page's own tagged Amazon link there. Amazon's Participation Requirements, item
(o): "You will not post or serve any Special Links … within any pop-up or pop-under windows, transitional page ads, or
layer ads, except for pop-up windows in conjunction with your Site promoting Products closely associated with the
materials on your Site." A quick view the visitor opens for one product, showing that same product, fits the exception;
the owner accepted the remaining risk. The quick view shows the link only (the item's own page where the ASIN is known,
else the tagged search), never Amazon's price: that stays on the product page under the 24-hour licence. Uninvited
overlays (a phone ad dock, a corner card, an exit pop-up) still never carry Amazon, and an Amazon page is never framed
(item (n)).

## 2026-11-07 — The low-traction cull: cheap cards leave the catalogue, culled URLs 301 to their set

Owner, 2026-11-07: apply Compare Empire's focus cull ("less is more") to every site; cut products with no
traction to lower costs and keep only what people want. Search Console (56 days, exported daily to this
repo's `demand` branch by RiftCompare's sister-demand job) shows card pages under $1 get almost no
impressions and no clicks: nobody compares store prices for a bulk common, and thousands of near-empty
pages are what keep a new domain "Discovered – not indexed".

- `SITE.catalogMinCardCents` (the floor that already existed for BandaiCompare) is now set on every engine
  site: Lorcana $1 (≈3,990 → 1,840 products), Cyberpunk $1 (nothing yet: every set is under 120 days old),
  BandaiCompare $5, up from $1 (≈9,990 → 6,370). Sealed always stays; sets released in the last 120 days
  or upcoming stay whole.
- A card page with a click or 10+ impressions in Search Console stays whatever its price
  (`lib/import/demand.ts`, read from the `demand` branch at import; no branch means the floor alone).
- The import writes `data/public/culled.json` (card slug → set slug); `/card/<culled slug>` 301s to the set
  (`lib/culled.ts`). A card that climbs back over the floor gets its page back at the same URL.
- Price history keeps every card, so a returning card keeps its chart.

(item (n)).

## 2026-11-07 — Meta descriptions fit 120–160 characters

The owner's Search Console and Bing audit (2026-11-07) flagged Lorcana Compare's (the shared engine's) meta descriptions as too short. Every
page's description now passes through `fitDescription` (`src/lib/seo-title.ts`): a description under 120 characters
gains true site-wide sentences it does not already say (store count with TCGplayer and eBay, daily prices in your
currency, cheapest in stock first, free with no account, the site's name), and one over 160 ends at its last full
sentence inside 160, else at a word with an ellipsis. It never adds a fact about the page itself. Titles, URLs and
headings are unchanged. `tests/meta-description.test.ts` pins the window and fails a page whose metadata sets a
description without it. Engine change, so Cyberpunk Compare and BandaiCompare get it byte for byte.
## 2026-11-07 — Black Friday strip and Cyber Monday page (owner: "capture all of the Black Friday SEO")

Black Friday is 27 November 2026 and Cyber Monday 30 November. Three additions, every Compare site:

- **`/cyber-monday`**, its own URL for its own searches ("<game> cyber monday deals"), kept every year like
  `/black-friday`, listing the same real store deals. In the sitemap and footer; the two pages link each other.
- **The holiday strip**: one line under the header on every page, in the server HTML, linking `/black-friday`
  from 1 November to the Saturday after it, then `/cyber-monday` to the day after Cyber Monday, then nothing
  (`saleStrip` in `lib/black-friday.ts`, tested). The same link leads the nav while it shows. A link, never a
  pop-up (pop-up policy: no uninvited interruption on a visit's first page), never a countdown or "ends soon".
- **More on both pages, nothing taken away**: the URL, title and h1 of `/black-friday` are unchanged; below the
  existing rows come each other market's own store deals (its currency, never converted) and four visible
  questions (the dates, whether stores have sales, shipping, how often it updates). No FAQ rich-result markup:
  Google shows those only for government and health sites since 2023, so the text is what ranks.

## 2026-11-07: A case listing must be the case (engine)

An eBay seller wrote to MTG Compare that a 120-pack sleeved case was a six-box case's "best price, 26% below the median"
(mtgcompare #94). The engine audit found the same shape here: an acrylic case for one box, a "Sealed W/ Case" box, a
"Half Case (6 boxes)", an "Open case of 4 … Illumineers Trove" and 48 sleeved packs, each filed as a Booster Box Case.
`wrongCase` (`lib/import/ebay.ts`, inside `listingMatches`, so the next import also purges stored offers without a call)
refuses on any case product: an item in or with a case, a half or open case, sleeved packs unless the product is
sleeved, a case of another product type, and, where `SITE.caseUnits` / `SITE.casePacks` give the count (Lorcana 4 boxes
/ 96 packs, Cyberpunk 6, Bandai Union Arena 16, Fusion World and Digimon 12: the counts sellers and stores state), a
title whose stated counts are none of it. Only stated counts are read; no count configured means no opinion. The
eBay price never sets a deal or the headline price here (TCGplayer market does), so no outlier guard was needed.

## Black Friday indexing push (2026-11-07)

Owner: get every Black Friday page indexed. The sale pages (`/black-friday`, `/cyber-monday` and the other seasonal
pages) were in the sitemap but not in the daily IndexNow list, which sends only the hubs it names: they are named now.
A blog post, `<game>-black-friday-2026`, lists the newest sets' sealed product with today's prices (`{{sealed:SETID}}`
tokens, so the "prices to beat" stay live) and five checks for a real deal, and links to both pages; the pages link
back to every post whose title or keywords say Black Friday or Cyber Monday (`postsAbout`). No FAQ schema, no
countdown, no "was" price.

## 2026-11-08 — One Our sites page instead of footer cross-links

From the owner's Search Console audit of DexCompare: its only links from other sites were ~9,000 site-wide footer
links from our own sites, all to its home page, with the brand or a keyword as the anchor. They pass no authority,
and a network of same-owner sites linking each other from every page is the pattern Google's link-spam policy warns
about. CamCompare indexes well with more of them, so they are not what holds a site back, but they buy nothing.
DexCompare's footer went first (CompareEmpire #153); every other site now does the same: the footer links one
internal page, `/our-sites`, and that page links each other family site once, by its plain name, from
`FAMILY_SITES` (`lib/family-network.ts`, unchanged; `footerSisters` stays for the shared test). Every other footer
link, page URL and title is unchanged. Cross-traffic still comes from the price blocks on the deals and pre-order pages.

## 2026-11-08 — Engine: the store focus option (off here)

BandaiCompare's cull (bandaicompare DECISIONS.md, same date) added `SITE.catalogFocus` (`lib/import/focus.ts`): after
the store pass, keep products the stores sell, chase cards, new sealed and search demand. It is off on this site (no
`catalogFocus` in `site.config.ts`), so nothing here changes; the synced set page now 301s a released set with no
products to its game hub or `/sets` (none today).

## 2026-11-08 — Christmas is one quiet line, not a costume

Owner: "some of the christmas themes on our websites are a bit too much - the theme must match the domain". The
2026-11-01 Christmas look (falling snow, a strand of lights, trees, presents, candy canes, stockings, a Santa hat on the
logo, candy-cane stripes and seasonal palette swaps) is gone, with its art in `public/xmas/`. The season keeps at most ONE
touch, drawn in the site's own colours: the gifts line in the hero (`ChristmasGifts`, `.xmas-pill`), a plain pill that inherits the hero's text colour, with no gift icon or red glow. (wording still `SITE.christmas`). It still starts and ends by itself (`lib/season.ts`, 1 November to
Boxing Day), and the tests pin that nothing else comes back. Black Friday and Cyber Monday (strip, pages, nav) are
unchanged. The same rule went to every sister site: the site's own identity first.

## 2026-11-08 — The card share image is text only (Vercel cost cap)

Vercel's billing (owner's team, 2026-11-08) showed ISR writes as the biggest line on the team after Compare Empire's
CPU, and Observability put ~90% of this engine family's ISR write units on one route: `/card/[slug]/opengraph-image`.
Each image carried the card's art and came out at ~580 KB, and Vercel bills every cached copy by the 8 KB write unit
(~72 units per image, written again each day and after every deploy as crawlers fetch `og:image`). The image keeps
everything that makes it worth sharing (name, set and number, the US price gap or TCGplayer market) and drops the art:
flat colour and text render at ~49 KB, about a twelfth. `tests/share.test.ts` fails if `<img>` or `imageAt` comes back.
The page itself still shows the art; only the link thumbnail lost it.

## 2026-11-08 — The alert form asks, unticked, for a weekly price drops email

Owner, on the 2026-11-08 competitor scan: "implement all of this" (gap #5, a weekly email of the biggest price drops).
The shared `PriceAlertForm.tsx` (byte-identical on every sister site) gains one UNTICKED box, "Also email me this site's
biggest price drops once a week", sent as `weekly` beside the alert. RiftCompare's alert service does the rest
(TCGEmpire DECISIONS.md, "A weekly biggest-drops email for the sister sites"): it rides the same double opt-in, builds
one edition a week from this site's own `/alert-feed.json`, links only to this site's pages (no eBay or Amazon), and
every email has a one-click stop. This site still stores no address and holds no mail key, and nothing new pops up.

## 2026-11-08 — Store badges, free price data and My collection (competitor scan)

The owner approved the competitor scan's ideas (Collectr and PriceCharting keep people coming back with "what is my
collection worth"; Scryfall grew on free data credited with a link; price sites earn links from the stores they list).
- **Store badge.** `/list-your-store` ends with "Already listed? Add our badge": the site's plain-HTML "prices compared on"
  badge (an ordinary link: no iframe, script, image or tracking) and its code to copy. `ListYourStore.tsx` takes it as the
  optional `badge` prop and stays the same file in every site. Stores see it when they come to us; nobody is emailed about it
  (cold outreach stays stopped).
- **Free price data.** `/prices.json` (`lib/price-api.ts`): every product's cheapest in-stock price per market, in that
  market's currency, with an absolute link to its comparison; never eBay, never converted. Free for any use with a visible
  link back (the licence and an attribution snippet are in the file and on the widgets page). Built from the same numbers as
  `/alert-feed.json` and served as a static file: no function runs for it and only a release changes it. Open CORS.
- **My collection.** "I own this" on the card page (`VaultOwn`, in the visitor's market like the rest of the page) (`components/vault`, `lib/vault.ts`, the same files in every site)
  keeps a list in the browser only (`ce_vault_v1`: no account, no database, nothing sent to us). `/collection` (a static,
  noindex shell) values it from `/prices.json` in the market each item was added in, one total per market (never converted):
  worth today, the change since the items were added, the change since the last look (one total per market and day in
  `ce_vault_days_v1`), and a share line with the real totals (`utm_medium=collection`). Values are the price to buy it again
  at a store, and the page says so. Linked from the footer.

## 2026-11-08 — "Is this a good price?": paste a store link

Owner, 2026-11-08 (the competitor scan's gap #7, "implement all of this"), ported from MTG Compare (mtgcompare #106): a visitor
pastes a store's product link at `/tools/is-this-a-good-price` (`components/LinkChecker.tsx`, `lib/link-check.ts`)
and sees whether it is a good price.

- The browser asks `/api/check/<host>` for that store's listings: our own stored rows, only for a store in `SITE.stores`
  (anything else is a 404), force-dynamic and kept by the CDN for a day, never ISR, built from the committed price files (every shard read once per instance). It never fetches the pasted
  page. Each listed product comes with its cheapest and median in-stock STORE price in the store's market (eBay and TCGplayer never count).
- A link is keyed by host and path (`linkPath`: a Shopify product is `/products/<handle>` from any collection or market prefix); two
  products under one path need the `?variant=` to tell them apart, or there is no answer (a wrong product is worse than none).
- Verdict (`priceVerdict`): within 1% of the cheapest in stock is the best price; under the median fair; within 3% of it typical;
  above it "you can pay less", with the saving. A listing that was out of stock says so instead. eBay, Amazon, marketplaces, stores
  we don't read and unmatched pages fall back to a search from the link's words, each linking to its price table.
- Pasting a link into the header search opens the checker (`#link=` in the fragment, so the CDN keeps one copy of the page).


## 2026-11-08 — Foreign products found by their handle, and a title naming another set's code

Gundam Compare had a store's Japanese Stardust Trails box ("...-gd06-jpn", S$70) on the English box's page:
`isForeign` knew "jp" and "japanese" but not "JPN", and many stores say the language only in the URL handle. The same
matcher runs here, so the fix is ported (Gundam Compare DECISIONS.md, 2026-11-08).

- `isForeign` (`lib/import/match.ts`) also refuses JPN, JAP, CHN, KOR, Thai, Indonesian, "(kr)" and Japanese, Chinese or
  Korean script; the importer checks the listing's URL handle for the same words (`handleOf`). The handle is read for the
  language only, never the set: stores duplicate a listing and retitle it, leaving the old set in the handle.
- A sealed title that names a release code (letters + two digits the catalogue knows: "[GD05]", "FB-10", "MP23") must
  name the product's own set, or a set whose name the product's set carries. A store's typo loses a row rather than a
  guess putting it on the wrong page.
- Replaying the stored rows: one Chinese listing ("...-副本") stops matching on Cyberpunk Compare; nothing changes on Lorcana Compare.

## 2026-11-09 — TokyoToys (UK) added; read through its `all-tcg` collection

Bill asked for TokyoToys (tokyotoys.com, Shopify, GBP, Birmingham head office, UK mainland delivery only, Royal Mail / DPD).
Vetted by hand: not on the family ban list; "TokyoToys UK Ltd" with four physical shops, phone, address, refund policy
(trading card sales are final, which is its right). It lists two Cyberpunk TCG products, the Welcome to Night City Retail
Booster Box (24, £120) and Booster Pack (£5), no starter decks.

- It has no Cyberpunk collection and the tag URL 404s, so the store is read through `all-tcg`. That collection's
  products.json returns only its newest 100 products and no second page, so the two items can fall out of it when the store
  adds a hundred newer TCG products; the price then disappears rather than going stale. Recheck if the row vanishes.
- Stock is real: the variants carry `inventory_management: shopify`, the page says "30 in stock" and `og:availability` is
  `instock`; the importer's `available` flag is what shows. Titles carry a "RELEASE 30th OCT 2026:" prefix and still match
  the Retail products (`tests/set-editions.test.ts`).
- No store logos exist on this site (stores are shown by name), so none was added.
- Not a fit for BandaiCompare: its Digimon, Dragon Ball and Union Arena searches return no sealed product. It does carry
  Gundam, Riftbound, MTG, Yu-Gi-Oh!, Lorcana and One Piece sealed, so those sites are candidates.
- Awin / Impact: nothing found that lists it; if it is an Awin programme we have joined, `awin.ts` tags it automatically.


## 2026-11-09 — Navigation by the game's own dimensions (owner: "navigation is very, very important")

Same engine change as Lorcana Compare (see its DECISIONS.md, 2026-11-09): one list from the hubs that exist (`lib/shop-nav.ts`)
feeds the header dropdowns, the rail's "Shop by colour / card type" groups and a phone menu. Cyberpunk's own dimensions come from
`SITE.cardHubs` (colour, card type) plus rarity, sets (Beta and Retail sets are separate entries) and sealed type. No new page.

## 2026-11-10: Three posts for the questions Search Console shows we nearly answer (CYB-1)

The blog brings 17 of 21 Google clicks. The 90-day query report (TCGEmpire `gsc-queries`, which now lists every question and "vs"
query) showed three clusters without a post of their own: the card list and card prices ("cyberpunk tcg cards list", "all
cards", "price guide"), the Legends ("all legends", "johnny silverhand card price") and pack counts ("how many packs in a
cyberpunk booster box", "pull rates"). One post each: `card-list.ts`, `legends.ts`, `packs-in-a-box.ts`. Every number is this
site's catalogue or TCGplayer's market price on 10 November 2026, dated in the copy; pack counts and MSRP are WeirdCo's (GAMA
Expo 2026, as the earlier posts). No pull rates and no box-topper ratio: WeirdCo has not published them. Content only, so no
engine sync.
## 2026-11-10: catalogue pages are one CDN copy per URL, never ISR (site review X5)

The site review (`/mnt/project-files/strategy/site-review-2026-11-10.html`) asked for hosting under A$3 a week. Card, kit,
set, sealed-type, rarity, facet, game, grade and pre-order release pages were ISR (`revalidate` + an empty
`generateStaticParams`): every first visit after a release was a render AND an ISR write, and ISR writes were OP Compare's
largest bill line until it moved to its CDN pattern (2026-10-17).

- Those ten routes are `export const dynamic = "force-dynamic"` and listed in `next.config.js` `CDN_PAGES`, which sends
  `Vercel-CDN-Cache-Control: public, s-maxage=86400, stale-while-revalidate=86400`: one cached copy per URL at the edge, no
  ISR write. Nothing in them reads a cookie, header or the session, so the copy is the same for every visitor.
- The hub pages keep their `revalidate` (prerendered, few URLs). `tests/vercel-cost.test.ts` pins the list and that no page
  revalidates under six hours.
- Engine change: identical in Lorcana and Cyberpunk Compare (only the changed files were copied, because Cyberpunk's
  `tests/set-editions.test.ts` already carried a TokyoToys case Lorcana lacks).

## 2026-11-10: eBay budget 2,500 to 600; the keyset now carries MotorCompare too (owner)

The eBay review (`/mnt/project-files/strategy/ebay-api-distribution-2026-11-10.html`) measured this keyset at 1,124 of its
5,000 calls a day: this site 360 (393 product and market pairs in all), BandaiCompare 764 since it went sealed only. eBay's
own counter showed 4,240 calls left 38 minutes before the daily reset. MotorCompare, held at 600 on Compare Empire's full
keyset with 10,957 of 12,141 products never searched, moves here. The owner approved the split: MotorCompare 3,300,
BandaiCompare 1,000, Cyberpunk Compare 600 (4,900, 100 spare). `SITE.ebay.dailyBudget` is site config, not engine, so there
is nothing to sync. Raise it again only with the owner, and only by taking the same amount from one of the other two.

## 2026-11-10: Canada becomes an eBay market (`SITE.ebay.marketShares`)

**Why.** The 30 days to 11 Nov (`/mnt/project-files/strategy/ebay-site-region-split-2026-11-10.html`): 86 Canadian
visitors and no Canadian eBay search, so a Canadian visitor's eBay row was empty. The catalogue has about 120 eligible
products and each of the US, UK and Australia searched all 120 a day (360 calls). Bill approved the recommended region
split the same day. Also needed for the new 600 cap (2026-11-10): with the old fixed shares, 0.125 of 600 is 75, which
would have stopped the UK and Australia covering every product.

**What.** The engine option `SITE.ebay.marketShares` (Lorcana Compare's entry of the same day has the mechanism; the
code is identical). Cyberpunk sets US 0.4, UK, AU and CA 0.2 each: 240 US slots for its 120 products and 120 for each
other market. A dry run on today's catalogue and state plans US 120 / UK 120 / AU 120 / CA 120 = 480 of 600 for the next
two runs (on a 300-call day: US 120, then 60 each). The site cap, and the keyset shared with BandaiCompare (1,000) and
MotorCompare (3,300), are unchanged. Canada uses `EBAY_CA`: Canadian sellers, CAD, stated postage.

## 2026-11-11: Fetch TCG marketplace row on card pages, Australia only

**Why.** Fetch TCG (an Australian marketplace) sent a partner feed (Bill, 2026-11-11). Its terms: show its prices with a
link back; never resell or pass the feed on; never use it to train or build a pricing model.

**What.** `scripts/fetch-fetchtcg.ts` runs in the build (after the other fetch steps, failure ignored) and writes this game's
slim rows to the git-ignored `data/fetch-live/au.json`; the feed is never committed (`data/` is public). `src/lib/fetchtcg.ts`
matches a card only on set, collector number and character name, exactly one set hit or nothing. The Australian card page
shows a labelled "Fetch TCG · Marketplace" row (violet outline) after eBay and Amazon, with Fetch's own link as sent. It is
never a store, never "cheapest", a deal, an alert, history or JSON-LD. `FETCH_TCG_API_KEY` is a GitHub secret and Vercel
Production variable only. The ops monitor warns (never fails) if the row is missing.

## 2026-11-12: the front page features the pricier items (owner)

**Ask.** Bill: promote the more expensive items, so a sale earns more commission; the cheap ones should not be advertised on the
front page. For the TCG sites that means sealed: booster boxes and the like.

**What.** `SITE.featureMinCents` = 4000 ($40). The home page's sealed shelf (`featuredSealed`), today's top deals (`deals()`: the
reference price must clear it, not just 500), the pre-order boxes in the shelf's tabs carry only products at or
above it (TCGplayer market; `worthFeaturing` in `lib/data.ts`). Cheaper products keep their page, their set and hub listings, search,
alerts and the sitemap; only the front page's selection changed, so URLs, titles, metadata and JSON-LD structure are as before.
Starter Deck Display joins the shelf's fill types. A pre-order with no TCGplayer price yet is still shown. Store rows within a
product are still sorted by price, never by commission; the reference price is TCGplayer's market and eBay is never a deal.


**Why this floor.** From the day's data (TCGplayer market, sealed): booster boxes $104 and $311; starter decks about $27; packs $7 to $13. The floor keeps the real
earners and drops packs and the cheapest decks. Revisit with the click-to-sale numbers (which placements earn) in the Monday report.


## 2026-11-12: a tasteful festive layer on the Christmas season (owner)

Bill asked on 2026-11-08 to strip the over-the-top Christmas theme ("the theme must match the domain"), and on 2026-11-12 asked for it to be
more festive again. We chose tasteful accents, not a return of the costume.

**What.** Behind the existing season window (`data-season="christmas"`, 1 November to Boxing Day, the visitor's date, `?season=` preview) and
ONE off switch, `CHRISTMAS_FESTIVE_LAYER` in `src/lib/season.ts` (it sets `data-festive` on `<html>` and gates the card's markup): (1) a one-line
"Christmas gift guide" card on the home page, an inline SVG gift in `currentColor`, linking the existing `/black-friday` page (the site has no gift guide), in the site's own surface and
text colours with a cranberry 3px left border and a pine icon; it is a link in the server HTML, not a heading, so every title, meta, h1 and h2 is
unchanged; (2) a 3px two-tone hairline (cranberry then pine, flat, no stripes) at the very top of the page, drawn by `body::before` from CSS
alone, with lighter tones in the dark theme for contrast; (3) the same two colour tokens (`--xmas-red`, `--xmas-pine`) on the gifts pill's border and the
Black Friday strip's bottom border, no new elements. No new page was made.

**Still gone, and pinned.** No snow, lights, Santa hats, candy-cane stripes, palette swap, sparkles, animation, image, webfont, extra request,
pop-up, floating rail or layout shift; no client JavaScript. The test pins both the new pieces and the absence of `@keyframes`, snow, flake,
canvas and repeating gradients in the Christmas CSS.

**Taking it off.** Set `CHRISTMAS_FESTIVE_LAYER = false` after New Year, or let the window end on 26 December: the card, the hairline and the
accents all go together. Without the layer the quiet gifts pill of 8 November  is what remains.

## 2026-11-12 — Amazon strip beside eBay and TCGplayer on the product page (owner)

The owner said most of his own spending is on Amazon and asked for Amazon links as visible as eBay's and TCGplayer's. The pinned Amazon price-table
row already existed (2026-11-06); what eBay and TCGplayer had and Amazon lacked was the photo strip. `CompactCardAds` now draws a third row, "amazon",
on the product page only, for US visitors, from products with a real ASIN in `data/amazon/asins-US.json` (`cardAds({ amazon: true })`), at least three
tiles. Tiles carry NO price ("View"): Amazon's licence. The link is the item's own tagged `/dp/` page, rel sponsored, through /go (`source=amazon`),
with the disclosure and Associate line. Plain text word, no Amazon logo or orange. Never in the quick view or the rails or the dock (the quick view
and rails call `cardAds` without the flag; `tests/card-ads.test.ts` pins it). Markets other than the US have no ASIN data yet, so they see no strip.

**Right side rail (owner, 2026-11-12: "just go ahead").** On a wide screen the right-hand rail shows the same Amazon tiles (no price, "View", tagged
/dp/ links, "Ad · Amazon Associate", plain "amazon" word) to US visitors when at least two products have an ASIN; every other visitor, and a site
without ASINs, keeps the TCGplayer rail. The phone dock never carries Amazon. The "All" link goes to the first tile's own page, never a category search.

## 2026-11-12 — Amazon only where Amazon carries the product (owner)

The owner: no Amazon links where Amazon doesn't sell the item (RiftCompare first). `amazonCarries` (lib/amazon-live.ts) gates the sealed page's and the quick
view's Amazon row: a real amazon.com ASIN, or else a mainstream retail type (booster box and pack, sleeved pack, starter, structure or other deck, tin,
collection, Illumineer's Trove). Cases, prerelease kits, displays, inserts and "Other" get no Amazon row.

## 2026-11-12 — A calmer price table (owner left the design to us; DexCompare's rule)

The owner found DexCompare's quick view too busy ("all the colored rows … a bit much") and left the redesign to us (CompareEmpire #196). The same
rows are here, so the same rule: a price table has ONE filled button, the best price's. The pinned rows' outlines of 2026-11-06 and 11-07 (eBay
green, Amazon amber, Fetch violet, the cheapest sky blue) are gone (`PIN_OUTLINE` keeps its keys and draws nothing); eBay's blue, Amazon's and
Fetch's filled buttons are the other rows' neutral button; the quick view's "See price history and details" is a ghost button. The cheapest row
keeps its tint and "Best price" badge. Rows keep their order, "Ad" / "Marketplace" tags and links; no URL, title, heading or text changed.
Measure outbound clicks per placement on 19 Nov against the week before.

## 2026-11-12: Only eBay and TCGplayer are paid placements

Owner: "we just want eBay and TCGplayer as the paid links at the top. That is why our revenue is declining." The Amazon row now
draws only with a real Creators API price (no "Also check on Amazon" search row), the Amazon side rail and photo strip added earlier
today are removed (the right rail is TCGplayer again), Fetch TCG (AU) is an ordinary store row ranked by price (no pin, no Ad or
Marketplace tag), and the pinned eBay and TCGplayer buttons are filled so they stand out. `tests/paid-rows.test.ts` pins it.

## 2026-11-13: urgent release

Owner asked for every site to be released now: the unpriced-Amazon fix, Fetch as an ordinary store row and the blue TCGplayer button had been merged without a deploy marker. One build, via this commit's subject.

## 2026-11-13: the side rails are off; the ads are the strips inside the page

Owner: visitors looked down, the side banners "don't look as good" and spoil the site's look, so the eBay and TCGplayer (or Amazon) rails come off every site and the page column gets the side space back. The ads that stay are the horizontal strips inside the page and, on small screens, the phone dock (after a scroll, never on a product page). The rail code stays behind one constant (`SIDE_RAILS = false` in the rail component, or `SITE.sideRails` on MotorCompare): nothing is rendered or fetched while it is false, and the CSS that narrowed the column for them is gone. Measured before the change (Vercel Web Analytics, unique visitors, Oct 30 to Nov 5 against Nov 6 to Nov 12, the rails having shipped Nov 6): DexCompare 4,200 to 4,972 with bounce 57% to 43%; RiftCompare 3,399 to 3,179 (its fall was Oct 29, a week before the rails); OP Compare 1,123 to 1,016. The measure to watch next is clicks per placement for the strips, not visitors. Never re-add rails, a floating banner or a gutter ad without the owner.
## 2026-11-13: Bots get the shop link untagged

A crawler that ignores robots.txt opened about 10,000 TCGplayer buy links on YGO, Gundam, Lorcana and Cyberpunk
Compare over 11–13 Nov (one or two per product, 8,183 sub-IDs, no sales), tripling the clicks Impact counted for us.
That costs no commission, but a flood of clicks that never buy is what gets a partner account reviewed. `/go` now
asks `looksLikeBot` (`src/lib/bot-click.ts`): no User-Agent, a crawler's or script's User-Agent, no Accept-Language
or no Sec-Fetch-Mode (every current browser sends it on a navigation) means a bot. A bot is still redirected to the
shop, just without our tracking, so no person is ever refused a link; at worst a very old browser goes untagged.
The rules may only mark more obvious bots, each with a test in `tests/bot-click.test.ts`.

## 2026-11-13: one native horizontal ad block in the page, in place of the side rails and the small strips

Owner, after the rails came off: "replace them with ONE bigger, subtler horizontal ad block inside the page content that looks native to the
site". `components/InlineAds.tsx` is that block: a full-column-width card in the site's own surface and border, a small muted "Ad" label with the
commission note, then one sideways-scrolling row of larger tiles (150px pictures, a two-line title, the price): up to six eBay Buy It Now tiles
in the visitor's market first (eBay US where a market is thin), then up to six TCGplayer market-price tiles, each group headed by its logo word
and an "All on ..." link. Never Amazon, never a store row, best price, deal, alert or counted as a store. Every link is rel sponsored through
`goHref` with the placements `<page>-inline-ebay` / `-inline-tcg` (and `-all`). It is browser-only like the rails were: the server HTML holds an
empty aria-hidden box of the block's exact height (`BLOCK_H`, so CLS stays 0), the tiles come from `/api/rails` (the rails' payload, CDN-held six
hours, now without the Amazon column) once the box nears the viewport, and with no tiles the box closes. One per page, below the main content:
the home page after the newest set's chase cards, a card page below its price table (never beside a buy button or above a price), a set page
after the card and sealed grids, `/cards`, `/sealed` and each `/sealed/<type>` after the grids. It replaces the card page's and the quick view's
small strips (`CardAds.tsx` is gone, and the quick view has no ad: its payload no longer carries tiles). The rail code is deleted
(`SideAds.tsx`, its CSS and tests); the phone dock stays (`PhoneDock.tsx`, `PhoneDockAds`), still after a scroll on screens under 1280px, never
on a card page, and it yields to the block ([data-ad]). Measure clicks per placement (`*-inline-ebay`, `*-inline-tcg`) against the strips' week.

## 2026-11-13: the collection's button and link are written with their class, not :where()

"+ I own this" drew with its words against its border, and "See my collection" took the text colour instead of the accent:
`vault.css` wrote both as `:where(.ce-vault-btn)` / `:where(.ce-vault-link)`, which weigh nothing, and Tailwind's preflight styles a
bare `<button>` (no padding, the parent's size and weight) and a bare `<a>` (the parent's colour). Both are now plain class rules;
the rest of the file keeps `:where()`. Ported from YGO Compare #154 / DexCompare #210. `tests/vault.test.ts` reads the reset itself
and the components' markup, so any class on an element the reset styles is held to the same.

## 2026-11-14: Paid ad visits tag their buy clicks (`ad=fbad`)

Owner: "with the ads, we got to make sure that we keep track to see if they actually are giving us ROI." A visitor who
lands with `utm_medium=paid` (the A$35 Meta test, 14-21 Nov, `utm_campaign=cyberpunk-test-2026-11`) is remembered for the
tab by `lib/paid-visit.ts` (the same file as RiftCompare's and DexCompare's), and every `/go` link they open gets
`ad=<mark>` (`fbad` for Meta). `/go` accepts only `^[a-z]{2,8}$` and puts it right after the market,
`cyberpunk-us-fbad-<page>-<id>`, so the 60-character cut never drops it. RiftCompare's earnings dashboard ("Ad tests")
sums the sales carrying it against the ad's spend. Organic visits are untouched. Engine change: Lorcana gets the same files.
## 2026-11-14: every page brought up to the home page's look (owner: "make all the other pages more aesthetic as well")

The home page's design language is now the spec for every page type, through shared classes in `globals.css` rather than
per-page styling, in both engine repos (one change, copied to the sister):

- **Page header.** Every page below the home page opens the same way: breadcrumb, title (`.page-title`, the display face,
  30px on a phone, 36px from a tablet, balanced lines), one line under it (`.page-lede`, muted, at most ~70 characters a
  line). Section titles everywhere are the home page's (`.sec-title`). Only class names changed; every h1 and h2 says what
  it said.
- **Light theme legibility.** The brand gold or yellow as text read 1.5:1 on white, the green prices 1.9:1 and the red
  changes 3.3:1. The light theme now derives the brand's text colour from the brand itself, darkened until it reads 5:1
  (`brandTextOnLight` in `lib/theme-vars.ts`), and the money colours (`up`, `down`, `buy-400`) are variables with deeper
  values on white. Words on a brand-filled button follow the brand (`onbrand`); words on the green buy button and badges are
  near-black (5.8:1, white read 3.2:1). Measured on 16 pages per site in both themes at both sizes: text failing 4.5:1 went
  from 1,023 to 12 on Lorcana and 548 to 8 on Cyberpunk; what is left is the eBay and TCGplayer logo letters, the eBay
  callout's blue link and the cart's "+ Add to cart" (frozen paid placement and the cart sheet, left on purpose).
- **Buttons.** At least 40px tall, a 150ms press, one focus ring everywhere a keyboard lands (the brand as text colour, so
  it reads in both themes). The phone header's Menu button and nav row are 40px tall too. Prices take tabular figures in
  every table and tile grid.
- **Guides and posts.** Real article typography: 17px text at 1.7, a ~65-character measure, one heading scale, quiet list
  markers, framed tables that scroll sideways in their own box on a phone instead of folding a card name onto five lines.
  The post's FAQ and "read next" sit in the same card pattern as the home page.
- **Guides index.** A grid of the home page's guide cards (picture, title, two lines, date): 3,625px tall on a laptop
  where it was 9,074px. Every title, description, date and link is still in the server HTML.
- **Stores page.** Two columns of quiet store names with the matched count in small grey type: 11,394px where it was
  15,831px on a laptop. Same stores, counts, links and order.
- **Sealed index.** On a phone each product type is one sideways row like the home page's sealed shelf (every tile still
  in the page); a grid from a tablet up.
- **Set page's quick-buy list.** Product names wrap to two lines instead of being cut off on a phone.
- **Search.** A friendly no-results card (what to try, then links to every set, sealed products and the guides). While a
  search runs, one row of placeholder tiles holds the place, which cut the layout shift of a direct load of a search URL
  from 0.48 to 0.27 on a laptop; with no results it is 0.15 (was 0.05), because the results are fetched in the browser and
  the server cannot know the query without making `/cards` dynamic (cost rule).
- **404.** Says what happened in one line, offers the search, and gives the main ways back (home, cards, sets, sealed,
  guides).

**Frozen, and checked.** No paid link, ad block, pinned eBay / TCGplayer / Amazon row, affiliate tag, placement name,
button word or row order changed; no URL, redirect, title, meta description, canonical, robots, Open Graph or JSON-LD
changed. Compared on 13 Lorcana and 12 Cyberpunk URLs, server HTML with scripts off, origin/main against this branch:
identical title, metadata, JSON-LD, h1 and h2 texts, the same internal links, the same sponsored links in the same order
with the same words, and no indexed word lost. So the 19 November clicks-per-placement recheck is unaffected. No new
client JavaScript, font, library or database read; no `revalidate` change. Motion is CSS only and off for reduced motion.

**Cyberpunk only (`src/content/site.css`).** The header is a black bar in the light theme too, but its words took the light
theme's dark text, so the menu links, theme switch and wordmark read 1.0:1 there. The header now keeps the dark theme's
colour tokens in the light theme.

## 2026-11-14: The price rows' cart button says "Add to cart"

The owner, opening the price rows: "there needs to be an add to cart button ... right now, it just sends it to the site". The
cart button was already on every store row, but as a bare grey cart icon on a computer (lost on the tinted best-price row) and
as small coloured text on a phone, so it read as decoration. `CartAddButton` now carries its words by default ("Add to cart",
"In cart" once added; "Add" beside the icon below 640px where a row has no room), with a firmer neutral border, and the phone's
text button (`inline`) is drawn as a bordered button (`cart.css`). Neutral, never a new colour: the buy button stays the one
filled action and the calm three-colour rule holds. Nothing else moved: which rows can be added (open store rows, eBay and
Amazon with a live price; never a marketplace or a search row), the line's buy link and its affiliate tag, the row order, the
buy button and every placement are unchanged. A caller can still ask for the bare icon (`label={false}`).

## 2026-11-14: eBay and Amazon are never the cheapest

A product page on a sister engine showed an eBay row badged "Best price" and named eBay in its "Cheapest in" box:
`priceRows` took the first in-stock row whatever its source, and `summarize` kept eBay as a market's cheapest (so list
tiles and the quick buy could lead with an eBay price). Both now skip eBay and Amazon (`neverCheapest` in
`src/lib/price-rows.ts`); eBay keeps its pinned row and its own ad list (`e`), and a paid alternative is never cheaper
than the cheapest. `tests/never-cheapest.test.ts` pins it. The summary is rebuilt by the next import.

## 2026-11-14: Review of the day's design pass: a search page that holds still, quieter report link

An independent review of the 14 November design pass (#157 here, #105 on Cyberpunk Compare), with `next build` of the
commit before it and of `main`, on 12 URLs per site (home, a card, a sealed product, a set, the sealed index, a search with
results and one without, the guides index, a guide, stores, Black Friday, a 404) at 390×844 and 1440×900 in both themes,
plus 17 URLs per site compared as server HTML with scripts off. What it found, by page type:

- **Search (`/cards?q=`).** The pass's placeholder row was a regression on a phone: the row is inserted only when the
  browser takes over, so it pushed the page down by ~400px. Layout shift went from 0.14 to 0.22 (no results) on a phone and
  from 0.05 to 0.15 on a laptop. Now the server draws the same row in the Suspense fallback (`app/cards/SearchSkeleton.tsx`),
  hidden unless the existing inline boot script in `<head>` saw a `q` on `/cards` (`SEARCH_BOOT_SCRIPT`, `lib/theme.ts`,
  appended to the theme and season scripts: no new script, request or library). The results then fill a space that is
  already there. Measured on both sites: no results 0.006 on a laptop and 0.01 on a phone (was 0.05 and 0.14 before the
  pass); with results 0.09 to 0.10 on a laptop and 0.045 on a phone (was 0.42 to 0.48 before the pass). The fallback has no
  heading and no words, so the server HTML's text and h2 outline are unchanged. The no-results card no longer gives a
  Lorcana card number as its example (the engine is shared, and Cyberpunk's numbers differ).
- **Card and sealed pages.** "Report a wrong price" and its form's hint were drawn at 75–80% opacity, 3.6 to 4.0:1 on the
  light theme. They now use the inherited colour (`ReportForms.tsx`), still quiet, above 4.5:1. Nothing in the price
  table moved.
- **Guides on a phone.** Tables of three columns or more keep each cell on one line and scroll in their own box, as the
  pass made them; a two-column table now wraps and fits the screen instead of scrolling (no current guide has one: a
  guard for the next).
- **Checked and left alone.** Every other page type matched the pass's report: no horizontal scroll at 390px, a visible
  focus ring on every tabbed element, motion off under reduced motion (including the placeholder shimmer), no console
  errors but the local analytics script, robots.txt and the sitemap byte-identical, sampled sitemap URLs 200 and indexable,
  and an unknown URL a 404. Text under 4.5:1 is down from 40 to 9 per light-theme card page; what is left is logo
  letters, the eBay callout's blue "All eBay listings" link and the owner's new "+ Add to cart" buttons (#158), all of
  them money placements frozen until the 19 November recheck.

**Frozen, and checked.** No paid link, ad block, pinned eBay / TCGplayer / Amazon row, affiliate tag, placement name, button
word or row order changed, and no URL, redirect, title, meta description, canonical, robots, Open Graph or JSON-LD. Server
HTML with scripts off, the commit before the pass against this branch, on 17 URLs per site: identical metadata, JSON-LD,
h1 and h2 texts, internal links and indexed words, and the same sponsored links in the same order with the same words and
hrefs. So the 19 November clicks-per-placement recheck is unaffected. No `revalidate` change, no new font, library or
database read.

## 2026-11-17: booster packs on the home shelf

Owner: the front page "feels like it's just the booster boxes". The home shelf gains a "Booster packs" tab (`heroPacks()` in `lib/sealed-hero.ts`): the newest released sets first, at most two packs a set, up to eight, each at its own cheapest-store price. A pack no store sells is left out and no box price is divided into a pack price. Homepage only; sealed pages, URLs and metadata are unchanged.

## 2026-11-17: URL freeze, and two sides of the network, one footer link

Owner, from the Grok growth report (items 5 and 9): stop the sitewide cross-links between the sites, and freeze URLs.
The network now has two sides (`TCG_SIDE`, `sameSide`, `isTcgSide` in `src/lib/family-network.ts`, the same file in every repo): the
card-game and wargame sites on one, perfume, K-beauty, car parts, cameras, figures, sports cards and tech on the other. `clusterSisters`
and `footerSisters` return same-side sites only, so deal and pre-order tiles, the data jobs' copied feeds and the `/our-sites` (or
`/network`) list never cross. The footer keeps its single link to `/our-sites`; the "Every Compare Empire site" link to
compareempire.com is gone from the card sites. SportsCardCompare is on the other side from the card sites (its search results no
longer offer their searches). Where this repo had a repeated block of sister links (a blog "Also from us" aside, "Compare other TCGs"
on every card page, non-card sisters in `SITE.sisterSites`) it is removed. A contextual link from a guide to another game stays.
DexCompare's links read dexcompare.io (the old host is still accepted in a feed until Dex republishes). Not changed: price alerts,
`alert-feed.json`, the family feeds and the sister data reads: they are data, not links. Also a "URL freeze" rule in CLAUDE.md:
no mass path change without a redirect map, agents never flip hosts, no pop-unders or surprise navigation (this repo had none).

## 2026-11-17: /go treats a request that did not come from our own page as a bot

Impact showed 700 to 800 TCGplayer clicks a day across the TCG sites; Vercel's browser-side buy clicks showed about 165 a day. `lib/bot-click.ts` already sent a crawler on untagged
by User-Agent, Accept-Language and Sec-Fetch-Mode; DexCompare found on 15 November that a crawler with a whole browser's headers passes those (2,835 go_clicks on a day with 632
visitors). The same rule is now here: a Sec-Fetch-Site other than same-origin or same-site (a /go URL opened directly is "none", one followed from elsewhere "cross-site") is a bot;
an absent header is left alone. A bot is still sent on, untagged, and nothing is logged. A bot clicking in a real browser on our page still passes; that needs a Vercel Firewall rate limit.

## 2026-11-17: Fiverr first-time-shopper review of DexCompare, applied here (owner)

The owner bought a professional first-time-shopper QA review of DexCompare and asked for every finding that generalises to reach every site.
Applied here (the full reasoning is in DexCompare's DECISIONS.md, same date):

- **Cart hand-off:** the cart drawer opens with "You pay each store on its own site. We never take payment." (normal-size text, first thing in the
  drawer); "Total before postage" became "Estimated total (before postage)"; the add button's tooltip says you pay at the store. The label stays
  "Add to cart" (owner, 2026-11-14: a literal "Add to cart" on every row).
- **The quick view sets the tab title and description while it is open** and restores them on close (the tab used to keep the list's title).
- **A total beside the shipping figure** on a row that charges postage ("+ $X shipping · ≈ $Y total").
- Already true here, no change: an eBay or Amazon row is never "the cheapest" or "Best price" (`neverCheapest`), so the table never contradicts its own headline.

## 2026-11-18: The return nudge, a targeted prompt for a visitor who has clicked a store (owner)

Earnings fell and the owner asked for "targeted ads … in very subtle ways". The leak: about 70% of buy clicks go to stores that pay nothing, and
Amazon clicks fell to near zero on 13 Nov. The one targeted placement shipped (the owner asked for it explicitly; it applies the rule "no pop-ups
for new visitors" by needing a store click first): after a click on a STORE row, when the visitor comes back to the tab (away 4 s or more, within
30 minutes), a small dismissible card says "Back from <store>?" with the same product's eBay and TCGplayer links already on the page, labelled Ad,
rel sponsored, `from=<placement>_nudge`. Once a session, 20 s or ✕ or Esc, never Amazon, never a price or "best", yields to the rating card.
**Measured, not assumed:** half the visitors are the control arm (localStorage `rn-arm`). `nudge_eligible` fires for both arms; `nudge_shown` and
`nudge_click` for "on"; every `buy_click` carries `nudge_arm`. Lift = paid (eBay or TCGplayer) buy clicks per `nudge_eligible`, on against off, plus
the placement's own clicks (`from` ends `_nudge`). Rollback: remove `<ReturnNudge />` from the root layout. `lib/return-nudge.ts`,
`components/ReturnNudge.tsx`, `tests/return-nudge.test.ts`.

## 2026-11-18: cart checkout opens every store or none (owner)

Checkout (`openAll`, `src/lib/cart-checkout.ts`) opens one blank tab per store inside the click, and only when every one opens does it send each to its store's own tagged link. If the browser refuses any, it closes the ones that opened, visits nothing, and the drawer shows the allow-pop-ups steps and a "Try again" button. Before, the first store opened and the rest were refused, which left the visitor with one tab. Chrome 157 on dexcompare.io and on url-opener.com (the owner's model, which does the same close-and-ask) both give one tab until pop-ups are allowed for the site; with them allowed, all open. No browser API grants that permission from a click, so the steps stay.

## 2026-11-18: Search and sort the movers by % gain or loss (visitor feedback, RiftCompare)

A RiftCompare visitor asked to "search and sort index by % of gain or loss (better than just toggling the gainers or losers button)". `/movers`
now opens with one list (`MoversTable.tsx`) of every product in its four lists, merged per product with both its 7-day and 30-day change: a
search box, a "Sort by" menu (biggest % move either way, biggest gain, biggest loss, price, name), a 7/30-day switch and a Risers/Fallers
toggle. It reads the rows the page already ranks (`movers()`), so no new data or fetch; every % is the product's own TCGplayer market change.
The four lists stay below it. It hides itself until there are two movers.

## 2026-11-18: Home pages rank items by demand (owner: "the most popular items should be on the homepage in that order")

The owner wants every site's home page to lead with the items most likely to earn a click, revenue and a purchase. Each home list
(shelf, grid, picks, deals, pre-orders, popular cards) is now ordered by `src/lib/home-rank.ts`, the same pure file in every repo:

- **Demand**, real numbers only: each item's product page views and buy clicks, last 28 days plus the last 7 again (recent counts
  twice), from Vercel Web Analytics through RiftCompare's public `/api/demand/<site>` (`src/lib/analytics/item-demand.ts` there; top
  100 product pages a window, `buy_product` events by product where a site sends them). A buy click weighs 20 views. Log scale, so
  one runaway item cannot take the list.
- **Value**, from the item's own facts: in stock and at how many stores, a paid row with a price, the price (commission is a share of
  it, on a soft curve), a release in the last 30/90 days or an open pre-order, a price under its usual.
- `score = value × (1 + log(1 + views + 20 × clicks))`.
- **Safe fallback:** under 30 views and clicks across a list, demand is ignored and value alone decides; equal scores keep the list's
  old order. `NEXT_PUBLIC_HOME_RANK=off` (Vercel variable) turns it off without a code change.
- **No feedback loop:** the 4th slot, and every 8th after, goes to the best-valued item with no demand yet, so a new item is seen
  before it can be clicked; the 7-day weight lets a leader fall when it stops being clicked.
- **Data path, no database:** the daily data job runs `scripts/pull-demand.sh <site> <file>`, which commits the demand file to
  `main` with no deploy marker (it rides the release). That file's git history is the log of what the ranking saw each day.
- Heroes stay words, search and ways in (owner, 2026-11-13): the ranking orders the lists, it adds no product to a hero.
- Measure: buy clicks per visitor sitewide and on home pages, the week before (11-18 Nov) against the two weeks after the release;
  a demand file under 30 views for a list means that list ran on the fallback and is read apart.

Here: the home page lists (featured shelf, packs, pre-order rows, the newest set's row, deals) are ranked; `data/demand.json` is written into the daily data commit by `refresh-prices.yml`.
## 2026-11-18: The phone bottom nav, ported from TCG Prices (owner: "happy to have that nav bar on all our sites")

The owner tried TCG Prices' bottom bar (`?bn=1`) on his phone, asked for the lag gone (done there: opaque, transform only, no layout
reads while scrolling) and for it on every site. `components/BottomNav.tsx` is that file, made to stand alone so the same bytes run on
YGO, Gundam, Bandai, Lorcana and Cyberpunk Compare: its own icons and its own "current tab" rule (`navActive`), no site helpers.

- Tabs: Home, Search, Deals (`/tools/deal-finder`, current on `/movers` and `/preorders` too), Cart (opens the cart drawer), Menu
  (clicks `button[aria-controls='site-menu']`; Lorcana and Cyberpunk's menu button gained that and the dialog its id). These sites have
  no search page, so Search puts the cursor in the header's own search box, and the bar steps aside for the keyboard.
- Placement is TCG Prices' and Rift's lesson: `fixed` to the foot plus `env(safe-area-inset-bottom)`, moved by `transform`, never a
  measured address-bar height (`tests/bottom-nav.test.ts`). Hidden on scroll down, zoomed, typing, any open dialog, a buy-bar page, or
  over an Add to cart button; the ad dock yields to it (`html[data-bottomnav]`).
- `SITE.bottomNav`: shipped "optin" (`?bn=1`) with a release of its own, then "on" for every phone visitor in the next daily release; "off" is the rollback and ignores `?bn=1` (`?bn=0` hides it for one visitor).
- Measured before merging, on a local production build: iPhone SE, Pixel 7, Z Fold cover and iPhone 15 Pro Max, 64 checks a site
  (shows at the top flush to the screen's edge, hides on scroll down, back on the first flick up, every tab works, never over an Add to
  cart on a product page swept top to bottom and back, no layout shift, hidden while pinch-zoomed, never on a desktop): all pass. At 4x
  CPU throttle, no frame over 33 ms with or without the bar.

## 2026-11-18: llms.txt points AI agents at the free price file

`/prices.json` already existed, but nothing an agent reads said so. `llms.txt` now has a "Free price data and citing" block: the file, that it is free and open to every origin, the date to quote and a suggested credit line. No new route, no spend.
## 2026-11-18: Feedback asks: "Was this page useful?" in the footer, a /feedback page, counted by the daily triage (owner)

The owner: "We need more feedback so can we find a way to get more". One RiftCompare visitor's note (sort the movers by %
gain or loss) became a feature the same day, but across the network three weeks brought about 58 star ratings and fewer than
ten written notes. Rift's own record also holds "too many popups asking for my opinion", so every ask here is inline.

- `components/FeedbackAsk.tsx` (the same file on every site): one line at the top of the footer, "Was this page useful?
  Yes / No". The tap is sent at once (a vote alone counts); only then does an optional "What would make it better?" box
  open. Never a pop-up, nothing fixed or floating, hidden for the rest of the visit on a page already answered, and in no
  quick view (the Dex / MTG quick-view A/B, 20 Nov to 3 Dec, is untouched).
- `/feedback`: the full form (an idea, something wrong, something missing) and "You asked, we built it", the changes
  visitors' notes have led to; add a line there when a note leads to a change. noindex, linked from the footer and the menu.
- Both post to `/api/report` as kind `feedback` (`lib/reports-github.ts`). A note is an inbox file like any report; a bare
  vote is `votes/<site>/<day>/<time>-up|down-<rand>.json`, counted from its file name by RiftCompare's daily *Reports
  triage*, which now prints a 7-day feedback table per site and flags every note for a look. No email address is asked
  for or kept: the thanks shows the site's inbox for anyone who wants a reply.

## 2026-11-18: an eBay row may be "Best price" again (owner)

The owner withdrew the 2026-11-14 rule that eBay is never "the cheapest" or "Best price": the genuinely cheapest row carries the badge and
the "Cheapest in" line, whichever row it is. `cheapestOf` (`lib/price-rows.ts`): an in-stock eBay listing strictly cheaper than the cheapest
store, and not more than 25% under it (`EBAY_MAX_UNDER_STORES`: that is a wrong product, not a deal), is the cheapest; TCGplayer was always a
candidate. Amazon still never is (its price is licensed for 24 hours and is not in the data). The summary (list tiles, alerts, reports, the
alert feed) stays stores only. Row order unchanged: eBay, TCGplayer, Amazon, then the stores.
## 2026-11-18: Barcodes on sealed pages (owner: "unique identifiers … are easy SEO results")

Search Console (TCGEmpire maintenance task `gsc-identifiers`, 90 days to 15 Nov): KaeYoung's every Google click came from a typed barcode,
and Gundam Compare's kit JANs and ScentCompare's EANs draw impressions too. TCGplayer's catalogue (`extendedData` "UPC") carries a barcode
for about half of the sealed products, so the import keeps it as `Product.upc` (`lib/gtin.ts`, the same file as TCG Prices): check digit
verified, an 11-digit UPC given back its leading zero, dropped when TCGplayer files one code on two or more products (a case code on every
blister). Never taken from a store title, never invented. The product page shows it with the TCGplayer ID, its Product markup carries
`gtin12`/`gtin13` and `productID: tcgplayer:<id>`, and `/api/search` finds a product by its whole barcode or TCGplayer id (exact only).
## 2026-11-18: Leave nudge, an A/B test of a small "Before you go" card (owner: "we could have pop up affiliate clicks")

The owner asked for more clicks on the paid links and said pop-ups that drive them are fine. The return nudge (earlier today) only
reaches visitors who clicked a store; most product-page readers click nothing. `components/LeaveNudge.tsx` (`lib/leave-nudge.ts`) shows
the page's OWN eBay and TCGplayer links for that product in the return nudge's small card, when a reader who clicked no buy link is
leaving: on a desktop when the pointer leaves the window through the top after 8 s on the page, on a phone after 35 s of reading with a
scroll. Never on load, never after any buy click this session, once a session and once every three days per visitor, never Amazon,
never a price or "best" claim, never a modal (a `role=status` card with a close button and an "Ad" label, gone after 25 s), yields
to dialogs, the rating card and the return nudge. Only on `/card/<slug>` and only when the page's own paid links name one product (ad
units that show other products are ignored).

- A/B: half the visitors never see it (localStorage `ln-arm`). `leave_eligible` {arm, trigger} fires in both arms, `leave_shown`
  and `leave_click` in the "on" arm, every `buy_click` carries `leave_arm`, and its links say `from=<placement>_leave`. Lift = paid
  buy clicks per eligible visitor, on against off; read after two weeks (2 Dec). Keep it if paid clicks rise and total buy clicks do
  not fall; otherwise remove it.
- Rollback: remove `<LeaveNudge />` from `app/layout.tsx`.
- Not on DexCompare or MTG Compare until their quick-view A/B test ends (3 Dec), so the two tests never mix.

## 2026-11-18: the Amazon button is amber, and the quick view's "See full page" is a real button (owner)

The owner wants the Amazon row to stand apart from the site's own buy button and from eBay's and TCGplayer's. `.btn-amazon` (`globals.css`) is now a calm amber
(`#F5A524`, hover `#DC8A0B`, 1px border `#B7791F`) with near-black words (`#111`, about 9:1), written with no theme variant so it reads the same in the light
and the dark theme (`tests/contrast.test.ts` measures it where it lists the class). `PriceTable` draws the Amazon row's link with it (the row on the product page
and in the quick view are the same component). The row's order, price, "Ad" pill, `rel="sponsored nofollow noopener"`, tracking and link are unchanged, and the
Cheapest logic is untouched. This reverses the old comment that kept Amazon's own orange off the site; the owner's call, but the Associates agreement's wording on
styling that could pass for Amazon's own is worth a look if Amazon objects. No priced row means no Amazon row (2026-11-12), so there is no unpriced search row to colour.

The quick view's bottom link ("See price history and details", a ghost button) became a full-width `btn-primary` at least 48px tall, "See full page: price history and
details", still pinned under the scrolling prices so it is on screen on a phone without scrolling. One button only. `tests/amazon-button-amber.test.ts` pins both.
## 2026-11-18: Share for a deal, and guides, sets and Deal Finder can be shared (owner)

Owner: "a share feature … the ability to share pages and guides", then "if you share … you can open Deal Finder … gives
incentive". Ported from TCG Prices (same `lib/share.ts` and `ShareButton`). Half of browsers (`share_arm` in localStorage,
`pickShareArm`) see "Share · get a deal"; after a share completes the button opens a small card under itself (the visitor's own
tap, ✕ to close) with today's best store deal in their market and a link to Deal Finder, from the static `/share-deal.json`
(`force-static`, built with the release, fetched only then). Store rows only, never eBay, Amazon or TCGplayer, and nothing that
was not already free. The other half is the control. Events `share { medium, arm }`, `share_unlock { medium }`,
`share_visit { medium }`. Guides, set pages and Deal Finder gain the button. Read the share rate per arm after two weeks; keep
the offer only if it raises sharing.

## 2026-11-18: the amber of the Amazon button is not Amazon's own orange

The first cut used #FFA41C, which is Amazon's brand orange. Amazon's Associates agreement bars styling that could pass for Amazon, so the button is now a distinct, calmer amber (#F5A524, hover #DC8A0B, border #B7791F, dark text #111): still clearly different from the site's normal buy button, not Amazon's colour.
## 2026-11-18: The cart A/B: half of the visitors see no cart

Owner, 2026-11-18: "I never intended the cart to be like a very big feature … we cannot sustain click leaks." On OP Compare the
share of visitors who clicked a buy link fell from 20-31% (1-13 Nov) to 11-12% on 14-15 Nov, the day a labelled "Add to cart" went
on every price row, with visitors flat (Vercel); OP Compare and Compare Empire have the cart switched off. Here it is a test:
`cartArm()` in `lib/cart-list.ts` puts each visitor in localStorage `cart-arm` "on" or "off" (50/50; storage that fails is "off").
The "off" arm sees no Add to cart button, and no header or bottom-nav cart unless its cart already holds lines. Every `buy_click`
carries `cart_arm`. Verdict 2 Dec: buy clickers and paid buy clicks per arm (the arms are equal halves of visitors). Keep the cart
only if the "on" arm is not lower; otherwise `cartArm()` returns "off" for everyone. Not on Dex or MTG Compare (their quick-view
A/B runs to 3 Dec).

## 2026-11-18: a return-visit beacon, so retention has a number on every site

Owner, 2026-11-18: "we want new visitors and we want to retain those visitors". Vercel Web Analytics cannot tell a returning
visitor from a new one, and Google Analytics runs on only four of the sites (consent-gated on two). `lib/return-visit.ts` keeps one
small localStorage record (`rv`: first day, last day, visit days) and `components/ReturnBeacon.tsx` (root layout, renders nothing)
sends ONE `return_visit` event the first time a returning visitor opens the site on a new day. New visitors send nothing (Vercel's
visitor count is the denominator), so it costs at most one event per returning visitor per day. Properties are buckets only:
`k` = "<days since last visit>:<page type>", `age` = days since first visit, `n` = visit days, `via` (direct, search, email, share,
social, ai, other), plus the arm of each live 50/50 test (`rn`, `ln`, `share`, `cart`, `watch`) so every retention lever reads its
return rate on against off. No id, date or URL leaves the browser. The identical file is in every Compare repo; read weekly by the
retention thread. Rollback: remove `<ReturnBeacon />` from the layout.

## 2026-11-18: "Watch this price" under the price, as a 50/50 test (retention lever 1)

Retention baseline (18 Nov): a RiftCompare account comes back about ten times as often as a plain visitor, yet the sister sites held 5
price alerts between them, because the alert ask was a quiet link under the long price table. `components/WatchPrice.tsx` adds a
one-tap "Watch this price · free email when it drops" button in the product header, beside "I own this", that opens the same shared
alert form in place (RiftCompare's alert service, double opt-in, weekly email still an unticked box). Half of the visitors (localStorage
`watch-arm` = off) see no button; the link under the table stays for everyone. The form now sends a window event `price-alert`
{kind: open | saved, from: top | page}; the page turns it into `watch_open` / `watch_signup` {arm, from}, and `watch_eligible` {arm}
counts once a visitor-day on a product page. Read ~2 Dec: alerts per eligible visitor and the `return_visit` rate of each arm. A button
in the page, never a pop-up. Rollback: remove `<WatchPrice />` from the card page.

## 2026-11-18: "Since your last visit": cheaper since you looked, as a 50/50 test (retention lever 2)

The owner (2026-11-18): "we want new visitors and we want to retain those visitors". A returning visitor had nothing new
to come back to. Now a product page notes, in the visitor's own browser, the lowest prices it showed (`SeenPrice`,
localStorage `seen-prices`, at most 30 products). On the first page of a LATER day, `SinceLastVisit` reads this site's
static `/alert-feed.json` (the same prices the alert service reads, rebuilt every release, CDN-cached) and, when a product
they looked at is now at least 1% cheaper in their market, shows ONE in-page line under the header naming up to three of
them with the old and new price (`lib/since-visit.ts`). Then the noted prices move to today's, so a drop is told once.

- Never a first visit (nothing is noted yet), never a pop-up or overlay, worked out at most once a day, one ✕ hides it.
  It is personal and conditional, so it does not count as the shell's one promo strip.
- 50/50 `since-arm`, assigned only when there is a drop to show: `since_eligible` {arm, drops} in both arms,
  `since_shown` and `since_click` {pos} in the "on" arm. `return_visit` now carries `since` (lib/return-visit.ts
  `ARM_KEYS`, the same file everywhere), so the lever reads its return rate on against off. Read about 2 Dec.
- Nothing leaves the browser but the arm and counts. Same-site paths only; prices are the feed's (store and TCGplayer
  in-stock lows, never eBay, never converted).

## Collection value card (owner, 2026-11-18: "we need more shareable artefacts")

My collection's "Share my collection" now draws a 1200×630 picture of the visitor's own totals (value, change since
added, item count, three most valuable items, "Track yours free at <host>") in the browser with a canvas
(`components/vault/collection-card.ts`, ported from TCG Prices) and hands it to the share sheet as a file; where files
can't be shared it saves the PNG and copies the link. No server, no function, no Vercel image cost, nothing sent to us.
Link: `/?utm_source=share&utm_medium=collection&utm_campaign=collection-card`. Counted in Vercel as `share {kind:
collection, how: image|text|saved|copy}`, only once it really went out.

## Movers and Deal Finder share images (owner, 2026-11-18: "we need more shareable artefacts")

`/movers` (this week's four risers and three fallers) and `/tools/deal-finder` (today's five biggest US store deals,
the `shareDeals` rows of the share-for-a-deal card: never eBay, Amazon or TCGplayer) get their own
`opengraph-image.tsx`, one image each, text only (2026-11-08 cost cap), a day in the CDN; their pages drop the
`images` key so the sibling file is the preview. `/movers` gets a share button (medium `movers`). Ported from TCG Prices.

## The weekly Hot 100 at /hot-100 — 2026-11-18

**What.** A new page, `/hot-100`, with its own share image: every product whose TCGplayer market price rose over the
last seven days, biggest rise first, up to 100, each with its place on last week's chart (▲ / ▼ / NEW). Built only from
the committed daily price history (`lib/hot100.ts`, pure; `hotInputs()` in `lib/data.ts` reads one history file per
set). A week with fewer real risers (products worth $3 or more) is the Hot 37, never padded with flat or falling ones,
the same honesty rule as RiftCompare's Hot 40. `/movers` links to it.

**Why.** Owner, 2026-11-18: RiftCompare's Hot chart works on Reddit as a plain link and title and brings real visits;
every site should have one stable URL to post once a week (tagged `utm_source=reddit&utm_medium=social&utm_campaign=hot100-<site>-<date>`).
Shipped with `[deploy] [urgent]` on the owner's ask for today's links. `tests/hot100.test.ts`.

## 2026-11-18: The dock A/B: the phone ad dock stays up above the bottom nav for half of the visitors

Owner, 2026-11-18: "right above the nav bar, we should have those ads show up … very, very visible for mobile phone users." Since
the phone bottom nav went on (18 Nov) the eBay/TCGplayer dock (`AdDock.tsx`) yielded to it: one bar at a time, the dock only while
scrolling down. `dockArm()` in `lib/dock-arm.ts` puts each visitor in localStorage `dock-arm` "on" or "off" (50/50; storage that
fails is "off"). "On": the dock no longer yields to `html[data-bottomnav]`; it is lifted 57px (the nav's height) with `translate`
while the nav shows, so both bars are visible and neither covers the other (dock 64px + nav 57px, about 15% of a phone screen,
under Better Ads' 30% line). Every other dock rule stands: never on the first screen or a product page, yields to other ad units,
the footer, dialogs and the keyboard, ✕ for the visit, labelled Ad, rel sponsored. "Off": unchanged. Every `buy_click` carries
`dock_arm`. Verdict 2 Dec: buy clickers and paid buy clicks per arm. EPN's Network Agreement (Exhibit A §1.4, §2.5) puts any
promotional method it does not expressly permit under prior written approval; the dock has run since 2026-11-06, this changes only
when it shows. Not on Dex or MTG Compare (their phone A/B runs to 3 Dec).

## 2026-11-18: Back in stock alerts on sold-out products, free for everyone

**Owner** (retention programme, decision card 18 Nov): back-in-stock alerts are free for everyone. RiftCompare's
`/api/sister-alerts` takes `kind: "restock"` with an email alone, under the same double opt-in (TCGEmpire #512).

**What.** `PriceAlertForm` is now two forms behind one name: with an in-stock store price in the visitor's region it is the
price-drop alert as before; with none it is "Email me when it's back in stock" (one email field, `kind: "restock"`). Both are
inline, never a pop-up, on the card page and the top watch strip. A sold-out product is not in `/alert-feed.json`; the service
holds a restock watch while its item is missing and fires on the first in-stock price. Event `restock_signup` {member, region},
read per site with the retention programme on 2 Dec. `tests/restock-alert.test.ts`.

## 2026-11-18: A plain store that is cheapest gets a plain "Best price" tag, not the loud green

Owner, 2026-11-18. The row carrying the Best price badge was drawn loudly (green tint, green chip, the table's one filled button), and
when that row was a store that pays us nothing it pulled clicks away from our paid rows (eBay, TCGplayer, Amazon, Awin / Impact
stores). `bestTreatment()` in `lib/best-price.ts`: when the cheapest row is paid (`isPaidRow`: eBay, TCGplayer, Amazon, or a store whose
link goes through one of our programmes) everything stays exactly as it was; when it is a plain store, the row has no tint, the tag is a
small neutral chip (`BestPriceTag`), the price stays fully visible, the button is the calm one, and an "i" (title, aria-label, tap to
show a line) says "Prices and stock change: also check eBay and TCGplayer", naming only the rows the list really has and only when it
has one; never that eBay is cheaper. The phone top buy block and sticky bar (`CardBuy`) and the set quick-buy list use the same
test for their button. Not touched: sort order, which row is cheapest, links, rel, tracking, labels, JSON-LD, feeds, alerts, deal and
price-drop badges. Measure: paid clicks per 100 buy clicks (`buy_click`) before and after. `tests/best-price.test.ts`.

## 2026-11-18: The ad-look A/B: half of the visitors see the sponsored units in their brands' colours

The owner (18 Nov): the banner ads "can look more attractive … more decorated and more highlighted so people can actually click on
them". Since 12 Nov the units have been drawn in the calm palette (ink button, no brand colours). Now half of the visitors
(`lib/ad-look.ts`, localStorage `ad-look`, 50/50, storage failure is the old look) see look "b": the inline eBay / TCGplayer block
gets its brand's stripe along the top (eBay's four colours, TCGplayer's blue), a tint, a filled brand-colour button with a slow
shine, a lift on hover and the price in the brand colour; the phone dock gets the eBay stripe and a filled button; the leave
nudge gets the stripe and a stronger shadow. Paint only (globals.css, "The ad-look A/B", under `html[data-adlook="b"]`): no size,
position, timing, label, wording or rule changes, CLS 0, every motion off under reduced motion. `<html data-adlook>` is set when
a sponsored unit mounts, and buy_click carries `ad_look`. Read on 2 Dec: paid clicks per 100 visitors, "b" against "a"; the
winner becomes the only look. Not on Dex or MTG (their phone A/B runs to 3 Dec).
## 2026-11-18 — The bottom nav is a floating pill, and closing the cart gives it back

Owner, 2026-11-18: "after you open the cart and then you close it, the little bottom navigation disappears", and the nav should be
"the little football field kind of shape … floating above the bottom a little bit" (Catchback's), with the eBay / TCGplayer ad dock
sitting on top of it.

- **The bug.** A header that mounts the cart button twice (desktop and phone copies) mounted two `CartDrawer`s. Only one draws, but both
  ran the scroll-lock effect: the second saved the first's `overflow: hidden` as "previous" and put it back on close, so the page stayed
  locked and `BottomNav` (and the ad dock) read it as an open dialog forever. Now only the drawer that draws locks scroll or checks
  live prices (`mounted` in both effects). Sites with one header button never hit it, but carry the same guard.
- **The pill.** Geometry only, colours stay the site's own: 12px from each side (at most 460px wide), rounded ends, a soft shadow, and
  `bottom: var(--bn-gap)` where `--bn-gap` is `max(8px, safe-area − 14px)`, so it floats above the home indicator without the old full
  safe-area band. `--bn-h` (54px) and `--bn-space` (height + gap) are on `:root`; the stacked ad dock, nudges and toasts sit
  `var(--bn-space)` + a small gap up, and the body's bottom padding follows it. Hidden, it slides fully off-screen (transform only, CLS 0).
- **Measured** (local build, dock stacked): Pixel 7 412×915 nav + dock take 129px (14.1%); iPhone 15 393×852 with a 34px safe area
  143px (16.8%); iPhone SE 375×667 129px (19.3%); the old flush bar took about the same plus the full safe area.

## 2026-11-18 — Engine: "Name - Set (12) NM" store titles (from Lorcana Compare)

`matchCard` reads titles that end with the set's name and its set number ("Ursula - Deal Maker - Wilds Unknown (12) NM") as the exact
full name inside that set, only when the code and the name agree on the set, only NM, only one product. Anything else falls through to
the old rules. Engine sync from Lorcana Compare (its DECISIONS.md, same date); a Beta set name is not read by it, so nothing changes here today.

## 2026-11-19: Core-update quality pass: stricter card indexing, fewer links, ads below content, no leave pop-up, who runs the site

Google's November 2026 core update took sister sites on this engine's old shape (YGO, Gundam) to near-zero impressions,
and this site slid from ~287 a day to ~28. URL Inspection showed formerly ranking pages "Crawled - currently not
indexed" with no technical fault: a quality verdict. On Cyberpunk Compare 532 card pages asked to be indexed for 13 impressions in 56 days.

- **Indexing** (`lib/indexing.ts` `cardAsksIndex`, card page and sitemap): a single asks to be indexed when its set is
  upcoming, when Search Console shows people finding it (`lib/search-demand.ts`, a click or 10+ impressions in 56 days,
  copied daily from the `demand` branch to `data/public/search-demand.json` by `refresh-prices.yml`), or when it is worth
  US$5+ on TCGplayer and a store sells it. Sealed keeps the zero-data rule. Cyberpunk: 532 → about 148 pages. The rest stay live, linked, noindex, follow.
- **Fewer links**: menus and the sidebar show 2 card dimensions with 6 links each (was 4 × 8 and every dimension × 10), 6
  sets, 6 sealed types, three tools and the tools page; no forum, creators or feedback link. The footer drops seasonal sale
  pages, tools, widgets, forum, creators, feedback, rate-us and list-your-store (~33 → 13). Cross-site cluster tiles off.
- **Ads below content**: the one ad block sits after each page's own content (after the price table, the grid, the FAQ),
  never under the hero or the breadcrumbs. The exit "leave nudge" pop-up is off (`LEAVE_NUDGE_ON = false`).
- **Who runs it**: the about page draws its own words from `src/content/about.ts` (each site writes its own, not engine):
  the co-founders (Bill and George), how AI tools are used, and the running cost (about A$790 a month for the group, our
  books to 15 Nov 2026). It no longer links to the sister sites from the body.

## 2026-11-18: An eBay and TCGplayer ad pair in the quick view (owner)

Owner, 2026-11-18, while moving every ad that could hurt indexing below the page's own content: "Ads can show in the quick
view for example". The quick view opens only when a visitor clicks a product, so an ad there comes after engagement and is
never in a crawled page's HTML. `QuickAds.tsx` draws a slim box under the quick view's price rows: up to six eBay Buy It Now
listings from the product's own set (the visitor's market, else eBay US) and six TCGplayer market prices, each row with a
"See all" link. The tiles come from `cardAds({ setId, kind, exclude, fill: true, limit: 6 })` in `/api/quick/<slug>`,
which the CDN already keeps for six hours, so the change adds no function call. It is labelled "Ad", every link is
`rel="sponsored nofollow noopener"` through /go under `quickview-mini-ebay` / `quickview-mini-tcg`, and it is never Amazon,
never a price row and never "the cheapest". The page's one inline block stays out of the quick view
(`tests/inline-ads.test.ts`). Clicks are read by the buy_click placement on 2 Dec beside the other ad tests.

## 2026-11-19: A store title naming another set never matches a promo's card (`setNameMustAgree`)

Site loop, Job B (wrong prices). Mint Collectables (A$3.50) and Wonderland Games (A$4.00) list the main set's Epic as
"Adam Smasher - Ender of Legends - 001 - Welcome to Night City Retail Foil". The main set's card is named "... (Epic)", so
the variant-marker rule refused it, and the only product left with that name and number was the Pre-Release Retail promo
(TCGplayer market US$8.81): both listings sat on the promo's page as its cheapest price. The promo sets (Pre-Release,
Box Toppers, Set 1 Promos, Brawl, Judge) reuse the main set's names and numbers, so a title is now refused for a card when
it names another catalogue set (set names compared run together, without stop and edition words, so "Prerelease" names
"Pre-Release Retail") and does not name the card's own. Refuses only. Replayed over every stored store listing: 3,012
matches unchanged, exactly these two dropped. An engine option (`SITE.setNameMustAgree`, off by default; Lorcana Compare
leaves it off), `tests/set-editions.test.ts`.

## 2026-11-19: The dock A/B ends: the phone ad strip sits above the bottom nav for everyone (owner)

The owner, 2026-11-19: "I want it for all the sites, so people have like an ad on their phone right there." The dock A/B of
2026-11-18 (`lib/dock-arm.ts`) ends early with its "on" arm for every visitor: the eBay (and, where the site has it, TCGplayer) dock is
stacked just above the phone bottom nav whenever it shows, instead of taking turns with the nav. Its own rules are unchanged: after a
scroll, labelled "Ad", ✕ for the visit, never Amazon. `dock_arm` on buy_click now always reads "on".

## 2026-11-19: eBay calls go to sealed first, the most popular first; cards get what is left (owner)

The owner, once singles were live on several sites: "we cannot go past the eBay quota … everything goes to sealed
products first, or at least the most in-demand sealed products, and not the least popular ones … they have TCGplayer
prices, and they also have their own store prices … we cannot kill the eBay quota." A card page already shows
TCGplayer's market price and the stores'; a sealed product's eBay price is the one shoppers compare against. So every
eBay plan now searches every due sealed product, ordered by demand, before any single, and a single gets a call only
from what sealed leaves. Measured 17-18 Nov before the change: no keyset ran out, but several shared ones ended the
day at 88-96% of 5,000, and on RiftCompare the singles pass (2,081 calls on 18 Nov) ran before the sealed pass with
no ceiling of its own.

Engine: `planEbayRefresh` ranks every sealed product above every card (`sealedFirst`), the most clicked first, and in
each market a due sealed product goes before a due card. The daily budget (`SITE.ebay.dailyBudget`) and the app's
live remaining count are unchanged. `tests/ebay-plan.test.ts` pins it.

## 2026-11-19: No ads on Premium, account, collection, watches, sign-in or giveaway pages

A production check on a sister site found /premium opening on phones under ad blocks. Premium promises no ads, and these are
conversion and utility pages, so the layout's ad units (PhoneDockAds) stand down on them (`lib/ad-free-paths.ts`,
`AdRouteGate.tsx`, `tests/ad-free-paths.test.ts`).
## 2026-11-19 — A calmer home page on a phone

Owner, 2026-11-19: "way too much going on in the mobile version of the home page" (KaeYoung first; the same pass on every
site). Below sm the hero is the headline, the words and the link to every card; the creators bubble, the market row,
trending chips and the counts line show from sm up (the header already carries the search and the market). The kits and
chase-card shelves are ONE sideways row each on a phone (`shelf-phone`, the sealed page's rule), and the guide cards
show from sm up. Measured on a 390px phone: 7,422 px tall before, 4,344 after. Layout only: URLs, titles, the h1 and the h2 outline, metadata
and JSON-LD are the same, the server HTML is the same at every width, and the desktop page is unchanged. Before adding a
block to the phone home page, say what it replaces.

## 2026-11-19: Search-engine-first audit after the November 2026 core update

Google's core-update guidance asks whether a page exists mainly to help people or mainly to catch a search, and names
content "spread across a large network of sites" and re-dating pages to look fresh as warning signs. What changed here:

- **Seasonal sale pages.** The same template put Boxing Day, January sales and Lunar New Year (and Valentine's Day where
  a site has it) pages on every Compare site, indexed all year, each listing the same deals as the Black Friday page.
  `saleIndexable` in `lib/sale-seasons.ts`: Lunar New Year and Valentine's Day pages are never indexed, Boxing Day and
  January sales only from three weeks before the homepage links them until a week after they end; out of season they are
  noindex, follow and out of the sitemap (`withoutOffSeasonSales`). The URLs stay live all year (URL freeze).
- **Honest sitemap dates.** About, methodology, store-listing and similar prose pages no longer carry a lastmod of the
  latest import: their words do not change with prices.

Black Friday and Cyber Monday pages are unchanged (in season). Judge the effect on 1 to 8 Dec against 3 to 9 Nov.

## 2026-11-19: The price history chart draws two lines, OP Compare's look (owner)

Owner: "I really really like opcompare's price history where you have the tcgplayer market price as well as the cheapest
price locally. Can we pls copy it across all our tcg websites?" `components/PriceHistory.tsx` replaces `PriceChart.tsx` on
the card page and in the quick view (which lists at most 10 rows): the cheapest in-stock store price in the visitor's market
(solid red) against TCGplayer's market price (dashed gold, `data/history`, converted at the import's rate outside the US and
labelled "converted"), Now / Low / High / change from the store line, 7D / 30D / 90D / All tabs only where the history is
longer, and a crosshair tooltip with both lines. Either line draws alone where the other has no data. The axis ends on the
import's own day (`historyThrough()`), never the clock, so server and browser draw the same chart.

The store line is new data: the daily import now records the cheapest in-stock store price per product per market
(`lib/import/store-lows.ts`, `data/store-lows/<setId>.json`, change-only points in the market's own cents, 0 = nothing in
stock, never eBay, Amazon, TCGplayer or a pre-order; 730 days kept), the same file TCG Prices keeps. It was seeded once from TCG Prices' own record of the same sealed products (`tcgcompare` `data/store-lows`, kept since 2026-11-16 from this site's published prices), matched by TCGplayer product id; cards start from the next import.
Pure maths in `lib/history-chart.ts`, pinned by `tests/history-chart.test.ts`.
## 2026-11-19 — A graded-slab variant never prices the raw card

A store can sell a raw card and its slabs as variants of ONE Shopify product ("Near Mint" A$344, "Graded - Beckett
9.5" US$115, found on OP Compare). `pickVariant` took the cheapest in-stock variant, so the slab priced the card.
It now drops every variant `isGradedVariant` reads as a slab (PSA, BGS, CGC, SGC, Beckett, TAG/AGS grades, Graded,
Slab, ACE grading) before choosing; a product with only slabs gives no offer. `tests/graded-variant.test.ts`.

## 2026-11-19 — Accounts, Premium and the collection behind sign-in

**Owner (2026-11-19):** "we want accounts for every single one of our compare sites now", with a Premium like RiftCompare's; and
"you can only use my collection if you are signed in", "the login/signup button should be visible for all sites", "premium should also
be visible", My Collection in the phone bar instead of Menu. Ported from Gundam Compare (its 2026-11-18 and 2026-11-19 entries), made
engine-agnostic through `SITE.key`.

- **One shared account (RiftCompare's)**: sign in on `/account` with Google, Discord or an emailed link; the browser keeps one signed
  token in localStorage (`<SITE.key>_premium_v1`, `lib/premium-member.ts`), so every page stays the same CDN copy for everyone.
- **Premium** (`/premium`, US$4.99 a month or US$39.99 a year, 14 days free, Stripe): no banner ads (every `[data-ad]` unit hidden from
  before paint, and the phone dock not drawn: `AdRouteGate`), up to 200 price alerts, the watch list at `/watches`. Every price, row and
  their order stay free and unchanged.
- **My collection needs an account**: "I own this" sends a signed-out visitor to sign in and back; `/collection` shows the way in. The
  list itself still lives in the browser. The phone bar's last tab is Collection; the header keeps its Menu button.
- Header: Sign in at every width (Premium from xl); day/night moves into the phone menu below `sm`.

## 2026-11-19 — Premium keeps what it promises: a year of collection history and a spreadsheet export

Premium's copy promised "a year of value history and a spreadsheet export" for the collection; YGO Compare and MTG Compare had them
and this site did not. Ported from YGO Compare: a member's collection keeps 365 days of daily value (`MEMBER_HISTORY_DAYS`, free: 60),
drawn as a line under each market's total, and "Export to spreadsheet (CSV)" (`collectionCsv`, formula-safe cells). Everything still
lives in the visitor's browser; nothing is sent anywhere.

## 2026-11-19: Sign in is a filled button at every width, and the sign-in flow never names another site

Owner, 2026-11-19: "there should be a login or sign up button, very visible for new … or non-logged in users … I don't want them to
redirect. I don't want the [RiftCompare] logo to appear on any of the site signups."

- Signed out, the header's account link is a filled button in the site's own colour reading "Sign in" from 340px wide (the icon alone
  below that). Every header was measured at 360, 390, 430, 768, 1024, 1280, 1440 and 1536px: the button is on screen with no
  sideways scroll at each. Where the row was full, other items stepped aside (the Premium pill, a sections row or a sponsored link
  move to a wider breakpoint; the menu carries them), never Sign in.
- Copy on the sign-in, account, Premium, watches, alert and privacy pages says "our shared alert service" and "all our price
  comparison sites", never the name of the site that runs the shared account service.
- `next.config.js` rewrites `/account-service/alerts/(confirm|manage|unsubscribe)` and `/account-service/oauth/(google|discord)[/callback]`
  to the shared service, so alert emails and (once the owner registers the redirect addresses) Google and Discord sign-in keep the
  visitor on this site's own address. A rewrite is not a redirect: the address bar never changes.
## Amazon API allowance: mostly ScentCompare, card sites at zero (owner, 2026-11-19)

Amazon's Creators API limit is per Associates account (one a country), shared by every site on it: 1 call a second and
8,640 a day for the first 30 days (the US until about 8 Dec 2026), then 1 a day per US$0.05 of shipped revenue the API
referred in 30 days. The owner: "be very frugal", no Amazon calls for card sites ("people aren't buying on Amazon"), and
half or more for ScentCompare, the best performer. Each site's daily calls (environment variables can only lower them):

| Site | searchItems a day (US / other) | getItems at build (US / other) |
|---|---|---|
| ScentCompare | 2,000 / 600 | 200 / 100 |
| KaeYoung | 600 / 300 | 100 / 60 |
| DexCompare | 300 | 30 |
| MTG Compare, WargameCompare | 100 | 20 |
| Compare Empire | 100 | 30 |
| CamCompare | 150 (AU only) | about 30 (AU only) |
| Rift, OP, YGO, Lorcana, Cyberpunk, Gundam (and kits), Bandai, SportsCardCompare, TCG Prices, Figure, Motor | 0 | 0 |

US total at most about 3,600 calls a day (ScentCompare about 61%, ScentCompare and KaeYoung together about 81%), against
8,640 until about 8 Dec 2026 and a revenue-based limit after it (1 a day per US$0.05 of API-referred shipped revenue).

Here both defaults are 0: no search, no price call; the Amazon row keeps its tagged search link. Raising them is the owner's call.

## 2026-11-19: [urgent] needs eight hours too: a network ceiling of 57 builds a day

[urgent] in a commit subject used to skip the 12-hour gap altogether. On 17 and 18 Nov the network built production 94
and 137 times a day, almost all of them [urgent] (about eight builds per site per day), and Vercel reached $10.27 a day
against the $6 cap: every build rewrites the ISR cache and burns build CPU. `scripts/vercel-ignore-build.sh` now builds an
[urgent] commit only when production last built at least `URGENT_MIN_GAP_HOURS` (8) ago; a plain [deploy] still waits 12.
So one site builds at most three times a day, and the 19 production projects at most 57 a day (normally about 25).
Batch urgent changes into one release instead of one per merge. Pinned by `tests/deploy-gap.test.ts`. The same change
went to every Compare site's gate.

## 2026-11-19: Weekly releases: import daily, build on Mondays

The owner approved the boardroom plan's capacity move ("Let's do it", 19 Nov): Cyberpunk Compare releases once a week. `refresh-prices.yml`
still imports every day (eBay, stores, the alert feed's inputs and the data history keep their daily rhythm), but only
Monday's (UTC) data commit carries `[deploy]`; the other days' data rides it. The fallback in `production-deploy.yml` runs
on Mondays at 22:00 UTC and releases only when nothing has in six days. What visitors see, the alert feed included, is
refreshed weekly. Why: the build budget goes to the sites that earn.

## The Hot 100's share image shows the chart with photos (2026-11-20)

The owner's Reddit snapshot posts (a title and a link, nothing else) live on the link's thumbnail: the Rift "rising cards"
snapshot gets about 2,000 views a day each. Our Hot 100 image was a text list. It now draws the #1 riser large with its
TCGplayer photo and #2 to #6 beside it with theirs, each with its real 7-day rise and price, from the same `hotChart` the page
lists. The photos (TCGplayer's 200-pixel images) are fetched when the image is drawn, once a day (ISR, a day), each with a
six-second timeout and kept only as PNG or JPEG (`src/lib/og-photo.ts`); a photo that fails draws a plain tile. Every other
share image stays text only (the Vercel cost cap, 2026-11-08): this is the one a link post lives on.


## 2026-11-20: The Hot 100 share image shows rises AND drops (owner)

A Reddit reply to a Hot 100 link post asked for "the biggest drops. I just want to rip and play"; the owner: every snapshot
thumbnail is half biggest rises, half biggest drops. `hotDrops` in `lib/hot100.ts` is the chart's rule the other way (the same
seven days and $3 floor, biggest fall first, from the same history); the share image draws the week's top rises beside its top
drops, and `/hot-100` lists up to 20 drops under the chart. Nothing new is read. `tests/hot100.test.ts`.

## 2026-11-20: A Santa hat on the logo and lights under the header

**Owner, 2026-11-20:** "change the logo for all of our websites so that it's Christmas themed now. Put a Santa hat on top
of the logos … and add some decorations here and there, like some Christmas lights … and yeah, Santa Claus." The owner
asked for hats and lights by name, so they come back after the 2026-11-08 tone-down, kept to the header.

- The logo mark wears a Santa hat (class `xmas-cap` on its wrapper), a string of lights hangs under the sticky header
  (`xmas-garland`), and the home page's gift-guide line, where there is one, gets a small Santa. All of it is the
  `xmas-logo` block in `globals.css`, the same block on every Compare site (RiftCompare's DECISIONS has the history).
- CSS only: three inline SVG data URIs (~2.5 KB of stylesheet), no request, no script, no animation. Every piece is
  `position: absolute` and `pointer-events: none`: no layout shift, no tap caught, nothing in the server HTML changes
  but two class names, so titles, metadata and structured data are untouched. Favicons and share images are unchanged.
- Off switch: `CHRISTMAS_FESTIVE_LAYER` (`lib/season.ts`, the `data-festive` attribute on `<html>`); the Christmas window
  also ends it on 27 December by itself. Remove after New Year: delete the block and the two classes.
- Off switch: `CHRISTMAS_FESTIVE_LAYER` (`lib/season.ts`, the `data-festive` attribute on `<html>`); the Christmas window
  also ends it on 27 December by itself. Remove after New Year: delete the block and the two classes.

## The Hot 100 sells, not just ranks (2026-11-20)

Reddit link posts land on `/hot-100`, and those visitors almost never clicked buy (13–19 Nov, across the network: Rift's
Reddit visitors 0.7%, MTG's 2.9%, MTG's Hot 100 0 of 732, against 12–23% from Google; the buy-clicks boardroom, move 2).
The page now has a "Shop the top risers" strip in the first screen (the top three, `SealedQuickBuy` with
`from=hot_quickbuy`), and every row carries the cheapest in-stock price in the visitor's market and a Buy button
(`HotBuy.tsx`) that opens the quick view, whose table puts eBay and TCGplayer first. Both read only `summaryOf(id).best`,
already in memory for the page: no new data read, no fetch, the page's day-long cache unchanged. Read on 27 Nov and
4 Dec as buy clickers among visitors with a reddit.com referrer; the target is 8% or more.

## One-tap price and restock alerts for anyone signed in (2026-11-20)

As MTG Compare (2026-11-19; boardroom: one-tap restock and price-drop alerts, free for all, alerts stay free). Signed in with any
account (free or Premium), the card page's alert (`components/PriceAlert.tsx`) is one button: "Alert me under <10% below today's
lowest in-stock price in the visitor's market>", with "Pick my price" beside it, or, sold out there, "Tell me when it's back in
stock". The account's token names the address (no email field; no confirmation when the address is verified). Signed out, the
ordinary form, unchanged; the server HTML is that form. Nothing saves or opens by itself.

## 2026-11-20: A "keep up" strip on the Hot 100 (owned audience)

The Hot 100 is where Reddit posts land, and Reddit visitors rarely buy (about 2.3% click a buy button, against about 19% from
Google), and a Reddit visitor who does not buy is gone. Under the first buy cards, before the chart, the page now offers two ways
to come back: the week's biggest price drops by email (the existing weekly email on RiftCompare's shared alert service, kind
"weekly", double opt-in; this site keeps no address) and the Discord hub through this site's own invite code
(`components/KeepUpStrip.tsx`). Inline, never a pop-up, no heading, a fixed minimum height so nothing moves. It is not an A/B
test: it is on for everyone. Measured as `weekly_signup` with placement `hot-100` (an existing event, no new event name) and
the invite's uses in Discord. The email promises the week's drops, which is what the weekly email sends, not the Hot 100 chart
itself.

## 2026-11-22: Bot rules never untag a real person

The owner (22 Nov): "make sure that there are literally zero false negatives when you filter bots, and false positives are okay."
A buy link sent untagged to a real person is a lost sale; a bot sent tagged costs nothing we can see. `lib/bot-click.ts` had
untagged anything with no Accept-Language, no Sec-Fetch-Mode, or a Sec-Fetch-Site of "none" or "cross-site". Real people
send all of those: iOS before 16.4 and some in-app browsers send no Sec-Fetch-*, and a link opened from Discord, an email, a
pasted URL or a translate proxy is "none" or "cross-site". "yandex" and "baidu" also matched real browsers' UAs (YaBrowser
builds, baiduboxapp). Now `looksLikeBot` (the one thing that untags) is only an empty User-Agent or a self-named crawler or
script; the header checks moved to `suspectClick`, which at most leaves a click out of the server-side click log, never the tag.
The 10-14 Nov crawler with full browser headers will reach the networks tagged again: accepted by the owner's rule.

## 2026-11-23: "Share this deal with your group chat" on the product page

`components/DropShare.tsx` (ported from DexCompare) sits under the price header: the phone's share sheet, else one line copied with
the cheapest in-stock STORE price in the visitor's market (`dropText` in `lib/share.ts`: never eBay, TCGplayer or Amazon, never
converted, "Pre-order: " when that offer is one) and this page's link tagged `utm_source=share&utm_medium=drop`. A separate component,
so ShareButton's share-for-a-deal A/B test is untouched; event `share { medium: "drop" }`.

**Why.** On 22 Nov a CA$89.99 Delta Reign ETB pre-order at Cardboard Hero took ten referral orders in 41 minutes, almost none through
a click we tracked: the store link had been pasted into a restock chat. People share drops anyway; this makes the link they paste ours.
Owner, 2026-11-23: "apply all these learnings to all the other sites". Read `share` medium `drop` and `share_visit` a week after release.


## 2026-11-23: The stores page folds, and the deal finder fits a phone

Engine change, the same as Lorcana Compare (its DECISIONS.md, same date): `/stores` shows the US first, each country by listings
matched with twelve showing and the rest behind "Show all", and a find box (`FoldFinder.tsx`); every store is still in the
server HTML. The deal finder table folds its Where, Market and Under columns into the name and price cells below `sm`, so the
price and the Buy button are on a phone screen. No URL, title, heading, prompt, banner or ad changed.


## 2026-11-23: Clicks that feel instant, on the real URLs (NavBoost)

Owner, 23 Nov: "I want the sites to be very, very fast to use ... clicking all the tabs". Ported from TCG Prices (its DECISIONS.md,
same date). `components/NavBoost.tsx`, one delegated listener mounted once in the layout, nothing in the server HTML: a same-site
link starts loading on touch-down, on a 65 ms hover and on keyboard focus (`router.prefetch`, once a visit); the main tabs are
fetched once when the browser is idle (skipped on Save-Data and 2g); and a tap draws a line on the top edge until the new page is
in. The viewport prefetch `components/Link.tsx` turns off for cost stays off (`tests/nav-boost.test.ts`). Never `/go`, `/out`,
`/api`, a sponsored link, a new-tab link or another host. Measured on TCG Prices (emulated phone, tap to first paint): a warmed
tab 871 to 567 ms. Rollback: remove `<NavBoost>` from the layout.

## 2026-11-24: Set pages take Rift Compare's set read-out (engine, from Lorcana Compare)

Engine change from Lorcana Compare (its DECISIONS.md, same date): under a set page's full card list, "About <set> prices"
and "How to read <set> prices", written from the set's own rows by `lib/set-readout.ts`; the second sealed tile grid moves
under them; a CollectionPage JSON-LD joins the ItemList. URLs, titles, canonicals and the H1 are unchanged.


## Black Friday page: one deal list, deals above the fold (owner's review, 2026-11-24)

The owner reviewed DexCompare's Black Friday page and asked for the changes "urgently" on every site: deals above the fold with a
one-line intro, one list with a toggle, a discount badge on every row, filters and sort, sticky section chips, per-row freshness,
delivered price, a sparkline, one affiliate disclosure, aligned rows, the store button primary and eBay a text link, bigger
thumbnails, one slim alerts bar, phone rows with 44px targets, and click and scroll tracking per section. Engine change, made in
Lorcana Compare and Cyberpunk Compare together (YGO Compare and TCG Prices carry the same list in their own copies).

- The page's lists (US "under TCGplayer", each country's "under other stores") are ONE list (`lib/sale-deals.ts`,
  `lib/sale-deals-data.ts`, `components/SaleDeals.tsx`). Each row is the cheapest in-stock store price for a product in one country,
  and both savings are measured against that price; the toggle ("Under TCGplayer" / "Under other stores today") picks the basis,
  a country select picks the market (the visitor's own once the page loads; the server HTML is the US). The struck price is that
  basis's reference, labelled for screen readers, never "was". The strongest 48 rows per country and basis ship to the browser.
- A row whose store was read more than 12 hours ago says so (the store's `meta.stores[...].at`). Delivered price only where the
  store's shipping was read. The sparkline is the country's cheapest in-stock store price per day (`data/store-lows`), 30 days.
- Clicks go through `/go` with `from=<page>_list` (and `_list_ebay`); `bf_section` counts each section's first view, `bf_filter`
  each filter used. The alerts bar after the fifth row: email (the weekly list), Discord, Telegram.

## 2026-11-24: The owner's UX review, ported from DexCompare (no interrupting prompts, honest price age, sort and filter, typo search, one promo line, stores first, Shortlist)

The owner reviewed DexCompare on 2026-11-23 and asked for the fixes site-wide, urgently (DexCompare DECISIONS.md, "The owner's UX
review", P0 to P2). What fits this site:

- **No interrupting prompts (P0 1).** The rating card, the return nudge and the leave nudge ask `visitorBusy()` (`lib/visitor-busy.ts`:
  a focused text field or a key in the last 5 s) at the moment they would open, and take the visit's ONE prompt slot
  (`claimPrompt`, sessionStorage `prompt-slot`): a second self-opening card in the same visit stands down. Pinned by
  `tests/ux-review.test.ts`.
- **Honest price age (P0 2).** The import runs daily but the site releases weekly (owner, 2026-11-19), so the live prices are up to a
  week old by design. "Prices checked …" turns amber past 12 hours and says stores may have changed since; the FAQ and the card page
  say "read every day, published weekly" instead of "updated every day". The ops monitor's new "Live prices age" check reads the live
  `/prices.json` and fails red past 8 days (a missed weekly release); the daily import keeps its 30-hour check. A 12-hour alert as
  DexCompare has would be red every day on a weekly-release site; daily releases again are the owner's call (cost, 2026-11-19).
- **Sort and filter on every listing (P0 3)** of 8+ products (`GridControls`, `lib/grid-sort.ts`): recommended (the page's own
  order), price both ways, % under TCGplayer (the cheapest in-stock US store against TCGplayer's market), newest set; set, price band
  and in stock only. Browser only: the server HTML keeps one order (P0 4), and the ads stay under the grid.
- **Typo-tolerant search (P0 5).** `/api/search` drops a word of the game's own name that stops every match, then swaps each word the
  catalogue does not know for its nearest catalogue word (`lib/fuzzy.ts`: 1 edit for 4-6 letters, 2 for 7+, a swap counts once), and
  says "Showing results for …". "BB" means booster box. Nothing at all: the most widely stocked sealed products, labelled as popular,
  never a dead end. `search_zero` and `search_fixed` events record it (item 24).
- **One promo line above the title (P0 6).** The sale line OR the pre-order line, never both, and the sale line closes with ✕ for 7 days.
- **Stores first, marketplaces below (P1 10)** on the product page: the store rows lead, cheapest first, and eBay, TCGplayer and Amazon
  follow under one "Marketplaces · Ad" line; a marketplace that IS the best price still leads. The eBay call-out moved under the table. This reverses the 2026-11-17 pinned-at-top order
  for the product page only; the quick view keeps it.
- **One primary action per row (P1 11):** the thumbs are hidden on phones. **The cart is the Shortlist (P1 12):** every label says
  Shortlist / Save, and the drawer says "Prices you saved. We sell nothing: you buy at each store on its own site." every time; the
  empty one points to today's deals (P2 18).
- **Jump links (P1 13)** on the product page: Prices, History, Facts. **One discount label (P1 8):** the home page's deal rows say
  "% under TCGplayer" with the definition on hover. **Reliable images (P1 15):** a failed image is tried once more after 1.5 s, then
  hidden behind its plate (`ImageRescue`). **Accessibility (P2 21):** a visible focus ring everywhere and a reduced-motion catch-all.
- Not done here: delivered price by default (P1 9: per-store shipping is not in this site's data), visual set logos (P2 17).

## 2026-11-24: Daily releases again (owner)

The owner, asked after the UX review whether weekly releases were worth the stale prices: "we definitely want as much
price recency as possible." So every day's `refresh-prices.yml` data commit carries `[deploy]` again (one build a day,
still under the 12-hour gate in `scripts/vercel-ignore-build.sh`), reversing the weekly release of 2026-11-19.
`production-deploy.yml`'s fallback runs daily and releases only if nothing has in 26 hours. The ops check "Live prices
age" is red past 36 hours (was 8 days), and the home FAQ and card page say prices are published the same day. The amber
CheckedAgo past 12 hours stays. Cost: about six extra builds a week per site, inside the $5–6 a day Vercel cap.

## 2026-11-25 — Fiverr usability review, ported from TCG Prices

A paid tester's think-aloud on TCG Prices (tcgcompare DECISIONS.md, 2026-11-25) asked whether we compare every store or only the
ones that pay us, and found the product page's top too wordy. Ported here: under the price table, "Every store we track is
listed, whether it pays us or not, in price order" linked to /methodology; "I own this" (its hint now a tooltip) and "Share deal"
(was "Share this deal with your group chat") in one row; a long one-word store name wraps instead of pushing the price table
past a phone's edge. Cart and watch wording wait for their A/B verdicts.

## 2026-11-26: The header's string of Christmas lights is removed (owner)

Owner, 2026-11-26: "I don't really like the Christmas lights on the very top." The string of lights hanging under the header
(2026-11-20) is removed on every Compare site: the `.xmas-garland::after` rule is gone from the `xmas-logo` block in `globals.css`
and the class is off the header. The Santa hat on the logo stays, and nothing else of the Christmas layer changes.

## 2026-11-25 — Best Basket prices only what can be ordered today

Ported from Rift Compare (its DECISIONS, 2026-11-25), where a Premium member was sent for two weeks to a store whose checkout
said the card was sold out. `basketUsable` (`lib/tools.ts`) keeps an offer in Best Basket only when it is in stock, not a
pre-order, and from a store whose last good read (`meta.stores[key].at`, which a failed read leaves at its last success) is under
`BASKET_MAX_AGE_H` (48h). Card pages keep showing a store's carried rows as before; only the plan that tells someone to buy now
drops them. eBay and TCGplayer rows come from their own passes and are not store reads. `tests/basket-usable.test.ts`.

## 2026-11-25: The home banners mid-page, and a TCGplayer column in the empty right side of a very wide window (owner)

The owner, 2026-11-25, on a desktop: "Why are the display ads at the very bottom of the site? … there's so much space on the left and the
right side of the website." (YGO Compare #267 and the other card sites.)

- **Home page:** the eBay and TCGplayer banner pair moves from the foot of the page to right after Today's top deals (the products the
  visitor came for), before the reviews, guides and FAQ. Never under the hero. Card, set and list pages keep it under their own content.
- **Gutter column** (`components/GutterAds.tsx`, `.gutter-ads` in globals.css; engine code, the same in Lorcana and Cyberpunk Compare):
  the left of a desktop page is the menu, so ONE labelled TCGplayer column goes in the empty right-hand gutter, from 1800px wide (the
  first width with room right of the 15rem menu and the 1280px page). It sits absolutely inside `<main>`, just past the page's right
  edge (14px clear), with a sticky card under the header, so it never covers or narrows the page, the header or the footer. Browser only
  (CLS 0), the same CDN-held `/api/rails` answer the banners read, labelled Ad, rel sponsored through /go under `gutter-tcg`, never
  Amazon or eBay, never for ad-free members or on the ad-free pages. Its tiles start after the banner's four.
- **Read:** gutter-tcg clicks per 100 desktop visitors; if desktop store buy clicks per visitor fall 10%, the column goes.

## 2026-11-25: Best Basket adds the cheapest split with shipping, its plan for Premium

The owner (2026-11-25): Best Basket "on all the sites as premium". The free tool keeps everything it had: the cheapest price
of each card and one-store orders before postage. On top of that, the answer now carries the cheapest way to buy the whole
list WITH each store's shipping, split across stores only when that is cheaper (`lib/basket-split.ts`). It uses RiftCompare's
solver unchanged (`lib/basket-optimize.ts`), the same port as DexCompare, MTG Compare, YGO Compare and TCG Prices.

- **Shipping is borrowed, never guessed.** DexCompare and MTG Compare measure each Shopify shop's checkout every week, and a
  shop's postage does not depend on the game. `scripts/borrow-shipping.ts` (in `refresh-prices.yml`, never fatal) copies those
  measurements onto our stores in `data/shipping/borrowed.json`. A store is matched by host AND market, never by name. A store
  nobody measured is left out of the split and counted, never priced at zero. The ops monitor's "Best Basket shipping" check
  watches the file's age and coverage.
- **Rows:** the free tool's own rule (`basketUsable`: in stock, not a pre-order, from a store read in the last 48 hours), in this
  market only, and stores only, never TCGplayer, eBay or Amazon.
- **Free vs Premium:** everyone sees the delivered total and the saving. `/api/basket` returns the store-by-store plan (`/go`
  buy links, each store's shipping, the one-store order) only when RiftCompare's sister-premium status says the token is
  Premium right now. It is withheld in the response, not hidden with CSS.

## 2026-11-26: the lively look (neon on black: a grid horizon, a reticle, HUD brackets, cards that catch the light)

The owner, on the engine sites: "so dull … people aren't going to be like, wow, I found this really cool site, you should
check it out … we want it to be a very nice experience, because even though it doesn't increase the functionality, it's
like, oh, look, these sites are amazing." YGO Compare got its lively look the same day (ygocompare #268); this is the same
idea on this engine, in this site's own identity, and Lorcana Compare gets it from the same engine files in its own.

**This site's look** (`SITE.look`: `art: "grid"`): acid yellow is the shine, cyan and hot magenta the other two lights,
and the tiles take the neons in turn. Behind the home headline: a reticle of dashed and segmented rings turning slowly,
a perspective grid running to a horizon line across the hero's foot, a thin scan line drifting down, and four HUD
brackets in the corners of the page's column. The headline's yellow word keeps its neon and its flicker and gains two
ghosts of itself, cyan and magenta, that jump out of register for a blink every six seconds (CSS `content: attr(data-text)
/ ""`, so nothing is read twice). Section titles wear two slashes (cyan, magenta) where `site.css` wrote "//"; the product
photo's ring has square corners. Plain geometry of our own drawing only: no CD PROJEKT, Cyberpunk 2077 or WeirdCo logo,
key art or card design. `src/content/site.css` (the 2026-11-02 neon theme) stays and still wins where it speaks; its one
change is that `body` no longer paints the page colour under its grid, so the engine's lights show through.

- **The page glows**: three soft fixed lights behind every page (`html::before`; `body` is transparent over `<html>`'s page
  colour), a thread of light under the header and over the footer, a little light in every card surface.
- **The filled bits catch the light**: a product tile or card link gets a lit edge, a halo, a 4px lift and a band of light
  across it on hover; the hero's six trending links each take one of the six hues with a small marker; section titles
  (`.sec-title`) wear a marker and page titles (`.page-title`) end in a short bar of light; the hero search has a lit edge
  that brightens on focus; the primary button has a sheen.
- **The product page**: the photo stands in a turning ring of the three lights (`.lv-frame`, one wrapper `div` round the
  same `img`) and the TCGplayer market price is written in foil (`.lv-price`, a class on the same `span`).

**How one engine wears two looks.** Everything is in the engine and byte-identical in both repos; a site turns it on and
colours it with ONE option, `SITE.look` in `src/site.config.ts` (`art`, three `lights`, six `hues`). `lib/theme-vars.ts`
(`lookCss`, inside `themeCss`) writes them as `--lv-a/b/c` and `--lv-h1…6`, with deeper ones for the light theme (the same
5:1 rule as the brand's text colour); `app/layout.tsx` writes `data-look="<art>"` on `<html>`; the block "The lively look"
at the end of `globals.css` does the rest, every selector scoped `:where(:root[data-look])` so a site's own
`src/content/site.css` still wins a tie, and a site without `SITE.look` is exactly as before. `components/HeroArt.tsx`
draws the hero art for the chosen `art` ("orbit" or "grid": shapes, never a game's name).

**What did not change.** No URL, title, description, heading text, heading outline or JSON-LD; no block added, removed or
reordered; no prompt, pop-up or banner; no ad placement or ad style (the art keeps to the page's 80rem column, so the
window's sides stay free); no price row, its order or which button is filled; no product in the hero. The markup changes
are: `<HeroArt />` (aria-hidden, about 1.7 KB on "orbit", 0.8 KB on "grid"), `data-text` on the headline's word, the class
`lv-tiles` on the trending list, the wrapper round the product photo and the class on the price. The existing canvas of
motes (`HeroSparks`) and the Santa hat stay.

**Rules it keeps.** CSS only: no image or `url(`, no canvas, no new script, font or dependency. Motion is transform,
opacity and gradient position, slow, and every animation is inside `prefers-reduced-motion: no-preference`. Nothing
decorative is in the flow (absolute, `pointer-events: none`), so nothing shifts. Checked at 390px (no sideways scroll),
1440px and 1920px, dark and light. `tests/lively-look.test.ts` pins: no `url(`, every animation inside the motion block
and only those three properties in a keyframe, `:where()` scoping, the art hidden from readers and inside the column,
and the light theme's look colours at 4.5:1 or better on white.

Engine change, the same files in Lorcana Compare (which sets `art: "orbit"`, gold and its six inks). `engine.json` lists
two repos (this one and `lorcanacompare`); BandaiCompare left the engine on 2026-11-08 and was not touched. Before/after
pictures: `redesign/2026-11-26-cyberpunk-lively/` in the project files.

## 2026-11-26: the phone's home page, tidied (one path: the headline, the products, three deals)

**Owner, 2026-11-26:** "we should still tidy up the landing page for our sites a little bit, because I think there's just too
much going on, especially for mobile phone."

**Measured at 390px before:** 4,350px tall. Above the first product: the sale strip, the Christmas gift pill, the headline, the
bold line and five more lines of sub-text, the links, then the shelf's title, a two-line note and its link. The first product began
at about 780px. Further down, "Today's top deals" repeated the strip ("Black Friday deals · Cyber Monday deals") and
listed six deals in one column.

**Now, below 640px only:** the headline and its one bold line, then the most popular row, the sealed shelf with its tabs, three deals and the button to the rest, the
ad block (where it was, untouched), the questions. 3,699px, and the first products begin at about 550px, on the first
screen. Hidden on a phone: the gift pill WHILE the sale strip shows (one promo a page; it comes back when the strip is closed
or its season ends, by `:has([data-holiday-strip])`), the hero's sentence, each shelf's note (a link inside a note
stays), the Black Friday line above the deals, the deals after the third. The gap between sections is a little smaller.

**Unchanged:** the HTML is the same at every width, so a crawler, find-in-page and a desktop see every block; no URL, title,
heading or JSON-LD changes; no ad moves (the ads thread owns placement); from 640px up the page is pixel for pixel what it was
(checked at 640 and 1280). CSS only, in one block at the end of `globals.css` ("The phone's home page, tidied"); the hooks
are `home-tidy` (the page), `home-more` (what a phone leaves out), `home-head` and `home-deals`. The page is not 25% shorter because the ad block, the questions and the footer (about 1,900px together) were not
in scope. A shelf's title and its
"all" button now share a line on a phone where they fit.

Engine change, the same two files (`src/app/page.tsx`, `src/app/globals.css`) in Lorcana Compare (4,398px to 3,617px there).

**Read:** phone bounce (non-Reddit) and buy clickers per 100 on the home page, the week after release against the week before.

## 2026-11-26 — Member rewards on the account page

Owner (26 Nov): "we really, really need a loyalty system ... on all of our Empire websites", one that never runs at a loss. The
shared account service keeps one points balance (RiftCompare `lib/loyalty.ts`, `/api/loyalty`, DECISIONS there, "Compounding daily
streaks, and member rewards"); this site draws it in its own name on the account page (`components/account/MemberRewards.tsx`),
posting the member's token as every other account call does. A daily check-in is 1 point on day 1 of a streak, one more each day in
a row, up to 10 a day; points buy 7 days of Premium (300 points, once a month, never for paying subscribers). It loads after render,
opens nothing by itself and shows on no other page (one prompt a visit at most). Points have no cash value and never change giveaway
entries.

## 2026-11-27: The Empire design system on the engine

A visitor wrote to Compare Empire asking us to "hire a graphic designer so it wasn't giving claudeslop"; the owner asked for a
design agent to lift every site (rules in the project's `design-system/README.md`). An `empire-ds` block at the end of the
engine's `globals.css`, identical in Lorcana and Cyberpunk Compare, keeps each look's art (orbit, grid and glitch) and takes off
the generated-template tells: the wordmark and headline word in moving foil (now one solid colour), prices in foil (now ink), the
three lights washed over every page, the glow behind the headline, the soft search edge, pill radii (10px and 6px now). CSS
only. `tests/lively-look.test.ts` reads the lively block up to the design block.

## 2026-11-27 — Black Friday mode for one day (owner)

Owner, 27 Nov: "for one day, have the site turn into Black Friday mode … advertising way more about products and links". For
Black Friday in every time zone (00:00 UTC 27 Nov to 10:00 UTC 28 Nov, `lib/bf-mode.ts`) the promo line under the header becomes
one bold Black Friday bar: the Black Friday deals page, and a labelled TCGplayer sale link (/go from=bf_mode). Same
place as the line, in the server HTML, never a pop-up, fixed or floating; ✕ hides it for the visit. The browser re-reads the
clock, so a cached page reverts on time with no build; the files can go after Cyber Monday.

## 2026-11-27 — Empire design language v2, "Ledger" (engine)

The owner (2026-11-27) asked for a rework so the sites look state of the art and expert-designed, not vibe-coded. v1 (`empire-ds`)
took the template tells off. v2 (`empire-v2`, last in `globals.css`; the project's design-system/README.md) is the network's
shared look, applied the same way in both engine repos:
- **Fonts:** the self-hosted files are now Geist and Geist Mono (OFL). The `inter` / `jakarta` names stay, so
  `SITE.theme.displayFont` and `themeCss()` read unchanged.
- **Surfaces:** each site's `inkDark` / `pageDark` are the shared neutral near-black greys. The brand colour stays for what
  you press, and each look keeps its art.
- **Tiles and tables:** product photos sit on the paper plate. A tile's price is mono and in ink. Table heads are mono and
  uppercase. The scroll entrances are off.
- **Unchanged:** buy-button fill. No word, order, URL, heading or ranking changed.

## 2026-11-27 — Penny, the mascot who suggests a first search

Owner, 27 Nov: "cute little things that are smiling, welcoming, inviting … a little mascot saying, hey, search this term
here … people really like being told what to do". Penny, a smiling ginger cat who waves (our own flat SVG, no game or
character art), sits under the home page's search with "New here? Search your first item. Try one of these:" and three
example searches for this game. A tap types the example into the search box and runs it (a plain GET form is sent).
`components/MascotGuide.tsx` is the same file on every card site; only the examples differ.

- Inline in the hero, server-rendered, no layout shift. Never a pop-up, an overlay or a second prompt (one prompt per visit).
- One short wave on load and on hover, none under reduced motion. Neutral bubble that reads on dark and light.
- The h1, title, meta, URLs and order of the page are unchanged; the hero gains one line of text and three buttons.

## 2026-11-27 — Black Friday mode runs to the end of TCGplayer's sale (owner)

The owner asked the same day for "a lot more effort this weekend into Black Friday and Cyber Monday … capture this
opportunity with TCG Player", so the bar (`lib/bf-mode.ts`, `BfModeBar`) no longer stops at 10:00 UTC on 28 Nov: it runs
until 04:00 UTC on 1 Dec, when TCGplayer's sale ends (11PM 30 Nov New York). Its label follows the weekend (Black Friday,
Cyber Weekend from 28 Nov 10:00 UTC, Cyber Monday from 30 Nov 05:00 UTC), and on Cyber Monday it links the Cyber Monday page.
Same place, same ✕, no pop-up; it still switches itself off with no build. Delete the files after the sale.

## 2026-11-27 — "Sale: 10% store credit" on the TCGplayer row while its sale runs (owner)

The first hourly read of Black Friday (27 Nov, 00:00 to 12:00 UTC) had buy clickers up 48% across the card sites, but TCGplayer
was only 9 to 20% of them, and the owner asked to "capture this opportunity with TCG Player". So TCGplayer's own row in every
product price table carries a small chip saying what its sale is (`TcgSaleChip`, 9AM 27 Nov to 11PM 30 Nov New York time,
`lib/bf-mode.ts`). It is drawn only in the browser after the clock is read, so cached HTML never shows it outside the sale. It
ranks nothing and marks no row the cheapest. Delete it with the bar after the sale.
- Released urgently on 2026-11-27 (owner: "deploy it urgently"), from main once the 8-hour gate opened.

## 2026-11-27 — TCGplayer's sale card, once a visit, to the end of its sale (owner)

The owner asked for "a pop-up on every single website" for TCGplayer's Cyber Weekend sale, naming the 10% store credit and
"some items to get started". `TcgSalePopup.tsx` (drawn by `HolidayStrip.tsx` beside the Black Friday bar) is a small labelled
Ad card in the corner, or a short sheet along the bottom on a phone: no backdrop, nothing blocked, ✕ or Escape closes it for
good. It opens only while the sale runs (`tcgSaleOn`, 14:00 UTC 27 Nov to 04:00 UTC 1 Dec), nine seconds into a page, never
while a text field has focus or a key was pressed in the last five seconds, and only when it can take the visit's one prompt
slot. Its three links are this site's own tagged TCGplayer searches; no eBay and no Amazon (pop-ups are TCGplayer only). It
is off by itself when the sale ends. Not on Compare Empire, KaeYoung or ScentCompare: TCGplayer sells nothing they compare.

## 2026-11-27 — The rating card no longer asks on its own

Owner, 27 Nov: "make sure that users have a good experience … not too many pop-ups … the feedback pop-up on Rift Compare
can be taken down a little because we already have enough feedback". The rate-us corner card never opens by itself any
more (`AUTO_ASK = false`); a "Rate us" link still opens it. During Cyber Weekend the visit's one prompt goes to the sale card.

Released at 22:41 UTC: TCGplayer's sale card, owner asked for urgent releases.

## 2026-11-28 — The offer calendar: the sale bar and card keep running after Cyber Weekend

The owner, 28 Nov: the Cyber Weekend bar and TCGplayer's sale card brought a record day of TCGplayer earnings, so "keep the
banners going and the pop-ups going" after the sale. From the end of TCGplayer's sale (`BF_MODE.end`, 04:00 UTC 1 Dec) the same
bar, and on the card sites the same card, carry `lib/offer-calendar.ts`: the season in New York time (Christmas from 1 Dec, last
orders from 14 Dec, after Christmas from 26 Dec, the new year 1-7 Jan, everyday deals the rest of the year), a site's own dated
event when it names one, our own page for each, and only a partner offer its own help pages state as standing (TCGplayer: free US
shipping on Direct orders over $50, help.tcgplayer.com "Buying from TCGplayer Direct", read 28 Nov). Never an invented discount,
code, credit or countdown (`tests/offer-calendar.test.ts`). The card keeps its rules: once a visit, the visit's one prompt slot,
never while typing; after the sale its ✕ keeps it away for 7 days instead of for good. Both re-read the clock in the browser, so the
switch needs no build. Change a partner line only after reading its page again.

## 2026-11-30: LAST CHANCE on TCGplayer's final day (owner: "make it bright and flashy, very urgent")

Cyber Monday in Sydney (owner, 2026-11-30): "a pop-up on all our websites … last day to get 10% store credit for every TCG player
purchase … moving … last chance, last chance". From 2026-11-29T20:00Z (`BF_MODE.lastChance`) to the sale's end (04:00Z 1 Dec) the
existing TCGplayer card (`TcgSalePopup`) turns into the LAST CHANCE card: a red scrolling "LAST CHANCE" marquee, a flashing border, a
"Sale ends in 31h 05m 09s" countdown that ticks off the real clock and removes the card at zero, and TCGplayer's own two or three
tagged links. The bar's chip flashes LAST CHANCE on the sites that carry the sale link. Facts claimed are only TCGplayer's own (10% store
credit, 11PM New York time on 30 Nov, from its Impact affiliate email of 17 Nov and its banners). It keeps every UX rule: once a visit
(the same prompt slot), never while the visitor is typing (opens 5 s in rather than 9), no backdrop, nothing moved, no eBay or Amazon
link, affiliate tags untouched, `prefers-reduced-motion` stops the movement. One deliberate exception to "closed for good": the earlier
✕ does not keep THIS card away, because the final push is a new message; its own ✕ keeps it away for six hours. The offer calendar
takes over after the sale as before. The files can lose the last-chance code after 1 Dec. `tests/bf-mode.test.ts`.

## 2026-11-30 — The offer calendar knows the year's named shopping days (owner)

Bill (2026-11-30): "make sure we are prepared for these". `offerPhase` (lib/offer-calendar.ts, the same file in every site) now
names the shopping days that have a fixed rule: Black Friday to Cyber Monday (from 2027, the day after the fourth Thursday of
November; the year BF_MODE runs TCGplayer's own sale it keeps the slot), Green Monday (second Monday of December), Boxing Day,
Lunar New Year (published dates in `LUNAR_NEW_YEAR`), Valentine's Day (9 to 14 February) and Singles Day (11 November). The
chip and the TCGplayer card's headline follow it; the words still claim only TCGplayer's standing offer. A sale whose dates its
organiser announces each year (Prime Day, Click Frenzy, EOFY, a partner's own promotion) is never guessed: a standing weekly
watch adds it as a site's OfferEvent or a new BF_MODE once it is published.

## 2026-11-30: The sale card sits above the buy bar on phones (Click Integrity)

TCGplayer's sale card (`TcgSalePopup`) is fixed to the foot of a phone screen at z-index 60, exactly where the product page's quick-buy
bar sits, and it stays until ✕: it hid the bar's buy button. On DexCompare, phone store clicks per visit fell from about 0.50 to 0.30
(and 0.18 under LAST CHANCE) from the day the card shipped, while TCGplayer clicks only rose from 0.05 to 0.10. Now, while the bar shows,
the card's bottom edge sits above the bar (globals.css): both stay on screen, and the card's rules (once a visit, never while typing, ✕)
stand. Owner, 2026-11-29: deploy sale work urgently and ignore the deploy limits. `tests/tcg-card-buybar.test.ts`.

## 2026-11-30 — The TCGplayer sale card never covers a bar at the foot of the screen

On phones the sale card (TcgSalePopup) is a sheet along the bottom at a high z-index. On Dex it hid the quick-buy bar from 28 Nov and phone store clicks per visit fell by about a third (Click Integrity). While the card is open it now checks the bottom edge every 600 ms. Any fixed or sticky bar there (a quick-buy bar or a dock) lifts the card above it. The same code is on every card site, because each has its own bottom bars. Rides the next release: the CSS lift (Click Integrity, same day) already shipped for the quick-buy bar, and its !important rule wins where both apply.

## 2026-12-01 — Premium keeps the ads (owner)

The owner found that "no ads" was a Premium perk while most new accounts were on a free pass or the free week, so those visitors saw no eBay or TCGplayer links at all. Those ads are useful to a buyer and are the sites' income, so **members see every ad**. The `data-adfree` flag is never set now (the boot script is empty, the sync only clears a leftover one) and every "no banner ads" / "ad-free" line is gone from the Premium copy. The pop-up rules still hold: one a visit, never while typing, no eBay or Amazon in pop-ups.

## 2026-12-01 — Christmas gift ideas in the TCGplayer card (owner)

Bill (2026-12-01): after Cyber Monday the site should be poised around Christmas, with pop-ups that carry suggestions. From the end
of TCGplayer's sale through the offer calendar's Christmas phases, the TCGplayer card is a big, calm gift guide: the calendar's words
(TCGplayer's standing offer only) and four gift ideas, each a tagged TCGplayer search. Once a visit, never while typing, nothing flashes.

## 2026-12-01: The sale bar's paid link is its button

Owner (1 Dec): "make the see the deals underlined and the ad the actual button for all sites". The partner link (eBay Daily Deals or
TCGplayer's standing offer) is the yellow pill with its "Ad" label inside; our own deals page is an underlined link. Released urgently on the
owner's go (decision card, 1 Dec 07:36 UTC).

## 2026-12-02: "Share this deal" button retired

The group-chat share button under the best price (DropShare, 23 Nov) logged 2 shares and 0 visits from its links across all nine card sites from 23 Nov to 2 Dec, including Black Friday and Cyber Weekend. Product & UX rule (24 Nov handover): near zero after Cyber Weekend means remove it to cut clutter (UX guard, Bill 23 Nov). The component and its mount are gone; the text helpers in lib stay (tested, cheap) in case a share idea comes back as a test. The regular Share button is unchanged.

## 2026-12-03: eBay, TCGplayer and Amazon lead the one price table again (owner)

Owner, 2 Dec (all sites): "eBay and TCGplayer should behave exactly like the other store prices … except they have an extra best price tag
(if they are), are always shown on top, and have coloured buttons." This reverses the 2026-12-02 "cheapest first, marketplaces in a labelled
block below the stores" (BUG-02, `below` in `PriceTable.tsx`). `lib/price-rows.ts` `display` is again the pinned eBay and TCGplayer rows
first, then a stale marketplace row, then the stores by delivered total, then out of stock; Amazon (a live price from its own API only, never
a non-API number) sits right under the last pinned row. The Best price tag stays on the truly cheapest row, whichever it is. Rows keep the
store layout, cart button, stock age and the "Ad" label; eBay and TCGplayer keep their blue buttons. Links, tags and rel="sponsored" unchanged.

## 2026-12-03: The pop-up advertiser test, TCGplayer's card against live eBay listings

The owner (2026-12-03): "change the pop up ad from TCGplayer to eBay listings across all sites and see if that gives us more
revenue". An explicit, one-off override of the standing "no eBay in pop-ups" rule, for this test only. Only a split can show
whether eBay earns more, so it is 50/50 by visitor, not a switch (RiftCompare DECISIONS.md, 2026-12-03, has the full entry).

- `lib/popup-arm.ts` + `lib/popup-ab.ts`: the corner card (`TcgSalePopup`) is `tcg` (today's) or `ebay` for half the visitors,
  sticky in localStorage `pop-arm`, 3 Dec 03:00 to 10 Dec 03:00 UTC (`POPUP_TEST`), then everyone is back on TCGplayer's card.
  The eBay arm keeps every rule of the slot (once a visit, never while typing, the visit's one prompt, no backdrop) and shows up to
  four live eBay listings from this site's own day-old eBay data (/api/rails): no new eBay call. Labelled "Ad · eBay", rel sponsored,
  its own EPN placement (`from=ebay_popup` on /go), never Amazon. A market with fewer than two listings shows TCGplayer's card and is recorded
  `ebay_empty`. The last-day Cyber Monday card is never part of it.
- Measured with `popup_shown {arm, site, market}` and `popup_click {arm, site, kind}` (3 properties each) and the networks' own
  custom id per placement; read on 6 Dec (first) and 10 Dec (earnings per exposed visitor). Keep eBay: `popupArm()` returns `ebay`.

## 2026-12-03 — A released sealed product asks to be indexed only with two or more stores (engine, from Lorcana Compare)

Ported from Lorcana Compare's entry of the same day (Search Console review after the November core update): `cardAsksIndex`
lets a released sealed product ask to be indexed only when `SEALED_INDEX_MIN_STORES` (2) stores sell it, unless search
already finds it or its set is upcoming. Here that takes 6 of 18 sealed pages out of the index and sitemap on 3 Dec. The
pages stay live, linked, noindex, follow. The same sync brings over Lorcana's 2026-11-29 rule (an unpriced, unlisted
pre-order sealed page waits for a price, a store or search demand), which had not reached this repo.

## 2026-12-03: The Premium trial copy is gone (owner)

Owner, 3 Dec: the Premium card trial converted badly and the free week / 3-day pass already give a taste, so it is off network-wide. RiftCompare's checkout (which this site's Premium panel opens) now charges the plan at once (TCGEmpire, `PREMIUM_TRIAL_DAYS` = 0), so every "14 days free", "Start free trial" and "not charged until day 15" line here is replaced by plain Premium copy (US$4.99 a month or US$39.99 a year, cancel any time). Trials already running are unchanged. Merge with the TCGEmpire change so the copy and the checkout agree.

## 2026-12-03 — Pop-up ads off on every site (owner)

Bill (2026-12-03): "are the pop up ads getting any clicks on our websites? if not then get rid of them as they cause annoyance".
Measured in Vercel Web Analytics and the earnings tags. Since TCGplayer's sale ended (2 Dec 06:00 UTC to 3 Dec 21:00 UTC) the
corner card brought 9 buy clickers across Rift, OP, MTG and Dex together (Rift 0, OP 2, MTG 2, Dex 5) against about 640
buy clickers on those sites; the eBay vs TCGplayer test (from 3 Dec 03:00 UTC) showed the card to about 500 visitors for 5
clicks (1%: TCGplayer arm 3, eBay arm 2), far too few to ever read by 10 Dec. In 30 days, pop-up tags carried 5 TCGplayer
sales (A$52.54, nearly all in the Cyber Weekend sale) and no eBay sale; the deals pop-ups (KaeYoung, Scent, Figure, Compare
Empire, Cam, Motor, Wargame, Wax) and BrickCompare's corner promo send no click event and carried no tagged sale. Threshold:
a pop-up stays only if at least 2 in 100 visitors who see it click, or it earned A$20+ in tagged sales in the last 7 days
outside a sale. None passed, so the switch (`CORNER_CARD_ON` / `DEALS_POPUP_ON` / `PROMO_POP_ON`) is false. The sale bar,
in-page offers and price rows stay. The test ends early with no winner. Turn one back on only for a real sale, and measure it.


## 2026-12-03: Ad placements that get no clicks are switched off (owner)

Bill (2026-12-03): "can we also remove any of the other ads that aren't getting clicks pls", after the pop-ups went the same day.
Measured over 19 Nov to 3 Dec in Vercel Web Analytics (buy_click by placement) and over 30 days in the earnings tags. The banner
pairs, gutter columns, phone docks and strips drew about 1 clicking visitor per 1,000: DexCompare 21 of 20,352 visitors for its
banner pair and 15 for its gutters, MTG Compare 23 of 41,525 and 5, RiftCompare 18 of 6,473 and 4 (dock 3). Their 30-day earnings
across every site were about A$70, most of it in the Cyber Weekend sale; most sites' blocks earned nothing. The bar is the pop-ups'
one: a placement stays only at 2+ clicks per 100 viewers or A$20+ a week outside a sale. None of these passed, so each has an
`*_ON = false` switch at the top of its component (mounts left in place, so turning one back on is one line). What stays: the price
rows with eBay and TCGplayer at the top, the sale bar, the quick view's eBay and TCGplayer pair where it earns (DexCompare: 186
clicking visitors and about A$100 in 30 days), and the heavy-ad test's own placements until it is read on 10 Dec. Ads that stay are
shown to everyone, Premium included.

## 2026-12-04: The offer bar shows only on dated sale days

Owner, 2026-12-04 ("yep lets change it then please"), after the 3 Dec read of the top bar. Over 30 days the bar's paid
TCGplayer button drew about one click per 1,000 visitors (Dex 6 of 9,184 visitors in the sale and 4 of 5,977 after it,
MTG 4 of 4,830 and 1 of 1,914, Rift 4 of 961 and OP 3 of 355 after it). Its tagged earnings were A$0. What the bar was
worth came from sending visitors to the deals pages during the sale (Dex deal pages ~1,100 visitors with 287 buy
clickers, MTG ~950 with 112), and that traffic fell away once the sale ended.

So `offerBarDue` (lib/offer-calendar.ts) now decides whether the bar shows at all. It shows for the site's own event,
on a named sale day (Black Friday, Cyber Monday, Boxing Day), or, on a TCGplayer site, while TCGplayer's Christmas
order-by date is still ahead. Any other day there is no bar. `offerBarPaid` allows the paid button only beside that
order-by date. The TCGplayer sale card (pop-up) is unchanged. This replaces the 28 Nov rule that the bar runs all year.

## 2026-12-05: Paid rows blend in as ordinary price rows

2026-12-05, owner (Bill): paid rows blend in as ordinary price rows at the top; only the Best price tag and a small Ad tag remain; no coloured or larger pinned rows.

The eBay, TCGplayer and Amazon rows keep their place above the stores and wear the store rows' button classes. A paid row is never tinted, and the TCGplayer and eBay buttons are no longer coloured apart from the stores'. The "Sponsored" labels on the strips near the table are now "Ad".

## 2026-12-05: Cyberpunk fixes ported into the shared engine; game text moved to site.config.ts; both synced

Cyberpunk's engine-only fixes are now in the shared engine, ported into the Lorcana copy first and then synced to Cyberpunk (the two engine.json
file lists are identical). Ported from Cyberpunk: the bot-click strip of affiliate parameters (`stripAffiliateParams`), the HEAD probe on `/go`,
the Fetch TCG match by character name, the delivered-total wording and the paid rows' store-style buttons and Ad tags, and the larger tap targets. Game text moved to `site.config.ts`: `directReferrals` (Lorcana keeps its two Cardboard Hero codes; Cyberpunk has none), `fetchTcg` (game id and foil finish, and Cyberpunk's probe set), `popupSite`, and `christmas.guideHref` / `guideMore`. Lorcana's decisions are kept: no quick view ad carousel (`QuickAds` removed), ads on every page (no `AdRouteGate`, no ad-free paths, `AdFreeSync` deleted), and the TCGplayer data notice in the footer. Cyberpunk's `AdRouteGate`, `QuickAds`, `ad-free-paths` and their tests are removed by the sync. `scripts/probe-lorcana-stores.ts` and `tests/promo-set-copy.test.ts` are Lorcana-only, listed in `engine.json` `exclude`.

## 2026-12-07: The logo is back on desktop, and Share no longer squeezes a product's name on phones

PR 278 (6 Dec) dropped the left rail, which was the only place the logo and home link were drawn from 1024px up: the header's own logo was
`lg:hidden`. Desktop visitors had no logo and no home link. The header now draws the logo at every width (measured 360 to 1920px: the
row fits). On a phone the wordmark shows its first word below 440px (it was clipped mid-word), and the product page's title row wraps so
"Share · get a deal" drops under the name (the name was one word a line beside it). Engine files, byte-identical in the sister repo.

## 2026-12-07: Two blog posts on what buyers are clicking (owner: more guides on every site)

`/blog/cyberpunk-tcg-gift-guide-what-to-buy` and `/blog/cyberpunk-tcg-retail-booster-box-price-now`, picked from the 7-day buy clicks
in `data/demand.json` (the Retail box, then the Beta box). Every figure is a price token; pack counts are the ones the pack-count post
already states. Site-only content, not engine files; the launch-week post links both.

## 2026-12-07 — Advertise with us: Bronze, Silver and Gold packages for companies

Owner: "an advertise with us page and tiers for companies ... priced appropriately for pretty much all of our websites ...
connected with Stripe". He approved the prices the same day.

- `/advertise` (in the footer and the sitemap) is the companies' page: this site's real 30-day audience, the one ad format,
  the three packages with their prices, the rules and the questions, with FAQPage, Service and BreadcrumbList data. It
  links no other site of ours.
- This site stores nothing and takes no payment: the forms post to RiftCompare's shared service (as the price alerts do),
  which opens Stripe Checkout, holds the card until the owner approves the ad, and publishes approved ads in a feed.
- `components/advertise/` and `lib/advertise/` are copies of RiftCompare's files (`Specifxx/TCGEmpire`,
  `components/advertise/`, `lib/sister-ads/`): prices and audience numbers change there first, then here. The charge is
  always RiftCompare's price, shown again on Stripe.
- One advertisers' box above the footer (`SponsorAds`), drawn in the browser from that feed, nothing while there are no
  ads: Bronze on browse pages, Silver also on the home page, Gold also on product pages and first. Always labelled Ad,
  never in a price table, never a best price or a deal, never changing store order.

## 2026-12-07: Ready for the December core update: "Is it worth it?" is written from each product's own data

Owner, 7 Dec: "we need to be well prepared for the next core update" (Google pre-announced a December 2026 core update on 24 Nov).
November's update erased card pages of 1,000 to 2,500 visible characters across the network (this site's card pages earn 54
impressions in 90 days from 148 sitemap URLs) and kept the ones carrying their own data.

- The card page's one-sentence "Is it worth it?" is now `lib/buyer-read.ts` (`buyerRead`, a copy of YGO Compare's file of 23 Nov,
  pure, `tests/buyer-read.test.ts`): where to buy by market, stock depth, the tracked price range with dates, the set's release.
  Nothing is asserted without data on that render; no currency is converted; eBay, TCGplayer and Amazon are never counted as
  stores. Server HTML; no URL, title or robots change. An engine file, byte-identical with Lorcana Compare's.
- The network's daily core update watch and playbook live in `Specifxx/TCGEmpire` (`core-update-watch.yml`,
  `docs/core-update-playbook.md`): nothing structural ships here while an update is rolling out.

## 2026-12-08: TCGplayer side rails show sealed products, most popular first

Owner, 8 Dec: "for the TCGplayer banner ads can we have it all be sealed products instead of cards? And make it most popular first
at the top for both sides." The live TCGplayer ad is the pair of side rails (`GutterAds.tsx`; the banners and the dock are off). `/api/rails`
now answers its TCGplayer list with `sealedRailAds` (`lib/card-ads.ts`; eBay's list for the dormant block and dock is unchanged): sealed products only (no inserts) with TCGplayer's in-stock row, market
price and a photo, ordered by `rankItems` over `productFacts` (lib/home-demand.ts: page views and buy clicks from data/demand.json
times what a click can earn) with exploration off. The rails deal the ranked tiles alternately (`splitSides`): first top left, second
top right, five a side; no tile is held back for the switched-off banners (`pastBanner` is gone). Links (`/go`, `gutter-tcg`), the
tiny Ad label and the width gate are unchanged; the on-page card strips (`cardAds`) are untouched.

## 2026-12-08: TCGplayer side rails rank by strict popularity

Follow-up to the entry above (owner: "most popular first"): the rails' order is now page views + buy clicks × CLICK_WEIGHT from
data/demand.json, highest first. The home-rank value (price, stock, newness) only breaks ties and orders products nobody has viewed
yet, so a dear or new product no longer jumps a more viewed one.

## 2026-12-08: a TCGplayer strip for phones, where the rails do not fit

Owner: "TCGPlayer earnings have dropped and I think it's because the ads aren't showing on mobile phone." Since the banners and the
dock went off (2026-12-03), the only TCGplayer ad block was the side rails (GutterAds), which need 1440px: phones, tablets and small
laptops saw none. Now, under GUTTER_MIN and only there, InlineAds' existing mount points (no new placement, still below the page's
content) draw ONE TCGplayer block: the rails' own sealed picks, most popular first (`sealedRailAds` through /api/rails, one request
shared with the rails: `loadRails`), up to 8 tiles, a small "Ad", rel sponsored, tagged `<page>-phone-tcg` / `-all` on /go. Height
reserved in the server HTML and hidden from 1440px by CSS (CLS 0); nothing is fetched on a wide window; TCGplayer only; never floats.
`PHONE_TCG_ON` is the one switch (`tests/phone-tcg-ads.test.ts`). Read 22 Dec: `-phone-tcg` clicks per 1,000 narrow visitors against
the 2 per 100 viewers bar of 2026-12-03; switch it off if it earns nothing.

## 2026-12-09: the phone TCGplayer strip runs up to where the rails are really drawn (1748px)

Review of the entry above (Fable, the owner's big-change rule). The rails are mounted from 1440px but globals.css hides them up to
1747px (the space beside the page is too thin), and the strip hid itself from 1440px: a 1440 to 1747px window, most laptops, showed
no TCGplayer ad block at all. The strip now shows below `GUTTER_SHOWN` (1748, GutterAds.tsx), the width the rails are actually drawn
from; `tests/phone-tcg-ads.test.ts` pins it to the stylesheet's media query. Nothing else changes.

## 2026-12-09: Long price lists: the cheapest ten, then the tools (engine; ported from DexCompare)

Owner, 9 Dec: "some items have 100+ price rows … optimise and allow users to filter whilst keeping our eBay, Amazon and TCGplayer ones
visible". DexCompare measured it (88% of its buy clicks on products with 50+ store rows); on this engine 1,369 Lorcana and 140 Cyberpunk
products have 13+ offers across markets (most 209). Same rules as DexCompare's entry (`lib/row-filter.ts`, `components/RowFilter.tsx`),
drawn in `PriceTable`: on the full page only (not the quick view's cap, not compact lists), from 13 store rows the pinned eBay,
TCGplayer and Amazon rows stay untouched, then a tools bar (Find a store, In stock on by default, Free shipping where known, and
"N in stock · low to high"), then the cheapest ten in-stock stores and "Show all N". The In stock chip replaces the out-of-stock fold
on those tables. Paid and stale TCGplayer rows are never filtered; order, Best price and Ad tags unchanged. One `rows_tool` event a
visit per tool.

## Phone ads at the top, in the first screen (2026-12-10)

Owner: "Mobile phone ads for our websites must be near the top … not near the bottom … should appear without having to scroll."
The phone TCGplayer strip of 2026-12-08 sat under each page's content, so phones saw it only after scrolling. Below md (768px) a
compact 116px row now sits at the top of every page, under the header (`PhoneTopAd`): the same rails' sealed picks, most popular
first, small Ad label, rel sponsored through /go under `<page>-phone-tcg-top`, height reserved in the server HTML (CLS 0), never
fixed, TCGplayer only. The lower strip now starts at md, so a phone sees one TCGplayer block. Placement only, no copy or URL change
(Google's spam update runs to about 22 Dec). Read with the 22 Dec phone read: `-phone-tcg-top` clicks per 1,000 phone visitors.

## 2026-12-11: Free listing, paid Store spotlight on all eight card sites

Owner (card, 11 Dec): stores that ask to be listed are listed free (after the usual checks) and asked for a link back; the one
paid extra is the Store spotlight, now on all eight card sites together (DexCompare, MTG Compare, OP Compare, RiftCompare,
TCG Prices, Lorcana, Gundam and Cyberpunk Compare), US$49 per four weeks after four free weeks, same price as before. No
one-time listing fee: "stores pay to be included" would need its own disclosure and would cut coverage. Paying never skips a
check, the box is labelled Ad, sits under the price table, never changes the order and is never called the cheapest. The
List your store page now says so (free listing, three months of trading, a shop we can read, link back within 14 days, the
Spotlight and its form), and the how-we-make-money copy names the Spotlight. RiftCompare's shared service
(`lib/sister-ads/spotlight.ts` `SPOTLIGHT_SITES`) holds the list; every site's box is the same `StoreSpotlight.tsx`.

## 2026-12-11: One-off Premium passes on the Premium page, and no trial copy left

Owner (11 Dec): "once-off premium access, like one day premium access for like $1 … 1 day access, 1 week access … like gym
memberships … on all of our compare websites", and no trials on any subscription. The shared Premium service (RiftCompare
DECISIONS.md, same date) now sells a Day Pass US$0.99, a Week Pass US$2.99 and a Month Pass US$6.99 to every member not on a
subscription: one Stripe payment each, never renewed, time added to the end of what is left. Here `PassOffers.tsx` draws the
passes the service sends (title, price, line), so a price changes only there: signed-in members get their own list from
`/api/sister-premium/status`, signed-out visitors the public `/api/sister-premium/passes` and a "Sign in to buy" button. A
member whose Premium is a pass (`source: "pass"`) sees "Your Premium pass", the end and the time left, no Manage billing
(there is nothing to bill), and can add time; a cached membership stops the minute its end passes (`stillActive`). The plan
notes no longer say "after your 14 free days": checkout has charged at once since 3 Dec. The funnel event keeps its name
`premium_trial_click` so the reads stay comparable.

## 2026-12-11: A pass holder can subscribe from the member card, and a repeat purchase shows its new end

Review of the one-off passes (same day). The shared Premium service always let a pass holder subscribe, but the member card had
no button for it: it now offers "Subscribe for US$4.99 a month or US$39.99 a year" under "Add more time". After paying while
already Premium (more pass time, or a plan), the page reloaded at once on the cached end and could show the old one for up to an
hour; it now waits for the new end or source. A cache written before the `source` field is asked again, as the comment said.

## 2026-12-11: The Premium plan card, its passes and the price-rise note are on the first screen

- **Owner, 11 Dec:** "the actual prices and plan and note that premium is increasing is at the very top so people can see it
  without scrolling … there should also be one off passes - it should look like how riftcompare does it"; "could be another
  tab here that says one off passes, and also have the note that premium is increasing soon there".
- **The card** (`PremiumPanel`): the price-rise note first (`PriceRiseNote`: Premium rises to US$5.99/month or US$49.99/year
  for new subscribers on 1 January 2027, the shared service's decision of 8 Dec, RiftCompare DECISIONS.md; hidden from the
  cutover, 31 Dec 13:00 UTC, on), then the tabs **Monthly / Yearly / One-off pass**, the price, the button, a "or a one-off
  pass from US$0.99" link to the tab, then the features. `?plan=passes` opens the tab (the way back from signing in to buy).
- **The passes** (`PassOffers`) are stacked rows, name and length on the left and one button carrying the price on the right:
  the three side-by-side cards squashed the price into the name and the button into three lines in the card's column.
- **The page** puts the card beside a short title on a desktop and straight under it on a phone; the sentence, features and
  comparison follow it. A member still sees their own card. No trials, passes never renew, Premium keeps ads, the cheapest
  price is never paywalled.

## 2026-12-12: Premium page review fixes (the plan stays on a phone's first screen; the card follows the price rise)

Review of the 11 Dec change that put the plan card, the passes and the price-rise note at the top of `/premium` (owner: "at the very top so people can see it without scrolling"), run at 390px and 1440px.

- **The phone top ad strip is off on `/premium`** (`PhoneTopAd`): at 390px it sat above the plan card and pushed the price and the button off the first screen. Every other page keeps it (owner, 2026-12-10).
- **The plan card shows the new prices from the rise** (`usePremiumRisen`, `PLANS_RISEN`): from 31 Dec 2026 13:00 UTC the shared Premium service charges a new subscriber US$5.99 a month or US$49.99 a year, and the card kept saying US$4.99 and US$39.99 ("−33%") once the note had hidden itself. It now reads US$5.99, US$49.99, US$4.17 a month, "−30%" from the same instant. Still to do before then: the other places that spell the old price (`PREMIUM_PRICE_LINE`, the account hub line).

## No pop-up ads for Premium members (owner, 2026-12-13)

A paying member wrote in, angry that a TCGplayer pop-up kept coming back. Owner: Premium members (plans, passes, lifetime and
granted Premium) never get a pop-up ad. `NoPopupsForPremium` wraps every pop-up surface (the takeover tests, the sale / eBay
pop-up card, the deals pop-up, the floating phone dock) and renders it only once the browser knows the visitor is signed out or
free. Price rows (eBay, Amazon, partners) and the in-content ad block still show to everyone: the 2026-12-02 "Premium sees all
ads" rule now excludes pop-ups. /premium lists "No pop-up ads". Ad test reads (takeovers, pop-up arms) now exclude members.

## 2026-12-14: Fetch TCG is a paid row, pinned under Amazon (owner)

Owner: "Because we can now make money from fetch we should move it higher on the price rows." Fetch TCG opened its referral
programme to us (Dhanish Semar, written terms 14 Dec): one code for all our sites, BCOMPARE, added to any Fetch page as
`?invitedBy=BCOMPARE`; 50% of Fetch's fees on each new customer who signs up through it, for 6 months, capped at $250 a person;
sign-ups and earnings in Fetch's affiliate portal; paid monthly by Wise on request. This reverses the 2026-11-12 "ordinary store
row, we are not getting paid" rule. In Australia the Fetch row now sits with the paid rows, right under Amazon's (or the last pinned
row), with the small Ad tag, outside the price order and never "Best price" (it shows "+N% vs cheapest" when it costs more, like the
other pinned rows). Its button goes through /go (buy_click, source `fetchtcg`), which adds the code and `utm_source=<domain>`,
`utm_campaign=<sub id>` (`fetchAffiliateUrl`, lib/affiliate.ts). Fetch counts sign-ups by code, not by site, so our buy_click events
are the per-site split. `tests/paid-rows.test.ts`, `tests/fetchtcg.test.ts`.

## 2026-12-16: the takeover pop-up on the card engine's sites

Owner, 16 Dec: "apply the optimal recommendation to all our other sites too", "deploy these urgently. All sites should have popups"
(by the programmes each site has: TCGplayer and eBay here), "Turn them on - the core update is not important". The shared kit
(`lib/takeover-kit.ts`, `components/TakeoverKit.tsx`, the same files on every Compare Empire site; DexCompare's 11-16 Dec "h3" rules:
every page, 5 s close lock, once more 45 s after a close, at most 12 a visit, never while typing, never Premium, never Amazon) through
`components/SiteTakeover.tsx` (game-agnostic, names from SITE), 16 Dec to 16 Jan 2027. Each browser gets TCGplayer (the side rails'
sealed products, /go from=takeover-tcg) or eBay (the import's own eBay listings for the market, else a search per sealed product;
/go from=takeover-ebay), 50/50, kept. Event `takeover` {k, v: "<arm>:<device>:k1…"}. Off: `SITE_TAKEOVER_ON = false`; CORE_QUIET also
stops it (left off).

## 2026-12-17: boxes first, on the home page and on every card page

Owner, 17 Dec: "Let's use the sealed lever please. Put a lot of focus on boxes and cases and try to make people click those buy
links." ~91% of TCGplayer commission across the sites came from sealed pages; a box order earns several times a single.
- Home: the sealed shelf (booster boxes newest first, then each set on pre-order) now sits straight under the hero, ahead of the most
  popular cards (`tests/sidenav.test.ts`). Reverses the order of 2026-11-20 for this one section.
- Card pages: under the price comparison, "Chasing this card? Open <set>": the set's booster box and case (`lib/open-set.ts`, never a
  single pack, only products someone sells), each with a buy button. `SealedQuickBuy` `paidFirst` makes that button TCGplayer's when
  it stocks the product and names a cheaper local store beside it; set pages keep the cheapest local store first. Click source
  `card_set_sealed`.
No A/B test: the site's traffic would not read one inside a month. Read `card_set_sealed` clicks and TCGplayer orders on 7 Jan 2027.

## 2026-12-17 — A member still sees the plans on /premium

Owner, 17 Dec: "for all our sites we should still have the prices and page home despite saying you're premium so people have
the option to change plans etc". A member saw only their membership card. Now the plan card (Monthly / Yearly / One-off pass,
today's prices) sits under it, their plan marked "Yours" (read from the shared service's `api/sister-premium/plan`). A member
checkout would refuse never gets a checkout button: their plan reads "Your current plan", a monthly plan gets "Switch to yearly"
(an in-place Stripe update through the same route, never a second subscription), anything else opens billing. A pass holder,
whom checkout accepts, keeps the ordinary buttons and the price-rise note; nobody already paying sees that note. Passes a member
cannot buy show as prices only. `tests/premium-member-plans.test.ts`; RiftCompare DECISIONS.md, 2026-12-17.

## 2026-12-18 — Dex / MTG engine look, and sealed only

Owner, 18 Dec: "move all our card game sites except riftcompare to the dex/mtg engine pls and focus on sealed products". Cyberpunk
Compare leaves the shared card engine (Lorcana Compare left the same day; BandaiCompare is only a feed now) and takes the Dex / MTG
presentation by applying Lorcana Compare's port (lorcanacompare #379, itself Gundam Compare `main` 3e5650e) to this repo, whose engine
files were byte-identical to Lorcana's but for the rarity grid. Cyberpunk's yellow and cyan replace Lorcana's gold and amethyst in the
tokens; `src/content/site.css` (the neon dressing) still loads on top. Kept as they were: the takeover kit (boxes and cases first),
Premium, sign-in, the case link, the ad architecture, the EPN customid and the TCGplayer Impact tags, the daily `[deploy]` data release.
`engine.json`, `scripts/engine-sync.sh` and `scripts/engine-drift.ts` are gone.
- Sealed only (`SITE.sealedOnly`): the next import culls every card into `data/public/culled.json` and `/card/<card>` 301s to its set
  or `/sealed`. Card hubs, card tools and three card-price posts (the most expensive cards, the card list with prices, the Legends
  prices) 301 from `next.config.js` (`RETIRED`, 9 rules). `/cards` stays as the noindex search page. `tests/sealed-only.test.ts`.
- Prices go live without a release (`scripts/publish-live-data.sh`, `/api/live-data`, the CDN tag `prices`).
- Read: buy and paid clicks, TCGplayer and eBay earnings and Google clicks 7 and 14 days after the release against the 14 days before.

## 2026-12-18: Boxes and cases everywhere (owner)

Owner, 2026-12-18: "yes we need boxes and cases everywhere please" (plan `/mnt/project-files/strategy/boxes-cases-plan-2026-12-18.md`,
built across the network in one pass; RiftCompare TCGEmpire #1104 holds the reader and the full write-up).

- `src/lib/sealed-rank.ts` (byte copy in every card repo): popular SET first, then case, box, bundle inside the set; only products
  with a live paid price; a case's box count only from its own title (`caseCount`), never guessed.
- The side rails (`sealedRailAds` in `card-ads.ts`) follow it. Search (`/api/search`) also returns `lead`, that set's case and box,
  which the browser puts first for the programme's "on" arm only: one CDN copy for everyone.
- The holdout: `bx-arm` in localStorage, on 80 / hold 20, from Tue 22 Dec to 16 Jan, then hold 5% (`lib/bx-boot.ts`, set in
  `<head>` before paint with the Vercel Analytics queue so on-load events are not dropped). Event `bx` k=<arm>:seen|sealed|buy|paid|case;
  `buy_tier` {k, placement} beside `buy_click`, which is already at Vercel's property cap. `.bx-only` blocks are hidden for the hold arm.
- Read: TCGEmpire `lib/earnings/experiments.ts` line `bx-all` (sequential); remove anything whose paid clicks per visitor fall.
## 2026-12-18: The case line under a booster box's prices (boxes and cases programme, W2)

Owner, 18 Dec: "boxes and cases everywhere". A booster box page whose set has its own case (`lib/case-link.ts`) gets ONE quiet line
under the price table from 2 Jan 2027 (`components/CaseLine.tsx`): "Case of N: US$X at TCGplayer (≈ US$Y a box) · Ad", or the
case's name when its title states no count (`caseCount`, never guessed). US$ because TCGplayer sells in US$ only; the server
HTML is the same for every market. It is `bx-only`, so the programme's 20% holdout never sees it and the 16 Jan read
(Rift Compare's `bx-all` line) measures it; no separate A/B. A tracked /go link (placement `case-line`, tier `case`), never the
cheapest, never JSON-LD, an alert or the feed. Remove rule (plan section 10): paid clicks per visitor not up in the on arm, or
buy clicks down, by 16 Jan: remove.
## 2026-12-18: "Case available" on booster box tiles (boxes and cases programme, W7)

From 2 Jan 2027 a booster box tile whose set's case is priced or in stock (`caseFor`) carries a small "Case available" chip on
its photo's bottom corner (`ProductTile.tsx`, `.pc-chip`), `bx-only`. The tile is one link (the quick view), and a link inside
a link is not valid HTML, so the chip is a span (`role="link"`, focusable) that `BxTracker` turns into a visit to the case page
from a window-capture listener (before the quick view's own document listener). Event `case_chip` {from}. Remove (plan W7): under 10 chip clicks a week after 14 days.
## 2026-12-18: "Still looking at …?" return card (boxes and cases programme, W4 step 2)

Bill's idea in the plan: remember what a visitor looked at and show it again. From 2 Jan 2027, for the programme's "on" arm only
(`bx-only`), a sealed product page remembers itself in the browser (`lib/bx-last.ts`, localStorage `bx-last`, the last 5, product
slug, name, own-page link and photo; no cookie, nothing sent anywhere). On a later visit (the newest entry 30 minutes old or more)
the home page, /sealed and the sealed type lists show ONE inline card above the grid: "Still looking at <product>?" linking its own page.
No price is claimed (a stored price can be days old; today's is one click away). Inline, never a pop-up, so it is outside the
one-prompt rule. An inline boot marks `<html data-bxl="1">` before paint so CSS reserves the card's height (CLS 0). Placement
`return-card` (ad_seen), event `return_card` on click. Remove (plan W4): under 20 clicks a week network-wide after 14 days.
The rail's last-viewed first tile (the other half of W4 step 2) is not built here: the rails draw TCGplayer's own tiles, and a
product the visitor viewed is often not among them.

## 2026-12-18: Advertising prices cut to the rate rule (owner: "way too expensive ... around $50 a month")

The copy in `src/lib/advertise/` follows RiftCompare (TCGEmpire DECISIONS.md, same date): Bronze US$1.50 per 1,000 monthly
visits, ending in 9, min US$19 (Silver 2x+1, Gold 3x+2, all nine 40% off); single listing US$19 a week; Store spotlight US$49;
shops may pay on results through their own affiliate programme. Prices only change in RiftCompare first, then here byte-for-byte.

## 2026-12-18 — The takeover is TCGplayer only

Owner, 18 Dec: "TCG player is our biggest lever … the pop-up ads should be more focused around TCG player." The takeover kit's arms
were TCGplayer and eBay 50/50 (plus the holdout) from 16 Dec. Takeover tags 12-18 Dec across the network: TCGplayer tiles A$191.56 from
14 orders against eBay tiles A$29.98 from 4; tile clicks per browser shown 16-18 Dec, Rift 3.5% against 1.4% and OP 3.2% against 2.6%.
`SiteTakeover.tsx` now offers TCGplayer only. The holdout stays, so the pop-up's net effect stays readable; a browser that kept "ebay"
is dealt again (`kitArm`). No Amazon, the Ad tag, the close lock and the window are unchanged.

## 2026-12-19: calmer pop-ups (owner)

A visitor wrote that a site of ours was "really annoying … mandatory pop up ads, with countdown timers … avoid it". The owner: "make
the pop-ups less mandatory … like 3 seconds". The takeover pop-up now locks its close button for 3 s (was 5), shows at most every
second page, never comes back on a page after it was closed (the 45-60 s same-page repeat is gone), and shows at most 6 times a visit
(was 8-12). Holdouts, Premium exclusion and the window are unchanged. Events carry a new settings version so the old and new periods
read apart.

## 2026-12-19: Ads and pop-ups wait for traffic (traffic gate)

Owner, 19 Dec 2026: "tone it down, the pop-up ads and like even ads in general on our growing websites, until it reaches ...
consistently 100 visitors a day ... the usual ads. And then pop-ups should be like 200 visitors a day consistently. Whereas our
flagship sites ... can have those pop-up ads." Flagships (RiftCompare, DexCompare, MTG Compare, TCG Prices) are not gated.

- RiftCompare's daily job (TCGEmpire `traffic-gates.yml`, `scripts/traffic-gates.mjs`) reads each growing site's Vercel Web
  Analytics visitors, China left out (script-running bot traffic, no market there), and publishes on/off per site (no counts)
  to TCGEmpire's `traffic-gates` branch. "Consistently" = the median of the last 7 full UTC days at or above the line; once on,
  a switch stays on until the 14-day median falls under 80% of the line.
- This repo reads it once per build in `next.config` (`traffic-gate.cjs`) into `NEXT_PUBLIC_TRAFFIC_ADS` /
  `NEXT_PUBLIC_TRAFFIC_POPUPS`; `src/lib/traffic-gate.ts` gives `ADS_ON` / `POPUPS_ON` (pop-ups never without ads), falling back
  to the committed `src/lib/traffic-gate.json`. Every ad switch (strips, rails, in-content blocks, docks, banners) carries
  `&& ADS_ON`, every pop-up switch `&& POPUPS_ON` (`tests/traffic-gate.test.ts`). The gate only turns things off: a switch that
  is false stays false. Paid price rows, buy buttons and Premium are not ads here and are never gated.
- The site switches on by itself at the first build after it crosses a line. Never hand-edit the JSON to force ads on.

## Guides high on the home page, on phones too (owner, 2026-12-20)

Bill: "blogs and guides are our biggest lever to get visitors ... I see a lot of sites putting it on the homepage ... I'll take
your recommendation." On RiftCompare the guides and blog brought about half of all Google clicks from about 5% of URLs during the
September-October boom, while its editorial block sat under the hero. The home page's Guides section (the four newest posts, each
with its real product photos from `content/blog/photos.ts` via `BlogThumb`) now sits right after the product shelves (Most popular,
and kits where the site has them) and before the deals, instead of near the bottom. On a phone it is a sideways row
(`phone-rail rail-wide`) instead of being hidden (the 2026-11-19 phone pass had hidden it). Products stay first (2026-11-13) and
the ad block does not move. The home-order test pins the new position.

## 2026-12-21: the top banner ad is gone, and phones see the products sooner

Owner, 21 Dec: a visitor opened the site on a phone and saw "a search bar and 21 things I could either click or toggle" before any
product, which "made me not want to delve further"; then "The top banner ad … adds nothing … we probably should just get rid of it
completely". The compact top ad strip of 2026-12-10 is switched off for good (`PHONE_TOP_ON = false`, the same switch pattern as the
other ad switches; set it back only with the owner). It is not moved anywhere else: phones keep the price rows' paid links and the
quick views. Where the home hero had extra rows on phones (the season line, Penny's "Try" chips, the market flags, the rating line and
the sister-sites row), they now show from md (768px) up only, so a phone shows the title, the search, one row of ways in and then the
products. The header keeps the market switcher and the search.

## 2026-12-22: Nothing uninvited floats over the page any more (owner: "I want all the intrusive stuff removed")

After the pop-ups (2026-12-20) and the top banner (2026-12-21), a live check of every site still found cards that open on their own
over the page. Off here behind a hard `false`: the return and leave nudge cards (`RETURN_CARD_ON`, `LEAVE_CARD_ON`). What stays: ads inside the page (price-table rows, in-page rows and
strips), the bottom nav, the product page's buy bar, and alerts or sign-in a visitor asks for. Turn any back on only with the owner.

## 2026-12-22: Crawl audit: pages Google can read whole, and reach

Bill: "I want fully optimised for crawling", and visitors first. From a crawl of the network's sites as phone and desktop Google.

- **/embed works and has a way in.** Its example looked for a single card, and the site is sealed only, so it linked /embed/card/CARD-SLUG (a 404). It now shows a real sealed product, and /about links the page.
- **The seasonal pages have a way in.** /boxing-day, /january-sales and /lunar-new-year were in the sitemap with no followed link to them. The Deal Finder links whichever is in season (`salesInSeason`), as one quiet text line.
- **The Set 2 post links the sets list.** Burn Bright has no sealed product yet, so its own page redirected.

## 2026-12-22 — A page or sitemap that refreshes never answers HTTP 500; type and set lists in release order

Bill: a full SEO and AEO audit, shipped now; page visitors are the first priority. A crawl of every live site found two things here.

- **HTTP 500 on refresh.** `ensureLiveData()` read the live manifest with `fetch(..., { cache: "no-store" })`. When a statically
  prerendered page or a sitemap regenerated, Next threw "Page changed from static to dynamic at runtime", so the first request (often
  Googlebot or Bingbot) got a 500 and the page kept its old prices. It now uses node's own http client, which Next does not patch.
  `tests/live-data-static.test.ts` fails if a `fetch(` comes back into `lib/live-data.ts`.
- **`/sealed/<type>`** opens with a dated answer line (how many, the cheapest US store in stock by name) and lists every product
  oldest set first with TCGplayer's market price and the cheapest US store; above the tiles for up to 20 products, under them for more.
  Its questions (count, where to buy, worth the most) are answered from the same rows and sent as FAQPage. eBay, Amazon and
  TCGplayer are never "the cheapest store". A count is claimed only for a type with one product per set. An MSRP needs a named
  source in `src/content/type-notes.ts`. Titles are unchanged.
- **`/sets`** still described card lists and showed "0 cards" and an empty set value after the move to sealed only. It now shows each
  set's booster box price, the cheapest US store with it in stock and the number of sealed products, and links every type list.

`alert_created` from=launch. tests/launch.test.ts.

## 2026-12-21: Measured shipping on the sealed price rows; unknown shipping is never free

Reddit feedback (owner, 2026-12-21: "$95 + $20 shipping must rank behind $105 shipped"; "label unknown shipping, keep it out of
cheapest-delivered claims"). `priceRows` summed `cents + (shippingCents ?? 0)`, so a store with unknown shipping ranked as if it shipped
free. Now (as TCG Prices, tcgcompare 2026-12-21): known delivered totals first, then unknown-shipping rows by item price; a
"Price + shipping" / "Item price" switch (`lib/ship-mode.ts`, default total) re-sorts the store rows; paid rows stay pinned on top.
The sealed page and its quick view add the sister sites' measured checkout quote for one item at the row's price
(`lib/store-shipping.ts` over `data/shipping/borrowed.json`, already refreshed for Best Basket): a free-over threshold only when the
box reaches it, ranges across addresses, under 30 days old, never on eBay, TCGplayer or Amazon, never a guess. JSON-LD, the alert feed,
tiles and kit pages are unchanged (kit delivery stays a note, never the order). `tests/store-shipping.test.ts`.

## 2026-12-22: An AI assistant that opens a buy link lands on our product page

Owner: "we need ai agents to come to our websites first before going directly to the merchant". In the 24 hours to 02:00 UTC on 22 Dec
ChatGPT's page reader opened 2 of this site's `/go` buy links (721 on DexCompare, 131 on TCG Prices). Each one handed it the shop's page, and a reader that ends on the shop's page names
and links the shop, not us.

- `lib/ai-reader.ts` names the READERS: they fetch a page to write an answer or build an index (ChatGPT-User, OAI-SearchBot, GPTBot,
  Claude-User, PerplexityBot…). `/go` sends one to the product page the button sits on. A browser an assistant drives for one person
  (Google-Agent, Claude-Agent, ChatGPT's own, which looks like Chrome) is not a reader and goes to the shop exactly as before.
- **The redirect picks by visitor, and the owner chose that** (his card, 22 Dec: "Yes, send AI readers to our page", which said the
  link picks by visitor type, that some call this cloaking, and that it holds even when the assistant's user asked for the store).
  The page itself is the same for everyone, with every store, price and link on it. `/go` is disallowed in robots.txt and noindex, so
  no search result changes. A person's click is unchanged. To undo it, delete the `isAiReader` line in `app/go/route.ts`.
- MTG Compare links straight to its stores and is left as the comparison. Read about 5 January: ChatGPT visitors for each page it
  opened (before: DexCompare 2.9%, MTG Compare 2.9%, TCG Prices 3.7%). `tests/ai-reader.test.ts`.

## 2026-12-22: The first line under a release's heading is the answer

Owner: "Im starting to realise how important AEO is so we need to focus". Free ChatGPT answers mostly from OpenAI's own index, which
keeps a page's address, its title and about 200 characters from the heading on, and opens no page in about nine answers in ten. Those
200 characters were "4 sealed products, the cheapest store first." on a set. Ported from Lorcana Compare's change of the same day.

- `lib/answer-lines.ts` writes one sentence for `/sets/<set>`, `/preorders/<set>` and `/preorders`: the booster box and the next thing
  people ask for, each with its price and store, the country, the day the prices were read, and our name (the titles do not carry it,
  and an answer can only credit a name it was given). `components/AnswerLine.tsx` puts it straight after the heading, in the visitor's
  own market; the longest of the six lines holds the height, so the switch moves nothing.
- Only prices the page already shows: never TCGplayer, eBay or Amazon as the store, never converted, never a stale or sold-out row, and
  a pre-order only before release. With no store in a market it says so, then where it can be had and TCGplayer's market price. No set
  is on pre-order today, so `/preorders` keeps its old opening until one is.
- The product page's line now opens with who checked and when, and will call a pre-order a pre-order. The set's "Where is the cheapest
  booster box?" answers with the same line.
- "Booster box" means the plain one (`boosterBox` in `lib/hubs.ts`). No set here has two today; Lorcana's Collector box showed why.
- Titles, headings, links and robots are unchanged (Google's freeze to 25 December). Read about 5 January: ChatGPT visitors for each
  page it opens, against 22 December. `tests/answer-lines.test.ts`.

## 2026-12-22: The quick view's first screen shows a whole shop button

Measured on the live site on 22 Dec (iPhone SE 375x553, iPhone 390x664, tablet, laptop 1366x657) after the "View deal at" button left the quick views: on a phone the first screen of the panel had no whole shop button. Here the big photo, the name and the eBay ad tiles stood above the price rows (on a laptop too). Now on a phone the photo is a thumbnail beside the name and Share, the rows come next and the eBay tiles follow them; from md the tiles stand under the photo, two across, so the rows start at the top of the right column. The paid eBay and TCGplayer rows still lead the table, no button and no ad was added, and the full-page button at the foot is slimmer on phones. Below 360px the row's cells are tighter and the arrow is dropped so the button is not cut at 320px. Measured on a local run at 320, 375, 390, 768 and 1366px: a whole buy button on every one.

Live check 23 Dec: on a 768px tablet (and some laptops) the shop buttons were cut off at the right edge, because the table beside the photo laid itself out for a wide screen. The two-column layout now starts at lg with a wider panel (max-w-5xl); below lg it is the phone layout. Local run: 5 whole buttons on a tablet.

## 2026-12-22: Bing hears about a page when it is live, and again when it says something new

- Copilot, Yahoo and most of DuckDuckGo answer from Bing's index, and IndexNow is how a site tells Bing that a page changed (owner, 22
  December: "what about yahoo and bing"). Google does not take it. Same change as TCG Prices (tcgcompare #494), which has the reasons.
- What was wrong here. About the same 32 addresses went every day, changed or not, `/cards` (a noindex search page) and `/tools/rising` (a
  redirect) among them, while the five `/sealed/<type>` pages and most products were never sent. It also ran before the day's release, so
  new words were not on the page yet.
- Now (`scripts/indexnow-submit.ts`) the list is the sitemap: 59 pages. Set, pre-order and type pages go again when their first line names
  another price or shop or is worded anew (its day left out), guides when edited, the home page and the lists of the day's prices once a
  day, products when their cheapest US store price moves 5%, and every product once when the sentence they all carry is worded anew.
- `scripts/wait-release.sh` holds the ping until Vercel says this run's own commit is live (at most 25 minutes). Not live: nothing is sent
  or recorded, and the pages stay due. What was sent is `data/state/indexnow.json`. The ops check "Bing ping" is amber after three days
  without an accepted ping. `tests/indexnow.test.ts`.

## 2026-12-22: The home page opens with a price

- We counted which pages ChatGPT opens for its users on every site (Vercel's own request counts, 24 hours to 07:00 UTC). The home
  pages lead, about 570 times in the day, and this one said how many stores we read and never a price or a date; an assistant's index
  keeps about 200 characters from the heading on. Same change as TCG Prices (tcgcompare #498), DexCompare (#723) and MTG Compare
  (#610).
- `/` and `/sealed` (`lib/home-line.ts`, `wantedAnswer`): "Cheapest Cyberpunk TCG Welcome to Night City - Retail Booster Box in US
  stores, checked by Cyberpunk Compare on 22 December 2026: $94.99 at Flipside Gaming." It is the booster box people open most that a
  store in the visitor's market has in stock, and that store. Never "the cheapest box": that is often a listing filed as the wrong
  product. A pre-order row is not in stock, a sold-out one even less: neither sets the price.
- On `/` the bold line stays first and the line takes the long sentence's place, so a phone and a short laptop still show the bold
  line only. It is in the HTML at every width.
- The sale pages (`saleAnswer`) name one deal in each of the page's first three countries, for Boxing Day Australia, the UK and
  Canada: the deal people want most, against the middle of five or more stores where there are that many. Never the widest gap, the
  likeliest wrong listing. What the day is and how the page is made moved to "How to read this" at its end.
- Titles, headings, descriptions and links are unchanged (Google's freeze to 25 December). `tests/answer-lines.test.ts`. Read about 5
  January: `ai-reads.json` (TCGEmpire, branch `ai-reads`) counts the opens a day.

## 2026-12-22: Second release of the day, on the owner's yes

A second release of what merged after the first one. The owner asked for urgent release of the 22 December work ("When all pending tasks are done do an urgent deploys of all
these changes"), rather than waiting for the next scheduled build. This entry is the second release; no code changes with it.

## 2026-12-22: A shop that posts nothing is never the cheapest

DexCompare's and MTG Compare's imports open a page of every shop they read and publish the ones whose own words say no online orders, or
in-store pickup only (`data/public/closed-shops.json`). Such a shop's feed still says "in stock", and nobody can have the box posted. This
import now reads both lists (`lib/import/closed-shops.ts`) and writes those shops' rows as sold out, after the focus step so no page ends
because of it. By host, because a shop's key differs between sites. A mention older than 72 hours is forgotten, and a list that does not
answer closes nobody. Three of our shops are on them today (Twin Moons, Common Ground Games, Cosmic Games): eight in-stock rows on six
products, the cheapest on none of them yet. cosmicbham.com is Cosmic Games' second address (it opens cosmicgames.com), so `OTHER_ADDRESS`
closes both. The other card sites got the same rule today. Undo: the `sellOutClosedShops` line in `scripts/import-all.ts`.
`tests/closed-shops.test.ts`.

## 2026-12-22: The first line fits in what an assistant keeps, and agrees with the price table

ChatGPT's own index keeps about 200 characters of a page, counted from the heading. On 16 of 17 product pages the day came later than that, because the price row and the
product's long name stood before it, and on 6 of 7 set pages and the home page the price did. None is left.

- **Product pages** (`productAnswer`, `lib/answer-lines.ts`): the day, the price and the store come first and the name after them. "Checked by Cyberpunk
  Compare on 22 December 2026: $94.99 at Flipside Gaming is the cheapest in-stock price in US stores for Welcome to Night City - Retail Booster Box. …" In the HTML the
  line follows the heading; on the page it keeps its place under the price row (`order`). The same words for every reader.
- **TCGplayer is a marketplace in it, never a store.** The old line could name it as the seller. A store's price answers, with TCGplayer's beside it where
  that is lower (8 products); where no US store has the product (6) TCGplayer's price answers and the line says so.
- **Set and pre-order pages** leave the set's name to the heading where saying it twice would push the first price out. With no US store in stock, an
  American reads TCGplayer's market price first, because it is a US price.
- **The home page and /sealed** give up "checked by Cyberpunk Compare", then "Cyberpunk TCG", where the sentence would not fit with the store's name
  (`wantedAnswer`). On the home page the price ended 226 characters in; it ends at 182.
- Titles, headings and descriptions are unchanged (title freeze to 25 Dec). `tests/answer-lines.test.ts`.

## 2026-12-22: The price table agrees with the top of the page

Since 21 December the table ranks stores by item + shipping where the shipping was measured. The big price, the first line and the phone's "Cheapest in" block name the
lowest ITEM price, because it is the one figure we have for every shop. On 20 of 47 product and country pairs those are two different shops, and the table put "Best price"
on one while the page above it named the other.

- **Both are marked now** (`bestNote`, `lowestItem` in `lib/price-rows.ts`): "Best price delivered" (or "before shipping" when comparing by item price), and "Lowest item price"
  on the shop the page names. A shop that wins both ways keeps the plain tag. The header says "cheapest at <store> before shipping". No headline changed on any product.
- **eBay's 75% floor is read against the stores' lowest item price**, not the tagged store's delivered total, so a dear postage can't make a right eBay price look like
  another product (it did on Lorcana Compare and Gundam Compare).
- **The phone's second line** names the cheaper of eBay and TCGplayer. On 2 US products it named eBay over a cheaper TCGplayer price, or nothing.
- The Details column no longer repeats the total that the price column shows.
- The same rule runs on YGO Compare (#394), Lorcana Compare and Gundam Compare. `tests/price-rows.test.ts`.

## 2026-12-22: A pre-order is not "in stock"

Before a set is out, its product pages said "in stock" for shops that only take pre-orders, and told Google `InStock`. On a phone the Pre-order tag is hidden, so nothing said it. No set is on
pre-order today; the next one starts right.
The rule is TCG Prices' and YGO Compare's (#398), `lib/stock-words.ts`: stores that have it and stores that only take pre-orders are counted apart.

- **A set that isn't out can't be in stock**: `priceOf` marks every store row of it as a pre-order, whether the shop's own feed says so or not, and the product page, the quick view and the
  pre-order page do the same with the marketplaces' rows.
- Price table and quick view: "19 stores in stock · 2 stores taking pre-orders"; a pre-order row reads "Pre-order · checked 5 hours ago".
- 4 products already out have a pre-order row, for a restock: they now say "101 in-stock listings and 5 pre-order listings worldwide".
- The Product markup says `PreOrder` when nothing ships yet, and a cheaper pre-order never sets the price of an `InStock` range.
- A set page before release says "Cheapest pre-order in United States"; after it, a pre-order row says so.
- The meta description of a product that only has pre-orders said "Sold out at the 48 stores we track" or "in stock at 1 store". It leads with them now: "pre-orders from $143.76 in the US,
  open at 4 stores". A product that anyone has in stock keeps its description. Titles are unchanged (title freeze to 25 Dec).
- "Is it worth it?" counted a shop whose pre-orders have closed as taking them. A closed pre-order is sold out (`openness`, `lib/buyer-read.ts`).
- Which price is lowest, the rows' order and the alerts are unchanged. `tests/stock-words.test.ts`,
  `tests/seo-title.test.ts`, `tests/buyer-read.test.ts`.

## 2026-12-22: A single card is not the starter deck it comes in

The matcher reads the words a title shares with a product and only marks down the rest, and since the site went sealed only (18 December) the catalogue it matches against holds no cards, so nothing says "that
is a card". On Gundam Compare 25 of 186 lowest prices were wrong that way (a US$10 card as the cheapest US$40 starter deck), on Lorcana Compare 10 of 446. Here 3 of 775 listings were something else and no lowest
price was wrong: one pack on a box's page, and two "Booster Box + Starter Deck Combo" rows. The set is small and new; the rule is here before the listings are.

- **A title that opens with a card's name is that card** (`lib/import/stray.ts`). The import reads the whole TCGplayer catalogue before the cards leave it, so it knows every card's name (`cardNames` from `loadTcgcsv`).
- **Other things sold under a product's name**: a pack or a spot in a live break, sleeves, a price guide, a deposit, an event ticket, "in store only" and "pick-up only" listings, dented or B-grade copies, a combo.
- **One pack on the box's page** is refused by its option, and **one deck is not the display** (`displayUnits`, `pricedAsOneUnit`, YGO Compare's rule).
- It can only refuse, never match. The import's log says how many each store lost.
- The same file runs on Gundam Compare (#421) and Lorcana Compare: change it in all three. `tests/stray.test.ts`.

## 2026-12-23: The home page's link picture shows real boxes

Reddit, Discord, X and WhatsApp show this picture with a link to the home page and with every page that has no picture of its own. It was text only and offered "SINGLES", which the site no longer has since 18 December. It now shows the Retail and Beta boxes, two starter decks and a pack on a white shelf (owner, 2026-12-18: a real product photo, never a text cover), under the site's own black bar, yellow name and hazard stripe.

- One fixed file, not drawn on request (owner, 2026-10-14). `docs/share-image/` in the tcgcompare repo draws it for all seven sites on this engine; its README says how to draw it again when these boxes are no longer the newest. The old source in this repo's `docs/share-image/` is removed.
- The products' own photos only: no CD PROJEKT or WeirdCo art as decoration (CLAUDE.md, "The name").
- No price on it. The store count is rounded down: 165 stores have a product in stock today and it says "over 150".
- `tests/home-picture.test.ts`: both files are the same picture, at the declared size, under the 600 KB WhatsApp shows.

## 2026-12-22: The daily list of closed shops is read too

The import read only DexCompare's and MTG Compare's own lists of shops nobody can order from, so a shop neither of them reads was still believed here: Bulwark Games says it posts no sealed product, and its three boxes were in stock here.

- RiftCompare's daily job opens the home page and the shipping policy of every shop on every card site and publishes the ones that say it (`TCGEmpire` `scripts/closed-shops.ts`, branch `closed-shops`). `loadClosedShops`
  (`lib/import/closed-shops.ts`) now reads that list as well. It is sold out here from the next import, and Cosmic Games now stands on the list under both its addresses. No lowest price changes today.
- Same rules as before: only the shop's own words count, an entry over 72 hours old is forgotten, a list that cannot be read closes nobody. A shop that posts sealed product all the same is not on it for us (`posts`).
- `tests/closed-shops.test.ts`. Undo: the last `try` block in `loadClosedShops`.

## 2026-12-23: An eBay title is read whole

The eBay row opens every price table, so its listing has to be this sealed product, whole and undamaged. TCG Prices wrote these
rules on 22 December; here they are read against this site's own catalogue. Every saved row was read by eye.

- **3 of 37 saved rows go:** a Beta booster box "With 34 Packs" (it holds 36), and a pack and a starter deck in Canada at CA$106 and
  CA$140 beside shops at CA$8 and CA$40.
- **What is refused** (`lib/import/ebay-title.ts`, the same file on the four single-game card sites): a part of the product, an opened, damaged or
  demo copy, a warning to read on, several copies, another year, volume, edition or finish, and a title that names another product or
  another set of the catalogue better than this one. A title that never names the game has to be the product's name and nothing else.
  The rules can only refuse. Counting how many of a name's words a title says is gone where the catalogue's names are loaded: it let
  other products through and turned right listings away.
- `SITE.ebay.titles`: the game's own name as sellers write it, and "Welcome to Night City", which stands beside a deck's name without
  meaning the booster box of that set.
- **The price is held to the shops** (`ebayBand`, `lib/import/sanity.ts`): where five or more shops have the product in stock, an eBay
  price under three quarters of the cheapest of them and of TCGplayer's market, or over 1.75 times their median and 1.5 times
  TCGplayer's market (and US$8 of postage), is passed over for the next listing. Two of today's good titles are outside it, the two in Canada above.
- **Same number of eBay calls.** One call now reads the 50 cheapest listings instead of 25, and skips those eBay itself files as used,
  opened or graded.
- A saved row that fails leaves at the next import without a call, and the row is then the tagged eBay search again.
- After changing a rule run `npx tsx scripts/ebay-title-audit.ts --pairs` and read what it prints by eye.
- `tests/ebay-title.test.ts` (real titles), `tests/sanity.test.ts`. Undo: `listingMatches` without the `refusedTitle` line and without the
  line under it, `searchLowest` without its band.

## 2026-12-23: The list pages open with their answer

ChatGPT's index keeps a page's title and about 200 characters counted from its heading. Here the monthly price report (19 times a day), the Deal Finder, the price movers, the Hot 100, the set list and the Black Friday page still gave
no price, or no day, in them: they said how the page works. They open with their own answer now (`lib/home-line.ts` picks the products from the
day's data, `lib/answer-lines.ts` has the words), and the sentence that stood there got shorter, so no page grew:

- **`/movers`**, **`/hot-100`**: the first riser and the first faller of the lists below.
- **`/tools/deal-finder`**: the US store deal people want most.
- **`/black-friday`, `/cyber-monday`**: the deal people want most in up to three countries, as the other sale pages have since the 22nd. `saleDealRows` keeps
  those in the list whatever their percentage, and the page's title counts the same rows (`dealList`).
- **`/sets`**: the newest set that has a booster box, and its cheapest prices in the reader's market.
- **`/price-report`**: the booster box people want most, then how often a US store beats TCGplayer.

**The report had said "Not enough US store prices yet to compare" since single cards left on 18 December**, because its answer compared cards alone.
A US store beats TCGplayer's market price on 5 of 10 sealed products, and it says so now. The sale pages' tables about single cards, which could
only say that nothing was under the other stores, are gone for the same reason, and so is the Deal Finder's choice between cards and sealed.
A sentence says the game's name once (`again` in `lib/home-line.ts`): the heading above it has it too.

Two rules came with it, the same as on TCG Prices, where reading every line against the product's own page had asked for them. They hold for the
lines of the 22nd as well:

- **A price no second store comes near is not named** (`lowest`: the next store asks at most a fifth more), and a product only one store has gives
  way to one a second store backs. The home page's line is the same as before in all six markets.
- **A deal is not one where TCGplayer's own row asks less** (`worthNaming`).

`tests/answer-lines.test.ts`. To undo one page, take its `AnswerLine` or `AnswerParts` off.

## 2026-12-23: No deal where TCGplayer asks less

3 of the 7 US rows on the Black Friday page, and 1 of the Deal Finder's 3, were "deals" on something TCGplayer itself sells for over 5% less (the Beta booster pack: US$7.99 at a shop, US$6.92 on TCGplayer). They were real shop prices, well under the other shops or under TCGplayer's average of recent sales, and still nothing a buyer should be sent to first.

- **When a row leaves.** TCGplayer's own row, which stands in the same price table one tap away, asks over 5% less (`tcgplayerBeats` in `lib/data.ts`). Inside a twentieth the two are the same price: a one-cent difference is no reason to hide a shop. The US only: TCGplayer sells in US dollars, and prices are never converted.
- **Rows only leave.** The shop is not swapped for TCGplayer's row: a paid row is never called the cheapest, and these are lists of what shops ask. 4 US rows remain on /black-friday.
- **Where it holds:** every sale page's list, the seasonal pages' tables, the Deal Finder, the home page's deals and the deals in the alert feed. The pages say so under "How we calculate".
- **A box left up as a pre-order after release day no longer hides the real price.** The list's one row per product took the cheapest listing, pre-order or not; it now takes a pre-order only where no shop has the box in hand (`cheapestStoreOffer`).
- **The first line stays stricter:** it names a deal only when TCGplayer asks nothing less at all (`worthNaming` in `lib/home-line.ts`).

`tests/no-deal-tcgplayer-beats.test.ts`. Undo: `tcgplayerBeats` returns false.

## 2026-12-23: Boxing Day sales take over from Christmas Eve

The owner, 23 Dec: "We need to start re theming the site for boxing day", "I don't think any of the Christmas theme is going to
convert to any money as none will be buying at this time", "We want to leverage as much boxing day promotions as possible".

- **The sale calendar (`lib/offer-calendar.ts`, the same file on every site):** `boxingDay` now runs 24 to 26 December in the
  visitor's own time (Amazon AU and many AU and UK shops open their Boxing Day sale on Christmas Eve), labelled "Boxing Day
  sales"; 27 to 31 December is "Boxing Week" (`afterChristmas`). The bar under the header (`OFFER_BAR_PHASES`) now shows on
  Boxing Day, through Boxing Week and in the January sales' first week (`newYear`, 1 to 7 January), still without the paid button.
  On a site with a Boxing Day page the bar links it on Boxing Day too (`hrefs.boxingDay`).
- **The Christmas look ends on 23 December** (`lib/season.ts`): the hat, the red and green line and the gift card go on Christmas
  Eve, three days early. No palette, snow or new decoration replaces them: the winter look test (wt1, 21 Dec) lost buy clicks.
- Copy says only what is true: Boxing Day sales, our own prices today, TCGplayer's standing offer. No invented discount.
- Undo: `if (d >= 24 && d <= 26)` back to `d === 26`, `OFFER_BAR_PHASES` back to the three sale days, the Christmas window back to
  26 December. Pinned by `tests/offer-calendar.test.ts` and the season tests.

## 2026-12-23: The header fits phones and tablets, and its search shows what you type

A phone's opened search ran off the right edge of the screen, a tablet's kept 2px for the words typed into it, and at 640px the menu button was
cut off whole.

- **While the search is typed in, below 1024px, nothing else is in the row** (`globals.css`, `.page:has(.hdr-search input:focus)`), as on TCG
  Prices and DexCompare. The search box must stay a direct child of the header's `.page` row, or the rule does nothing.
- **The site's name beside the logo shows from 900px**; under that the search has its room. Under 380px the row's gaps are halved.
- A new item in the header is measured at 344, 360, 640, 768 and 900px, with and without the shortlist: nothing may lie over its neighbour or
  pass the right edge. Pinned by `tests/header-search.test.ts`.

## 2026-12-23: The sale pages fit a phone, your own country first

The bar on the home page leads to /boxing-day from 24 to 31 December and to /january-sales in the new year. On a phone those pages were tables
520 px wide: the store and the saving lay beyond the screen's edge, and in the UK section the price was cut in half. Ported from TCG Prices
(tcgcompare #525).

- **One row a deal** (`components/SaleRows.tsx`), the same on a phone and a computer: photo, name, store, "middle of 8 stores: £114.50", the
  price and how far under it is. A row opens the product's page, where every store stands.
- **The visitor's own country first** (`components/YourCountryFirst.tsx`). The page is one file for everyone and began with Australia for all.
  A small script marks the visitor's country while the page is still being read and CSS puts that part on top, so nothing moves; the words
  keep their order for search engines. The rule (a link's `?m=UK`, the saved choice, the time zone) is `lib/visitor-market.ts`, which the
  header's market button now uses too. A country with nothing to list is one line at the end.
- **What people open most, first**, 24 a country (`rankBy`), instead of the widest gap in money.
- **Nothing that is not out yet.** A page that says every price is in stock listed pre-orders too.

`tests/sale-rows.test.ts`, `tests/visitor-market.test.ts`.

## 2026-12-24: Pages that went live empty: a folder shared by the processes of one build

On 24 December four pages of Gundam Compare were live without a product, although the stores had deals. This site shares the code, and could have
had the same on any day. Its Hot 100 page had no chart (second point).

- **What happened.** A release is built from the import it comes with, but every process of the build still downloaded the published prices
  again, all into one folder of `/tmp` (`lib/live-data.ts`). One replaced that folder while another was reading it; the other kept an empty
  catalogue and drew its share of the pages with it, for a day. Seen again on purpose: with four processes at once, 2 of 160 came up empty.
- **Now.** A build whose own prices are the published ones downloads nothing (`servedAt`), and a manifest that GitHub still holds from
  yesterday no longer replaces the prices of a newer build. A process that does download gets a folder of its own and clears up only that.
- **The Hot 100 had no chart and a product's price history no TCGplayer line** on every process that had downloaded prices, since 18
  December: `data/history` is not part of a snapshot. What a snapshot does not carry is now read from the build (`read`, `lib/data.ts`).
- The publish step takes "built with" for a yes: when the release is live before the purge, no page of it is stale.

`tests/live-data-folder.test.ts`. Gundam Compare and Lorcana Compare got the same change.

## 2026-12-25: The full-screen hero and scroll motion

Owner, 25 Dec: "I like the old hero was better, where it's just one massive screen, and it filled up the entire screen. And I want
more scroll animations ... whilst keeping our ads there as well". Ported from TCG Prices (its DECISIONS.md, same day). It reverses
the "no glow, short hero" look of 22 Dec.

- The hero fills the window under the header. Same h1, sentence, search and pill; under them a hand of up to five real products, the
  most opened ones with their cheapest price in the visitor's market (`lib/hero-hand.ts`), fanned out by the scroll, and the ways in
  as one bar at its foot. The unused HeroCards and HeroSparks are gone; the bare `header` rule now names the site header only. Fixed on the way: in the light theme the header's menu words were white on white; it is the black bar again that site.css always meant.
- One block at the end of `globals.css`, `show:start ... show:end`: cyan, violet and yellow light behind the hero and, softer, behind the top of every
  other page; rows, tiles, guides and price tables settle into place as they come into view. CSS scroll timelines only: no script,
  transforms only, never opacity, so nothing is ever hidden. Reduced motion turns all of it off. Delete the block to undo the look.
- Unchanged: URLs, titles, h1, h2 outline, JSON-LD, ads and paid rows.

## 2026-12-25: Bronze, Silver, Gold and Diamond, and a Premium drop-down (owner)

Bill, 25 Dec 2026: "It should be bronze. Bronze is free tier. Bronze, silver, gold, and then diamond ... diamond is the LGS functionality, and it
should be quite a lot more expensive", "silver should start at our lowest price currently", "a drop-down menu of premium ... for all of our websites".

- **Plans.** Silver is what Premium was (US$4.99 a month or 39.99 a year, 5.99 / 49.99 for new subscribers from 1 January 2027); Gold US$9.99 / 79.99;
  Diamond, for game stores, US$79.99 / 799.99. The shared account at RiftCompare bills them; a member keeps what they pay for. Passes give Silver.
- **/premium** is the shared plan page (`components/plans/`, the same files on every site; `lib/plan-config.ts` is this site's own words).
- **Eleven tools** at `/premium/<tool>` (noindex): Movers Board, Momentum Score, Steady Climbers, Budget Risers, Vanishing Stock, Price Gaps, Floor
  Finder, Set Heat, Store Match-up (Gold), Store Pricing Report, Stock Gaps (Diamond). Everyone sees the first five rows.
- **Data: independent stores' own prices only.** TCGplayer's, eBay's and Amazon's terms do not allow a paid tool built on their data, so their rows
  never reach these files (`NOT_A_STORE`, `tests/gold.test.ts`). `scripts/gold.ts` folds each price update into `data/state/store-history.json` and
  writes `data/public/gold-<MARKET>.json`. The history was seeded from `data/store-lows/` (prices from 16 November) and from the price files in git
  (store counts since mid December). The ops check "Premium tool files" is red when they are over four days old.
- **The header and the phone menu** carry the Premium drop-down with every tool. The cheapest price and every price row stay free.

## 2026-12-25: a TCGplayer price stays in US$ in every region (owner)

Owner: "even let's say if rifcompare is in Australian mode ... you can only buy it in USD and it ships to Australia. We should keep the
USD there. Like we should indicate it like in the native currency." TCGplayer's ad tiles (rails, inline block, phone strips, dock,
takeover, deals bubble) show the US$ price TCGplayer charges, written "US$" outside the US, and say so in the block's note. This reverses
the ≈ conversion of 2026-12-10 (his earlier ask); a price in a currency the shop does not charge is not a price anyone pays. The history
chart's TCGplayer line is still converted, and labelled so: two currencies cannot share one axis. `tests/ad-native-currency.test.ts`.

## 2026-12-25: The sitemap offers fewer, better pages with true dates (owner: "completely redesign the way we get SEO"; "make sure we redesign the other sites too")

- **Pages for shops, partners and lawyers are not offered** (contact, creators, widgets, embed, advertise, list your store, legal), nor the Black
  Friday and Cyber Monday pages outside 1 October to 7 December. They stay live, linked and allowed. One list: `lib/sitemap-rules.ts`,
  `tests/sitemap-rules.test.ts`.
- **A date is the day something changed.** Every address said "changed today", which teaches Google to ignore the date. A product carries the
  day its price last moved (`productLastmod`), a set, pre-order or type page its newest product's, a list rebuilt from the day's prices the
  import's time, and anything with no recorded change no date at all.

## The sign-in page: a Google button that is there from the start (2026-12-25)

Owner: "continue with Google always takes a couple milliseconds longer to load … it needs to be the same size". Google's script draws its button inside an iframe, late and at most 400px wide. So our own "Continue with Google" link, the same size as Discord's, is in the page from the start and works by itself (the redirect sign-in); once Google's in-page button has loaded it is laid over the link at the same size (`GoogleLayer.tsx`), and nothing moves. `tests/signin-page.test.ts`.

## The product lists: the photo is the tile (2026-12-25)

Owner: "the other pages can be designed so it's much nicer … probably a better one for SEO as well … we got to redesign all the other pages". On
the sealed, type, set and sets pages: a product is its photo on a lit plate, no box around the plate, and the plate's floor takes the colour of the
product's shape (`shapeOf`, `components/list/TypeArt.tsx`). Product types are pills with a small drawing of the shape (ours, never a maker's box). One
slim bar that stays under the header holds the search, the set, the price and the sort. `WallView` switches between pictures and a price list (CSS from
`html[data-wall]`, remembered in the browser). The sets page keeps its table, with each set's
box in front of its name; on a phone each row is a small card. All of the styling is one block in `globals.css`, `wall:start … wall:end`.

On a type page the products now come before the release-order table.

Unchanged: every URL, title, h1, h2 (the type links' heading is now for screen readers) and JSON-LD, the ads and their places, the filters and what they do (the bar gains a search by name).

## 2026-12-25: /premium is a member's dashboard (owner)

Owner: "for users who are already premium ... Can we design the premium dashboard a bit better? And like when they click premium, they
immediately enter the dashboard, and then within the dashboard, they have the option to like change the plan as well."

- **A member's /premium is their home** (`components/plans/MemberHome.tsx`, the same file on every site): their plan and its next date, four
  counts and a board from today's Gold file, their own watches, and every tool their plan opens. A visitor and a free member still see the plans.
- **Premium goes straight there.** In the header the word is a link for a member (hovering still opens the list of tools); the phone menu
  opens with "Premium dashboard".
- **"Change plan" opens the plans in place.** Up to Gold, over to yearly, down from Gold to Silver, and keeping a plan that is set to end all
  happen on the subscription the member already has, behind a second press that says what happens to the money. Never a second checkout.
  RiftCompare's `/api/sister-premium/plan` does the step and says which steps are open; a step it does not offer is not shown.
- A Silver member sees the free top rows of the Gold tools, labelled so. Only shops' own prices and shop counts, as in the tools.

## 2026-12-25: Product, set and guide pages: the photo leads

Bill, 25 Dec: "Now we've got to focus on our other pages ... So yeah, we got to redesign all the other pages of our websites now
that we got the homepage right."

- **Product page.** The photo stands on a bright plate with a soft shadow, bigger on phones, and the price is the largest figure.
- **Set page.** The header has no box; the set's own products are fanned beside its title when three have a photo. The quick-buy rows
  carry larger photos.
- **Guide page.** Its product photos sit on a light gradient instead of a grey box.
- **Unchanged:** addresses, titles, headings, structured data, price tables, paid rows and their order, ads.
- Styles are one block, `stage:start ... stage:end`, near the end of `globals.css`.

## 2026-12-26: No star rating on the home page (owner)

Bill: "I think we can get rid of our rating from our website homepages - i think its pointless for now. 39 is too few and a rating
under 4.5 isnt particularly good". The home page no longer shows the score or the reviews beside it. Visitors can still rate the site
from the footer, and the scores keep being collected, so the block can come back when the number helps.


## 2026-12-26: One lost script file no longer blanks the page

Google's live test of a DexCompare page (same Next.js version, 25 Dec) came out as an empty `<body>`: two script files did not load and React
wiped the page the server had sent. Broken on purpose, 19 of 26 files blanked a YGO Compare page and 11 of 15 a FigureCompare one.
`src/lib/keep-page.ts`, an inline script first in `<head>`, keeps the page as sent when a `/_next/` script fails and puts it back if it is wiped.
Every browser gets the same; it does nothing while nothing fails. Not proven to be why Google leaves pages out. `tests/keep-page.test.ts`.

## 2026-12-26: the Premium button on a phone

Owner: "the premium button on mobile is still a bit glitchy". Tapped on every site in an iPhone browser. Rules that came out of it:

- **An open menu survives a small scroll.** It used to shut after 3px, which is a thumb resting on the screen. It shuts after 80px of page scroll, a tap outside, Escape or a second tap on the button.
- **On a phone the menu is a sheet from the header to the foot of the screen.** Its own list scrolls, never the page under it, and "See Premium plans" stays in reach above any bottom bar.
- **A star button opens the same menu;** it does not jump to the plan page. The button never sits on another control or disappears on a common phone size.
- Check it by tapping and scrolling at 360, 393 and 430px, not from a photo. `tests/premium-menu-phone.test.ts` pins the parts a test can read.

## 2026-12-26 — /boxing-day opens as a poster, with its own link picture (owner)

Owner, 26 Dec: posts must link to "a Boxing Day like landing page … very nice, very cool … very understandable, and very artistic and graphic", and
"the link thumbnail should also mention Boxing Day". The address is unchanged and the day's live deal lists stay under it.

- `components/boxing/` draws it (the same files on every card site; styles in `boxing.css`, imported by the page, never by the component).
  `content/boxing-day.json` holds each product's cheapest in-stock shop, read on the shop's own page on 26 December, beside our lowest price of
  Black Friday weekend. From 27 December 06:00 UTC the site's own lowest price stands in (`withLivePrices`); one far from what we read is left out.
- Never a "was" price, a countdown or a converted price: a higher price says so ("Cheaper on Black Friday").
- `/bd26/link.jpg` is one fixed picture (the open box, "Boxing Day", the site's name) and names no price. The cut-out product photos in
  `public/bd26/` are drawn once for this page, like the other share pictures; product pages still hotlink theirs.

## 2026-12-26: Pre-order pages link to the set's boxes, not a "card list"

The site is sealed only, so the set page a pre-order page links to is its boxes and packs. The link said "card list". It says what is there now.

Same day (owner: "make each thumbnail a different graphic rather than a standard one"): this site's link picture is its own drawing (`public/bd26/link.jpg`), under a new file name so no app keeps the first one. Never reuse another site's.

## 2026-12-28: Filters are all in view on a phone

A RiftCompare visitor on a phone could not get at the card filters ("il est plutôt difficile d'accéder aux différents filtres des cartes en
haut"). Checked on every site at 360 and 390px: the rows of pills over the lists scrolled sideways with a hidden scrollbar, so only two or three of them showed and nothing said there were more (on a mouse, some could not be reached at all). Bill asked for the fix on every site at once.

A row that does not fit now ends in a "More" button that opens all of it, wrapped (`src/components/MoreRow.tsx`); a row that fits has none.
Nothing moves on load, every link stays in the HTML, headings and addresses are unchanged. Not chosen: wrapping every row from the start,
which pushed the products down up to 400px. A new row of pills goes inside `MoreRow` (`tests/filters-in-view.test.ts`).

## 2026-12-26 · The phone header is one row, and Premium is one steady button

Owner: "Premium is still super glitchy on mobile phones and also I don't want two rows for the header. Fix pls".

- The header was already one row on a phone; only the button changes here.
- What glitched: the button was a `<button>` until the account answered, then a wider link in its place, so it moved under the finger
  and a tap in between was lost; and its panel was fixed inside a blurred header, which is the box such a child is placed in.
- `PremiumMenu` is now ONE link for everyone, the same width before and after the account answers (this browser remembers the last
  plan). For a visitor a tap opens the list; a member goes to the dashboard. A tap before the scripts arrive still leads there. The
  list hangs from `<body>` and on a phone is a sheet under the header with its own scroll. `tests/premium-menu-phone.test.ts`.

## 2026-12-27 · Boxing Day look off, and the in-page ad where people decide

The owner, 27 Dec: "boxing day is now over so the sites should now go back to default theme with smarter ad placements".

- **Look:** the Boxing Day and Boxing Week dressing ends on 26 Dec (it was set to run on to 31 Dec, then a January sales bar). The offer bar at the top is gone.
  The `/boxing-day` and January sales pages keep their addresses and plain text links: Reddit posts point at them.
- **Ads, what was wrong:** the side rails and the phone top strip went off on 21 Dec, but the in-page TCGplayer block still hid itself on
  phones (for the top strip) and on wide windows (for the rails). Neither was there, so those visitors had no in-page ad at all.
- **Ads, now:** the block hides only while another TCGplayer block really shows (`phoneTcgHide`). On a product or set page it leads with
  that set's own products and names the set when three or more are from it, else "Popular sealed". One block a page, moved from the very end to
  right after the prices (product) or the products (set). Never above prices or content, never beside a buy button, never floating.
- **Kept off:** the top banner, the side rails and the eBay strips. Tags are unchanged (`<page>-phone-tcg`), so clicks compare by date: before 27 Dec
  against after. No A/B test. Still behind the traffic gate
  (`ADS_ON`): nothing shows until the site has the visitors for it.

## 2026-12-28 · Links to our other sites stop counting for Google

The owner's card, 28 Dec: "Yes, one site per game" (YGO, SWU, Fab, Gundam cards and release-date product pages hidden from Google only;
links between our sites stop counting; all stay open, and it can be undone). Why: a dozen of our sites carry the same prices of the same
products and mostly link to each other, and Google has taken most of them out whole. That this is the cause is our best reading, not proven.

- **Links between our own sites are `nofollow`** (the footer cluster and `/our-sites`). They look and work the same for people. Rift Compare's change waits for
  February (its release push). Undo: take `nofollow` off again; the tests that pin it say where.
- This site itself stays in Google as it is.

## 2026-12-28 · Premium, quieter (owner)

"i feel like premium has too much now and looks way too flashy. I want it more subtle and the same vibe as mtgstocks". Newer than, and in
place of, the gradients, medals and graphics of 25 Dec. The same change on every site.

- **Header:** plain "Premium" text with a small arrow. The menu is one column of about ten names, a line, then "See Premium plans". The other
  tools are one press away, on the plan page, the dashboard and along the top of every tool.
- **Plan page:** a headline, two lines, the billing switch and four flat cards. Only Gold has a solid button. The full comparison is folded under
  the cards, and the questions are down to four. The art, the photo fan, the ribbon, the medals and "What's inside" are gone.
- **Home page:** one tool, two real rows and two faded ones, one button. No tabs.
- **Dashboard:** a plain heading, and the tools as a list of names.
- **The header's own Premium link** below the menu's width is plain text; its gold pill and star, and the bordered box around "Premium", are gone.
- Plans, prices, what each plan includes, checkout, and every address are unchanged. `tests/premium-quiet.test.ts` keeps the look.

## 2026-12-28 · The quick view opens with eBay's and TCGplayer's listings (owner)

"why did they add listings at the very bottom of the quick view now? They should be at the very, very top of the quick view". His sketch, on
every site; for quick views only it replaces 2026-11-17 (price history below the rows) and 2026-12-22 (eBay tiles under the photo, and
under the rows on a phone).

- **Computer:** left, the photo, the name, one line "Cheapest price $X Store" and TCGplayer's listings; right, eBay's live listings (up to
  eight, about four in view), the price history, then the price rows. **Phone:** the same as one list: photo and cheapest price, eBay, TCGplayer, a
  shorter chart, the rows.
- **What is listed** (`quickViewAds`, `lib/card-ads.ts`): this product's own listing first, then its set's, then the newest sets'. All from the
  day's import; no new eBay call. A TCGplayer tile shows its lowest listing, the figure the table's TCGplayer row shows, always US$.
- A visitor sees their own eBay's listings; with fewer than four, eBay US's follow in US$. A block with nothing to list is not drawn.
- The cheapest line is the row the table crowns (`priceRows().cheapest`), so a US$ price is never compared with another currency.
- Clicks: `quickview-ebay` as before, `quickview-tcgplayer` new. The paid rows in the table are unchanged. `tests/quick-listings.test.ts`.

## 2026-12-28 — The home page's top: ads under the hero, falling cards (owner)

The owner, on every site: "let's also move the ad positions to the very, very top … right under the hero", "I like more of like the falling
cards … blur and unblurred kind of effect", "let's bring back the pop-up ads for non-premium users" and "have all of that inside the see
what's moving before you buy". Ported from DexCompare; Gundam, Lorcana, YGO and Cyberpunk Compare share the files.

- **Behind the traffic gate:** today it keeps this site's ads and pop-ups off, so the ads and the panel below are built and nothing of
  them is drawn, fetched or left as a gap. They appear at the first release after the gate opens.
- **Ads** (`HomeAds.tsx`, `HomeAdsKit.tsx`, `lib/home-ad-tiles.ts`): two wide cards right under the hero, TCGplayer (US$ market price) and eBay
  (the import's own listings, else tagged searches with no price), and one product of each inside the hero, a slim strip on a phone. Never
  Amazon, no new eBay call. The browser asks `/api/home-ads` once (CDN, six hours). `from=` home-browse-tcg, home-browse-ebay,
  home-hero-tcg, home-hero-ebay.
- **"Suggested for you"** (`SuggestedForYou.tsx`): every visitor who isn't Premium, never on a visit's first page, no timer, no backdrop, one
  prompt a visit, never over a buy button. `from=` tcg-suggest, ebay-suggest; event `suggest`.
- **Hero:** the hand no longer leaves over what follows it: it opens inside the hero. The site's own box photos fall behind the words, not cards:
  card designs are never decoration here (CLAUDE.md, "The name"). CSS only, a still picture under reduced motion.
- **No moving section here:** with 17 products fewer than two boards have three real rows, so the sealed shelf, the Premium look and the
  deals row stay as they were.
- No giveaway sign: this site has no giveaway page.
- Title, description, h1, canonical, JSON-LD and caching are unchanged. `tests/home-ads.test.ts`, `tests/suggest-panel.test.ts`.

## 2026-12-29 · The home page says what we are, and stops lagging on phones (owner)

"I want people to know we are a price comparison website not a store"; "the dynamic home page is quite laggy on phone so make it better".

- **A line above the headline at every width:** "Price comparison site · N stores" (`components/home/CompareTag.tsx`). Above the h1, not after it: assistants
  keep about 200 characters from the h1, and those stay today's price.
- **Every product in the hero says how many stores its price was picked from** ("lowest of 38 stores"; a phone's side cards say "16 stores"), in the visitor's market.
- The bold line reads "Compare prices on …" (was "Buy … at the best price").
- **Phones and tablets (under 1024px) draw the same picture for less work.** The cards never stop falling, and a photo enlarged six times under a blur
  filter, masks over the stage and floor, the glass bar's backdrop blur and two breathing lights were all drawn again for every frame. Plain
  gradients stand in for them there; the falling cards, their blur-in and the scroll motion stay. A computer is unchanged.
- Measured on a phone screen with a processor slowed four times: Gundam 13 to 60 frames a second at rest and 26 to 42 while scrolling the hero, Rift 10 to 60
  and 22 to 44. Never put a filter, mask or backdrop blur back on the stage under 1024px: `tests/hero-phone.test.ts`.

## 2026-12-29: a set goes by its publisher's release day when TCGplayer's differs

TCGplayer dates Edgerunners: Burn Bright 30 June 2027, a placeholder. WeirdCo announced 2 April 2027 (prerelease from 26 March), and our guides
already say so. The set and pre-order pages would have shown June.

- **`lib/set-releases.ts`** lists such sets by TCGplayer group id, with the publisher's day and its source; the import applies it, so every date label agrees.
- The pre-order page's "When does it release?" answer says where the day comes from.
- Only a day the publisher itself gives goes in. Never a shop's, a distributor's or a fan site's.

## 2026-12-29 · The free price file holds independent stores' prices only (owner)

Bill's yes to making the free price files shop prices only, as Dex, MTG and OP Compare did the same day. `/prices.json` used
TCGplayer's price whenever it was the cheapest. People reuse this file on their own sites, and TCGplayer's prices are not ours to hand on.

- The file now takes the cheapest in-stock independent store per market (`storeItems` in `lib/price-api.ts`). A product no store has in
  stock in a market has no price there, and made-up alert items (launch boxes) are out: it lists real products only.
- `/collection` and the profile read a new static `/collection-prices.json` with the prices our product pages show, so a member's total
  does not change. It is for our own pages: not open to other origins and not advertised.
- The alert feed is unchanged. `tests/price-api.test.ts` checks every price in the file against a store's own listing.

## 2026-12-29: the new-year guide, with blocks that move as you scroll (owner)

Bill asked for new-year guides on every site with scroll animations on the posts themselves. Ours: `/blog/cyberpunk-tcg-2027-events-and-set-2-dates`. The 2027 event calendar and Set 2 dates, with what to buy for them; no post here had the events.

- `lib/story.ts` + `styles/story.css`: a photo shelf, a timeline, bars and figures in plain HTML with CSS scroll timelines. No script; every word and
  number is in the page with motion off; only transform and (on a computer) blur move, and reduced motion turns it off. `blog/[slug]/layout.tsx`
  imports the stylesheet, because the tests render the page itself.
- Prices in the text are dated figures from our own daily history, so the comparison stays true when prices move. No forecast.

## 2026-12-29 · The home page shows what the site does while you scroll, and the search box can be tried with a tap (owner)

"when you scroll down, it visually like shows you like what our website does ... like the price rows and everything in a very, very like very cool
dynamic visual way", and "some suggestions in the search bar for people to click on ... it kind of auto fills it".

- `components/home/PriceStory.tsx`, right after the ads under the hero: one still stage, four steps set by the scroll (`use-moving-stage.ts`). A
  search is typed, the shops' prices arrive, they fall into order with the cheapest on top, then the price line draws. It answers "is this a shop?"
  by showing: you buy from the store, never from us.
- Every figure is real and in the shop's own currency: a product four or more independent shops have in stock today, five of them spread from the
  cheapest up (none over 1.6 times it, so the gap is not flattering), and its recorded daily prices. No eBay, TCGplayer or Amazon price is in it. No
  such product in a market: no section.
- Only opacity and transform move (the line is revealed by a clip). Nothing is pinned under reduced motion or in a window it does not fit: the steps
  are buttons then. The scene is hidden from screen readers; the four steps and the link to all the prices are words in the HTML.
- `components/home/SearchTries.tsx`: up to four searches under the hero's box. A tap types one letter by letter, as keys would, so the box's own list
  opens. It never sends the search. On a phone the box is not focused, because the keyboard would cover the list.
- Counted as `home_moving` `story:step:N`, `story:open` and `story:try:N`. The shared files are the same on every site; `story-site.tsx` and
  `HomeStory.tsx` are each site's own. `tests/price-story.test.ts`.

## 2026-12-29 · The scroll story sits after the ads and the products (owner)

"the scroll through demo should come after and all the ads and everything should still be the main focus on the homepage"

- `HomeStory` moves from right under the hero to below the ads, the moving prices, the product rows and the guides, just above the page's closing
  text and questions. This replaces the place given in the entry above. The story itself and the searches under the search box are unchanged.
- Never put it above an ad, a price row or a product row again. `tests/home-story-place.test.ts`.

## 2026-12-29 · Amazon's API is shared out by buy clicks (owner)

Bill: "We should give the API based on the ratio of buy clicks a site gets." Every site shares one Amazon allowance per country, and
since about 8 December Amazon sizes it by what the API's links sell. The 28 days to 28 December set each site's share of about 3,300
US calls and 1,000 calls in each other country (searches in one import plus price calls in one build). Here: US 45 searches and 5 price calls, 12 and 3 elsewhere (was 0). The product pages can show Amazon's own price again.
The numbers are ceilings: an environment variable can only lower them, and prices, matching and links work as before. This replaces the
splits of 2026-11-19 and later. To change it, take fresh buy-click totals for all sites and change every site together.

## 2026-12-30 · Price charts: 1 and 7 days free, the full history is Premium (owner)

Bill: "for non-premium accounts, they can only see like a 1-day change and a 7-day change. Whereas for premium users, they get the full
price history data. So the site should default to a 7-day change", and a press on 30 days, 3 months or All should "show like, get premium now".

- Every chart opens on 7 days, for members too. 30D, 3M and All are shown with a small padlock; a press opens one quiet line in place with a
  link to `/premium?from=price_history`. It never opens by itself. A range the record cannot fill yet is not offered (3M needs more than 91
  recorded days), and a product with a week or less has nothing locked. Rules: `src/lib/history-access.ts`, `components/premium/HistoryGate.tsx`.
- Pages and the quick view's data are one CDN copy for everyone, so they carry only the last week and the number of recorded days. A member's
  browser asks for the rest from its own CDN-cached route. The lock is on the page, like the Gold tools: the record itself is no secret.
- **The paid ranges draw the shops' own prices only.** TCGplayer's line stays in the free 1 and 7 days: its terms do not let us sell its data.
  A product with no shop price recorded therefore has no locked range.
- Market index charts, a member's own collection chart and guide texts are not changed.

## 2026-12-30 · The item page follows the quick view (owner)

"I want that structure for our item pages as well. Right now we have the best price on the item page. I don't like that ... We don't need to
have that there. Yeah, have the same format, please."

- Left: the photo and the name, TCGplayer's listings, the price alert. Right: eBay's live listings, the price history, then the price rows. A
  block with nothing in it is not drawn. A phone reads one column: product, eBay, TCGplayer, history, alert, rows.
- The best-price box and the jump links are gone. The one-line answer under the name stays (search and AI assistants quote it), with one link
  down to the price rows.
- The listings are the quick view's own blocks and data: no new call to eBay or TCGplayer, never a price row, a rank or "the cheapest".
- Unchanged: addresses, titles, the h1, JSON-LD, the order of the price rows.
- The phone's top buy block is gone from the product page; the bar at the bottom stays.
- `tests/item-page-order.test.ts`.

## 2026-12-30 · Premium opens at once, a dashboard anyone can see, and a 7-day trial (owner)

"if I hover over it, it should have the drop down, yes, but if I click on it, it should take me to the page"; "Let's give people a 7-day trial ...
we can just say like $0 today"; "a premium dashboard that even non-premium users can see ... a really cool scroll animation"; "it just says my
watches. It doesn't have any details there."

- The header's Premium is a plain link to `/premium` for everyone. A mouse over it still shows the list; a visitor's Silver lines there open that
  feature on the dashboard, which says what it does and how to get it.
- `/premium` opens with the trial button, then every feature with its icon, then the scroll show (`components/plans/PremiumShow.tsx`): one feature
  at a time on a still stage, moved by opacity and transform (soft focus on a computer only), drawn plainly under reduced motion. Its figures are the shops' own prices.
- The trial is 7 days, card required, one per person, on Silver and Gold, given by RiftCompare's shared checkout, which also tells us when an
  account has had it. This replaces "no trials" (11 December).
- Locked controls lead straight to `/premium`. The signed-out alerts page says what alerts do, what is free and both ways in. One line about
  Premium follows a set alert (and the deals list, where there is one). No new pop-up.
- The collection is free, so it is no longer sold as a Premium feature. `tests/premium-open.test.ts`.

## 2026-12-30: Premium in the phone menu opens the page

The live check after the Premium release found that on sites whose phone header has no Premium link, pressing "Premium" in the phone menu
still only opened a list. The owner asked for the page ("if I click on it, it should take me to the page"), so the word is now a link to
`/premium` and only the arrow beside it opens the list (`PremiumMenuList`, `tests/premium-menu-phone.test.ts`).

## 2026-12-30: A free day of Premium for coming back (owner)

Bill: "we need a better loyalty system [...] there should be like a progress bar towards like 1 day of premium, and they can claim it".

- One slim row (`components/plans/DayBar.tsx`) shows the points toward a day of Premium, today's check-in and the claim: on the home page under the
  ads, on the account page and on the Premium pages. 28 points is a day (seven check-ins in a row), one a week at most. The rules live with
  the shared account service (TCGEmpire `lib/loyalty.ts`, DECISIONS.md same date); this site only draws them and keeps no balance.
- `DayBar.tsx` and `day-bar.css` are the same file on every site with accounts; only `day-bar-adapter.ts` differs. Change all of them.
- Nothing opens by itself and nothing is checked in without a press. The page is served with the signed-out row, and every state is as tall.
  The answer is kept in the browser for an hour, so it costs at most one request an hour and only for someone signed in. A dot on the
  account link says today's check-in is waiting.
- Points are never given for pressing an eBay, Amazon or TCGplayer link: Amazon's programme bans it and eBay has not approved it.
- `tests/day-bar.test.ts`.

## 2026-12-30 · No page spotlights the best price or the store that has it (owner)

"we should not have like an area saying like just specifically spotlighting the best price, like buy from, like cheapest at this site [...] It should be like
a non-biased price row where you have all the price rows, and we still just have eBay and TCG Play at the very top [...] I think it should be like global
standard."

- Gone everywhere: a box, sticky bar, button, tile line, answer sentence, FAQ answer, share text or link picture that names one store as the cheapest.
- In their place: "From $X · N stores" and a link to the price rows. On a phone the bar at the bottom says "See all prices" and goes to the rows.
- Kept: the rows themselves with the small Best price tag, paid rows on top, lists of deals on several products, carts and basket plans, price alerts.
- Expect fewer one-tap clicks to stores from the release date: the short cuts to one store are gone. It is not a fault.
- `tests/no-price-spotlight.test.ts`.

## 2026-12-30 · The Premium page has one order (owner: "the scroll organisation is messy")

Every feature was told twice before the plans, and the plans started more than six screens down on a computer. The page is now, on every site:

- The offer with the price note; "What Premium does"; the four plans; "Not ready for a plan?" (the ways in without one); "Every feature, by plan" with the
  folded comparison under it; the questions. One heading each, one gap between them.
- The scroll show keeps the list of its features in view and changes only what is inside one still card. One feature leaves before the next arrives, and each
  takes about half a screen of scroll. A screen under 620px high, no scripts or reduced motion: plain cards one under the other.
- `PremiumShow.tsx` and `show.css` are the same files on every site (OP Compare's import differs). `tests/premium-open.test.ts` pins the order.

## 2026-12-30 · TCGplayer's listings lead every page: down the sides on computers, under the title elsewhere (owner)

"Why are the TCGPlayer ads listings at the bottom of every page. They should be higher up or on the sides." And: "for pages like the homepage where we
already have the ads we should probably put it on the sides."

- **Why they were at the bottom:** on 21 December the side rails and the top banner went off ("too much of us, repels people"), which left only the block
  under each page's content. This entry reverses the rails half of that day; the banner above the title stays gone, and its code with it.
- **Computers with room beside the page: both side rails** are on again, on every page. They stand still (never follow the scroll). On a home page
  they start under the hero and its two shop ads, which already carry the listings there (`lib/use-rail-top.ts`).
- **Narrower (phones, tablets, small laptops): one compact strip right under the page's title** (`TitleAds.tsx`), and no second block below that page's
  content. A set page's strip leads with the set's own products.
- **Item pages on computers:** a smaller photo, so TCGplayer's own listings under it are in the first screen.
- Watch: people leaving after one page, and TCGplayer clicks per 100 visits, against 21-30 December. Undo: `GUTTER_ADS_ON` and `TITLE_ADS_ON`.
- `tests/phone-tcg-ads.test.ts`.

## 2026-12-30 · eBay's ads get the attention TCGplayer's had (owner)

"Why are we sending triple the buy clicks to TCGPlayer than eBay can we fix that pls - get more eBay ads more attention"

- eBay's row was already first in every price list, and most boxes have an eBay listing, so neither was the cause. What was: TCGplayer's listings came first
  in the home page's ads and the "Suggested for you" panel, and eBay's tiles in the quick view and on product pages had no button.
- Each eBay tile there now shows its name, price and a solid "View on eBay" button (`QuickListings.tsx`).
- eBay comes first in the home page's ads and in "Suggested for you" (`mixStores`, the same file on every card site); the two still take turns.
- No row moved, no price changed, no eBay call was added, and nothing names a cheapest shop. TCGplayer keeps every spot it has: the aim is more eBay
  clicks, not fewer TCGplayer ones. Read both together two weeks after release.
- **The new side rails and the strip under the title carry both shops:** eBay on the left with a solid button, TCGplayer on the right; in the strip they take
  turns, eBay first, and each tile names its shop. Each product shows once, at one shop. eBay's price shows only from a listing our import read in the last 26 hours, else the tile is an eBay search
  with no price (`lib/ebay-turn.ts`). No eBay call added, and the strip keeps its height, so nothing moves.
- `tests/ebay-attention.test.ts`.

## 2026-12-30 · Our widgets' credit line is our name, nofollow

Google counts a keyword-rich, followed link handed out inside a widget as link spam, and every snippet we gave away had one ("X price on
Cyberpunk Compare"). The line under each widget now names only Cyberpunk Compare, with `rel="nofollow"`, and so does the store badge. It still brings readers; it no
longer asks search engines for anything. Links worth having come from pages people quote, not from widgets.

## 2026-12-31 · A fast scroll speeds the home page's scroll animations up and skips none (owner)

"if I scroll relatively or moderately fast then it skips a lot of the animations which sucks - it should just speed it up but not skip them".
Measured: even a steady 500 pixels a second showed step 1 and then nothing until the scroll rested, because a passing scroll was kept from
changing anything (2026-12-29) and then went straight to the last. That rule is gone.

- `components/home/use-moving-stage.ts` (the same file on every site): the steps follow the scroll one after another, up or down, none left out.
  When the scroll is quicker than they are, every animation on the stage runs quicker (its playback rate, at most 6 times, no step under 240 ms)
  and is back at its calm pace once it has caught up. A tap still goes straight there; reduced motion is unchanged.
- The stage stands still a little longer (56% of a screen for a step of the story, was 42; 44% for a board of moving prices where there is one,
  was 38), so that a quick scroll has room for all of them.
- The story's search results had been there before the search was typed (the CSS variable they wait for was out of their reach). They now arrive as
  it is typed, and the typing is a fifth quicker.
- Checked at 500 to 5,000 pixels a second, with thumb flicks on a slowed phone and with a wheel: every step shows up to about 1,500 a second and
  on repeated flicks. A single sweep of three or more screens a second can carry the stage off the screen before its last step.
  `tests/price-story.test.ts`.

## 2026-12-31 · Cases first, and a push for items at US$600 and up (owner)

"More booster boxes and cases need buy click links pls. We need to advertise those. Cases first as well. Big ticket items. One case purchase can reach
out entire day target." Then: "we need a big push for big ticket items worth $600+ like cases and try to get the buy_clicks there and users to purchase
those items."

- **One rule for every shop ad** (`lib/case-first.ts`, the same file on every card site): sealed items at US$600 and up lead, then cheaper cases, a box or
  another product between each; anything past US$4,000 waits at the end. The home page's ads show a case in one shop and a box in the other. "Suggested for
  you" and the browse row follow the same order. It replaces "nobody is met by a US$1,000 case first".
- **"Get the sealed case"** (`components/CaseBuy.tsx`): on a box's page and in its quick view, one slim band between the price history and the price rows, with
  a buy button at eBay and one at TCGplayer. Everyone sees it. The same set's case only; each price is that shop's own, in its own currency, or "See price".
  A price per box appears only when the case's own title says how many boxes it holds. Tagged Ad; never a store row, "the cheapest", an alert or the feed.
- Every case's ad tile says "Case" on the photo, because the name under it is cut off and a US$700 case read as a dear box.
- "Booster Display Case" was read as a storage case, so those cases ranked as boxes (`lib/sealed-rank.ts`). Fixed. So is
  the count: "Vol.2 - Booster Box Case" read as two boxes, and the box price came out wrong.
- The import wrote no read time on an eBay price, so the side rails, the strip under the title and this band could never show one here ("See price"). It does now.
- No eBay call was added and no price changed. Read it by `buy_click` / placement `case-buy` and tier `case`, mid-January.
- `tests/case-first.test.ts`, `tests/case-buy.test.ts`.
- **Round two, the same day (owner: "the big push for this shouldn't just be for TCG prices, but for all of our TCG websites"):** "Cases" is a way in under
  the home search and, where three real cases can be bought, the first board of "See what's moving"; the cases list and a set's page open with sealed cases, each
  with its own eBay and TCGplayer button and tag. US$600 and up first, then what most stores have; none past US$4,000; with none to buy, nothing is drawn.

## 2026-12-31 · The collection opens as a binder (owner)

Bill: "for the collection as well, I kind of want it to like, feel like a binder ... You can kind of like click on a button and it opens it as a
binder and like makes it look nice." `/collection` has an "Open my binder" button: a cover that opens, pages that turn by drag, arrow or key, nine card
pockets or four box pockets a page, set tabs, and a card that comes out of its pocket with its links. The list below is unchanged.

- `components/binder/Binder.tsx`, `binder.css` and `lib/binder.ts` are the same files on all 11 card sites with a collection: change every copy. `binderItem` in `components/vault/VaultView.tsx` hands it the list the page already drew;
  the binder fetches and prices nothing of its own.
- It never opens by itself. Motion is transforms only, no blur or mask (they lag phones), and off for reduced motion. The phone's Back button closes it.
- A sheet's `z-index` is React's: a drag must put its own value back, never "", or a sheet let go half way drops under the pile.
- Event `binder_open` (items). `tests/binder.test.ts`.

## 2027-01-01: the side ads are off; the listings lead from under the title (owner)

Owner: "are the ads on the sides doing anything? if not we can get rid of them".
- They were not. From their return on 30 December to 1 January (under two days, over New Year) the side rails took 4 of about 720 computer buy
  clicks on DexCompare, MTG Compare, RiftCompare, OP Compare and TCG Prices together. In two weeks of December they made A$128 on five orders, A$117
  of it one order.
- `GUTTER_ADS_ON` is false on every card site (`components/GutterAds.tsx`). The strip under a page's title (`TitleAds`), eBay and TCGplayer taking
  turns, now shows at every width, where wide windows used to hide it. Home pages keep their hero and browse ads.
- The rail's code stays, unused, so the switch can go back. `tests/phone-tcg-ads.test.ts` pins it off.

## 2027-01-01: The region row is on the phone home page (owner)

Owner: "On mobile phone we should include the region switcher on the home page to pick a region".

- It replaces the phone rule that hid the row (26 November and 21 December, to cut clutter above the products): one line under the
  search, flag and code, every region in view, no second row and no sideways scroll.
- `globals.css` `region-strip` is the same block on every site; the header keeps its own region menu. Nothing changes at 640px and up.
  `tests/phone-region-row.test.ts`.

## 2027-01-01: 20% off the first year of Premium until 10 January (owner)

Owner: "lets give a new year discount for premium".

- 20% off the first 12 months of a new Silver or Gold plan, monthly or yearly, after the free trial. Silver US$4.79 a month or US$39.99 a
  year, Gold US$7.99 or US$63.99, then the normal price. Not Diamond, not passes, not a member's change of plan.
- It ends at midnight US Pacific after 10 January 2027 and switches itself off (`lib/premium-sale.ts`, the same file on every site). Pages
  are stored for hours, so the browser reads the clock (`components/plans/sale.tsx`).
- Why 20%: it brings back last year's yearly price without going under what members who joined before 1 January pay.
- RiftCompare's checkout takes it off for this site, so this must not go live before RiftCompare's. `tests/premium-sale.test.ts`.

## 2027-01-01: Shops are read twice a day, not once

Owner: "can we update our price that are not ebay prices twice as frequently as currently pls? expecially tcgplayer".

- `refresh-prices.yml` gains a run at 12:17 UTC, twelve hours from the main one. It makes no eBay or Amazon call and no release: its prices go live
  through the `live-data` branch. The daily release, IndexNow and the eBay pass stay on the main run.
- TCGplayer's prices here come from TCGCSV, which changes once a day (about 20:00 UTC), so the second run freshens shops, and TCGplayer only
  when it is the first to see that day's file.
- TCG Prices reads this data, so it gains too. Undo: delete the added cron line.

## 2027-01-01: Silver's next price rise is 1 March 2027, and product pages say what Premium does (owner)

Owner: "lets get more people to pay for premium. Also the prices should have increased by now. Can we schedule the next price increase for
March 2027 please?" He set the month; the figures and the day are ours, and the 1 January rise (to US$5.99 / 49.99) did happen on time.

- From 1 March 2027, 00:00 Sydney, a NEW Silver member pays US$6.99 a month or US$59.99 a year, and a Month Pass is US$7.99 (it must cost more
  than a month of the plan). Gold, Diamond and the other passes stay. Nobody already paying is re-priced.
- It happens by the clock, with no release that day: `lib/plans.ts` (the same file on every site). RiftCompare's checkout charges for this site by the same clock.
- The note about it shows from 1 to 28 February only. Two months of "going up soon" is noise, and January already has the New Year offer.
- Why so few paid: the plan page sells, but hardly anyone saw it (RiftCompare 42, MTG Compare 33, DexCompare 28 visitors in two weeks). Most
  visitors only see a product page, so one quiet line sits under its price rows (`PremiumLine at="item"`). Never above a price, no pop-up, gone
  for a member.
- `premium_press` in Vercel counts a press on any Premium link, with where it was. Google's count misses visitors who refuse its cookies.
- Read two weeks after it goes live: presses, visits to /premium, checkouts. No presses on the line, and it goes. `tests/premium-item-line.test.ts`.

## 2027-01-01: A buy click says whether it was for a case or a box

- `buy_tier` said "other" for every click on this site: it read the kind from the link's `p`, which is a product number here. So nobody could tell
  whether the owner's push for cases (31 December) works, and the boxes and cases holdout never saw a case click.
- `lib/buy-tier.ts` reads it from words: an ad's own, else the product its row links to, else the page's. An ad never counts as the page it sits
  on. When nothing names a product, nothing is claimed.
- Case and box numbers on this site start with the release after this. Never compare them with the days before. `tests/buy-tier.test.ts`.

## 2027-01-01: The Beta vs Retail guide answers the search it is shown for

- It is this site's biggest Google page (2,230 views in 90 days to 29 December, place 7.6) and 33 people pressed it. It was written before the Retail
  release and still said "on shelves from 6 November", with no price on it.
- Now: the answer in the first line and the title (36 packs or 24), both MSRPs, and a table with today's price, price per pack and stores in stock. Same
  address. New post tokens `{{perpack:ID:PACKS}}` and `{{from:ID}}` (`lib/post-render.ts`); the second never names a store.
- The Beta market post called the Retail box 36 packs, twice. It is 24.
- Read 29 January: presses per view (was 1.5%) and clicks on to the two product pages. `tests/beta-vs-retail.test.ts`.

## 2027-01-01: The March rise is 30%, and it is said now with what waiting costs (owner)

Owner: "we should make this price rise quite significant as well. We should make it like a 30% price rise. ... it's called cost of delay. So people are
more incentivized to pay for something now if there is a cost for the delay", and "maybe we should say like, we'll be increasing the price every 3 months,
every quarter". This replaces the figures and the February start in the entry above.

- From 1 March 2027, 00:00 Sydney, a NEW Silver member pays US$7.79 a month or US$64.99 a year (30% more on both), and a Month Pass is US$8.99 (it must
  cost more than a month of the plan). Gold, Diamond and the other passes stay. Nobody already paying is re-priced.
- The note on the plan page shows from now until that day: today's price, the March price and day, and what waiting costs over a year (US$21.60 on the
  monthly plan). One quiet line, no countdown, no pop-up. Its figures are worked out from the prices (`RISE_HEADLINE`, `RISE_LINE`).
- It says the price for new members goes up every three months. That must stay true: the next rises are due 1 June, 1 September and 1 December 2027, and each
  is set before the one ahead of it happens. If a rise is ever skipped, take the sentence out the same day.

## 2027-01-02: The free day leads to a plan, and a padlock is one press from the free trial

Bill, 2 Jan 2027: "I like the retention idea ... check in to get like a day of premium. But we also want to try to get more people to pay for
premium because that's our stable source of income ... do everything in our power to, you know, get people to pay for premium."

- **A free day that ends somewhere.** While an earned day or a pass is on, the check-in row names its end and, once today's check-in is done,
  offers "Keep it" with the price after the free days, straight to checkout. When it is over one quiet link stays until the next one opens. The
  member's own Premium page has the same button at its top. Checkout already took these members, with the trial; no page had told them.
- **One press from a padlock.** The offer under a locked chart range starts the free trial itself (`plans/trial-start.tsx`), with "See plans"
  beside it. It used to open /premium, where the same button waited. An account that has had its free days is no longer told "7 days free" there.
- **Nothing more is given away.** The day still takes 28 points, one a week, never for a member on a plan. No pop-up, no email. Presses are
  counted as `nudge:free-day` and `gate:price-history`. `tests/keep-the-day.test.ts`.

## 2027-01-02: TCGplayer first, eBay second, Amazon third (owner)

Owner: "If there was a priority, it would be number 1 TCG Player, number 2 would be eBay, and then number 3 would be Amazon ... make all the
changes you need." This replaces every older "eBay first" and "cheaper of the two on top" rule (27 October, 6 and 17 November, 30 December).

- One order wherever the three sit together: the pinned rows above the shops, the strip under a page's title, the home page's ads, the sealed
  case offer, the "last viewed" bar, the quick view and the item page. The strip and the home ads still take turns; TCGplayer has the first.
- On a phone TCGplayer's listings now come before eBay's in the quick view and on item pages. A computer keeps the two columns (TCGplayer
  left, eBay right).
- The buy button on a list row (set pages and the sealed lists) goes to TCGplayer's own listing when it has the product at a US$ price.
- Unchanged: shop rows stay sorted by price, the Best price tag stays on the real cheapest, paid rows keep their small Ad tag, and no Amazon
  in strips or pop-ups.

## 2027-01-02: Local events near you (/events)

Owner: "we should probably have events on our individual compare websites ... happening like locally within the region".

- One page, `/events`: what local shops run, by region, state and day, with the price, the ticket link and a calendar file, then the big events where the
  organiser has published dates. No page per city or event: those would be thin.
- The list is the shops' own tickets, read once a day for every site by `Specifxx/tcgcompare` (`events.yml`, its `events` branch); this site copies its game's file
  (`scripts/events-sync.ts` to `data/events.json`) and visits no shop. The publisher's event finder is linked, never copied.
- Big events are typed by hand in `src/content/major-events.ts` with the page that says each date. A list over seven days old is hidden.
- `lib/events/kit.ts` and `components/events/` are RiftCompare's, the same on every site but `adapter.tsx` and `look.ts`. The ops checks are on tcgcompare and TCGEmpire.

## 2027-01-02: Fetch TCG is no priority row

Owner: "don't make fetch TCG like a priority price row. It shouldn't be at the very top if it's not cheap."

- `FETCH_PINNED` is false again (`lib/affiliate.ts`), reversing 2026-12-17: in Australia the Fetch TCG row sorts by price among the shops, in the price table
  and the quick view. It reaches the top of the shop rows only when it is the cheapest. TCGplayer, eBay and Amazon stay first.
- It keeps its small Ad tag, its referral link and its click count. The methodology page says it sits in price order.
- Turn the pin back on only when the owner asks.
- The site is sealed only and Fetch lists single cards, so no page draws the row today; the switch and the order are kept right for the day one does.

## 2027-01-02: The search box finds sets and card numbers

Owner, on mydextcg.com's search bar: "if you like search a set or a card number, like the search bar should also still work as well."

- This site lists sealed product, so a card's number ("GD01-001", "LOB-EN001", "SOR 012", "12/204 14") found nothing. Now it finds the set the card is from and that
  set's products (`lib/search-sets.ts`). A set's name or code ("OBF", "sv3") puts a link to the set page first.
- It only adds: a number is read only when the words found no product, a code more than three sets share names none of them, and nothing here touches store matching.
- `lib/card-find.ts` (set names, codes, mistyped words) is the same file on DexCompare, MTG Compare and the sealed card sites; change all of them. `search-sets.ts` is the same on
  the sealed ones. The ideas are common to every card search; the words and the code are ours.
- `tests/card-find.test.ts`, `tests/search-sets.test.ts`.

## 2027-01-02: A release timeline and a market page

Owner, on cardwatch.net, mydextcg.com, tcgcompare.com and pokeprice.gg: "I want you to implement all of these features in one pass and deploy it in one go."

- **Release calendar as a timeline:** what is coming, month by month, soonest first, with a countdown to the next date and links that jump to a month.
- **`/market`:** the week in one page, counted from our own history: how many products are in stock, how many cost less or more than seven days ago, the sets and the biggest
  moves. A week's change needs two shops on both days; a move over 40% is left out as a listing mistake. It counts and dates, and never says where a price will go. Seven days
  only, because longer history is a member feature. No shop is named as the cheapest.
- `lib/release-timeline.ts`, `lib/market-board.ts`, `lib/market-data.ts` and both pages are the same files on the seven sealed card sites. `tests/market-timeline.test.ts`.

## 2027-01-02: TCGplayer, eBay and Amazon always lead, one "View deal" button

Owner: "even if there isnt any ebay price there should be a link - check on ebay"; "THE TOP THREE ROWS SHOULD BE 1. TCGPLAYER, 2. EBAY, 3. AMAZON - AND IF THERE IS NO
PRICE JUST MAKE THE BUTTON SAY "CHECK ON XXX""; "WE SHOULD STILL HAVE SOME EBAY ADS AND THE EBAY PRICE ROW - JUST NOT USING THE API".

- **Every price table and quick view** opens with the three rows, also with no store in stock and on the pre-order lists. Until now none of the three had a row without a price.
- **Amazon for every sealed product:** the 2026-11-12 rule "no row where Amazon doesn't carry it" (`amazonCarries`) is gone. Its number is still only the API's.
- **One button** (`lib/buy-button.ts`): "View deal" with a price, "Check on ..." without one. Green for the three, grey for every other store, whichever is cheapest (the
  Best price tag still marks that row). Buttons that buy nothing use `.btn-primary`.
- **The eBay block is never empty:** with no listing of ours it shows this product and others of its set as tagged searches, with no price and no eBay call.
- **Singapore has no Amazon row:** we have no Amazon programme there. `tests/three-rows.test.ts`.

## 2027-01-02: My collection works like RiftCompare's, and is one tap away (owner)

"WE NEED TO IMPROVE THE COLLECTION TO BE SIMILAR TO HOW RIFTCOMPARE DOES IT ... WE NEED TO BE ABLE TO QUICKLY NAVIGATE TO IT AS WELL".

- The page: value today with this week's change, "Since you bought" (an item's paid price can be typed in), "What moved this week", a search that
  adds without leaving the page, then a picture of everything owned, dearest first.
- The way in: a Collection link in the header (icon from 768px, the word from 1440px, where the row has room), the phone's bottom bar, the menu.
- `w` in `/collection-prices.json` is the price a week ago on the SAME basis as today's, or absent. A price with no such record (often
  TCGplayer's own low) says nothing rather than comparing two different kinds of price; a change over 3x is a wrong listing and is left out. The
  week's total is said only when the items it covers are at least half of the value.
- `lib/vault-board.ts`, `components/vault/VaultBoard.tsx`, `board.css` and `CollectionHeaderLink.tsx` are the same files on nine card sites
  (Dex, MTG, TCG Prices, Gundam, Lorcana, YGO, Cyberpunk, Fab, SWU): change all nine. `tests/vault-board.test.ts`.

## 2027-01-02: No page draws its TCGplayer and eBay strip at the bottom any more

Owner: "why is the tcgplayer ad still at the bottom for some pages".

Cause: on 30 December the strip went under the title on lists, sets, guides and tools; the collection, alerts, account and Premium pages kept their old block at the bottom.

- The collection, alerts and the signed-in account have `TitleAds` under the title. The plans page and the sign-in form have no block. `tests/ads-for-everyone.test.ts`.

## 2027-01-02: 4 more UK and EU shops

Owner: "can we get some more eu and UK stores on our websitre please?"

Cyberpunk Compare gains 3 UK and 1 EU shops (`src/content/stores.ts`), from one sweep of about 1,500 shops for all the card sites. Each was asked through this site's own
reader and had sealed product of ours in stock, in pounds or euros.

- Left out: shops under three months old, under a year old with no second sign of life, with no contact details, that take crypto only, that only hand
  over at a counter, or that are a second address of a shop we list. A shop that refused us was not asked again.
- English product only, as before. A euro-priced shop whose unmarked titles mostly mean German, French, Spanish or Italian boxes was left out of this
  site: our readers can't tell those from English ones. No matching rule was changed.

## 2027-01-02: The home page shows the rest of the site in moving tiles

Owner: "can we also copy some of the homepage animations that https://dextcg.com/#features and put it on our card engine for all our tcg websites?"
Only the idea is taken (feature tiles whose pictures move as you scroll): no code, picture or wording of theirs.

- `components/home/MovingTiles.tsx` (the same file on the eleven card sites) sits under the price story, low on the page: two drifting rows of real products, an
  alert on a real box, a collection filling up, the same box in each country at its own price. Every picture and price is today's data.
- The pictures follow the scroll (CSS view timelines, transform and opacity only), so a fast scroll plays them faster and skips none. Without support for that, or
  under reduced motion, every tile simply stands finished. No words are ever hidden. `tests/moving-tiles.test.ts`.

## 2027-01-02: small region switches where prices are read

Bill: "there should be some more small areas that helps the users switch regions in our websites". The header and the home page had the switch; someone who
landed on a list, an item or a quick view had to scroll back up for it. `src/components/RegionLine.tsx` is one line, a flag and the region's name with the browser's own
menu behind it, and it now stands on lists, by the price rows, in the quick view and in the footer wherever one was missing. It is 16 files here.

- The choices are the site's own `MARKETS`: a region added or closed changes every switch with no edit.
- It uses the header's own way of switching, so the pick is remembered and the page reprices or moves to the same page in that region.
- Never a pop-up, a banner or a heading, and no price is converted. 32px to the eye, 44px to a finger.
