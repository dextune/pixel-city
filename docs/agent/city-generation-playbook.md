# City Generation Playbook (Seoul-Benchmark Reference-to-City SOP)

This playbook is the mandatory standard operating protocol for all agents creating a new city in **Pixel City**. Its goal is to guarantee that every new city (e.g., London, Paris, Tokyo, New York, Venice, Rome) matches the **handcrafted 16-bit density, architectural authenticity, storytelling depth, and living-world energy** established by the flagship reference worlds—**Seoul** (`worlds/seoul/`, walkable overlook panorama) and **Napoli** (`worlds/napoli/`, coastal racing & custom simulation panorama).


> **Working from a Visual Reference Image?** Follow [reference-image-pipeline.md](./reference-image-pipeline.md) for `80px` coordinate grid preprocessing (`tools/qa-city.py --ref`), two-phase quantitative/visual QA, overhead occlusion rules, and optional multi-agent/subagent role division.

> **Core Rule — Never Ship a 1-Shot or Cookie-Cutter Render**:
> 1. **Zero Cookie-Cutter Templates (Hard Reject)**: **NEVER** clone another city's `map-config.js` / `backdrop.js` spatial template. Specifically, the repetitive **"horizontal river strip (`y=356..490`) + far-bank buildings + straight lower promenade + far-left corner shop + central pier (`x=584..676`) + twin flanking stalls (`x≈520/760`) + center circular medallion (`cx=630, cy=648`)"** pattern is **STRICTLY PROHIBITED** for new cities. Every city MUST invent its own unmistakable spatial geometry, horizon height, walkable-stage silhouette, and landmark arrangement—matching the genuine variety of `seoul` (elevated hillside overlook), `busan` (diagonal curved crescent bay), `napoli` (aerial coastal circuit), and `mexico-city` (grand landlocked colonial plaza & boulevard).
> 2. **Iterative Quality**: A city delivered after a single build pass—or with only 4–5 isolated landmarks surrounded by generic boxes and flat fill—**fails Visual QA**. Every city must meet the **Quantitative Density & Content Benchmark** below, progress through **Stage 0 → Pass 1 → Pass 2 → Pass 3 → Pass 4**, and complete **at least 3 autonomous visual render-inspect-refine rounds** using `tools/qa-city.py` before declaring completion.

---

## 1. The Seoul Quality Benchmark (Mandatory Density & Content Floor)

Before considering any new city "complete", verify it meets or exceeds these concrete **abstract density minimums** derived from `worlds/seoul/`:

> **Benchmark Density Only — Never Clone Content**: Seoul is strictly a **quantitative bar** for cell fullness, architectural craft, signage legibility, and live motion. **NEVER** copy Seoul's content motifs (central lookout tower, straight Han-style river, `"WELCOME TO <CITY>"` sky banner, hot-air balloon, airport runway, tennis/badminton court, festival flag stage, or generic blue/green buses) unless they genuinely belong to the target city. Fill every cell exclusively with **locally authentic** geography, buildings, transit, shops, flora, and everyday life.

