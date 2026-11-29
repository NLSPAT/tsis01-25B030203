# Meiirim Karken | Personal Portfolio

First implementation candidate, 2026-11-29. Original cinematic sunset-inspired personal portfolio for KBTU Software Engineering TSIS #01. No copied game assets.

## Run locally
From this folder, run `python -m http.server 8000`, then open `http://localhost:8000`. The locale JSON files require HTTP; opening index.html directly is not a full test. No package installation or build step is needed.

## Project structure
- `index.html`: semantic English fallback and one-page navigation.
- `styles.css`: responsive layouts, original gradients, parallax and scroll reveals; reduced motion supported.
- `app.js`: asynchronous locale selection, browser-local language preference, grade calculator, motion.
- `content/`: EN/RU/KK catalogs; review translations before final submission.
- `assets/portrait.jpg`: student-supplied photo, optimized without metadata; rights must be confirmed before publishing.
- `docs/`: requirements, acceptance criteria, diagrams, test plan and workflow records.
- `AGENTS.md`: repository instructions.

## Deployment
Upload index.html, styles.css, app.js, assets/ and content/ into InfinityFree `htdocs`. Target URL: https://meiirimkarken.freedev.app/ (not verified live). Test the HTTPS URL, all three languages, screen widths, contacts and calculator. Record actual commit SHA and date; do not claim deployment until verified.

## Privacy and status
Scores are processed in the browser, never saved or sent. Only language preference is stored locally if available. No login, tracking, database or secrets. Student ID and private submission materials are excluded. No redistribution license is granted for the portrait. Code licensing remains a student decision. Browser acceptance tests and teacher checkpoints remain open.
