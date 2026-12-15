# Eugenio Pasos — Engineering Portfolio

Static personal engineering portfolio hosted via GitHub Pages at [https://ecpasos.github.io](https://ecpasos.github.io).

## Structure

- `index.html` — Showcase landing page (`Experience` mode) with signal-layer project inspector, verified architecture diagrams, and experience ledger.
- `projects/` — Technical notes (`Read` mode):
  - `projects/dexterous-hand.html`
  - `projects/autonomous-mapping-rover.html`
  - `projects/me405-romi.html`
  - `projects/pick-and-place.html`
  - `projects/adas-mini.html`
- `resume.html` — Print-ready HTML curriculum vitae.
- `contact.html` — Direct contact and repository links.
- `assets/css/` — Self-hosted font faces (`fonts.css`) and design system styles (`site.css`).
- `assets/js/main.js` — Vanilla JS for the signal-layer inspector, email copy button, and print action.
- `.nojekyll` — Disables Jekyll processing so GitHub Pages serves static HTML/CSS/JS directly.

## Local Preview

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
