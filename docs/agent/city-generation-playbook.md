# City Generation Playbook (Scene-Authentic 16-Bit Reference-to-City SOP)

This playbook is the standard operating protocol for agents creating a new world in **Pixel City**. Its goal is to guarantee that every new destination achieves **handcrafted 16-bit craft, unmistakable place authenticity, spatial originality, storytelling depth, and living-world energy**—matching the bar set by flagship worlds such as **Seoul** (`worlds/seoul/`, dense urban overlook panorama), **Napoli** (`worlds/napoli/`, coastal racing & custom simulation panorama), **Zermatt** (`worlds/zermatt/`, alpine peak & viaduct vista), and **Salzburg** (`worlds/salzburg/`, cliffside heritage citadel).


> **Working from a Visual Reference Image?** Follow [reference-image-pipeline.md](./reference-image-pipeline.md) for `80px` coordinate grid preprocessing (`tools/qa-city.py --ref`), two-phase quantitative/visual QA, overhead occlusion rules, and optional multi-agent/subagent role division.

> **Core Rule — Never Ship a 1-Shot or Cookie-Cutter Render**:
> 1. **Zero Cookie-Cutter Templates (Hard Reject)**: **NEVER** clone another city's `map-config.js` / `backdrop.js` spatial template. Specifically, the repetitive **"horizontal river strip (`y=356..490`) + far-bank buildings + straight lower promenade + far-left corner shop + central pier (`x=584..676`) + twin flanking stalls (`x≈520/760`) + center circular medallion (`cx=630, cy=648`)"** pattern is **STRICTLY PROHIBITED** for new cities. Every destination MUST invent its own unmistakable camera angle, horizon height, hero silhouette, and walkable-stage geometry—faithful to the real place.
> 2. **Iterative Quality**: A world delivered after a single build pass—or built from generic boxes and unauthored flat fill—**fails Visual QA**. Select the matching **Production Track** in Section 1, progress through **Stage 0 → Pass 1 → Pass 2 → Pass 3 → Pass 4**, and complete **iterative autonomous visual render-inspect-refine rounds** using `tools/qa-city.py` until every flaw in Section 4.2 is eliminated.

---

## 1. Three Scene-Authentic Production Tracks

Not every destination is a dense metropolis. Match each new world to the production track that best honors its real-world identity—**Seoul is strictly a craft-density reference for Track A**, never a universal quota for monumental or natural scenes.

> **Benchmark Craft Only — Never Clone Content**: Never copy another city's motifs (central lookout tower, straight Han-style river, `"WELCOME TO <CITY>"` sky banner, hot-air balloon, airport runway, sports court, festival flag stage, or generic blue/green buses) unless they genuinely belong to the target destination. Every pixel must serve the real place.

| Dimension | **Track A — Dense Urban / Street Panorama** | **Track B — Monumental Landmark / Heritage Citadel** | **Track C — Grand Nature / Atmospheric Vista** |
| :--- | :--- | :--- | :--- |
| **Representative Worlds** | `seoul`, `paris`, `london`, `rovaniemi` | `machu-picchu`, `mont-saint-michel`, `salzburg` | `preikestolen`, `zermatt`, `niagara` |
| **Composition Focus** | Multi-block neighborhoods, varied non-repetitive 3/4 facades, transit corridors, lively street life | **Hero Landmark Dominance (60–85% of canvas)**; sweeping approach, terrain plinth, or tidal/cliff silhouette | Painterly `ShaderKit` terrain, water, and sky taking center stage; **deliberate Negative Space** (vast skies, oceans, misty gorges, snowfields) |
| **Landmarks & Structures** | **10–15 bespoke architectural routines** across **8–12 named districts** | **1–3 colossal centerpiece structures** sculpted in high craft + authentic supporting terraces, walls, or village | **Natural monoliths/vistas as heroes**; minimal, high-craft man-made accents only where genuinely present (trails, railings, huts, viaducts) |
| **Signage & Commercial Clutter** | **15–25 crisp local signs** via `PixelFont` / `ArchKit.MICRO_FONT` where streets naturally carry signage | **Zero mandatory tourist stalls**, zero forced `15–25` commercial signs, zero bottom shopping plaza | **None required**; use only rare, authentic directional markers or station signs if real-world accurate |
| **Flora Strategy** | Rich urban park/hillside mix (often 4–6 species) where biome-appropriate | Biome-authentic landscaping integrated into terraces, cliffs, or surrounding woodland | Strictly biome-authentic flora (alpine conifers, tundra moss, sea grasses, bare rock—**never** force 4–6 tree species where unnatural) |
| **Interactive Stories (`cfg.landmarks`)** | **10–16** authentic two-page stories (inside `walkableZones`, outside `colliders`) | **6–12** authentic two-page stories woven along natural trails & viewpoints | **6–10** authentic two-page stories highlighting geology, ecology, overlooks & lore |
| **Living Scene & NPCs** | Busy strolling crowds, transit queues, street performers, vehicles & micro-hubs (45–75+ where fitting) | Calm, purposeful pilgrims, hikers, guides, sketchers & boats scaled to the site (naturalistic stationary figures allowed) | Sparse, evocative presence—hikers, photographers, wildlife, mist, cascading water, clouds, shifting light (intentional stillness allowed) |
| **Animation Systems** | **8–12** concurrent live systems (transit, crowds, watercraft, beacons, facades, weather) | **4–8** atmospheric & kinetic layers (tides, waves, banners, birds, clouds, funiculars, flickering lanterns) | **4–8** environmental layers (waterfalls, rapids, mist, aurora, wildlife, drifting clouds, light rays) |