| Dimension | Minimum Quality Floor | Flagship Seoul Reference (`worlds/seoul/`) |
| :--- | :--- | :--- |
| **Named Districts / Zones** | **8–12 distinct districts** tiling 100% of `1280×720` (zero unauthored empty voids) | 12 zones: Lotte World, Han River & Sebitseom, Yeouido, Seoul Station, Airport, DDP, Hanok Village, Expanded Myeong-dong, Namsan Summit, Namsan Park, Itaewon Festival, Haebangchon |
| **Custom Hand-Drawn Hero Landmarks** | **10–15 bespoke architectural routines** (not generic `ArchKit` boxes) | N Seoul Tower, Palgakjeong, Bongsudae, Lotte World Tower, Lotte World (Dome/Gyro Drop/Castle/Coaster/Viking), National Assembly, 63 Building, Sebitseom, Old + KTX Seoul Station, Airport Terminal + ATC, DDP, 6 Hanoks, Myeong-dong Cathedral, Central Mosque, Namsan Library, Shinheung Market |
| **Legible Real-World / Local Signage** | **15–25 crisp signs** via `PixelFont` / `ArchKit.MICRO_FONT` | `SEOUL`, `KTX`, `AIRPORT`, `DAISO`, `OLIVE YOUNG`, `KPOP`, `MART`, `MALL`, `CINE`, `HOTEL`, `BANK`, `CAFE`, `BAR`, `ITAEWON`, `MARKET`, `LIBRARY`, `24H`, `BAKE`, `LOCK`, `BUS` |
| **Living Storytelling Micro-Hubs** | **4+ everyday-life cultural hubs** (festivals, markets, parks, queues, leisure) | Itaewon Global Village Festival (12 country booths + world flags + stage), Shinheung Market, Myeong-dong street-food alley, Namsan Park (brook + footbridge + badminton court), Bus Stop queue (12 passengers), Hangang Floating Concert Deck |
| **Interactive Landmarks (`cfg.landmarks`)** | **10–16 reachable story triggers** (100% inside `walkableZones`, 0 inside `colliders`) | 14 interactive triggers with 2-page lore each |
| **Animated NPCs (`cfg.npcSpawns`)** | **45–75+ varied NPCs** (strollers, queues, photographers, buskers, seated groups; 0 collider overlaps) | 70+ NPCs across plaza, steps, bus stop, trails, and overlooks |
| **Concurrent Live Animation Layers** | **8–12 simultaneous animated systems** (`cfg.effects` + custom `effects.js`) | Blue & Green buses with station stops, bridge/riverfront traffic, 8+ crowd streams, 15+ watercraft, dual cable cars, live runway takeoff + cruising jet, Lotte World rides, rainbow fountain, fireworks + word fireworks, festival spotlights, flickering lamps |
| **Custom Art vs. Kit Ratio** | Kits for infill only; **bespoke pixel routines** for every hero monument, festival, market & transit hub | `backdrop.js` (~5,000 lines), `map-config.js` (~1,150 lines), `sprites.js` (~840 lines), `effects.js` (~460 lines) |

---

## 2. Stage 0 — Reference Anatomy & Full-Canvas District Grid Blueprint

Before writing any code, complete the 8-point blueprint below and lock it into `worlds/<city_slug>/map-config.js`.

### 2.1 Eight-Point City Specification
1. **Spatial Archetype & Anti-Duplication Lock (MANDATORY — Check Existing Gallery First)**:
   Before writing a single line of code, inspect the 4–6 most recently added city PNGs in `assets/` and pick a **completely different spatial archetype & geometry** that shares ZERO structural similarity with recent entries:
   - **A. Elevated Hillside / Overlook Terrace**: Elevated diagonal/terraced plaza looking down over cascading rooftops and a side valley or distant bay (`seoul`, `istanbul`)
   - **B. Converging Axial Boulevard & Formal Gardens**: One-point perspective avenue or tree-lined parterre leading straight into a colossal centered hero monument — **no horizontal river band** (`paris`)
   - **C. Urban Street Crossroads & Canyon**: Diagonal or multi-lane city avenue cutting right through the foreground/midground with live transit, crosswalks, theatre marquees, and side squares (`london`)
   - **D. Sweeping Curved Crescent Bay / Peninsula**: Diagonal S-curve coastline, grassy headland, or curved beach slicing obliquely from one corner to another — **never a flat horizontal water rectangle** (`busan`, `sydney`, `rio`)
   - **E. Uphill Historic Alley / Temple Steps**: Winding stepped stone lane framed on BOTH left and right by heritage facades, lanterns, trees, and hillside shrines rising toward a central spire (`kyoto`)
   - **F. Desert Plateau / Terraced Souk Courtyard**: Rolling dunes, cliff citadel, stepped sandstone bazaar terrace, and caravan trail (`cairo`)
   - **G. Botanical Park / Elevated Skywalk Garden**: Organic terraced lawns, lily ponds, glass conservatories, and elevated walkways surrounding hero towers (`singapore`)
   - **H. Grand Landlocked Civic Plaza & Avenue**: Wide cobblestone square fronted by a live multi-lane boulevard and monumental civic facades (`mexico-city`)
   - **I. Vertical Alpine Peak & Diagonal Viaduct**: Towering shader-sculpted mountain pinnacle rising over a multi-arch railway viaduct, terraced chalet street, and cliffside wildlife (`zermatt`)
   - **J. Polar-Night Village, Aurora & Frozen Pond**: Curved snow-bowl plaza under a shader-dithered aurora sky, diagonal latitude line, octagonal market terrace, frozen skating pond, and dedicated groomed sleigh-bus boulevard (`rovaniemi`)
   - **K. Cliffside Fortress, River Bridges & Formal Gardens**: Cliff-perched fortress and funicular overlooking guild shopfronts, diagonal river bridges, and foreshortened baroque gardens (`salzburg`)
   - **Banned Copy-Paste Motifs**: Do NOT reuse the exact `y=356..490` full-width horizontal river, `x=584..676` central pier, `x=-8..162` far-left corner shop, twin center stalls at `x≈520/760`, or `(630, 648)` circular mosaic medallion across cities. Vary horizon height (`y=120..260`), water placement (none, diagonal cove, corner bend, pond, or S-curve coast), and `walkableZones` shape (L-shaped, T-shaped, stepped terraces, diagonal boulevards, curved headlands, split plazas)!
