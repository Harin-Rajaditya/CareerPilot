# Project Overview

## About the Project

**CareerPilot** is a browser-based student career planning and placement readiness platform. It helps a student create a personalized placement roadmap, organize preparation tasks, monitor skill development, identify gaps, maintain preparation consistency, and assess overall readiness for interviews and campus recruitment.

The product is intentionally positioned as a real-world personal career workspace. It should feel closer to a polished productivity/career product than to an academic portal.

## Official Problem Statement

### Title

**Student Career Roadmap and Placement Readiness Tracking System**

### Problem

Students preparing for placements often manage aptitude, DSA, programming languages, projects, communication, resume work, and interview preparation across disconnected resources. Without a structured system, students lose visibility into what is complete, what is pending, where their skill gaps are, and whether they are ready for actual placement opportunities.

### Proposed solution

CareerPilot provides a centralized personal workspace where a student can:

- create a profile and career goal
- select a target role/career path
- follow a structured placement roadmap
- create and manage preparation tasks
- track skill progress
- monitor category-wise completion
- identify skill gaps
- maintain daily/weekly preparation consistency
- unlock achievements
- view readiness analytics
- receive progress-based recommendations
- review preparation history
- export preparation records

## Product USP

roadmap.sh primarily answers:

> What should I learn?

CareerPilot answers:

> **What should I prepare for my target placement, what have I completed, what am I weak at, what should I do next, and am I ready for interviews?**

That distinction is the product's central differentiator.

## Design direction

CareerPilot should use the supplied JobPilot screens as a visual reference for:

- clean top navigation
- full-width page layout
- white cards on a very light page background
- restrained purple accent
- compact, professional typography
- clear score/progress visualizations
- structured forms
- table/filter patterns
- empty states
- strong hierarchy without visual clutter

Do **not** reproduce JobPilot copy, job-search semantics, or exact layouts. Reuse the design language, not the product.

## Pages

```text
/                    → Marketing / entry homepage
/onboarding          → First-time profile + career-goal setup wizard
/dashboard           → Command Center overview & Next Best Action CTA
/roadmap             → Personalized roadmap, stages, and milestone drawer
/tasks               → Task management, status filters, and creation drawer
/skills              → Skill assessments, radar/progress bars, and gap analysis
/readiness           → Placement readiness score (R = S+M+T+I+C) and gate checks
/progress            → Preparation progress (50/30/20), consistency heatmap, and trends
/achievements        → Career milestone badges (accessed via Progress)
/report              → Printable student dossier & CSV/JSON export downloads
/profile             → Student profile, preparation targets, and in-place editor
/icon.svg            → Brand icon asset route
/_not-found          → Custom application 404 page
```

## Navigation

Top navbar, no permanent sidebar.

Primary navigation:

```text
Dashboard   Roadmap   Tasks   Skills   Readiness   Progress   Profile
```

Achievements are accessed through the Progress area so the primary top navigation remains calm, focused, and professional.

## Core user flow

### Landing

- explains the problem
- explains the product
- shows a dashboard/roadmap preview
- primary CTA: Start My Roadmap
- secondary CTA: Explore Roadmaps

### Onboarding

Student enters:

- name
- email
- college
- degree
- department
- academic year
- graduation year
- CGPA (optional)
- target career path
- target role
- target placement timeline
- daily preparation target

The app creates the initial personalized state in LocalStorage.

### Dashboard

The student sees:

- readiness score
- overall roadmap progress
- current streak
- tasks due soon
- category progress
- skill gaps
- next milestone
- personalized recommendation
- recent activity
- progress trend

### Roadmap

The roadmap is organized into exactly six sequential stages comprising 42 curated nodes (totaling 320 estimated hours):

