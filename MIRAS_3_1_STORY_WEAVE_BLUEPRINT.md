# MIRAS 3.1 — Career Weave and Continuity Blueprint

**Purpose:** Replace repetitive linear career chapters with authored route identity, local branch pockets and history-aware bottlenecks. The first 15-chapter runtime now has route-specific questions, character-owned dialogue, semantic choice classes, permanent seals and delayed personal reactions. The complete 40-chapter bottleneck network remains a blueprint and is not yet fully implemented.

## 1. Route topology

Each 40-scene career season is planned as 6–8 dramatic bottlenecks and 2–4-scene local pockets. The first release can expose a 15-scene pack, but its final bottleneck must preserve open threads for the next pack.

Suggested 40-scene topology:
- 1–5: origin, family, entry into career, first ethical/loyalty test;
- 6–10: local pocket A, first betrayal/evidence/asset thread, bottleneck 1;
- 11–15: counter-move, relationship break, bottleneck 2 and pack release;
- 16–20: local pocket B, retaliation or institutional response, bottleneck 3;
- 21–25: legacy secret / conspiracy / family cost, bottleneck 4;
- 26–30: local pocket C, collapse or consolidation, bottleneck 5;
- 31–35: final alliance, revenge or recovery offer, bottleneck 6;
- 36–40: final convergence with route-specific ending and permanent scars/seals.

Bottleneck scenes converge by stable node ID, not by erasing history. Each node has several authored arrival variants.

## 2. Domain identity by route

| Career | Primary domain | Secondary domains | Signature pressure | Distinctive long arc |
|---|---|---|---|---|
| Law | law | press, bureaucracy, ruin | confidentiality, evidence, bar standing | client sale, opposing table, disciplinary risk |
| Public / police | police | law, bureaucracy, press | warrant, record integrity, informant safety | bribe, evidence deletion, internal inspection, partner betrayal |
| Underworld | underworld | trade, law, ruin | debt ledger, succession, family secrecy | sealed father letter, faction war, independent cell |
| Athlete | trade (contracts) | press, ruin | injury, agent, club leverage | agent betrayal, contract lock, career/health bargain |
| Entrepreneur | trade | bureaucracy, press, ruin | liquidity, supplier credit, tender access | shell partner, customs/licence hold, hostile buyout |
| Corporate | bureaucracy | law, press, ruin | compliance, board, audit trail | tender leak, scapegoating, whistleblower protection |
| Creator | press | law, trade, ruin | source protection, sponsor control, reputation | source sale, takedown demand, editorial independence |
| Politics | bureaucracy | press, law, ruin | procurement, coalition, public record | leaked tender, immunity bargain, faction switch |

Routes may enter multiple domains, but each scene must declare exactly one primary domain and may reference additional world packets.

## 3. Four required rupture chains

### A. Law — sell client and cross to the opposing table

| Stage | Scene event | Durable state |
|---|---|---|
| Entry | Sell privileged case information for a partnership offer | `client_sold`, `stain.client_betrayal`, opposing-firm loyalty |
| Echo 1 | Client's trust collapses; mentor asks about missing evidence | personal grudge, confidentiality promise broken |
| Echo 2 | Opposing counsel reveals they knew the evidence source | `opposing_firm_owns_leverage` |
| 3–4 turn detonation | Complaint/disciplinary inquiry; former client returns as adverse witness | case route changes; mentor alliance may seal |
| Bottleneck | Confess, join opposing firm under restrictions, or use the dirty network | permanent professional scar and changed cast |

Continuity card: trigger is the sale choice; returning names are client, mentor and opposing counsel; permanent seal is the prior confidentiality relationship; unresolved thread is who leaked the evidence first.

### B. Police / intelligence — bribe to close a file, then burn a partner

| Stage | Scene event | Durable state |
|---|---|---|
| Entry | Take payment to alter/close an internal file | `bribe_taken`, `file_closed_offbook`, `stain.internal_corruption` |
| Echo 1 | Partner notices a missing chain-of-custody entry | partner grudge begins |
| Echo 2 | Internal inspection calls for the original register | `inspection_open`, handler leverage |
| 3–4 turn detonation | Player frames a junior/partner; partner produces a copy | `partner_framed`, testimony branch forced |
| Bottleneck | Confess, cooperate with inspection, or double down through handler | badge/assignment path and permanent scar change |

