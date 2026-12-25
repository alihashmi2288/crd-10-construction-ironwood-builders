# DESIGN.md — Ironwood Builders

> **Single Source of Truth** for Ironwood Builders' architectural construction & commercial contracting showcase site (`10_Construction`).
> Agency Template: Customizable Demo · Creative Realm Designs.

## 1. Discovery Context
- **Artifact Type:** Marketing & architectural project showcase website with interactive estimate request flow and project dossier modals.
- **Brand:** **Ironwood Builders** — Architectural Construction, Custom Homes & Commercial Contracting (1420 Blake St, Denver, CO).
- **Audience:** Commercial developers, AIA architects, institutional directors, and custom residential clients across Colorado's Front Range.
- **Primary Action:** `Request a Bid` / `Request a Project Estimate` (generates client-side confirmation code `IW-XXXX`).
- **Brand Adjectives:** Structural, exact, grounded, engineered, accountable.
- **Aesthetic Essence:** Architectural Concrete, Rolled Steel & Safety Ochre.
- **Signature Move:** Hero architectural elevation schematic (engineered SVG structural section drawing with axis grids, elevation datums, and steel/timber callouts) paired with crisp blueprint-grade project specification dossiers.

---

## 2. Color System (OKLCH + Hex Tokens)

Distribution follows ~60% Chalk Concrete canvas, ~30% Graphite Steel dark bands & ink, ~10% Industrial Safety Ochre accent & structural borders.

| Token | Hex | OKLCH | Role | Contrast Notes |
|---|---|---|---|---|
| `--bg-canvas` | `#F4F3F0` | `oklch(0.962 0.005 88)` | Primary light page canvas (architectural chalk concrete) | Base surface |
| `--bg-surface` | `#ECEAE4` | `oklch(0.935 0.008 88)` | Secondary cast-concrete cards & alternating tiles | Subtle tonal step |
| `--bg-sheet` | `#FFFFFF` | `oklch(1 0 0)` | Drafting sheets, modals, active form fields | Crisp elevated plane |
| `--bg-steel` | `#15181B` | `oklch(0.205 0.009 248)` | Heavy dark structural bands, safety band, footer | High-authority anchor |
| `--bg-steel-elevated` | `#1E2328` | `oklch(0.248 0.012 248)` | Dark cards, spec cells, blueprint drawing ground | Lightness-stepped elevation |
| `--ink-primary` | `#15181B` | `oklch(0.205 0.009 248)` | Headings & primary body on light surfaces | > 16:1 on `#F4F3F0` |
| `--ink-secondary` | `#4A5056` | `oklch(0.425 0.014 248)` | Supporting prose & captions on light surfaces | > 7.2:1 on `#F4F3F0` |
| `--ink-muted` | `#5F666E` | `oklch(0.505 0.016 248)` | Metadata, axis labels, table headers on light | > 5.1:1 on `#F4F3F0` |
| `--ink-on-steel` | `#F4F3F0` | `oklch(0.962 0.005 88)` | Primary text on `#15181B` dark steel bands | > 16:1 on `#15181B` |
| `--ink-on-steel-muted` | `#AEB5BD` | `oklch(0.768 0.014 248)` | Secondary text on dark steel bands | > 8.4:1 on `#15181B` |
| `--accent-ochre` | `#C77D20` | `oklch(0.652 0.145 64)` | Primary safety-ochre fill & structural markers | Use `#15181B` text on fill (> 6.5:1) |
| `--accent-ochre-hover` | `#D88C2C` | `oklch(0.698 0.151 66)` | Hover state for primary CTA buttons | Brighter tactile press feedback |
| `--accent-ochre-ink` | `#8F540D` | `oklch(0.492 0.122 61)` | Accessible amber text links/labels on `#F4F3F0` | > 5.2:1 on `#F4F3F0` |
| `--accent-ochre-light` | `#E6A44C` | `oklch(0.768 0.132 69)` | Highlight labels on `#15181B` dark steel | > 8.0:1 on `#15181B` |
| `--border-light` | `#D5D2CA` | `oklch(0.862 0.010 88)` | Crisp 1px hairline rules on light canvas | Structural precision |
| `--border-dark` | `#2B3036` | `oklch(0.305 0.013 248)` | Crisp 1px hairline rules on dark steel | Structural precision |
| `--status-safe` | `#2D6A4F` | `oklch(0.478 0.088 158)` | Safety/verified indicator (paired with icon & text) | Color-independent |
| `--status-error` | `#B42318` | `oklch(0.475 0.175 28)` | Inline form validation errors | > 5.6:1 on `#FFFFFF` |

**Strictly Forbidden:** Purple/indigo/violet gradients, glowing neon shadows, decorative glassmorphism, rounded blob cards.

---

## 3. Typography System

