// The ONE game-specific configuration file. Cyberpunk Compare, YGO Compare,
// Lorcana Compare and Gundam Compare run the same engine (the Rift Compare
// playbook, rebuilt lean); everything that differs between them — names,
// colours, data sources, stores, copy — lives here or in src/content/. Keep
// engine code free of game names.
import type { SiteConfig } from "@/lib/site-types";
import { STORES } from "@/content/stores";

export const SITE: SiteConfig = {
  key: "cyberpunk",
  name: "Cyberpunk Compare",
  shortName: "CyberpunkCompare",
  wordmark: ["CYBERPUNK", "COMPARE"],
  game: "Cyberpunk TCG",
  gameShort: "Cyberpunk TCG",
  guideExamples: ["Booster Box", "Booster Box Case", "Starter Deck"],
  domain: "cyberpunkcompare.com",
  // The bare domain is the address (owner, 2026-11-01: cyberpunkcompare.com).
  apexHost: true,
  // A young, sealed-first game (launch plan, 2026-11-01): the homepage opens with the big sealed hero (owner, 2026-11-03).
  homeSealedHero: true,
  tagline: "Compare Cyberpunk TCG prices across every store",
  description:
    "Free Cyberpunk TCG price comparison: live prices for Welcome to Night City booster boxes, starter decks and singles, Beta and Retail, across TCGplayer, eBay and game stores in the US, UK, Canada, Australia and Europe.",
  keywords: [
    "cyberpunk tcg prices",
    "cyberpunk tcg booster box",
    "welcome to night city booster box",
    "cyberpunk tcg beta booster box price",
    "cyberpunk tcg card prices",
    "where to buy cyberpunk tcg",
  ],
  adminEmails: ["bill.jyang101@gmail.com"],
  supportEmail: "compareempire@gmail.com",
  ownerEmail: "bill.jyang101@gmail.com",

  priceAlerts: true,
  storeSpotlight: true,
  // This site's own invite to the Discord hub (lands in #more-tcgs, the hub's room for Cyberpunk and the other games; game-first rooms, 2026-11-26). Shown on the Hot 100 strip.
  discordInvite: "https://discord.gg/gvRKMSq2Ym",
  instagram: "https://www.instagram.com/tcgprices.app/",
  // The phone bottom nav (components/BottomNav.tsx, DECISIONS.md 2026-11-18): "optin" = only a visitor who opens any page with ?bn=1
  // sees it; "on" = everyone on a phone; "off" is the rollback (it ignores ?bn=1 too).
  bottomNav: "on",
  // Impact (account 7385758) ownership token for cyberpunkcompare.com's own property, 2026-11-17.
  impactSiteVerification: "5a2cee06-a85e-4589-b82b-9e66b1d73992",
  amazonAuTag: "cyberpunkcompare-22",
  tcgcsvCategoryId: 92,
  tcgplayerSlug: "cyberpunk-tcg",
  // Booster boxes in one Booster Box Case (eBay titles and store listings, 2026-11-07): a listing stating another count is another product.
  caseUnits: 6,
  ebay: {
    // Card names ("V - Corporate Exile", "Minotaur") are not unique to the
    // game, so every search names it.
    query: "cyberpunk tcg",
    singlesCategoryId: "183454",
    sealedCategoryId: "183456",
    minPriceUsd: 10,
    // Its OWN eBay app (owner, 2026-11-01: a new keyset, not the one Gundam,
    // Lorcana and YGO share), now shared three ways (owner, 2026-11-10):
    // MotorCompare 3,300, BandaiCompare 1,000, Cyberpunk Compare 600 of its
    // 5,000 a day. The catalogue spends about 360. Raise only with the owner.
    dailyBudget: 600,
    // Canada joins (owner's region split, 2026-11-10: 86 Canadian visitors a month, no Canadian eBay search). The
    // catalogue has about 120 eligible products, so 0.2 each (120 a day) searches every one in the UK, Australia and
    // Canada daily, and the US's 240 slots cover its 120 with room: about 480 of the 600.
    marketShares: { US: 0.4, UK: 0.2, AU: 0.2, CA: 0.2 },
    runHourUtc: 0,
    // How sellers write (lib/import/ebay-title.ts): the game with the video game's year, and its first set beside its starter decks
    // and event kits.
    titles: { also: ["cyberpunk", "cyberpunk 2077"], series: ["Welcome to Night City"] },
  },

  // TCGplayer numbers a card "012" in the Retail print and "B012" in the Beta
  // one (no set code, no total); stores write the same ("Detonate (B031)").
  // The low-traction cull (owner, 2026-11-07): cards under $1 leave the catalogue once their set is
  // 120 days old (none is yet); any card page Search Console shows people finding stays.
  catalogMinCardCents: 100,

  // Sealed only (owner, 2026-12-18: "move all our card game sites except riftcompare to the dex/mtg engine pls and focus on sealed
  // products"): boxes, cases and decks, like DexCompare and MTG Compare. Card URLs 301 to their set (data/public/culled.json).
  sealedOnly: true,
  numberStyle: "plain",
  // The first set exists twice under the same names: "Welcome to Night City -
  // Beta" (Kickstarter, 36-pack boxes) and "- Retail" (24-pack boxes, 6 Nov
  // 2026), at very different prices. Stores call the retail box plain
  // "Booster Box"; Beta is always named, or a 36-pack / Kickstarter box.
  setEditions: [
    // "B031" is how the Beta print numbers its cards.
    { word: "beta", implied: /\b36[- ]?(packs?|ct|count)\b|kickstarter|\bbackers?\b|\bB\d{3}\b/i },
    { word: "retail", default: true },
  ],
  rarityMustAgree: true,
  // The promo sets reuse the main set's names and numbers ("Adam Smasher - Ender of Legends" 001 is both the
  // Pre-Release Retail promo and, as "(Epic)", the main set's card): a title naming Welcome to Night City is never
  // a promo's (2026-11-19).
  setNameMustAgree: true,
  rarityNames: {
    C: "Common",
    UC: "Uncommon",
    R: "Rare",
    E: "Epic",
    S: "Secret",
    IL: "Iconic Legend",
    IO: "Iconic",
    IS: "Iconic Secret",
    NR: "Nova Rare",
  },
  rarityAliases: {
    "Iconic Legend": ["ILegend", "Iconic Legend Rare"],
    "Iconic Secret": ["ISecret", "Iconic Secret Rare"],
    "Secret": ["Secret Rare"],
    "Epic": ["Epic Rare"],
    "Nova Rare": ["Nova"],
  },
  extraAttrs: ["Color", "CardType", "Tags", "Cost", "Power", "RAM", "Eddies"],
  sealedTypes: [
    [/\b(sleeves?|playmat|deck box|binder|dice|tokens?)\b/i, "Insert"],
    [/\bcase\b/i, "Case"],
    // TCGplayer names a display "Starter Deck Display: The Heist - Beta"; stores
    // use "Starter Deck Display" for ONE deck (Irresistible Force AU$44.99,
    // Ultra Rare Cards £27.69, 2026-11-01), so a store's title without the
    // colon is a type no product has and never matches.
    [/starter deck display:/i, "Starter Deck Display"],
    [/starter deck display/i, "Starter Deck Display (store)"],
    [/starter deck/i, "Starter Deck"],
    [/pre-?release|event kit/i, "Prerelease"],
    [/booster (box|display)/i, "Booster Box"],
    [/booster pack|\bpack\b/i, "Booster Pack"],
    [/alpha kit/i, "Collection"],
  ],
  // Every rarity TCGplayer used on 2026-11-01, rarest first.
  rarityOrder: ["Iconic Secret", "Iconic Legend", "Iconic", "Secret", "Nova Rare", "Epic", "Rare", "Uncommon", "Common"],
  featureMinCents: 4000,
  chaseRarities: ["Iconic Secret", "Iconic Legend", "Iconic", "Secret"],
  cardHubs: [
    { facet: "color", attr: "Color", noun: ["colour", "colours"], titleCase: true, title: "{v} {game} cards", blurb: "Every Cyberpunk TCG card is one of five colours, each a way of playing Night City." },
    { facet: "type", attr: "CardType", noun: ["card type", "card types"], titleCase: true, title: "{game} {v} cards", blurb: "Legends lead your crew; Units, Gear and Programs do the work." },
  ],

  theme: {
    brand: "#f3e600",
    brandLight: "#fff45c",
    brandDark: "#b8ad00",
    accent: "#00e5ff",
    pageDark: "#090a0c", // design v2 (2026-11-27): neutral near-black
    inkDark: ["#090a0c", "#111215", "#181a1e", "#1f2126", "#2c2e35", "#3e4149"],
    wordmarkGradient: "linear-gradient(180deg, #fffbb0 0%, #f3e600 55%, #b8ad00 100%)",
    displayFont: "Plus Jakarta Sans",
  },
  // The lively look (owner, 2026-11-26): neon on black. Acid yellow is the shine, cyan and hot magenta the other two
  // lights; the tiles take the neons in turn.
  look: {
    art: "grid",
    lights: ["#f3e600", "#00e5ff", "#ff2a6d"],
    hues: ["#f3e600", "#00e5ff", "#ff2a6d", "#7dff5a", "#5b8cff", "#ff7a1a"],
  },
  halloween: {
    headline: "Night City after dark",
    blurb: "Find the cheapest Cyberpunk TCG boxes and chase cards before midnight.",
  },
  christmas: {
    headline: "Holiday run in Night City",
    blurb: "booster boxes and starter decks to gift, cheapest store first",
    guideHref: "/black-friday",
    guideMore: " · Cyberpunk TCG sealed deals, cheapest store first",
  },
  // Fetch TCG's Australian partner feed (its game id, and the name of its foil finish); the ops monitor reads its probe cards from
  // the main set.
  fetchTcg: { gameId: "cyber", foilFinish: "Foil", probeSet: "^Welcome to Night City" },
  popupSite: "cyb",

  stores: STORES,
  // The whole Compare Empire family, card games first (DECISIONS.md "Every
  // site links the whole family"). `anchor` is the link text.
  sisterSites: [
    { name: "Rift Compare", url: "https://riftcompare.com", game: "Riftbound", anchor: "Riftbound card prices", search: "https://riftcompare.com/browse?q={q}" },
    { name: "OP Compare", url: "https://opcompare.app", game: "One Piece", anchor: "One Piece card prices", search: "https://opcompare.app/browse?q={q}" },
    { name: "DexCompare", url: "https://dexcompare.io", game: "Pokémon", anchor: "Pokémon sealed prices", search: "https://dexcompare.io/us/sealed?q={q}" },
    { name: "MTG Compare", url: "https://mtgcompare.app", game: "Magic", anchor: "Magic: The Gathering sealed prices", search: "https://mtgcompare.app/us/sealed?q={q}" },
    { name: "Gundam Compare", url: "https://gundamcompare.com", game: "Gundam", anchor: "Gundam Card Game prices", search: "https://gundamcompare.com/cards?q={q}" },
    { name: "Lorcana Compare", url: "https://lorcanacompare.com", game: "Disney Lorcana", anchor: "Disney Lorcana card prices", search: "https://lorcanacompare.com/cards?q={q}" },
    { name: "YGO Compare", url: "https://ygocompare.com", game: "Yu-Gi-Oh!", anchor: "Yu-Gi-Oh! card prices", search: "https://ygocompare.com/cards?q={q}" },
    { name: "BandaiCompare", url: "https://bandaicompare.com", game: "Union Arena, Fusion World & Digimon", anchor: "Union Arena, Fusion World and Digimon prices", search: "https://bandaicompare.com/cards?q={q}" },
    { name: "WargameCompare", url: "https://wargamecompare.com", game: "Wargames", anchor: "Miniature wargame prices" },
  ],
  family: { id: "cyberpunk" },
  social: {},
};
