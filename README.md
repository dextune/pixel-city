<p align="center">
  <img src="assets/kilimanjaro/pixel-city-kilimanjaro.gif" alt="Pixel City — Kilimanjaro, Tanzania (Snow-Capped Kibo Massif, Golden Acacia Savanna &amp; Watering Hole) Live 16-Bit Pixel Panorama" width="100%">
</p>

<h1 align="center">Pixel City</h1>

<p align="center">
  <strong>Explore twenty-nine living pixel-art panoramas in your browser.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Canvas-1280%C3%97720%2016--Bit-df9a57?style=flat-square&labelColor=211914" alt="1280x720 16-Bit Canvas">
  <img src="https://img.shields.io/badge/Engine-Zero%20Dependencies-688044?style=flat-square&labelColor=211914" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Runtime-Vanilla%20JS-3f6a70?style=flat-square&labelColor=211914" alt="Vanilla JavaScript">
  <img src="https://img.shields.io/badge/Worlds-29%20Panoramas-b95343?style=flat-square&labelColor=211914" alt="29 panoramas">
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

The engine now includes deterministic integer raster primitives, an endian-safe RGBA raster buffer, optional compiled `RegionMask` lookups, and explicit prepared-effect disposal during world switches. These paths are covered by the Node test suite and remain compatible with the existing standard and split world packs.

## Featured Cities

Each recent city includes 8–14 two-page stories and a 9:16 vertical Shorts MP4:

- **Kilimanjaro, Tanzania** — Snow-capped **Kibo** (5,895 m) and jagged **Mawenzi** rising over a golden acacia savanna, reflected in a watering hole where a wading bull elephant sprays morning mist while **Masai giraffes** browse, gliding eagles and cranes orbit, and travelers stroll the timber **KIBO 5895M** overlook deck and red-earth trail.
- **Angkor Wat, Cambodia** — Five-lotus **Khmer** sanctuary silhouetted at dawn along the central **Naga causeway** through the Western Gopura, mirrored across the lotus moat alongside strangler-fig **Ta Prohm** ruins, drifting incense smoke, egrets, and a gliding wooden skiff.
- **Santorini, Greece** — Stepped **Oia** cliffside town of whitewashed Cycladic domes, bell towers, bougainvillea alleys, and a rotating cliffside windmill above the glowing **Aegean caldera** sunset, complete with bobbing sailboats, festoon lamps, and a cobblestone donkey path.
- **Petra, Jordan** — Towering rose-red sandstone walls of **the Siq** canyon opening onto the rock-cut classical facade of **Al-Khazneh (The Treasury)**, framed by Nabataean lanterns, caravan camels, drifting desert dust, and explorers crossing the shaded gorge floor.
- **Mont-Saint-Michel, France** — Monumental twilight tidal island crowned by the Gothic Abbey, *La Merveille* flying buttresses, and golden **Archangel Michael** spire reflected in a Bayer-dithered mirror bay, linked by the curved **Pont-Passerelle** causeway, horse-drawn *Maringote* carriage, tidal sandbar painter's overlook, grazing *pré-salé* sheep, and soaring Atlantic gulls.
- **Machu Picchu, Peru** — Iconic postcard citadel framed beneath towering **Huayna Picchu**, sweeping 11-tier emerald *Andenes* terraces, **Intihuatana** sanctuary, sunlit **Sacred Plaza** & **Temple of the Three Windows**, mossy granite foreground boulders, grazing llamas, soaring **Andean condor**, and 60 strolling visitors.
- **Rovaniemi, Finland** — Santa Claus Village under the Aurora Borealis with the Arctic Circle 66°32'N line, frozen skating pond, Ounasvaara ski jump, 72 strolling villagers, and a long passenger **Santa Sleigh-Bus**.
- **Zermatt, Switzerland** — Vertical Matterhorn panorama with alpenglow loop, Gornergrat railway viaduct, ski piste, cable cars, and a leaping Alpine ibex.
- **Salzburg, Austria** — Hohensalzburg Fortress, Cathedral twin domes, Getreidegasse shopfronts, the Salzach River with Obus trolleybuses, and Mirabell Gardens.
- **Paris · London · Cairo · Singapore** — Distinct city layouts spanning the Eiffel Tower, Thames & Tower Bridge, Giza Pyramids, and Gardens by the Bay ([4-City Showcase MP4](assets/pixel-city-paris-london-cairo-singapore-4x.mp4)).

