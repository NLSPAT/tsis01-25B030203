# Meiirim Karken | Personal Portfolio
KBTU Software Engineering TSIS #01. Course submission tag: v1.0 (to be created after upload); prior release v1.2.0, 770729e, 29 November 2026.
- Website: https://meiirimkarken.freedev.app/
- Repository: https://github.com/NLSPAT/tsis01-25B030203
- AI coding platform: ChatGPT (conversation-based; no separate project URL supplied).
## Run locally
`python -m http.server 8000 --directory src` then open `http://localhost:8000` for local development only. Deploy the contents of src/ directly to htdocs on InfinityFree.
## Scope and conventions
Original static multilingual portfolio with EN/RU/KK and sample-score calculator. No auth, database, tracking or grade storage. UTF-8; semantic HTML; separate CSS, JavaScript and JSON catalogs; relative asset paths. Keep language keys aligned and never publish credentials or unnecessary private data.
## Acceptance
See docs/requirements.csv, docs/tests.csv and docs/01_requirements.md. The course requires data-testid language buttons, data-section content markers, correct html lang, alt text, responsive 375 px layout and HTTPS. The student reported 21 passing historical test executions; marker revision is statically checked, not yet verified on the hosted site.
## Structure
src/ runtime; docs/ working engineering records, diagrams and evidence; ai/ real exchange transcriptions; submission/ five grading artifacts. LICENSES.md covers sources. submission.json follows the course schema. Do not submit before tagging the final commit and completing Microsoft Forms.
