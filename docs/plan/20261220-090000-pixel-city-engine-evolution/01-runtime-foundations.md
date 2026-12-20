# Runtime Foundation Changes

## Integer Raster Contract

`DrawUtils.plotLine1px` uses rounded integer endpoints and emits each Bresenham pixel once. `DrawUtils.fillPolyTopLeft` uses half-open scanlines with a top-left edge rule. Both APIs are deterministic and avoid Canvas path antialiasing for the new opt-in path.

`RasterKit` stores canonical RGBA bytes. It probes host endianness before using its `Uint32Array` view, so callers never rely on a hardcoded numeric word layout. The buffer is intended for offline or opt-in pixel operations and is not created inside a frame loop.

## Compiled RegionMask

The polygon and rectangle list remains authoritative. `compile(width, height, tags)` creates a packed lookup table sampled at pixel centers. `compiledIsBlocked(x, y, tags)` is the explicit fast-path API. `addPoly`, `addRect`, and `clear` invalidate the compiled table.

The compiled mode is enabled for four pilot worlds through `config.regionMaskMode = 'compiled'`. Foliage and terrain scatter use the compiled lookup when present. The previous world's compiled table is disposed during `Game.activate`, and the table is rebuilt on re-entry.

## Effect Lifecycle

`EffectsKit.prepare()` still compiles world configuration at activation time. `EffectsKit.dispose()` clears only the prepared object graph. It does not mutate the configuration arrays owned by the world pack. `Game.activate()` disposes prepared effects before replacing them.

## Compatibility

The existing standard and split backdrop formats remain unchanged. Optional kits remain manifest-controlled. New APIs are additive and the original polygon lookup remains available for callers that require raw-coordinate semantics.
