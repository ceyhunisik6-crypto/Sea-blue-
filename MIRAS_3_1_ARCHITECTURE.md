# MIRAS 3.1 — Narrative, World, Economy and Presentation Architecture

**Status:** Runtime integration baseline implemented and CI-verified for the 15-chapter first pack; full 40-chapter weave and device QA remain open.
**Base:** Miras 3.0 branch `miras-3-0-fix-pass-2026-12-29`, commit `3fe5c6c0437a125d511266796b73c00d9319b0e5`.
**Principle:** Decisions change allegiance, evidence, access, identity and future scenes before they change money.

## 1. Product invariants

1. Ordinary scenes do not charge money by default.
2. A large reserve protects against ordinary local costs. Ruin requires an explicit destructive decision, an evidenced asset restriction/seizure, or a documented sequence of severe costs while the character is already fragile.
3. Ruin is a recoverable story state, not a game-over state. Recovery leaves a permanent scar.
4. Critical choices must leave a durable trace: a queued consequence, a branch/door mutation, or both.
5. Every scene carries a career identity, a domain, a world packet, a continuity card and a versioned stable ID.
6. Branch convergence may reuse a bottleneck scene, but its cast, evidence, leverage, conflict, dialogue and choice availability must be derived from the player's recorded history.
7. A choice may change a later scene, not only a numeric stat.
8. Legacy saves are never overwritten by migration until the migrated copy passes validation.

## 2. Bounded contexts and module ownership

| Module | Owns | Must not own |
|---|---|---|
| `Miras3Contracts` | enums, schemas, version IDs, validators | gameplay side effects |
| `Miras3SaveAdapter` | backup, migration, compatibility adapters | narrative decisions |
| `Miras3World` | world packets, factions, domain lexicons, doors, echoes | bank balances |
| `Miras3Economy` | liquid cash, vault, restrictions, liabilities, net worth, ruin eligibility | scene text |
| `Miras3StoryGraph` | scene nodes, edges, bottlenecks, conditions, branch selection | DOM rendering |
| `Miras3Consequences` | delayed consequence queue and idempotent mutations | presentation timing |
| `Miras3Characters` | relationships, grudges, loyalties, knowledge, secrets | money arithmetic |
| `Miras3Presentation` | turns, camera focus, transitions, reduced motion, dispose | save migration |
| `Miras3Content` | authored route packs, continuity cards and dialogue | shared generic prose |
| `Miras3Audit` | graph reachability, references, effects, economy invariants | silent content repair |

Existing `miras3-engine.js`, `miras3-ui.js`, `miras-world.js`, `miras-consequences.js` and `miras3-hub.js` will be integrated behind adapters. They will not be deleted or renamed in the first migration stage.

## 3. Runtime dependency graph

```mermaid
flowchart TD
  UI[Miras3Presentation / UI] --> Engine[Miras3Engine Facade]
  Engine --> Graph[Miras3StoryGraph]
  Engine --> World[Miras3World]
  Engine --> Economy[Miras3Economy]
  Engine --> People[Miras3Characters]
  Engine --> Queue[Miras3Consequences]
  Engine --> Save[Miras3SaveAdapter]
  Content[Miras3Content Packs] --> Contracts[Miras3Contracts]
  Content --> Graph
  World --> Contracts
  Economy --> Contracts
  People --> Contracts
  Queue --> Contracts
  Graph --> Audit[Miras3Audit]
  World --> Audit
  Economy --> Audit
  Queue --> Audit
  Save --> Audit
```

The engine is the only orchestration boundary. UI code requests an action; the engine validates it, computes a deterministic state transition, stores the event, validates the resulting state, then tells presentation what to render.

## 4. Scene lifecycle — decision-first transaction

