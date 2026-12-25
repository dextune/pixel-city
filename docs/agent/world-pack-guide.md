# World Pack Authoring Guide

This guide defines the standard directory layout, `WorldPack` contract, manifest registration, 3-Pass composition pattern, and verification checklist for adding a new city (e.g., `london`, `paris`, `kyoto`, `venice`, `new-york`).

Always pair this technical reference with the **Seoul Quantitative Density Benchmark, 2D District Grid Planning, and Multi-Round Zoomed QA workflow** in [city-generation-playbook.md](./city-generation-playbook.md). When recreating a city from a visual reference image, also follow [reference-image-pipeline.md](./reference-image-pipeline.md).

---

## 1. Directory & File Structure

Create a `worlds/<city_slug>/` directory containing the 4 modular files below (for large cities, `backdrop.js` may optionally be split into `backdrop-pass1.js`, `backdrop-pass2.js`, and `backdrop-pass3.js` registered in order inside `worlds/manifest.js`):

| File | Responsibility |
| :--- | :--- |
| `map-config.js` | Defines canvas resolution (`1280×720`), `defaultZoneName`, mood-harmonized `palette`, `regions` (spatial exclusion masks), `perspective` (optional), `extraSkins` (optional), `spawn`, `walkableZones`, `colliders`, `foregroundProps`, `landmarks` (**6–16** authentic two-page stories — `6+` for Monumental/Nature, `10–16` for Urban), `npcSpawns` (scene-authentic counts matching the Track A/B/C scene type, mixing strollers with naturalistic stationary/gesturing figures such as seated diners, cliffside hikers, sketchers, anglers, or photographers), and declarative `effects` (`EffectsKit`), then calls `PixelCity.registerWorld` |
| `sprites.js` | Builds cached offscreen sprites for Y-sorted foreground landmarks, shelters, kiosks, booths, and vehicles (`world.buildSprites(atlas, cfg)`) |
| `backdrop.js` | Renders the cached `1280×720` city panorama across Pass 1 → Pass 2 → Pass 3(+) using `SceneComposer.defineBackdrop` with bespoke hand-crafted routines for all 10–15 hero landmarks |
| `effects.js` | Implements city-specific kinetic landmark animations not covered by declarative `cfg.effects` (e.g., Ferris wheel rotation, sparkling tower lights, airport takeoffs, amusement rides, bridge lifts, festival spotlights — **Strict Zero-GC required**) |

### 1.1 Per-City Media & Documentation Folders

Every city-specific asset or document MUST be isolated inside a folder named after its lowercase `<city_slug>` (never placed directly in `assets/` or `docs/`):

- **Media (`assets/<city_slug>/`)**: Store full-panorama showcase media generated via `python tools/capture-media.py <city_slug> --only all+short`: `pixel-city-<city_slug>.png` (`1280×720`), `pixel-city-<city_slug>.gif` (`1280×720`, 12 fps, 20s), `pixel-city-<city_slug>-25s.mp4` (`1280×720`, 30 fps, 25s), and `pixel-city-<city_slug>-short.mp4` (`1080×1920`, 9:16 vertical Shorts pan, 25s). Keep `assets/` root strictly for shared project-wide assets (`favicon.svg`, `social-preview.png` and multi-city compilations). Do not create district close-up crop folders.
- **Documentation (`docs/<city_slug>/`)**: Keep independent approvals in `docs/<city_slug>/review.json` alongside any reference notes and design sheets.

---

## 2. Required `WorldPack` Contract (`map-config.js`)

```js
PixelCity.registerWorld('<city_slug>', {
  id: '<city_slug>',
  name: '<City Display Name>',      // e.g., 'London'
  country: '<Country>',             // e.g., 'United Kingdom'
  title: '<City Panorama Title>',   // e.g., 'Thames & Westminster Twilight'
  defaultZoneName: '<Default Zone>',
  theme: null,                      // Optional CSS variable overrides (e.g., { '--ui-accent': '#e68c6e' })
  config: MAP_CONFIG,
  buildSprites: null,
  renderBackdrop: null,
  renderBehindEntities: null,
  renderAboveEntities: null,
  createEntities: null              // Optional custom Y-sorted entity factory hook
});
```

### 2.1 Extended `MAP_CONFIG` Field Reference

