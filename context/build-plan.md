# Build Plan

> [!NOTE] Historical Conceptual Plan Notice
> This document captures the initial 13-phase conceptual sequencing designed at project kickoff.
> Actual implementation was consolidated during active engineering (e.g. Placement Readiness was executed as Phase 6, Progress Intelligence as Phase 7, Achievements as Phase 8, and Command Center Dashboard & Reports as Phase 9).
> Refer to `context/progress-tracker.md` for the authoritative, living record of completed phases and current project status.

## Core principle

**Full page UI is built with mock data first — verified visually before business logic is wired. Then functionality is added step by step. Every feature must be visible and testable before the next feature begins.**

This follows the disciplined sequencing of the JobPilot reference while adapting it to CareerPilot's actual problem.

## Phase 0 — Product foundation

### 00 Context and architecture

- Read all context files.
- Confirm route map.
- Confirm data model.
- Confirm readiness formula.
- Confirm LocalStorage schema.
- Confirm design tokens.
- Confirm scope.

Acceptance:

- Architecture is approved.
- No unresolved naming conflicts.
- No feature is implemented outside scope.

---

## Phase 1 — Foundation UI

### 01 Application shell

UI:

- root layout
- Inter font
- top navbar
- CareerPilot brand mark
- Dashboard / Roadmap / Tasks / Skills / Readiness / Profile nav
- active navigation state
- responsive mobile navigation
- page background and content container

No business logic.

### 02 Landing page

UI:

- hero headline
- supporting statement
- primary CTA
- secondary CTA
- roadmap preview panel
- readiness preview panel
- feature/value sections
- how it works
- final CTA
- footer

Visual reference: JobPilot landing page.

Do not copy JobPilot wording.

### 03 Design system verification

Verify:

- cards
- buttons
- badges
- progress bars
- form fields
- tables
- empty states
- typography
- spacing

Capture a screenshot before moving on.

---

## Phase 2 — Onboarding and Profile

### 04 Onboarding UI

Sections:

- personal information
- academic information
- career goal
- target role
- preparation timeline
- daily target
- weekly target

### 05 Onboarding state

- validate required fields
- create default state
- select roadmap template
- save to LocalStorage
- redirect to dashboard

### 06 Profile page

UI:

- profile completion indicator
- personal details
- academic information
- career target
- preparation preferences
- save/reset actions

Visual reference: JobPilot profile page structure.

---

## Phase 3 — Roadmap

### 07 Roadmap UI

Build a professional roadmap experience inspired by roadmap.sh's concept of structured learning paths, but using original CareerPilot data and content.

UI:

- role header
- overall roadmap progress
- stage progress
- connected milestone/node presentation
- completed/current/locked states
- estimated effort
- external resource links
- milestone detail drawer/modal if needed

### 08 Roadmap logic

- derive node availability from prerequisites
- mark milestone complete
- update roadmap progress
- create completion activity
- update skills
- update readiness

---

## Phase 4 — Task Management

### 09 Tasks UI

Build:

- task summary
- task list
- search
- status filter
- category filter
- priority filter
- task creation form/modal
- edit flow
- delete flow
- complete flow
- due-state presentation

Visual reference: JobPilot Find Jobs table/filter structure adapted to task management.

### 10 Task logic

- create
- edit
- delete
- complete
- reopen
- persist
- activity logging
- progress recalculation

---

## Phase 5 — Skills

### 11 Skills UI

Show:

- category cards
- skill progress bars
- skill status
- strongest areas
- weakest areas
- gaps
- recommended skills

### 12 Skill logic

- update progress
- derive category progress
- derive gap status
- feed readiness engine
- feed recommendation engine

---

## Phase 6 — Dashboard

### 13 Dashboard full UI

The dashboard must be the main command center.

Top stat cards:

- Overall Progress
- Readiness Score
- Current Streak
- Tasks Completed

Main content:

- continue roadmap
- today's priorities
- skill gaps
- next milestone
- recommendation
- recent activity
- progress chart

Visual reference: JobPilot dashboard.

### 14 Dashboard real state

Wire all dashboard values to LocalStorage and derived calculations.

No fake final metrics once logic is available.

---

## Phase 7 — Readiness Engine

### 15 Readiness page UI

Build:

- prominent score
- readiness label
- explanation
- category breakdown
- critical gaps
- recommended next actions
- milestones affecting score
- caveat that the score is a preparation indicator, not a placement guarantee

Visual reference: JobPilot job-details reasoning and match-score patterns adapted to readiness.

### 16 Readiness logic

Implement the architecture-defined weighted formula.

Requirements:

- deterministic
- pure
- unit-testable
- no UI dependencies
- safe with empty data

---

## Phase 8 — Consistency, History, Achievements

### 17 Streak engine

Track:

- current streak
- longest streak
- daily activity
- weekly activity

### 18 Activity history

Record important actions and display them in chronological order.

### 19 Achievement system

Initial achievements:

- First Step
- 7-Day Streak
- 25 Tasks Completed
- 5 Milestones Complete
- Full Category Complete
- Interview Ready

Achievement criteria must be deterministic and documented.

---

## Phase 9 — Analytics

### 20 Progress analytics

Charts:

- overall progress over time
- readiness score over time
- tasks completed by week
- category progress comparison
- task status distribution

### 21 Insights

Generate short human-readable insights such as:

- strongest category
- weakest category
- biggest recent improvement
- overdue workload
- current consistency status

Do not use AI APIs. These are rule-based calculations.

---

## Phase 10 — Export

### 22 Data export

Provide:

- Export JSON
- Export CSV
- Print Progress Report

Export should contain:

- profile summary
- career goal
- roadmap progress
- task records
- skills
- readiness breakdown
- achievements
- consistency summary
- recent history

---

## Phase 11 — QA and polish

### 23 Functional QA

Test:

- first visit
- onboarding
- reload
- empty state
- task create/edit/delete
- task complete/reopen
- roadmap completion
- skill updates
- readiness updates
- streak transitions
- achievement unlock
- search/filter
- export
- corrupt LocalStorage
- reset state

### 24 Visual QA

Compare every page against the UI rules and reference direction.

### 25 Responsive QA

Check:

- desktop 1440px
- laptop 1280px
- tablet 768px
- mobile 390px

### 26 Accessibility QA

Check:

- keyboard navigation
- visible focus states
- form labels
- button names
- heading hierarchy
- contrast
- empty/error states

---

## Phase 12 — Deployment

### 27 Production build

- run type check
- run lint
- run build
- inspect console
- test production preview

### 28 Vercel deployment

- connect repository
- deploy
- verify route navigation
- verify LocalStorage behavior in production
- test direct URL refreshes

### 29 Final documentation

Capture:

- landing page
- onboarding
- dashboard
- roadmap
- tasks
- skills
- readiness
- progress/analytics
- profile
- export result
- deployed application

Update project status and final report.
