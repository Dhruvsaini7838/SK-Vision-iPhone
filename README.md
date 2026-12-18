# SK Vision Spatial OS 9.0 Infinity for iPhone

**Dhruv Saini · XR 9.0 · iPhone running iOS 17 or later**

This is an Xcode source project. It contains a SwiftUI home screen, a WebKit browser, a native movie player and the upgraded XR 9.0 spatial workspace. It needs an Apple build and device signing. Once installed, the app runs on the phone. No computer needs to stream the screen. Internet access is required for online content and some XR functions.

## New in XR 9.0 Infinity

- **Browser Pro:** Eight independent WebKit tabs, restored normal tabs, recently closed tabs, local browsing history with search, editable visit labels and deletion (one visit, time range or all), recording toggle, bookmarks with edit/delete, private tabs, separate website-data clearing, page find, desktop mode, zoom, nested-scroll targeting, safe page controls, reader and compatible local AI page summary. Downloads can be shared or deleted; private tab downloads are disabled to avoid persistent traces. The native Browser Pro is accessible directly from the headset menu and architectural screens.
- **Native Jarvis:** One shared microphone owner across workspace, Browser Pro and Cinema. Explicit speech permission, live transcription, offline default, optional online recognition, silence-based command completion, bounded restarts, session isolation, typed fallback. For continuous XR listening say “Hey Jarvis, open history”. Browser and Cinema also have a one-shot microphone; use “scroll down”, “play video”, “open tabs”. No claim of a background always-on wake-word engine.
- **Apple Intelligence:** Optional on-device question answering and user-requested browser page explanation on compatible devices with iOS 26+ and Foundation Models. Local commands do not require AI or a key. Device availability is checked.
- **Infinity worlds:** Five new 3D zones with detailed furniture, bevelled surfaces, original baked procedural material textures and bump maps: city plaza, personal apartment, spatial desktop, first-class cabin and private theatre. Select architectural portals, screens, furniture and fireplace. Existing four Sanctuary rooms remain. New planner saves tasks, completion state and removal locally.
- **Cinema continuity:** Resume records for compatible native media, individual deletion or reset, playback speed, shared native voice controls, and detailed theatre interior. Web videos stay within their legitimate player unless a directly playable compatible URL is available.
- **Diagnostics:** Frame rate, native tracking and microphone state, with permission and thermal diagnostics; safer graphics mode and export.
- **Limits:** Browser Pro is a native WebKit surface, not an unrestricted 3D texture rendered in the same scene. Some cross-origin frames, protected players, site login flows and fullscreen hardware video may not work in the duplicated second-eye view. Use Single view when needed. History edits change local labels, not actual website URLs or server history. Clearing all resets native history navigation stacks, but open normal tabs, bookmarks and website data are separate. Clearing a time range filters the app ledger, not WebKit's internal back/forward list. Private mode isolates session data but cannot hide activity from websites or networks. No paid streaming bypass, arbitrary iOS app windows, persistent ARKit room maps, multiplayer platform or general AI agent automation has been added.

See INSTALL-WINDOWS.md and VERIFICATION.md for the build and physical device checks.

## Retained from XR 8.5

**Sanctuary is the new default on a fresh headset installation.** Existing users can select World on the floating dock to enter it without erasing their previous calibration. Look around the architecture instead of opening tabs. Doorways are raycastable 3D objects, not window buttons. Select them with the same touch, controller, hand or head-gaze input you use elsewhere. Keep the rescue controls available.