1. **Programming Foundations** (42h, 5 nodes: `se-found-prog` to `se-found-git`)
2. **Core Computer Science** (54h, 5 nodes: `se-cs-dbms` to `se-cs-sysarch`)
3. **DSA & Problem Solving** (86h, 11 nodes: `se-dsa-arr` to `se-dsa-dp`)
4. **Full Stack Development** (68h, 8 nodes: `se-dev-html` to `se-dev-sysdesign`)
5. **Projects & Portfolio** (42h, 6 nodes: `se-proj-major` to `se-proj-resume-desc`)
6. **Placement & Interview Preparation** (28h, 7 nodes: `se-prep-aptitude` to `se-prep-company`)

Each stage contains nodes/milestones with completion state, estimated effort, and optional external learning links.

### Tasks

Users can:

- create tasks
- edit tasks
- delete tasks
- mark tasks complete
- change status
- set priority
- assign a category
- assign a roadmap milestone
- set due date
- search tasks
- filter by category/status/priority

### Skills

The skills page shows:

- current progress
- target progress
- category
- status
- skill gaps
- recommended next skills

### Readiness

The readiness page displays:

- score out of 100
- readiness level
- weighted category breakdown
- critical skill gaps
- recommended next actions
- milestone completion

### Progress

The progress area includes:

- historical progress
- task completion trend
- category completion chart
- consistency statistics
- current streak
- longest streak
- achievements
- activity history

### Profile

The profile page stores academic information, target career information, preferences, and daily/weekly preparation targets.

## Data model overview

The application is client-side and persistent through LocalStorage.

Root state (`types/index.ts` & `lib/storage.ts`):

```text
CareerPilotState (version: 1)
├── profile (StudentProfile | null)
├── careerGoal (CareerGoal | null)
├── onboardingProfile (CareerPilotProfile | null)
├── roadmap (RoadmapState | null)
├── tasks (PreparationTask[])
├── skills ((StudentSkill | SkillProgress)[])
├── activityHistory (ActivityRecord[])
├── progressSnapshots ((ReadinessSnapshot | ProgressSnapshot)[])
├── achievements (AchievementRecord[])
├── preferences (UserPreferences)
└── updatedAt (string)
```

Derived entities (such as readiness evaluations, preparation progress scores, dynamic recommendations, and unlocked achievements) are computed purely on-demand and are never stored as redundant root state collections.

## LocalStorage policy

Use one versioned root state key:

`careerpilot:v1:state`

The storage layer owns all reads/writes. Components never directly call `localStorage` except through the storage module.

## Roadmap.sh policy

Roadmap.sh may be used as an external reference/resource destination. CareerPilot must:

- link to official roadmap.sh pages where useful
- keep its own roadmap data model
- use original CareerPilot descriptions
- not scrape, mirror, or redistribute roadmap.sh content

## Features in scope

- Landing page
- onboarding
- profile management
- career goal management
- roadmap
- roadmap milestones
- tasks
- search and filters
- skill tracking
- skill-gap analysis
- overall progress
- category progress
- readiness score
- readiness level
- recommendation engine
- historical progress
- consistency tracking
- streaks
- achievements
- analytics
- activity history
- data export
- LocalStorage persistence
- responsive web UI
- deployment-ready build

## Features out of scope for Month 2

- backend database
- user authentication
- multi-user collaboration
- mobile native app
- email notifications
- push notifications
- AI/LLM API dependency
- automatic scraping from roadmap.sh
- automatic scraping from job portals
- real-time multiplayer features
- payments/subscriptions
- recruiter portal

These can appear in future scope, but must not expand the current build unless explicitly approved.

## Target user

A college student preparing for internships, campus placements, or entry-level technical roles who wants one organized place to plan and measure preparation.

## Success criteria

- A new student can complete onboarding quickly.
- Selecting a target role produces a visible roadmap.
- Student can manage preparation tasks without losing state after refresh.
- Skill progress updates influence overall progress.
- Readiness score changes when meaningful progress changes.
- Skill-gap analysis identifies weak categories.
- Recommendations are based on actual stored progress.
- Streaks and achievements update predictably.
- Analytics remain understandable and useful.
- Export contains the student's current preparation state.
- The interface is visually consistent across all pages.
