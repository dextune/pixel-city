# 01 — Pipeline Hardening & Existing World Bug Fixes

## Confirmed Content Bugs Fixed

1. `worlds/niagara/map-config.js`: Repositioned `south_bush_cluster` collider and smoothed the `table_rock_promenade` lower-right curb so all 12 landmarks are flood-connected from `spawn`.
2. `worlds/napoli/map-config.js`: Closed the 5px gap between `autostrada_promenade` and `north_paddock` so all 20 landmarks are flood-connected from `spawn`.
3. `worlds/busan/map-config.js`: Adjusted `npc_jag_2` and `npc_jag_8` patrol waypoints so full loops (including wrap-around) stay walkable.
4. `worlds/seoul/map-config.js`: Widened the `mineral_spring` junction and repaired out-of-walkable NPC spawns and blocked patrol segments (including wrap-around segments).
5. Skin index bounds in `rovaniemi`, `ho-chi-minh`, `shanghai`, and `new-york`: Removed/replaced out-of-range skin indices so every NPC references an allocated sprite row in `baseSheet` or `extraSheet`.

## Automated Verification Upgrades

- **`tests/world-layout.test.js`**: Dynamically iterates over all worlds in `worlds/manifest.js` (no hardcoded city list), verifies spawn walkability, 2px BFS flood-fill reachability for every landmark, 2 non-empty lore pages, collider dimensions, NPC walkability, skin index bounds, and full patrol loop clearance including `waypoints[last] -> waypoints[0]`.
- **`tests/world-contract.test.js`**: Adds skin index bounds, non-empty 2-page lore checks, collider positive dimension checks, and `perspective` validation.
- **`tests/world-manifest.test.js`**: Removes hardcoded count, checks 1:1 parity between `worlds/*` directories and `Manifest`, verifies required showcase media files exist (`png`, `gif`, `-25s.mp4`), and checks `README.md` asset links with zero broken links.
- **`tests/dynamic-kits.test.js`**: Generalizes opt-in kit assertions across any manifest world (no hardcoded city slug lists).
- **`tools/_city_runner.py`**: Captures `requestfailed` network events in addition to HTTP >= 400 responses.
- **`tools/qa-city.py`**:
  - Strips JS comments before static hygiene scans across `backdrop*.js`, `effects.js`, and `sprites.js`.
  - Promotes gradients, `shadowBlur`, and `.filter =` to hard errors (explicit `LEGACY_GRADIENT_ALLOWLIST = {"niagara"}` logs warnings only for legacy `niagara`).
  - Expands Zero-GC checks (`rgba/rgb/hsla/hsl` dynamic allocations, `.toFixed(`, standalone `load` listeners, unguarded global listeners).
  - Adds live browser 2px BFS reachability, sprite/trait/`globalAlpha` checks, blank-frame check, live motion hard error, HUD/UI-hide/dialogue interaction smoke test, synthetic `keydown` leak test during switch regression, and `--all-worlds-smoke` mode.
  - Fixes `build_heatmap_image` to use unbiased RGB channel mean error and adds Sobel `edge_sim` to `--ref` metrics.
- **`tools/capture-media.py`**: Resets deterministic stepper between GIF and MP4/Shorts capture, steps GIF frames in 5x `60fps` substeps (`dt <= 0.05s`), and aligns official still PNG capture to `t = 5.0s`.
- **`.github/workflows/ci.yml`**: Runs static QA across all worlds and adds a single-session `--all-worlds-smoke` browser job covering every manifest world.
