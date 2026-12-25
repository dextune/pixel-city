# Dynamic & Shader Kits Guide (Opt-In Extension Kits)

`Pixel City` keeps its core runtime lean by isolating specialized rendering and animation tools into **4 opt-in extension kits** under `engine/kits/`. These scripts are **never loaded globally in `index.html`**—a world pack loads only the kits it explicitly declares in `worlds/manifest.js`.

---

## 1. Opt-In Decision Matrix (Creative, Purpose-Driven Enablement)

`Pixel City` keeps its boot footprint lean through **100% opt-in lazy loading via `worlds/manifest.js`**—never add these kits as global `<script>` tags in `index.html`. Whenever an optional kit genuinely elevates your scene's atmosphere, craft, or storytelling, **actively enable it**:

| Kit / Preset | Script Path (`worlds/manifest.js`) | Enable Whenever It Elevates Your Scene | Skip Only When |
| :--- | :--- | :--- | :--- |
| **Core (`standard` / `street`)** | Existing kits only | Strong foundation for plazas, harbors, boulevards, markets, and historic districts | Pair freely with any optional kit below |
| **`shader`** (`ShaderKit`) | `engine/kits/shader-kit.js?v=1.0.0` | Painterly skies, water, reflections, terrain, cliffs, fjords, glaciers, canyons, deserts, or polar/twilight clouds powered by `fbm3` / `ridge3` noise and 4×4 Bayer palette quantization | Scene is strictly crisp geometric facades with no natural sky/water/terrain gradient work |
| **`actor`** (`ActorKit`) | `engine/kits/actor-kit.js?v=1.0.0` | Iconic local wildlife, vessels, carriages, sleighs, climbers, surfers, or kinetic landmarks needing crisp 1px uniform outlines beyond the 16×24 human sprite sheet | Ordinary pedestrians, queues, photographers, or buskers (`SpriteAtlas` + `EntityFactory` traits handle those best) |
| **`director`** (`DirectorKit`) | `engine/kits/director-kit.js?v=1.0.1` | Seamless 20s lighting/tidal/cinematic choreography, one-shot event cues, landmark cutscenes, and optional `Camera` tracks (including `zoomLevels` such as `[1, 1.5]` and 9:16 vertical tracking) | A purely static frame with default `Camera.follow(player)` already tells the full story |
| **`particle`** (`ParticleKit`) | `engine/kits/particle-kit.js?v=1.0.0` | Gravity- and drag-driven bursts: waterfall/wave spray, chimney smoke puffs, sparks, water glints, mist, dust, gravel, or debris bursts | Steady ambient looping weather (rain, snow, petals, fireflies) — use declarative `EffectsKit` `cfg.effects.weather` |

---

## 2. Enabling Kits in `worlds/manifest.js`

Combine only the constants your world needs inside the `dependencies` argument of `city(...)`:

```js
// In worlds/manifest.js, alongside the street group
const craft = ['engine/kits/craft-kit.js?v=1.0.0'];
const quay = [...craft, 'engine/kits/quay-kit.js?v=1.0.0'];
const shader = ['engine/kits/shader-kit.js?v=1.0.0'];
const actor = ['engine/kits/actor-kit.js?v=1.0.0'];
const director = ['engine/kits/director-kit.js?v=1.0.1'];
const particle = ['engine/kits/particle-kit.js?v=1.0.0'];

// Terrain with different layout requirements
city('preikestolen', 'Preikestolen', 'Norway', 'Pulpit Rock & Lysefjord (604m)', split, shader),
city('salzburg', 'Salzburg', 'Austria', 'Hohensalzburg, Salzach & Mirabell', split, [...street, ...craft, ...shader]),

// Full 4-kit showcases combining shaders, articulated hero actors/vehicles, timelines & burst particles
city('rovaniemi', 'Rovaniemi', 'Finland', 'Santa Claus Village & Aurora', split, [...street, ...craft, ...shader, ...actor, ...director, ...particle]),
city('zermatt', 'Zermatt', 'Switzerland', 'Matterhorn & Alpine Village', split, [...street, ...craft, ...shader, ...actor, ...director, ...particle]),
```

