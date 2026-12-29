# Miras 2.0 — Cinematic Career Edition

Miras Kariyer is a standalone, offline-first 2D illustrated career, city and underworld life simulation. It is built as a separate Android package so installing it does not remove the earlier Miras app or overwrite its local saves.

## Build and download

The workflow `.github/workflows/miras-career-android.yml` restores the original game payload, applies the uses the versioned career HTML and local scene assets directly, then runs the full simulation and Android package verification. It runs the original legacy-ending tests and the career simulation regression suite before building the Android APK. The workflow verifies the package identity, version, source hashes, included local scene assets, APK archive and Android signature.

After a successful run, use the matching GitHub Release or Actions artifact named `Miras-Kariyer-Android-v1.1-N`, where `N` is the GitHub Actions run number.

## Game scope

- Eight career starts, with distinct professional, entrepreneurial, political and underworld paths.
- 72 main story chapters, with branching choices, campaign consequences and multiple possible endings.
- A pool of 200 authored mini-events; the game selects events according to age, career, relationships, district influence, faction standing and prior decisions. A single campaign does not play every mini-event.
- Eight city districts and six competing power groups/factions.
- Political council and negotiation scenes, faction relationships, local support, police/legal pressure, territory influence and rivalry systems.
- Relationships, family, home/property, businesses, career progression, personal setbacks, injuries, investigation and recovery systems.
- Failure is supported: players can lose money, status, work, allies or influence and can rebuild rather than being guaranteed success.
- Illustrated 2D SVG characters with articulated body parts, CSS walk/talk/idle motion and scene transitions. Character movement, arrival and interaction are represented in the scene rather than only swapping dialogue text.
- Local SVG backgrounds for city, office, garage, court, stadium, street, restaurant, council, home and media scenes.
- Local game scripts and scene assets; no internet permission is required for normal play.
- Save-slot persistence and in-game backup/restore controls.

## Android details

- Application ID: `com.miras.kariyer`
- Namespace/activity: `com.miras.oyun.M`
- CI version: `1.1.N` (version code `2000 + N`)
- Minimum Android: 6.0 (API 23)
- The new app is deliberately installed alongside the previous Miras package. It does not automatically import the old app's save file.
- The current GitHub CI output is debug-signed with the runner's debug certificate. It is suitable for testing, not Play Store production. Do not uninstall the old Miras app to install this one; both packages can coexist. The new package is `com.miras.kariyer`.
- CI checks automated game rules and APK integrity. It does not substitute for a final physical-device test across different Android phones, GPU drivers, screen sizes and lifecycle conditions.

## Quality gates

The workflow syntax-checks and runs the legacy ending regression suite and the career depth tests against the same HTML source embedded into the APK. The career tests check all eight career starts, story/event pools, district/faction state, city and political systems, character scene animation hooks, save/restore, resource guards, legal/conflict outcomes and 720,000 simulated main-story decisions. The packaged HTML and all scene files are checked against the source build; the APK archive and signature are verified.

## Miras 2.0 cinematic foundation (preview branch)

This branch adds two local runtime modules without introducing network dependencies:

- `miras-audio.js`: gesture-unlocked Web Audio layer with scene-specific low-level ambience, procedural footstep foley while actors walk, dialogue/choice cues, rain ambience hooks, mute handling and visibility cleanup.
- `miras-narrative.js`: stable choice memory, facts/promises/open threads, delayed consequence scheduling, career/skill/stat/relationship/cash conditions and graph validation.
- The career choice handler now honours explicit `nextSceneIndex` routes rather than always advancing linearly.
- Android CI checks both modules, executes dedicated regression tests and compares their exact packaged hashes with source.

Important scope boundary: the current 72-scene narrative content has NOT yet been replaced by eight fully authored 72-chapter career campaigns. The new runtime is groundwork for that content migration. The procedural sounds are synthesized effects/ambience, not final recorded Foley or a composed soundtrack. The preview is not a Play Store release candidate until story content, original audio assets, visual polish, monetization setup, accessibility, device testing and store compliance gates are completed.

### Required Miras 2.0 production gates

1. Eight distinct career story packs, each with long-form scenes, profession-specific objectives and different consequences.
2. Branch-aware continuity tests, reachable endings, dead-end detection and save migration tests.
3. Original scene art, character wardrobe/expressions, camera composition, transitions and scene-specific audio assets.
4. Optional rewarded ads only after an explicit player choice at natural breaks; no ad-gated mandatory story outcomes.
5. Privacy policy, Data safety declaration, content rating, stable production signing, Play Console internal/closed testing and Android vitals review.
