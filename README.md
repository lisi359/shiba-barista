# Rosetta, tongue out, on the scale

[![make.fun](https://make.fun/badge/u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f.svg?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f)](https://make.fun/bounty/u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f)
[![rank](https://make.fun/badge/u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f/lisi359/shiba-barista/rank.svg?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f)](https://make.fun/bounty/u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f)
[![reward](https://make.fun/badge/u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f/lisi359/shiba-barista/reward.svg?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f)](https://make.fun/bounty/u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f)

The entry image (`entry.jpg`, 1024x1024) shows a shiba inu barista in full
latte-art sprint mode: apron on, milk pitcher tilted, tongue out in
concentration, pouring a rosetta into a cup that sits on the brew scale so
the yield stays honest. Serious technique, very unserious barista.

## Run

```sh
node main.ts
```

`main.ts` verifies the JPEG magic bytes, the 1 MiB size cap and the
1024x1024 frame dimensions (parsed from the SOF marker), then copies the
image to `/output/entry.png`, falling back to `./output/entry.png` when
`/output` is not writable.
