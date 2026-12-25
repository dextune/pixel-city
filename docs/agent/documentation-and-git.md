# Documentation & Git Guidelines

## 1. Plan Document Conventions (`docs/plan/`)

When planning major architectural changes, rebranding, new features, or multi-city expansions, always create a plan document set following these rules:

- **Path Convention**: `docs/plan/yyyymmdd-hh24mmss-title/`
  - Timezone: `Asia/Seoul` (KST), 24-hour clock (`yyyymmdd-hh24mmss`)
  - `title`: lowercase English `kebab-case`
  - Example: `docs/plan/20261206-114900-pixel-city-rebrand-and-generalization/`
- **File Structure**:
  - Must consist of an **index document (`00-index.md`)** and **detailed topic documents prefixed with 2-digit numbers (`01-*.md`, `02-*.md`, ...)**.
  - The index document must include the creation date (`YYYY-MM-DD`), objective, table of links to detailed documents, executive summary, and task checklist.
- **`AGENTS.md` Integration**:
  - Whenever a new major plan is created, add its link to the active plans list in the root `AGENTS.md`.

## 2. Agent Guide Document Conventions (`docs/agent/`)

- Persistent rules—such as coding standards, architecture, UI/UX, and world-pack authoring—must be organized into category-specific Markdown files under `docs/agent/`.
- Register a link in the root `AGENTS.md` whenever a new category guide is added.

## 3. Per-City Asset & Documentation Organization

As new cities are added to `Pixel City`, all city-specific files MUST be isolated in folders named after the lowercase city slug (`<city_slug>`):

- **Assets (`assets/<city_slug>/`)**: Store city-specific overview media (`pixel-city-<city_slug>.png`, `pixel-city-<city_slug>.gif`, `pixel-city-<city_slug>-25s.mp4`, and `pixel-city-<city_slug>-short.mp4` for reviewed packs generated via `capture-media.py <city_slug> --only all+short`) inside `assets/<city_slug>/` (e.g., `assets/rovaniemi/`, `assets/zermatt/`, `assets/seoul/`). Reserve the `assets/` root exclusively for shared repository assets (`favicon.svg`, `social-preview.png`, multi-city compilation videos).
- **City-Specific Docs (`docs/<city_slug>/`)**: Place any city-specific documentation inside `docs/<city_slug>/` so shared guides in `docs/agent/` remain city-agnostic.
- **README Showcase Policy**: Keep `README.md` crisp and scannable—feature **one** animated hero GIF at the top and a **2-column gallery of still PNGs** (`pixel-city-<city_slug>.png`) directly under `Featured Cities` linking to each city's `Animated GIF`, `25s 720p Video`, and `9:16 Shorts MP4` (no bulleted text summaries, no district close-up grids, and never embed multiple auto-playing GIFs in the gallery).

### Refreshing a release

1. Match `docs/<city_slug>/review.json` to the pack with `python tools/qa-city.py <city_slug> --check-review`. Preserve the original legacy fingerprints. Archived plans describe the release they accompanied.
2. Run `python tools/capture-media.py <city_slug> --only all+short`. Verify the PNG and GIF at 1280×720, 240 GIF frames over 20 seconds and both H.264 videos at 750 frames over 25 seconds. The landscape frame is 1280×720 and the portrait frame is 1080×1920. Keep square pixels. Inspect the start, middle and end of the pan.
3. Check the README card against the actual filenames. All reviewed packs include a portrait link. Earlier unmodified packs may have only the three original formats. A card should link every format the pack provides.
4. Rebuild affected compilations from the updated scenes. Keep a single animated README header and link the earlier showcase. If the featured selection changes, refresh `assets/social-preview.png` and the metadata in `index.html`. Hosting platforms with a separately uploaded social card require their own preview setting.
5. Check all local links, including images, plan indexes and anchors. Run `node --test tests/*.test.js`, `python -m unittest discover -s tests` and `python tools/qa-city.py --all-worlds-smoke`. Review the staged file list for temporary captures, comparison grids or stale exports.

## 4. Git Commit & Documentation Language Policy

- **Language**: All Git commit messages, source code comments, and repository documentation must be written in **English**.
- **Commit Format**: Conventional Commits prefix + concise English summary
  - Example: `feat: reorganize main top HUD with user-focused buttons`
  - Example: `docs: add Pixel City rebranding and multi-city generalization plan`
  - Example: `refactor: rename PixelRPG namespace to PixelCity across codebase`
- **Date Format**: Always use absolute `YYYY-MM-DD` dates instead of relative dates.