2. **Vertical Y-Band Depth Partitioning (`1280×720`)**:
   - Assign exact Y ranges for Sky (`y0..y1`), Distant Mountains/Skyline (`y1..y2`), Waterway/Midground Districts (`y2..y3`), and Foreground Walkable Stage (`y3..720`).
   - Configure optional `cfg.perspective = { minY, maxY, minScale, maxScale }` for deep-perspective layouts.
3. **Full-Canvas Authentic District Composition (No Unauthored Voids, No Metric Hacking)**:
   - Plan cohesive, interconnected local districts across Horizon, Midground, and Foreground so the entire `1280×720` canvas reads as one believable 3D living world.
   - Even when a user prompt only names 3–4 headline motifs, autonomously design locally authentic neighborhoods, transit, riverbanks/embankments, shops, gardens, and street life—**never** leave bare geometric voids, and **never** sprinkle random colored blocks/dots to fake visual complexity.
4. **10–15 Signature Landmark Bounding Boxes**:
   - Define exact `(cx, cy, w, h)` footprints, custom silhouette features (spires, domes, glass roofs, Gothic arches, Ferris wheels, truss bridges, terminals), and exact signage strings.
5. **Key Light Direction & Mood-Harmonized 32–64 Color Palette**:
   - Lock one consistent directional key light (e.g., upper-left golden sunset, blue-hour twilight, crisp overcast London dusk, warm Parisian evening).
   - **Palette Harmonization Rule**: Harmonize every brand sign, rooftop, and distant skyscraper to the scene's ambient color temperature. Avoid raw unmuted `#ff0000` / `#00ff00` primaries that clash with golden-hour or twilight palettes; tint distant skylines with 5–7 gentle pastel/atmospheric tones (`ArchKit.drawDistantSkyline` `palettes`).
6. **Walkable Circulation (`walkableZones`) & Reachable Landmarks (`landmarks`)**:
   - Connect all foreground plazas, promenades, stairs, bridges, and viewing terraces seamlessly.
   - Verify mathematically that `spawn` and every `landmark` center lie inside `walkableZones` and outside all `colliders`.
7. **Local Flavor, Iconic Transit & Living Stories**:
   - Specify signature city transit (double-decker buses, black cabs, river clippers, metro entrances, trams, gondolas, cable cars, regional rail, airport jets), street furniture (telephone boxes, kiosks, bookstalls, lamp styles), `extraSkins`, and NPC `traits` (`photographer`, `busker`, `umbrella`, or custom traits).
