# Verification and rollout

Test reachability before capturing media. Run release QA per pack, including rapid switching, all 750 frames of live transforms and 120 seconds of NPC movement. Inspect orientation changes on curves, upright passengers, contact shadows, occlusion and each local activity.

The reviewer records observations and remaining limitations in the city folder. See [Venice](../../venice/review.json), [Jaipur](../../jaipur/review.json), [Göreme](../../goreme/review.json) and [Osaka](../../osaka/review.json). A source change requires a new review.

After capture, verify native and portrait dimensions, square pixels, durations, README links, all Node tests and the complete switch cycle. Preserve the 29 unchanged releases via their original source fingerprints. Never extend this baseline.

## Release evidence

Each pack passed 72 world switches and four zoom levels (1×, 1.5×, 2× and 3×). The browser selected, opened and closed all 67 two-page stories from reachable positions. Examples of interactions to recheck on the next edit include the Rialto ferry call, the palace dance, the balloon burner and the takoyaki cart.

| Pack | Stories | Residents | Independent score |
| --- | ---: | ---: | ---: |
| Venice | 18 | 74 | 97 |
| Jaipur | 16 | 51 | 96 |
| Göreme | 17 | 50 | 95 |
| Osaka | 16 | 91 | 97 |

The README uses a 25-second, 544×306 GIF at 6 fps converted from the corrected four-panel film. Its link opens the 1920×1080 version at 30 fps. The gallery uses native 1280×720 stills and animations. Portrait H.264 copies retain 1080×1920 framing and 750 frames with a 3.5 Mbps video rate cap for transfer.
