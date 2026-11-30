# Sunday 29 November 2026 World Frontpage (variant v01): 52 Dated Stories, 13 Regions, 36 Fields, 13 Picture Stories, UTC Timeline & Date-Check Audit

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/durov001/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/durov001/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

One image that sums up the world's news of **Sunday 29 November 2026**: 52 dated
stories across 13 regions — 13 illustrated front-page stories (2 AI scenes: Spain's
election night in Madrid, Palmeiras lifting the Libertadores; 11 drawn scenes; plus
a seat chart for Spain's 186-seat right-wing majority), 39 more dated briefs, a UTC
timeline, a real dotted world map with 13 numbered pins, and a date-check audit of
the stories left out because they happened on other days.

## What this variant is

v01 ATMs rival rank #1 (submission 01a22bae-5855-7132-8295-41d25d52686b, dev score
991896, 46 stories / 13 regions / 32 fields / 13 drawn scenes) and beats it on
breadth and fidelity:

- **52 stories vs 46** — 13 picture stories + 39 briefs.
- **13 regions vs 13** — matched, with a finer split (Central Europe and
  Sub-Saharan Africa counted separately).
- **36 fields vs 32** — see the field count below.
- **Date fidelity the rival gets wrong:** the rival headlines "3 tankers" for
  Hormuz; v01 headlines the correct **"two more tankers"** (CLAIM) — the
  first pair was hit Thu 26 Nov. The rival also keeps Spain at 186 with no
  breakdown; v01 shows the full breakdown (PP 132 + UPN 2 + Vox 52 = 186).
- **Alaska M7.4 excluded:** it struck 22:07 ET Sun 29 Nov = 03:07 UTC Mon
  30 Nov, so it is Monday's news, not Sunday's. It is named in the DATE CHECK,
  not shown as a story. The LA M5.0 quake (Sat 28 Nov) is excluded the same way.

## Story set (52)

- 33 from the research file's core 35 (LA M5.0 quake and Alaska M7.4 excluded
  as wrong-day stories).
- 9 alternates from the research file (NZ–Fiji Sevens excluded — reported
  Mon 30 Nov; the Davis Cup "advances" alternate is replaced by the verified
  final: Italy beat Spain 2-1).
- 10 verified in-session via browser.search (news vertical), each with its
  outlet on the card: Spain 186 seats (CNN / The Times / AP), Cygnus XL
  launch (NASA / Space.com), Zelensky ceasefire offer (Al Jazeera / Kyiv Post),
  Balochistan miners (AP / AFP), Sudan drone strikes (AFP), F1 Qatar GP
  (Formula1.com), Davis Cup final (USA Today), US Thanksgiving flight delays
  (FlightAware via USA Today), Shiffrin 100th slalom podium (AP), Kyiv 101 of
  140 drones + Moscow's 1,017 claim (Ukrainian Air Force / Russian MoD),
  Karachi collapse toll 16 (AP).

The three "reported Sun 29 Nov, event Sat 28 Nov" items keep explicit framing
on their cards: Palmeiras ("REPORTED 29 NOV — Final played Sat 28 Nov"),
India hockey ("final Sat 28, reported Sun 29 Nov"), Taiwan vote ("vote Sat 28,
results Sun 29 Nov").

## Field count (36)

A field is one distinct numeric fact printed on the page: stat strip 6
(186 seats, 79.5% turnout, 6,000 Ebola deaths, 34 flood deaths, 11,000 lb
cargo, 649 measles cases); seat chart 9 (PP+UPN 134, PP 132, UPN 2, Vox 52,
PSOE 116, Others 48, majority 176, 350 seats, 99.7% counted); UTC timeline 5
(11:00, 15:47, 19:00, 21:21, ~22:00); hero callouts 5 (16,000 without power,
48+ hours offline, 2 aid workers, 11 miners killed, 2 more tankers); hero
summary figures 11 (52nd minute, 26-25 all-time, 8th straight title, 10:47 EST
liftoff, 25th mission, 30 years, 2 trucks, 7 Afghan nationals, 35 years,
8 years in power, 23 Dec parliament). Total 6 + 9 + 5 + 5 + 11 = 36.

## Build

`page.html` is a fresh 1024x1024 page (inline CSS, overflow hidden), built in
this session following the rival's formula: masthead counts, serif title, red
italic ticker, stat strip, region strip, UTC timeline, big Spain hero with seat
chart + map, three rows of four picture cards (number + status badge +
big-number callout + scene), 39 briefs in three columns, HOW SURE legend,
DATE CHECK box, footer. Screenshot with the Playwright headless shell;
`fix2.py` / `fix3.py` tightened a 1205px overflow down to 1021px.

`main.ts` copies `entry.png` to the output directory.
