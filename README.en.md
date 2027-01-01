# 2027 Fortune Rank Checker — Modelpress edition (unofficial)

[日本語](README.md) | [Open the app](https://kumi0708.github.io/modelpress-fortune-rank-2027/)

Enter a birth date and blood type to look up an existing 2027 fortune ranking. This is separate from the Japanese TV show edition.

![Browser-only data flow](docs/data-flow.svg)

- 12 Western zodiac signs × 12 Japanese zodiac animals × 4 blood types = 576 combinations.
- Unknown blood type displays four possible results. Optional sharing uses only the rank and app URL.
- Responsive, keyboard-friendly HTML/CSS/JS with no backend, analytics or storage of input.
- Uses conventional fixed calendar date boundaries and the calendar-year animal, not exact astronomical or solar-term calculations.
- Original ranking data source: [Modelpress, January 1, 2027](https://mdpr.jp/column/detail/4902668) and [official X post](https://x.com/modelpress/status/2138651414897332633). Checked January 1, 2027.
- Independent UI design reference: [anime-design-skills](https://github.com/TakuroFukamizu/anime-design-skills).

Run `python3 -m http.server 8000` and visit localhost; run `node tests/rank-test.mjs` to validate all 576 combinations and date logic.

This independent lookup tool is not affiliated with, endorsed by, or operated by Modelpress or Netnative Inc. The publisher's article text, photographs and logos are not included. Ranking information is attributed to the source. For entertainment only, not a scientific prediction.