8. **`RegionMask` Exclusion Polygons (`cfg.regions`)**:
   - Register all `water`, `road`, `plaza`, and `building` polygons upfront so `FoliageKit.scatterCluster` and `TerrainKit.scatterGroundDetails` never draw trees or boulders on streets, water, or roofs.

### 2.2 Concrete Multi-City District Grid Recipes (Target Density Examples)

Use these reference blueprints to calibrate content density when creating new cities:

| Band / Column | London (Thames Twilight Panorama) | Paris (Seine Golden-Hour Panorama) |
| :--- | :--- | :--- |
| **Horizon West** | Canary Wharf pastel towers + Heathrow approaching airliner | La Défense pastel towers + Arc de Triomphe + Montgolfière balloon |
| **Horizon Center** | St. Paul's Cathedral dome + The Shard (live media/beacon) + Gherkin & Walkie-Talkie | Sacré-Cœur Basilica & Montmartre windmill + distant Haussmann skyline |
| **Horizon East** | London Eye (slowly rotating cabins in `effects.js`) + Westminster & Big Ben clockface | Eiffel Tower (live hourly sparkling lights in `effects.js`) + Champ de Mars |
| **Waterfront / Mid** | River Thames + Tower Bridge (animated bascule lift / traffic) + Thames Clippers, ferries & sailboats | River Seine + Pont Alexandre III & Pont Neuf + Bateaux Mouches cruise boats + green Bouquiniste bookstalls |
| **Midground West** | Soho & Piccadilly Circus (curved billboards, `THEATRE`, `PUB`, `TEA`, red double-decker buses & black cabs) | Louvre Glass Pyramid & Cour Napoléon courtyard + museum queue |
| **Midground East** | Borough Market (arched iron roof, food stalls, `MARKET`, `BAKERY`, `COFFEE` crowds) | Notre-Dame Cathedral (twin towers, rose window) + Île de la Cité promenade |
| **Foreground Stage** | Walkable South Bank / Covent Garden Plaza (street buskers, red telephone boxes, Underground Roundel entrance, waiting bus queue, riverside benches & lamps) | Walkable Left Bank / Trocadéro & Rue Cler Plaza (Art Nouveau `METRO` entrance, outdoor bistro tables, `CAFE`/`PATISSERIE`/`BISTRO`, flower stalls, buskers, painters) |
| **Foreground Side Parks** | Hyde Park / St. James's Park (pond, ducks, wooden footbridge, tennis/lawn, diverse oaks/cypress/autumn foliage) | Luxembourg Gardens (octagonal Medici pond with toy sailboats, stone balustrade, clipped cypress & chestnut rows) |

---

## 3. Pixel City 16-Bit Art Direction Rules

1. **Strict Pixel Discipline (No Blur, Anti-Aliasing, or Canvas Gradients)**:
   - Keep `imageSmoothingEnabled = false` everywhere.
   - Never use `createLinearGradient`, `createRadialGradient`, `shadowBlur`, or CSS filters. Use **stepped color bands + Bayer dithering (`DrawUtils.drawDitherSeam`) + integer coordinates (`Math.round` / `Math.floor`)**.
2. **No Flat Boxes or Simplistic Blobs**:
   - Every building requires a **lit front facade + 3/4 shaded side face + detailed roof/coping + `1px` dark outline (`palette.outline`)**.
   - Never rely exclusively on `ArchKit.drawCommercialBuilding` for hero monuments. Write bespoke pixel drawing routines for iconic architecture (domes, trusses, Gothic spires, tiled roofs, glass domes, markets, festival stages, airports).
3. **Tree & Foliage Diversity Rule**:
   - Never fill a hillside or park with a single repetitive tree silhouette. Combine **4–6 distinct species** (`drawConifer`, `drawCypress`, `drawMapleTree`, `drawGinkgoTree`, `drawBroadleaf`, `drawPine`, `drawPalm`) in Y-sorted order with natural height and color variation.
