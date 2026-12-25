# AGENTS.md — Pixel City Agent Guide

`Pixel City` is a zero-dependency web-based interactive pixel-city project recreating 34 cities and landmarks around the world in living 16-bit HTML5 Canvas pixel art.

All agents and developers working on this project must adhere to the category guides, **Hero-First 3-Track Composition Policy**, **Strict Anti-Template Compositional Diversity Rules**, **Mandatory Agent Adversarial Visual Review Loop**, and verification commands below.

> **HERO-FIRST 3-TRACK COMPOSITION, ANTI-TEMPLATE & AGENT ADVERSARIAL VISUAL REVIEW RULE**:
> 1. **Hero-First 3-Track Composition Policy**: Before designing a scene, pick the track that authentically fits the destination:
>    - **Track A — Dense Urban / Street**: Layered streetscapes, civic squares, neon/market activity, and rich pedestrian flow.
>    - **Track B — Monumental Landmark / Heritage Citadel**: Hero monument or citadel dominates sightlines with grounded courtyards, terraces, or approach paths.
>    - **Track C — Grand Nature / Atmospheric Vista**: Landscapes, peaks, coastlines, canyons, or polar skies where scale and atmosphere lead.
>    Monumental and Nature worlds (Tracks B/C) do **NOT** need forced bottom shopping plazas, tourist stalls, or urban sign quotas. Intentional negative space (vast skies, open water, cliffs, mist) is valued when it frames the hero.
> 2. **Zero Cookie-Cutter Templates & Zero Content Cloning**: **NEVER** copy or reuse the repetitive 4-band horizontal waterfront template (full-width horizontal river `y=356..490` + far-bank skyline strip + straight bottom promenade + far-left corner building + central pier `x=584..676` + twin center stalls + circular plaza medallion at `(630, 648)`), and **NEVER** transplant Seoul's or another city's motifs (lookout tower, straight river, `"WELCOME TO <CITY>"` sky banner, hot-air balloon, airport runway, sports court, or generic green/blue buses) into unrelated cities. Before coding, inspect at least 4 existing cities' PNGs in `assets/` and lock a **100% locally authentic spatial archetype**.
> 3. **Independent review is required.** Before coding, include Seoul among the four references and define the hero, routes, local activities and depth layers. Inspect each pass before adding detail. Follow [the release procedure](./docs/agent/city-generation-playbook.md#41-independent-release-review). A separate reviewer must inspect all passes, crops and motion frames, document defects and compare with Seoul. Rework and repeat for any hard failure or a score below 95/100. Without an independent reviewer, keep the work in draft.

```bash
# Quick Verification & Showcase Pipeline
node --test tests/world-layout.test.js                # Before media exists
python tools/qa-city.py <city_slug> --review          # Full QA and evidence for an independent reviewer
python tools/qa-city.py <city_slug> --check-review    # Check docs/<city_slug>/review.json
python tools/qa-city.py <city_slug> --static-only      # Syntax and static hygiene when Chromium is unavailable
python tools/capture-media.py <city_slug> --only all+short  # Official PNG, 20s GIF, 25s 720p MP4 & 9:16 Shorts MP4
node --test tests/*.test.js                           # After gallery registration
python -m unittest discover -s tests                  # Review rules and fingerprints
python tools/qa-city.py --all-worlds-smoke            # CI release checks
```

---

When updating an existing world, inspect the [route and camera contracts](./docs/agent/architecture.md#routes-and-cached-paint). Regenerate every linked media format for each changed scene. Check for affected compilations and the [shared social preview](./docs/agent/documentation-and-git.md#refreshing-a-release).

## 1. Shared Guide Documents (`docs/agent/`)

Check the relevant category guide first depending on the nature of your task.

| Category | Document | Key Topics |
| --- | --- | --- |
| Architecture | [architecture.md](./docs/agent/architecture.md) | `engine/` vs `worlds/<city>/` (`standard`/`split`), `tests/` unit suite, `assets/<city>/` & `docs/<city>/`, `tools/` QA/media scripts, manifest lazy loading, Craft and QuayKit dependencies |
| Coding Standards | [coding-standards.md](./docs/agent/coding-standards.md) | Vanilla JS IIFE, Strict Zero-GC, `disposeWorld()`/`disposeDirector()` safety, static hygiene comment rules, active-world listener guard |
| UI / UX | [ui-ux-guidelines.md](./docs/agent/ui-ux-guidelines.md) | Fixed 720p frame, 3-column top HUD (`CITY, COUNTRY` selector + 36px pixel logo + `GUIDE`/`HIDE`), 16-bit theme tokens |
| Documentation & Git | [documentation-and-git.md](./docs/agent/documentation-and-git.md) | `docs/plan/` conventions, per-city `assets/<city>/` & `docs/<city>/` organization, concise `README.md` showcase policy, English commit & doc policy |
| World Pack Guide | [world-pack-guide.md](./docs/agent/world-pack-guide.md) | `standard`/`split` file layout, `MAP_CONFIG` schema, active moving NPCs, `tests/*.test.js` contract, `manifest.js`, `qa-city.py` & `capture-media.py` checklist |
| City Generation Playbook | [city-generation-playbook.md](./docs/agent/city-generation-playbook.md) | Hero-First 3-Track composition (Urban / Monumental / Nature), anti-template archetypes, intentional negative space, lighting & crowds, 8-Point Adversarial Visual Review Loop |
| Dynamic & Shader Kits | [dynamic-kits-guide.md](./docs/agent/dynamic-kits-guide.md) | Creative opt-in enablement & decision matrix, `ShaderKit`, `ActorKit`, `DirectorKit`, `ParticleKit`, `z` altitude, Zero-GC, lane isolation & disposal rules |
| Reference-Image Pipeline | [reference-image-pipeline.md](./docs/agent/reference-image-pipeline.md) | 80px grid preprocessing (`tools/qa-city.py --ref`), Phase A quantitative heatmap QA, Phase B 8-point visual/occlusion audit, 3- & 5-subagent parallel role division |

---

## 2. Plan Document Conventions (`docs/plan/`)

When planning complex tasks, architectural changes, rebranding, or new city expansions, always follow the rules below.

1. **Folder Path**: `docs/plan/yyyymmdd-hh24mmss-title/`
   - Use `Asia/Seoul` (KST) timezone and 24-hour clock format
   - `title` must be lowercase English `kebab-case`
2. **Document Structure**:
   - `00-index.md`: Overall overview, detailed document list, executive summary, progress checklist
   - `01-*.md`, `02-*.md`, ...: Detailed topic documents separated with 2-digit numeric prefixes
3. **Linking**: Whenever a new plan is created, add its index link to the **Active Plans** list below.

---

## 3. Active Plans

- **2026-12-25** [Tokyo After Dark](./docs/plan/20261225-221930-tokyo/00-index.md)

- **2026-12-25** [23-world refresh and gallery verification](./docs/plan/20261225-101143-world-refresh/00-index.md)

## 4. Plans Archive (`docs/plan/`)

- **2026-12-24** [Four cities and independent review](./docs/plan/20261224-110500-four-cities-and-independent-review/00-index.md)

- **2026-12-21** *(Completed)*: [Pipeline Hardening & Four New Flagship Cities](./docs/plan/20261221-010500-pipeline-hardening-and-four-new-cities/00-index.md)
  - Existing world bug fixes, hardened automated verification pipeline (Node/QA/media/CI), and multi-agent creation of `petra`, `santorini`, `angkor-wat`, and `kilimanjaro`

- **2026-12-20** *(Completed)*: [Pixel City Engine Evolution](./docs/plan/20261220-090000-pixel-city-engine-evolution/00-index.md)
  - Integer raster primitives, endian-safe raster buffers, compiled RegionMask, effect disposal, manifest coverage, and full switch QA instrumentation

- **2026-12-13** *(Completed)*: [World loading, Mexico City and Ibiza](./docs/plan/20261213-215858-world-loading-and-two-cities/00-index.md)
- **2026-12-06** *(Completed)*: [Universal City Generation Framework Enhancement Plan (Reference-Image Driven)](./docs/plan/20261206-120400-universal-city-generation-framework/00-index.md)
  - Comprehensive audit of framework memory efficiency, Zero-GC compliance, modularity, and generality
  - Design of single sprite-sheet packing, manifest lazy loading, `SceneComposer` & `RegionMask`, and universal pixel generation kits
  - Iterative multi-pass drawing/detailing pipeline and reference-image-driven city creation workflow
- **2026-12-06** *(Completed)*: [Pixel City Rebranding & Multi-City Generalization Plan](./docs/plan/20261206-114900-pixel-city-rebrand-and-generalization/00-index.md)
  - Cleanup of `Pixel RPG` → `Pixel City` legacy references
  - Multi-city generalization and runtime city switching
  - User-centered redesign of main frame top HUD buttons
