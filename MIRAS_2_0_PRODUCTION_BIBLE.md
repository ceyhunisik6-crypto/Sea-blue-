# MIRAS 2.0 — Production Bible, Narrative Design and Release Gates

Status: active production specification. This document does not claim that all story content is complete.

## Product promise

Miras is a Turkish-language, offline-first, cinematic choice-driven life and career drama. The player creates one protagonist and experiences a long life in which profession, family, friendships, money, health, reputation, institutions and the city affect one another. It is not a sequence of disconnected prompts. Each chapter must be a playable dramatic situation with a beginning, pressure, a decision, a consequence and a remembered aftermath.

The current app is a prototype foundation. This branch is a major-version development line. The previous APK remains untouched.

## Research findings affecting the design

### Store and player feedback reviewed on 2026-12-29

- Episode: Choose Your Story — Play listing: 4.3 stars, over 100M installs, millions of reviews. Recent user complaints mention premium choices that feel materially better than free choices, expensive currency, and stories that start strongly then lose plausibility. Positive comments praise addictive drama and genre variety.
- Choices: Stories You Play — Play listing: 4.4 stars, 50M+ installs, Editors' Choice. A June 2026 review complains that quality and choice weight have declined as quantity increased; the official listing emphasizes mystery, relationships, and weekly chapters.
- Romance Club — Play listing: 4.3 stars, 50M+ installs. Its listing emphasizes multiple endings and many genres. A July 2026 user review praises detailed backgrounds and distinct routes; other feedback flags uneven pacing, cost of premium choices, and occasional technical problems.
- Spotlight: Choose Your Romance — Play listing: 4.4 stars, 1M+ installs. December 2026 feedback praises animation and stories but also mentions glitches, slow/incomplete updates, and hard-to-earn premium currency.
- Vegas Gangster: Revenge Story — Play listing: 4.2 stars, 500K+ installs. Its story is about a former gangster whose wife is kidnapped; December 2026 feedback asks for better graphics and more events. This is a useful cinematic crime reference, but it is an action/open-world game, not the same career-choice format.
- The exact game described by the project owner (wife/child, mafia entanglement, child abducted and killed) has not been confidently identified. Do not copy its plot or claim a false match.

### Professional narrative and platform references

- Choice of Games' official testing guide explains Quicktest and Randomtest: test every choice and conditional branch, then use randomized full playthroughs and coverage reports. The guide explicitly says automated testing does not replace human playtesting.
- Inkle's official Ink documentation organizes narrative into named knots and stitches, supports conditional choices, global variables and story redirects. This is a useful model for separating authored story data from the game runtime.
- GDC's "All Choice No Consequence: Efficiently Branching Narrative" describes meaningful rerouting/defining choices and controlled branch convergence.
- Google Play's Ads policy prohibits unexpected full-screen interstitials during gameplay and at the beginning of content segments. Explicit opt-in rewarded ads are treated differently. Ad content must match the app's content rating.
- Google Play Android vitals monitors crash/ANR and other technical quality indicators; a release candidate must be evaluated on real device data, not just a successful APK build.

## Core narrative rules

1. A chapter is not a single short question. It is a complete dramatic unit.
2. A chapter normally contains: cold open, scene establishment, dialogue/action, new information, at least one meaningful decision, outcome scene, and a continuity hook.
3. A major chapter may contain several decisions and multiple scenes. A quiet chapter may be shorter only when pacing deliberately requires it.
4. Every authored choice has a stable ID, explicit conditions, immediate effects, memory facts, optional delayed consequences, and a destination.
5. Choices may converge to a shared chapter, but the state and character reactions must preserve the difference.
6. No universal "good / risky / withdraw" answer template. The choice set must arise from the current profession, conflict, evidence, resources, relationships and prior actions.
7. A failure is not automatically a game over. It should create a credible alternate situation: appeal, retraining, demotion, unemployment, recovery, loss of trust, new employer, public scandal, bankruptcy restructuring, or a different alliance.
8. Do not promise a consequence that the simulation does not implement.
9. Do not let a hidden skill score decide an outcome without giving the player enough contextual information to understand the risk.
10. Characters remember promises, betrayals, debts, favors, public statements, family events and professional decisions.

## Chapter authoring contract

Every chapter data record must include:

