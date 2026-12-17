---
name: Eugenio Pasos — Engineering Portfolio
description: Technical Monograph & Lab Note design system for hardware, firmware, and ROS 2 robotics documentation.
colors:
  slate-teal: "#1d5b63"
  slate-teal-deep: "#144349"
  slate-teal-tint: "#e3eceb"
  monograph-stone: "#f6f5f1"
  archive-plate: "#ece9e0"
  vellum-plate: "#fbfaf7"
  charcoal-ink: "#191c1f"
  slate-muted: "#454b52"
  graphite-faint: "#555c64"
  hairline-rule: "#d5d1c7"
typography:
  display:
    fontFamily: "\"Source Serif 4\", Georgia, serif"
    fontSize: "clamp(1.875rem, 3.3vw, 2.675rem)"
    fontWeight: 700
    lineHeight: 1.07
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "\"Source Serif 4\", Georgia, serif"
    fontSize: "clamp(1.75rem, 2.7vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Source Serif 4\", Georgia, serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.01em"
  body:
    fontFamily: "\"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0em"
rounded:
  none: "0px"
  xs: "2px"
spacing:
  xs: "0.5rem"
  sm: "0.85rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.slate-teal}"
    textColor: "{colors.vellum-plate}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1.35rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.slate-teal-deep}"
    textColor: "{colors.vellum-plate}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1.25rem"
    height: "44px"
  layer-button:
    backgroundColor: "{colors.vellum-plate}"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.95rem"
    height: "44px"
  layer-button-active:
    backgroundColor: "{colors.slate-teal}"
    textColor: "{colors.vellum-plate}"
  copy-button:
    backgroundColor: "{colors.vellum-plate}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.85rem"
    height: "44px"
---

# Design System: Eugenio Pasos — Engineering Portfolio

## Overview

**Creative North Star: "The Technical Monograph"**

An editorial engineering notebook built for robotics and embedded systems reviewers. Warm archival paper, 1px hairline rules, single-stroke signal schematics, and self-hosted typography replace dark-mode glass cards and skill badges.

- **Experience mode (`index.html`):** Asymmetric hero with verified Foxglove capture, Signal-Layer Inspector, rule-separated project rows, and experience ledger.
- **Read mode (`projects/*.html`, `resume.html`):** Calm `68ch` reading measure with specification tables, schematics, and `@media print` CV export.

## Colors

### Primary
- **Slate Teal** (`slate-teal`): Primary CTAs, active nav underlines, active inspector buttons, links, and active SVG arrows.
- **Slate Teal Deep** (`slate-teal-deep`): Hover state for primary buttons and links.
- **Slate Teal Tint** (`slate-teal-tint`): Background wash behind spec rows matching the inspected signal layer.

### Neutral
- **Monograph Stone** (`monograph-stone`): Base document ground.
- **Archive Plate** (`archive-plate`): Inspector bar, credentials panel, table headers, and footer ground.
- **Vellum Plate** (`vellum-plate`): Figure frames, schematic plates, table cells, and default control buttons.
- **Charcoal Ink** (`charcoal-ink`): Headings, top project rules, and secondary button strokes.
- **Slate Muted** (`slate-muted`): Narrative copy, bullets, and inactive nav links.
- **Graphite Faint** (`graphite-faint`): Dates, metadata, captions, and specification keys.
- **Hairline Rule** (`hairline-rule`): 1px structural dividers across lists, plates, and tables.

### Named Rules
**The Single-Accent Discipline Rule.** Only Slate Teal and its deep/tint derivatives carry hue; never add neon glows or multi-color badges.

## Typography

**Display Font:** Source Serif 4 (Georgia, serif) — self-hosted `.woff2`
**Body Font:** Public Sans (system sans-serif) — self-hosted `.woff2`
**Label/Mono Font:** JetBrains Mono (monospace) — self-hosted `.woff2`

### Hierarchy
- **Display** (`700`, `clamp(1.875rem, 3.3vw, 2.675rem)`, `1.07`): Hero `h1`.
- **Headline** (`700`, `clamp(1.75rem, 2.7vw, 2.25rem)`, `1.15`): Section openers and Read-mode `h1`.
- **Title** (`700`, `clamp(1.375rem, 2.2vw, 1.75rem)`, `1.18`): Project entry titles and `h2` headings.
- **Body** (`400`, `1rem`, `1.62`, `68ch` max measure): Technical prose and tables.
- **Label** (`500`, `0.8125rem`, `1.45`, `tabular-nums`): Bus rates, ROS 2 topics, filenames, dates, and schematic labels.

### Named Rules
**The Heading Stands Alone Rule.** Never place kickers, eyebrows, or numbered badges above a heading; metadata sits below the heading.

## Layout

Two shells: `74rem` (`calc(100% - 2.5rem)`, `1.75rem` gutter below `640px`) on `index.html`/footers, and `56rem` around a `68ch` reading column on Read-mode pages. Asymmetric two-column splits collapse to `1fr` at `960px`; spec rows stack vertically below `640px`.

## Elevation & Depth

No shadows. Depth comes from tonal plate contrast (`monograph-stone` vs. `archive-plate` vs. `vellum-plate`) and `1px` borders.

### Named Rules
**The Zero-Shadow Plate Rule.** Never add `box-shadow`, `backdrop-filter`, or hover elevation lifts; express state via tint, `slate-teal` border emphasis, or opacity.

## Shapes

Square corners (`0px` radius) on all containers, plates, buttons, and schematics; `2px` radius reserved for inline `<code>` spans.

## Components

### Buttons
Square (`0px` radius), `min-height: 44px`. Primary uses `slate-teal` (`0.65rem 1.35rem`) with `slate-teal-deep` hover; secondary uses `1px solid` `charcoal-ink` (`0.65rem 1.25rem`) with `archive-plate` hover.

### Navigation
Single-row masthead (`Eugenio Pasos` + `Projects`, `Experience`, `Resume`, `Contact`), `44px` tap targets, `2px` `slate-teal` active/hover underline.

### Signal-Layer Inspector & Monograph Plates
`archive-plate` strip with `44px` layer toggles (`aria-pressed`) + `aria-live="polite"` readout highlighting matching spec rows with `slate-teal-tint` and dimming non-matches to `0.58`. Schematics render inside `vellum-plate` frames with `1.5px` strokes.

### Data Tables
`1px solid` `hairline-rule` tables inside `overflow-x: auto` wrappers with `archive-plate` headers and `0.72rem 0.95rem` cell padding.

## Do's and Don'ts

### Do:
- **Do** self-host `Source Serif 4`, `Public Sans`, and `JetBrains Mono` and style `::selection`, `caret-color`, `scrollbar-color`, and `:focus-visible`.
- **Do** enforce `min-height: 44px` across buttons, nav links, and project action links, and preserve `@media print` on `resume.html`.

### Don't:
- **Don't** add eyebrow kickers above headings, equal icon-card grids, gradient text, glassmorphic blur, one-sided box stripes, Unicode glyph icons, or placeholder video players.
