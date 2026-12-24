# OP Marriage V6

A private arranged-marriage companion for men: add a rishta, prepare for a conversation, save a reflection, and understand the next step. One production site, with older versions retained in Git history.

## Develop and deploy

Requires Node.js 18 or newer. No frontend dependencies or package installation are needed.

```sh
node scripts/build.mjs
# Inspect dist/index.html or serve dist/ locally.
npx wrangler deploy
```

Cloudflare Worker: `opmarriage`. Production branch: `main`.
Keep the Cloudflare dashboard build command empty and the production deploy command `npx wrangler deploy`. The top-level `build.command` in `wrangler.jsonc` runs the Node build automatically before Wrangler deploys the generated `dist` assets. Do not use `npm run build`: this project does not have an npm build script. Do not use a command that checks out the old V5 branch for production.

## Source layout

- `public/index.html`: preserved V4/V5 baseline containing the existing data engine, validation, import/export, and approved embedded image assets. Do not deploy this source file directly for V6.
- `src/v6.js`: journey-oriented views, one-question assessment flow, note-first capture, and unified report.
- `src/v6.css`: responsive V6 visual system.
- `src/questions.js`: stable question IDs, 90 English and 90 Roman Hinglish conversation prompts, score calculation, assessment validation and draft persistence.
- `scripts/build.mjs`: removes the old appended V5 presentation, injects V6, checks JavaScript syntax, and writes a self-contained `dist/index.html` plus security headers.
- `docs/v6-release-check.md`: verification results and remaining limitations.

The build accepts either the preserved V4 or V5 baseline. It does not fetch external resources or include user records. Changes to the baseline anchors should be accompanied by a build and regression check.

## V6 experience

New users see one action: Add my first rishta. Returning users see their directory. A person's workspace offers Prepare for my call, We just spoke, and How are we doing. The question library, score breakdown and history are revealed only when requested. There is no swiping to accept/reject people, no ranking, and no Kundli matching.

Compatibility offers a 9-question quick check and 27-question detailed check. Questions appear individually. Answers save as a resumable draft; only a completed check updates the report. Unknowns are excluded from the score. At least 60% weighted question coverage is needed for a headline score. Serious recorded concerns and must-have conflicts suppress the headline and historical scores. These are transparent product rules, not a validated predictor of relationship success.

## Data and privacy

The original `operation_arranged_marriage_v2` storage key and version-2 backup structure remain in use. Existing notes, priorities, V5 assessment history and saved questions are retained. Demo and personal journals remain separate. Keep the same hosted origin to access existing browser data. Export a private backup before changing deployments or browsers.

All app processing is local. No AI endpoint, analytics, remote fonts or third-party scripts are included. Browser storage and JSON exports are not encrypted. This repository must never contain private journals, real match data, private chat exports, API keys, or credentials. Any future OpenRouter integration requires a server-side secret, explicit consent and a separate privacy review.

## Testing status

77 browser interaction, score, backup and responsive-layout checks passed in Chromium. Storage was simulated in the execution sandbox; actual hosted-origin persistence and live Cloudflare publication require separate verification. See `docs/v6-release-check.md`. No claim is made that a numerical compatibility score predicts marriage outcomes.