Continuity card: trigger is the bribe; returning names are partner, inspector and handler; permanent seal is clean investigative trust; unresolved thread is who copied the register.

### C. Underworld — open father's sealed letter and trigger a faction war

| Stage | Scene event | Durable state |
|---|---|---|
| Entry | Find sealed letter; open, hide or hand it over | `father_letter_opened` or `letter_keeper`, clue IDs |
| Echo 1 | Sibling/ally notices the seal was broken | family trust / personal grudge |
| Echo 2 | One name matches the debt ledger, another the succession pact | `letter_name_1_verified`, leverage |
| 3–4 turn detonation | A faction learns the letter exists; betrayal or raid changes control | faction loyalty, heat and permanent doors |
| Bottleneck | Reveal names, blackmail the faction, build an independent cell, or burn the letter | new faction map and family scar |

Continuity card: trigger is the letter decision; returning names are mother, sibling, mentor and faction envoy; permanent seal is the original succession pact; unresolved thread is the third name and the father's real beneficiary.

### D. Billionaire asset freeze — ruin and recovery bargaining

| Stage | Scene event | Durable state |
|---|---|---|
| Entry | Court/institution freezes a documented portion of the reserve after a betrayal | restriction case ID, frozen asset IDs, `stain.asset_freeze` |
| Echo 1 | Bank and suppliers ask for proof of liquidity | credibility / counterparty stance |
| Echo 2 | Former partner's signature appears on the freeze petition | grudge, legal leverage, betrayal proof |
| 3–4 turn detonation | A chosen guarantee and an already-fragile liquidity position trigger `dark_break` | `ruin_scar`, recovery offers |
| Bottleneck | Appeal, bargain with enemy, liquidate selected assets or use legacy secret | partial recovery; scar remains |

Continuity card: trigger is a documented freeze or chosen risky guarantee; returning names are former partner, banker and family trustee; permanent seal is the old unlimited-credit relationship; unresolved thread is the forged/valid signature question.

## 4. Distinctive premium choice grammar

Critical scenes should offer up to four meaningful option classes, not a mandatory four-button pattern:
1. Clean, costly or slow route: evidence, due process, transparent capital or independent counsel.
2. Dirty, fast and powerful route: bribery, coercion, source sale, off-book transfer or evidence manipulation.
3. Betrayal / side-switch route: sell a client, frame a partner, expose an ally, switch faction.
4. Conditional special route: requires a specific clue, stain, promise, resource/loyalty threshold or inherited secret.

Options are authored per domain. The system must never add a generic "dirty option" to every scene by template.

## 5. Content acceptance checks

Each scene must pass:
- one primary domain and at least one relevant world packet;
- route-specific setting, cast and career vocabulary;
- unique dialogue lines (no generated echo of opening/conflict/choice title);
- continuity card completeness;
- critical choice causal trace;
- branch reachability and fallback edge;
- no locked option without a reachable writer for its requirement;
- delayed consequences resolve within the declared range and preserve a permanent journal;
- choices have materially different future scene/relationship/access states, not only different numbers.

A pack is not considered authored merely because its scene count reaches 15. It must pass these checks.


## 6. First-pack integration status

For the eight currently playable careers, the first release pack has 120 authored scenes and 360 choices. Miras 3.1 adds:
- one distinct central question and cast-owned questioner to each of the 120 scenes;
- 40 hand-authored, career-specific dialogue sets in chapters 11–15 (three unique NPC turns per scene);
- career/chapter-specific choice archetypes so option position does not imply moral meaning;
- 120 independently simulated delayed character responses for the 120 choices in chapters 11–15;
- stain/grudge effects only for declared harmful choice archetypes, not automatically for “B” or “C”;
- path unlocks and permanent seals based on the authored choice type.

This is a verified first causal layer, not the final weave: most choices currently record a branch key and mutate access/relationship state, but the complete set of distinct arrival variants and branch-specific scenes at all major bottlenecks is still to be authored and graph-tested. The 40-scene full-season plan and its remaining 200 chapters remain open.
