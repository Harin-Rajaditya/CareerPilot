# UI Tokens

Design tokens for CareerPilot. All colors, typography, spacing, and major component values should use these semantic tokens instead of hardcoded values in components.

## Tailwind v4

Tokens live in `app/globals.css` under `@theme`.

Use semantic utilities:

```tsx
className="bg-surface text-text-primary border-border"
```

Do not use:

```tsx
className="bg-purple-500 text-gray-600"
```

Do not hardcode hex colors in component JSX.

## Complete token definition

```css
@import "tailwindcss";

@theme {
  --font-sans: "Inter", sans-serif;

  /* Page / surfaces */
  --color-background: #f6f7fb;
  --color-surface: #ffffff;
  --color-surface-secondary: #f9fafb;
  --color-surface-tertiary: #f2f5f7;
  --color-surface-muted: #f4f5fb;

  /* Borders */
  --color-border: #e7eaf3;
  --color-border-light: #e5e7eb;
  --color-border-muted: #dfe1e7;

  /* Text */
  --color-text-primary: #101828;
  --color-text-secondary: #6a7282;
  --color-text-muted: #99a1af;
  --color-text-dark: #364153;
  --color-text-darkest: #111827;
  --color-text-black: #131316;

  /* Accent */
  --color-accent: #7c5cfc;
  --color-accent-dark: #5e4cff;
  --color-accent-light: #f3e8ff;
  --color-accent-muted: #faf5ff;
  --color-accent-foreground: #ffffff;

  /* Success */
  --color-success: #10b981;
  --color-success-dark: #007a55;
  --color-success-light: #d0fae5;
  --color-success-lightest: #ecfdf5;
  --color-success-foreground: #007a55;

  /* Info */
  --color-info: #61a8ff;
  --color-info-dark: #155dfc;
  --color-info-light: #dbeafe;
  --color-info-lightest: #eff6ff;
  --color-info-foreground: #155dfc;

  /* Warning */
  --color-warning: #ff8904;
  --color-warning-light: #fff7ed;
  --color-warning-foreground: #9a3412;

  /* Error */
  --color-error: #ef4444;
  --color-error-light: #fef2f2;
  --color-error-foreground: #991b1b;

  /* Roadmap states */
  --color-roadmap-complete: #10b981;
  --color-roadmap-active: #7c5cfc;
  --color-roadmap-available: #61a8ff;
  --color-roadmap-locked: #99a1af;

  /* Priority */
  --color-priority-high: #ef4444;
  --color-priority-medium: #ff8904;
  --color-priority-low: #61a8ff;

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
}
```

## Typography

| Element | Size | Weight | Color |
| --- | ---: | ---: | --- |
| Logo | 19px | 700 | text-darkest |
| Page title | 28–32px | 600 | text-primary |
| Stat value | 30px | 600 | text-primary |
| Section heading | 16px | 600 | text-primary |
| Nav item | 14px | 500 | text-dark / accent |
| Body | 14px | 500 | text-primary |
| Secondary | 12–13px | 400 | text-muted |
| Chart labels | 12px | 400 | text-muted |

## Spacing

| Token | Value | Usage |
| --- | ---: | --- |
| gap-1 | 4px | tight inline gaps |
| gap-2 | 8px | tag/badge gaps |
| gap-3 | 12px | form/control gaps |
| gap-4 | 16px | card internal gaps |
| gap-6 | 24px | section gaps |
| gap-8 | 32px | page section gaps |
| p-4 | 16px | compact cards |
| p-6 | 24px | standard cards |

## Cards

```text
background: bg-surface
border: border-border
radius: 16px
padding: 24px
shadow: subtle
```

## Buttons

Primary:

```text
bg-accent
text-accent-foreground
rounded-md
px-4 py-2
font-medium
```

Secondary:

```text
bg-surface
border-border
text-text-primary
rounded-md
px-4 py-2
font-medium
```

## Progress

```text
track: border / surface-tertiary
fill: roadmap state or semantic category color
height: 6–8px
radius: full
```

## Readiness score semantics

| Score | Visual meaning |
| --- | --- |
| 0–39 | error / beginner |
| 40–59 | warning / developing |
| 60–79 | info or accent / advanced |
| 80–100 | success / interview-ready |

## Skill-gap semantics

- strong: success
- needs attention: warning
- critical gap: error
- external resource: accent

## Chart colors

Primary trend:

`--color-accent`

Supporting trend:

`--color-info`

Positive:

`--color-success`

Warning:

`--color-warning`

Charts must not become rainbow dashboards. Keep the palette restrained.
