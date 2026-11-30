# T3 Design and UML
Static single-page site: HTML provides English fallback, CSS controls responsive layout and scroll effects, JavaScript fetches UTF-8 locale catalogs and manages navigation, calculator and language preference. Browser storage contains only language choice when available. No server-side storage or backend. Navigation: Home, About, Education & skills, Interests, Experience, Projects, Future, Contact & Privacy.
## Design decisions and trade-offs
1. Static HTML/CSS/JS: easy free hosting and small attack surface, but no server-side features.
2. Separate JSON locales: maintainability and matching keys, but fetch errors need handling.
3. Original CSS visual effects: no copied artwork, but reduced-motion support is needed.
4. Normal-flow mobile header: less overlap, but links are less immediately accessible while scrolling.
5. Course markers use data-testid and data-section attributes: automated tests can locate stable elements without changing visual design.
## Models
Editable files: diagrams/language-sequence.mmd, diagrams/components.mmd, diagrams/sitemap.mmd, diagrams/wireframes.md. The component diagram is conceptual.
# Low-fidelity wireframes (proposed)

Desktop (1440 px)
```
+-------------------------------------------------------+
| MEIIRIM     About Education Projects Contact  EN RU KK |
+-------------------------------------------------------+
|  NAME / INTRODUCTION             |  PORTRAIT          |
|  STUDENT / ASPIRING DEVELOPER    |  SUNSET GRADIENT   |
|  [Explore]                      |                    |
+-------------------------------------------------------+
|  ABOUT / EDUCATION / SUBJECTS                         |
+-------------------------------------------------------+
|  INTERESTS / ACHIEVEMENTS        |  EXPERIENCE         |
+-------------------------------------------------------+
|  PROJECT: SCORE CALCULATOR      |  FUTURE PLANS       |
+-------------------------------------------------------+
|  CONTACT / PRIVACY                                    |
+-------------------------------------------------------+
```
Mobile (360 px)
```
+------------------------+
| MEIIRIM    EN RU KK    |
| [Section menu]         |
+------------------------+
| PORTRAIT               |
| NAME / INTRO / EXPLORE |
+------------------------+
| ABOUT                  |
| EDUCATION / SUBJECTS   |
| INTERESTS / EXPERIENCE |
| PROJECT / CALCULATOR   |
| FUTURE / CONTACT       |
| PRIVACY                |
+------------------------+
```
All sections are scrollable. Motion is progressive enhancement. No content is hidden behind a required animation.
