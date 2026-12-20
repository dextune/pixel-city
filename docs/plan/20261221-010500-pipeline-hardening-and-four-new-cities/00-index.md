# Pipeline Hardening & Four New Flagship Cities

- **Created**: 2026-12-21 (Asia/Seoul)
- **Status**: Completed

## Objective

1. Resolve every confirmed content bug discovered during the adversarial verification audit across the 25 existing worlds (disconnected landmarks, blocked NPC patrol loops, out-of-range skin indices).
2. Harden the automated verification pipeline (`tests/*.test.js`, `tools/_city_runner.py`, `tools/qa-city.py`, `tools/capture-media.py`, `.github/workflows/ci.yml`) to eliminate false passes, static-analysis blind spots, reference-metric distortions, and media-capture state drift.
3. Build, adversarially review, verify, and capture official media (`PNG`, `GIF`, `25s MP4`, `9:16 Shorts MP4`) for four new biome- and continent-diverse flagship worlds using parallel multi-agent authoring:
   - `petra` — Petra, Jordan (Track B: Monumental Landmark)
   - `santorini` — Santorini, Greece (Track A: Dense Stepped Cliffside Urban)
   - `angkor-wat` — Angkor Wat, Cambodia (Track B: Monumental Heritage Citadel)
   - `kilimanjaro` — Kilimanjaro, Tanzania (Track C: Grand Nature Vista)

## Detailed Documents

| File | Scope |
| --- | --- |
| [01-pipeline-hardening.md](./01-pipeline-hardening.md) | Existing world bug fixes, Node test upgrades, Python QA/media hardening, CI coverage |
| [02-four-new-cities.md](./02-four-new-cities.md) | Stage-0 blueprints, multi-agent ownership, and strict adversarial visual QA loops for the 4 new worlds |

## Progress Checklist

- [x] Phase 0: Environment prep (`ffmpeg`) and plan documentation
- [x] Phase 1: Fix existing bugs in `niagara`, `napoli`, `busan`, `seoul`, `rovaniemi`, `ho-chi-minh`, `shanghai`, `new-york`
- [x] Phase 1: Harden `tests/*.test.js`, `tools/_city_runner.py`, `tools/qa-city.py`, `tools/capture-media.py`, `.github/workflows/ci.yml`
- [x] Phase 1 Gate: 100% pass across all 25 existing worlds (Node suite + `--all-worlds-smoke` + full QA on `niagara` & `napoli`)
- [x] Phase 2: Create & adversarially review `petra` + capture official media
- [x] Phase 2: Create & adversarially review `santorini` + capture official media
- [x] Phase 2: Create & adversarially review `angkor-wat` + capture official media
- [x] Phase 2: Create & adversarially review `kilimanjaro` + capture official media
- [x] Phase 3: Update `README.md`, `AGENTS.md`, `docs/agent/architecture.md`, and run final 29-world verification gate

## Final Verification Summary

### Automated Pipeline Gates (29 Worlds)
- `node --test tests/*.test.js`: **73/73 PASS** (`0` fail; includes `world-manifest.test.js` 1:1 synchronization across `worlds/manifest.js`, `worlds/`, `assets/`, and `README.md`)
- `find engine worlds -name '*.js' -print0 | xargs -0 -n1 node --check`: **exit 0**
- `python3 -m py_compile tools/*.py`: **exit 0**
- `python3 tools/qa-city.py --all-worlds-smoke`: **ALL 29 WORLDS PASSED** (only `niagara`'s 3 pre-existing legacy gradient allowlist warnings; `0` errors)
- Full 64-switch regression QA (without `--skip-switch`): `petra`, `santorini`, `angkor-wat`, and `kilimanjaro` all **PASS (`0` errors, `0` warnings)**

### Four New Flagship Worlds

| World | Track | Critic Verdict | Landmarks / NPCs | Switch QA Motion (`t0->t3` / `t3->t6`) | PNG | GIF | 25s MP4 | Shorts MP4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `petra` | B (Monumental) | R6 **PASS** (0 must-fix) | 9 / 30 | `1.0168` / `0.9639` | 461K | 2.2M | 2.8M | 4.1M |
| `santorini` | A (Stepped Urban) | R5 **PASS** (0 must-fix) | 11 / 45 | `2.463` / `2.4109` | 603K | 5.3M | 4.1M | 7.7M |
| `angkor-wat` | B (Heritage Citadel) | R5 **PASS** (0 must-fix) | 9 / 33 | `3.1229` / `1.7976` | 920K | 6.7M | 3.1M | 8.3M |
| `kilimanjaro` | C (Grand Nature) | R4 **PASS** (0 must-fix) | 8 / 18 | `1.6221` / `1.6536` | 909K | 3.9M | 2.8M | 7.1M |

