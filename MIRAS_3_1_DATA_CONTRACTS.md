# MIRAS 3.1 — Data Contracts and Save Schema

**Status:** Normative schema with runtime adapters implemented for the current Miras 3 save; full storage round-trip validation remains open. Migration tests run on cloned data and do not modify the source object.

## 1. Root save envelope

```json
{
  "storageVersion": 2,
  "slot": 1,
  "gameMode": "miras3-preview",
  "player": { "id": "stable-player-id", "displayName": "Player", "ageMonths": 216 },
  "miras3": {
    "schemaVersion": 1,
    "contentVersion": "pack-1",
    "graphVersion": 1,
    "careerId": "law",
    "episode": {},
    "story": {},
    "economy": {},
    "world": {},
    "characters": {},
    "consequences": {},
    "lifeHub": {},
    "journal": {}
  }
}
```

`storageVersion` belongs to the existing application envelope. The Miras 3 schema has its own version and must not be conflated with the storage version.

## 2. Enumerations

- `domainId`: `law | police | underworld | trade | bureaucracy | press | ruin`
- `factionRole`: `ally | creditor | handler | target | traitor_mark`
- `consequenceStatus`: `pending | fired | expired_to_fallback | cancelled_by_seal`
- `ruinStatus`: `stable | warning | restricted | dark_break | recovery_offer | recovering | stabilized`
- `stance`: `supportive | guarded | hostile | transactional | compromised | unknown`

The old `public` career is not automatically equal to `police`; the content route chooses the correct domain for each scene. `trade` and `bureaucracy` are distinct domains.

## 3. World packet

```json
{
  "id": "law_opposing_counsel",
  "careerId": "law",
  "domainId": "law",
  "factionId": "opposing_firm",
  "factionRole": "target",
  "entryTrigger": {
    "anyFlags": ["client_sold"],
    "allFlags": [],
    "requiredStains": [],
    "forbiddenStains": [],
    "requiredSceneIds": [],
    "minLoyalty": {},
    "minLeverage": {}
  },
  "lexicon": {
    "statusSignifier": ["opposing counsel", "case lead"],
    "threatPattern": ["Authored domain-specific threat"],
    "excuseOrFlattery": ["Authored domain-specific line"],
    "betrayalCost": ["client trust", "bar standing"]
  },
  "pastEcho": [{
    "id": "opposing_firm_remembers_sale",
    "when": { "flags": { "client_sold": true } },
    "turn": {
      "speaker": "opposing_counsel",
      "emotion": "cold",
      "line": "Authored memory-specific line",
      "echoRef": "client_sold"
    }
  }],
  "exitSeal": {
    "unlocks": ["law:opposition_channel"],
    "locksForever": ["law:client_confidentiality"],
    "shiftsDomainTo": "press"
  }
}
```

Validation:
- every ID is globally unique;
- `domainId` and `factionRole` belong to the enumerations;
- the faction exists and belongs to the declared route/world;
- entry conditions reference flags/scars/stains that have a writer or are explicit initial state;
- every speaker exists in route cast or in the declared external cast registry;
- every `exitSeal` target is a declared door/domain;
- no packet can open a door sealed by a higher-priority permanent seal.

## 4. Scene and continuity card

```json
{
  "id": "law_014_counter_table",
  "careerId": "law",
  "chapter": 14,
  "nodeType": "bottleneck",
  "domainId": "law",
  "worldPacketIds": ["law_chambers", "law_opposing_counsel"],
  "title": "Karşı Masanın Bedeli",
  "location": "Adliye koridoru",
  "opening": "Authored scene prose",
  "conflict": "Authored central conflict",
  "turns": [{
    "id": "turn_01",
    "speaker": "selin",
    "emotion": "guarded",
    "line": "Authored dialogue",
    "echoRef": "client_sold",
    "cameraFocus": "selin",
    "stance": "hostile",
    "reactionFlag": "client_sold"
  }],
  "continuity": {
    "triggeringDecisionIds": ["law_client_sale"],
    "returningNames": ["Selin", "Murat"],
    "permanentSeals": ["law:client_confidentiality"],
    "unresolvedThreads": ["client_complaint", "sealed_evidence"],
    "nextBottleneckId": "law_020_final_review",
    "variantKeys": ["client_sold", "witness_silenced"],
    "fallbackEdgeId": "law_014_default"
  },
  "choices": []
}
```

## 5. Choice/effect contract

A choice must carry stable identity and narrative consequences. Monetary effects are optional.

