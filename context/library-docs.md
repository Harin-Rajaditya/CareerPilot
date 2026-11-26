# Library Docs

## Before using a library

1. Check `architecture.md`.
2. Check this document for project-specific conventions.
3. Confirm the dependency is actually needed.
4. Prefer the simplest stable API.
5. Update this file if a library becomes a standard dependency.

## Next.js

Use the App Router only.

Rules:

- pages compose the experience
- server components for static/read-only composition
- client components only where interactivity/browser APIs are required
- metadata belongs in route/layout files
- avoid putting business calculations in route components

## Tailwind CSS v4

All design tokens live in `app/globals.css` under `@theme`.

Do not:

- use arbitrary color hex values in JSX
- use raw Tailwind palette classes such as `bg-purple-500`
- create a separate `tailwind.config.ts` only for colors

Use semantic project utilities such as:

```text
bg-background
bg-surface
text-text-primary
text-text-secondary
text-accent
border-border
bg-success-lightest
```

## Native UI Primitives (No shadcn/ui)

CareerPilot deliberately avoids external UI component libraries like `shadcn/ui` to maintain full control over accessibility, performance, and React 19 compatibility.

All reusable primitives are native React components located in `components/ui/`:
- `Button` (`components/ui/Button.tsx`): Semantic variants (primary, secondary, outline, ghost, danger)
- `Badge` (`components/ui/Badge.tsx`): Status badges with semantic tokens
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` (`components/ui/Card.tsx`): 16px radius surface cards
- `FormField` (`components/ui/FormField.tsx`): Accessible input with labels and inline errors
- `SelectField` (`components/ui/SelectField.tsx`): Custom select with chevron and options
- `ProgressBar` (`components/ui/ProgressBar.tsx`): Semantic animated progress bars

Do not attempt to install `shadcn/ui` or copy shadcn CLI boilerplate.

## Lucide React

Use Lucide React (`lucide-react@^1.52.0`) for interface icons.

Rules:
- icons communicate meaning, not decoration only
- keep sizes consistent (16px, 18px, 20px standard)
- icon-only buttons require accessible labels
- do not mix multiple icon libraries

## Custom SVG & CSS Visualizations (No Recharts)

CareerPilot deliberately uses custom, responsive SVG and pure Tailwind CSS visualizations instead of bulky external charting libraries like `Recharts`.

Implementation patterns:
- **Consistency Heatmap**: Rendered as accessible CSS grid cells in `components/progress/ConsistencyHeatmap.tsx`
- **Progress & Readiness Trends**: Custom SVG line/area charts with data points in `components/progress/ProgressTrend.tsx` and `components/readiness/ReadinessTrend.tsx`
- **Category Progress**: Pure CSS semantic progress bars in `components/progress/CategoryProgress.tsx` and `components/readiness/ReadinessBreakdown.tsx`

All visualizations derive directly from typed LocalStorage state. Do not attempt to install or import `Recharts`.

## Custom Date Utilities (No date-fns)

CareerPilot implements clean, native date helpers in `lib/date.ts` and `lib/streaks.ts` rather than importing `date-fns`.

Primary capabilities in `lib/date.ts`:
- Local calendar date string derivation (`YYYY-MM-DD`)
- Relative time and human-readable dates
- Consecutive streak calculations and active-day filtering
- Calendar day boundary and active window comparisons

Do not import or install `date-fns`.

## Browser LocalStorage

This is the primary persistence mechanism.

Use a single typed storage service:

```text
lib/storage.ts
```

Do not access `window.localStorage` from shared server-compatible utility modules unless guarded.

Required helpers should include:

- loadState()
- saveState()
- updateState()
- clearState()
- hasStoredState()

## Export API

Prefer native browser APIs:

- `Blob`
- `URL.createObjectURL()`
- temporary anchor download

No server is necessary for JSON/CSV export.

## roadmap.sh

Use roadmap.sh only as an external resource/reference destination.

Rules:

- link to official roadmap.sh resources
- do not scrape the site
- do not mirror roadmap.sh content into CareerPilot
- do not store copied roadmap text
- write original CareerPilot descriptions
- verify official URLs before adding them to seed data

## No AI API in Month 2

The initial scope does not require OpenAI or another LLM provider.

Recommendations and readiness are deterministic rule-based features. AI may be proposed as future scope but must not be added silently.
