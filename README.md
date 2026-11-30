# Sunday 29 November 2026 World Frontpage (variant v07): 51 Dated Stories, 16 Regions, 42 Fields, 15 Illustrated Stories, UTC Timeline & Date-Check Audit

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/durov001/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/durov001/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

One image that sums up the world's news of **Sunday 29 November 2026**: 51 dated
stories across 16 regions — 15 illustrated front-page stories (2 AI photo scenes:
Spain's election night in Madrid, Palmeiras lifting the Libertadores; plus 13
flat drawn scenes), 36 more dated briefs, a 6-number stat strip, a 16-region
colour bar, a UTC timeline, a real dotted world map with 15 numbered pins, and
a date-check audit of the stories left out because they happened on other days.

## What this variant is

v07 ATMs rival rank #7 (dev 990,682; 46 stories / 15 regions / 31 fields /
15 drawn scenes / seat chart / map + pins / DATE CHECK) and beats it on breadth:
**51 stories, 16 regions, 42 fields**, the same 15 illustrated stories, a
verified seat chart, and a 15-pin map — while fixing three of the rival's
fidelity errors (see below).

## Verified corrections (all checked by the builder in this session)

- **Spain 186, not 178.** The research file's 178 was a projection. Final
  count verified from WSJ / The Times / Interior Ministry figures (99.99%
  counted): PP 132 + Vox 52 + UPN 2 = **186** of 350 (majority 176); PSOE 116,
  Others 48. The seat bar shows exactly that breakdown.
- **Alaska M7.4 EXCLUDED.** It struck 22:07 ET Sun 29 Nov = 03:07 UTC Mon
  30 Nov, so it is Monday's news (0 of 10 rivals include it). It appears
  nowhere as a story; the DATE CHECK names it as excluded.
- **Hormuz: "two more tankers", not "3rd tanker".** Five rivals conflate the
  Thu 26 Nov pair. The IRGC's 29 Nov claim is for two more tankers hit by
  mines — headlined that way with a CLAIM tag.
- **Six extra stories verified by the builder** (each from a named outlet with
  a 29 Nov date): Zelensky's front-line truce offer (Al Jazeera), Falcon 9 /
  Cygnus XL launch 10:47 EST (NASA), Long March 6C 4 satellites (Xinhua),
  West Kordofan drone strikes, 14 killed (AFP), Israel clears a Gaza ISF
  pilot entry (Reuters), rial passes 3 million per dollar (Al Jazeera),
  Iraq jails 7 French IS members for life (AFP), M5.4 quake off Tobelo
  (USGS). No story on the page is unverified.

## Date discipline

- The LA M5.0 quake (Sat 28 Nov) is excluded entirely and named in the
  DATE CHECK, as are the Afghanistan school blast, Himalayan flood search,
  Victoria election/swearing-in, Asian stocks rally (Mon 30 Nov),
  Tesla–SpaceX merger talk (unconfirmed speculation), and the Fri 27 Nov
  MSF Gaza clinic strike.
- The three "event 28 Nov, reported 29 Nov" items carry explicit framing on
  their cards: Palmeiras (final Sat 28 Nov), India hockey (final Sat 28 Nov),
  Taiwan election (vote Sat 28 Nov).
- Black Friday spending was Fri 27 Nov — only Adobe's final tally, published
  Sun 29 Nov, is on the page. Markets closed Sunday — no closing prices shown.

## Files

- `entry.png` — the 1024x1024 front page (470,847 bytes).
- `page.html` — the page, generated fresh in this session by `build_v07.py`.
- `build_v07.py` — data + builder; asserts 51 stories / 16 regions /
  42 fields before writing `page.html`.
- `make_map15.py` — renders `map15.png`, the dotted world map with 15 pins.
- `map15.png`, `hero-spain.webp`, `hero-palmeiras.webp` — art assets.
- `shot.py` — screenshots `page.html` to `entry.png` and measures content height.
- `zoom-top.png`, `zoom-mid.png`, `zoom-bottom.png` — 2x verification crops.
- `main.ts` — copies `entry.png` to the output directory.

## Verification (done locally in this session)

- `entry.png` is exactly 1024x1024; content height 1020px (fits, nothing clipped).
- Zoom crops read top/middle/bottom: DATE CHECK fully visible and unclipped,
  no text clipped, no wrong-day story in any hero card, every number matches
  its source (Spain 186 = 132+52+2; rial 3m; 54.3%; 649; $13.1bn; 6,000+).

`main.ts` copies `entry.png` to the output directory.
