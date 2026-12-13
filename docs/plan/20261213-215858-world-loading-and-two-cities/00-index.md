# World loading, Mexico City and Ibiza

Created 2026-12-13 (KST).

## Objective and summary

Keep the static, dependency-free client and existing world packs. Separate script readiness from map registration and use the same placement data for drawn objects and collisions. Exercise both changes with two independent panoramas.

- [Loader audit and design](01-loader.md)
- [World composition and acceptance tests](02-worlds.md)

## Progress

- [x] Review the six existing worlds and the runtime.
- [x] Isolate loading and verify races, cancellation and recovery.
- [x] Share placement and rendering primitives between the new packs.
- [x] Complete three rounds of browser inspection for both cities.
- [x] Verify all eight worlds and publish stills, GIFs and videos in the gallery.