- **Sky lounge:** Full-height skyline windows, real 3D floor and ceiling, furniture, inlaid paths and animated portals. Face the doorway for Observatory, Discovery wing or Private cinema. Look to the sides for the ocean gallery and cricket arena. Look behind for workspace and journal. Select the glowing tabletop orb to change the atmosphere.
- **Observatory:** Three selectable celestial models, including a photographic Earth texture, against a night-sky panorama. Explore the solar system, Earth, northern lights and flight deck.
- **Ocean gallery:** Walk-in-scale room with a cylindrical glass aquarium, coral and animated fish. Select the tank to feed the shoal; select the beach or mountain portal to visit an existing retreat.
- **Discovery wing:** Enter the anatomy, museum, cyber, music, creator and room-design experiences through actual doorways. Directly select piano keys, network nodes or created objects. Objects remain in the 3D scene, separate from secondary control panels.
- **World interaction:** Fade between discrete zones, persist the last zone and atmosphere, and use the World dock shortcut to return. The two-hand wrist-point gesture opens a compact dashboard; hold a fist to cancel an action or pause a game in point-hold/air input modes. Wrist dashboard can also be opened from Menu. Actual wrist anchoring and gesture recognition need iPhone testing.
- **Workspace:** Snap displayed windows left, centre or right from Windows. Search local experiences by title or explicitly search the web; keep a local spatial journal. The journal is stored on the phone and is not encrypted separately. Enable optional synthesized directional sound cues in the dashboard. Matching-eye comfort remains the default; opt into stereo depth only after optics alignment.
- **Rendering:** Built-in photo panoramas, custom procedural stone/wood surface textures, architectural geometry, shader-driven animated apertures and atmospheric lights. Destination geometry loads on demand; inactive window panoramas are released from the World scene. The result is designed for an iPhone GPU, not a photorealistic AAA guarantee.

- **Cricket Championship:** Original evening stadium with instanced crowd, pitch, wickets, animated bowler and fielders, ball trajectory, timed batting and scorecard. Choose 2 overs, 5 overs, T10 or T20. Bat first and then aim and release your bowling deliveries against an AI batsman. Pace, swing and spin, three difficulties, practice batting, replay of the last delivery and fielder movement are included. A short controlled wrist sweep near the hitting zone or Swing hits; use Bowl during the second innings. Wicket limits and outcomes are tracked. Seated use only. Results use simplified timing and probabilistic AI rather than professional physics. Full fielding control, career tournaments and official teams are not included.
- **Premium precision games:** Three-hole golf, snooker-style table challenge and seated flight ring course, in addition to the eight earlier immersive games and classic arcade.
- **Spatial Studios:** Universe, Earth, Anatomy, Time Gallery, Room Designer, Cyber Defence Lab, Music Workshop, Creator Workshop. Rotate and zoom models; navigate learning exhibits; create and save virtual designs; simulate a defensive network rule; record and play original synthesized notes. Anatomy models are illustrative, room design is manual, and Earth uses a textured globe rather than a live satellite map. No room scan, clinical imaging or real network operations.
- **Cinema Pro:** Choose five theatre environments. Play authorised local or direct media, turn on curved screen, change seating distance, toggle auto-dimming and automatic sampled-video lighting, and switch flat/SBS/top-bottom formats in XR. The previous native player remains available, as do 180/360 modes. Protected streaming is not extracted.
- **Watch party:** Two users can privately pair using a room code to synchronise independently obtained copies of the same authorised video. No audio/video or URL is shared. Both need working PeerJS signaling and WebRTC connectivity; play must be permitted by each device. This is not general multiplayer.
- **Native tracking (experimental):** Enter XR, open Menu > Controls > Native 6DoF + hands. ARKit acquires the rear camera, provides relative translation in virtual scenes, and Vision detects up to two hands. It intentionally stops competing WebKit camera capture. Native tracking does not use stereo passthrough; use Centre to rebase and switch it off in Controls before enabling WebKit camera. Tracking falls back to the previous controls when stopped. Native tracking is not persistent world mapping or eye tracking.
- **Jarvis:** Additional natural command aliases for cinema, workspaces, cricket, studios and precision games. Use Menu > Jarvis / mic > Native speech (one command) on a compatible phone for on-device speech. Existing web and typed commands are retained. This is command routing, not a general-purpose conversational LLM.
- **Workspaces:** Office, Cinema and Relax presets, plus two saved personal layouts. XR application settings, profiles and scores are mirrored to native app storage. Guided setup includes neutral optics, realignment, controls and saving. Browser now supports a short vertical finger swipe to scroll and forward/reload in Menu.
- **Graphics:** New real-time procedural shaders, original 3D geometry, PBR materials, curved video planes, realistic licensed panoramas from the original project, cinematic lighting, batching and wider adaptive resolution range. No claim of console-grade photorealism, native Metal 3D rendering or guaranteed frame rate; native cinema still uses Metal.

### First use

