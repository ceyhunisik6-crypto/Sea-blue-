# Miras — Android

Miras is maintained in this folder as a separate Android project. Other applications in this repository are kept untouched.

## Build and download

The workflow at `.github/workflows/miras-android.yml` restores the game source, applies the verified game fixes, ending updates and route graph, runs the JavaScript regression suite, builds the Android APK, and verifies its package, embedded HTML hash and APK signature.

After a successful run, download the APK from the corresponding GitHub Release or the Actions artifact named `Miras-Android-v0.6-N` (where `N` is the run number).

## Technical notes

- Package: `com.miras.oyun`
- CI version: `0.6.N` (version code `500 + N`, where `N` is the GitHub Actions run number)
- Minimum Android: 6.0 (API 23)
- The current CI output is a debug-signed APK. The signing identity is not stable between GitHub-hosted runners, so an update may require uninstalling the previously installed debug APK. Do not use it as a Play Store production release.
- Three.js is currently loaded from jsDelivr. The narrative interface works without that CDN, but the 3D scene requires internet access.
- Device installation, Android lifecycle and long-term save persistence still require a physical-device test; CI checks packaging and automated logic, not a real handset.


## Decision economy

Choices that spend money are disabled when the current cash balance is insufficient. The decision handler checks affordability again so calling the handler directly cannot spend funds the player does not have. CI app versions are `0.6.N`, where `N` is the GitHub Actions run number.


## Conditional decisions

Some later decisions require earlier evidence, a family meeting, or a prior conversation with the uncle. Locked choices explain which condition has not yet been met. The decision handler enforces the same rules as the visible buttons.


The build workflow uses the versioned compressed patch/test snapshots in `miras-android/patches/patch_game_html.py.gz` and `miras-android/tests/regressions.cjs.gz`; it decompresses them into the CI runner, syntax-checks the patch, and tests the exact HTML embedded in the APK.


The final chapter also reports which legacy path was chosen: transparent family foundation, centralized control, or an independent life. CI runs dedicated checks for all three outcomes.


## Branching story

At age 18, the selected path now opens one exclusive age-19 chapter: university, first day in the family company, or a new independent life. Each route has three decisions and rejoins the shared story at age 20. Each campaign visits 16 scenes. Existing v0.5 saves are migrated past the new branch nodes without losing the saved character state.