4. **Crisp District Boundaries & Grounding**:
   - Separate adjacent terraced districts with `3–4px` stone retaining curbs, sidewalks, stairs, or tree buffers so rooftops never jam flush against an upper terrace.
   - Ground every prop, vehicle, building, tree, and character with subtle contact shadows or plinths.
5. **Walkable Stage Legibility & Active Moving Crowds**:
   - Keep `walkableZones` slightly calmer in value contrast than surrounding roofs/trees so `16×24` characters and `!` speech bubbles read instantaneously.
   - Keep aerial wires/cables subtle (`globalAlpha ~0.55–0.65`) when crossing over shop signage.
   - **Active Moving NPCs (Zero Static Statues)**: When using `WorldLayout.guests`, give walking routes to NPCs rather than leaving crowds frozen at `speed: 0`. Separate pedestrian walking routes from dedicated moving vehicle/sleigh/bus boulevards and confirm zero blocked segments with `node --test tests/world-layout.test.js`.
6. **Night & Twilight Value Contrast + Accurate Light Bounce**:
   - In night or twilight scenes (`rovaniemi`, `zermatt`), avoid painting ambient ground/snow daytime-bright. Deepen ground snow or plaza values so glowing golden windows, 4-ring stepped ground light pools, glowing lanterns, and white props pop with rich 16-bit contrast.
   - Align every ground light pool to exact landmark/lamp coordinates, and anchor `flickerLights` strictly onto real lanterns or interior windows—never let translucent squares float on shop awnings.
7. **Hero Wildlife & Vehicle Z-Order Isolation**:
   - Keep roaming `ActorKit` animals and vehicles strictly on clear lanes away from tall streetlamp globes, pillars, and props—verify across `motion_t0/t3/t6.png` that no creature or vehicle clips a lamp globe or pillar shaft.

---

## 4. 4-Stage Iterative Pipeline & Mandatory Multi-Round Zoomed QA

Structure every city backdrop with `SceneComposer.defineBackdrop('<city_slug>', (composer, cfg, kits) => { ... })`. Do not advance past a stage until its Critique Gate passes.

### Pass 1 (`layout-and-masks`) — Composition, Horizon, Roads, Waterways & `RegionMask`
- Sky bands, Bayer dither seams, clouds/celestial glow (`SkyWaterKit`)
- Distant mountains/horizon, water bodies, embankments (`SkyWaterKit`, `TerrainKit`)
- Terrain hills, arterial road network (`TerrainKit.drawRoadPath`), plaza base polygons, retaining wall masses
- Full `RegionMask` registration (`cfg.regions` + dynamic `mask.addPoly`/`mask.addRect`)
- **Gate 1**: Verify at `?city=<id>&dev=1&maxPass=1` with `D` overlay that sky/water/ground proportions match the blueprint, `spawn` and all `walkableZones` connect cleanly, and cyan `RegionMask` covers every road, waterway, plaza, and major building footprint.

### Pass 2 (`structures-and-foliage`) — Hero Landmarks, Districts, Foliage & `sprites.js`
- Bespoke hand-drawn pixel routines for all **10–15 signature landmarks**
- Multi-tone distant skyline (`ArchKit.drawDistantSkyline` with `palettes`), bridges, commercial/residential districts, markets, parks, and cultural hubs
- Y-sorted multi-species tree clusters filtered through `RegionMask` (`FoliageKit`)
- Y-sorted foreground props in `worlds/<city>/sprites.js` (`SpriteAtlas.props` / `worldSprites`)
- **Gate 2**: Verify at `?city=<id>&dev=1&maxPass=2` that there are **0** trees/props intruding on roads, water, or roofs, all hero buildings show rich architectural silhouettes and 3/4 depth, and `foregroundProps` `yBase` matches `colliders`.

