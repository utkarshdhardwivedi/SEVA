# Seva — Master Plan

Seva (Senior Elderly Voice Assistant): a voice-first companion that helps older Indians understand confusing messages and documents, avoid scams, and reach family, using one giant microphone button and their own language.

This file is the plan. `PROGRESS.md` is the live tracker. `AGENTS.md` holds the rules for coding agents. Commit all three to the repo.

## 1. What the hackathon checks

| Requirement | How we meet it |
|---|---|
| Public GitHub repo | Create public repo before the first commit; check it logged out |
| `docker-compose.yml`, one command start | `docker compose up --build`, nothing else |
| App on a port that shows the real app | Port `3000:3000`, serves the Seva home screen |
| Starts with no secret keys | Core features are fully offline/rule-based; AI features show "key not set" |
| `.env.example`, works without `.env` | Placeholders only; compose uses `${VAR:-}` defaults, no `env_file` |
| About 300+ lines of own code | Far above that; engine, parsers, i18n, UI are all ours; no starter template |
| Demo video (3 min max) | Parked. Plan the scenes after the app is stable |
| Pitch deck PDF (text, not images) | Parked. Collect facts and numbers as we build (see PROGRESS.md "Deck material") |
| Live link (optional bonus) | Manual phase M5, HTTPS host, only after the app is stable |

## 2. How we stand out among thousands of projects

Most entries will be an LLM chat wrapper that shows "key not set" and nothing else. Evaluators run many projects quickly, so we win by being the one that **works the moment it starts**, **demos in 30 seconds**, and **shows evidence**.

1. **Fully functional with zero keys.** The scam checker, reminders, and document explainer run on our own rule engine, in the browser. AI is an optional upgrade, not a dependency.
2. **Demo-in-30-seconds.** A "Try a demo" sheet with one-tap scenarios (a scam SMS, a bill, a reminder). An evaluator may have no microphone, may be on a non-localhost address where browsers block the mic, or may be in a quiet room. Every flow must be completable by tapping.
3. **The Pause screen is the signature moment.** Calm spoken warning, visible countdown, one huge "Call [trusted person]" button, and no "proceed" button anywhere. This is the 10 seconds of the video.
4. **Explainable verdicts.** The suspicious phrases are highlighted in the message and each gets a one-line "why". Judges can see the logic, and so can a senior's child.
5. **Measured, not claimed.** `npm run eval` runs a labelled test set of messages (English, Hindi, Marathi, Hinglish) and prints recall, false-alarm rate, and per-language results. The deck quotes our real numbers and says plainly that the set is small and self-written.
6. **Multilingual where it counts.** UI and spoken replies in English, Hindi, Marathi; scam patterns also catch Hindi, Marathi, and Hinglish phrasing.
7. **Safe by design.** AI can only raise caution, never lower it. Alerts to family are opt-in. Data stays on the device. These are things a thoughtful judge looks for in an elder-facing product.
8. **A tiny real user test.** 3 to 5 people aged 60+ (relatives, neighbours) try the three flows. We report exactly what happened. Real evidence beats projected impact in the deck.
9. **Run-ability is verified automatically.** A CI workflow builds the image, starts compose with no `.env`, and checks the home page and `/health`.

## 3. Scope

**P0 (must ship, Milestone A):** one-command Docker run, home screen, voice and typing fallback, language switch, intent routing, scam engine with verdicts and highlights, Pause screen, trusted contact setup.

**P1 (should ship, Milestone B):** reminders and call-by-name, document explainer from pasted or sample text, failure states, eval harness with real numbers.

**P2 (stretch, Milestone C):** optional AI layer, photo OCR, spoken "How it works", PWA install, accessibility polish.

**Never build (stated up front in the pitch as roadmap):** live call monitoring (blocked on Android/iOS for third-party apps), pill identification by camera, SOS system, whole-phone control, payments, real banking integration, any server-side storage of user messages.

## 4. Technical decisions (defaults, locked before T0)

