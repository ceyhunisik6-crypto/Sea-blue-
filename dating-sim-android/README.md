# Kalp Rotası — Android Dating Simulation

**Kalp Rotası** is a Turkish, single-player dating-simulation game built for Android. It uses fictional adult characters (21+) and branching, consent-respecting, non-explicit relationship stories. It is not a real dating service and does not connect to other players.

## Included

- Tinder-style profile cards with tap controls and swipe gestures.
- Six fictional adult characters with realistic portrait photos loaded securely over HTTPS.
- Mutual-match flow, likes, match list, and character-specific conversation choices.
- Date scenes with three choices each, relationship points, and a saved memory log.
- Player name and discovery preference settings.
- Local game-save state using WebView localStorage.
- Turkish interface, portrait orientation, responsive layout, and Android launcher icon.
- No account, location, contacts, camera, or microphone permission. Internet is used only for HTTPS character portraits; game progress stays on-device.

## Build a debug APK with GitHub Actions

The **Build Kalp Rotası APK** workflow runs on pushes to the `date-simulation-build` branch when this project changes. It reconstructs the compressed interface source, builds `app-debug.apk`, and uploads it as an artifact named `kalp-rotasi-debug-apk`.

1. Open the repository's **Actions** tab.
2. Open the latest **Build Kalp Rotası APK** run.
3. Confirm the run has completed successfully.
4. Download **kalp-rotasi-debug-apk** under Artifacts and extract the ZIP.
5. Transfer `app-debug.apk` to the Android phone and install it. Android may ask you to allow installation from that file manager.

The debug APK is suitable for testing and direct installation. A Play Store release requires a separately managed signing key and a release build; no signing secret is embedded in this repository.

## Local build

Requirements: JDK 17, Android SDK Platform 35, Android Build Tools, and Gradle 8.9.

From this directory run:

```bash
cat app/src/main/assets/index.html.gz.b64.* | base64 -d | gzip -dc > app/src/main/assets/index.html
gradle --no-daemon assembleDebug
```

The APK is generated at `app/build/outputs/apk/debug/app-debug.apk`.

## Project layout

- `app/src/main/java/.../MainActivity.kt` — Android WebView shell.
- `app/src/main/assets/` — compressed game interface source; expanded before build.
- `app/src/main/res/` — launcher icon and theme.

## Manual smoke-test checklist

- Fresh install opens the Turkish onboarding screen.
- Empty name is rejected; valid name and discovery choice are saved.
- Like, pass, and swipe gestures change the active profile.
- Mutual likes appear in matches and open the correct conversation.
- Reply choices append both player and character messages.
- A date invite appears after two conversation turns.
- Each date choice records a date, updates chemistry, and returns to the dates list.
- App restart preserves name, matches, messages, and date history.
- Changing discovery preference filters available characters.
- Reset asks for confirmation and clears local game state.
- Portrait photos load over HTTPS when connected; matching, chat choices, and saved progress stay local.