- **Display Face:** `Barlow Condensed` (weights `600`, `700`) — tight engineered architectural presence.
- **Body & UI Face:** `DM Sans` (weights `400`, `500`, `600`, `700`) — clean geometric-humanist readability.
- **Numerals:** `font-variant-numeric: tabular-nums` enforced on all stats, dimensions, sq ft, budgets, timelines, and confirmation codes.

| Role | Font | Size | Weight | Line Height | Tracking |
|---|---|---|---|---|---|
| Display XL (Hero H1) | `Barlow Condensed` | `clamp(3.2rem, 6vw, 5.25rem)` | `700` | `0.94` | `-0.015em` |
| Section Heading (H2) | `Barlow Condensed` | `clamp(2.2rem, 3.8vw, 3.25rem)` | `700` | `1.0` | `-0.01em` |
| Card / Spec Title (H3) | `Barlow Condensed` | `1.5rem–1.75rem` | `600` | `1.12` | `0` |
| Stat / Metric Figure | `Barlow Condensed` | `clamp(2rem, 3vw, 2.75rem)` | `700` | `1.0` | `-0.01em` |
| Body Lead | `DM Sans` | `1.0625rem` | `400` | `1.6` | `0` |
| Body Default | `DM Sans` | `0.9375rem` | `400` | `1.6` | `0` |
| UI / Button / Nav | `DM Sans` | `0.875rem` | `600` | `1.0` | `0.02em` |
| Micro Spec / Caption | `DM Sans` | `0.75rem` | `500` | `1.4` | `0.04em` |

---

## 4. Shape, Spacing & Elevation

- **Base Spacing Unit:** `4px` (composed in `8px` multiples).
- **Container Max Width:** `1320px` with responsive outer gutters (`px-5 sm:px-8 lg:px-10`).
- **Section Rhythm:** Alternating concrete (`#F4F3F0`), cast concrete (`#ECEAE4`), and heavy graphite steel (`#15181B`) bands with `py-20 md:py-28` vertical breathing room.
- **Border Radius (max 2 values):**
  - `--radius-sharp: 0px` — architectural frames, blueprint panels, section bands, spec cells.
  - `--radius-sm: 2px` — buttons, form inputs, filter tabs, modals, subtle demo pill.
- **Elevation Strategy:** Defined edges ONLY (1px hairline borders). No diffuse drop shadows on content cards; subtle backdrop scrim (`bg-[#15181B]/75`) only for modal overlays.

---

## 5. Craft Layer Decisions

1. **Layout & Composition:** Asymmetric 12-column hero (7 cols typographic authority + key structural stats; 5 cols engineered SVG elevation schematic). Hairline-separated 3-column project gallery with live category filtering (`All`, `Commercial`, `Custom Homes`, `Adaptive Reuse`). Horizontal 4-phase sequence timeline (`01` → `04`) justified because it is a genuine build sequence.
2. **Components & States:** Every interactive control defines `default`, `hover`, `active`, `focus-visible` (2px ochre outline with offset), and `disabled` states. Form uses explicit `<label>` elements, proper input types, inline error feedback preserving entered data, and clear confirmation receipt (`IW-XXXX`).
3. **Motion:** Transitions strictly `transform`, `opacity`, and `color`/`border-color` under `220ms` ease-out. Full `@media (prefers-reduced-motion: reduce)` respect.
4. **Iconography:** Crisp inline 1.5px stroke geometric SVG icons (20–24px grid, square caps) matching architectural drafting language.
5. **Imagery:** Zero broken external stock images. Every project tile features a bespoke, high-craft architectural SVG elevation/axonometric plate representing that specific build type (timber-steel commercial atrium, cantilevered mountain residence, historic brick foundry conversion, mass-timber office, courtyard residence, steel fabrication hall).
6. **Accessibility (WCAG 2.2 AA):** Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, `aria-pressed` on filter tabs, keyboard-dismissible modals (`Escape` + focus management), `>= 44px` interactive targets on primary CTAs, color-independent indicators.

---

## 6. Slop-Audit Result

- [x] Zero Inter/Roboto/Arial primary font (uses `Barlow Condensed` + `DM Sans`)
- [x] Zero purple/indigo/violet gradients or glow effects
- [x] Zero diffuse drop shadows stacked on hairline borders
- [x] Zero blob-rounding (`0px–2px` structural radii only)
- [x] Zero leftover boilerplate text (`Next.js Boilerplate`, `ixartz`, Clerk/Sentry/DB)
- [x] Zero broken images (bespoke architectural drafting SVG plates)
- [x] `tabular-nums` on every metric, dimension, timeline, and bid code
- [x] WCAG 2.2 AA contrast verified on both concrete light & steel dark bands
- [x] Agency signature present in footer and clean fixed bottom-right pill
- [x] Builds cleanly with `npm run build` (`next build`) and zero external keys