<table>
  <tr>
    <td align="center" width="50%">
      <a href="assets/kilimanjaro/pixel-city-kilimanjaro.gif">
        <img src="assets/kilimanjaro/pixel-city-kilimanjaro.png" alt="Pixel City — Kilimanjaro, Tanzania" width="100%">
      </a><br>
      <strong>Kilimanjaro, Tanzania</strong><br>
      <a href="assets/kilimanjaro/pixel-city-kilimanjaro.gif">Animated GIF</a> · <a href="assets/kilimanjaro/pixel-city-kilimanjaro-25s.mp4">25s 720p Video</a> · <a href="assets/kilimanjaro/pixel-city-kilimanjaro-short.mp4">9:16 Shorts MP4</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/angkor-wat/pixel-city-angkor-wat.gif">
        <img src="assets/angkor-wat/pixel-city-angkor-wat.png" alt="Pixel City — Angkor Wat, Cambodia" width="100%">
      </a><br>
      <strong>Angkor Wat, Cambodia</strong><br>
      <a href="assets/angkor-wat/pixel-city-angkor-wat.gif">Animated GIF</a> · <a href="assets/angkor-wat/pixel-city-angkor-wat-25s.mp4">25s 720p Video</a> · <a href="assets/angkor-wat/pixel-city-angkor-wat-short.mp4">9:16 Shorts MP4</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/santorini/pixel-city-santorini.gif">
        <img src="assets/santorini/pixel-city-santorini.png" alt="Pixel City — Santorini, Greece" width="100%">
      </a><br>
      <strong>Santorini, Greece</strong><br>
      <a href="assets/santorini/pixel-city-santorini.gif">Animated GIF</a> · <a href="assets/santorini/pixel-city-santorini-25s.mp4">25s 720p Video</a> · <a href="assets/santorini/pixel-city-santorini-short.mp4">9:16 Shorts MP4</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/petra/pixel-city-petra.gif">
        <img src="assets/petra/pixel-city-petra.png" alt="Pixel City — Petra, Jordan" width="100%">
      </a><br>
      <strong>Petra, Jordan</strong><br>
      <a href="assets/petra/pixel-city-petra.gif">Animated GIF</a> · <a href="assets/petra/pixel-city-petra-25s.mp4">25s 720p Video</a> · <a href="assets/petra/pixel-city-petra-short.mp4">9:16 Shorts MP4</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/mont-saint-michel/pixel-city-mont-saint-michel.gif">
        <img src="assets/mont-saint-michel/pixel-city-mont-saint-michel.png" alt="Pixel City — Mont-Saint-Michel, France" width="100%">
      </a><br>
      <strong>Mont-Saint-Michel, France</strong><br>
      <a href="assets/mont-saint-michel/pixel-city-mont-saint-michel.gif">Animated GIF</a> · <a href="assets/mont-saint-michel/pixel-city-mont-saint-michel-25s.mp4">25s 720p Video</a> · <a href="assets/mont-saint-michel/pixel-city-mont-saint-michel-short.mp4">9:16 Shorts MP4</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/machu-picchu/pixel-city-machu-picchu.gif">
        <img src="assets/machu-picchu/pixel-city-machu-picchu.png" alt="Pixel City — Machu Picchu, Peru" width="100%">
      </a><br>
      <strong>Machu Picchu, Peru</strong><br>
      <a href="assets/machu-picchu/pixel-city-machu-picchu.gif">Animated GIF</a> · <a href="assets/machu-picchu/pixel-city-machu-picchu-25s.mp4">25s 720p Video</a> · <a href="assets/machu-picchu/pixel-city-machu-picchu-short.mp4">9:16 Shorts MP4</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/rovaniemi/pixel-city-rovaniemi.gif">
        <img src="assets/rovaniemi/pixel-city-rovaniemi.png" alt="Pixel City — Rovaniemi, Finland (Santa Claus Village)" width="100%">
      </a><br>
      <strong>Rovaniemi, Finland</strong><br>
      <a href="assets/rovaniemi/pixel-city-rovaniemi.gif">Animated GIF</a> · <a href="assets/rovaniemi/pixel-city-rovaniemi-25s.mp4">25s 720p Video</a> · <a href="assets/rovaniemi/pixel-city-rovaniemi-short.mp4">9:16 Shorts MP4</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/zermatt/pixel-city-zermatt.gif">
        <img src="assets/zermatt/pixel-city-zermatt.png" alt="Pixel City — Zermatt, Switzerland (Matterhorn)" width="100%">
      </a><br>
      <strong>Zermatt, Switzerland</strong><br>
      <a href="assets/zermatt/pixel-city-zermatt.gif">Animated GIF</a> · <a href="assets/zermatt/pixel-city-zermatt-25s.mp4">25s 720p Video</a> · <a href="assets/zermatt/pixel-city-zermatt-short.mp4">9:16 Shorts MP4</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/salzburg/pixel-city-salzburg.gif">
        <img src="assets/salzburg/pixel-city-salzburg.png" alt="Pixel City — Salzburg, Austria" width="100%">
      </a><br>
      <strong>Salzburg, Austria</strong><br>
      <a href="assets/salzburg/pixel-city-salzburg.gif">Animated GIF</a> · <a href="assets/salzburg/pixel-city-salzburg-25s.mp4">25s 720p Video</a> · <a href="assets/salzburg/pixel-city-salzburg-short.mp4">9:16 Shorts MP4</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/paris/pixel-city-paris.gif">
        <img src="assets/paris/pixel-city-paris.png" alt="Pixel City — Paris, France" width="100%">
      </a><br>
      <strong>Paris, France</strong><br>
      <a href="assets/paris/pixel-city-paris.gif">Animated GIF</a> · <a href="assets/paris/pixel-city-paris-25s.mp4">25s 720p Video</a> · <a href="assets/paris/pixel-city-paris-short.mp4">9:16 Shorts MP4</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/london/pixel-city-london.gif">
        <img src="assets/london/pixel-city-london.png" alt="Pixel City — London, United Kingdom" width="100%">
      </a><br>
      <strong>London, United Kingdom</strong><br>
      <a href="assets/london/pixel-city-london.gif">Animated GIF</a> · <a href="assets/london/pixel-city-london-25s.mp4">25s 720p Video</a> · <a href="assets/london/pixel-city-london-short.mp4">9:16 Shorts MP4</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/cairo/pixel-city-cairo.gif">
        <img src="assets/cairo/pixel-city-cairo.png" alt="Pixel City — Cairo, Egypt" width="100%">
      </a><br>
      <strong>Cairo, Egypt</strong><br>
      <a href="assets/cairo/pixel-city-cairo.gif">Animated GIF</a> · <a href="assets/cairo/pixel-city-cairo-25s.mp4">25s 720p Video</a> · <a href="assets/cairo/pixel-city-cairo-short.mp4">9:16 Shorts MP4</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/singapore/pixel-city-singapore.gif">
        <img src="assets/singapore/pixel-city-singapore.png" alt="Pixel City — Singapore" width="100%">
      </a><br>
      <strong>Singapore</strong><br>
      <a href="assets/singapore/pixel-city-singapore.gif">Animated GIF</a> · <a href="assets/singapore/pixel-city-singapore-25s.mp4">25s 720p Video</a> · <a href="assets/singapore/pixel-city-singapore-short.mp4">9:16 Shorts MP4</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/kyoto/pixel-city-kyoto.gif">
        <img src="assets/kyoto/pixel-city-kyoto.png" alt="Pixel City — Kyoto, Japan" width="100%">
      </a><br>
      <strong>Kyoto, Japan</strong><br>
      <a href="assets/kyoto/pixel-city-kyoto.gif">Animated GIF</a> · <a href="assets/kyoto/pixel-city-kyoto-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/sydney/pixel-city-sydney.gif">
        <img src="assets/sydney/pixel-city-sydney.png" alt="Pixel City — Sydney, Australia" width="100%">
      </a><br>
      <strong>Sydney, Australia</strong><br>
      <a href="assets/sydney/pixel-city-sydney.gif">Animated GIF</a> · <a href="assets/sydney/pixel-city-sydney-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/istanbul/pixel-city-istanbul.gif">
        <img src="assets/istanbul/pixel-city-istanbul.png" alt="Pixel City — Istanbul, Turkey" width="100%">
      </a><br>
      <strong>Istanbul, Turkey</strong><br>
      <a href="assets/istanbul/pixel-city-istanbul.gif">Animated GIF</a> · <a href="assets/istanbul/pixel-city-istanbul-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/rio/pixel-city-rio.gif">
        <img src="assets/rio/pixel-city-rio.png" alt="Pixel City — Rio de Janeiro, Brazil" width="100%">
      </a><br>
      <strong>Rio de Janeiro, Brazil</strong><br>
      <a href="assets/rio/pixel-city-rio.gif">Animated GIF</a> · <a href="assets/rio/pixel-city-rio-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/berlin/pixel-city-berlin.gif">
        <img src="assets/berlin/pixel-city-berlin.png" alt="Pixel City — Berlin, Germany" width="100%">
      </a><br>
      <strong>Berlin, Germany</strong><br>
      <a href="assets/berlin/pixel-city-berlin.gif">Animated GIF</a> · <a href="assets/berlin/pixel-city-berlin-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/ho-chi-minh/pixel-city-ho-chi-minh.gif">
        <img src="assets/ho-chi-minh/pixel-city-ho-chi-minh.png" alt="Pixel City — Ho Chi Minh City, Vietnam" width="100%">
      </a><br>
      <strong>Ho Chi Minh City, Vietnam</strong><br>
      <a href="assets/ho-chi-minh/pixel-city-ho-chi-minh.gif">Animated GIF</a> · <a href="assets/ho-chi-minh/pixel-city-ho-chi-minh-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/shanghai/pixel-city-shanghai.gif">
        <img src="assets/shanghai/pixel-city-shanghai.png" alt="Pixel City — Shanghai, China" width="100%">
      </a><br>
      <strong>Shanghai, China</strong><br>
      <a href="assets/shanghai/pixel-city-shanghai.gif">Animated GIF</a> · <a href="assets/shanghai/pixel-city-shanghai-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/new-york/pixel-city-new-york.gif">
        <img src="assets/new-york/pixel-city-new-york.png" alt="Pixel City — New York, USA" width="100%">
      </a><br>
      <strong>New York, USA</strong><br>
      <a href="assets/new-york/pixel-city-new-york.gif">Animated GIF</a> · <a href="assets/new-york/pixel-city-new-york-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/mexico-city/pixel-city-mexico-city.gif">
        <img src="assets/mexico-city/pixel-city-mexico-city.png" alt="Pixel City — Mexico City, Mexico" width="100%">
      </a><br>
      <strong>Mexico City, Mexico</strong><br>
      <a href="assets/mexico-city/pixel-city-mexico-city.gif">Animated GIF</a> · <a href="assets/mexico-city/pixel-city-mexico-city-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/ibiza/pixel-city-ibiza.gif">
        <img src="assets/ibiza/pixel-city-ibiza.png" alt="Pixel City — Ibiza, Spain" width="100%">
      </a><br>
      <strong>Ibiza, Spain</strong><br>
      <a href="assets/ibiza/pixel-city-ibiza.gif">Animated GIF</a> · <a href="assets/ibiza/pixel-city-ibiza-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/busan/pixel-city-busan.gif">
        <img src="assets/busan/pixel-city-busan.png" alt="Pixel City — Busan, South Korea" width="100%">
      </a><br>
      <strong>Busan, South Korea</strong><br>
      <a href="assets/busan/pixel-city-busan.gif">Animated GIF</a> · <a href="assets/busan/pixel-city-busan-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/seoul/pixel-city-seoul.gif">
        <img src="assets/seoul/pixel-city-seoul.png" alt="Pixel City — Seoul, South Korea" width="100%">
      </a><br>
      <strong>Seoul, South Korea</strong><br>
      <a href="assets/seoul/pixel-city-seoul.gif">Animated GIF</a> · <a href="assets/seoul/pixel-city-seoul-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/napoli/pixel-city-napoli.gif">
        <img src="assets/napoli/pixel-city-napoli.png" alt="Pixel City — Napoli, Italy" width="100%">
      </a><br>
      <strong>Napoli, Italy</strong><br>
      <a href="assets/napoli/pixel-city-napoli.gif">Animated GIF</a> · <a href="assets/napoli/pixel-city-napoli-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/bang-bao/pixel-city-bang-bao.gif">
        <img src="assets/bang-bao/pixel-city-bang-bao.png" alt="Pixel City — Bang Bao, Koh Chang, Thailand" width="100%">
      </a><br>
      <strong>Bang Bao, Koh Chang, Thailand</strong><br>
      <a href="assets/bang-bao/pixel-city-bang-bao.gif">Animated GIF</a> · <a href="assets/bang-bao/pixel-city-bang-bao-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/preikestolen/pixel-city-preikestolen.gif">
        <img src="assets/preikestolen/pixel-city-preikestolen.png" alt="Pixel City — Preikestolen, Norway" width="100%">
      </a><br>
      <strong>Preikestolen, Norway</strong><br>
      <a href="assets/preikestolen/pixel-city-preikestolen.gif">Animated GIF</a> · <a href="assets/preikestolen/pixel-city-preikestolen-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <a href="assets/niagara/pixel-city-niagara.gif">
        <img src="assets/niagara/pixel-city-niagara.png" alt="Pixel City — Niagara Falls, Canada / USA" width="50%">
      </a><br>
      <strong>Niagara Falls, Canada / USA</strong><br>
      <a href="assets/niagara/pixel-city-niagara.gif">Animated GIF</a> · <a href="assets/niagara/pixel-city-niagara-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
