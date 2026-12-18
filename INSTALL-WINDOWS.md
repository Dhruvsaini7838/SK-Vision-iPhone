# Install SK Vision XR 9.0 on iPhone from Windows

Author: Dhruv Saini

This archive is Xcode **source code**, not an IPA and not directly installable. The included GitHub Actions workflow compiles an unsigned IPA using a hosted macOS runner. Sign it with your own Apple account. No keys, profiles or signing secrets are included. GitHub Actions usage availability depends on your account and repository.

## A. Upload to GitHub

1. Download and extract the source ZIP on your PC. Open the inner SK-Vision-iPhone-XR9 directory. You should see .github, Checks, Design, SKVision, SKVision.xcodeproj, and README.md.
2. Create a new GitHub repository named sk-vision-iphone-xr9. Private is recommended if you want to keep source private (hosted Actions quota may apply). Do not mix this Xcode source with the existing GitHub Pages website. You can also update your existing iPhone source repository instead, after backing it up.
3. Recommended: install Git for Windows, open PowerShell in the extracted inner directory, then run the commands below. Replace YOUR-USERNAME with your GitHub username. Create an empty repository first, with no generated README if using this sequence.

```powershell
git init -b main
git add .
git commit -m "SK Vision Spatial OS XR 9.0"
git remote add origin https://github.com/YOUR-USERNAME/sk-vision-iphone-xr9.git
git push -u origin main
```

If Git asks for identity, set your own git config user.name and user.email. Sign in through Git Credential Manager when prompted. Never upload your Apple passwords or signing credentials.

Alternative: GitHub Desktop > Add Local Repository (create a repository in the inner directory if required) > Commit all files > Publish repository. Make sure .github/workflows/ios.yml is present on the default branch.

## B. Create the IPA

1. On GitHub, open the repository, then Actions.
2. Enable Actions if prompted. Choose **Build SK Vision XR 9.0**.
3. Click **Run workflow**, select main, then Run workflow again.
4. Wait for regression, Simulator build and iPhone device build. If a step fails, open its log and copy the first meaningful compiler or test error. Do not install an old artifact by mistake.
5. On the completed successful run, scroll to Artifacts and download **SK-Vision-XR9-device**.
6. Extract the artifact archive. The actual file is **SK-Vision-XR9-unsigned.ipa**.

## C. Install with Sideloadly

1. Connect your iPhone by USB, unlock it and confirm Trust This Computer if asked. Use the Apple device drivers required by Sideloadly (see its current installation guidance).
2. Open Sideloadly. Select your connected iPhone; drag the unsigned IPA onto it.
3. Use your Apple ID and use the same bundle identifier/signing identity as the earlier SK Vision installation only if you intend an in-place upgrade. Back up important content first. Otherwise choose a unique bundle identifier for a separate test.
4. Click Start and follow Sideloadly's signing prompts. Use your own Apple account and never enter credentials into GitHub.
5. On iPhone, enable Developer Mode if prompted under Settings > Privacy & Security. Follow the restart confirmation. If necessary, trust your developer account in Settings > General > VPN & Device Management.
6. Open SK Vision, approve only the camera/microphone/motion permissions you want, and test before inserting the phone into the headset. Sideloading with a free Apple account generally requires periodic re-signing.
7. No continuous PC connection is needed after installation for local features. Web media, web tracking model downloads and watch-party signaling need an internet connection.

Official Apple reference: https://developer.apple.com/documentation/xcode/running-your-app-in-simulator-or-on-a-device
GitHub Actions documentation: https://docs.github.com/actions
Sideloadly: https://sideloadly.io/

## D. First-run checklist

- Start without camera and confirm touch/gaze menu, rendering and audio.
- Enable hand tracking and select a large tile. Try Menu, Close, Centre, palm menu and scroll.
- Use World on the dock for Sanctuary; use Menu for the legacy app launcher.
- Test Cricket 2 overs before other formats. Try both batting and bowling, and try the replay between deliveries. Use small controlled movements, seated.
- Play a local H.264 video in Cinema Pro; later test stereo formats.
- Enter a spatial studio, rotate/zoom, then exit.
- Native 6DoF and native speech are opt-in experimental features. Use the older controls if either fails.
- Restart the app and confirm persistent calibration and saved layouts.
- Short sessions first; stop if you notice double vision, discomfort, heat or poor tracking.

If the new source does not compile, please send the full first failing GitHub step and compiler error. This ZIP is not a device-tested signed release.
