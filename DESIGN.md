# DESIGN.md — CareerPilot Editorial Career-Tech Design System

## 1. Design Philosophy

CareerPilot’s visual direction is **Editorial Career-Tech**.

Placement preparation is high-stakes and intellectually demanding. Students preparing for campus placements and technical interviews do not need flashy gamification, purple gradients, noisy animations, or AI-dashboard cliches. They need:

- **Calm, paper-like legibility**: Warm, subdued surfaces that reduce cognitive fatigue over long sessions.
- **Structural precision**: Strict hairline dividers and disciplined alignment inspired by Linear and engineering blueprints.
- **Editorial content hierarchy**: Clear typographic scale and thoughtful white space inspired by high-end technical journals and Notion.
- **Tabular metric clarity**: Tabular figures and high-contrast data readouts inspired by Vercel and financial terminals.

The application communicates quiet competence, academic rigor, and professional maturity.

---

## 2. Product Personality and Intended Experience

CareerPilot balances two primary attributes:
1. **The Focus of a Study Dossier**: Feels like a bespoke leather-and-paper preparation binder digitized into software.
2. **The Precision of a Career Diagnostic System**: Quantitative metrics, milestone graphs, and skill readiness scores presented with unambiguous mathematical clarity.

### Guiding Principles
- **Restraint Over Decoration**: Never add an element solely to fill whitespace.
- **Typography as Primary UI**: Hierarchy is established through font weight, scale, and subtle value shifts rather than colored boxes and badges.
- **Hairlines Over Heavy Shadows**: Depth is communicated via single-pixel borders (`#E5E2DC`) rather than drop shadows.
- **Selective Accent Usage**: Terracotta is reserved exclusively for the single primary call-to-action on a screen or genuine critical urgency. It is never used decoratively.

---

## 3. Color Tokens and Semantic Usage

### Core Semantic Palette

| Token | CSS Variable | Hex | Semantic Role & Purpose |
|---|---|---|---|
| **Canvas** | `--color-canvas` | `#F8F7F4` | Global viewport background; warm off-white canvas |
| **Surface** | `--color-surface` | `#FFFFFF` | Primary card and workspace surfaces |
| **Surface Subtle** | `--color-surface-subtle` | `#F1EFEA` | Secondary surfaces, table headers, hover states, muted badges |
| **Border Hairline** | `--color-border-hairline` | `#E5E2DC` | 1px structural dividing lines and container outlines |
| **Ink Primary** | `--color-ink-primary` | `#18181B` | High-contrast headings, active icons, primary content |
| **Ink Secondary** | `--color-ink-secondary` | `#52525B` | Standard body prose, table cell text, secondary labels |
| **Ink Muted** | `--color-ink-muted` | `#74716A` | Timestamps, micro-labels, breadcrumbs, unselected metadata |
| **Terracotta** | `--color-accent-terracotta` | `#B84F35` | Primary action button, urgent readiness gate blockers |
| **Terracotta Hover** | `--color-accent-terracotta-hover` | `#A0422B` | Hover state for primary Terracotta CTAs |
| **Sage** | `--color-accent-sage` | `#4A6B5D` | Milestone completion, ready gate status, verified skills |
| **Sage Subtle** | `--color-accent-sage-subtle` | `#EEF3F0` | Completion pill backgrounds and success indicator containers |
| **Steel Blue** | `--color-accent-steel` | `#4B6A88` | Technical prerequisites, in-progress tasks, informational badges |
| **Steel Subtle** | `--color-accent-steel-subtle` | `#EDF2F6` | Technical metadata backgrounds, informational containers |

### Accent Color Restrictions
- **Terracotta Rule**: Allowed on at most **one** primary CTA per viewport, plus critical blocker callouts. Strictly forbidden for navigation links, secondary buttons, normal roadmap nodes, or casual icons.
- **No Gradients**: Multi-color gradients, neon accents, and purple/indigo SaaS tropes are strictly prohibited.
- **Active Navigation Rule**: Active desktop navigation uses Ink Primary (`#18181B`) with a hairline indicator, never Terracotta.

