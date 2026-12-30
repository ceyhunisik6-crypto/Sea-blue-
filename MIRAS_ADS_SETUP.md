# Miras 3.1 — Google Ad Manager / Ad Exchange setup

## Integrated source
- Android minimum API 24 (Android 7.0+); compile and target API 36.
- Google Mobile Ads SDK 25.6.0 and UMP consent SDK 4.0.0.
- Native Google Ad Manager rewarded-video bridge is wired to consequential Miras 3.1 decisions.
- At most one consequential choice per scene is ad-gated. The other options remain free.
- A gated choice commits only after the native SDK reports an earned reward. Dismissed/failed ads do not change the save.
- Debug APKs use Google's official sample app and rewarded-ad IDs only.

## Before production / Play Store release
1. Use an approved Google Ad Manager network with Ad Exchange access and required app permissions.
2. Register the final app in Ad Manager and create a rewarded ad unit.
3. Supply real IDs during release: `gradle -PgmaAppId=YOUR_APP_ID -PgamRewardedAdUnitId=/NETWORK_ID/AD_UNIT_PATH assembleRelease`.
4. Link a developer website in the Play Store listing.
5. Generate `app-ads.txt` inside Ad Manager after Ad Exchange is linked. Publish Google's exact generated contents at the root of the linked developer website; do not invent seller IDs.
6. Publish consent messages for target regions in Privacy & messaging. UMP checks consent at startup and exposes privacy settings when required.
7. Complete Play Console app content, Data safety, ads declaration, privacy policy, store listing, target API and testing requirements.
8. Build with the permanent release keystore and preserve the package/signing identity for later updates.

## Debug test IDs
- App ID: `ca-app-pub-3940256099942544~3347511713`
- Rewarded unit: `/21775744923/example/rewarded`
- These test IDs earn no revenue and must not ship in production. Release builds refuse to run without real account IDs.

SDK integration alone does not grant Ad Exchange access or approve the app. Live fill depends on the publisher's approved account, app registration, ad-unit setup, consent messages, app-ads.txt and Google review. The debug APK is for development/testing, not Play Store release.