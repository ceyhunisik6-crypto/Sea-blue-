# MIRAS 3.1 — Self-Audit and Release Gates

## Status vocabulary

- **PASS:** executable test has run and produced an auditable result.
- **FAIL:** a reproducible defect exists.
- **BLOCKED:** required runtime, emulator, data or test fixture is unavailable.
- **NOT RUN:** no test has been executed.

Documentation statements are not test evidence.

## Eight mandatory audits

| # | Area | Required executable checks | Release block condition |
|---|---|---|---|
| 1 | Decision priority | Same starting state + different critical choices must yield different branch, seal, faction, character or evidence states | only numeric deltas differ |
| 2 | Ruin balance | Billion-scale reserve + routine cost cannot enter ruin; explicit asset freeze can; chosen reckless investment can; low liquidity plus severe-cost chain can | any unexplained or single ordinary-cost ruin |
| 3 | Causality | every critical/dirty choice has 2–6 turn consequence or meaningful branch/door seal; every event fires or falls back exactly once | silent expiry or duplicate mutation |
| 4 | World isolation | domain lexicons, cast and voice uniqueness; repeated dialogue lint; route/domain allowlist | shared generic threat/dialogue templates |
| 5 | Reachability | graph traversal from each career start; every required/conditional edge reachable in at least one valid state; all nodes have fallback | orphaned node or impossible requirement |
| 6 | Reference hygiene | global IDs, speakers, cast, env, domains, factions, flags, doors, economy effect types, bounded debt/interest | unresolved reference or unbounded loop |
| 7 | Save and lifecycle | copied v2/v3 saves migrate without data loss; unknown newer version read-only; mini-event deck stable; stopTyping/dispose/reducedMotion tests | source save overwritten or resource leak |
| 8 | Honest completeness | compare manifest vs implemented scenes, tests, runtime and device QA; no optimistic status aliases | count/status claims exceed evidence |

## Required property-based fixtures

1. `wealth_shield_1b`: vault reserve 1,000,000,000; ordinary costs over many turns; ruin remains stable.
2. `freeze_then_recover`: documented restriction; dark break; partial restoration; permanent scar remains.
3. `reckless_capital_burn`: explicit user-selected high-risk loss; ruin evidence points to choice.
4. `fragile_three_costs`: low liquidity and three severe costs; only then ruin becomes eligible.
5. `critical_consequence_idempotency`: retrying a choice/event does not duplicate effects.
6. `expired_event_fallback`: condition becomes impossible; fallback branch resolves once and writes history.
7. `client_sale_branch`: sold-client and protected-client timelines reach different bottleneck variants.
8. `partner_frame_branch`: bribe + partner framing forces inspection testimony variant.
9. `father_letter_branch`: opened, hidden and handed-over letter states remain distinct at later bottlenecks.
10. `save_migration_v2_to_current`: flags, debt, cash, history, family, phone and hub state are preserved.
11. `unknown_future_save_read_only`: newer schema cannot be overwritten by older client.
12. `graph_reachability_all_routes`: each career's graph has start-to-ending paths for clean, dirty, betrayal and conditional route classes where authored.

## Current verified baseline

- Existing Miras 3.0 candidate had 8 routes, 120 authored scenes and 360 choices.
- Previous CI built APK and ran existing regression suites.
- The previous candidate was debug/test signed.
- Real Android device visual QA was not completed.
- Miras 3.1 runtime integration is present on `miras-3-1-diverse-careers-2026-12-29` and has a successful CI run: `52622417021` (commit `4822ab4f9a12018eee39cb8e0c39c200b68f023c`).

## Required report format per development pass

| Check | Status | Evidence / test name | Defect | Repair | Retest |
|---|---|---|---|---|---|
| Decision priority | NOT RUN | — | — | — | — |
| Ruin balance | NOT RUN | — | — | — | — |
| Causality | NOT RUN | — | — | — | — |
| World isolation | NOT RUN | — | — | — | — |
| Reachability | NOT RUN | — | — | — | — |
| Reference hygiene | NOT RUN | — | — | — | — |
| Save/lifecycle | NOT RUN | — | — | — | — |
| Completeness | NOT RUN | — | — | — | — |


