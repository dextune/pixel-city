# 02 — Four New Flagship Cities (Multi-Agent Production)

All four worlds use the `split` 3-file backdrop architecture, full opt-in dynamic kits (`[...street, ...shader, ...actor, ...director, ...particle]`), and `regionMaskMode: 'compiled'`.

## Roster

| Slug | Destination | Production Track | Signature Systems |
| --- | --- | --- | --- |
| `petra` | Petra, Jordan | Track B (Monumental Landmark) | Siq canyon sunbeam, sculpted Al-Khazneh Treasury, Nabataean water channel, Bedouin tea alcove, articulated camels & swifts, 20s sunbeam-to-dusk loop |
| `santorini` | Santorini, Greece | Track A (Stepped Cliffside Urban) | Volcanic caldera cliffs, cascading Oia whitewashed village, blue domes, rotating Cycladic windmill, Aegean sailboat & donkey, drifting bougainvillea petals |
| `angkor-wat` | Angkor Wat, Cambodia | Track B (Monumental Heritage Citadel) | Five-lotus-tower complex mirrored in lotus moat, Naga-balustrade causeway, Ta Prohm banyan ruins, Khmer lotus skiff & egrets, dawn bloom & incense wisps |
| `kilimanjaro` | Serengeti & Kilimanjaro, Tanzania | Track C (Grand Nature Vista) | `ShaderKit` Kibo snowcap & Mawenzi spire, umbrella acacias, reflective watering hole, safari overlook deck, bull elephant spray cues & Masai giraffes |

## Multi-Agent Roles (Per-City Wave)

- `sky-terrain-artist`: `worlds/<slug>/backdrop-pass1.js`
- `architecture-artist`: `worlds/<slug>/backdrop-pass2.js`
- `foreground-lighting-artist`: `worlds/<slug>/backdrop-pass3.js`
- `world-props-engineer`: `worlds/<slug>/map-config.js`, `worlds/<slug>/sprites.js`
- `effects-director-engineer`: `worlds/<slug>/effects.js`
- `adversarial-visual-critic` (read-only): audits `full.png`, `quad_nw/ne/sw/se.png`, and `motion_t0/t3/t6.png` against the 8-Point Adversarial Rejection Rubric until `PASS` with 0 defects.