- **Stack:** React + Vite + TypeScript frontend; small Express (TypeScript) server in the same container that serves the built frontend, `/health`, and the optional `/api/smart` route. One image, one port.
- **Engine runs in the browser.** Scam scoring, parsers, and extractors live in `shared/` as pure functions. No network call is needed for the core product, which also makes the privacy story simple.
- **Voice:** browser Web Speech API for recognition and synthesis. No keys. Works best in Chrome and Edge (Android and desktop). Firefox has no speech recognition, so typing and tap-to-run demos cover it. Hindi and Marathi voices depend on the device, so M2 checks them on real hardware.
- **Storage:** `localStorage` only (settings, trusted contact, reminders).
- **Optional AI (T6):** one provider behind a small interface, chosen by the human in the Decisions log. Key via environment variable, empty by default.
- **Docker:** multi-stage build, pinned Node LTS image, healthcheck, `ports: ["3000:3000"]`, environment passthrough with empty defaults.

Repository layout:

```
seva/
  AGENTS.md  MASTER_PLAN.md  PROGRESS.md  README.md
  docker-compose.yml  Dockerfile  .env.example
  .github/workflows/ci.yml
  data/eval/messages.json          # labelled test messages (manual, M1)
  data/samples/                    # fake documents for demos (manual, M1)
  shared/                          # engine, parsers, extractors, i18n strings
  web/                             # React app
  server/                          # Express: static, /health, /api/smart
  scripts/verify.sh                # automated hackathon checklist
```

## 5. Dependency map

| Tool task needs | Manual task |
|---|---|
| T0 | M0 |
| T2.6 eval harness (real data) | M1.1 message corpus |
| T3, T4, T5 (full strings) | M1.2 translation review |
| T5 samples | M1.3 sample documents |
| Each milestone sign-off | M2 device and user checks |
| Submission | M3 clean-clone test |

If a manual task is late, the coding tool uses the small placeholder data in the plan and the human replaces it later.

## 6. MANUAL TRACK (done by the human, in sequence)

**M0 — Set up (before any code).** Create the public GitHub repo (name `seva` or similar). Add your partner as a collaborator. Pick the coding tool and confirm the stack defaults in section 4. Put `AGENTS.md`, `MASTER_PLAN.md`, and `PROGRESS.md` in the first commit. Confirm the team and the deadline in `PROGRESS.md`.
Done when: the repo opens in a logged-out browser and the three files are in it.

**M1 — Content pack (can run in parallel with T0 to T2).**
- M1.1 Write 50 to 60 test messages in `data/eval/messages.json`: English, Hindi, Marathi, Hinglish; labels `scam`, `suspicious`, `safe`. Include tricky safe ones (a real-looking bank alert with no request, a delivery notice, a family message) so we can measure false alarms. Use invented names, no real phone numbers or victim data. Format: `{ "id", "lang", "text", "label" }`.
- M1.2 Review the Hindi and Marathi UI strings and spoken replies the coding tool writes. Ask your partner or a native speaker. Keep sentences short and respectful.
- M1.3 Make 3 fake sample documents with invented details: an electricity bill, a bank letter, a medicine label. Save as text and as an image in `data/samples/`.
- M1.4 Decide the demo persona (a trusted contact name such as "Sunita", fake number).
Done when: the files are committed and `PROGRESS.md` says so.

**M2 — Checks after each milestone.**
- Test on desktop Chrome and on an Android phone in Chrome.
- Check speech recognition and spoken replies in English, Hindi, and Marathi. Note which voices are missing.
- Run the three flows with 3 to 5 older relatives or neighbours: can they finish each flow with no help? Note time, mistakes, and quotes in PROGRESS.md "Deck material".
Done when: results are written down and defects are in the Known issues list.

**M3 — Clean-clone test (before every submission and after any Docker change).** On a different folder or machine: `git clone`, no `.env`, `docker compose up --build`, open `http://localhost:3000`. Run `scripts/verify.sh`. Search git history for secrets.
Done when: the home screen appears and every flow demos with no keys.

**M4 — Keys and costs (only if building T6).** Choose a provider, create a key, keep it out of git, set it only on your machine and the live host. Note the cost per 1,000 checks for the deck's "what if it gets costly" answer.

**M5 — Live link (optional).** Deploy the same Docker image to an HTTPS host (the mic needs HTTPS off localhost). Test from a phone on mobile data. Keys go only in host settings.

