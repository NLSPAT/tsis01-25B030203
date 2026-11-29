# Meiirim Karken | Personal Portfolio

Release candidate v1.2.0 — KBTU Software Engineering TSIS #01, 29 November 2026.

- Website: https://meiirimkarken.freedev.app/
- Repository: https://github.com/NLSPAT/NLSPAT-meiirim-portfolio

An original cinematic sunset-inspired, responsive personal portfolio in English, Russian and Kazakh. No copied game assets or paid dependencies. The sample-score calculator computes the arithmetic mean of two or three values (0–100).

## Run locally
Run `python -m http.server 8000` from the repository root and open `http://localhost:8000`. No installation or build step is required. Serve via HTTP rather than opening index.html directly because locale catalogs are fetched.

## Structure
- `index.html`: semantic single-page navigation and English fallback.
- `styles.css`: responsive styling, visible focus and reduced-motion support.
- `app.js`: translation, local language preference, calculator and scroll effects.
- `content/`: English, Russian and Kazakh JSON catalogs and contact inventory.
- `assets/`: student-supplied portrait.
- `docs/`: requirements, stories, design, tests, review and release notes.
- `AGENTS.md`: coding and verification instructions.

## Deployment
Upload index.html, styles.css, app.js, assets/ and content/ directly into InfinityFree `htdocs`. The student reported successful HTTPS deployment and functional checks on 29 November 2026. The first version was followed by mobile and accessibility updates. See `docs/release-notes.md` and `docs/test-traceability.csv` for the evidence and limitations. The final tag and SHA must be recorded after publishing the documentation commit.

## Privacy and licensing
Scores are processed in the browser, not stored or sent by the application. Language preference is stored locally when possible. No authentication, tracking code, database or secrets are required. Hosting itself may process ordinary request data. The supplied portrait is intended for this portfolio; no redistribution license is granted. No open-source license has been selected for the code. Student ID and private submission materials must stay outside the public repository.

## Known limitations
The student reported successful functional and regression tests, but full WCAG conformance, exact viewport measurements, measured network performance, and failure-mode tests are not established. No formal teacher checkpoint approval is claimed. Browser automation was blocked in the assistant environment. Translation wording for the degree program should be checked against official university terminology.
