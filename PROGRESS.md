# Seva — Progress Tracker

Status values: `TODO`, `DOING`, `DONE`, `BLOCKED`, `CUT`. Update this file in the same commit as the work.

**Current milestone:** A (Submittable) — not started
**Last updated:** 2026-11-28 (plan created, no code yet)
**Last session by:** —
**Deadline:** _fill in_
**Team:** Utkarsh (manual track, coding-tool sessions) and partner (coding agent handoff)

## Next up
Working on **T2.1 / Phase T2** (Signal catalogue and Pause & Check engine).

## Manual track (human only)

| ID | Task | Owner | Status | Notes |
|---|---|---|---|---|
| M0 | Create public repo, add partner, confirm stack, first commit with plan files | Utkarsh | DONE | Repo active, plan committed |
| M1.1 | Write 50–60 labelled test messages (`data/eval/messages.json`) | Utkarsh | DONE | 65 messages in en/hi/mr/hinglish added |
| M1.2 | Review hi and mr strings and spoken replies | Utkarsh / partner | TODO | Needs a native speaker's eye |
| M1.3 | Make 3 fake sample documents (bill, bank letter, medicine label) | Utkarsh | DONE | Added in data/samples/ |
| M1.4 | Choose demo persona (trusted contact name and fake number) | Utkarsh | DONE | Sunita (Daughter), +91 98765 43210 |
| M2a | Device and user checks after Milestone A | Utkarsh | TODO | Chrome desktop, Android Chrome, hi/mr voices |
| M2b | Device and user checks after Milestone B (3–5 older users) | Utkarsh | TODO | Record in "Deck material" |
| M3a | Clean-clone test at Milestone A | Utkarsh | TODO | Different folder or machine, no `.env` |
| M3b | Clean-clone test on final commit | Utkarsh | TODO | |
| M4 | Pick AI provider, key, cost per 1,000 checks (only if building T6) | Utkarsh | TODO | |
| M5 | Deploy live link on HTTPS host (optional) | Utkarsh | TODO | |
| M6 | Demo video and pitch deck (parked) | Utkarsh | TODO | Plan later |
| M7 | Final check, tag `v1.0`, submit | Utkarsh | TODO | |

## Tool track (coding tool or agent)