---

## 2. Stage 0 — Hero-First Spatial Composition Blueprint

Instead of forcing every world into a fixed horizontal stack (`Sky → Distant Skyline → Midground → Bottom Promenade`), **lock the single most iconic real-world camera angle and hero silhouette FIRST**. Then weave compact, natural walkable circulation inside or alongside it.

Complete the 8-point blueprint below before coding and lock it into `worlds/<city_slug>/map-config.js`.

### 2.1 Eight-Point City Specification
1. **Hero-First Camera Angle & Composition Lock**:
   - Name the iconic real-world viewpoint (elevated ridge, cliff edge, tidal causeway, valley floor, axial avenue, aerial bend) and block out the **hero silhouette occupying its true visual weight** (60–85% of the frame for Track B monuments, dominant ridge/fall/fjord mass for Track C nature, interconnected urban fabric for Track A cities).
   - **Bottom Edge Freedom (`y=580..720`)**: The bottom of the canvas does **NOT** have to be a walkable shopping plaza or straight promenade. It may be **ocean surf, wet tidal sands, rocky cliffs, misty gorge, terraced ruins, snowfields, or foreground rooftops**.
   - **Spatial Archetype Gallery Awareness (Examples Only — Do NOT Clone)**: Before writing code, inspect 4–6 recent city PNGs in `assets/` to ensure your layout is visually distinct. The list below documents **existing compositions to stay distinct from—NOT a closed menu**. Always prefer inventing fresh geometry directly from the real place:
     - *A. Elevated Hillside / Overlook Terrace* (`seoul`, `istanbul`)
     - *B. Converging Axial Boulevard & Formal Gardens* (`paris`)
     - *C. Urban Street Crossroads & Canyon* (`london`)
     - *D. Sweeping Curved Crescent Bay / Peninsula* (`busan`, `sydney`, `rio`)
     - *E. Uphill Historic Alley / Temple Steps* (`kyoto`)
     - *F. Desert Plateau / Terraced Souk Courtyard* (`cairo`)
     - *G. Botanical Park / Elevated Skywalk Garden* (`singapore`)
     - *H. Grand Landlocked Civic Plaza & Avenue* (`mexico-city`)
     - *I. Vertical Alpine Peak & Diagonal Viaduct* (`zermatt`)
     - *J. Polar-Night Village, Aurora & Frozen Pond* (`rovaniemi`)
     - *K. Cliffside Fortress, River Bridges & Formal Gardens* (`salzburg`)
   - **Banned Copy-Paste Motifs**: Never reuse the exact `y=356..490` full-width horizontal river, `x=584..676` central pier, `x=-8..162` far-left corner shop, twin center stalls at `x≈520/760`, or `(630, 648)` circular mosaic medallion.
2. **Depth Layering & Perspective Setup (`1280×720`)**:
   - Define custom depth planes matching your chosen camera angle (horizon may sit high for cliff drops/aerial views or low for monumental peaks/vast skies).
   - Configure optional `cfg.perspective = { minY, maxY, minScale, maxScale }` for deep-perspective layouts.
3. **Intentional Composition & Negative Space**:
   - Plan every region purposefully: cohesive districts for **Track A**, monumental massing with breathing room for **Track B**, and sweeping **intentional Negative Space** (open sea, fog bank, alpine sky, snowfield, canyon void) for **Track C**.
   - Never leave accidental unfinished voids, and **never** sprinkle random colored blocks, stalls, or dots to fake visual density.
4. **Hero Silhouette & Focal Bounding Boxes**:
   - Define exact `(cx, cy, w, h)` footprints and custom silhouette geometry for the hero landmark(s), geological formations, or skyline districts, plus any genuinely local signage.
5. **Key Light Direction & Mood-Harmonized 32–64 Color Palette**:
   - Lock one consistent directional key light (e.g., upper-left golden sunset, blue-hour twilight, crisp overcast dusk, warm alpine alpenglow).
   - **Palette Harmonization Rule**: Harmonize every roof, cliff face, distant layer, and sign to the scene's ambient color temperature. Avoid raw unmuted `#ff0000` / `#00ff00` primaries that clash with atmospheric palettes; tint distant skylines or ridges with 5–7 gentle atmospheric tones (`ArchKit.drawDistantSkyline` `palettes`).
6. **Natural Walkable Circulation (`walkableZones`) & Reachable Stories (`landmarks`)**:
   - Weave compact, believable trails, causeways, steps, overlooks, or streets naturally **through or beside** the hero—never slap an unrelated horizontal boardwalk across the bottom edge just to hold the player.
   - Verify mathematically that `spawn` and all **6–16 `landmarks`** (`6+` for Tracks B/C, `10–16` for Track A) lie inside `walkableZones` and outside all `colliders`.
7. **Local Flavor, Transit & Living Scene Plan**:
   - Specify only locally authentic movement and figures (e.g., double-decker buses & cabs in London; pilgrims & tidal boats at a sea citadel; cliffside hikers, photographers & eagles in a fjord). Define `extraSkins` and NPC `traits` (`photographer`, `busker`, `umbrella`, or custom traits).
8. **`RegionMask` Exclusion Polygons (`cfg.regions`)**:
   - Register all `water`, `road`, `plaza`, and `building` polygons upfront so `FoliageKit.scatterCluster` and `TerrainKit.scatterGroundDetails` never draw trees or boulders on streets, water, or roofs.

