# STATUS.md — Free AI Worksheet Pack

## What was built

A free, fillable, printable starter kit of AI worksheets for beginners, published by **Asdale Dynamics, LLC**. The kit helps adults new to AI record prompts, track tools, log usage, and run safety checks — all without an account, email, or internet connection after download.

Files included:

- `idea.md` — STEP 0 idea validation (VERDICT: BUILD).
- `README.md` — project overview with a Usage section and copy-paste commands.
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `package.json` — npm project with `npm test` script (runs `node --test`).
- `test/test.js` — automated offline tests verifying files, word counts, no placeholders, working local links, and printable HTML.
- `worksheets/prompt-templates.md` — fill-in-the-blank prompt templates + prompt log.
- `worksheets/tool-tracker.md` — AI tool tracker, budget tracker, trial reminders.
- `worksheets/ai-log.md` — daily, weekly, and monthly AI usage log.
- `worksheets/safety-checklist.md` — privacy and safety checklist (education only, not medical advice).
- `printable/prompt-templates.html` — printable, fillable HTML version of prompt templates.
- `printable/tool-tracker.html` — printable, fillable HTML version of tool tracker.
- `printable/ai-log.html` — printable, fillable HTML version of AI log.
- `printable/safety-checklist.html` — printable, fillable HTML version of safety checklist.

## How to run it

### Use the Markdown worksheets

Open any Markdown worksheet in a text editor (Notepad, TextEdit, VS Code, Obsidian, or any Markdown reader):

```bash
code worksheets/ai-log.md
```

Fill in the blank sections directly in the file, or print the page and write on paper.

### Use the printable HTML worksheets

Open any HTML file in your web browser (Chrome, Firefox, Safari, Edge):

```bash
open printable/ai-log.html
```

On Windows:

```cmd
start printable\ai-log.html
```

Fill in the form fields on screen, then press `Ctrl + P` (or `Cmd + P` on Mac) to print. The print stylesheet hides screen-only elements and prints a clean worksheet. No account and no internet connection are needed.

### Run the automated tests

```bash
npm test
```

Or run Node's test runner directly:

```bash
node --test
```

Tests run offline and require no network access.

## Verification results

`npm test` passes: 8 of 8 subtests pass (5 top-level test files, all subtests pass).

Verified:
- All required files exist (README, LICENSE, idea.md, STATUS.md, package.json, 4 worksheets, 4 printable HTML files).
- LICENSE contains the exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- README credits Asdale Dynamics, LLC and has a Usage section with copy-paste commands (`npm test`, `node --test`).
- Each Markdown worksheet has 3000+ words.
- No stubs, TODOs, or placeholder content in worksheets.
- Printable HTML files are non-empty and include print styles (`@media print`).
- All local links between worksheets resolve correctly.

## Known gaps

- No live demo or hosted site; this is a local-first, download-and-print kit by design.
- Worksheets are Markdown/HTML files, not a web application; filling them in requires a text editor or browser and printing locally.
- Word counts were verified by a simple whitespace split; formatted tables count toward the total.
- No CI/CD workflows (`.github/workflows` intentionally omitted per project rules).
- Not tested with every browser or screen reader; print layout verified by CSS `@media print` rules only.

## Credit

Published by **Asdale Dynamics, LLC** (Indiana, formed October 2026), the LLC of registered nurse turned AI author Dylan Asdale. Credit Asdale Dynamics, LLC. Education only; not medical advice.