### Backward-Compatible Transitional Aliases
During the staged redesign transition:
- **Generic Legacy Accent Aliases**: Tokens such as `--color-accent`, `--color-accent-dark`, `--color-accent-hover`, `--color-accent-light`, `--color-accent-muted`, `--color-accent-foreground`, and `--color-roadmap-active` map to **Steel Blue** (`#4B6A88`) and its subtle tints (`#EDF2F6`), **never to Terracotta**.
- **Dedicated Terracotta Tokens**: Tokens `--color-accent-terracotta` (`#B84F35`) and `--color-accent-terracotta-hover` (`#A0422B`) are reserved exclusively for explicit primary CTAs and critical blockers.
- **Component Compatibility**: Existing components using legacy classes (e.g. `bg-accent`, `text-accent`, `bg-accent-light`) compile and render with calm technical Steel Blue styling during the transition without breaking.
- **Future Redesign Policy**: As individual workspaces and pages are redesigned in subsequent stages, all new components must use dedicated semantic tokens (`--color-accent-terracotta`, `--color-accent-sage`, `--color-accent-steel`) rather than generic accent aliases.

---

## 4. Typography and Font Weights

CareerPilot employs a dual-font typographic system loaded via Next.js self-hosted font optimization:

### Display Typeface: Manrope
- **Font Family**: `"Manrope", ui-sans-serif, system-ui, sans-serif`
- **Utility Class**: `.font-display`
- **Letter Spacing**: `-0.025em` (tight, editorial tracking)
- **Weights Used**:
  - `600` (SemiBold): Section headings, modal titles, card headers
  - `700` (Bold): Page hero headlines, primary readiness score numbers

### Body & Interface Typeface: Inter
- **Font Family**: `"Inter", ui-sans-serif, system-ui, sans-serif`
- **Utility Class**: `.font-sans` (default body font)
- **Weights Used**:
  - `400` (Regular): Narrative explanations, long-form descriptions
  - `500` (Medium): Interactive links, form inputs, list item labels
  - `600` (SemiBold): Micro-labels, table column headers, button text

### Tabular Numerals
- **Utility Class**: `.tabular-nums`
- **CSS Rule**: `font-variant-numeric: tabular-nums;`
- **Application**: Applied to all scores, percentages, milestone hour counts, dates, and comparison tables to prevent character-width jitter.

---

## 5. Typography Hierarchy

| Level | Size | Weight | Tracking | Line Height | Font Family | Example Usage |
|---|---|---|---|---|---|---|
| **Display XL** | 36px (`text-4xl`) | 700 | `-0.025em` | 44px | Manrope | Hero landing header, printable report title |
| **Display L** | 28px (`text-3xl`) | 700 | `-0.025em` | 36px | Manrope | Dashboard greeting, workspace page titles |
| **Display M** | 22px (`text-2xl`) | 600 | `-0.02em` | 28px | Manrope | Section headers, drawer titles |
| **Heading S** | 16px (`text-base`) | 600 | `-0.01em` | 24px | Manrope | Card titles, modal headers |
| **Body Default** | 14px (`text-sm`) | 400 / 500 | Normal | 20px | Inter | Form inputs, task descriptions, table rows |
| **Body Small** | 13px (`text-xs`) | 400 / 500 | Normal | 18px | Inter | Secondary explanations, timestamp strings |
| **Micro Label** | 11px (`font-micro`)| 600 | `0.08em` | 14px | Inter | Uppercase category tags, readiness dimension tags |

---

## 6. Spacing Scale

The spacing rhythm adheres strictly to an 8px base grid with selected 4px micro-steps:

| Token | Class | Value | Primary Usage |
|---|---|---|---|
| `space-1` | `p-1`, `gap-1` | 4px | Icon-to-text gaps, tight badge padding |
| `space-2` | `p-2`, `gap-2` | 8px | Button inline gaps, input inner icon offsets |
| `space-3` | `p-3`, `gap-3` | 12px | Compact item row padding, dropdown options |
| `space-4` | `p-4`, `gap-4` | 16px | Standard card inner padding (compact viewports) |
| `space-5` | `p-5`, `gap-5` | 20px | Table cell horizontal padding |
| `space-6` | `p-6`, `gap-6` | 24px | Standard desktop card padding, drawer inner padding |
| `space-8` | `p-8`, `gap-8` | 32px | Major section vertical gaps |
| `space-12`| `py-12`, `gap-12`| 48px | Page header-to-content separation |
| `space-16`| `py-16` | 64px | Landing page hero vertical padding |

---

## 7. Container Widths

Containers are horizontally centered with uniform padding (`px-4 sm:px-6 lg:px-8`):

- **Workspace Container**: `max-w-7xl` (1280px) — standard desktop workspace for dashboard, roadmap, readiness, and tasks.
- **Reading / Form Container**: `max-w-3xl` (768px) — profile editing, onboarding wizard, single-article views.
- **Modal / Drawer Container**: `max-w-lg` (512px) or `max-w-xl` (576px) — side drawers and focused dialogs.
- **Print Dossier**: `max-w-4xl` (896px) — optimized for standard A4 / US Letter portrait print layouts.