| Field | Format & Description |
| :--- | :--- |
| `regions` | Spatial exclusion regions auto-registered into `RegionMask`: `[{ tag: 'water'\|'road'\|'plaza'\|'building', polygon: [[x,y], ...] }]` or `{ tag, rect: [x, y, w, h] }`. Automatically respected by `FoliageKit.scatterCluster` and `TerrainKit.scatterGroundDetails`. |
| `regionMaskMode` | Optional `'compiled'` mode builds a pixel-center bitset for high-volume scatter and QA queries. The source polygon list remains authoritative and the compiled table is disposed on world switches. |
| `effects` | Declarative Zero-GC effects config compiled once via `EffectsKit.prepare(cfg.effects)` (`trafficLanes`, `pathVehicles`, `crowdStreams`, `watercraft`, `flickerLights`, `beacons`, `mediaFacades`, `fireworks`, `wordFireworks`, `plane`, `driftingSprites`, `weather`). Avoid duplicating legacy top-level keys outside `effects`. |
| `perspective` | Optional vertical depth scaling: `{ minY: 320, maxY: 700, minScale: 0.78, maxScale: 1.08 }`. Defaults to `1.0` when omitted. |
| `extraSkins` | Array of city-specific NPC skin palettes extending the 9 shared skins (`0..8`). Packed into a single `SpriteAtlas.extraSheet` and referenced from index `9`. |
| `npcSpawns[].traits` | Built-in trait names (`'photographer'`, `'busker'`, `'umbrella'`) or custom traits registered via `EntityFactory.registerTrait(name, { init, update, render })`. Use scene-authentic counts for Track A/B/C, mixing active strollers with naturalistic stationary/gesturing figures (seated diners, cliffside hikers, sketchers, anglers, photographers). |
| `landmarks` | **6–16** authentic two-page lore triggers (`6+` for Monumental/Nature scenes, `10–16` for dense Urban scenes), flood-connected from `spawn`. |

### 2.2 Minimal `MAP_CONFIG` Schema Reference

Every `worlds/<city_slug>/map-config.js` follows this exact field structure (values shown are minimal structural examples):

```js
const MAP_CONFIG = {
  width: 1280,
  height: 720,
  zoomLevels: [1, 1.5, 2, 3],
  defaultZoomIndex: 0,
  defaultZoneName: 'Central Plaza',
  palette: { outline: '#16110e', lampGlow: '#ffe08f', /* city mood tokens */ },
  spawn: { x: 640, y: 520, dir: 'down' },
  perspective: { minY: 340, maxY: 700, minScale: 0.80, maxScale: 1.06 },
  regionMaskMode: 'compiled',
  regions: [
    { tag: 'water', polygon: [[0, 220], [1280, 220], [1280, 310], [0, 310]] },
    { tag: 'plaza', rect: [420, 400, 440, 200] }
  ],
  walkableZones: [
    { id: 'main_plaza', name: 'Central Plaza', polygon: [[420, 400], [860, 400], [860, 600], [420, 600]] }
  ],
  colliders: [
    { id: 'fountain_col', label: 'Central Fountain', x: 610, y: 480, w: 60, h: 32 }
  ],
  foregroundProps: [
    { id: 'fountain_prop', type: 'fountain', x: 604, y: 452, yBase: 512 }
  ],
  landmarks: [
    {
      id: 'central_fountain',
      name: 'Central Fountain',
      x: 640, y: 526, radius: 44,
      pages: [
        'First lore page describing the landmark and its architectural history.',
        'Second lore page highlighting local street life and surroundings.'
      ]
    }
  ],
  npcSpawns: [
    {
      id: 'npc_stroller_1', skin: 2, x: 520, y: 510, dir: 'right', speed: 34, pauseTime: 2.0,
      traits: ['photographer'],
      waypoints: [{ x: 520, y: 510 }, { x: 740, y: 510 }, { x: 680, y: 560 }]
    }
  ],
  effects: {
    trafficLanes: [], pathVehicles: [], crowdStreams: [], watercraft: [],
    flickerLights: [], beacons: [], mediaFacades: [], fireworks: [], weather: { type: 'none' }
  }
};
```

### 2.3 Common Engine Lifecycle & World-Switch Contracts

Because all cities share a single browser page and `SpriteAtlas.disposeWorld()` reclaims offscreen memory on every city switch, every world pack MUST follow these two rules:

1. **Disposed-Canvas Re-Entry Safety (`sprites.js`)**: When switching away from a city, `SpriteAtlas.disposeWorld()` sets `canvas.width = 0; canvas.height = 0;` on every canvas stored in `atlas.props` and `atlas.worldSprites`. Therefore, inside `world.buildSprites(atlas, cfg)`, either **rebuild offscreen sprites fresh on every invocation** or explicitly validate `canvas.width > 0 && canvas.height > 0` before reusing any module-scoped cache—and guard `ctx.drawImage(sprite, ...)` against `0×0` canvases.
2. **Active-World Event Listener Guard (`effects.js`)**: Never register standalone `window.addEventListener('load', ...)` boot handlers. If a world pack attaches any global `window` or `document` event listener (e.g., optional keyboard shortcuts), guard the top of the handler with `if (PixelCity.activeWorld !== world) return;` so events never leak into other cities.