```json
{
  "id": "law_client_sale",
  "critical": true,
  "title": "Dosyayı karşı masaya sat",
  "detail": "Güçlü bir ortaklık teklifi alırsın; müvekkil güvenini kaybedersin.",
  "outcome": "Authored immediate outcome",
  "requires": {
    "flags": { "case_opened": true },
    "minLeverage": {},
    "maxHeat": 80
  },
  "mutateState": {
    "flags": { "client_sold": true },
    "stainsAdd": ["client_betrayal"],
    "grudgesAdd": [{ "personId": "client", "causeId": "law_client_sale", "severity": 70 }],
    "loyalty": { "opposing_firm": 12, "bar_bureau": -18 },
    "doors": {
      "unlock": ["law:opposition_channel"],
      "lockForever": ["law:client_confidentiality"]
    }
  },
  "pendingConsequences": [{
    "id": "client_files_complaint",
    "triggerAfterTurns": 3,
    "conditionFlags": { "client_sold": true },
    "injectTurn": {
      "speaker": "selin",
      "emotion": "hostile",
      "line": "Authored delayed reaction"
    },
    "forceBranch": "law_014_counter_table",
    "mutateState": {
      "flags": { "client_complaint": true },
      "stainsAdd": ["professional_misconduct_allegation"]
    },
    "fallback": {
      "flags": { "client_complaint_delayed": true }
    }
  }],
  "exitSeal": {
    "unlocks": ["law:opposition_channel"],
    "locksForever": ["law:client_confidentiality"]
  }
}
```

The implementation must reject critical choices with no delayed consequence and no meaningful door/branch mutation. A pure numeric delta is not a narrative trace.

## 6. Economy state

```json
{
  "liquidCash": 350000,
  "vaultReserve": 900000000,
  "restrictedVaultReserve": 0,
  "dirtyMoney": 0,
  "bankBalance": 12000000,
  "investments": [],
  "assets": { "property": [], "business": [], "vehicles": [] },
  "liabilities": {
    "debts": {},
    "guarantees": {},
    "arrears": {}
  },
  "heat": 8,
  "stain": [],
  "leverage": {},
  "loyalty": {},
  "grudges": [],
  "scars": [],
  "ruin": { "status": "stable", "evidence": [], "recoveryOffers": [] },
  "journal": []
}
```

Rules:
- `netWorth` is derived on demand; do not store a second authoritative total.
- `restrictedVaultReserve` is unavailable liquidity but remains an asset until legally forfeited.
- only explicit freeze/seizure evidence can restrict vault funds;
- ordinary scene expenses may draw only from permitted liquid sources and must state their amount and reason;
- no automatic loan creation for routine shortfalls;
- no negative asset balances;
- every balance mutation is journaled with `sourceEventId`, `before`, `delta`, `after`, `reason`, and `turn`.

## 7. Consequence queue

```json
{
  "id": "law_consequence_client_complaint",
  "sourceChoiceId": "law_client_sale",
  "createdAtTurn": 11,
  "triggerAtTurn": 14,
  "expiresAtTurn": 16,
  "conditionFlags": { "client_sold": true },
  "injectTurn": {},
  "forceBranch": "law_014_counter_table",
  "mutateState": {},
  "fallback": {},
  "status": "pending",
  "idempotencyKey": "law_client_sale:client_files_complaint"
}
```

A delay must be an integer from 2 through 6. Every expired event resolves through `fallback` and is journaled. Consequences must not create unbounded recursion: a consequence-created consequence has a maximum depth and a declared root source choice.

## 8. Save migration rules

Migration functions are pure and version-stepped:
- `migrateV0ToV1`: wrap the old Miras 3 payload in the new root schema; preserve old keys under `legacy`.
- `migrateV1ToV2`: map `resources.cleanMoney` to `economy.liquidCash`; map `dirtyMoney`, `debt`, `heat`, `stain`, `leverage`, `loyalty`; retain the original resource object under `legacy.resources`.
- `migrateV2ToV3`: add vault reserves, restrictions, grudges, scars, ruin state and economic journal; seed them with safe neutral defaults.
- `migrateV3ToV4`: convert consequence timing to story turns, preserve old event IDs and add idempotency keys.
- `migrateV4ToV5`: add graph version, continuity journal and route content manifest.
- Unknown newer versions are read-only; never downgrade them.

Migration must run on a clone. It returns `{ ok, migratedSave, errors, warnings, sourceVersion, targetVersion, checksum }`. Persist to a new storage key first. Keep the source key until reload validation succeeds.


## 9. Runtime implementation notes

The current Miras 3.1 runtime keeps the original Miras 3 `resources` and `hub` objects as the compatibility source while adding `m.economy`, `m.storyGraph` and `m.characters`. `Miras3SaveAdapter.migrateSave` is copy-on-write and is called from `migrateStorySave`. The source record is preserved; old schema data is not deleted.

The current legacy bridge covers liquid cash, dirty money, bank balance, debts, heat, stains, leverage, loyalty, property, business, vehicle and investment summaries. New fields such as vault reserve, restricted reserve, grudges, scars and ruin evidence live in the new economy object.

Important boundary: the save-adapter regression tests prove pure migration and source preservation. They do not yet prove an Android localStorage reload, crash recovery or full device-level save/restore cycle. Do not claim those as complete until an emulator/device persistence test passes.