---

## 8. Responsive Breakpoints

Standard Tailwind breakpoints with targeted layout roles:

- **Mobile (`< 640px`)**: Single-column vertical stacking, full-width drawers, bottom action sheets.
- **Tablet (`sm: 640px - 768px`)**: 2-column metric cards, responsive tables with horizontal scroll containers.
- **Standard Desktop (`md / lg: 768px - 1024px`)**: Top navbar visible, sidebar-free top-level navigation, 3-column metric grids.
- **Large Desktop (`xl: 1280px+`)**: Full 4-card metric rows, split workspace views (roadmap list + live preview drawer).

---

## 9. Corner-Radius Rules

Editorial design avoids aggressively rounded "pill" surfaces on large containers:

- **Sharp Containers**: `rounded-none` or `rounded-sm` (4px) — used for technical tables, code blocks, and data grids.
- **Standard Cards**: `rounded-md` (8px) to `rounded-lg` (12px) — used for all content cards, forms, and dialogs.
- **Interactive Controls**: `rounded-md` (6px–8px) — buttons, inputs, select fields.
- **Status Pills**: `rounded-full` (9999px) — reserved exclusively for status tags and category badges.

---

## 10. Border and Surface Rules

- **Default Border**: `border border-border-hairline` (1px solid `#E5E2DC`).
- **No Heavy Shadows**: Eliminate `shadow-md`, `shadow-lg`, and `shadow-2xl` on content cards. Use `shadow-none` or a crisp `shadow-[0_1px_2px_rgba(0,0,0,0.04)]`.
- **Card Background**: Crisp white (`bg-surface`) resting on warm canvas (`bg-canvas`).
- **Dividers**: Clean hairline dividers (`divide-y divide-border-hairline`) between list items and table rows.

---

## 11. Button Hierarchy and States

### 1. Primary CTA
- **Background**: `bg-accent-terracotta` (`#B84F35`)
- **Text**: `text-white`
- **Hover**: `hover:bg-accent-terracotta-hover` (`#A0422B`)
- **Focus**: `focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-terracotta`
- **Usage**: At most one per screen (e.g., "Start Preparation", "Save Changes", "Complete Stage").

### 2. Secondary / Outline
- **Background**: `bg-surface` (`#FFFFFF`)
- **Border**: `border border-border-hairline` (`#E5E2DC`)
- **Text**: `text-ink-primary` (`#18181B`)
- **Hover**: `hover:bg-surface-subtle hover:border-ink-muted`
- **Usage**: Filters, secondary triggers, cancels, export buttons.

### 3. Ghost / Subtle
- **Background**: `bg-transparent`
- **Text**: `text-ink-secondary` (`#52525B`)
- **Hover**: `hover:bg-surface-subtle hover:text-ink-primary`
- **Usage**: Drawer close buttons, table action menus, inline pagination.

---

## 12. Form Controls

- **Input Surface**: `bg-surface border-border-hairline`
- **Typography**: `text-sm text-ink-primary placeholder:text-ink-muted`
- **Focus State**: `focus:outline-none focus:border-ink-primary focus:ring-1 focus:ring-ink-primary`
- **Labeling**: `text-xs font-medium text-ink-secondary mb-1.5`
- **Error State**: `border-accent-terracotta text-accent-terracotta focus:ring-accent-terracotta`

---

## 13. Navigation States (Design Specification for Stage 2)

- **Structure**: Flat top navigation bar, full bleed, sticky at top.
- **Surface**: `bg-surface/90 backdrop-blur-sm border-b border-border-hairline`.
- **Inactive Link**: `text-ink-secondary hover:text-ink-primary text-sm font-medium`.
- **Active Link**: `text-ink-primary font-semibold border-b-2 border-ink-primary` (charcoal/ink, never terracotta).
- **Brand Mark**: `CareerPilot` in Manrope Bold with an editorial logomark.

---

## 14. Tables and Lists

- **Header Row**: `bg-surface-subtle text-ink-muted font-micro text-[11px] uppercase tracking-wider py-2.5 px-4`.
- **Body Rows**: `bg-surface text-ink-secondary text-sm border-b border-border-hairline hover:bg-surface-subtle/50 transition-colors`.
- **Numeric Cells**: `font-variant-numeric: tabular-nums; text-right text-ink-primary font-medium`.
- **Density**: 44px minimum touch targets on mobile, 36px compact rows on desktop data tables.

