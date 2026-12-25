<p align="center">
  <a href="assets/tokyo/pixel-city-tokyo-25s.mp4">
    <img src="assets/tokyo/pixel-city-tokyo.gif" alt="Tokyo, Japan — fireworks over Senso-ji, Tokyo Station, Tokyo Skytree and Tokyo Tower" width="100%">
  </a>
</p>

<h1 align="center">Pixel City</h1>

<p align="center">
  <strong>Explore thirty-four living pixel-art panoramas in your browser.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Canvas-1280%C3%97720%2016--Bit-df9a57?style=flat-square&labelColor=211914" alt="1280x720 16-Bit Canvas">
  <img src="https://img.shields.io/badge/Engine-Zero%20Dependencies-688044?style=flat-square&labelColor=211914" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Runtime-Vanilla%20JS-3f6a70?style=flat-square&labelColor=211914" alt="Vanilla JavaScript">
  <img src="https://img.shields.io/badge/Worlds-34%20Panoramas-b95343?style=flat-square&labelColor=211914" alt="34 panoramas">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-5b7a5e?style=flat-square&labelColor=211914" alt="MIT License"></a>
</p>

<p align="center">
  <a href="#featured-cities">Featured Cities</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#adding-a-new-city">Build a New City</a> ·
  <a href="#license">License</a>
</p>

---

## Overview

**Pixel City** renders 1280 × 720 living pixel-art panoramas procedurally on HTML5 Canvas—no image assets, frameworks, or build steps required. Explore each scene, follow animated vehicles and wildlife, and stop at landmarks to read their stories.

**[Tokyo After Dark](docs/tokyo/README.md)** brings several districts together in one night scene. Walk from the giant lantern at Kaminarimon to the brick arches of Tokyo Station, then join the crowd at Shibuya Crossing. Press **Z** to zoom and **E** to read one of 18 stories. [Full-size still](assets/tokyo/pixel-city-tokyo.png) · [25-second film](assets/tokyo/pixel-city-tokyo-25s.mp4) · [Vertical video](assets/tokyo/pixel-city-tokyo-short.mp4)

[Explore the 23 refreshed worlds](docs/plan/20261225-101143-world-refresh/00-index.md) or watch the earlier four-city showcases.

- Paris, London, Cairo and Singapore · [Video](assets/pixel-city-paris-london-cairo-singapore-4x.mp4) · [GIF](assets/pixel-city-paris-london-cairo-singapore-4x.gif)
- Venice, Jaipur, Göreme and Osaka · [Video](assets/pixel-city-venice-jaipur-goreme-osaka-4x.mp4) · [GIF](assets/pixel-city-venice-jaipur-goreme-osaka-4x.gif)

## Featured Cities

<p align="center">
  <img src="assets/seoul/pixel-city-seoul.png" alt="Seoul, South Korea" width="100%"><br>
  <strong>Seoul, South Korea</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/busan/pixel-city-busan.png" alt="Busan, South Korea" width="100%"><br>
  <strong>Busan, South Korea</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/venice/pixel-city-venice.png" alt="Venice, Italy" width="100%"><br>
  <strong>Venice, Italy</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/jaipur/pixel-city-jaipur.png" alt="Jaipur, India" width="100%"><br>
  <strong>Jaipur, India</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/goreme/pixel-city-goreme.png" alt="Göreme, Türkiye" width="100%"><br>
  <strong>Göreme, Türkiye</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/osaka/pixel-city-osaka.png" alt="Osaka, Japan" width="100%"><br>
  <strong>Osaka, Japan</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/paris/pixel-city-paris.png" alt="Paris, France" width="100%"><br>
  <strong>Paris, France</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/london/pixel-city-london.png" alt="London, United Kingdom" width="100%"><br>
  <strong>London, United Kingdom</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/cairo/pixel-city-cairo.png" alt="Cairo, Egypt" width="100%"><br>
  <strong>Cairo, Egypt</strong>
</p>

<p align="center">· &nbsp; · &nbsp; ·</p>

<p align="center">
  <img src="assets/singapore/pixel-city-singapore.png" alt="Singapore, Singapore" width="100%"><br>
  <strong>Singapore, Singapore</strong>