- id: stable, never reused.
- route: one of eight career IDs or a named shared arc.
- sequence and act.
- title, location, time-of-day, weather, environment and soundscape.
- cast, each with role, relationship, current attitude and scene objective.
- opening prose: target 180–350 Turkish words for a normal major scene; 350–700 for a major set-piece, crisis or court/boardroom climax. This is a target, not padding: cut repetition, not substance.
- dialogue beats: named speaker, line, emotional direction, optional animation cue.
- conflict: what each party wants, what is hidden, what happens if the player delays.
- player knowledge: known facts, uncertain facts, evidence, rumors and missing information.
- choices: normally 2–4, with different strategies, clear risk/reward explanation, stable ID, requirements, immediate effect, memory, delayed consequence and next destination.
- outcome prose: target 100–220 words, with specific causal explanation.
- continuity hooks: at least one immediate or delayed return for a major choice.
- QA metadata: expected state changes, allowed ranges, route reachability, content-rating tags.

Do not fill word targets with generic narration. The purpose is complete dramatic context, not verbosity for its own sake.

## Eight distinct career campaigns

Each campaign has 72 substantial chapters, six acts of twelve chapters. The exact plot is authored separately per route. Shared family/city events are permitted only when the scene changes meaningfully with the profession and the player's history.

### LAW — Hukuk

Act I (01–12): education choice, financial reality of study, exam pressure, professional mentors, ethics, legal research, first internship contact, family expectations, courtroom observation, first client interview, conflicting accounts, first supervised file.
Act II (13–24): internship in court, procedural deadlines, evidence chain, witness credibility, opposing counsel, client expectations, legal aid, first hearing, a lost procedural opportunity, mentor feedback, professional exam/qualification requirements where applicable, bar admission and first paid work.
Act III (25–36): first independent case, case strategy, expert report, witness turns hostile, settlement, hearing preparation, client pressure to bend rules, ethics dilemma, press attention, legal costs, judgement, appeal decision.
Act IV (37–48): specialization choice, complex multi-party dispute, firm politics, partnership offer, client conflict of interest, professional liability, disciplinary inquiry, evidence discovered late, negotiation failure, trial preparation, verdict, professional reputation review.
Act V (49–60): major public-interest case, powerful client, political pressure, witness protection concerns, evidence challenge, court setback, appeal, family strain, financial downturn, rebuilding a practice, junior colleague mentorship, ethical legacy decision.
Act VI (61–72): final major case, old client returns, past promise resurfaces, conflicting evidence, strategic hearing, ruling, appeal or settlement, professional consequence, career offer, family outcome, public legacy, route-specific ending.
Professional simulation: education/study/stage/qualification/bar eligibility must respect current Turkish legal requirements and be versioned by date; client intake, deadlines, file evidence, hearings, verdicts, appeal, fee/cashflow, ethics, conflicts, disciplinary process and reputation. Do not portray an 18-year-old as a licensed attorney.

### PUBLIC SERVICE / LAW ENFORCEMENT — Kamu / Emniyet

Act I: entry route, training, physical/academic standards, assignment preference, mentor, first shift, first report, evidence handling, citizen complaint, first evaluation, unit choice, first field responsibility.
Act II: routine case, witness interview, patrol pressure, chain of custody, colleague conflict, supervisor order, public safety incident, report correction, duty roster, stress/health, internal review, commendation or warning.
Act III: specialist unit application, difficult investigation, conflicting witness, lawful authorization constraints, inter-agency coordination, media leak, evidence contamination risk, informant reliability, suspect rights, case closure, supervisor decision, team consequences.
Act IV: promotion competition, transfer, disciplinary allegation, public scrutiny, corruption attempt, refusal/reporting route, colleague retaliation, independent review, case reopened, leadership responsibility, operational failure, professional trust.
Act V: major city crisis, limited resources, public pressure, conflicting orders, ceasefire or escalation, injury, family impact, investigation audit, career setback, appeal/rehabilitation, rebuilding team, leadership test.
Act VI: final investigation, evidence review, internal/external oversight, public outcome, promotion or demotion, transfer or exit, family decision, old colleague returns, public trust reckoning, professional legacy, final assignment, route ending.
Simulation: training, lawful authority, assignment, case quality, report/evidence integrity, public trust, discipline, stress, injury, command evaluation and career progression.

### PROFESSIONAL SPORT — Profesyonel Spor

