# Loader audit and design

The baseline (90b4ea9) places the catalog lookup, script cache, switching and startup inside the renderer. Registering the map exposes a pack before its sprite, backdrop and effect scripts finish. A second request can activate that partial object. A network error after registration leaves the same object available on retry. The switch token only protects successful loads, and selecting the running world again while a different one loads does not issue a token.

Keep ordered classic scripts and the public Worlds registry for pack extensions. Track readiness separately, share pending work, keep successful script loads on retry, validate the completed pack before disposing the running scene and let the most recent selection own activation. Retain ordered Manifest iteration and index entries by id. Keep the original global API for existing packs. Use a controlled script host to test pending, failed and out-of-order completions without network timing assumptions.

The media stepper duplicates the simulation loop. Expose one simulation step for both browser and capture use. Avoid promising a fixed frame rate or measured allocation rate from static checks.

## Verification

The Node tests control the completion order of individual scripts. They cover early registration, concurrent requests, retries, reselection of the current city, stale completions, manual boot, catalog ordering and incomplete packs.

A browser run started in Busan, requested both new packs and reselected Busan before the downloads finished. Busan stayed active. A tour of all eight worlds loaded each shared helper once and rebuilt the props on re-entry. Aborting the Mexico City effects request preserved the previous scene and player. Retrying the selection then opened Mexico City.
