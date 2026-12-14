# Design

The site uses the **Mission Control** design system from
[OpenDesign](https://github.com/nexu-io/open-design) (Apache-2.0), adapted from a
live dashboard to a portfolio. Tokens live at the top of `assets/css/site.css`.

## Direction

A navy engineering console. Projects are shown as signal paths, and experience is
plotted on a timeline using real dates. There is no simulated telemetry: no fake
clocks, status lights or live counters.

## Color

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0b1120` | Page |
| `--surface` | `#111827` | Project panel |
| `--border` | `#1e3a5f` | Dividers |
| `--border-strong` | `#3d5f8c` | Nodes, buttons, study bars |
| `--fg` | `#e8f0fe` | Text |
| `--muted` | `#9bb1d1` | Labels, secondary text |
| `--data` | `#ffb800` | Engineering values and work periods only |
| `--accent` | `#00d4ff` | Links, active item, focus, main button |

The site is dark only. Printing switches to black on white.

## Type

- JetBrains Mono for headings, values and code.
- Public Sans for everything else. Mission Control specifies Inter; Public Sans was
  already hosted here and fills the same role.

## Components

- **Project console** (`[data-console]`): vertical tabs from 60rem, stacked below that
  and when JavaScript is off.
- **Signal path** (`.path`): HTML, not SVG, so labels stay readable on phones. Dashed
  lines mean wireless.
- **Readouts** (`.readouts`): label and value pairs.
- **Timeline** (`.timeline`): 64 months from September 2021. `--s` is the start month
  and `--m` the length in months. When the range grows, change 64 in the CSS and the
  year positions in `index.html`.

## Rules

- Corners are 3px or less. No shadows, gradients or decorative motion.
- Every number must come from the resume or a public repository.
