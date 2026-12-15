# AGENTS.md

## Project

Director’s Note is a prototype for an independent cinema journal and film archive. The visual design draws on camcorder displays, using a dark palette, yellow accents, Share Tech Mono and film frames with different aspect ratios.

## Repository layout

| Path | Purpose |
| --- | --- |
| `app/` | Current React and Vite prototype |
| `app/src/App.jsx` | Main React component and archive UI |
| `app/src/index.css` | Shared styles and visual design |
| `app/src/data/films.json` | Fictional film dataset used by the React app |
| `app/public/` | Static assets served by Vite |
| `src/data/stage-1-simple-collection/` | Earlier Stage 1 dataset |

Use the existing layout. Check which dataset and assets the active app reads before editing them.

## How to work

- Take one issue or task at a time. Read linked GitHub issues first and use their **Done when** criteria as the finish line. For a direct request, use the outcome Leah asked for. If the scope is unclear or too large, suggest a smaller task.
- Show Leah a short plan and wait for approval before editing files.
- Make small, focused changes. Reuse the existing React components, CSS and data structures where they fit. Keep the code explicit enough for Leah to read, explain and change.
- Keep features, files and dependencies within the agreed scope. Verify unfamiliar APIs and say when something is uncertain.
- Explain what changed and how to check it. Give Leah enough detail to review the change herself.
- Once the checks pass, use a descriptive commit message with the issue number when there is one. Confirm the repository before Git operations. Push only with Leah’s authorisation, and treat the shared bootcamp repository as pull-only.

## GitHub issues

When asked to draft an issue, use the repository’s template if one exists. Otherwise use **Why**, **Done when** with three to five verifiable criteria, and **Leave for later** for tasks. Show the draft for approval and create it on GitHub only when asked.

## Run and verify

Run these commands from `app/`.

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Install dependencies with `npm ci` when needed. Run lint and the production build for app changes. Check the affected behaviour in a browser and report what you verified or could not verify.

For UI changes, check the affected view at desktop and narrow mobile widths. Use semantic HTML with one main heading per page. Check that controls work with a keyboard, focus is visible, text has sufficient contrast and the page has no unintended horizontal scrolling. For changes to film frames, check that the images load and that each frame respects its film’s configured aspect ratio.

## Data and assets

Use the existing fictional film data and project artwork. Use original or placeholder assets for new prototype content unless Leah approves a specific source. Keep credentials, personal information and private material out of project files, commits and prompts.
