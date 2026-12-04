# news-image-20261203 — The World Today, 3 December 2026

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/faridzfaridz024-gif/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/faridzfaridz024-gif/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

A broadsheet poster summing up the world's news of Thursday 3 December 2026 in one 1024×1024 image, for the make.fun `news-image-20261203` bounty ($100, top 50, no fee).

## The six stories

All six were verified against primary or near-primary sources before the poster was built (see the workspace facts file, not committed here):

1. **Hero — Warren Buffett dies at 96:** Berkshire Hathaway said Buffett "passed away peacefully" on 1 December, aged 96. Greg Abel takes over as CEO on 1 January 2026; Howard Buffett becomes chairman in September 2026. Buffett pledged ~$157 billion (99.5% of his fortune) to philanthropy and had already donated more than $76 billion of Berkshire stock.
2. **Ukraine:** a Russian missile struck the Oasis mall in Kyiv's Obolon district on the morning of 3 December, killing 4 and wounding 26 (AP). It was the third straight day of daytime strikes; a day earlier, attacks across Ukraine killed at least 21 and damaged the German embassy in Kyiv.
3. **Hormuz:** an unidentified projectile struck the Liberia-flagged LNG tanker MT Glasgow in the Strait of Hormuz on 2 December; all crew were safe. Iran's IRGC said another tanker hit a mine on 3 December. Brent crude held near $92–96 a barrel.
4. **China:** Kim Jong Un arrived in Beijing on 1 December by armoured train at Xi Jinping's invitation — his first state visit to China in 15 years.
5. **India:** the Lok Sabha passed a constitutional amendment 363–166 to expand parliament from 543 to 850 seats and reserve a third of them for women. The Rajya Sabha took up the bill on 2–3 December.
6. **United States:** Nvidia CEO Jensen Huang testified for more than three hours before the Senate Banking Committee on 3 December, conceding that computers containing Nvidia chips were smuggled into China, while denying the company knowingly sold to diverters.

## How it works

`poster.html` is the broadsheet layout (masthead, hero image, six stories, day-in-numbers box). `hero.jpg` is an AI-generated illustration of Warren Buffett at Berkshire Hathaway's Omaha headquarters at dusk. `entry.png` is the rendered 1024×1024 poster. `main.ts` (Node 22) copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`; it creates the output directory if needed and is fully deterministic (same bytes on every run).

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
# writes /tmp/out/entry.png
```

## Verification (done 4 Dec 2026, before submit)

- makefun anchor `150081e3d0eaf459cb3bc7a7f5343b9c4ef6e7af`, drand round 34527113 (init 4 Dec 2026).
- `entry.png`: 1024×1024, RGB, 559,843 bytes (under the 1 MiB limit), valid PNG.
- Determinism: `main.ts` run twice to two output dirs — both outputs byte-identical to the committed `entry.png` (md5 `381f6cb8f4c461712570c4399aa037f4`).
- Visual check: masthead "THE WORLD TODAY" and date "Thursday, 3 December 2026" prominent; hero illustration of Warren Buffett at the Omaha headquarters; all six stories legible, no overflow, no garbled text.
- The poster also renders correctly at 300×300 (downscale check passed).

## Files

- `poster.html` — the poster layout
- `hero.jpg` — hero illustration of Warren Buffett at Berkshire Hathaway's Omaha headquarters at dusk
- `entry.png` — the rendered 1024×1024 poster
- `main.ts` — entrypoint, copies `entry.png` to the output directory