### Pass 3 (`micro-details-and-fixtures` + Mandatory Pass 3-2 / 3-3 Refinement Rounds)
- Isometric/cobble plaza paving (`TerrainKit.drawPavedPlaza`), pebbles, wildflowers, and stone curbs (`TerrainKit.scatterGroundDetails`)
- **15–25 crisp real-world/local signs** (`PixelFont` / `ArchKit.MICRO_FONT`), striped awnings, street stalls (`ArchKit.drawStreetStall`), festival garlands, string lights, fountains, benches (`ArchKit.drawBench`), lamps (`ArchKit.drawStreetlampPost`), water reflections (`SkyWaterKit.drawWaterReflection`)
- **Dead Zone & Seam Audit (Pass 3-2 / 3-3)**: Inspect every single grid cell from Stage 0. Eliminate every sparse corner, tight rooftop seam, stray lamp, or flat grass void by adding curated micro-stories (planters, stalls, park courts, fountains, diverse trees, signage).
- **Gate 3**: Verify at `?city=<id>&dev=1&maxPass=3` that all 8–12 districts feel densely inhabited, cohesive in color saturation, and rich in city-specific identity.

### Pass 4 (`living-world-and-zoomed-qa`) — Live Effects, NPCs & Mandatory Zoomed Browser QA
- Configure **8–12 concurrent live animation layers** in `cfg.effects` (`EffectsKit`) + bespoke kinetic city landmarks in `worlds/<city>/effects.js` (Strict Zero-GC — zero `rgba()` string concatenation, zero per-frame object/array/closure allocations)
- Populate **45–75+ NPCs** with queues, strolling loops, photographers, buskers, and local `extraSkins`
- Register the city in `worlds/manifest.js` with versioned script URLs (`?v=1.0.0`)
- **Runtime & Snapshot Generator (`tools/qa-city.py`)**:
  Run `python tools/qa-city.py <city_slug>` at every iteration. Note that `qa-city.py` verifies **only** deterministic runtime mechanics (`node --check`, Zero-GC & lifecycle hygiene across `effects.js` and `backdrop*.js`, `CollisionSystem` walkability/landmarks, multi-city switch regression) and generates **8 inspection PNGs** (`full.png`, `quad_nw/ne/sw/se.png` at 2× nearest-neighbor zoom, and `motion_t0/t3/t6.png`). **Programmatic scripts cannot judge art, spatial physics, perspective, or craft—passing `qa-city.py` NEVER means the city is visually approved.**

### 4.1 Mandatory Agent Adversarial Visual Review Loop (Iterate Until Zero Defects)

> **Never ship based on automated script output, and never patch weak art by sprinkling noise/dots.** After every render, the agent (and strongly recommended: an independent read-only **Adversarial Critic subagent** viewing the PNGs with fresh eyes and zero author bias) MUST open **all 8 screenshots** (`full.png`, `quad_nw/ne/sw/se.png`, `motion_t0/t3/t6.png`) and attack the image ruthlessly.
>
> **Loop Contract**: `Render (qa-city.py) → Read All 8 PNGs → Write Explicit Adversarial Defect List → Rewrite Underlying Routines/Geometry → Re-Render & Re-Inspect`. Repeat as many rounds as necessary until **every single criterion in Section 4.2 passes with zero excuses**.

### 4.2 Ultra-Strict 8-Point Adversarial Rejection Rubric (ANY 1 Violation = HARD FAIL)

If an honest adversarial review finds **even one** of the following flaws in `full.png`, `quad_*.png`, or `motion_t*.png`, the render **FAILS immediately** and the responsible code must be redesigned and re-rendered:

1. **Physical Grounding & Geography Breaks (Immediate Fail)**:
   - Any building, palace, tower, or tree sitting on water instead of a solid landmass / stone quay embankment.
   - Any road, track, or bridge deck floating without supporting embankments, retaining walls, or properly aligned piers.
   - Any staircase, ramp, or gate leading directly into open water, a sheer drop, or a dead wall/road barrier.
