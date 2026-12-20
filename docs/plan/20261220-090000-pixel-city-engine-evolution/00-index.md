# Pixel City Engine Evolution

## Status

Implementation completed for the runtime foundation milestone. Local browser QA remains unavailable because no usable Chromium binary is installed in this environment. The remote GitHub Actions browser matrix passed on the pushed main-branch commit.

## Scope

This plan applies the approved Pixel City engine evolution plan to the existing 23-world repository without changing the world-pack loading model or the standard/split backdrop contract.

## Delivered Changes

- Added deterministic integer line and top-left scanline primitives to `engine/draw-utils.js`.
- Added `engine/kits/raster-kit.js` with endian-safe RGBA byte and `Uint32Array` views.
- Added optional compiled pixel-center `RegionMask` lookup with invalidation and disposal.
- Enabled compiled RegionMask pilots for Seoul, Rovaniemi, Busan and Napoli.
- Added `EffectsKit.dispose()` and invoked it during world activation.
- Disposed the previous world's compiled RegionMask during activation.
- Added manifest coverage tests for all 23 worlds.
- Added raster, RegionMask, and prepared-effect lifecycle tests.
- Added full manifest-world switch instrumentation, listener balance checks, and shared canvas identity checks to `qa-city.py`.
- Added explicit reference metric thresholds and a `--static-only` mode.
- Updated architecture, coding, world-pack, dynamic-kit, reference-image, README, and agent guidance documents.

## Verification Summary

| Check | Result |
| --- | --- |
| `node --test tests/*.test.js` | Passed, 55 tests |
| Full JavaScript `node --check` | Passed |
| Python tool compilation | Passed |
| Static QA for Seoul, Rovaniemi, Busan and Napoli | Passed |
| Browser QA | Local run blocked by missing Chromium binary and Playwright CDN 403 |
| GitHub Actions browser QA | Passed on Seoul, Rovaniemi, Busan and Napoli with 52 switches across 23 worlds per pilot |
| GitHub push | Completed on `main` as `c70acae` |

## Visual Review Follow-up

The automated runtime and browser gates passed remotely. The QA runner still leaves artistic approval to a human inspection of the generated artifacts, which is intentionally separate from the engine regression gate.

```bash
python tools/qa-city.py seoul --out /tmp/pixel-city-qa-seoul
python tools/qa-city.py rovaniemi --out /tmp/pixel-city-qa-rovaniemi
python tools/qa-city.py busan --out /tmp/pixel-city-qa-busan
python tools/qa-city.py napoli --out /tmp/pixel-city-qa-napoli
```

Inspect every generated full frame, quadrant crop and motion frame before marking visual approval.
