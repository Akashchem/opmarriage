# V6 verification - 24 December 2026

## Result

77 checks passed using Chromium with Playwright. No JavaScript errors and no external application requests were recorded. The generated HTML also passed a Node VM syntax check. Desktop, mobile, dark appearance and print-media screenshots were inspected.

## Coverage

- First visit starts in an empty personal workspace, not fictional matches.
- Alias-only creation, note-first recording, editing, safe HTML escaping, and opening the single report after save.
- One primary action in the match journey; call preparation, reflection and report remain discoverable.
- Three stage-appropriate question suggestions shown one at a time; 90 English and 90 Roman Hinglish prompts; saving and removing prompts per match.
- Quick and detailed assessments; one question per screen; required answer/unknown selection; saved draft and resume; coverage and weighted score boundaries.
- Latest quick answers carried into a detailed check without resurrecting stale mode-specific answers.
- V5 fixture migration preserving names, notes, priorities, completed assessment history and saved question IDs.
- JSON download, restore and validation; demo/personal separation; corrupt storage recovery guard.
- Serious concerns suppress reassuring headline scores; evidence links, resolution tools, and non-negotiables remain available.
- Selective family summary starts with nothing selected.
- Existing note and priority editors, modal Escape dismissal, and browser Back navigation.
- Horizontal overflow checks on landing, journey, guide and assessment at widths 320, 375, 390, 768, 1280 and 1440 pixels.
- Same report in print-media rendering; dark appearance.

## Limits

The test environment prohibits ordinary file/HTTP browser navigation. Tests mounted the generated HTML in Chromium and injected a localStorage fixture. This exercises application read/write/validation behaviour but does not verify native hosted-origin persistence. The initial build used the preserved local V4 baseline; the build normalizes both the V4 baseline and the V5 extension present in GitHub. Live Cloudflare publication must be checked separately.

These were automated and visual QA checks, not user research or a validated relationship assessment. Screen-reader testing, physical-device testing, actual printer/PDF output, and hosted refresh/reopen persistence remain outstanding. OpenRouter integration is not implemented.

## Hosted smoke check

On the permanent production origin, use fictional data: create an alias, save a note, start a check, reload, resume, complete it, export JSON and verify the contents. Test on a phone. Private real-data backups should be made locally and must not be uploaded to this repository.

## Deployment

One main-branch release. Wrangler's custom build executes `node scripts/build.mjs` and deploys `dist/`. Existing production URL and browser storage key remain unchanged. No new Worker, account, AI key or hosting service is needed. Revert this release commit for rollback; do not delete browser storage.
