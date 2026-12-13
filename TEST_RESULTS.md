# Test results — porcupine-bd (run #622, 2026-12-13)

- Unit: `node tests/run-tests.js` → **28/28 passed** (species integrity 2 confirmed + 1 disputed, search EN/BN/scientific, identify ranking for brush/crest/Malayan cases, moon score bands + validation, Bengali digits, sighting validation incl. impossible + future dates, strict import, quiz scoring, i18n key parity).
- Smoke: `node tests/smoke.mjs` → **28/28 passed** (14 @1280 + 14 @390, raw CDP, headless_shell, file://): title, 6 tabs, 6 fact cards, "2–3" mystery present, no horizontal overflow, 3 species cards, search malayan → 1, identify crest → Indian crested first, moon score shown, sighting persisted, quiz 4 options, Bangla toggle (সজারু, lang=bn), 0 page errors, 0 http(s) network requests.
- Repairs: none needed; first run green on both suites.
