# Architecture Guide

## 1. Core Architectural Principles

`Pixel City` strictly separates the **city-agnostic shared engine (`engine/`)**, **universal pixel generation kits (`engine/kits/`)**, and **manifest-driven lazy-loaded city world packs (`worlds/<city>/`)**.

```text
pixel-city/
├── index.html                 # Entry point and shared HUD frame
├── assets/                    # Shared static media (favicon.svg, social-preview.png) & per-city folders
│   └── <city_slug>/           # City-specific media (e.g., assets/seoul/, assets/napoli/: overview GIF/PNG/MP4)
├── engine/                    # City-agnostic shared engine (no city-specific names or logic)
│   ├── style.css              # 16-bit pixel UI styles and theme tokens
│   ├── core.js                # PixelCity namespace, Manifest registry, MathUtils, ColorUtils, PathUtils, SoundEngine, InputManager
│   ├── draw-utils.js          # DrawUtils 16-bit geometry, dithering, and clipping primitives
│   ├── composer.js            # SceneComposer (Layer × Pass pipeline) & RegionMask (spatial region masking)
│   ├── world-loader.js        # Pending and ready packs, script cache, latest selection and URL bootstrap
│   ├── world-layout.js        # Optional foot positions, colliders, walking circuits and story helpers
│   ├── kits/                  # Reusable procedural pixel drawing kits
│   │   ├── raster-kit.js      # RGBA packing and integer pixel operations
│   │   ├── pixel-font.js      # PixelFont (5-row bitmap font renderer)
│   │   ├── sky-water-kit.js   # SkyWaterKit (sky bands, celestial glow, stars, clouds, water/reflections/embankments)
│   │   ├── terrain-kit.js     # TerrainKit (mountains, cliffs, retaining walls, plaza tiles, stairs, roads, railings, fortress walls, ground details)
│   │   ├── arch-kit.js        # ArchKit (distant skyline, commercial/residential/apartments, 4 bridge styles, stalls, benches, streetlamps)
│   │   ├── craft-kit.js       # Optional Craft routes, path surfaces, trees, masonry and fixtures
│   │   ├── quay-kit.js        # Optional QuayKit waterfront pavement, stairs, planting and rails
│   │   ├── street-kit.js      # Optional pixel masonry, awnings, plants, furniture and pavement
│   │   ├── foliage-kit.js     # FoliageKit (conifers, broadleaf/cherry/autumn, pines, palms, roadside trees + RegionMask scatter)
│   │   ├── shader-kit.js      # Optional (opt-in via manifest.js) ShaderKit (BAYER4, noise/fbm/ridge, evalProfile, quantize)
│   │   ├── actor-kit.js       # Optional (opt-in via manifest.js) ActorKit (PixelRaster, 4-neighbor outline surface, articulated entity)
│   │   ├── director-kit.js    # Optional (opt-in via manifest.js) DirectorKit (deterministic timeline, cues, camera keyframe track)
│   │   └── particle-kit.js    # Optional (opt-in via manifest.js) ParticleKit (TypedArray Zero-GC burst particle pool)
│   ├── effects-kit.js         # EffectsKit (Strict Zero-GC declarative live effects runner)
│   ├── world.js               # CollisionSystem, Camera, DialogueSystem, Packed SpriteAtlas (baseSheet + extraSheet + disposeWorld)
│   ├── entities.js            # EntityFactory (perspective depth scaling + pluggable NPC traits), EntityPool
│   └── renderer.js            # MapBackdrop/Renderer singleton buffers, Game.activate, Game.step, ?dev=1 inspection mode
├── worlds/
│   ├── manifest.js            # Ordered catalog (33 worlds) with versioned pack and opt-in dependency URLs
│   └── <city_slug>/           # Per-city world pack (e.g., worlds/rovaniemi/, worlds/zermatt/, worlds/seoul/)
│       ├── map-config.js      # palette, regions, walkableZones, colliders/placements, landmarks, perspective, extraSkins, npcSpawns, effects
│       ├── sprites.js         # City-specific landmark/prop offscreen sprites (world.buildSprites / WorldLayout.defineProps) & optional world.createEntities
│       ├── backdrop.js        # Single-file SceneComposer backdrop (`standard`), OR split into backdrop-pass1.js, backdrop-pass2.js, backdrop-pass3.js (`split`)
│       └── effects.js         # City-specific signature live effects & optional DirectorKit/ParticleKit hooks (Strict Zero-GC)
├── tests/                     # Node.js built-in test runner suite (`node --test tests/*.test.js`)
│   ├── dynamic-kits.test.js   # ShaderKit, ActorKit, DirectorKit, ParticleKit, z-altitude & manifest opt-in isolation tests
│   ├── world-contract.test.js # Per-world schema, static Zero-GC hygiene, listener guard & disposal contract checks
│   ├── world-layout.test.js   # Flood-connected landmark & pixel-by-pixel NPC route walkability checks across all street-kit worlds
│   ├── world-loader.test.js   # Script caching, failure recovery, latest-selection race safety & manifest replacement tests
│   └── world-manifest.test.js # 1:1 synchronization across worlds/manifest.js, worlds/, assets/, and README.md
├── tools/                     # Automated QA, zoomed visual capture & deterministic media scripts
│   ├── _city_runner.py        # Shared localhost server, Playwright & deterministic frame stepper helpers
│   ├── _review.py             # Source-bound review record shared by QA and media export
│   ├── review-motion.js       # Browser-only sprite transforms and route monitoring
│   ├── legacy-worlds.json     # Frozen fingerprints of unchanged pre-review releases
│   ├── qa-city.py             # Syntax, Zero-GC hygiene, geometry, 2x zoom, motion, switch regression & --ref QA
│   └── capture-media.py       # Official 1280x720 PNG, 20s 12fps GIF, 25s 30fps 720p MP4 & 1080x1920 9:16 Shorts MP4 (`--only all+short`)
└── docs/
    ├── agent/                 # Shared agent/developer guides and city generation playbook
    ├── <city_slug>/           # Review record for each new or changed world and any city notes
    └── plan/                  # Timestamped plan document sets
```

---

## 2. Module Responsibility Boundaries

| Layer / Module | Allowed Responsibilities | Prohibited Actions |
| --- | --- | --- |
| `engine/core.js`, `draw-utils.js` | Namespace, manifest registry, Zero-GC math/color LUT/path interpolation, timeline audio, input handling, pixel geometry primitives | Hardcoding city-specific coordinates, colors, or names |
| `engine/composer.js` | `RegionMask` polygon/rect source data, optional compiled pixel-center bitsets, `SceneComposer` (ordered execution across `L0_SKY`~`L7_MICRO_DETAIL` × `Pass 1..N` with `maxPass` support) | City-specific layer logic |
| `engine/kits/*`, `engine/effects-kit.js` | Parameterized 16-bit pixel generation kits, declarative Zero-GC live effects (traffic, path vehicles, crowds, watercraft, lighting, weather, fireworks), and opt-in extension kits (`shader-kit`, `actor-kit`, `director-kit`, `particle-kit` loaded strictly via `manifest.js`) | Hardcoding city-specific names/coordinates; GC-inducing allocations inside the render loop; globally loading optional kits in `index.html` |
| `engine/world-loader.js` | Script and pack promises, selection order, URL bootstrap | Drawing a scene or treating early registration as readiness |
| `engine/world-layout.js` | Expand prop anchors and footprints, stories, zones and NPC circuits at pack registration | Storing live sprite canvases in a persistent layout |
| `engine/world.js`, `entities.js`, `renderer.js` | Collision checks, camera, dialogue box, single-sheet packed `SpriteAtlas` (`baseSheet` `256×240` + optional `extraSheet`), `perspective` depth scaling, pluggable NPC traits (`EntityFactory.registerTrait`), singleton buffer reuse, effect and compiled-mask disposal on activation, `disposeWorld()`, activation and fixed-step capture, `?dev=1` isolated inspection | Exposing developer UI in the regular user HUD; leaking inactive city canvas memory |
| `worlds/manifest.js` | Registering lightweight metadata (`id`, `name`, `country`, `title`, `scripts`) for all cities | Including heavy coordinate or sprite data |
| `worlds/<city>/` | City-specific palettes, terrain, `regions`, `walkableZones`, landmarks, moving NPCs, `effects` data, custom sprites, `standard`/`split` backdrop passes, and signature effects | Direct global DOM manipulation; forcing boot via individual `window.addEventListener('load', ...)` calls |
| `tests/*.test.js` | Automated regression checks for loader promises, opt-in kit isolation (`index.html` vs `manifest.js`), flood-connected stories, and pixel-level NPC patrol clearance | Mutating repository files or requiring a live browser (keep fast headless Node VM tests) |

---

## 3. Memory Management & Extensible Architecture

1. **Indexed manifest and lazy loading**
   - On initial load, only `worlds/manifest.js` is read to populate the full city list in the HUD city selector (`#hud-city-select`). Only the scripts required for the target city are loaded sequentially via dynamic `<script>` tags during boot or switching (`PixelCity.loadWorld(id)` / `PixelCity.switchWorld(id)`).
   - `getManifestEntry(id)` uses a map index. Building the selector still visits all entries. The first request for a city downloads the scripts named in its entry, including optional dependencies shared by URL.
   - `registerWorld` exposes a pack for later scripts to extend. `loadWorld` shares a pending promise until every script loads and the pack has an ID, configuration and backdrop renderer. Failed downloads leave the active scene intact. Retrying requests the missing script again.
   - `switchWorld` issues a selection token even when the user picks the current city again. Only the most recent request can activate a different world. `boot` remains synchronous for a ready world.
   - `Game.activate` resets elapsed time, interaction state, theme, active `DirectorKit` state (`world.disposeDirector?.()`), and any loaded `ParticleKit` pools (`ParticleKit.clearAll()`). Atlas and entity initialization each release the resources they own. The animation loop and offline capture both use `Game.step(dt)`, invoking optional `world.updateDirector(dt, elapsed, Camera)` only when defined by the active world.
2. **Single-Sheet Packed Atlas & Explicit Disposal (`PackedSpriteSheet` & `disposeWorld`)**:
   - The 9 shared character skins × 4 directions × 4 frames, shadows, and speech bubbles are packed once at startup into a single `SpriteAtlas.baseSheet` (`256×240`) and reused permanently.
   - If a city defines `cfg.extraSkins`, only one additional auxiliary sheet (`extraSheet`) is allocated.
   - When switching worlds, `SpriteAtlas.disposeWorld()` sets `width = 0; height = 0;` on every canvas in `props`, `worldSprites`, and `extraSheet` to immediately release raster memory, while `EntityPool.dispose()` invokes `entity.dispose()` on custom `ActorKit` entities (reclaiming their outline buffers) and clears the entity pool.
   - `MapBackdrop.canvas` and `Renderer.bufferCanvas` are reused as singletons and resized only when dimensions change.
3. **Perspective Depth Scaling (`perspective`) & Pluggable NPC Traits (`registerTrait`)**:
   - When `cfg.perspective = { minY, maxY, minScale, maxScale }` is configured, `EntityFactory.getPerspectiveScale(y)` scales character size and movement speed proportionally to `y` depth (fixed at `1.0` when omitted for full backward compatibility).
   - Beyond built-in traits (`photographer`, `busker`, `umbrella`), world packs can inject city-specific NPC behaviors via `EntityFactory.registerTrait(name, { init, update, render })`.
4. **Shared Promotion Rule**:
   - Any pixel drawing or effect logic reusable across two or more cities must be promoted into `engine/kits/` or `engine/effects-kit.js` rather than duplicated inside world packs.

### Routes and cached paint

The [manifest](../../worlds/manifest.js) separates the backdrop file layout (`standard` or `split`) from optional dependencies. Each script loads once per versioned URL. A world must declare its own dependencies even when another world uses the same kit.

| Dependency | Available API | When to use it |
| --- | --- | --- |
| `street` | `PixelCity.WorldLayout`, `PixelCity.StreetKit` | Expand prop footprints and create painters. |
| `craft` | `PixelCity.Craft` | Register routes with `route` during pack setup. Paint paths, stone courses and fixtures on the cached backdrop. |
| `quay` | `craft` plus `PixelCity.QuayKit` | Call `detail(g)` with a painter. Use `[...street, ...quay]` when the painter comes from StreetKit. |

A path has two representations. The [route helper](../../engine/kits/craft-kit.js) adds a polygon per segment to `walkableZones` and can add residents with return waypoints. The painter fills the visible footprint and rounds bends. Share a centerline where possible and leave space for rails and the 8×6 foot box. The collision system checks the walkable polygons and colliders. A painted step or a region mask alone grants no access.

`Game.step` updates entities first. Worlds with a director can advance a timeline during manual zoom. When the live camera has a positive zoom index and a player, `DirectorKit` keeps the selected viewport and centers it on the player within world bounds. At index zero the camera track can apply its keyframes again. Custom directors must respect the same rule. See the [zoom checks](ui-ux-guidelines.md#manual-zoom).

### Compiled RegionMask and Raster Contracts

`RegionMask` keeps polygon and rectangle definitions as the source of truth. A world may set `config.regionMaskMode = 'compiled'` to build an optional pixel-center bitset after its regions are registered. Consumers that need the fast path call `compiledIsBlocked(x, y, tags)`. The compiled coordinate represents the pixel containing the sample point. The compiled table is disposed when the world is deactivated and rebuilt on re-entry.

`RasterKit` stores RGBA bytes canonically and uses an endian probe before writing its `Uint32Array` view. Code must not assume that a numeric word named ABGR has the same byte order on every host.
