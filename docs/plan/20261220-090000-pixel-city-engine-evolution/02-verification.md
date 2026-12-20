# Verification and QA Changes

## Automated Tests

The repository now runs 55 Node tests. New coverage includes integer line output, fractional polygon bounds, RGBA byte order, compiled RegionMask parity and invalidation, prepared-effect disposal idempotence, and all 23 manifest entries.

## Static QA

`qa-city.py --static-only` runs syntax and static hygiene checks without pretending to pass browser QA. It is useful when Chromium is unavailable.

Reference comparisons accept optional explicit gates.

```bash
python tools/qa-city.py seoul --ref reference.png --min-layout-sim 93 --max-mae 24
```

Without thresholds, metrics are reported. With thresholds, a missed gate fails the command.

## Browser QA

When Chromium is available, the browser runner records canvas creation counts, listener add/remove deltas, and the identity of shared `MapBackdrop` and `Renderer` canvases. The switch regression visits every manifest world, traverses the list in reverse, and performs an additional rapid-toggle sequence.

The local environment could not complete this stage because the `/usr/bin/chromium` wrapper points to a missing binary and `playwright install chromium` returned HTTP 403 from the permitted CDN. The same matrix was then run by GitHub Actions with a managed Chromium installation. Seoul, Rovaniemi, Busan and Napoli all passed the runtime browser gate, including 52 switches across the 23-world manifest and live motion checks. The run is recorded at https://github.com/dextune/pixel-city/actions/runs/50560041683.