1. Open the installed app, select Enter Spatial OS and rotate to landscape. Test outside the viewer.
2. Select Point and hold and allow the camera, or VR without camera for head controls. Start with comfort optics.
3. Select **World** on the dock and look around the four locations. Open **Menu** for all app controls. Use Centre at any time and the always-available bottom rescue controls if lost.
4. Cricket: Menu > Games > Cricket Championship > format. Use Swing or a short lateral finger/wrist motion when the ball approaches. In the second innings aim and select Bowl when the release marker is green. Replay is between deliveries. Practice does not count toward the match. Pause/Exit in the game HUD. Do not swing arms around while wearing a phone viewer.
5. Native tracking: Menu > Controls > Native 6DoF + hands, only after entering a virtual environment. Keep a clear rear camera; use seated, gentle movements.
6. Cinema: Menu > Cinema Pro > environment, then choose a local file or authorised direct URL. Curve screen, Seat, Dim lights and 3D format are in the player controls. For online sites use Online player; some sites will require Single mode.
7. Studios: Menu > Spatial studios > select a studio. Use the lower control card to rotate, zoom, change exhibits, place/save objects, play notes or simulate a network event.

## Install on your iPhone

1. Extract the ZIP. Keep the folders together. This project is separate from the GitHub Pages website.
2. On a Mac, use Xcode 16 or later with support for the iOS version on your phone. Open **SKVision.xcodeproj**. No external Swift packages are required.
3. Add your Apple Account under **Xcode > Settings > Accounts**. Select the blue project icon, the **SKVision** target and **Signing & Capabilities**. Keep automatic signing on, select your team and choose a unique bundle identifier if Xcode requests one.
4. Connect and trust your iPhone. Select it as the run destination. Enable Developer Mode on the iPhone if prompted. Press **Run**. Confirm permission prompts on the phone before putting it into the viewer.
5. You can disconnect after installation. Personal Team signing is temporary and may need renewing through Xcode. Use the Apple Developer Program for TestFlight distribution. No signing keys or provisioning profiles are included.

