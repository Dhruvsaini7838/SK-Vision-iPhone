# XR 9.0 verification and acceptance

## Actually tested
- 30 portable regression groups passed in Node. See Checks/results.txt.
- Tests cover existing gestures, games, rendering geometry construction, media routing, calibration, mock search, Sanctuary, cricket, studios, plus new microphone session state/wake gate, planner persistence, five Infinity scene meshes and action targets, material files, and new voice routes.
- Changed JavaScript modules parse successfully. No live WebGL render, shader compile, screenshot or frame rate benchmark was completed. Chromium wrapper is present but its executable is missing.
- Swift routing/ledger tests are added in Checks/main.swift; the macOS workflow runs them, builds Simulator and builds a device IPA. Swift/Xcode/iOS SDK are not present in this workspace, so native compilation and runtime are unverified. This is source, not a signed IPA.

## Reproduce
```sh
SKV_PORTABLE_ONLY=1 bash Checks/verify-xr.sh
CHROME_PATH=/path/to/chromium bash Checks/verify-xr.sh
xcrun swiftc SKVision/Routing.swift Checks/main.swift -o /tmp/skv-routes && /tmp/skv-routes
```

## Acceptance checks on iPhone
1. Run Actions successfully and sign the new IPA. Verify launch with and without permissions. Preserve previous app data before updating.
2. Browser: open representative sites and YouTube, scroll page and nested element, click buttons, type, follow links, back/forward, play and pause. Check dual and single views. If a protected hardware surface is absent from the second eye, use Single.
3. Visit a few non-sensitive sites, rename an entry, search renamed label, delete one and clear a range. Reopen and verify. Clear all; check the back stack and recent closed list. Verify bookmarks/open tabs are separate. Open a private tab and confirm no visit persisted. Disable history and verify. Test downloads only on authorised files.
4. Jarvis: allow Speech Recognition and microphone, tap Enable Jarvis, wait for Listening, say “Hey Jarvis, open history”. Confirm live text then action. Try a wake phrase and a separate command. Test one-shot in native browser and Cinema. Deny permissions, interrupt audio, background and return, then explicitly restart. Test offline language and optional online recognition. Test optional on-device Apple Intelligence independently.
5. New worlds: enter Infinity plaza from physical doorway or menu. Navigate all zones with hand or gaze, select furniture, screens, theatre seating, fireplace, planner. Confirm textures, lighting, stereo readability and persistence. Test all graphics presets and long sessions for heat and judder.
6. Watch authorised local media, close/reopen at saved position, change speed, remove playback records. Native WebKit and AVPlayer cannot guarantee all third-party streaming players.
7. Retest existing cricket practice, both innings, all games, calibration, native positional tracking, rescue menu, and every studio. Real watch-party connection requires a network.
8. No real binocular camera capture or optical focus correction. Keep seated, stop if uncomfortable, and use physical lens adjustment. Not a certified standalone headset or a verified production build.

Preserve bundled vendor licenses and photo credits when distributing.