</p>

## Quick Start

Serve the repository root with Python 3.

```bash
python3 -m http.server 8080
```

Open [Pixel City](http://localhost:8080/) for Venice. Pick any of the 34 worlds in the selector or follow a direct link to [Tokyo](http://localhost:8080/?city=tokyo), [Paris](http://localhost:8080/?city=paris), [London](http://localhost:8080/?city=london), [Cairo](http://localhost:8080/?city=cairo) or [Singapore](http://localhost:8080/?city=singapore). To host the project, publish the repository root as a static site.

| Action | Controls |
| --- | --- |
| Change scenery | Choose a city in the top left or open `?city=<id>` |
| Walk or run | WASD or arrow keys, hold Shift to run |
| Read a story | Press E or Space when `!` appears, then press again to advance |
| Cycle zoom where supported | Z |
| Hide or restore the interface | H or HIDE / SHOW |
| Move on a touchscreen | Use the direction pad, RUN and ACT |

## Architecture

```mermaid
flowchart TD
  M["World manifest"] --> L["World loader"]
  L --> K["Optional shared kits"]
  L --> W["Selected world scripts"]
  K --> W
  W --> P["Walkable routes and prop footprints"]
  P --> A
  W --> A["Activate complete pack"]
  A --> B["Cached backdrop"]
  A --> S["Sprites and entities"]
  A --> E["Prepared effects"]
  B --> R["Canvas renderer"]
  S --> R
  E --> R
```

| Component | Responsibility |
| --- | --- |
| [Manifest](worlds/manifest.js) and [registry](engine/core.js) | Keep selector order and an index by city ID. The catalog contains titles, countries and versioned script paths. |
| [World loader](engine/world-loader.js) | Load scripts in order, share in-flight requests and activate only the latest selection. A failed download can be retried without re-executing scripts that already succeeded. |
| [World layout](engine/world-layout.js) | Expand foot positions into sprites, collision boxes and depth order. Build walking circuits and story triggers once. |
| [StreetKit](engine/kits/street-kit.js) | Draw reusable masonry, arches, awnings, foliage, paving and street furniture. Only packs that request these helpers load them. |
| [Craft](engine/kits/craft-kit.js) and [QuayKit](engine/kits/quay-kit.js) | Build walkable paths from waypoints, paint cached surfaces and lay out waterfront stairs and railings. The world defines the route and the architecture. |
| Optional dynamic & shader kits | [shader-kit](engine/kits/shader-kit.js), [actor-kit](engine/kits/actor-kit.js), [director-kit](engine/kits/director-kit.js) and [particle-kit](engine/kits/particle-kit.js) — opt-in via [manifest](worlds/manifest.js) dependencies for pixel-shader terrain, articulated actors, timelines/camera tracks and burst particles. |
| [Scene composer](engine/composer.js) | Build the cached backdrop in three passes. Region masks identify areas to exclude from procedural placement. |
| [Atlas](engine/world.js) and [entities](engine/entities.js) | Reuse character sheets, rebuild city sprites on entry and sort people and props by their feet. |
| [Renderer](engine/renderer.js) and [effects](engine/effects-kit.js) | Advance movement, camera, dialogue and animation through `Game.step(dt)`. The capture tools use the same step with a fixed timestep. |

See the [architecture guide](docs/agent/architecture.md) and [loader audit](docs/plan/20261213-215858-world-loading-and-two-cities/01-loader.md) for the lifecycle and the failure cases covered by tests.

## Developer Inspection Mode

Append `?dev=1` to the URL to unlock calibration and visual QA tools (isolated from the standard user UI):

| Option / Key | Function |
| :--- | :--- |
| `?city=<id>&dev=1` | Launch a city in developer inspection mode |
| `D` | Toggle `100px` grid, `RegionMask` polygons, `walkableZones`, `colliders` & `landmarks` (click to log `[x, y]`) |
| `1` / `2` / `3` / `0` | Inspect cumulative Pass 1, Pass 1–2, Pass 1–3, or full backdrop |
| `?dev=1&ref=<url>&refAlpha=0.35` | Overlay a reference image (`R` toggle, `[` / `]` opacity step) |

---

## Adding a New City

1. Choose a composition track and compare Seoul plus three other worlds using the [city playbook](docs/agent/city-generation-playbook.md). Create `worlds/<id>/` with `map-config.js`, `sprites.js`, `backdrop.js` and `effects.js`. Register the pack in its map config and attach the other hooks to the same object.
2. Add one entry in [worlds/manifest.js](worlds/manifest.js) using `standard` (single backdrop) or `split` (three passes). Choose `street` for layout and drawing, `craft` for paths or `[...street, ...quay]` for waterfront details, and opt into `shader`, `actor`, `director`, or `particle` only for specialized scenes (see [Dynamic & Shader Kits Guide](docs/agent/dynamic-kits-guide.md)).
3. Test the pack, inspect the generated frames, then capture its gallery media. The development tools require Node.js 18+, Python 3.10+, Pillow, Playwright with Chromium and FFmpeg with H.264 support.

```bash
python3 -m pip install pillow playwright
python3 -m playwright install chromium
node --test tests/world-layout.test.js
python3 tools/qa-city.py venice --review
# An independent reviewer fills review-template.json and saves docs/venice/review.json
python3 tools/qa-city.py venice --check-review
python3 tools/capture-media.py venice --only all+short
# After registering the world and checking the gallery
node --test tests/*.test.js
python3 -m unittest discover -s tests
python3 tools/qa-city.py --all-worlds-smoke
```

Set `PIXEL_CITY_CHROMIUM` to an existing Chromium executable to use it directly. Browser QA checks geometry, motion, repeated entry and rapid switching. The Node tests also trace connected routes from spawn and sample NPC circuits across every manifest world. The default media run writes a PNG, a 20-second GIF and a 25-second 720p MP4 under `assets/<id>/` (and `--only all+short` or `--only short` also generates a 25-second `1080×1920` 9:16 vertical Shorts MP4).

### Reference and review workflow

- **Scene review** — Choose the landmark, a route to it and one interaction before drawing. Compare the three passes and the live scene at two zoom levels. Assign a separate reviewer before exporting media.
- **Reference-Image Workflow**: Provide a reference image to guide composition and palette. Use `tools/qa-city.py --ref` to normalize it to `1280×720`, overlay an `80px` grid (`--prep-only`), and compare each round:

```bash
# Stage 0: normalize reference image & generate 80px coordinate grid
python tools/qa-city.py <city> --ref <reference_image_path> --prep-only

# Iterative QA: syntax, Zero-GC, walkability, motion, switch regression & ref comparison
python tools/qa-city.py <city> --ref <reference_image_path>
```

> New and changed worlds need independent review against Seoul, at least 95/100 and zero blocking defects. CI and media export check the record against the current world scripts. See the [review procedure](docs/agent/city-generation-playbook.md#41-independent-release-review).

### Authoring Guides

Follow the comprehensive guides in [`docs/agent/`](docs/agent/) to match the project's visual density and living-world standard:

- [City Generation Playbook (Quality Benchmark, Agent Adversarial Visual Review Loop & AI Prompt Template)](docs/agent/city-generation-playbook.md)
- [Reference-Image City Pipeline (Grid/Heatmap QA, Occlusion SOP & Optional Multi-Agent Roles)](docs/agent/reference-image-pipeline.md)
- [World Pack Authoring Guide (`MAP_CONFIG` Schema, Lifecycle Rules & Pre-Ship Checklist)](docs/agent/world-pack-guide.md)
- [Dynamic & Shader Kits Guide (Opt-In Decision Matrix, ShaderKit, ActorKit, DirectorKit & ParticleKit)](docs/agent/dynamic-kits-guide.md)
- [Architecture Guide](docs/agent/architecture.md)
- [Coding Standards](docs/agent/coding-standards.md)
- [UI / UX Guidelines](docs/agent/ui-ux-guidelines.md)
- [Documentation and release conventions](docs/agent/documentation-and-git.md)

---

## License

This project is open source and completely free to use, modify, and redistribute (including for commercial projects) under the [MIT License](LICENSE).
