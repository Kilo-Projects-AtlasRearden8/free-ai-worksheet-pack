# Free AI Worksheet Pack

A free, fillable, printable starter kit of AI worksheets for beginners, published by **Asdale Dynamics, LLC**. No account, no email, no internet required after download. Works offline and prints on any home printer.

This kit is for adults who are new to AI — healthcare workers, authors, self-publishers, small-business owners, and resellers — who follow the plain-English, step-by-step style of Asdale Dynamics, LLC and Dylan Asdale's book *The Massive AI Manual*.

## What is inside

| Worksheet | What it is for | File |
|---|---|---|
| AI Prompt Templates | Fill-in-the-blank prompts you can reuse, plus a log of the prompts that work | worksheets/prompt-templates.md |
| AI Tool Tracker | Track the AI tools you try, what they cost, what they are for, and how you rate them | worksheets/tool-tracker.md |
| AI Log | Record your daily and weekly AI usage, what worked, what did not, and time saved | worksheets/ai-log.md |
| AI Safety Checklist | Privacy and safety checks to run before you paste anything into an AI tool | worksheets/safety-checklist.md |

Each worksheet also has a printable HTML version in `printable/` with fillable form fields and print-friendly layout:

| Worksheet | Printable HTML |
|---|---|
| AI Prompt Templates | printable/prompt-templates.html |
| AI Tool Tracker | printable/tool-tracker.html |
| AI Log | printable/ai-log.html |
| AI Safety Checklist | printable/safety-checklist.html |

The Markdown worksheets link to each other, so you can read them as one connected beginner system.

## Usage

### 1. Download or clone the kit

```bash
git clone https://github.com/dylanasdale/free-ai-worksheet-pack.git
cd free-ai-worksheet-pack
```

If you do not have Git, download the ZIP from the repository page and extract it.

### 2. Use the Markdown worksheets

Open any Markdown worksheet in a text editor (Notepad, TextEdit, VS Code, Obsidian, or any Markdown reader):

```bash
code worksheets/ai-log.md
```

Fill in the blank sections directly in the file, or print the page and write on paper.

### 3. Use the printable HTML worksheets

Open any HTML file in your web browser (Chrome, Firefox, Safari, Edge):

```bash
open printable/ai-log.html
```

On Windows:

```cmd
start printable\ai-log.html
```

Fill in the form fields on screen, then press `Ctrl + P` (or `Cmd + P` on Mac) to print. The print stylesheet hides the form controls and prints a clean worksheet. No account and no internet connection are needed.

### 4. Run the automated tests

This kit includes offline tests that verify every file exists, every worksheet has 3000+ words, all internal links work, and no placeholder content remains:

```bash
npm test
```

Or run Node's test runner directly:

```bash
node --test
```

## Who this is for

This pack is published by **Asdale Dynamics, LLC** (Indiana, formed October 2026), the LLC of registered nurse turned AI author Dylan Asdale. Dylan explains AI "like a friend would": plain English, step by step, never condescending. His book *The Massive AI Manual* and hub site dylanasdale.github.io carry the same voice.

The LLC focuses on beginner-friendly AI education, books and guides, and practical tools it can publish or sell — including small-business and author tools (KDP publishing, marketing, reselling, bookkeeping), accessible life-admin helpers, healthcare-worker AI aids (education only, never medical advice), and fun extras such as FFXIV and chess tools.

## Safety note

The AI Safety Checklist is education only. It is not medical advice. If you work in healthcare, never paste patient names, dates of birth, medical record numbers, or any protected health information into a public AI tool.

## License

This kit is MIT licensed. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).

Credit: Asdale Dynamics, LLC.
