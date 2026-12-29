// SETS WHOSE PUBLISHER GIVES ANOTHER RELEASE DAY THAN TCGPLAYER (2026-12-29; DECISIONS.md).
//
// A set's day comes from TCGplayer's listing. TCGplayer files Edgerunners: Burn Bright under 30 June 2027, a placeholder; WeirdCo announced 2 April 2027.
//
// Facts only: a day goes in when the publisher itself gives it, with the source beside it. Keyed by TCGplayer group id. The import applies it, so
// every page, feed and date label agrees. `note` finishes the sentence "<day>, ..." in the pre-order page's answer.
export const SET_RELEASES: Record<number, { name: string; releasedOn: string; note: string; source: string }> = {
  24982: {
    name: "Edgerunners: Burn Bright",
    releasedOn: "2027-04-02",
    note: "the date its publisher WeirdCo announced, with prerelease events from 26 March",
    source: "WeirdCo's announcement on Bluesky, 30 October 2026",
  },
};

/** The set's release day: the publisher's where it is listed above, else TCGplayer's (an ISO day or timestamp), else null. */
export const setReleaseDay = (id: number, tcgplayerDay: string | null | undefined): string | null =>
  SET_RELEASES[id]?.releasedOn ?? (tcgplayerDay ? tcgplayerDay.slice(0, 10) : null);

/** Where the day comes from, to finish "<day>, ...". */
export const releaseNote = (id: number): string => SET_RELEASES[id]?.note ?? "the date TCGplayer lists for the set";
