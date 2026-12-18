# XR 9.0 Infinity implementation status

This is a source upgrade of XR 8.5. Portable test results are in Checks/results.txt. Native features require compilation and verification on an actual iPhone.

| Priority | Implemented in source | Boundary |
|---|---|---|
| P0 Browser reliability | Native WebKit tabs, page interaction, scroll, find, zoom, desktop, media controls, history/search/edit/remove/clear, saved pages, downloads, private session | Cross-origin frame interaction, site restrictions, native/DRM player duplication, and login compatibility vary. |
| P0 Jarvis | Shared native speech, permissions, transcript, wake-gated XR commands, one-shot browser/cinema, retries, speech finalisation, offline commands, typed fallback, optional on-device Q&A | No background always-listening guarantee or general unrestricted AI automation. Apple Intelligence device support required for Q&A. |
| P1 Spatial world | Four legacy Sanctuary rooms plus five architectural Infinity spaces, original material maps, detailed furniture, portals, interactive room items | Original stylised PBR interiors, not measured AAA photorealism; no live city streaming or free physical walking. |
| P1 Cinema | Theatre, compatible playback, resume history, voice, speed controls, existing stereo/180/360 tools | Protected streams cannot be independently extracted; MV-HEVC and custom surround are not verified. |
| P1 Productivity | Local task planner, journal, saved workspaces, world search, browser tools | Not a full remote desktop or Office replacement. |
| P2 Existing features | Cricket formats, batting and bowling, practice/replay; 3D games and studios, ARKit positional tracking path, adaptive resolution, calibration, existing watch-party | Existing implementation retained; new physical tests required. |
| Future | Room maps/relocalisation, LiDAR room scanning, ecosystem SDK, rich multiplayer shared spaces, advanced avatar AI, native Metal engine, higher-end licensed models and spatial video pipeline | Not implemented in XR9.0; do not advertise as done. |

The user's first priorities are implemented in source. More ambitious additions are not marked complete simply because a menu exists.