1. Resolve the next scene from the story graph using route, history flags, stains, grudges, leverage, faction loyalty, evidence and sealed doors.
2. Build a scene context from one or more world packets. The selected packet owns domain vocabulary and faction stance.
3. Resolve each character's knowledge and stance. A character may react only to information they could plausibly know.
4. Render authored `turns[]` and available choices. Hidden choices remain hidden; disabled choices explain their unmet requirement.
5. On selection, validate stable choice ID, requirements, affordability and critical trace.
6. Apply the choice as one transaction: state mutations, door changes, character changes, economy journal entry and delayed consequences.
7. Record the continuity card and history event.
8. Resolve immediate echoes and any due delayed consequence.
9. Select the next node using branch priority and explicit fallback rules.
10. Persist the new state atomically. If validation fails, restore the pre-choice snapshot.

A failed transaction changes nothing. Replaying the same event ID is idempotent.

## 5. Weave-and-bottleneck narrative topology

A career is not a 72-node linear list and not a full binary tree. Each route uses:
- 6–8 bottleneck nodes at major dramatic turns;
- 2–4 scene local pockets for betrayals, investigations, family politics or recovery;
- branch-specific entry scenes and dialogue variants before a bottleneck;
- permanent seals for choices that truly close a relationship, faction or method;
- one canonical bottleneck scene ID with a history-derived variant key, so save continuity does not fragment.

A bottleneck is not a reset. It receives `arrivalProfile`: prior choices, current allies, enemies, open cases, discovered clues, unresolved promises, scars and available leverage. Its authored variants change material facts and options, not merely a line of flavour text.

### Required scene continuity card

Every scene must declare:

- `triggeringDecisionIds[]`: decisions that make this scene reachable;
- `returningNames[]`: characters/factions/stains that return;
- `permanentSeals[]`: paths that this scene closes;
- `unresolvedThreads[]`: secrets/promises that remain open;
- `nextBottleneckId`: the next convergence target;
- `variantKeys[]`: history facts that alter the scene;
- `fallbackEdgeId`: safe, authored route if no special condition matches.

No chapter is accepted without a continuity card.

## 6. Economy and ruin architecture

The economy uses separate asset and liability ledgers:
- liquid cash;
- protected vault reserve;
- restricted/frozen reserve;
- dirty funds;
- bank deposits;
- market investments;
- property/business/vehicle assets;
- secured and unsecured debt;
- guarantees and contingent liabilities;
- monthly committed costs.

`netWorth` is derived, never trusted as an independently editable balance:
`liquidCash + vaultReserve + restrictedVaultReserve + bank + investments + property + business + vehicles - liabilities`.
Restricted reserves remain assets in net worth but are unavailable liquidity.

### Ruin eligibility

Ruin is evaluated only at explicit checkpoints. At least one of these evidence-backed predicates must be true:
- `player_burned_capital`: a deliberate high-risk action exceeded the configured loss threshold;
- `assets_restricted_by_authority`: a valid legal/institutional event restricted access to assets;
- `fragile_after_severe_costs`: liquidity was already fragile and a configured sequence of 2–3 severe costs occurred.

A high reserve blocks the ordinary-cost path. It does not block an explicit, justified freeze or seizure. The engine records amount, cause, authority/event, duration, affected asset IDs and appeal/recovery route. No unexplained percentage drain is permitted.

Ruin states: `warning` -> `restricted` -> `dark_break` -> `recovery_offer` -> `recovering` -> `stabilized`. Every completed dark break adds `ruin_scar`; the scar remains after recovery.

No recurring expense is converted into an interest-bearing loan automatically. An unpaid invoice becomes an arrear. Debt is created only by a signed credit/guarantee, a chosen refinancing action, or an authored consequence with explicit creditor and terms.

## 7. Consequence event contract

Every critical/dirty choice declares one or more delayed events with a delay of 2–6 story turns. Each event contains:
- stable event and source choice IDs;
- due turn and expiry/fallback policy;
- optional condition flags and state predicates;
- authored injected turn or forced branch;
- typed mutations;
- optional door/faction/relationship changes;
- idempotency key and audit rationale.

