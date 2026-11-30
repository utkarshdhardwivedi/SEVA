# AGENTS.md — rules for any coding agent working on Seva

Seva (Senior Elderly Voice Assistant) is a voice-first web app for Indian adults 60+: **Pause and Check** (scam check), **Read and Explain** (documents), **Remind and Reach** (reminders and calling family). It is a hackathon project that is judged by running it, so run-ability beats everything else.

## Read these first, in this order
1. `MASTER_PLAN.md` — what we are building, why, scope, phases.
2. `PROGRESS.md` — what is done, what is next, decisions, known issues.
3. `README.md` — how to run it.

## Resume protocol (start of every session)
1. Read the three files above.
2. Run `git status` and `git log --oneline -10`. If the working tree is dirty, finish or stash it first.
3. Take the first task in the **Tool track** table of `PROGRESS.md` whose status is `DOING`, otherwise the first `TODO` whose dependencies are `DONE`. Do tasks in order. Do not skip ahead.
4. Set that task to `DOING` in `PROGRESS.md` before writing code.

## Finishing a task
1. Make the task's acceptance criteria in `MASTER_PLAN.md` true. Run `npm run check` (lint, types, tests, eval) and `docker compose up --build` when the task touches the build.
2. Set the task to `DONE` in `PROGRESS.md`, fill in the commit message and any notes, and update "Next up".
3. Commit code and `PROGRESS.md` **in the same commit**. Message format: `T2.3: short description`.
4. Push to `origin/main` (`git pull --rebase` first). Push after every task, not at the end.

If you are running out of session: stop at a clean point, set the current task to `DOING` with a note on exactly what is left, add a line to the Session log, commit, push.

## Hard constraints (the hackathon checks these)
- `docker compose up --build` from a fresh clone must start the app on **port 3000** and show the real Seva home screen, not a default server page.
- The app must start and show its main screen **with no `.env` file and no API keys**. Features that need a key show a "key not set" state and everything else keeps working.
- Never commit secrets. Every environment variable gets a placeholder in `.env.example`. `docker-compose.yml` must not require an `.env` file.
- All logic is our own code written during the hackathon. Do not paste in a starter template or large boilerplate.
- Keep the repo public-safe: no personal data, no real phone numbers, no real people's names in test data.

## Product rules (never break these)
- Never tell a user to proceed with a payment. Never claim certainty about scams: use "likely" and "be careful".
- No medical, legal, or financial advice. Medicine labels are read aloud as printed, plus the fixed line to ask a doctor or pharmacist.
- In emergencies, tell the user to call 112 or family. Seva does not replace emergency services.
- An AI layer may only **raise** caution, never lower a rule-based "Likely a scam" or "Be careful" verdict.
- Confirm every action aloud (and on screen) before doing it.
- Every spoken reply also appears as large text. Verdicts use words and icons, never colour alone. Everything must work with no sound and with no microphone.
- Defaults: text at least 28px, buttons at least 72px tall, yellow on black theme with a light option.

## Engineering rules
- TypeScript strict. Small modules. The scam engine, parsers, and extractors are pure functions with unit tests.
- All user-facing strings go through the i18n files (`en`, `hi`, `mr`). No hard-coded UI text.
- User data stays in the browser (`localStorage`). The server is stateless and must not log message contents.
- Prefer few dependencies. Record any new dependency and why in the Decisions log in `PROGRESS.md`.
- Do not expand scope beyond `MASTER_PLAN.md`. If you think something is missing, add it to "Ideas parked" in `PROGRESS.md` instead of building it.
- Manual-track tasks (`M*`) are done by the human. Do not attempt them; if a tool task depends on one that is not `DONE`, use the placeholder data described in the plan and note it.
