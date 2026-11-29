# AI workflow: planning and evidence collection

This file began as a pre-implementation plan. See the dated implementation update below for actual work and outstanding evidence.

## Proposed initial implementation prompt (not yet sent)
Build an original, responsive personal portfolio for Meiirim Karken using semantic HTML, CSS and vanilla JavaScript. Use docs/requirements.csv, docs/user-stories.md, docs/wireframes.md and the three content JSON files as the context. Use the supplied portrait only with confirmed rights. Implement EN/RU/KK language switching for all essential text and metadata while retaining the section. Create an original cinematic sunset-gradient visual style with optional scroll reveals; honor prefers-reduced-motion and never hide essential content on script failure. Add a sample-score Grade Calculator (0–100, mean, reset, localized validation). Do not store or transmit scores; do not expose identifiers or secrets. Use relative paths and a static structure compatible with InfinityFree. No copied Rockstar assets, no paid services, no authentication, no database. Include a README, AGENTS.md, testable acceptance criteria and a file map. Return the first usable files and describe how to test them. Do not assert tests were run unless they were actually executed.

## Six exchanges to preserve in full
1. Planning: requirements, stories, scope and privacy (the current ChatGPT planning conversation is a candidate; export exact full messages).
2. Implementation: exact initial prompt, first usable output, and files/commit.
3. Testing: test plan and actual execution evidence.
4. Debugging: real defect, AI response, correction and retest.
5. Refactoring: concrete change and before/after evidence.
6. Agentic review: review against requirements, security, accessibility and maintainability.

For every exchange preserve date, tool/model (when visible), full prompt, full response, output used, issues, changes and verification. Record at least three accepted, one corrected and one rejected suggestion based on actual findings.

## Implementation update — 2026-11-29
ChatGPT created a first implementation candidate using the supplied student facts, existing requirements and cinematic GTA VI-inspired design request. No Rockstar assets were included. The student supplied the GitHub repository URL, which triggered implementation in this conversation. Preserve the full exact conversation (including earlier user instructions and assistant response), rather than treating the proposed prompt above as an actual sent prompt.

During source inspection, a mismatch was identified between the initial three-required-score calculator and AC-06, which specifies 70 and 90 yielding 80. The implementation was corrected to require two scores and allow an optional third. Automated browser navigation was blocked by the execution environment; no browser PASS is claimed. Static validation is recorded separately. Actual user testing, independent agent review, teacher feedback, commits and hosting evidence remain pending.
