# World composition and acceptance

Use original compressed views, with localized silhouettes and readable walking routes. Each city owns its color script, architecture, stories and motion. Share the pixel primitives, foot-anchored placement and sprite construction. Derive collision rectangles and sort baselines from the same definitions. Never keep an offscreen canvas alive in a city closure.

| Band | West | Center | East |
| --- | --- | --- | --- |
| Mexico City skyline | Reforma high-rises and the Angel | Latinoamericana and the historic center | Iztaccihuatl and Popocatepetl |
| Historic district | Revolution monument, Alameda and Bellas Artes | Metropolitan Cathedral and Zocalo | National Palace and Templo Mayor |
| Walkable foreground | Metro and market | Flag, musicians and plaza | Food stands and arcades |
| Ibiza skyline | Dalt Vila and cathedral | Headlands and harbor | Es Vedra and Es Vedranell |
| Waterfront | La Marina, ramparts and gate | Quays, moorings and boats | Botafoc and sea traffic |
| Walkable foreground | Old town cafes | Port promenade and lookout | Beach, parasols and music |

Inspect the composition, four enlarged quadrants, motion frames and repeated switching. Check routes from spawn to each story, rebuilds of cached props, the developer passes, and the old worlds. Encode the accepted captures as 1280 by 720 PNGs, 20 second GIFs and 25 second MP4s.

## Verification on 2026-12-13

| World | Walkable zones | Colliders | People | Two-page stories | Motion delta 0–3 s | Motion delta 3–6 s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mexico City | 4 | 27 | 56 | 12 | 2.3339 | 2.3359 |
| Ibiza | 5 | 22 | 53 | 12 | 2.3976 | 2.4434 |

Four browser review rounds covered the full scene, enlarged quadrants, motion at 0, 3 and 6 seconds, and final layering. Route tests reached every story center from spawn and sampled every NPC circuit using the runtime collision rules. Browser checks covered dialogue, HUD controls, developer overlays, the three backdrop passes and nine switches per new city with Busan.

All six earlier worlds passed the geometry and motion checks. Treating NPC spawn overlaps as errors exposed three blocked starts in Seoul. Moving each start down three pixels and adjusting the adjoining routes cleared the collisions. All three corrected circuits passed a separate walkability check.

The gallery stills and recordings use the same simulation step as the live game. Each GIF has 240 frames over 20 seconds. Each H.264 video has 750 frames at 30 fps over 25 seconds.
