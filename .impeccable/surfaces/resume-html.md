---
version: 1
slug: "resume-html"
primary_target: "resume.html"
related_targets: ["projects/dexterous-hand.html","projects/autonomous-mapping-rover.html","projects/me405-romi.html","projects/pick-and-place.html","contact.html","404.html"]
---

# Surface Brief: Read-Mode Documents (resume.html & projects/*.html)

- **Mode:** Read
- **Primary Audience:** Robotics and embedded systems engineering recruiters, hiring managers, and engineering leads reading technical specifications, hardware/software interfaces, or printing Eugenio Pasos's CV.
- **Job & Action:** Read verified engineering case studies (architecture, buses, control loops, files) or inspect/print the full chronological CV, then navigate cleanly between project notes, GitHub repositories, and contact routes.
- **Constraints:** Calm 68ch reading column framed by the Technical Monograph & Lab Note ground (`#f6f5f1`), charcoal ink (`#191c1f`), deep slate-teal accent (`#1d5b63`), Source Serif 4 + Public Sans + JetBrains Mono, strict factual grounding (LinkedIn PDF + `github.com/ecpasos`), zero unverified metrics, zero fake videos, zero SOARM_101 / Romi YouTube / Big 5 / Roosevelt High School.

## Direction contract

THESIS: Calm, distraction-free technical notes and print-ready CV documents where the Technical Monograph frame holds navigation, metadata tables, and crisp inline architecture schematics while the reading column stays unencumbered.

OWN-WORLD: Same monograph paper (`#f6f5f1`), recessed archive plates (`#ece9e0`), plate surface (`#fbfaf7`), hairline rules (`#d5d1c7`), charcoal ink (`#191c1f`), muted slate (`#454b52`), and deep slate-teal (`#1d5b63`) links/actions, plus an explicit `@media print` stylesheet for clean PDF/paper output on `resume.html`.

STORY: On project writeups, a reader moves from header context and repository links into a bespoke system diagram, bus/component breakdown, firmware/control execution details, and verified file index before stepping directly to the next project note; on `resume.html`, a recruiter scans summary, experience, education, skills, and credentials or clicks `Print / Save PDF`.

FIRST VIEWPORT: Compact editorial header (`Eugenio Pasos` + `Projects`, `Experience`, `Resume`, `Contact`), a direct back link, the `h1` document title, concise one-sentence framing lead, verified metadata row (repository, role/context, hardware target), and the opening diagram or CV toolbar above the fold.

FORM: Technical Monograph & Lab Note (`seed:54578056cedb9cba`). Read-mode column framing: structured specification tables, inline single-stroke SVG bus/pipeline/FSM diagrams, and print-ready typography.

FINISH: verified across desktop (1440x900) and mobile (390x844), zero `impeccable detect` issues, and captured in `DESIGN.md`.