**M6 — Parked: demo video and pitch deck.** Do after the app is stable. Collect the material as you go (PROGRESS.md "Deck material"). The deck is read as text, so write every key point as words on the slide.

**M7 — Submit.** Re-run M3 on the final commit, confirm the repo is public, tag `v1.0`, submit.

## 7. TOOL TRACK (done by the coding tool, in sequence)

Each task has an ID, is committed on its own, and updates `PROGRESS.md` in the same commit.

### Phase T0 — Foundation (Milestone A)
- **T0.1** Scaffold `web/` (Vite, React, TS), `server/` (Express, TS), `shared/`; one `npm run check` script (lint, types, tests).
- **T0.2** `Dockerfile` (multi-stage, pinned Node LTS), `docker-compose.yml` (port 3000, env passthrough with empty defaults, healthcheck, no `env_file`), `.env.example`.
- **T0.3** Real home screen from the first commit: giant mic button (at least half the screen), "Type instead", "Call my person", yellow-on-black theme.
- **T0.4** `.github/workflows/ci.yml`: build image, start compose with no `.env`, curl `/` and `/health`.
- **T0.5** `README.md` quickstart (clone, `docker compose up --build`, open 3000) and a "what works without keys" table.
Acceptance: fresh clone, no `.env`, one command shows the Seva home screen; CI green.

### Phase T1 — Voice and UI shell (Milestone A)
- **T1.1** i18n for `en`, `hi`, `mr`; one-tap language picker; persisted.
- **T1.2** Accessibility theme: text at least 28px, buttons at least 72px, high-contrast dark and light, focus rings, reduced motion, vibration helper.
- **T1.3** Voice layer: speech recognition wrapper (language by setting, patient silence timeout, shows interim words) and `speak()` (voice picked by language, slow rate, clear message when no voice is installed). Capability detection and automatic fall back to typing.
- **T1.4** Conversation view: the user's words and Seva's reply in large text, spoken aloud; "Say again" and "Stop"; a reusable confirm step (voice yes/no or two big buttons).
- **T1.5** Rule-based intent router (en, hi, mr, Hinglish keywords) for check, explain, remind, call; unknown input gets a kind re-prompt.
Acceptance: with the mic denied, every interaction still works by typing and tapping.

### Phase T2 — Pause and Check engine (Milestone A, the core)
- **T2.1** Data-driven signal catalogue in `shared/`: credentials (OTP, PIN, password, card), threats (arrest, police, court, legal action), account block and KYC claims, urgency and secrecy, remote access or app install, payment demands, prizes and lotteries, impersonation. Patterns in en, hi, mr, Hinglish, with weights.
- **T2.2** URL analyser: shorteners, odd TLDs, brand lookalikes, raw IPs, no HTTPS.
- **T2.3** Scorer returning verdict (Looks safe / Be careful / Likely a scam), reasons, and highlighted spans. Hard rules: any credential request, or threat plus money, is at least Be careful. Hedged wording only.
- **T2.4** Result UI: verdict with words and icon, one or two spoken sentences, message text with highlighted phrases and a "why" per phrase.
- **T2.5** "Try a demo" sheet: 6 one-tap messages (three scams in different languages, one safe, one borderline).
- **T2.6** `npm run eval`: loads `data/eval/messages.json` (placeholder file of 12 messages until M1.1 is done), prints confusion matrix, recall on scams, false-alarm rate on safe, per language. CI fails if recall or false-alarm rate crosses thresholds set after the first measurement.
Acceptance: all demo messages give the expected verdicts offline; eval prints real numbers.

### Phase T3 — Pause screen, trusted contact, setup (Milestone A)
- **T3.1** Setup wizard: language, name, trusted contact, text size, theme, family alerts (off by default, opt-in wording in plain language). Skippable with demo defaults so the app is demo-ready with no setup.
- **T3.2** Pause screen: calm spoken warning, visible 30-second countdown, huge "Call [name]" (`tel:`), a "Go back" button, and **no** proceed button.
- **T3.3** Demo Mode banner and simulated family alert card (only if opted in).
- **T3.4** Contacts store, "Call my person" wired to the trusted contact.
Acceptance: demo scam message leads to Pause screen and the call button; Milestone A is submittable. **Stop and run M2 and M3 here.**