---

## 3. Manifest registration and optional street helpers

Add a `city(...)` call to the array in [worlds/manifest.js](../../worlds/manifest.js). Never add a city script tag to the shell.

```js
city('example', 'Example', 'Country', 'Market and waterfront', standard, street, '1.0.0')
```

`standard` loads map configuration, sprites, one backdrop file and effects in that order. Use `split` for three backdrop files. The dependency list defaults to empty. The `street` list loads `WorldLayout` and `StreetKit` once across participating packs. Explicit script arrays passed to `PixelCity.registerManifest` still work. Bump the pack version when publishing changed scripts and the manifest URL in `index.html` when updating the catalog.

For a manifest entry, `PixelCity.registerWorld(id, { config, theme })` inherits the ID, name, country and title from the catalog. The HUD lists `NAME, COUNTRY` before downloading the pack. Wait for `PixelCity.loadWorld(id)` before using its completed hooks. Select via `PixelCity.switchWorld(id)` or `?city=<id>`.

### 3.1 Foot positions, collision boxes and NPC paths

Packs using `street` can specify one center point at ground level per prop. Start with `foregroundProps: []` and `colliders: []` or retain any manually defined obstacles. Add `placements: [['bench', 304, 562]]` to the configuration. In `sprites.js`, call the following once at script evaluation time.

```js
const pc = window.PixelCity;
pc.WorldLayout.defineProps(pc.Worlds.example, pc.StreetKit.furniture());
```

The bench's bottom edge and `yBase` are both 562. A type's `[width, depth]` footprint is centered at the same anchor. `defineProps` expands the layout once and installs a sprite builder that repaints each used type once per entry. Keep canvases in the atlas. Add custom types with `StreetKit.prop(width, height, footprint, paint)`.

`WorldLayout.guests(groups, skins)` accepts named groups of `[x, y, trait, route, direction]` entries. The last three fields are optional. A route is an array of destination pairs and automatically returns to the spawn point. **Naturalistic Mixed Crowd Rule**: Match crowd size and activity to the scene track (Track A/B/C). Combine actively strolling/patrolling NPCs with purposeful stationary or gesturing figures (e.g., seated diners, cliffside hikers, sketchers, anglers, or photographers). Entries without a `route` receive `speed: 0`—avoid lifeless standing clones in empty plazas, and keep pedestrian waypoints clear of dedicated vehicle/sleigh/bus boulevards. `WorldLayout.zone` and `WorldLayout.story` construct rectangular walkable polygons and two-page triggers. Existing packs can continue using raw objects.

[World layout tests](../../tests/world-layout.test.js) discover every pack through the manifest. Run `node --test tests/world-layout.test.js` to check spawn, story reachability, skin indices and every patrol segment, including the return from the last waypoint to the first.

#### Connect an elevated district

Register the centerline once while constructing the world. The following example assumes a manifest dependency of `craft` and an existing lower plaza at the first point.

```js
config.steps = [[415, 570], [410, 514], [476, 484], [501, 432]];
PixelCity.Craft.route(config, 'Upper terrace', config.steps, 18, 3);
```

In the cached backdrop pass, draw `PixelCity.Craft.path(ctx, cfg.steps, 24, 'steps')`. Keep lamp bases and other colliders outside the walking corridor. Set the count to zero to create a player-only connection. Use explicit `waypoints` for a custom patrol. A `roam` field alone does not cause the entity system to move a character. Verify that a crossing reaches its destination and that both the traffic and the pedestrians respect the same signal.

### 3.2 Opt-In Dynamic & Shader Kits (Special Cases Only)

When a world genuinely requires procedural pixel-shader terrain (`shader-kit.js`), non-human articulated actors with 1px outlines (`actor-kit.js`), timeline-driven cinematic camera/cutscene control (`director-kit.js`), or gravity-driven burst particles (`particle-kit.js`), consult [dynamic-kits-guide.md](./dynamic-kits-guide.md) and opt in strictly via the `dependencies` array in [worlds/manifest.js](../../worlds/manifest.js). Never add these optional kits as global `<script>` tags in `index.html`.

---

## 4. `SceneComposer.defineBackdrop` 3-Pass Example (`backdrop.js`)