</table>

---

## Quick Start

Serve the repository root with Python 3.

```bash
python3 -m http.server 8080
```

Open [Pixel City](http://localhost:8080/) for Kilimanjaro, or jump directly to [Angkor Wat](http://localhost:8080/?city=angkor-wat), [Santorini](http://localhost:8080/?city=santorini), [Petra](http://localhost:8080/?city=petra), [Mont-Saint-Michel](http://localhost:8080/?city=mont-saint-michel), [Machu Picchu](http://localhost:8080/?city=machu-picchu), [Rovaniemi](http://localhost:8080/?city=rovaniemi), [Zermatt](http://localhost:8080/?city=zermatt), or [Salzburg](http://localhost:8080/?city=salzburg). To host the project, publish this directory as a static site.

| Action | Controls |
| --- | --- |
| Change scenery | Choose a city in the top left or open `?city=<id>` |
| Walk or run | WASD or arrow keys, hold Shift to run |
| Read a story | Press E or Space when `!` appears, then press again to advance |
| Hide or restore the interface | H or HIDE / SHOW |
| Move on a touchscreen | Use the direction pad, RUN and ACT |

## Architecture

```mermaid
flowchart TD
  M["World manifest"] --> L["World loader"]
  L --> K["Optional shared kits"]
  L --> W["Selected world scripts"]
  K --> W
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

1. Create `worlds/<id>/` with `map-config.js`, `sprites.js`, `backdrop.js` and `effects.js`. Register the pack in its map config and attach the other hooks to the same object.
2. Add one entry in [worlds/manifest.js](worlds/manifest.js) using `standard` (single backdrop) or `split` (three passes). Add `street` for shared layout/drawing helpers, and opt into `shader`, `actor`, `director`, or `particle` only for specialized scenes (see [Dynamic & Shader Kits Guide](docs/agent/dynamic-kits-guide.md)).
3. Test the pack, inspect the generated frames, then capture its gallery media. The development tools require Node.js 18+, Python 3.10+, Pillow, Playwright with Chromium and FFmpeg with H.264 support.

```bash
node --test tests/*.test.js
python tools/qa-city.py seoul --static-only                 # Syntax and static hygiene without Chromium
python3 -m pip install pillow playwright
python3 -m playwright install chromium
python3 tools/qa-city.py paris
python3 tools/capture-media.py paris --only all+short
```

Set `PIXEL_CITY_CHROMIUM` to an existing Chromium executable to use it directly. Browser QA checks geometry, motion, repeated entry and rapid switching. The Node tests also trace connected routes from spawn and sample NPC circuits across all street-kit worlds. Each media run writes a PNG, a 20-second GIF and a 25-second 720p MP4 under `assets/<id>/` (and `--only all+short` or `--only short` also generates a 25-second `1080×1920` 9:16 vertical Shorts MP4).

### Recommended AI Workflow

- **Recommended Model**: **Gemini 4 Neon** works best for multi-pass HTML5 Canvas synthesis and iterative visual QA across 1280×720 scenes.
- **Reference-Image Workflow**: Provide a reference image to guide composition and palette. Use `tools/qa-city.py --ref` to normalize it to `1280×720`, overlay an `80px` grid (`--prep-only`), and compare each round:

```bash
# Stage 0: normalize reference image & generate 80px coordinate grid
python tools/qa-city.py <city> --ref <reference_image_path> --prep-only

# Iterative QA: syntax, Zero-GC, walkability, motion, switch regression & ref comparison
python tools/qa-city.py <city> --ref <reference_image_path>
```

> The pipeline runs seamlessly with a single agent by default and also includes an optional multi-agent / subagent role-division guide when parallel execution is requested.

### Authoring Guides

Follow the comprehensive guides in [`docs/agent/`](docs/agent/) to match the project's visual density and living-world standard:

- [City Generation Playbook (Quality Benchmark, Agent Adversarial Visual Review Loop & AI Prompt Template)](docs/agent/city-generation-playbook.md)
- [Reference-Image City Pipeline (Grid/Heatmap QA, Occlusion SOP & Optional Multi-Agent Roles)](docs/agent/reference-image-pipeline.md)
- [World Pack Authoring Guide (`MAP_CONFIG` Schema, Lifecycle Rules & Pre-Ship Checklist)](docs/agent/world-pack-guide.md)
- [Dynamic & Shader Kits Guide (Opt-In Decision Matrix, ShaderKit, ActorKit, DirectorKit & ParticleKit)](docs/agent/dynamic-kits-guide.md)
- [Architecture Guide](docs/agent/architecture.md)
- [Coding Standards](docs/agent/coding-standards.md)
- [UI / UX Guidelines](docs/agent/ui-ux-guidelines.md)

---

## License

This project is open source and completely free to use, modify, and redistribute (including for commercial projects) under the [MIT License](LICENSE).
