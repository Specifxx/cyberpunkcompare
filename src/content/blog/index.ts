import type { Post } from "./types";
import { post as betaMarket } from "./beta-market-before-retail";
import { post as betaVsRetail } from "./beta-vs-retail";
import { post as releaseDate } from "./release-date";
import { post as rarities } from "./rarities";
import { post as retailLaunch } from "./retail-box-launch-price";
import { post as blackFriday } from "./black-friday";
import { post as packs } from "./packs-in-a-box";
import { post as starterDecks } from "./starter-decks";
import { post as giftGuide } from "./gift-guide";
import { post as retailNow } from "./retail-box-month-in";
import { post as startCompare } from "./pre-release-kit-vs-starter";
import { post as setTwo } from "./burn-bright-set-2";
import { post as events2027 } from "./events-2027";

// Sealed only (2026-12-18): the card-price posts (the most expensive cards, the card list with prices, the Legends prices) are
// retired; their URLs 301 (next.config.js RETIRED).
export const POSTS: Post[] = [events2027, startCompare, setTwo, giftGuide, retailNow, starterDecks, packs, blackFriday, retailLaunch, betaMarket, betaVsRetail, releaseDate, rarities];