2. **Dynamic Lane & Motion Misalignment (Immediate Fail)**:
   - Any `crowdStreams` or pedestrians walking horizontally off an angled bridge onto open water or mid-air across `motion_t0/t3/t6.png`.
   - Any boat clipping onto land/buildings, or any train/bus/carriage/skier straying outside its track, road lane, or slope.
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
8. **Sparsity, Cookie-Cutter Templates, or Content Cloning (Immediate Fail)**:
   - Large empty slabs/voids, reuse of the banned horizontal-river waterfront template, or transplanting Seoul/other-city motifs into unrelated cities. Richness must come 100% from locally authentic geography, architecture, transit, and street life.

### 4.3 Official Showcase Media Generation (`tools/capture-media.py`)

Once the **8-Point Adversarial Visual Review** passes with **0 must-fix defects** and `node --test tests/*.test.js` passes 100%, generate the city's official media bundle inside `assets/<city_slug>/` with one command:

```bash
python tools/capture-media.py <city_slug> --only all+short
```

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

When instructing an AI agent in a fresh session to create a new city matching Seoul and Napoli quality, use the prompt below:

```text
Create a new Pixel City world pack for <CITY_NAME> (<COUNTRY>, slug: `<city_slug>`) following `AGENTS.md` and every guide in `docs/agent/`.

Requirements:
1. Read `docs/agent/city-generation-playbook.md`, `docs/agent/world-pack-guide.md`, `docs/agent/coding-standards.md`, `docs/agent/dynamic-kits-guide.md`, and `docs/agent/ui-ux-guidelines.md` first.
2. Do NOT modify `engine/` or `index.html` (except bumping `worlds/manifest.js?v=...` when updating the catalog) unless promoting a genuinely city-agnostic kit primitive.
3. Build `worlds/<city_slug>/{map-config.js,sprites.js,backdrop.js,effects.js}` (or `split` `backdrop-pass1/2/3.js` for complex worlds) and register the city in `worlds/manifest.js` (`name: '<CITY_NAME>'`, `country: '<COUNTRY>'`) and `tests/world-layout.test.js`.
4. Build a richly inhabited, 100% locally authentic world (ZERO horizontal-waterfront template reuse and ZERO cloning of Seoul's or any other city's motifs): 10–15 bespoke 3/4-depth hero landmarks, varied non-repetitive street architecture, foreshortened ground perspective, organic district transitions, 50–75+ **actively moving** NPCs (no static statue crowds), and 8–12 path-accurate Zero-GC live animation systems. Opt into `shader`/`actor`/`director`/`particle` via `manifest.js` only where warranted.
5. Run `node --test tests/*.test.js` (confirming 100% pass across loader, opt-in kits, flood-connected stories, and pixel-level NPC route clearance) and execute the **Mandatory Agent Adversarial Visual Review Loop**:
   - Run `python tools/qa-city.py <city_slug>` to verify runtime mechanics, static hygiene, and switch regression, emitting `full.png`, `quad_nw/ne/sw/se.png` (2× zoom), and `motion_t0/t3/t6.png`.
   - Directly inspect all 8 PNGs (and ideally spawn an independent read-only Adversarial Critic subagent) against all **8 Adversarial Rejection Criteria** in Section 4.2 (physical grounding, water/land embankments, lane-locked motion & wildlife Z-order, 3/4 ground foreshortening, organic district seams, sculpted 16-bit craft vs. flat primitives, varied street facades, prop readability).
   - Rewrite any failing routine/geometry (never sprinkle noise dots to fake detail), re-render, and re-audit until **0 adversarial defects remain**.
6. Generate official showcase media into `assets/<city_slug>/` via `python tools/capture-media.py <city_slug> --only all+short` (PNG, 20s GIF, 25s 720p MP4, 9:16 Shorts MP4).
7. Add a concise 1-line highlight (if featured) and a still PNG card linking to its GIF, 25s video, and 9:16 Shorts MP4 in the 2-column gallery in `README.md`.
```
