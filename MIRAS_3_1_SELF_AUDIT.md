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

## Current verified baseline (from previous branch CI; not evidence for 3.1)

- Existing Miras 3.0 candidate had 8 routes, 120 authored scenes and 360 choices.
- Previous CI built APK and ran existing regression suites.
- The previous candidate was debug/test signed.
- Real Android device visual QA was not completed.
- No Miras 3.1 schema, ruin shield, branch weave or migration implementation is marked PASS yet.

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
