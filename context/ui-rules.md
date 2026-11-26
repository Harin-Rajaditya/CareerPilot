# UI Rules

These rules define the CareerPilot visual system. The supplied JobPilot screenshots are the primary visual reference for this project.

## Visual goal

CareerPilot should feel:

- professional
- calm
- focused
- modern
- product-grade
- student-friendly

It must not feel like:

- a college ERP
- a timetable portal
- a dense admin panel
- a generic Bootstrap classroom project

## Font

Use **Inter** via `next/font/google`.

Do not use a system font as the primary typeface.

## Layout

- Page max-width: 1440px centered.
- Main content padding: 32px desktop.
- Section gap: 24px.
- Navbar height: 64px.
- Full-width white navbar.
- No permanent sidebar.
- Main page background: light neutral.

## Navbar

Primary navigation:

```text
Dashboard   Roadmap   Tasks   Skills   Readiness   Progress   Profile
```

Achievements are accessed through the Progress area, not as a permanent top navigation item. Profile also appears as a right-side user control.

Rules:

- white background
- subtle bottom border
- active item uses accent color
- no heavy underline
- no large dark navigation bar
- avoid excessive icons

## Cards

Every major content group lives in a white card.

```text
background: surface
border: 1px solid border
border-radius: 16px
padding: 24px
subtle shadow
```

Never place large gradients inside standard cards.

## Typography hierarchy

### Page title

Large and confident, but not oversized.

### Section heading

16px / 600 / primary text.

### Body

14px / 500 / primary text.

### Muted

12px–13px / 400 / muted text.

### Stat value

30px / 600.

## Buttons

### Primary

Purple background, white text, compact 8px radius.

Use for:

- Start My Roadmap
- Save Task
- Mark Complete
- Update Progress
- Save Profile

### Secondary

White background, border, dark text.

Use for:

- Cancel
- Reset
- View Details
- External Resource

## Forms

Inputs:

- white background
- neutral border
- 8px radius
- comfortable padding
- clear label above
- visible focus ring

Do not hide important information behind placeholders.

## Progress bars

Use a neutral track with colored fill.

Recommended semantics:

- green: strong/completed
- blue: healthy/in progress
- purple: active product accent
- orange: attention
- red: critical issue

## Roadmap visual language

The roadmap should be the visual identity feature of CareerPilot.

A node has:

- status indicator
- title
- short description
- category
- estimated effort
- completion control
- optional external resource

Connection lines should be subtle and functional.

Do not create a visually dense dependency graph on the first version.

## Status badges

Pills are allowed for:

- Completed
- In Progress
- Locked
- High Priority
- Critical Gap
- Interview Ready

## Tables / task list

Use white rows with separators, not zebra striping.

Header labels can be uppercase and muted.

Hover state should be subtle.

## Empty states

Every empty state needs:

- short explanation
- optional icon
- clear next action

Example:

```text
No preparation tasks yet
Create your first task from the roadmap.
[Add Task]
```

## Dashboard composition

Use the JobPilot dashboard rhythm as reference:

1. top stat cards
2. primary action/progress area
3. two-column information area
4. analytics section

For CareerPilot, the content should be:

- Readiness
- Overall Progress
- Streak
- Tasks
- Today's priorities
- Skill gaps
- Roadmap continuation
- Analytics

## Profile page composition

Use the JobPilot profile screenshot as reference for:

- completion indicator at top
- clear card sections
- grouped form fields
- strong save action

But use academic and career fields from CareerPilot's requirements.

## Task management composition

Use the JobPilot Find Jobs screenshot as structural inspiration for:

- toolbar
- search
- filters
- sort
- clear data rows
- status/score indicators

Adapt the semantics to preparation tasks.

## Readiness page composition

Use the JobPilot job-details screenshot as a visual reference for:

- prominent score
- explanation section
- positive/missing indicators
- structured detail blocks

Adapt it into:

```text
Readiness Score
↓
Score Explanation
↓
Category Breakdown
↓
Skill Gaps
↓
Recommended Actions
```

## Responsive behavior

Desktop:

- wide cards
- two-column content areas where useful

Tablet:

- collapse multi-column sections to one or two columns

Mobile:

- single column
- horizontally scrollable tabs only when necessary
- compact navbar
- large touch targets
- no tiny charts

## Accessibility

- keyboard usable
- visible focus
- descriptive labels
- semantic headings
- adequate contrast
- color is not the only status signal

## Do nots

- no permanent sidebar
- no large dark-blue ERP header
- no excessive gradients
- no glassmorphism overload
- no neon colors
- no fake analytics values after real data exists
- no random card styles
- no inconsistent border radii
- no more than two nested radius layers
- no `position: fixed` UI elements unless explicitly approved