### 2.2 Concrete Track A District Grid Examples (Urban Density Calibration)

Use these blueprints only when building **Track A (Dense Urban)** cities:

| Band / Column | London (Thames Twilight Panorama) | Paris (Seine Golden-Hour Panorama) |
| :--- | :--- | :--- |
| **Horizon West** | Canary Wharf pastel towers + Heathrow approaching airliner | Montmartre, Sacré-Cœur and the red windmill |
| **Horizon Center** | St. Paul's Cathedral dome + The Shard (live media/beacon) + Gherkin & Walkie-Talkie | Eiffel Tower with an open iron arch, beacon and illuminated decks |
| **Horizon East** | London Eye (slowly rotating cabins in `effects.js`) + Westminster & Big Ben clockface | The gilded dome of Les Invalides above the zinc roofs |
| **Waterfront / Mid** | River Thames + Tower Bridge (animated bascule lift / traffic) + Thames Clippers, ferries & sailboats | Stone bridge, riverboats and sunset reflections on the Seine |
| **Midground West** | Soho & Piccadilly Circus (curved billboards, `THEATRE`, `PUB`, `TEA`, red double-decker buses & black cabs) | Arc de Triomphe, Haussmann balconies, café and brasserie |
| **Midground East** | Borough Market (arched iron roof, food stalls, `MARKET`, `BAKERY`, `COFFEE` crowds) | Louvre Pyramid and Notre-Dame with its rose window and twin towers |
| **Foreground Stage** | Walkable South Bank / Covent Garden Plaza (street buskers, red telephone boxes, Underground Roundel entrance, waiting bus queue, riverside benches & lamps) | A stepped pedestrian crossing above the boulevard, Métro entrance, café terraces and reflecting basin |
| **Foreground Side Parks** | Hyde Park / St. James's Park (pond, ducks, wooden footbridge, tennis/lawn, diverse oaks/cypress/autumn foliage) | Painters’ walk and autumn orchard to the west, glass conservatory and formal parterre to the east |