### Phase T4 — Remind and Reach (Milestone B)
- **T4.1** Reminder parser (pure function, unit tested): clock times ("8 PM", Hindi and Marathi time words), meal-relative words ("after dinner" mapped to editable default times), morning, evening, night; extracts the task text; if the time is missing, asks one clarifying question.
- **T4.2** Read-back and confirm, then save to `localStorage`.
- **T4.3** Scheduler (while the app is open): spoken reminder, large banner, vibration, notification if permitted, "Done" and "Remind me later"; today's list screen; honest in-app note that the app must stay open.
- **T4.4** Call by name with fuzzy matching, spoken confirmation, then `tel:`.
- **T4.5** Demo Mode "Fast-forward" button so evaluators see a reminder fire without waiting.
Acceptance: "Remind me to take my BP tablet after dinner" is read back, saved, and fires on fast-forward.

### Phase T5 — Read and Explain (Milestone B)
- **T5.1** Input: paste or type text, or tap a sample document tile.
- **T5.2** Extractors (pure, tested): amounts (₹, Rs, INR), due dates, sender and document type (electricity bill, bank letter, tax notice, medicine label, other), required actions.
- **T5.3** Plain-language template explanations in en, hi, mr. Medicine-label mode reads only what is printed plus the fixed line to ask a doctor or pharmacist.
- **T5.4 (stretch)** Photo upload with client-side OCR (Tesseract.js, language data bundled locally so it works offline). On failure ask for a clearer photo or pasted text.
Acceptance: the three sample documents are explained in all three languages with no keys.

### Phase T6 — Optional Smart layer (Milestone C, only if M4 is done)
- **T6.1** `/api/smart` with a provider interface; no key returns `{ enabled: false }` and the UI shows "Smart mode: key not set" while everything else works.
- **T6.2** Smart check: structured second opinion merged with the rules; it can only raise caution.
- **T6.3** Smart explain: warmer plain-language explanation and translation.
- **T6.4** Privacy: off by default, clear opt-in text that message text goes to an AI service, no server logging of contents, basic rate limiting.
Acceptance: with a key, Smart mode works; without one the app is identical to before.

### Phase T7 — Polish (Milestone C)
- **T7.1** Spoken "How it works" screen (about 60 seconds).
- **T7.2** Accessibility pass: screen-reader labels, keyboard use, contrast, touch targets, full use with no sound.
- **T7.3** Failure states with kind messages: mic denied, browser without speech recognition, no voice for the language, offline.
- **T7.4** PWA manifest and icons (installable).

### Phase T8 — Hardening and submission readiness
- **T8.1** `scripts/verify.sh`: runs the hackathon checklist (fresh build, no `.env`, port 3000 responds, `/health`, `.env.example` present, secret scan, prints own-code line count).
- **T8.2** Final `README.md`: quickstart, what works without keys, architecture, safety design, eval results, honest limitations, demo scenarios.
- **T8.3** Tag `v1.0`.

## 8. Milestones and the cut line

| Milestone | Contains | Meaning |
|---|---|---|
| A: Submittable | T0 to T3 | Passes every hackathon check and shows the signature flow |
| B: Competitive | A + T4, T5.1 to T5.3, T2.6 numbers, T7.3 | All three promised flows work offline |
| C: Standout | B + T5.4, T6, T7, user test results | Evidence and polish |

If time runs short, drop in this order: T7.4, T6, T5.4, T7.1. Never drop T0, T2, T3, or T8.1.

## 9. Risks

| Risk | Plan |
|---|---|
| Docker fails on the evaluator's machine | CI plus M3 on a second machine; pinned images; no host-specific paths |
| Mic blocked (non-localhost HTTP) or Firefox | Typing fallback and tap-to-run demos for every flow |
| No Marathi voice on a device | Always show text; message explains; M2 documents which devices work |
| False alarms on genuine messages | Safe messages in the eval set; hedged wording; never "safe, proceed" |
| Scope creep | `AGENTS.md` forbids it; ideas go to "Ideas parked" |
| Session limits | One commit per task, tracker updated in the same commit, push every time |
| Own-code rule | All logic ours; commit history shows work during the hackathon |
| Secrets leaked | `.env.example` only, secret scan in `verify.sh` |