---

## 15. Status Indicators

| Status | Text Color | Background Color | Border Color | Icon / Visual |
|---|---|---|---|---|
| **Completed / Verified** | `--color-accent-sage` | `--color-accent-sage-subtle` | `transparent` | Checkmark, solid fill |
| **In Progress / Active** | `--color-accent-steel` | `--color-accent-steel-subtle` | `transparent` | Dot indicator, medium weight |
| **Critical Blocker** | `--color-accent-terracotta` | `#FDF2E9` | `transparent` | Warning triangle, bold label |
| **Locked / Pending** | `--color-ink-muted` | `--color-surface-subtle` | `--color-border-hairline`| Lock symbol, muted text |

---

## 16. Progress Visualizations

- **Progress Tracks**: Subdued hairline or 6px tracks (`bg-surface-subtle border border-border-hairline`).
- **Progress Fill**:
  - General Progress: Sage (`#4A6B5D`)
  - Stage Prerequisites: Steel (`#4B6A88`)
  - Lagging Gaps: Terracotta (`#B84F35`)
- **No Glowing Rings**: Progress is displayed via linear bars, structured milestone node maps, and tabular numeric ratios (e.g. `24/42 Nodes`).

---

## 17. Accessibility and Contrast Audit

### Calculated WCAG 2.1 Contrast Ratios

| Foreground | Background | Calculated Ratio | WCAG 2.1 Compliance | Semantic Role & Notes |
|---|---|---:|---|---|
| Ink Primary (`#18181B`) | Canvas (`#F8F7F4`) | **16.54:1** | **AAA** (>= 7:1) | Primary headings, titles |
| Ink Primary (`#18181B`) | Surface (`#FFFFFF`) | **17.72:1** | **AAA** (>= 7:1) | Card body, modal content |
| Ink Primary (`#18181B`) | Surface Subtle (`#F1EFEA`)| **15.42:1** | **AAA** (>= 7:1) | Active table cells, banner text |
| Ink Secondary (`#52525B`) | Canvas (`#F8F7F4`) | **7.22:1** | **AAA** (>= 7:1) | Supporting narrative, subheads |
| Ink Secondary (`#52525B`) | Surface (`#FFFFFF`) | **7.73:1** | **AAA** (>= 7:1) | Card body text |
| Ink Secondary (`#52525B`) | Surface Subtle (`#F1EFEA`)| **6.73:1** | **AA** (>= 4.5:1) | Secondary table text |
| Ink Muted (`#74716A`) | Canvas (`#F8F7F4`) | **4.55:1** | **AA** (>= 4.5:1) | Timestamps, micro-labels |
| Ink Muted (`#74716A`) | Surface (`#FFFFFF`) | **4.87:1** | **AA** (>= 4.5:1) | Metadata, input placeholders |
| Ink Muted (`#74716A`) | Surface Subtle (`#F1EFEA`)| **4.24:1** | **AA Large Only** | *Restriction*: For micro-labels on subtle surfaces, use Ink Secondary (6.73:1) |
| White (`#FFFFFF`) | Terracotta (`#B84F35`) | **4.99:1** | **AA** (>= 4.5:1) | Primary CTA button label |
| White (`#FFFFFF`) | Terracotta Hover (`#A0422B`)| **6.35:1** | **AA** (>= 4.5:1) | Primary CTA button hover |
| Terracotta (`#B84F35`) | Surface (`#FFFFFF`) | **4.99:1** | **AA** (>= 4.5:1) | Urgent blocker callout text |
| White (`#FFFFFF`) | Sage (`#4A6B5D`) | **5.91:1** | **AA** (>= 4.5:1) | Completed status badge label |
| Sage (`#4A6B5D`) | Sage Subtle (`#EEF3F0`) | **5.27:1** | **AA** (>= 4.5:1) | Completed status pill text |
| White (`#FFFFFF`) | Steel (`#4B6A88`) | **5.65:1** | **AA** (>= 4.5:1) | Technical badge label |
| Steel (`#4B6A88`) | Steel Subtle (`#EDF2F6`)| **5.01:1** | **AA** (>= 4.5:1) | In-progress pill text |

*Non-text contrast rule*: Interactive borders that communicate state (such as focus rings or checkbox borders) must use `inkPrimary` (`#18181B`) or `terracotta` (`#B84F35`) rather than hairline border (`#E5E2DC`) to satisfy the 3:1 non-text contrast criterion.

---

## 18. Interaction and Motion Rules

