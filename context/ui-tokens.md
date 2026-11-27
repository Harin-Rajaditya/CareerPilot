# UI Tokens — Editorial Career-Tech

Design tokens for CareerPilot. All colors, typography, spacing, and major component values adhere to the **Editorial Career-Tech** design system (authoritative specification in `DESIGN.md`).

## Tailwind v4

Tokens live in `app/globals.css` under `@theme`.

Use semantic utilities:

```tsx
className="bg-surface text-ink-primary border-border-hairline"
```

Do not use:

```tsx
className="bg-purple-500 text-gray-600"
```

Do not hardcode hex colors in component JSX.

## Complete Token Definition

```css
@import "tailwindcss";

@theme {
  --font-display: var(--font-manrope), "Manrope", ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), "Inter", ui-sans-serif, system-ui, sans-serif;

  /* Editorial Career-Tech Color System */
  --color-canvas: #F8F7F4;
  --color-surface: #FFFFFF;
  --color-surface-subtle: #F1EFEA;
  --color-border-hairline: #E5E2DC;

  --color-ink-primary: #18181B;
  --color-ink-secondary: #52525B;
  --color-ink-muted: #74716A;

  --color-accent-terracotta: #B84F35;
  --color-accent-terracotta-hover: #A0422B;

  --color-accent-sage: #4A6B5D;
  --color-accent-sage-subtle: #EEF3F0;

  --color-accent-steel: #4B6A88;
  --color-accent-steel-subtle: #EDF2F6;

  /* Backward-compatible transition mappings */
  --color-background: #F8F7F4;
  --color-surface-secondary: #F1EFEA;
  --color-surface-tertiary: #F1EFEA;
  --color-surface-muted: #F1EFEA;

  --color-border: #E5E2DC;
  --color-border-light: #E5E2DC;
  --color-border-muted: #E5E2DC;

  --color-text-primary: #18181B;
  --color-text-secondary: #52525B;
  --color-text-muted: #74716A;
  --color-text-dark: #18181B;
  --color-text-darkest: #18181B;
  --color-text-black: #18181B;

  --color-accent: #4B6A88;
  --color-accent-dark: #3A536B;
  --color-accent-hover: #3A536B;
  --color-accent-light: #EDF2F6;
  --color-accent-muted: #EDF2F6;
  --color-accent-foreground: #FFFFFF;

  --color-success: #4A6B5D;
  --color-success-dark: #3B554A;
  --color-success-light: #EEF3F0;
  --color-success-lightest: #EEF3F0;
  --color-success-foreground: #4A6B5D;

  --color-info: #4B6A88;
  --color-info-dark: #3A536B;
  --color-info-light: #EDF2F6;
  --color-info-lightest: #EDF2F6;
  --color-info-foreground: #4B6A88;

  --color-warning: #D97706;
  --color-warning-light: #FEF3C7;
  --color-warning-foreground: #92400E;

  --color-error: #B84F35;
  --color-error-light: #FDF2E9;
  --color-error-foreground: #B84F35;

  --color-roadmap-complete: #4A6B5D;
  --color-roadmap-active: #4B6A88;
  --color-roadmap-available: #4B6A88;
  --color-roadmap-locked: #74716A;

  --color-priority-high: #B84F35;
  --color-priority-medium: #D97706;
  --color-priority-low: #4B6A88;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
}
```

> [!NOTE] Redesign Transition & Accent Policy
> - **Generic Legacy Accent Aliases**: Tokens such as `--color-accent`, `--color-accent-dark`, `--color-accent-hover`, `--color-accent-light`, `--color-accent-muted`, and `--color-roadmap-active` map to **Steel Blue** (`#4B6A88`) and its subtle tint (`#EDF2F6`) during the transition, never to Terracotta.
> - **Dedicated Terracotta Tokens**: `--color-accent-terracotta` (`#B84F35`) and `--color-accent-terracotta-hover` (`#A0422B`) are reserved exclusively for the single primary CTA per screen and genuine critical blockers.
> - **Component Compatibility**: Existing components using legacy classes (e.g. `bg-accent`, `text-accent`) compile and render with calm Steel Blue styling without breaking.
> - **Future Redesign Policy**: All new components authored in subsequent redesign stages must use dedicated semantic tokens (`--color-accent-terracotta`, `--color-accent-sage`, `--color-accent-steel`) rather than generic accent aliases.