For Paris, check the [tower dimensions](https://www.toureiffel.paris/themes/custom/tour_eiffel/assets/Fiches/EN/en_10_la_tour_en_chiffres.pdf) before changing the silhouette. The footprint spans 125 m and the decks rise 57, 115 and 276 m above the base. Keep the trusses and moving lights on the same profile. Inspect the gap under the arch with pedestrians present.

---

## 3. Pixel City 16-Bit Art Direction Rules

1. **Strict Pixel Discipline (No Blur, Anti-Aliasing, or Canvas Gradients)**:
   - Keep `imageSmoothingEnabled = false` everywhere.
   - Never use `createLinearGradient`, `createRadialGradient`, `shadowBlur`, or CSS filters. Use **stepped color bands + Bayer dithering (`DrawUtils.drawDitherSeam`) + integer coordinates (`Math.round` / `Math.floor`)**.
2. **No Flat Boxes or Simplistic Blobs**:
   - Every building requires a **lit front facade + 3/4 shaded side face + detailed roof/coping + `1px` dark outline (`palette.outline`)**.
   - Never rely exclusively on `ArchKit.drawCommercialBuilding` for hero monuments. Write bespoke pixel drawing routines for iconic architecture (domes, trusses, Gothic spires, tiled roofs, glass domes, markets, festival stages, airports).
3. **Biome-Authentic Flora Rule**:
   - Match vegetation to the real environment. In lush urban parks and hillsides (Track A), mix varied silhouettes (`drawConifer`, `drawCypress`, `drawMapleTree`, `drawGinkgoTree`, `drawBroadleaf`, `drawPine`, `drawPalm`) in Y-sorted order with natural height and color variation. In alpine, coastal, desert, or monumental landscapes (Tracks B & C), stick to biome-authentic species—never force 4–6 tree species where they look unnatural.
4. **Crisp District Boundaries & Grounding**:
   - Separate adjacent terraced districts with `3–4px` stone retaining curbs, sidewalks, stairs, or tree buffers so rooftops never jam flush against an upper terrace.
   - Ground every prop, vehicle, building, tree, and character with subtle contact shadows or plinths.
5. **Walkable Stage Legibility & Living Scene Calibration**:
   - Keep `walkableZones` slightly calmer in value contrast than surrounding focal silhouettes so `16×24` characters and `!` speech bubbles read instantaneously.
   - Keep aerial wires/cables subtle (`globalAlpha ~0.55–0.65`) when crossing over shop signage.
   - **Living Scene Calibration**: Match crowd density and movement to the real place. Naturalistic **stationary or gesturing figures** (cliffside hikers taking in the view, sketchers, photographers, seated diners, anglers) are welcome alongside actively strolling crowds—ban only lifeless standing clones packed in empty plazas. Where moving transit/vehicles share a street, separate pedestrian walking paths from vehicle lanes and confirm zero blocked segments with `node --test tests/world-layout.test.js`.
6. **Night & Twilight Value Contrast + Accurate Light Bounce**:
   - In night or twilight scenes (`rovaniemi`, `zermatt`), avoid painting ambient ground/snow daytime-bright. Deepen ground snow or plaza values so glowing golden windows, 4-ring stepped ground light pools, glowing lanterns, and white props pop with rich 16-bit contrast.
   - Align every ground light pool to exact landmark/lamp coordinates, and anchor `flickerLights` strictly onto real lanterns or interior windows—never let translucent squares float on shop awnings.
7. **Hero Wildlife & Vehicle Z-Order Isolation**:
   - Keep roaming `ActorKit` animals and vehicles strictly on clear lanes away from tall streetlamp globes, pillars, and props—verify at any point on their route that no creature or vehicle clips a lamp globe or pillar shaft.

---

## 4. 4-Stage Iterative Pipeline & Mandatory Multi-Round Zoomed QA

Structure every city backdrop with `SceneComposer.defineBackdrop('<city_slug>', (composer, cfg, kits) => { ... })`. Do not advance past a stage until its Critique Gate passes.

### Pass 1 (`layout-and-masks`) — Hero-First Composition, Horizon, Terrain, Waterways & `RegionMask`
- Sky bands, Bayer dither seams, clouds/celestial glow (`SkyWaterKit`, or painterly `ShaderKit` skies/atmospherics)
- Hero silhouette blockout, distant mountains/horizon, water bodies, embankments (`SkyWaterKit`, `TerrainKit`, `ShaderKit`)
- Terrain contours, trails/roads (`TerrainKit.drawRoadPath`), plaza/terrace polygons, retaining wall masses
- Full `RegionMask` registration (`cfg.regions` + dynamic `mask.addPoly`/`mask.addRect`)
- **Gate 1**: Verify at `?city=<id>&dev=1&maxPass=1` with `D` overlay that the hero silhouette and camera angle match the real place, `spawn` and all `walkableZones` connect cleanly, and cyan `RegionMask` covers every road, waterway, plaza, and major building footprint.

### Pass 2 (`structures-and-foliage`) — Hero Landmarks, Districts, Foliage & `sprites.js`
- Bespoke hand-drawn pixel routines for all track-appropriate hero landmarks (10–15 for Track A; 1–3 dominant centerpieces + authentic support for Track B; natural monoliths & minimal real accents for Track C)
- Multi-tone distant skyline (`ArchKit.drawDistantSkyline` with `palettes`), bridges, terraces, neighborhoods, or geological strata as fitting
- Y-sorted biome-authentic foliage filtered through `RegionMask` (`FoliageKit`)
- Y-sorted foreground props in `worlds/<city>/sprites.js` (`SpriteAtlas.props` / `worldSprites`)
- **Gate 2**: Verify at `?city=<id>&dev=1&maxPass=2` that there are **0** trees/props intruding on roads, water, or roofs, all hero structures/formations show rich 3/4 craft and scale, and `foregroundProps` `yBase` matches `colliders`.

### Pass 3 (`micro-details-and-fixtures` + Refinement Rounds)
- Cobble/stone paving (`TerrainKit.drawPavedPlaza`), pebbles, wildflowers, snow drifts, or coastal foam (`TerrainKit.scatterGroundDetails`)
- **Locally authentic signage & fixtures only**: crisp signs (`PixelFont` / `ArchKit.MICRO_FONT`), awnings, stalls, lanterns, benches (`ArchKit.drawBench`), lamps (`ArchKit.drawStreetlampPost`), water reflections (`SkyWaterKit.drawWaterReflection`)—add `15–25` signs only in dense Track A districts, never force commercial stalls onto Track B monuments or Track C vistas
- **Void vs. Negative Space Audit**: Inspect every quadrant. Eliminate accidental unfinished voids, tight seams, or stray props—while **preserving deliberate Negative Space** (vast skies, oceans, misty gorges, snowfields) that gives the hero room to breathe.
- **Gate 3**: Verify at `?city=<id>&dev=1&maxPass=3` that the scene feels cohesive, atmospheric, richly crafted, and 100% authentic to its track.

### Pass 4 (`living-world-and-zoomed-qa`) — Live Effects, NPCs & Mandatory Zoomed Browser QA
- Configure track-appropriate concurrent animation layers in `cfg.effects` (`EffectsKit`) + bespoke kinetic landmarks/atmospherics in `worlds/<city>/effects.js` (Strict Zero-GC — zero `rgba()` string concatenation, zero per-frame object/array/closure allocations)
- Populate scene-authentic NPCs and **6–16 two-page landmark stories** (`6+` for Tracks B/C, `10–16` for Track A), mixing strolling paths with naturalistic stationary figures where fitting
- Register the city in `worlds/manifest.js` with versioned script URLs (`?v=1.0.0`)
- Use `python tools/qa-city.py <city_slug>` for quick iterations. Static checks, a reference similarity score or a successful render alone cannot approve a release.

### 4.1 Independent release review

**Before drawing**, compare the Seoul still and three other shipped cities at the same size. Choose a track. Sketch the hero silhouette, foreground, middle distance, backdrop, walkable connections and moving lanes. Define what a visitor can discover or trigger in each district. An outline that still works unchanged for an unrelated city needs redesign.

Stop at each pass and inspect the cumulative render in developer mode. Fix the earliest failing pass before continuing.

| Checkpoint | Evidence the reviewer must record |
| --- | --- |
| Layout | Trace a complete route through the scene. Check the focal point at thumbnail size and explain any large open area. |
| Structures | Inspect silhouettes, side returns, roofs, stairs, contact shadows and occlusion. Rebuild flat or repeated facades before dressing them. |
| Details | Identify local activities, materials and accessible stories. Describe at least one visible response to interaction. Check all four corners for unfinished areas and repetitive filler. |
| Movement | Inspect at 1× and 2×. Compare the same actor on straight sections, the sharpest turn, a crossing and a route wrap. Record which positions or times you checked. |

1. Run `node --test tests/world-layout.test.js` and `python tools/qa-city.py <city_slug> --review`. Keep the output folder outside Git. The latter runs full switch QA, checks each story can be selected, opened and closed, observes live canvas transforms for 750 frames after a three-second warmup and tracks NPC walkability and stalls for 120 simulated seconds. A skipped or failed run cannot produce a new review template.
2. A reviewer who did **not** author the world must open `pass1.png` through `pass3.png`, `full.png`, all four `quad_*.png` and `motion_t*.png` at 0, 3, 6, 12, 18 and 25 seconds. Compare [Seoul](../../assets/seoul/pixel-city-seoul.png) side by side. Play the live scene for turns and occlusions between samples. Check the actual interactions and routes. Offscreen sprite construction and custom drawing can hide distortions from the canvas probe.
3. Use Seoul as **100 for craft** across all tracks. Score composition and spatial depth (25), architecture or natural forms (25), local content and activity (20), believable movement (15), and accessible exploration (15). Preserve deliberate negative space. Counts of windows, people or props earn no points on their own.
4. **Reject any Section 4.2 defect or total below 95.** Record location or time, cause and correction. Rebuild from the failing pass, regenerate the evidence and repeat independent inspection. Never average failures across cities. If review is unavailable, leave the city in draft.
5. The reviewer completes `review-template.json` with actual names or agent IDs, track, observations, comparison, rework history, scores and remaining blockers. Save the approved record as `docs/<city_slug>/review.json` and run `python tools/qa-city.py <city_slug> --check-review`. Keep the generated source digest intact. Re-run review after editing a world script.

CI and the media exporter validate the record, including distinct names, all six notes, category ranges, total and empty blockers. Both repeat motion checks. These checks cannot authenticate a reviewer or judge taste. The fixed `tools/legacy-worlds.json` list covers only the original unchanged packs. Never add new entries or refresh those hashes.

The source digest covers the JavaScript files inside a world. A shared kit change can affect additional worlds without changing those digests. Inspect every affected view and run the full switch suite. The [gallery checklist](documentation-and-git.md#refreshing-a-release) covers captures, composite films and the social image.

### 4.2 Ultra-Strict 8-Point Adversarial Rejection Rubric (ANY 1 Violation = HARD FAIL)

If an honest adversarial review finds **even one** of the following flaws in `full.png`, `quad_*.png`, or `motion_t*.png`, the render **FAILS immediately** and the responsible code must be redesigned and re-rendered:

1. **Physical Grounding & Geography Breaks (Immediate Fail)**:
   - Any building, palace, tower, or tree sitting on water instead of a solid landmass / stone quay embankment.
   - Any road, track, or bridge deck floating without supporting embankments, retaining walls, or properly aligned piers.
   - Any staircase, ramp, or gate leading directly into open water, a sheer drop, or a dead wall/road barrier.
2. **Dynamic Lane & Motion Misalignment (Immediate Fail)**:
   - Any `crowdStreams` or pedestrians walking horizontally off an angled bridge onto open water or mid-air at any point on their route.
   - Any boat clipping onto land/buildings, or any train/bus/carriage/skier straying outside its track, road lane, or slope.
   - Any squeezed, sheared or stretched moving subject. Rotate or mirror a rigid sprite, use uniform scale for depth, or pre-draw directional views for steep curves. Keep wheels on the road, the hull on the water and passengers upright. Check overlaps and spacing at lane merges.
   - In vertical exports, crop an exact 9:16 window, resize both axes equally and use square pixels. Compare original and encoded frames at the same time.
3. **Broken Perspective & Flat "Wall-Mounted" Ground Objects (Immediate Fail)**:
   - Ground-plane features (outdoor chessboards, plaza inlays, formal garden parterres, fountains, pools) drawn as 1:1 front-facing vertical rectangles/grids (looking like upright walls, QR codes, or PCB boards) instead of **foreshortened 3/4 ground perspective** (~2:1 width-to-depth compression).
   - Hero buildings lacking 3/4 architectural depth (lit front facade + shaded side return wall + roof overhang + contact shadow).
4. **Harsh Sticker-Collage District Cuts (Immediate Fail)**:
   - Foreground or midground districts separated by raw vertical straight-line texture cuts (like 4 floor textures pasted side-by-side). Every district boundary MUST transition through stone curbs, colonnades, steps, gates, balustrades, or natural diagonal embankments.
5. **"MS-Paint Primitive Stacking" Instead of True 16-Bit Craft (Immediate Fail)**:
   - Plain 2-color triangle polygons for mountains, vertical gray stripe bars for cliffs, or random colored square "candy blocks" pretending to be trees. Use `ShaderKit` (`ridge3` + `fbm3` + `BAYER4` palette quantization) for major alpine/cliff terrain, and multi-tier sculpted canopies for foliage.
   - Flat white "Lego boxes" with stamped yellow squares and plain triangle roofs for castles, cathedrals, or palaces. Sculpt curved bell/onion domes with shading bands, pilasters, cornices, recessed archways, tiled roofs, and masonry joints.
   - Harsh unblended concentric alpha circles in the sky or conspicuous 1px dotted horizontal grid seams across sky bands.
6. **Copy-Paste Row-House Templates (Immediate Fail)**:
   - Repeating the same `box + 2 window rows + striped awning + yellow rectangle + sign` template 4+ times in a row with only recolored walls. Every streetfront block must vary heights, widths, roof silhouettes (stepped gables, mansards, hipped roofs, turrets), recessed `Durchhaus` arches, bay windows (`Erker`), balconies, and shopfronts.
7. **Unreadable Micro-Props, Statues & Signage (Immediate Fail)**:
   - Abstract pixel sticks that cannot be recognized without a label (e.g., a green stick labeled `MOZART`, mystery border icons, or clipped sign text). Every statue, pergola, fountain, table, and guild sign must read unmistakably at 1× and 2× zoom.
8. **Hero Scale, Place Authenticity & Void vs. Negative Space (Immediate Fail)**:
   - **Accidental unfinished voids (`FAIL`) vs. intentional compositional negative space (`PASS`)**: Bare, unauthored flat slabs or forgotten corners fail immediately; sweeping, purposefully shaded oceans, skies, misty gorges, or snowfields framing a hero silhouette pass.
   - **Hero Scale & Place Authenticity**: Monumental landmarks (Track B) must command the frame rather than shrink behind unrelated infill; **forced bottom shopping plazas, tourist stalls, or commercial signage** where they do not belong fail immediately. Reuse of the banned horizontal-river waterfront template or transplanting another city's motifs also fails immediately.

### 4.3 Official Showcase Media Generation (`tools/capture-media.py`)

After Section 4.1 passes, generate the official media bundle inside `assets/<city_slug>/`.

```bash
python tools/capture-media.py <city_slug> --only all+short
```

Verify the encoded dimensions, duration and pixel aspect. After registering the gallery links, run `node --test tests/*.test.js` and `python tools/qa-city.py --all-worlds-smoke`.

This produces `pixel-city-<city_slug>.png` (`1280×720`), `pixel-city-<city_slug>.gif` (`1280×720`, 12 fps, 20s), `pixel-city-<city_slug>-25s.mp4` (`1280×720`, deterministic 30 fps, 25s / 750 frames, zero startup stutter), and `pixel-city-<city_slug>-short.mp4` (`1080×1920`, 9:16 vertical Shorts pan, 30 fps, 25s).

### 4.4 Custom Dynamic Simulation Pattern (`world.createEntities`)

For action-heavy or simulation-driven cities (such as `worlds/napoli/` with multi-car racing physics, dynamic dust/skids, and overhead arches), implement the optional `world.createEntities(EntityFactory, cfg)` hook in `sprites.js` returning an array of Y-sorted custom entity objects `{ x, y, yBase, update(dt, elapsed), render(ctx) }`:
- Drive shared simulation state once per tick via a `lastStepElapsed` guard inside `update(dt, elapsed)`.
- Keep all particle pools, trig tables, and scratch vectors pre-allocated at module scope (Strict Zero-GC).
- Always rebuild or validate `canvas.width > 0` for any cached offscreen sprites inside `world.buildSprites(atlas, cfg)` so switching away and returning never hits a disposed `0×0` canvas.

---

## 5. `?dev=1` Developer Inspection Tools

> **UI/UX Rule**: Developer inspection shortcuts are active **only when `?dev=1` is present** in the URL. Never expose developer buttons in the production HUD.

| URL Parameter / Key | Behavior |
| :--- | :--- |
| `?city=<id>&dev=1` | Boot target city in developer inspection mode |
| `?city=<id>&dev=1&maxPass=1\|2\|3` | Render cumulatively through Pass 1, 2, or 3 |
| `?city=<id>&dev=1&ref=<url>&refAlpha=0.35` | Overlay reference image at given opacity (`0.0–1.0`) |
| `1` / `2` / `3` / `0` | Switch rendered backdrop pass (`Pass 1`, `1–2`, `1–3`, `ALL`) |
| `D` | Toggle debug overlay (`100px` grid, cyan `RegionMask`, green `walkableZones`, red `colliders`, yellow `landmarks`; click logs `[x, y]`) |
| `R` / `[` / `]` | Toggle reference image overlay and adjust opacity by `-0.1` / `+0.1` |

---

## 6. Shared Pixel Kits & `EffectsKit` Quick Reference (Synced)

Access via the `kits` argument in `SceneComposer.defineBackdrop` (`{ MathUtils, DrawUtils, ColorUtils, PathUtils, PixelFont, SkyWaterKit, TerrainKit, ArchKit, FoliageKit, ShaderKit }`) or `PixelCity.<Kit>`. *(For opt-in `ShaderKit`, `ActorKit`, `DirectorKit`, and `ParticleKit` loaded via `worlds/manifest.js` dependencies, see [dynamic-kits-guide.md](./dynamic-kits-guide.md).)*

### 6.1 Core & Geometry (`engine/core.js`, `engine/draw-utils.js`)
- **`ColorUtils`**: `hslToHex(h, s, l)`, `buildHueLUT(steps, sat, light)`, `fillRectAlpha(ctx, x, y, w, h, hex, alpha)`, `HUE_LUT_64`, `HUE_LUT_BRIGHT_64`
- **`PathUtils`**: `compile(pts)`, `sample(compiled, t, outVec)`, `sampleBySegment(compiled, t, outVec)`
- **`DrawUtils`**: `fillPoly`, `drawStrokePath`, `drawLineThick`, `fillPixelDisc`, `fillPixelDisc1px`, `fillPixelEllipse`, `drawDitherSeam`, `clipPoly`, `drawDashedPath`, `drawMountainRidge`

### 6.2 `PixelFont` (`engine/kits/pixel-font.js`)
- `GLYPHS`: Full `A–Z`, `0–9`, `@` (heart), `*` (star), `!`, `?`, `-`, `/`, `:`, `.`, `&`, `+`, `'`, ` `, `#`
- `measureWidth(text, scale, charGap, customGlyphs, spaceWidth)`
- `drawGlyph(ctx, glyphRows, x, y, scale, color, outlineColor)`
- `drawText(ctx, text, x, y, { scale, gap, spaceWidth, color, outlineColor, align, customGlyphs })`

### 6.3 `SkyWaterKit` (`engine/kits/sky-water-kit.js`)
- `drawSkyBands(ctx, width, bands, ditherSeams)`
- `drawCelestialGlow(ctx, cx, cy, rings)`
- `drawStars(ctx, x, y, w, h, count, seed, colors)`
- `drawClouds(ctx, clouds, palette)`
- `drawWaterBody(ctx, bands, rippleOpts)`
- `drawWaterReflection(ctx, x, y, w, h, col, alpha, seed)`
- `drawWaterfrontEmbankment(ctx, x, y, w, layers)`

### 6.4 `TerrainKit` (`engine/kits/terrain-kit.js`)
- `drawMountainLayers(ctx, layers)`
- `drawGraniteCliff(ctx, x, y, w, h, palette)`
- `drawRetainingWall(ctx, topPts, depth, opts)`
- `drawPavedPlaza(ctx, polygon, opts)` (`style`: `'isometric'|'orthogonal'|'cobble'|'none'`)
- `drawParapetStairs(ctx, x1, y1, x2, y2, width, count, palette)`
- `drawRoadPath(ctx, pts, opts)`
- `drawRailing(ctx, x1, y1, x2, y2, opts)`
- `drawFortressWall(ctx, pts, palette)`
- `scatterGroundDetails(ctx, bounds, count, opts, regionMask)`

### 6.5 `ArchKit` (`engine/kits/arch-kit.js`)
- `drawDistantSkyline(ctx, { x0, x1, step, baseY, minH, maxH, seed, shadeCol, litCol, palettes, windowCol, windowProb })` — pass `palettes: [{ shade, lit }, ...]` for rich multi-tone atmospheric skylines
- `drawCommercialBuilding(ctx, spec)` — supports `sign1`, `sign2`, `bladeSide`, `isGlass`, `rooftopBillboard`, `awningCols`
- `drawResidentialHouse(ctx, spec)` — `style`: `'flat'|'gable'|'rooftopLights'|'mansard'`
- `drawApartmentBlock(ctx, spec)`
- `drawBridge(ctx, spec)` — `style`: `'girder'|'truss'|'arch'|'suspension'`
- `drawStreetStall(ctx, x, y, opts)`
- `drawBench(ctx, x, y, outline)`
- `drawStreetlampPost(ctx, x, y, { style: 'vintage'|'modern'|'stoneLantern', outline, lampGlow, postCol, armDir })`
- `MICRO_FONT` & `drawMicroText(ctx, text, x, y, color)`: compact 3×5 pixel font covering full `A–Z`, `0–9` for crisp storefront signage

### 6.6 `FoliageKit` (`engine/kits/foliage-kit.js`)
- `drawConifer(ctx, cx, cy, r, seed, palette)` — jagged evergreen conifer
- `drawCypress(ctx, cx, cy, r, seed, palette, variant)` — tall slender columnar cypress (`'green'|'olive'|'autumn'|'gold'`)
- `drawMapleTree(ctx, cx, cy, r, seed, palette, variant)` — layered wide-crown maple (`'red'|'crimson'|'orange'|'green'`)
- `drawGinkgoTree(ctx, cx, cy, r, seed, palette, variant)` — fan-crowned golden ginkgo (`'gold'|'amber'|'green'`)
- `drawBroadleaf(ctx, cx, cy, r, seed, palette, variant)` — rounded 3-slab broadleaf (`'auto'|'green'|'olive'|'autumn'|'cherry'|'mapleRed'|'ginkgoYellow'`)
- `drawPine(ctx, cx, cy, r, seed, palette)` — sculpted horizontal-bough pine
- `drawPalm(ctx, cx, cy, r, seed, palette)` — arched coastal palm
- `drawRoadsideTree(ctx, cx, cy, r, opts)` — sidewalk tree with optional tree pit
- `scatterCluster(ctx, rx, ry, rw, rh, count, opts, regionMask)` — Y-sorted species mix filtered against `RegionMask`

### Optional street scenes

The `street` dependency group in the manifest exposes `PixelCity.StreetKit` and `PixelCity.WorldLayout`. Use `StreetKit.painter(ctx, cfg.palette)` during composition to draw pixel lines, scanline polygons, masonry, arches, awnings, paving, medallions and trees. The painter creates closures and temporary geometry, so use it only for cached backdrops and sprites. Use `StreetKit.furniture()` and `WorldLayout.defineProps` for benches, lamps, planters and custom sprites. See the [placement guide](world-pack-guide.md#31-foot-positions-collision-boxes-and-npc-paths).

For a stepped or winding route, define a centerline in the pack, use `PixelCity.Craft.route` once and paint the path during backdrop composition. Check the inside and outside of every bend, the final landing, both sides of the return loop and the nearby prop footprints. For waterfronts, `PixelCity.QuayKit.detail(g)` supplies edge paving, rails, stairs, flowers, masonry and bunting. Keep the shoreline and district layout local to the pack. See the [route example](world-pack-guide.md#connect-an-elevated-district).

### 6.7 `EffectsKit` (`engine/effects-kit.js` — Strict Zero-GC)
Declared under `cfg.effects`, compiled once via `EffectsKit.prepare(cfg.effects)`, and invoked automatically every frame (`renderBehind` / `renderAbove`):

| `cfg.effects` Key / Method | Options & Capabilities |
| :--- | :--- |
| `trafficLanes` / `renderTrafficLanes` | Linear distant headlight/taillight streams (`ax, ay, bx, by, count, speed, col, w, h`) |
| `pathVehicles` / `renderPathVehicles` | Curved polyline vehicles (`style: 'bus'|'shuttle'|'car'|'taxi'|'tram'`, `compact: true` for crisp 32×18px buses, `badgeLetter`, `badgeBg`, `roofPodColor`, `plateColor`, `stopWindow`, `stopAt`, `reverse`, `useSegmentSampling`) |
| `crowdStreams` / `renderCrowdStreams` | Animated miniature/medium pedestrian streams along X/Y corridors (`axis`, `count`, `scale`, `layer`, `coats`, `staticPoints`) |
| `watercraft` / `renderWatercraft` | Animated water & riverside vessels (`type: 'yacht'|'sailboat'|'gondola'|'ferry'|'duckBoat'|'kayak'|'paddleboard'|'windsurf'|'jetSki'|'cyclist'`) |
| `flickerLights` / `renderFlickerLights` | Softly pulsing streetlamps, shop glows & lanterns |
| `beacons` / `renderBlinkingBeacons` | Pulsing tower/spire/ATC aviation warning lights |
| `mediaFacades` / `renderMediaFacades` | `HUE_LUT_64` animated skyscraper light facades + water reflections |
| `fireworks` / `renderFireworks` | Multi-burst sky fireworks with water reflections |
| `wordFireworks` / `renderWordFireworks` | `PixelFont` multi-line animated sky text fireworks |
| `plane` / `renderDistantPlane` | High-altitude cruising airliner (powered by `drawDetailedAirliner`) |
| `drawDetailedAirliner` | Reusable Zero-GC procedural commercial jet (`ctx, cx, cy, facing, pitchRad, tailCol, stripeCol, showGear, strobeOn, showHeadlight`) — ideal for airport takeoffs, landings, and sky traffic |
| `driftingSprites` / `renderDriftingSprite` | Slowly drifting cached offscreen sprites (hot-air balloons, blimps; `layer: 'behind'|'above'`) |
| `weather` / `renderWeather` | Zero-GC particle overlays (`'none'|'rain'|'snow'|'petals'|'mist'|'fireflies'`) |

---

## 7. Standard AI Agent Prompt Template (Copy & Paste)

When instructing an AI agent in a fresh session to create a new world matching Pixel City's flagship craft, use the prompt below:

```text
Create a new Pixel City world pack for <CITY_NAME> (<COUNTRY>, slug: `<city_slug>`) following `AGENTS.md` and every guide in `docs/agent/`.

Requirements:
1. Read `docs/agent/city-generation-playbook.md`, `docs/agent/world-pack-guide.md`, `docs/agent/coding-standards.md`, `docs/agent/dynamic-kits-guide.md`, and `docs/agent/ui-ux-guidelines.md` first.
2. Do NOT modify `engine/` or `index.html` (except bumping `worlds/manifest.js?v=...` when updating the catalog) unless promoting a genuinely city-agnostic kit primitive.
3. Build `worlds/<city_slug>/{map-config.js,sprites.js,backdrop.js,effects.js}` (or `split` `backdrop-pass1/2/3.js` for complex worlds) and register the city in `worlds/manifest.js` (`name: '<CITY_NAME>'`, `country: '<COUNTRY>'`) and `tests/world-layout.test.js`.
4. Choose the matching **Production Track** (`Track A: Dense Urban`, `Track B: Monumental Landmark`, or `Track C: Grand Nature`) and design **Hero-First** (lock the single most iconic real-world camera angle and hero silhouette FIRST; the bottom edge does not need to be a plaza). Zero cookie-cutter waterfront templates and zero motif cloning from other cities:
   - Sculpt authentic 3/4 craft & terrain (opt into `shader`/`actor`/`director`/`particle` via `manifest.js` wherever they elevate the scene).
   - Preserve intentional Negative Space where natural (Track C); never force tourist stalls, `15–25` signs, or `4–6` tree species where unnatural.
   - Include **6–16 authentic two-page landmark stories** (`6+` for Tracks B/C, `10–16` for Track A).
   - Apply **Living Scene Calibration**: match crowd density & motion to the place (naturalistic stationary hikers/sketchers/photographers/diners allowed alongside strolling crowds; no lifeless standing clones in empty plazas) and build Zero-GC path-accurate animations.
5. Follow Section 4.1. Run layout tests and `python tools/qa-city.py <city_slug> --review`. Obtain an independent, source-matched review with all eight criteria passing and at least 95/100 relative to Seoul. Rework any failure and repeat. Validate with `--check-review`.
6. Generate official showcase media into `assets/<city_slug>/` via `python tools/capture-media.py <city_slug> --only all+short` (PNG, 20s GIF, 25s 720p MP4, 9:16 Shorts MP4).
7. If selected for the README showcase, add the still and city name to the single-column gallery, keeping ten cities including Seoul and Busan. Run all Node tests and all-worlds smoke QA.
```