Using `SceneComposer.defineBackdrop` enables cumulative pass inspection via `?city=<id>&dev=1&maxPass=1|2|3` and keyboard keys `1`/`2`/`3`/`0`:

```js
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  PixelCity.SceneComposer.defineBackdrop('<city_slug>', function (composer, cfg, kits) {
    const p = cfg.palette;

    // Pass 1: Sky, horizon, waterways, terrain masses, roads/plazas, and RegionMask registration
    composer.pass(1, 'layout-and-masks', function (ctx, mask) {
      kits.SkyWaterKit.drawSkyBands(ctx, cfg.width, cfg.skyBands, cfg.skyDitherSeams);
      kits.SkyWaterKit.drawClouds(ctx, cfg.clouds, p);
      kits.TerrainKit.drawMountainLayers(ctx, cfg.mountainLayers);
      kits.SkyWaterKit.drawWaterBody(ctx, cfg.waterBands, cfg.waterRipples);
      kits.TerrainKit.drawRoadPath(ctx, cfg.mainRoad, { outline: p.outline, centerDashCol: '#e0c68b' });
    });

    // Pass 2: Multi-tone skylines, bespoke hero landmarks, districts, bridges & RegionMask-aware foliage
    composer.pass(2, 'structures-and-foliage', function (ctx, mask) {
      kits.ArchKit.drawDistantSkyline(ctx, {
        x0: 0, x1: 1280, baseY: 224,
        palettes: [
          { shade: '#7c8a96', lit: '#b5c2cc' },
          { shade: '#99827a', lit: '#d4bbb0' },
          { shade: '#7f9185', lit: '#b8ccb9' }
        ]
      });
      // Render bespoke hero landmark routines here (10-15 city-defining monuments & hubs)
      kits.ArchKit.drawBridge(ctx, { x1: 180, y1: 240, x2: 140, y2: 350, style: 'arch' });
      kits.FoliageKit.scatterCluster(ctx, 400, 320, 260, 120, 36, {
        speciesMix: ['conifer', 'cypress', 'maple', 'ginkgo', 'broadleaf', 'pine'],
        palette: p
      }, mask);
    });

    // Pass 3: Track-adaptive foreground framing, ground details, signage & fixtures
    // - Urban: plaza paving, curbs, micro-signage, stalls & street lamps (example below)
    // - Monumental Landmark / Grand Nature: rocky outcrops, tidal flats, misty gorges,
    //   salt-marsh reeds, trails & subtle framing props (do NOT force paved plazas or MARKET stalls)
    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask) {
      kits.TerrainKit.drawPavedPlaza(ctx, cfg.plazaPoly, {
        baseCol: p.plazaTileA,
        tileB: p.plazaTileB,
        gridCol: p.plazaGrid,
        style: 'isometric'
      });
      kits.TerrainKit.scatterGroundDetails(ctx, { x: 200, y: 440, w: 480, h: 240 }, 100, {
        outline: p.outline
      }, mask);
      kits.PixelFont.drawText(ctx, 'MARKET', 640, 280, {
        scale: 2, color: '#ffe680', outlineColor: p.outline, align: 'center'
      });
    });
  });
})(window);
```

*(For finer Z-order control, individual layers from `L0_SKY` through `L7_MICRO_DETAIL` can be declared via `composer.layer('L0_SKY', 1, 'sky', fn)`.)*

### 4.1 Split 3-File Backdrop & Ground-Before-Buildings Pattern (`split` Preset)

For dense flagship worlds (`preikestolen`, `zermatt`, `salzburg`, `rovaniemi`), use the `split` preset (`backdrop-pass1.js`, `backdrop-pass2.js`, `backdrop-pass3.js`):
- `backdrop-pass1.js` attaches its Pass 1 renderer (`sky/horizon/terrain`) to a world namespace object (e.g., `PixelCity.<City>Passes.pass1`).
- `backdrop-pass2.js` attaches its Pass 2 renderer (`hero landmarks/architecture`) to `PixelCity.<City>Passes.pass2`.
- `backdrop-pass3.js` registers `SceneComposer.defineBackdrop('<city_slug>', ...)` and orchestrates all 3 passes.
- **Ground-Before-Buildings Seam Rule**: Inside `composer.pass(2, ...)`, paint the undulating snow/plaza ground surface and pathways **before** invoking `pass2` buildings so staggered 3/4 building foundations sit naturally on top of the terrain with **zero horizontal cut seam**.
- **Shared Coordinate Lock**: When authoring `pass2`, `pass3`, and `effects.js` in parallel, lock exact `[x, y]` landmark base centers, chimney tops, lamp/pillar anchors, and dedicated vehicle lanes upfront so ground light pools, catenary cables, and rising smoke plumes align pixel-for-pixel with buildings.

