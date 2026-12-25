# Verification and media

2026-12-25 · [Worlds and review records](00-index.md) · [Release procedure](../../agent/city-generation-playbook.md#41-independent-release-review)

## What changed

Across the 23 packs, the number of NPCs rose from 1,248 to 1,508. Of these, 523 moved in the earlier scenes and 965 moved after the update. The number moving vertically rose from 126 to 597. A resident can count in both movement figures.

For the comparison, record each NPC position after initial setup. Advance the deterministic simulation at 30 frames per second. At 3, 6, 12, 18 and 25 seconds compare positions with the starting point. Count an NPC once if its displacement exceeds two pixels at any sample. Apply the same threshold to the absolute change in y for vertical movement. A complete trip between samples can go uncounted. These measurements describe the sample and are separate from the 120-second navigation check.

## Reproduce the checks

Use the [authoring workflow](../../../README.md#adding-a-new-city) for the commands. Each review links its scores, outstanding blockers and revision notes to a source fingerprint. The scores cover composition, architecture, local content, motion and exploration. Any pack edit requires a fresh fingerprint check.

- Inspect the complete scene, three passes, four quadrants and motion samples. Check the player's feet at bends and landings against the [route geometry](../../agent/architecture.md#routes-and-cached-paint).
- Follow the player through the [zoom levels](../../agent/ui-ux-guidelines.md#manual-zoom) while a director is running. Check that a return to 1× allows the timeline to drive the view again.
- Run the layout, dynamic kit and manifest tests. Run the Python review tests and the 33-world browser smoke test. The gallery checks cover the still and every available video and GIF link.

## Published formats

Each refreshed world has a 1280×720 PNG, a 20-second GIF and two silent 25-second H.264 videos at 30 fps. The [gallery](../../../README.md#featured-cities) links the 1280×720 landscape version and the 1080×1920 portrait version. The [media guide](../../agent/documentation-and-git.md#refreshing-a-release) describes the checks for future releases.

The shared film uses four 405×720 windows from the landscape videos. Each window pans over one cycle and scales uniformly to 540×960. The four panels sit below a 120-pixel title strip in a 2160×1080 frame. The README animation is a 544×272, 5 fps loop. The [social preview](../../../assets/social-preview.png) uses the opening frame at 1280×640.
