// Guide thumbnails show real products and cards (owner, 2026-12-17: "thumbnails should feature actual products and characters"):
// up to three TCGplayer product photos per post, hotlinked (images are TCGplayer's own, never copied). Ids are TCGplayer product ids
// from the catalogue. EVERY post needs photos (owner, 2026-12-18: "all the guides we output have an image thumbnail of an actual
// product or card"); tests/blog-photos.test.ts fails a post without. The first photo is also the post's link preview (og:image).
export const BLOG_PHOTOS: Record<string, number[]> = {
  "cyberpunk-tcg-beta-prices-before-retail-release": [714346, 714330, 714331],
  "cyberpunk-tcg-beta-vs-retail-booster-box": [714494, 714495],
  "cyberpunk-tcg-black-friday-2026": [714494, 714497, 714498],
  "cyberpunk-tcg-edgerunners-burn-bright-set-2": [739096, 739097, 739098],
  "cyberpunk-tcg-card-list-prices": [714330, 714331, 714332],
  "cyberpunk-tcg-gift-guide-what-to-buy": [714494, 714497, 714498],
  "cyberpunk-tcg-legends-prices": [714319, 714317, 714313],
  "most-expensive-cyberpunk-tcg-cards": [714330, 714331, 714332],
  "how-many-packs-in-a-cyberpunk-tcg-booster-box": [714494, 714496, 714347],
  "cyberpunk-tcg-pre-release-kit-vs-starter-deck-vs-booster-box": [727957, 714497, 714494],
  "cyberpunk-tcg-rarities-explained": [714330, 714331, 714332],
  "cyberpunk-tcg-release-date-where-to-buy": [714494, 714497, 714498],
  "cyberpunk-tcg-retail-booster-box-price-launch-week": [714494, 714495, 714496],
  "cyberpunk-tcg-retail-booster-box-price-now": [714494, 714495, 714496],
  "cyberpunk-tcg-starter-decks-the-heist-vs-embracing-power": [714499, 714497],
};

export function blogPhotoUrls(slug: string): string[] {
  return (BLOG_PHOTOS[slug] ?? []).map((id) => `https://tcgplayer-cdn.tcgplayer.com/product/${id}_in_1000x1000.jpg`);
}

/** The post's link preview: its first real product photo, never a drawn cover. */
export function blogOgPhoto(slug: string): string | undefined {
  return blogPhotoUrls(slug)[0];
}
