# Porcupine BD — সজারু

Offline bilingual (EN/বাংলা) field guide to the porcupines of Bangladesh — built around a genuine scientific mystery: **2–3 species** are thought to occur in the country. The Malayan porcupine (*Hystrix brachyura*) and Asiatic brush-tailed porcupine (*Atherurus macrourus*) are confirmed; the Indian crested porcupine (*Hystrix indica*), listed for decades, has no confirmed evidence and its presence is disputed.

Factory run **#622** (2026-12-13, 13:00 slot, Muse Project Factory Ω).

## Problem

Bangladeshi nature lovers have no simple bilingual reference that separates what is *confirmed* about local porcupines from what is *disputed* — older lists name the Indian crested porcupine, while a 2019 Sundarbans record and a 2025 camera-trap review rewrote the story. This app keeps the two categories strictly apart and helps observers plan ethical, moon-aware night watches.

## Features

1. **Guide** — the 2–3 species mystery, 6 verified fact cards, and a 2015 → 2019 → 2025 timeline of how the science changed.
2. **Species directory** — 3 candidate species with confirmed/disputed tags, IUCN status, size bars, habitat and identification notes; EN/BN/scientific-name search, status filter, favourites (persisted).
3. **Identify** — crest / tail-brush / size questions rank the three species with match points (a guide, not a determination).
4. **Moon Watch planner** — moon-illumination + season score built from the 2025 finding that Malayan porcupines avoid bright nights and are more active in winter; clearly labelled a planning heuristic, not a scientific prediction. Includes an ethical field checklist.
5. **Sightings log** — localStorage only, calendar-validated dates (no future/impossible dates), strict JSON export/import, typed-DELETE erase. Exact burrow locations should never be shared publicly.
6. **Quiz** — 8 questions from the verified facts only, with explanations and a persisted best score.

EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network requests, responsive down to 390px.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Works from `file://` or any static host.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/porcupine-bd.git
cd porcupine-bd
# open index.html in a browser, or:
python3 -m http.server 8000
```

## Environment

None. No secrets, no API keys, no tracking.

## Testing

```bash
node tests/run-tests.js   # 28 unit checks
node tests/smoke.mjs      # 28 headless-Chrome checks (1280px + 390px, raw CDP, file://)
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

Static site — GitHub Pages (main branch, root) or any static host.

## Sources (facts verified 2026-12-13)

- Banglapedia, "Porcupine" and "Wildlife" — https://en.banglapedia.org/index.php/Porcupine
- *Journal of Threatened Taxa* 11(12), 2019 — first authentic *Hystrix brachyura* record from Bangladesh (Sundarbans).
- *Global Ecology and Conservation*, April 2025 — "Malayan porcupines in moonlight": 2–3 species, Indian crested presence disputed, moonlight/season activity patterns.
- IUCN Bangladesh Red List assessment for *Hystrix indica* (2015) — https://www.nationalredlist.org/node/35471
- Handbook of the Mammals of the World (Hystricidae accounts via Zenodo) — measurements for *H. brachyura* and *A. macrourus*.
- The Business Standard, "Into the remarkable world of reclusive, resilient porcupines" — https://www.tbsnews.net/environment/nature/remarkable-world-reclusive-resilient-porcupines-509714

Sizes are published ranges and vary by source; the app shows the range it uses. No prices, phone numbers, addresses or exact burrow locations anywhere.

## Limitations

- Only the 3 candidate species are profiled; the Indian crested porcupine may not occur in Bangladesh at all.
- The Moon Watch score is a heuristic derived from one study's qualitative finding, not a prediction model.
- Identification ranking is a field guide aid; unusual sightings (especially a crest) need expert review.
- Sightings are stored per-browser; clearing site data deletes them (export JSON to keep a copy).

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md and the factory ledger).