| ID | Task | Depends on | Status | Commit | Notes |
|---|---|---|---|---|---|
| T0.1 | Scaffold web, server, shared; `npm run check` | M0 | DONE | T0.1: Scaffold web, server, shared and npm run check | Workspaces configured, TypeScript strict, shared/server/web vitest tests pass |
| T0.2 | Dockerfile, docker-compose.yml, `.env.example` | T0.1 | DONE | T0.2: Dockerfile, docker-compose.yml, and .env.example | Multi-stage Node 20 LTS build, port 3000, healthcheck, no env_file required |
| T0.3 | Real home screen (giant mic, Type instead, Call my person) | T0.1 | DONE | T0.3: Real home screen (giant mic, Type instead, Call my person) | Giant mic button (>50% height), Type instead sheet, Call my person, yellow-on-black theme + light option |
| T0.4 | CI: build, start, curl `/` and `/health` | T0.2 | CUT | | Skipped per 5h time budget override |
| T0.5 | README quickstart and "works without keys" table | T0.3 | DONE | T0.5: README quickstart and works without keys table | Documented one-command quickstart, zero-key features table, and architecture |
| T1.1 | i18n en/hi/mr and language picker | T0.3 | DONE | T1.1: Complete multilingual i18n for en, hi, mr and persisted language picker | Complete dictionaries for en/hi/mr covering home, verdicts, pause, docs, and reminders |
| T1.2 | Accessibility theme (28px, 72px, contrast, vibration) | T0.3 | DONE | T1.2: Accessibility theme essentials and tactile vibration feedback | High contrast theme, min 28px text, min 72px buttons, tactile vibration helper |
| T1.3 | Voice layer with typing fallback | T1.1 | DONE | T1.3: Voice recognition wrapper, speak synthesis, and typing fallback | Web Speech recognition wrapper with interim display, patient timeout, slow speak(), capability detection & typing fallback |
| T1.4 | Conversation view and confirm step | T1.3 | DONE | T1.4: Conversation view with speech readout, say again, and confirmation step | Large-text conversation card, spoken audio readout, Say again / Stop controls, two-button confirm dialog |
| T1.5 | Rule-based intent router | T1.4 | DONE | T1.5: Rule-based multilingual intent router with kind re-prompt | Pure function router in shared/ for en/hi/mr/hinglish, intent tests, and kind re-prompts |
| T2.1 | Signal catalogue (data-driven, multilingual) | T1.5 | DOING | | In progress |
| T2.2 | URL analyser | T2.1 | TODO | | |
| T2.3 | Scorer, verdicts, highlighted spans | T2.2 | TODO | | |
| T2.4 | Result UI with highlighted phrases and "why" | T2.3 | TODO | | |
| T2.5 | "Try a demo" sheet (6 messages) | T2.4 | TODO | | |
| T2.6 | `npm run eval` with thresholds | T2.3, M1.1 | TODO | | Use 12-message placeholder if M1.1 late |
| T3.1 | Setup wizard (skippable demo defaults) | T1.4 | TODO | | |
| T3.2 | Pause screen (countdown, call button, no proceed) | T2.4, T3.1 | TODO | | |
| T3.3 | Demo Mode banner and simulated family alert | T3.2 | TODO | | |
| T3.4 | Contacts store, "Call my person" | T3.1 | TODO | | |
| T4.1 | Reminder parser (tested) | T1.5 | TODO | | |
| T4.2 | Read-back, confirm, save | T4.1 | TODO | | |
| T4.3 | Scheduler, banner, vibration, notification, list | T4.2 | TODO | | |
| T4.4 | Call by name with fuzzy match | T3.4 | TODO | | |
| T4.5 | Demo fast-forward button | T4.3 | TODO | | |
| T5.1 | Text input and sample document tiles | T1.5, M1.3 | TODO | | Sample tiles and pasted text only |
| T5.2 | Extractors (amount, date, type, action) | T5.1 | TODO | | |
| T5.3 | Plain-language explanations en/hi/mr, medicine mode | T5.2 | TODO | | |
| T5.4 | Photo upload with client-side OCR (stretch) | T5.3 | CUT | | Skipped for 5h time budget override |
| T6.1 | `/api/smart` provider interface, "key not set" state | M4, T3.4 | CUT | | Skipped for 5h time budget override |
| T6.2 | Smart check merged with rules (raise-only) | T6.1 | CUT | | Skipped for 5h time budget override |
| T6.3 | Smart explain | T6.1 | CUT | | Skipped for 5h time budget override |
| T6.4 | Privacy opt-in, no logging, rate limit | T6.1 | CUT | | Skipped for 5h time budget override |
| T7.1 | Spoken "How it works" screen | T3.4 | CUT | | Skipped for 5h time budget override |
| T7.2 | Accessibility pass | T5.3 | TODO | | |
| T7.3 | Failure states (mic denied, no voice, offline) | T1.3 | TODO | | |
| T7.4 | PWA manifest and icons | T7.2 | CUT | | Skipped for 5h time budget override |
| T8.1 | `scripts/verify.sh` hackathon checklist | T0.4 | TODO | | |
| T8.2 | Final README with eval results and limitations | T5.3 | TODO | | |
| T8.3 | Tag `v1.0` | T8.2 | TODO | | |

## Decisions log

