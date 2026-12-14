# Eugenio Pasos — Engineering Portfolio

Static personal engineering portfolio hosted via GitHub Pages at [https://ecpasos.github.io](https://ecpasos.github.io).

## Structure

- `index.html` — Home page with the project console, experience timeline and contact links.
- `projects/` — Project notes:
  - `projects/dexterous-hand.html`
  - `projects/autonomous-mapping-rover.html`
  - `projects/me405-romi.html`
  - `projects/pick-and-place.html`
- `resume.html` — Resume that prints to one letter-size page.
- `contact.html` — Direct contact and repository links.
- `assets/css/` — Self-hosted font faces (`fonts.css`) and design system styles (`site.css`).
- `assets/js/main.js` — Vanilla JS for the project console, email copy button, and print action.
- `.nojekyll` — Disables Jekyll processing so GitHub Pages serves static HTML/CSS/JS directly.

## Design

Styled with the Mission Control design system from [OpenDesign](https://github.com/nexu-io/open-design) (Apache-2.0). See `DESIGN.md`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