If a condition expires, it must resolve to an authored alternate outcome; it must not disappear without a trace. The event journal records `pending`, `fired`, `expired_to_fallback` or `cancelled_by_seal`.

## 8. Presentation contract

Presentation receives scene data; it does not invent story or effects. A turn may contain:
`speaker, emotion, line, echoRef, cameraFocus, stance, reactionFlag`.

Character speech is hand-authored for critical scenes. No template is allowed to repeat the conflict question as dialogue or paraphrase the first choice as a character response.

On every transition:
- stop typing and pending text callbacks;
- stop scene audio/walk loops;
- dispose scene-owned geometries, materials and textures once;
- release listeners/timers owned by that scene;
- obey `reducedMotion`;
- never dispose shared/global resources owned by the application shell.

## 9. Save and migration boundary

Storage envelope version and Miras 3 domain schema version are separate:
- `storageVersion`: local storage envelope compatibility;
- `miras3.schemaVersion`: domain save contract;
- `miras3.contentVersion`: content pack compatibility;
- `miras3.graphVersion`: scene graph compatibility.

Migration is copy-on-write:
1. read raw save;
2. create a byte-for-byte backup entry;
3. parse into a detached object;
4. map legacy aliases without deleting originals;
5. normalize missing optional collections;
6. derive net worth and validate balances;
7. run references and graph-state checks;
8. persist migrated save to a new key;
9. only after successful reload and checksum validation, mark it active.

If any check fails, retain the original save and open recovery mode. Never silently reset a save.

## 10. Implementation gates

- Gate 0: architecture and schema files committed; no live gameplay mutation.
- Gate 1: pure contracts, save adapter and invariant tests.
- Gate 2: economy ledger and ruin/recovery simulation tests.
- Gate 3: story graph resolver, reachability tests and branch-weave test fixtures.
- Gate 4: world packet and consequence integration.
- Gate 5: route content rewrite and continuity audit.
- Gate 6: presentation lifecycle and Android visual/device QA.
- Gate 7: release candidate build, migration rehearsal against copied real saves, full regression and APK verification.

A gate cannot be marked complete by documentation alone. It requires executable tests and an auditable result.


## 11. Integration status (29 December 2026)

Implemented on branch `miras-3-1-diverse-careers-2026-12-29`:
- Runtime contracts and legacy world-packet adapter are loaded by the Android page.
- Protected wealth/economy module is connected through a Miras 3.1 compatibility layer.
- History graph decision journal, branch keys, permanent seals and delayed personal character echoes are connected to choice commits.
- Copy-on-write Miras 3 save migration is called from the existing slot migration boundary.
- Every one of the 120 first-pack authored scenes has a distinct question, route-cast question owner and stable branch trace.
- Chapters 11–15 across eight careers use 40 individually authored NPC dialogue scenes and 120 unique character lines.
- All 120 choices across those 40 scenes were simulated in the Miras 3.1 regression suite; each queued and fired its own delayed character reaction.
- The legacy 3.0 release workflow is excluded from this integration branch. The 3.1 workflow builds a test artifact only and does not publish a release.

Verified CI run: `52622417021`, commit `4822ab4f9a12018eee39cb8e0c39c200b68f023c`. Test APK: `3.1.17`, versionCode `3117`, package `com.miras.kariyer.preview`, label `Miras 3.1 Integration Test`.

Still open:
- The 6–8 major bottleneck network and history-conditioned scene variants across the full 40 chapters are not fully authored. Current branch keys, seals and delayed turns form the first causal layer; they are not the finished weave graph.
- The full season remains 120/320 authored chapters; 200 chapters are still planned.
- Physical Android device visual/touch/performance QA has not been performed.
- Real slot storage round-trip migration and recovery rehearsal remains to be tested in Android runtime.
- This APK is a debug-signed integration test artifact, not a production or Play Store build.