---

## 5. Pre-Ship World Pack Verification Checklist

Every new city must pass all 9 verification gates before completion:

0. **Anti-Template & Zero-Cloning Uniqueness**: Visually compare `full.png` against existing `assets/<city>/pixel-city-<city>.png` renders and confirm an original spatial archetype with **zero** banned horizontal-waterfront template reuse and **zero** transplanted Seoul/other-city motifs (see [city-generation-playbook.md](./city-generation-playbook.md)).
1. **Zero Engine Coupling & Unit Test Suite (`tests/*.test.js`)**: Confirm `?city=<city_slug>` and runtime city switching work with **zero city-specific edits** in `engine/`, zero optional-kit `<script>` tags in `index.html`, and `node --test tests/world-layout.test.js` passes (including flood-connected landmarks and pixel-by-pixel NPC route clearance for the new slug in `tests/world-layout.test.js`).
2. **3-Track Hero-First Craft, Authentic Crowds & Richness**: Match composition and density to the chosen **Urban / Monumental Landmark / Grand Nature** track. Do **not** force a bottom market plaza, `50–75+` NPCs, or `15–25` signs onto Monumental/Nature scenes—intentional negative space is encouraged when it strengthens the hero composition. Verify bespoke 3/4-depth hero landmarks, organic terrain/district transitions, scene-authentic mixed crowds (strollers + purposeful stationary/gesturing figures, zero lifeless clones), `6–16` two-page stories, and path-accurate live animation layers.
3. **Automated Runtime & Switch Regression (`tools/qa-city.py`)**: Run `python tools/qa-city.py <city_slug> --review` and verify exit code `0`:
   - `0` JS syntax errors across `manifest.js` and `worlds/<city_slug>/*.js`, and `0` static hygiene warnings across all `backdrop*.js` and `effects.js`.
   - `spawn` inside `walkableZones` and outside all `colliders`; **0** unreachable `landmarks`; **0** plaza `npcSpawns` overlapping `colliders`.
   - `0` dynamic `rgba(...)`/`hsla(...)` allocations in `effects.js` and `0` console/page/HTTP errors across repeated & rapid multi-city switching (`disposeWorld()` / `disposeDirector()` re-entry check).
4. **Independent review**. Follow [the release procedure](./city-generation-playbook.md#41-independent-release-review). Require separate authorship and review, all three passes, four crops, full view, six motion samples, zero hard defects and 95/100 or more against Seoul. Verify `docs/<city_slug>/review.json` with `python tools/qa-city.py <city_slug> --check-review` before capture.
5. **Strict Zero-GC & Lifecycle Compliance**:
   - **0** dynamic `rgba(...)` / `hsla(...)` string concatenations and **0** per-frame array/object/closure allocations in `effects.js`.
   - No standalone `window.addEventListener('load', ...)` boot handlers; any global event listener guards `if (PixelCity.activeWorld !== world) return;`.
   - Confirm `buildSprites(atlas, cfg)` rebuilds cleanly after `SpriteAtlas.disposeWorld()` zeroes out `props`, `worldSprites`, and `extraSheet`, and `disposeDirector()` resets shared `_directorState` & timelines if `DirectorKit` is used.
6. **English Code & Documentation Consistency**: Write all comments, identifiers, signage defaults, lore pages, commit messages, and documentation in clean English.
7. **Shared Kit Promotion**: Whenever a new pixel structure, tree species, vehicle, or effect is reusable across 2+ cities, promote it into `engine/kits/` or `engine/effects-kit.js` and document it in [city-generation-playbook.md](./city-generation-playbook.md).
8. **Per-City Media & Concise README Registration**: Run `python tools/capture-media.py <city_slug> --only all+short` to generate `pixel-city-<city_slug>.png`, `pixel-city-<city_slug>.gif` (`1280×720`, 12 fps, 20s), `pixel-city-<city_slug>-25s.mp4` (`1280×720`, deterministic 30 fps, 25s), and `pixel-city-<city_slug>-short.mp4` (`1080×1920`, 9:16 Shorts, 25s) inside `assets/<city_slug>/`. Add a still PNG card linking to its GIF, 25s video, and 9:16 Shorts MP4 in the 2-column gallery in `README.md` (only the single top hero banner uses an inline animated GIF). Then run `node --test tests/*.test.js` and `python tools/qa-city.py --all-worlds-smoke`.