## Typography

| Element | Typeface | Size | Weight | Tracking | Utility Class |
| --- | --- | ---: | ---: | --- | --- |
| Hero / Dossier Title | Manrope | 36px | 700 | `-0.025em` | `font-display text-4xl` |
| Page / Section Title | Manrope | 22–28px | 600 / 700 | `-0.025em` | `font-display text-2xl / text-3xl` |
| Card Title | Manrope | 16px | 600 | `-0.01em` | `font-display text-base` |
| Stat / Numeric Value | Manrope | 24–30px | 600 / 700 | `-0.02em` | `font-display tabular-nums text-2xl` |
| Nav Item | Inter | 14px | 500 / 600 | Normal | `text-sm font-medium` |
| Body Prose | Inter | 14px | 400 / 500 | Normal | `text-sm` |
| Secondary Text | Inter | 13px | 400 | Normal | `text-xs text-ink-secondary` |
| Micro-Label / Tag | Inter | 11px | 600 | `0.08em` | `font-micro` |

## Spacing

| Token | Value | Usage |
| --- | ---: | --- |
| `gap-1` / `p-1` | 4px | Tight icon-to-text offsets |
| `gap-2` / `p-2` | 8px | Tag/badge inner padding, button icon gap |
| `gap-3` / `p-3` | 12px | Form control gaps, compact row padding |
| `gap-4` / `p-4` | 16px | Compact card inner padding |
| `gap-6` / `p-6` | 24px | Standard desktop card padding, section gap |
| `gap-8` / `p-8` | 32px | Workspace layout column gaps |
| `p-12` / `py-12` | 48px | Page header separation |

## Cards & Surfaces

```text
background: bg-surface (#FFFFFF) resting on bg-canvas (#F8F7F4)
border: border-border-hairline (1px solid #E5E2DC)
radius: rounded-lg (8px–12px)
padding: p-6 (24px)
shadow: shadow-none or crisp 1px ambient border (no heavy drop shadows)
```

## Buttons

Primary CTA (strictly at most one per view):
```text
bg-accent-terracotta (#B84F35)
text-white
hover:bg-accent-terracotta-hover (#A0422B)
rounded-md
px-4 py-2 text-sm font-medium
```

Secondary / Outline:
```text
bg-surface (#FFFFFF)
border-border-hairline (#E5E2DC)
text-ink-primary (#18181B)
hover:bg-surface-subtle (#F1EFEA)
rounded-md
px-4 py-2 text-sm font-medium
```

Ghost / Minimal:
```text
bg-transparent
text-ink-secondary (#52525B)
hover:text-ink-primary hover:bg-surface-subtle
rounded-md
px-3 py-1.5 text-sm font-medium
```

## Readiness & Progress Semantics

| Status / Dimension | Semantic Color Token | Visual Representation |
|---|---|---|
| Interview Ready Gate | `--color-accent-sage` (`#4A6B5D`) | Verified benchmark met |
| Active Roadmap Node | `--color-accent-steel` (`#4B6A88`) | Prerequisites cleared, in progress |
| Priority Skill Gap | `--color-accent-terracotta` (`#B84F35`) | Critical preparation blocker |
| Complete Node / Milestone | `--color-accent-sage` (`#4A6B5D`) | Completed and verified |
| Locked Node | `--color-ink-muted` (`#74716A`) | Incomplete prerequisites |

## Chart & Trend Restraint

Keep data visualizations monochromatic or dual-accent:
- Primary metric trend: `--color-ink-primary` or `--color-accent-steel`
- Completion / Ready: `--color-accent-sage`
- Lagging / Attention: `--color-accent-terracotta`

Charts must not become rainbow dashboards. Precision, alignment, and calm readability govern all visual elements.