Act I: talent discovery, family finances, academy, coach evaluation, physical profile, training schedule, first trial, agent approach, injury risk, youth contract, school/life balance, first senior bench.
Act II: debut pressure, performance review, tactical role, competition for place, recovery, press interview, agent conflict, contract negotiation, team morale, first serious injury, return plan, season review.
Act III: transfer interest, salary and signing terms, squad role, coach change, national team opportunity, away match pressure, form slump, fan criticism, sponsorship, medical decision, disciplinary issue, cup run.
Act IV: peak season, tactical adaptation, team leadership, contract dispute, transfer window, rival club offer, family relocation, serious injury or fatigue, rehabilitation, comeback match, public reputation, trophy or near miss.
Act V: financial management, veteran role, mentorship, club crisis, relegation or title race, agent loyalty, media controversy, national duty, injury recurrence, performance decline, coaching pathway, retirement question.
Act VI: decisive season, club legacy, final transfer or renewal, leadership handover, family future, post-career study, coaching/business option, final competition, last major performance, farewell, legacy, route ending.
Simulation: training loads, fatigue, health, form, tactics, match selection, minutes, goals/assists, coach trust, transfer market, contract clauses, finances and post-career transition.

### ENTREPRENEUR — Girişimci

Act I: problem discovery, customer interview, first prototype, savings, legal setup, pricing, first supplier, first sale, refund/complaint, bookkeeping, first hire, family risk.
Act II: cashflow, inventory, tax calendar, supplier failure, customer retention, competitor entry, marketing test, rent renewal, employee dispute, loan offer, credit risk, product recall, monthly close.
Act III: expansion proposal, second location, partnership terms, fraud attempt, quality crisis, working capital, late payments, staff training, contract review, data/privacy incident, audit, growth decision.
Act IV: market downturn, layoffs vs restructuring, debt negotiation, investor diligence, ownership dilution, product pivot, supplier diversification, legal dispute, brand damage, recovery plan, first profitable quarter, leadership crisis.
Act V: acquisition offer, succession planning, board conflict, regulatory inspection, new market, cash reserve, employee equity, failed launch, reputational crisis, recovery, social impact, founder health.
Act VI: final investment, debt settlement, expansion or sale, partner reconciliation, workforce outcome, market position, governance, family wealth, next-generation leadership, public reputation, founder's choice, ending.
Simulation: revenue, costs, runway, inventory, tax/legal deadlines, payroll, supplier risk, debt, customer satisfaction, staff morale, market demand, bankruptcy and restructuring.

### CORPORATE — Kurumsal Kariyer

Act I: education/skills, job search, interview, offer, onboarding, manager expectations, first project, office politics, deadline, feedback, peer ally, probation review.
Act II: project ownership, team conflict, performance metrics, salary review, internal mobility, mentor, difficult stakeholder, missed deadline, recovery, promotion track, burnout, review result.
Act III: manager role, hiring, budget, performance plan, reorganization, ethical pressure, data reporting, customer escalation, executive presentation, promotion competition, team loss, leadership decision.
Act IV: restructure, redundancy risk, employee relations, legal compliance, product failure, whistleblowing dilemma, investigation, board presentation, rival manager, new department, demotion/transfer, recovery.
Act V: executive responsibility, budget crisis, merger, culture clash, strategic bet, public controversy, succession race, family stress, retention decision, major delivery, board trust, career crossroads.
Act VI: final transformation, executive accountability, team legacy, severance or promotion, new venture, consulting/teaching, family outcome, professional network, reputation, last project, career reflection, ending.
Simulation: role-specific KPIs, projects, manager trust, team morale, budget, deadlines, performance review, compliance, compensation, redundancy, promotion and career change.

### MEDIA / CONTENT — Medya

Act I: first assignment, source network, verification, editorial standards, first publication, audience response, correction, mentor, deadline, platform choice, sponsorship approach, public identity.
Act II: investigative lead, source protection, legal review, editorial disagreement, fact-check, publication timing, audience growth, sponsor pressure, correction notice, interview, online harassment, credibility review.
Act III: exclusive story, leaked material, source reliability, deepfake/misinformation test, legal threat, editorial independence, team hiring, live broadcast crisis, audience backlash, correction and apology, revenue decision, trust recovery.
Act IV: newsroom restructure, political pressure, investigative partnership, source betrayal, data privacy, defamation risk, platform algorithm shift, staff burnout, documentary project, public debate, awards/criticism, ownership offer.
Act V: major investigation, conflicting evidence, source disappears, newsroom security, legal defense, public-interest decision, family consequences, sponsorship boycott, team split, correction under scrutiny, new format, reputation reckoning.
Act VI: final documentary/report, publication decision, public response, source testimony, legal outcome, newsroom future, financial sustainability, mentoring, independence or acquisition, family outcome, professional legacy, ending.
Simulation: credibility, verification, source trust, legal exposure, audience reach, editorial independence, revenue, staff safety, corrections and public trust.

