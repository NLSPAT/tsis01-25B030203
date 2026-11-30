# T7 Agentic code review
ChatGPT inspected source and requirements, security, accessibility and maintainability. Implementation decisions below reflect actual changes; student must confirm reasons and rejection before submission.
| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Normal-flow mobile header | accepted | Reduce overlay | Commit 2; src/styles.css; T-21 |
| R-02 | Visible focus and invalid field feedback | accepted | Usability | Commit 3; src/app.js; T-16,T-18 |
| R-03 | Versioned CSS/JS URLs | accepted | Reduce stale cache | Commit 3; src/index.html |
| R-04 | Require three scores | corrected | Two required, third optional | src/index.html; T-11 |
| R-05 | Add login/database | rejected | Not needed for public scope; extra security burden; student agreement not independently supplied | No auth in src; student confirmation pending |
Open findings: contrast, exact viewport, reduced motion, storage failure and official translations. Guide update adds stable automated-test selectors. Full browser verification pending.