[Apple account and personal testing](https://developer.apple.com/help/account/basics/about-your-developer-account) · [Run an app on a device](https://developer.apple.com/documentation/xcode/running-your-app-in-simulator-or-on-a-device)

### If you use Windows

For a build check, put the **contents** of the extracted folder in a separate GitHub repository. Include the hidden .github folder at the repository root. Keep your existing Pages project intact. Under **Actions > Build SK Vision XR 9.0**, choose **Run workflow**. The manual workflow builds for Simulator and iPhone on a hosted Mac. Download the **SK-Vision-XR9-device** artifact from the completed run, extract **SK-Vision-XR9-unsigned.ipa** and use your existing Sideloadly signing setup. Sign with the same Apple account and bundle identifier you used for the previous installation.

## First session

| Goal | What to do |
| --- | --- |
| Visit a site | Choose **Web**, type a domain or HTTPS URL and press Go. Other text goes to Brave Search. Plain HTTP input is upgraded to HTTPS. |
| Find a video | Choose **YouTube**, type a title and press Go. Select a result on the mobile site. The YouTube tile opens its home page. No search API key is needed for these routes. |
| Keep a page | Tap the bookmark in Single. Open **Saved** on Home. Swipe a saved item to delete it. Home > Browser resumes the last page in this session. |
| Enter the headset browser | Enable **Start Hand in Dual** on Home if desired. Open a page, rotate to landscape and tap **Dual**. In Dual use **Search**, type on the keyboard, select **Web** or **YouTube**, then **Go**. Use the arrows to scroll. **Menu > Single** restores the full touch view. |
| Play a local movie | Choose **Cinema** and select a downloaded video from Files. To use a direct video address, enter its HTTPS link under Web. Recognised extensions are MP4, MOV, M4V and M3U8. The codec and server must support iOS playback. |
| Align the picture | Rotate, then choose **Dual** for a normal video or **3D SBS** for a full side-by-side stereo file. Tap the sliders icon for size and gap. Adjust the physical lenses separately. The first setting repeats a flat picture. The second separates the two supplied views. |
| Play games | Choose **Enter XR**, start the headset session and allow motion and camera access if using tracking. Look straight ahead and select **Centre** if the scene is low. Open Games. In racing, hold both hands visible and level until steering locks, then tilt them together like a steering wheel. |
| Leave XR for a site | In the XR browser or YouTube keyboard choose **Open**. A landscape handoff requests native Dual. XR pauses beneath the window. Choose **Menu > Return** to resume XR and open its menu. In Single use the grid button at the top left. The optional web preview setting is separate. |

## Window controls in XR 8.5

In landscape Dual, **Menu** sits at the left end of each eye’s toolbar. Choose **Smaller**, **Larger** or **Place**. Place cycles through top, bottom and centre. Shrink the window first to leave room to reposition it. Size and position are saved locally. Choose **Done** to bring back the scroll arrows. Hold an arrow to keep paging. With touch, swipe the page on the left or swipe vertically on the right. In XR itself, tap **Menu** at the bottom or use the Menu tile in the dock. The window stays in the same position relative to your headset while the XR scene pauses.

## Headset controls

Sit down, turn off portrait orientation lock, keep the rear lens exposed and test outside the viewer first. In Dual, tap **Hand** if it is off. Extend one index finger in good light. Hold still for roughly one second on a command or a page link. Keys use a shorter hold. Move away before selecting again. **Stop** turns off the pointer. After backgrounding, use Hand to restart it. The native browser and cinema use Apple Vision for one-hand pointing. XR offers both legacy web tracking and an experimental native ARKit + Vision tracking mode.

In the browser, the play/pause button requests playback on the largest visible video in the main page. Hand pointing follows ordinary HTTPS links. Sites can require touch for video, cookies, forms or sign-in. Use the left view for direct page touch or switch to Single. The compass button opens the current address externally. In Cinema the controls provide close, skip back, pause, skip ahead, adjustment, view switching, Hand and Single. Size and gap sliders require touch.

## Limits and privacy

- Browser Dual mirrors a single WebKit surface with one audio session. This is experimental. Video, sign-in flows, protected content or an entire page may fail to mirror. Try Single or the external browser. YouTube stays in its own site player. Its video streams are never extracted.
- Cinema uses one AVPlayer and draws supported decoded frames to both eyes with Metal. If no frames arrive within four seconds it requests Single. Audio-only streams, protected media, unusual orientation metadata and half-width stereo files may give unexpected results. The app does not convert flat video to true 3D or 360°.
- The XR workspace uses a private, read-only loopback address on the phone. Its origin can change on reopening. XR 8 mirrors selected skv-prefixed persistence data to native local storage; confirm persistence on device. Some legacy XR features rely on remote scripts, WebKit capabilities or optional external services. Voice recognition and camera access in that workspace still require device testing. No companion server is bundled.
- Native hand frames are processed on the device. The native browser uses WebKit's persistent site storage. Searches go to the selected service. Websites apply their own data policies. Native bookmarks store complete URLs locally, so avoid saving sensitive links. The included privacy manifest needs review before store distribution.
- Stop using the headset if the images do not line up comfortably. Use it seated and away from obstacles.

## Source and checks

The Swift sources live in SKVision. The XR folder must stay intact as a folder resource. See VERIFICATION.md for the checks and device test list. Retain SKVision/XR/LICENSE, the vendor licence files and SKVision/XR/scenes/CREDITS.md when distributing the project.

## Scope and remaining work

XR 8.5 is an expanded source release, not a signed production build. Fresh code has been checked in the portable Node suite. Native ARKit/Vision/speech, visual quality, optical comfort, live watch-party pairing, website compatibility and sustained device performance require a genuine signed iPhone test. This environment had no Swift compiler, Apple SDK or working Chromium browser. The GitHub workflow builds both simulator and device, but it has not been run here.

Not included as completed features: room-scale LiDAR scan/reconstruction, persistent AR world maps, binocular passthrough or eye tracking, fully animated cricket teams and player-controlled fielding, full racing career and tournament system, general LLM assistant, MV-HEVC decoding, general multiplayer/avatars and application SDK, arbitrary iOS application windows, native MetalFX/RealityKit conversion. These require separate substantial work and device verification. The new experiences use original programmatically built geometry and the pre-existing licensed photographic scenery; graphical fidelity is subject to phone GPU and optics.

See ROADMAP-STATUS.md for the detailed implementation audit, INSTALL-WINDOWS.md for the exact Windows upload/sideload steps and VERIFICATION.md for the test status.
