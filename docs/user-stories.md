### US-01 / AC-01
As a Visitor, I want to learn about the student so that I can understand his educational background.

**Acceptance:** Given the home page, when I navigate to Education, then I see KBTU, major and school.

**Requirements:** FR-01, FR-02

### US-02 / AC-02
As a Visitor, I want to read interests, work and future plans so that I can understand the person beyond university.

**Acceptance:** Given the site, when I navigate to these sections, then the factual content and privacy statement are present.

**Requirements:** FR-03, FR-05

### US-03 / AC-03
As a Multilingual visitor, I want to switch languages so that I can read in my preferred language.

**Acceptance:** Given a section, when I switch EN/RU/KK, then content, labels, metadata and document language change and the section remains selected.

**Requirements:** FR-07

### US-04 / AC-04
As a Mobile visitor, I want to browse on a small screen so that I can read without horizontal scrolling.

**Acceptance:** Given a 360 px viewport, when I browse every section, then navigation and content fit the screen.

**Requirements:** FR-08, NFR-01, NFR-02

### US-05 / AC-05
As a Visitor, I want to use professional contact links so that I can contact the owner without private data.

**Acceptance:** Given Contact, when I open either link, then it targets the intended public profile and no restricted personal data is published.

**Requirements:** FR-06, NFR-04

### US-06 / AC-06
As a Learner, I want to calculate an average score so that I can check a simple calculation.

**Acceptance:** Given scores 70 and 90, when I calculate, then the result is 80; invalid input shows a localized error and reset clears all fields.

**Requirements:** FR-04, FR-09, NFR-05

### US-07 / AC-07
As a Keyboard or motion-sensitive visitor, I want to browse comfortably so that I can use the site without unnecessary motion.

**Acceptance:** Given keyboard navigation and reduced motion, when I browse, then focus is visible, labels are meaningful, and nonessential motion is disabled.

**Requirements:** FR-11, NFR-03

### US-08 / AC-08
As a Returning visitor, I want to retain language preference so that I can avoid selecting it repeatedly.

**Acceptance:** Given a chosen language, when I reload, then it is restored when storage works; when storage is unavailable, the site still loads safely.

**Requirements:** FR-10, NFR-08

### US-09 / AC-09
As a Maintainer, I want to reproduce and release the site so that I can keep it reliable.

**Acceptance:** Given a release candidate, when I inspect the repository and deployed HTTPS URL, then docs, asset paths, backups and performance checks are available.

**Requirements:** NFR-05, NFR-06, NFR-07, NFR-08