For static paths and waterfront scenes, see the [cached painting dependencies](architecture.md#routes-and-cached-paint). The four dynamic and shader kits work independently of those dependencies.

When switching worlds, `world-loader.js` downloads each declared kit once in dependency order before evaluating the world pack scripts, and `index.html` stays free of optional kit tags.

---

## 3. Integration Patterns

### 3.1 `ShaderKit` (`SceneComposer` Backdrop Passes)
`SceneComposer.execute` injects `ShaderKit: PixelCity.ShaderKit || null` into `kits` (also accessible via `PixelCity.ShaderKit`):

- **Exports**: `BAYER4`, `bayerAt(x, y)`, `clamp`, `lerp`, `smoothstep`, `hash2`, `vnoise`, `fbm2`, `fbm3`, `ridge2`, `ridge3`, `evalProfile`, `quantize`.
- Pass custom octave scale/offset arguments directly when a world needs distinct noise frequencies (`fbm2(x, y, sx1, ox1, sy1, oy1)`, `fbm3(x, y, sx1, ox1, sy1, oy1, sx2, ox2, sy2, oy2)`, `ridge2(x, y, sx1, ox1, sy1, oy1, w0, w1)`).
- Always run shader generation into a **cached offscreen backdrop** inside `SceneComposer.defineBackdrop`, never per-frame in `effects.js`.

### 3.2 `ActorKit` (`world.createEntities` + Y-Sorting)
Build articulated actors inside `world.createEntities(EntityFactory, cfg)` so they automatically join `EntityPool.ySortList`:

```js
const { createArticulatedEntity } = PixelCity.ActorKit;

world.createEntities = function () {
  return [
    createArticulatedEntity({
      id: 'hero_fox',
      x: 420,
      y: 560,
      z: 0,
      surfaceWidth: 48,
      surfaceHeight: 40,
      offsetX: -24,
      offsetY: -36,
      outlineRgb: [22, 17, 14],
      update(ent, dt, elapsed) {
        ent.z = Math.max(0, Math.sin(elapsed * 3) * 8);
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.35;
        R.fillEllipse(ctx, ent.x, ent.y, 10, 3, '#16110e');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, ent, R) {
        R.drawTaperedCapsule(sctx, 16, 22, 30, 22, 5, 4, '#c96f3b');
        R.fillDisc(sctx, 32, 18, 4, '#e08b54');
      }
    })
  ];
};
```

- `EntityPool.dispose()` automatically calls `entity.dispose()` on every custom entity when switching worlds, releasing owned `createOutlineSurface` buffers (`canvas.width = 0; canvas.height = 0;`).
- If multiple actors share one reusable `createOutlineSurface(w, h)`, pass it via `surface` and dispose it explicitly in your world's cleanup hook.

### 3.3 `DirectorKit` (`world.updateDirector` / `world.disposeDirector`)
`Game.step(dt)` calls the active world's `updateDirector(dt, elapsed, Camera)` when provided. Other worlds use `Camera.follow`. During manual zoom the live camera follows the player and `cameraTrack.apply` returns false. Continue stepping the timeline for lighting and cues. At zoom index zero, the track resumes at the current time. Avoid resetting the camera from a render hook while the player is zoomed in.

```js
const DK = PixelCity.DirectorKit;
const timeline = DK.createTimeline(12, [
  { id: 'intro', start: 0, end: 5, cues: [{ at: 0.5, id: 'splash', fn: () => triggerSplash() }] },
  { id: 'pan', start: 5, end: 12 }
], { loop: true });

const cameraTrack = DK.createCameraTrack([
  { t: 0, x: 0, y: 0, viewW: 1280, viewH: 720, ease: 'smoothstep' },
  { t: 6, x: 240, y: 60, viewW: 960, viewH: 540, ease: 'smoothstep' },
  { t: 12, x: 0, y: 0, viewW: 1280, viewH: 720 }
]);

world.updateDirector = function (dt, _elapsed, camera) {
  timeline.step(dt);
  cameraTrack.apply(timeline.getTime(), camera);
};

world.disposeDirector = function () {
  timeline.reset();
};
```

### 3.4 `ParticleKit` & Optional Character Altitude (`ent.z`)
- Any player or NPC entity with a numeric `ent.z` renders its ground shadow at `(rx, ry)` while shifting its body and traits up to `(rx, Math.round(ry - z))`. `yBase` stays anchored to ground `y`. When `z` is absent or `0`, rendering is 100% unchanged.
- Allocate burst pools **once** at module/world setup with `PixelCity.ParticleKit.createPool(maxCount)`.
- Call `pool.spawnBurst(opts)` on events (jumps, landings, splashes, cues), `pool.step(dt)` during updates, and `pool.render(ctx, camX, camY)` during rendering.
- `Game.activate` calls `PixelCity.ParticleKit.clearAll()` automatically whenever `ParticleKit` is loaded so leftover particles never bleed across city switches.

---

## 4. Zero-GC Checklist & Anti-Patterns

- **Never add global `<script>` tags to `index.html`** for these 4 kits. Always opt in via `worlds/manifest.js` `dependencies` (enforced by `tests/dynamic-kits.test.js`).
- **Never skip `dispose()` or `disposeDirector()`**: Use `createArticulatedEntity`'s owned `surfaceWidth` / `surfaceHeight` (or dispose shared surfaces during teardown), and inside `world.disposeDirector()` always reset timelines, deterministic PRNG seeds, accumulators, particle pools, and any shared `world._directorState` coordinates so world switches restart cleanly at `t = 0`.
- **Avoid excessive outline surfaces**: `createOutlineSurface` calls `getImageData` / `putImageData` per `commit()`. Keep surfaces tightly sized around each hero actor (`32×32`–`96×80` for wildlife, up to `~196×68` for articulated multi-unit hero vehicles like Rovaniemi's passenger Santa Sleigh-Bus) and limit usage to a small handful of hero entities—never 50+ background NPCs.
- **Isolate Hero Actor & Wildlife Lanes**: Keep roaming `ActorKit` wildlife and vehicles on dedicated, unobstructed routes clear of tall streetlamp globes, pillars, benches, and NPC walking lanes; verify across `motion_t0/t3/t6.png` that no actor floats over a lamp or intersects a pillar shaft.
- **Avoid per-frame allocations** inside `update`, `renderOnSurface`, cue callbacks, or `spawnBurst` calls: hoist constant hex color arrays (e.g., `const DUST_COLS = ['#d9be98', '#c49e6c'];`) and scratch state objects to module scope.
- **Do not replace `EffectsKit.weather` with `ParticleKit`** for steady looping rain, snow, petals, or fireflies.
- **No Tech-Demo Excuse (Pass Full Adversarial Visual Review)**: Opting into `shader`, `actor`, `director`, or `particle` kits **never** excuses empty plazas, floating structures, or flat box architecture—and conversely, whenever a mixed city contains prominent alpine peaks, sheer cliffs, polar night skies, or large natural rock formations (e.g., Rovaniemi, Zermatt, Salzburg), **do opt into `shader-kit`** rather than drawing flat 2-color MS-Paint triangles. Every world must pass the full **8-Point Agent Adversarial Visual Review Loop** in [city-generation-playbook.md](./city-generation-playbook.md).


## 7. RasterKit and Compiled RegionMask

`RasterKit` is loaded by the shared entry point and provides an endian-safe RGBA byte buffer with an optional `Uint32Array` view. Use it for offline or explicitly opt-in pixel operations. Do not put buffer creation inside a render loop.

A world can set `regionMaskMode: 'compiled'` when many scatter queries use the same static regions. Call `compiledIsBlocked()` for those pixel-center queries. The previous world mask is disposed during activation to prevent compiled tables from accumulating across the manifest registry.