### POLITICS — Siyaset

Act I: local issue, community listening, party entry or independent route, volunteer team, first speech, local press, campaign budget, public promise, rival response, constituency visit, first vote, internal evaluation.
Act II: committee work, constituent casework, policy research, budget proposal, coalition contact, public consultation, press interview, donor transparency, internal faction, missed promise, local crisis, trust review.
Act III: election campaign, manifesto, debate, misinformation, turnout, coalition math, vote result, appointment, policy delivery, procurement oversight, conflict of interest, public audit.
Act IV: governing responsibility, budget trade-off, protest, coalition fracture, public-service failure, emergency response, press investigation, internal inquiry, opposition challenge, ethics committee, municipal review, confidence vote.
Act V: national ambition, party leadership, policy compromise, corruption allegation, independent investigation, public apology or defense, economic downturn, family security, election risk, grassroots rebellion, leadership contest, accountability.
Act VI: final campaign, manifesto delivery review, election result, transition, public record, legal review, coalition future, mentor/ally reckoning, family outcome, public trust, legacy, ending.
Simulation: support by district, turnout, campaign budget, promises, alliances, scandal, policy delivery, procurement integrity, public services, oversight and election outcomes.

### UNDERWORLD — Yeraltı Dünyası

Act I: neighborhood vulnerability, first contact, family boundaries, debt pressure, crew recruitment, first favor, rival warning, loyalty test, police attention, exit opportunity, first betrayal, personal cost.
Act II: territory tension, alliance offer, extortion pressure, informant rumor, crew discipline, family risk, illicit-money temptation, internal dispute, police interview, rival escalation, ceasefire, trust review.
Act III: power vacuum, succession, missing ledger, betrayal, public violence aftermath, legal defense, rival alliance, business front exposure, informant evidence, crew fracture, negotiation, loss.
Act IV: leadership crisis, territory challenge, family ultimatum, police operation, betrayal by ally, financial collapse, safe exit offer, retaliation risk, public pressure, crew defection, internal accountability, route split.
Act V: dismantle or consolidate, protect family, surrender/cooperation route, exile, legal proceedings, rival's final move, witness testimony, loss of power, rebuilding identity, old debt, redemption attempt, irreversible choice.
Act VI: final conflict, family decision, legal reckoning, crew fate, city power vacuum, restitution or further harm, escape route, public consequences, personal accountability, relationship outcome, legacy, ending.
Simulation: loyalty, territory influence, faction trust, police pressure, money trail, injuries, family safety, betrayal, legal consequences and credible exit routes. Never glamorize abuse as consequence-free power.

## Shared world arcs

Shared events should be woven into each profession, not appended as the same generic questions. A family illness affects work schedules, cash and relationships. A city election affects contracts and policing. A public scandal changes media coverage and client/employer trust. A district crisis can affect a business, a public servant, a journalist and a politician differently. Every shared event must have career-specific framing and consequences.

## Cinematic direction

- Each chapter declares its own environment, time, weather, light, soundscape and camera framing.
- Characters enter, stop, face the speaker, react, gesture and exit; no static talking heads for every scene.
- Walk-in sound must be footstep-timed, not a generic click.
- Dialogue should have speaker turns, pauses and emotion cues; avoid synthetic bleeps for every line.
- Ambience must be low in mix, loop cleanly and duck under speech.
- Weather and environment layers (rain, wind, fluorescent hum, crowd, traffic, courtroom hush) change by scene.
- Major events need bespoke scene art, transitions, music stings and sound effects.
- Provide mute, separate music/effects/ambience volume controls, reduced motion, captions for spoken dialogue and no autoplay before a gesture.
- The current procedural Web Audio module is a functional prototype only; replace it with original recorded Foley or licensed/generated audio stems after licensing and asset-pipeline validation.

## UI/UX direction

- Keep dialogue readable and choices comfortably tappable on small Android screens.
- Put scene title, place/time, speaker and key status in a stable hierarchy.
- Use no more than four visible choice cards at once; show additional choices through explicit submenus when justified.
- Provide a journal with facts, open promises, unresolved threads, case/mission records and relationship history.
- Show why an option is unavailable; never silently hide important consequences.
- Keep accessibility: scalable text, contrast, reduced motion, screen-reader labels, safe-area support and touch-target checks.
- Every screen must be tested at 360x800, 393x873, 412x915 and tablet layouts.

