# Release notes — v1.2.0 candidate

## Development history (29 November 2026)
1. Initial implementation: original personal portfolio, three languages, scroll effects and sample-score calculator. Student uploaded source to GitHub and deployed it to InfinityFree. Hosting upload required correcting the folder location so index.html was directly in htdocs.
2. Mobile iteration: screenshots showed navigation overlaying headings. Updated mobile header positioning, language control sizing and scroll retention. Initial retest screenshots were ambiguous; the student described scrolling behavior and later reported the mobile version working. Exact final heading/anchor measurements were not recorded.
3. Accessibility iteration: added keyboard/skip navigation improvements, validation state and focus handling, and versioned stylesheet/script URLs. Student reported all six regression checks passing. GitHub Insights screenshot confirms three commits; individual commit IDs were not supplied.
4. Documentation iteration: this update records evidence, known limitations and release instructions without altering runtime files. The student must commit it, tag/archive the final source, and record the actual final SHA.

## Reported checks
Initial: HTTPS, portrait, sections, scroll animations, EN, RU, KK, navigation, Instagram, Telegram, average calculation, invalid input, mobile, another browser, another-person test (15 reported PASS).
Regression: visible Tab focus, average calculation, rejection of 101, reset, three-language switching, mobile (6 reported PASS).
These are 21 reported check executions, including repeated features, not 21 distinct full acceptance criteria. See test-traceability.csv for partial/unexecuted detailed cases.

## Supervision and feedback
The student reported no teacher additions or comments. Formal checkpoint approvals and dates were not provided. A second person was reported to have tested the site; drafted review wording must not be treated as a verified quotation without confirmation.

## Release checklist
- Upload this documentation update to repository root, preserving the docs directory.
- Confirm the final commit and create a tag/release named v1.2.0 (or archive the release).
- Record the full commit SHA and actual release date in the private submission.
- Keep the deployed runtime version aligned with the repository; this documentation-only update does not need to be uploaded to htdocs.
- Keep student ID and private reports out of the public repository.
