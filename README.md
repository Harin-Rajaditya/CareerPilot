# CareerPilot

**Know what to work on next.**

CareerPilot is a browser-based career preparation and placement-readiness workspace that helps engineering students plan their learning roadmap, track skills, organize preparation tasks, collect project evidence, and monitor their readiness for technical campus placements.

## Project Links

- **GitHub repository:** https://github.com/Harin-Rajaditya/CareerPilot
- **Live demo:** Deployment in progress; the permanent URL will be added after production verification.

---

## Table of Contents

- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Feature Documentation](#feature-documentation)
- [Visual Documentation & Screens](#visual-documentation--screens)
- [Technology Stack](#technology-stack)
- [Architecture Overview](#architecture-overview)
- [Application Routes](#application-routes)
- [Getting Started](#getting-started)
- [Persistence & Privacy](#persistence--privacy)
- [Deployment Readiness (Vercel)](#deployment-readiness-vercel)
- [Validation & Quality Assurance](#validation--quality-assurance)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Developer Contribution & Credits](#developer-contribution--credits)
- [License](#license)

---

## Problem Statement

Engineering students preparing for campus placements and technical interviews typically navigate a fragmented ecosystem of tools: separate syllabus PDFs, LeetCode bookmark folders, generic online roadmaps, ad-hoc todo apps, repository links, and scattered certificates.

While students know they need to prepare, they frequently struggle with six fundamental questions:
1. **What should I study next?** — Lacking a clear starting point or logical next step.
2. **Which prerequisites remain unfulfilled?** — Attempting advanced topics (e.g., dynamic programming or distributed systems) before mastering foundational memory models or data structures.
3. **What concrete preparation tasks are unfinished?** — Losing track of daily practice, mock assessments, and interview deliverables.
4. **Where are my technical skill gaps?** — Unclear which core competencies fall below target job benchmarks.
5. **Where is my proof of work?** — Difficulty organizing project repositories, deployment URLs, and certifications that back up self-reported skills.
6. **Am I placement-ready?** — No objective, explainable metric indicating whether they meet industry hiring thresholds.

CareerPilot solves this fragmentation by consolidating roadmap progression, task management, competency self-assessment, evidence grounding, and readiness scoring into a single, cohesive, local-first workspace.

---

## Project Objectives

1. **Role-Aware Career Preparation**: Personalize roadmaps and benchmark criteria to specific student career goals (e.g., Software Development Engineer, Frontend Engineer, Backend Engineer, Full-Stack Developer).
2. **Prerequisite-Driven Roadmap Progression**: Enforce directed dependency chains where downstream milestones unlock only when foundational concepts are completed.
3. **Practical Task Execution**: Provide a high-velocity task management workspace connecting daily study items directly to curriculum domains and priority tiers.
4. **Structured Competency Tracking**: Enable students to self-assess skills across foundational, core, advanced, and specialized levels against explicit role expectations.
5. **Grounding via Evidence Management**: Link concrete artifacts (GitHub repositories, live deployments, certificates, research notes) to assessed skills with transparent self-reported authenticity.
6. **Transparent Placement Readiness Scoring**: Compute placement readiness (0–100) across five weighted dimensions with explicit gating criteria and actionable blocker explainability.
7. **Privacy-Preserving Local-First Persistence**: Retain complete student data sovereignty by persisting all records client-side in browser storage without mandatory accounts, tracking, or cloud lock-in.

---

## Feature Documentation

| Module | Route | Purpose & Key Capabilities |
|---|---|---|
| **Landing Page** | `/` | Introduces the product value proposition, core pillars, interactive preview cards, and one-click entry to onboarding. |
| **Onboarding Wizard** | `/onboarding` | 3-step setup capturing student name, college, degree, graduation year, target role, dynamic placement timeline, and baseline self-assessments. Supports non-destructive profile editing for returning students. |
| **Command Center Dashboard** | `/dashboard` | High-level overview displaying placement readiness score, gate status, canonical progress percentage, 4-tier Priority Actions fallback, next roadmap milestone, active tasks, and skill focus areas. |
| **Milestone Roadmap** | `/roadmap` | Visual roadmap built from role-specific stage and milestone templates. The Software Engineer template contains 42 milestones across six stages. It enforces prerequisite unlocking, in-progress tracking, and direct task creation. |
| **Preparation Tasks** | `/tasks` | High-velocity task manager with status filtering (All, Today, Upcoming, Overdue, Completed), priority tiers (High, Medium, Low), domain categorization, and inline editing. |
| **Competency Matrix** | `/skills` | 4-tier skill directory (Foundational, Core, Advanced, Specialized) with interactive detail drawers, target benchmark indicators, "+ Add Evidence" shortcuts, and quiet editorial assessment controls. |
| **Evidence Library** | `/evidence` | Grounding repository linking tangible artifacts (GitHub repositories, live deployments, certificates, documents) to skills. Features client-side safe URL validation (`http:`/`https:`), multi-skill tagging, and authenticity labeling. |
| **Placement Readiness** | `/readiness` | 5-dimension deterministic scoring engine (0–100) evaluating Skill Competency (40%), Roadmap Coverage (20%), Preparation Execution (15%), Interview & Application (15%), and Consistency (10%) against 4 strict readiness gates. |
| **Progress & Analytics** | `/progress` | Canonical Progress formula tracking (50% roadmap, 30% tasks, 20% skills), longitudinal trend charts (7d, 30d, 90d, All Time), consistency activity heatmap, and paginated 20-event activity history. |
| **Achievements** | `/achievements` | 17 deterministic unlockable milestones celebrating consistency streaks, roadmap velocity, skill coverage, task completion, and readiness benchmarks. |
| **Student Profile** | `/profile` | Comprehensive profile manager for personal, academic, and career preferences with hairline-divided sections, dynamic timeline recalculation, and a safe "Start Fresh Profile" reset flow. |
| **Readiness Dossier** | `/report` | Standardized, printable placement readiness dossier for academic mentors, campus placement cells, and interviewers with complete JSON/CSV export capabilities. |

---

## Visual Documentation & Screens

CareerPilot features a custom **Cool Light Technical** editorial design system designed to reduce cognitive fatigue during prolonged preparation sessions (Canvas `#F2F5F8`, Primary Ink `#202D3A`, Accent Steel `#456B84`, Accent Terracotta `#C47A60`, and Accent Sage `#638878`).

| Screen | Description | Suggested Screenshot Asset Location |
|---|---|---|
| **Landing Page** | Hero value proposition, interactive roadmap previews, and CTAs | `docs/screenshots/01-landing-page.png` |
| **Onboarding** | 3-step setup with dynamic graduation timeline selection | `docs/screenshots/02-onboarding.png` |
| **Dashboard** | Placement command center, priority actions, and metrics | `docs/screenshots/03-dashboard.png` |
| **Roadmap** | Six-stage dependency-gated milestone tree and drawer | `docs/screenshots/04-roadmap.png` |
| **Tasks** | Status-filtered task execution board with domain badges | `docs/screenshots/05-tasks.png` |
| **Skills** | Competency matrix with proficiency badges and drawer | `docs/screenshots/06-skills.png` |
| **Evidence** | Portfolio artifact library with safe URL validation | `docs/screenshots/07-evidence.png` |
| **Readiness** | 5-dimension score breakdown, gate criteria, and blockers | `docs/screenshots/08-readiness.png` |
| **Progress** | Consistency heatmap, longitudinal trends, and activity log | `docs/screenshots/09-progress.png` |
| **Report** | Printable high-density student placement readiness dossier | `docs/screenshots/10-report.png` |

> *Note for evaluators: High-resolution screenshots of every screen above can be saved directly into `docs/screenshots/` when packaging visual materials.*

---

## Technology Stack

| Technology | Version / Specification | Usage & Rationale |
|---|---|---|
| **Next.js** | `16.3.8` (App Router) | Core application framework, static route prerendering, layout nesting, and asset bundling. |
| **React** | `19.3.0` | Declarative UI components, state management, hooks, and modern DOM reconciliation. |
| **TypeScript** | `5.9.3` (Strict Mode) | Type-safe development across all domain models, storage schemas, and calculation engines. |
| **Tailwind CSS** | `4.3.3` (`@tailwindcss/postcss` `4.3.3`) | Utility-first styling with native CSS cascade layers and design tokens. |
| **Lucide React** | `^1.52.0` | Comprehensive, consistent icon set across navigation, indicators, and status badges. |
| **Browser LocalStorage** | Web Storage API | Client-side persistent data store (`careerpilot:v1:state`) guaranteeing local-first privacy. |
| **HTML5 & CSS3** | Modern Standards | Semantic document structure, accessible ARIA roles, and responsive viewport styling. |

---

## Architecture Overview

CareerPilot follows a disciplined **Local-First, Client-Side Architectural Pattern**. All business logic, readiness formulas, and state mutations execute synchronously in the browser.

```mermaid
flowchart TD
    subgraph UI ["User Interface Layer (Next.js 16 + React 19)"]
        PublicRoutes["Public Route: /"]
        OnboardingRoute["Setup: /onboarding"]
        WorkspaceRoutes["Workspace Routes: /dashboard, /roadmap, /tasks, /skills, /evidence, /readiness, /progress, /achievements, /profile, /report"]
    end

    subgraph Engines ["Pure Calculation Engines"]
        RoadmapEngine["Roadmap Engine (lib/roadmap.ts)<br/>Prerequisite validation & status derivation"]
        ReadinessEngine["Readiness Engine (lib/readiness.ts)<br/>5-dimension scoring & 4-gate evaluation"]
        ProgressEngine["Progress Engine (lib/progress.ts)<br/>50/30/20 canonical formula & analytics"]
        TimelineEngine["Timeline Engine (lib/timeline.ts)<br/>Dynamic graduation date calculation"]
    end

    subgraph Storage ["Central Persistence Layer (lib/storage.ts)"]
        LocalStorage[("Browser LocalStorage<br/>Key: careerpilot:v1:state")]
        StateMigrations["Schema Versioning & State Hydration"]
        MutationGuards["Prerequisite & Mutation Integrity Guards"]
    end

    subgraph Templates ["Static Domain Templates (data/)"]
        RoadmapTemplates["Roadmap Templates<br/>(42 milestones, 6 stages)"]
        SkillTemplates["Skill Templates<br/>(Core CS, DSA, Dev, System Design)"]
        AchievementDefs["Achievement Definitions<br/>(17 deterministic milestones)"]
    end

    UI --> Engines
    Engines --> Storage
    Storage --> LocalStorage
    RoadmapEngine -.-> RoadmapTemplates
    ReadinessEngine -.-> SkillTemplates
    ProgressEngine -.-> AchievementDefs
```

### Architectural Principles

1. **Separation of Templates and Progress**: Static curriculum templates (`data/roadmap-templates.ts`, `data/skill-templates.ts`) define learning paths independently of student records. Student state stores only IDs, completion timestamps, and assessment levels.
2. **Pure Derived State**: Node statuses (`locked`, `available`, `in-progress`, `completed`) are computed dynamically by evaluating completed prerequisites against the template graph.
3. **Storage Mutation Integrity**: Mutations (`startRoadmapNode`, `completeRoadmapNode`, `reopenRoadmapNode`) enforce prerequisite validation inside `lib/storage.ts`. Locked nodes cannot be started or completed through direct function invocation.
4. **Non-Destructive Profile Editing**: Existing students can adjust target roles, graduation years, and college details without erasing completed roadmap milestones, tasks, evidence records, or achievements.
5. **Safe Fresh Profile Reset**: The "Start Fresh Profile" feature purges only CareerPilot's canonical key (`careerpilot:v1:state`), returning the browser to clean onboarding while leaving unrelated browser storage untouched.
6. **Grounding Without Heavy Binaries**: Evidence records store authenticated references, project URLs, and certificate IDs rather than heavy binary file blobs, maintaining optimal LocalStorage performance.

---

## Application Routes

| Route | Access Tier | Rendering Mode | Purpose |
|---|---|---|---|
| `/` | Public | Static Pre-rendered | Product landing page, feature highlights, and navigation. |
| `/onboarding` | Public / Setup | Static Pre-rendered | First-time setup wizard and non-destructive profile editor. |
| `/dashboard` | Workspace | Static Pre-rendered | High-level readiness KPIs, next actions, and active tasks. |
| `/roadmap` | Workspace | Static Pre-rendered | 42-milestone prerequisite-gated engineering roadmap. |
| `/tasks` | Workspace | Static Pre-rendered | High-velocity task board with status and priority filtering. |
| `/skills` | Workspace | Static Pre-rendered | 4-tier competency matrix with proficiency drawer. |
| `/evidence` | Workspace | Static Pre-rendered | Evidence library for portfolio artifacts and GitHub links. |
| `/readiness` | Workspace | Static Pre-rendered | 5-dimension readiness breakdown and gate evaluation. |
| `/progress` | Workspace | Static Pre-rendered | Historical trends, consistency heatmap, and activity feed. |
| `/achievements` | Workspace | Static Pre-rendered | 17 deterministic unlockable milestone badges. |
| `/profile` | Workspace | Static Pre-rendered | Academic details, career targets, and reset controls. |
| `/report` | Workspace | Static Pre-rendered | Printable readiness dossier and JSON/CSV data backup. |

---

## Getting Started

### Prerequisites

- **Node.js**: `v20.9.0` or higher (Node.js 22 or 24 recommended)
- **npm**: `v9.0.0` or higher

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Harin-Rajaditya/CareerPilot.git
cd CareerPilot
npm install
```

### Development Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Execution

To compile the optimized production build and run the production server locally:

```bash
npm run build
npm run start -- -p 3000
```

---

## Persistence & Privacy

CareerPilot is built with a **local-first privacy model**:

- **No Authentication Required**: No account creation, passwords, or personal data collection on external servers.
- **Canonical Storage Key**: All application data is saved under `careerpilot:v1:state` in the user's browser LocalStorage.
- **Device & Profile Scope**: Data belongs exclusively to the specific browser profile on the user's local device. Using a separate browser profile provides an independent workspace.
- **Zero Cloud Tracking**: CareerPilot never sends your academic records, tasks, or skill assessments to third-party APIs or cloud databases.
- **Safe Reset Handling**: If LocalStorage is corrupted or cleared, the application safely hydrates pristine defaults without throwing unhandled exceptions.

---

## Deployment Readiness (Vercel)

CareerPilot is fully optimized for continuous zero-config deployment on **Vercel**:

### Vercel Deployment Steps

1. Push your repository to GitHub: `https://github.com/<username>/CareerPilot.git`.
2. Log in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import the `CareerPilot` repository from your GitHub account.
4. Verify the build configuration:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (`next build --webpack`)
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
5. **Environment Variables**: None required (CareerPilot is fully client-side and local-first).
6. Click **"Deploy"**. Vercel will build and deploy the application with global CDN caching.

---

## Validation & Quality Assurance

CareerPilot includes TypeScript validation, production-build verification, and isolated regression test suites:

### 1. Static Type Checking

```bash
npm run typecheck
```
*Executes `tsc --noEmit` across strict TypeScript configurations (Zero errors).*

### 2. Automated Regression Test Suites

```bash
# Verify roadmap mutation guards and prerequisite enforcement (20 assertions)
npx tsx scratch/test-workstream-a-regression.ts

# Verify Fresh Profile reset failure resilience and persistence safety (15 assertions)
npx tsx scratch/test-fresh-profile-failure-handling.ts

# Verify dynamic graduation timeline calculations and profile isolation (26 assertions)
npx tsx scratch/test-fresh-profile-and-timeline.ts

# Verify final polish typography, formatters, and complete roadmap fallbacks (4 assertions)
npx tsx scratch/test-final-polish-pass.ts
```

### 3. Production Build Compilation

```bash
npm run build
```
*Compiles all 14 application routes with static pre-rendering and asset optimization.*

---

## Known Limitations

- **Browser-Local Storage**: Data does not automatically synchronize across multiple devices or different browsers.
- **No Native Multi-User Profile Switcher**: Multiple students sharing the exact same browser profile share the same LocalStorage instance (mitigated by using separate browser profiles or the "Start Fresh Profile" feature).
- **Self-Reported Evidence**: External links (e.g., GitHub URLs, portfolio sites) are sanitized and validated client-side, but are not verified by a third-party server.
- **TypeScript vs. ESLint**: `npm run typecheck` runs `tsc --noEmit`. ESLint is not configured in this repository; `npm run lint` is not a substitute for a successful ESLint run.

---

## Future Improvements

- [ ] **Data Export / Import**: Download and upload encrypted JSON backup archives to transfer workspaces between devices.
- [ ] **Multi-Profile Workspace Switcher**: Switch between multiple student profiles within the same browser instance.
- [ ] **Additional Career Roadmaps**: Specialized templates for Data Engineering, Mobile App Development, DevOps / Cloud Infrastructure, and Cyber Security.
- [ ] **Offline PWA Support**: Progressive Web App manifest and service worker caching for offline study environments.
- [ ] **Optional Cloud Backup**: Opt-in encrypted synchronization via student-controlled cloud storage.

---

## Developer Contribution & Credits

**Project Concept & Engineering Direction**:
- **Product Architecture & Engineering Lead**: Harin Rajaditya
- **Role & Contribution**: Conceptualized and directed the development of CareerPilot, defined product requirements and application workflows, planned the local-first architecture and feature modules, coordinated implementation, reviewed integrations, validated key workflows through regression and responsive testing, and prepared the project for deployment and submission.

---

## License

CareerPilot is developed as an academic and educational career productivity platform. All rights reserved.

*(Recommended for open-source publication: MIT License, subject to owner authorization.)*