- **Duration**: Interactions are snappy and swift (`150ms` to `200ms`).
- **Easing**: Standard `cubic-bezier(0.16, 1, 0.3, 1)` or `ease-out`.
- **Hover Shifts**: Interactive cards may shift border color from `border-border-hairline` to `border-ink-muted`. Do **not** apply dramatic `translate-y-2` jumps or bouncy scale transitions.
- **Reduced Motion**: All animations must respect `prefers-reduced-motion: reduce`.

---

## 19. Forbidden Design Patterns

1. **No Purple / Indigo Gradients**: Generic AI SaaS gradients are prohibited.
2. **No Heavy Shadows**: `shadow-lg`, `shadow-xl`, and floating colored glow effects are forbidden.
3. **No Over-Rounded Cards**: `rounded-3xl` or pill-shaped cards are forbidden.
4. **No Ubiquitous Terracotta**: Terracotta must not be used on every button or link.
5. **No Decorative Header Icons**: Do not prepend random emoji or icons before standard page headings.
6. **No Fake Metrics**: Never display arbitrary simulated data outside typed state records.
7. **No Glassmorphism**: Frosted glass blur cards with semi-transparent borders are forbidden on workspace surfaces.

---

## 20. Implementation Status Tracker

- [x] **Stage 1 — Design System**:
  - Global CSS semantic tokens configured in `app/globals.css` with Tailwind v4 `@theme`.
  - Self-hosted Next.js font loading: Manrope (600/700) and Inter (400/500/600).
  - Tabular figures, display typography, micro-label utility, page-level H1 typography, and backward-compatible semantic aliases verified.
  - Authoritative design rules documented in this file.

- [x] **Stage 2 — Application Shell & Navigation**:
  - Public and workspace route-group layouts separate landing/onboarding from the CareerPilot workspace without changing public URLs.
  - Root layout remains a Server Component with self-hosted font variables.
  - Editorial 56px top Navbar, brand link, seven primary destinations, segment-aware active states, and Progress/Achievements grouping.
  - Native HTML `<dialog>` mobile navigation with focus containment/restoration, Escape and backdrop dismissal, and scroll locking.
  - Original Footer content preserved with semantic design-token compatibility, 1120px shell alignment, and print hiding.

- [x] **Stage 3 — Dashboard Command Center**:
  - Replaced the repeated four-metric/card composition with an editorial overview and two distinct primary metrics: Preparation Progress and Placement Readiness.
  - Added prioritized actions using the existing readiness recommendation engine, with no duplicate recommendation-scoring logic.
  - Preserved direct active-task completion/reopen controls and existing deep links.
  - Added compact roadmap focus using only in-progress or available, unlocked milestones.
  - Added assessed-only skill gap focus; unassessed template defaults are not presented as student deficiencies.
  - Added recent meaningful activity with source-backed timestamps and module links.
  - Added missing-target-role behavior: do not invent a default SDE target or display a fallback readiness number before a career goal is selected.
  - Preserved `careerpilot:v1:state`, existing calculation engines, route behavior, and task mutations.

- [x] **Stage 4 — Roadmap and Tasks**:
  - Roadmap presentation uses expandable numbered curriculum stages, divided milestone rows, progress/status summaries, and the existing prerequisite-aware detail drawer.
  - Roadmap filters expose the existing all, in-progress, available, completed, and locked states without changing node-status derivation.
  - Tasks presentation uses compact execution metrics, underline status tabs, unified search/domain/priority/sort controls, and divided task workbench rows.
  - Preserved task create/edit/delete/start/complete/reopen behavior, due-date semantics, sorting/filtering engines, deep links, and Roadmap associations.
  - Removed the unconfigured Tasks page's hardcoded SDE label and suppresses task-to-roadmap associations until a target role is selected, avoiding links into an implicit default template.
  - Mobile milestone/task actions and drawer close controls use larger touch targets; prerequisite navigation uses semantic keyboard-operable buttons.
  - Preserved `careerpilot:v1:state`, roadmap prerequisites, task lifecycle, routes, calculations, and all underlying data models.
- [ ] **Stage 5 — Skills and Readiness**: Redesign the competency matrix and diagnostic readiness report.
- [ ] **Stage 6 — Progress and Achievements**: Redesign preparation analytics, history, and recognition archive.
- [ ] **Stage 7 — Profile, Report, and Landing**: Refine the remaining public and workspace experiences.
- [ ] **Stage 8 — Quality Pass**: Full responsive, accessibility, performance, and functional regression audit.