## Current Miras 3.1 test result

**CI run:** [52622417021](https://github.com/ceyhunisik6-crypto/Sea-blue-/actions/runs/52622417021) — success.

Verified:
- runtime module presence and dependency order;
- JavaScript syntax for all loaded modules and test suites;
- existing Miras 2/3 regression suites;
- 120 unique scene questions, 120 cast-owned question references and 360 stable branch keys across the first 15 chapters;
- 40 manually authored character-dialogue scenes for chapters 11–15 and 120 unique NPC dialogue lines;
- all 120 choices in chapters 11–15 were individually simulated; all 120 delayed character reactions fired exactly once;
- choice semantics no longer use option position as a proxy for betrayal; harmful choice types declare their stain/grudge effects;
- copy-on-write migration on copied Miras 3 save fixtures, preserving the source record and prior career fields;
- billion-scale vault reserve protection against repeated routine costs;
- evidence-backed asset restriction, explicit player-accepted capital loss and persistent ruin scar;
- routine cashflow shortfall does not silently create an interest-bearing creditor loan;
- Android debug APK built, archive integrity checked, package/version/label and new module embedding verified.

Artifact: [Miras-3.1-Integration-Test-APK](https://github.com/ceyhunisik6-crypto/Sea-blue-/actions/runs/52622417021/artifacts/18186063925). APK SHA-256: `476a77c4213e758f8aa092f1c4af2b5ddd49eaeda3c23261701c7ff5b0d0142a`. Metadata: package `com.miras.kariyer.preview`, versionName `3.1.17`, versionCode `3117`, app label `Miras 3.1 Integration Test`.

## Revised eight-audit matrix

| # | Area | Current status | Evidence / limitation |
|---|---|---|---|
| 1 | Decision priority | **PARTIAL** | 120 scene-specific choices have semantic branch types, state traces and personal delayed outcomes. Full later-scene arrival variants at all bottlenecks remain unfinished. |
| 2 | Ruin balance | **PARTIAL** | Tests prove billion-reserve protection, documented freeze and explicit capital-loss ruin; a full fragile-liquidity three-heavy-cost property test and long-duration balancing remain open. |
| 3 | Causality | **PASS for first-pack 11–15 choices** | All 120 choice consequences were scheduled and fired once in the regression fixture. Full season chain persistence remains open. |
| 4 | World isolation | **PARTIAL** | 24 existing packets pass the adapted domain/role/lexicon validator; deeper route-wide NPC voice and vocabulary audit across every scene remains open. |
| 5 | Reachability | **PARTIAL** | References and declared seals validate. Complete graph reachability across all 40-season clean/dirty/betrayal/conditional paths is not yet implemented. |
| 6 | Reference hygiene | **PASS for loaded first-pack modules** | Runtime validators and regressions pass route cast, dialogue, domains, IDs, packet schema and authored branch references. Full-season references await future content. |
| 7 | Save/lifecycle | **PARTIAL** | Clone-based migration and old-field retention pass. Android localStorage reload/crash recovery, mini-event deck round-trip and physical scene lifecycle QA remain open. |
| 8 | Completeness honesty | **PASS** | Current report states 120/320 season chapters, test APK status and outstanding device/graph work; no production release is claimed. |

## Remaining release blockers

1. Full 40-chapter weave-and-bottleneck graph and branch-specific arrival scenes.
2. Remaining 200 planned season chapters and their continuity cards.
3. Full fragile-liquidity three-cost ruin tests and long-run economic simulation.
4. Android storage round-trip/recovery tests against copied user save fixtures.
5. Real device or emulator UI, touch, scroll, resize, performance and save/load QA.
6. Production signing/release pipeline; current APK is debug-signed and for integration testing only.