## Monetization policy

- Do not sell the "correct" or only satisfying choice. Main plot progression and all core endings remain playable without payment.
- Rewarded video may offer optional, non-essential rewards: an extra recap clue, a cosmetic, or a small convenience. It must be clearly opt-in and never appear unexpectedly during a scene.
- Interstitials, if ever used, appear only at natural chapter boundaries and are frequency-capped; never on a choice tap, at chapter start, during dialogue, or in consecutive interactions.
- Ad content must fit the game's declared content rating.
- Implement a provider interface and consent/privacy handling only after the ad network, app IDs, privacy policy and Play Console setup are available. Do not ship placeholder SDK calls as working ads.

## QA strategy

### Automated
- Schema validation: stable IDs, no duplicate IDs, valid destinations, valid condition operators, no missing text, no unreachable nodes.
- Static content analysis: duplicated choice titles, same choice triplets reused across unrelated chapters, too-short scenes, repeated outcome prose, inconsistent character references.
- Graph tests: every major branch reachable, all endings reachable, no accidental infinite loop, no dead-end except explicit ending.
- Condition coverage: each condition true and false; each option unlocked and locked under intended states.
- Random playthroughs: deterministic seeded simulations for each career, multiple play styles and resource profiles.
- Continuity tests: delayed promises and facts return at their declared point; characters respond to previous choices.
- Save migration: old version saves load, story graph version maps safely, backup/restore is lossless.
- Audio: unlock, mute, background/foreground lifecycle, loop cleanup, volume, no sound before gesture.
- Packaging: source/runtime/art/audio hashes match APK, no remote dependency if offline is promised.

### Manual
- At least one complete playthrough per career by a human tester.
- At least three divergent playthrough styles per career.
- Device matrix: low/mid/high Android phones, different aspect ratios, audio focus, interruptions, app resume, memory pressure.
- Accessibility pass, content-rating pass, localization/spelling pass.
- Play Store closed test with crash/ANR monitoring before production release.

## Release gates — no exceptions

Miras 2.0 is not Play Store ready until all of these pass:
1. Eight complete career routes authored and integrated.
2. Full chapter prose and choice outcomes are reviewed by a human editor.
3. No shared-template choice loops in unrelated career scenes.
4. All major endings and failure/recovery routes are reachable.
5. Save migration and restore tests pass.
6. Original final art and audio assets are licensed/owned and bundled offline.
7. No placeholder or unconfigured ad SDK; optional rewarded ads tested and policy compliant.
8. Privacy policy, Data Safety, content rating, target API, signing key and store listing are complete.
9. Physical-device performance, audio, crash and ANR checks are complete.
10. Closed-track feedback is addressed and release build is signed with a stable production key.

## Current branch implementation status

Implemented in this branch:
- New local procedural audio module: footsteps while actors walk, environment ambience profiles, rain layer hook, dialogue/choice/transition cues, mute and lifecycle handling.
- New narrative continuity module: stable choice memory, facts, promises, delayed threads, conditions and graph validation.
- Career choice progression now respects explicit nextSceneIndex values.
- New cinematic CSS atmosphere layer with per-environment light, rain, fog/vignette and transition treatments.
- New regression tests and CI packaging hash checks are being added.

Not yet implemented:
- Eight full 72-chapter career content packs.
- Final authored dialogue, character arcs, full career-specific skill checks and outcome trees.
- Final recorded Foley, composed music and voiced dialogue. Procedural audio is a prototype.
- Actual ad SDK, consent, billing and store listing assets.
- Physical Android device QA and production signing.

## Measured legacy-content baseline (CI run 37)

The automated content audit against the actual shipped HTML produced:

- Average main-scene prose: 27.8 words.
- Average mini-event text: 6.7 words.
- Average appended saga beat text: 14.3 words.
- Repeated main-story choice triplets: 55 of 72 chapter choice sets.

These are measured values, not estimates. They confirm that the old story must be rewritten; the 72/200 item counts do not represent 72 substantial chapters or 200 unique decision trees. The report is currently informational so the legacy prototype can still build while the replacement content is authored. Once the eight career packs are integrated, minimum prose/choice-diversity and graph-coverage checks become blocking CI gates.