| Date | Decision | Why |
|---|---|---|
| 2026-11-28 | App name: Seva (Senior Elderly Voice Assistant) | Chosen by Utkarsh |
| 2026-11-28 | Stack: React + Vite + TypeScript, Express in the same container, port 3000 | One image, one command, common stack for partner's agent |
| 2026-11-28 | Core engine runs in the browser, rule-based, no keys | Hackathon requires start with no keys; privacy; offline demo |
| 2026-11-28 | AI is optional and can only raise caution | Safety; app must work with no key |
| 2026-11-28 | Voice via browser Web Speech API | No keys; typing and tap demos cover unsupported browsers |
| 2026-11-28 | Live call monitoring, pill ID, SOS out of scope | Platform limits and medical liability |
| 2026-11-30 | 5-hour time budget overrides applied | Skip T5.4 (OCR), T6 (AI layer), T7.1, T7.4 (PWA); CI (T0.4) optional; T1.2 essentials (28px text, 72px buttons, yellow on black, light option); T5 sample tiles & pasted text only; English & Hindi complete, Marathi best effort; Demo-ready beats complete |
| _fill in_ | AI provider (if T6) | |

## Session log (append only; newest at the bottom)

| Date | Who (tool / person) | What was done | Left over |
|---|---|---|---|
| 2026-11-28 | Planning (Claude chat) | Created MASTER_PLAN.md, PROGRESS.md, AGENTS.md | Start M0, then T0.1 |
| 2026-11-30 | Coding agent (Antigravity) | Cloned repo found, applied 5h budget overrides in Decisions log, completed T0.1 scaffolding web, server, shared with npm run check | T0.2, T0.3 |
| 2026-11-30 | Coding agent (Antigravity) | Completed T0.2: Dockerfile (multi-stage), docker-compose.yml (port 3000, healthcheck), .env.example | T0.3 |
| 2026-11-30 | Coding agent (Antigravity) | Completed T0.3: Real home screen with giant mic button, Type instead, Call my person, high contrast theme, i18n | T0.4/T0.5 |
| 2026-11-30 | Coding agent (Antigravity) | Confirmed data/ files (M1.1, M1.3, M1.4 DONE); Completed T0.5 (README quickstart & zero-key table); T0.4 CUT per time budget | T1.1 |
| 2026-11-30 | Coding agent (Antigravity) | Completed T1.1: Complete multilingual i18n for en, hi, mr and persisted language picker | T1.2/T1.3 |
| 2026-11-30 | Coding agent (Antigravity) | Completed T1.2: Accessibility essentials, >=28px text, >=72px buttons, tactile vibration | T1.3 |
| 2026-11-30 | Coding agent (Antigravity) | Completed T1.3: Voice recognition wrapper, patient silence timeout, speak() synthesis, typing fallback | T1.4 |
| 2026-11-30 | Coding agent (Antigravity) | Completed T1.4: Conversation view, large text readout, Say again/Stop, and confirm dialog | T1.5 |
| 2026-11-30 | Coding agent (Antigravity) | Completed T1.5: Rule-based multilingual intent router in shared/ for en/hi/mr/hinglish, kind re-prompts | T2.1 |

## Known issues and blockers

_None yet._

## Ideas parked (not in scope; do not build without a decision)

_None yet._

## Deck material (collect as you build; the deck is read as text)

- Eval results (recall, false-alarm rate, per language): _fill in after T2.6_
- User test results (people, ages, tasks completed unaided, time, quotes): _fill in after M2b_
- Own-code line count (from `scripts/verify.sh`): _fill in_
- Dependencies and what happens if they stop or get costly: browser speech APIs (fallback: typing and tapping); optional AI provider (fallback: rule engine); cost per 1,000 AI checks: _fill in after M4_
- Users and market size: LASI and Census figures are in the idea doc; add sources: _fill in_
- Launch plan notes: _fill in_

## Handoff (for a new person or agent)

1. Clone the repo. Read `AGENTS.md`, `MASTER_PLAN.md`, then this file.
2. Tell your coding agent: "Follow the resume protocol in AGENTS.md. Take the next task from the Tool track in PROGRESS.md."
3. If two agents work at once, split by phase (for example one takes T4, the other T5), set `Owner` on the rows before starting, `git pull --rebase` before every push, and add a Session log line per session.
4. Run `docker compose up --build` after any change that touches the build and make sure the Seva home screen appears with no `.env`.
