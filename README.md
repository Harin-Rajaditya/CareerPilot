# CareerPilot

**Know what to work on next.**

CareerPilot is a browser-based career preparation and placement-readiness workspace for engineering students. It brings career planning, a prerequisite-driven learning roadmap, preparation tasks, skill self-assessments, portfolio evidence, progress analytics, and placement-readiness reporting into one focused application.

<p align="center">
  <a href="https://career-pilot-dev.vercel.app"><strong>Open Live Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Harin-Rajaditya/CareerPilot">GitHub Repository</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Harin-Rajaditya/CareerPilot/archive/refs/heads/main.zip">Download Source ZIP</a>
</p>

> **Live application:** [career-pilot-dev.vercel.app](https://career-pilot-dev.vercel.app)

---

## Table of Contents

- [Why CareerPilot](#why-careerpilot)
- [Project Objectives](#project-objectives)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture Overview](#architecture-overview)
- [Data Model and Progression Rules](#data-model-and-progression-rules)
- [Application Routes](#application-routes)
- [Getting Started](#getting-started)
- [Persistence and Privacy](#persistence-and-privacy)
- [Deployment](#deployment)
- [Validation and Quality Assurance](#validation-and-quality-assurance)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Project Information and Individual Contribution](#project-information-and-individual-contribution)
- [License](#license)

---

## Why CareerPilot

Engineering students preparing for campus placements and technical interviews often use separate tools for learning roadmaps, coding practice, task lists, skill tracking, project links, and certificates. Their preparation history becomes fragmented, making it difficult to answer practical questions:

1. **What should I study next?** There may be no clear learning sequence or recommended next step.
2. **Which prerequisites do I still need?** Advanced topics can be attempted before their foundations are complete.
3. **What preparation work remains?** Daily practice, mock interviews, and other deliverables can be difficult to track consistently.
4. **Where are my skill gaps?** Students may not know how their current proficiency compares with the expectations of a chosen role.
5. **What evidence supports my skills?** Project repositories, deployed applications, and certifications are often scattered across different platforms.
6. **How prepared am I for placements?** A student needs an understandable view of progress, readiness criteria, and remaining blockers.

CareerPilot addresses this by connecting these activities in one workspace. Its calculations are deterministic and explainable; skill levels and evidence remain student-managed rather than being presented as independently verified credentials.

## Project Objectives

- **Role-aware preparation:** Organize learning and skill expectations around a selected career goal.
- **Prerequisite-driven learning:** Unlock roadmap milestones only when their declared prerequisites are complete.
- **Actionable task management:** Track preparation work by status, priority, and domain.
- **Structured skill assessment:** Compare self-assessed proficiency with role-specific target levels.
- **Evidence organization:** Associate project links, deployments, and certificates with relevant skills.
- **Explainable readiness:** Calculate a readiness score and surface gate conditions and remaining blockers.
- **Local-first persistence:** Keep the student's application state in browser storage without requiring an account or a backend database.

---

## Features

| Module | Route | What it does |
|---|---|---|
| **Landing page** | `/` | Introduces CareerPilot and its preparation workflow, with entry points to onboarding and the roadmap. |
| **Onboarding wizard** | `/onboarding` | Collects personal and academic details, graduation year, target career role, placement timeline, and initial skill ratings. Supports editing an existing profile without automatically discarding preparation history. |
| **Dashboard** | `/dashboard` | Summarizes preparation activity, readiness, roadmap progress, active tasks, skill focus, and suggested priority actions. |
| **Learning roadmap** | `/roadmap` | Displays staged learning milestones with prerequisite-aware status, completion tracking, and milestone details. The Software Engineer template contains 42 milestones across 6 stages. |
| **Preparation tasks** | `/tasks` | Organizes preparation tasks by status, due date, priority, and domain, with controls to create and update tasks. |
| **Skills matrix** | `/skills` | Shows role-related skills, proficiency levels, target benchmarks, skill gaps, and links to relevant roadmap topics and evidence. |
| **Evidence library** | `/evidence` | Stores references to portfolio evidence such as repositories, deployed projects, and certificates, and associates evidence with skills. URLs are validated client-side. |
| **Placement readiness** | `/readiness` | Calculates a deterministic score across five weighted dimensions and evaluates readiness gate conditions with visible blockers. |
| **Progress analytics** | `/progress` | Tracks preparation progress, historical trends, consistency activity, and a filterable activity history with incremental loading. |
| **Achievements** | `/achievements` | Displays 23 achievement definitions covering roadmap activity, tasks, skills, consistency, and readiness milestones. |
| **Student profile** | `/profile` | Manages personal details, academic information, career preferences, profile editing, and the explicit fresh-profile reset flow. |
| **Readiness dossier** | `/report` | Generates a printable preparation and placement-readiness report, with JSON and CSV export actions. |

### Placement readiness model

The readiness engine uses five weighted dimensions:

| Dimension | Weight |
|---|---:|
| Technical skill competency | 40% |
| Roadmap coverage | 20% |
| Preparation task execution | 15% |
| Interview and placement preparation | 15% |
| Consistency | 10% |
| **Total** | **100%** |

The score is accompanied by readiness gates. A numeric score is not, by itself, proof of employability: the application also exposes the conditions and blockers used by its readiness evaluation.

### Preparation progress model

The separate preparation-progress calculation uses:

- **50%** roadmap milestone completion
- **30%** task completion
- **20%** skill assessment coverage

Readiness and preparation progress are different measures and should not be interpreted as interchangeable.

### Dynamic placement timeline

Placement timeline options are generated from the student's graduation year rather than selected from a fixed list. The current candidate windows are:

- June of the year before graduation
- October of the year before graduation
- December of the year before graduation
- April of the graduation year
- July of the graduation year

A candidate month is excluded once its final calendar day is earlier than the reference date. This keeps expired placement windows from remaining selectable.

---

## Technology Stack

The versions below distinguish the framework version reported by the production build from the dependency ranges declared in `package.json`.

| Technology | Version / declaration | Purpose |
|---|---|---|
| **Next.js** | 16.x; production build resolved 16.3.8 | App Router, page routing, layouts, and production build. |
| **React** | 19.x | Component model, client-side interactions, and React hooks. |
| **TypeScript** | `^5.7.0` | Typed application logic, interfaces, and domain models. |
| **Tailwind CSS** | `^4.0.0` | Utility-first styling and responsive design. |
| **Tailwind PostCSS integration** | `@tailwindcss/postcss ^4.0.0` | Processes Tailwind CSS during the build. |
| **Lucide React** | `^1.52.0` | Icons used throughout the interface. |
| **clsx** | `^2.1.1` | Conditional class-name composition. |
| **tailwind-merge** | `^3.0.0` | Resolves conflicting Tailwind utility classes. |
| **PostCSS** | `^8.5.0` | CSS processing. |
| **Browser LocalStorage** | Web Storage API | Persists the application state in the current browser profile. |

**Languages and web standards:** TypeScript, JavaScript, HTML5, and CSS.

---

## Architecture Overview

CareerPilot uses a local-first Next.js architecture. The UI reads and updates a single application state record in browser LocalStorage. Roadmap status, readiness scores, progress summaries, and other derived values are calculated from that stored state and the relevant static templates.

```mermaid
flowchart TD
    UI["Next.js App Router and React UI"]
    ON["Onboarding and Profile"]
    WORK["Workspace Pages"]
    ENGINES["Domain Logic"]
    ROAD["Roadmap Engine"]
    READY["Readiness Engine"]
    PROG["Progress and Achievement Logic"]
    TIME["Placement Timeline Generator"]
    STORE["Storage Layer: lib/storage.ts"]
    LS[("LocalStorage: careerpilot:v1:state")]
    DATA["Static Templates and Definitions"]
    RT["Roadmap Templates"]
    ST["Skill Templates"]
    AT["Achievement Definitions"]

    UI --> ON
    UI --> WORK
    ON --> STORE
    WORK --> ENGINES
    ENGINES --> STORE
    STORE --> LS
    ENGINES --> ROAD
    ENGINES --> READY
    ENGINES --> PROG
    ENGINES --> TIME
    DATA --> RT
    DATA --> ST
    DATA --> AT
    RT --> ROAD
    ST --> READY
    AT --> PROG
```

### Relevant source structure

```text
CareerPilot/
├── app/
│   ├── (workspace)/
│   │   ├── achievements/
│   │   ├── dashboard/
│   │   ├── evidence/
│   │   ├── profile/
│   │   ├── progress/
│   │   ├── readiness/
│   │   ├── report/
│   │   ├── roadmap/
│   │   ├── skills/
│   │   └── tasks/
│   ├── onboarding/
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── achievements/
│   ├── dashboard/
│   ├── evidence/
│   ├── homepage/
│   ├── layout/
│   ├── onboarding/
│   ├── progress/
│   ├── readiness/
│   ├── roadmap/
│   ├── skills/
│   └── tasks/
├── data/
│   ├── achievement-definitions.ts
│   ├── roadmap-templates.ts
│   └── skill-templates.ts
├── lib/
│   ├── achievements.ts
│   ├── export.ts
│   ├── progress.ts
│   ├── readiness.ts
│   ├── roadmap.ts
│   ├── skills.ts
│   ├── storage.ts
│   └── timeline.ts
├── types/
│   └── index.ts
├── scratch/
│   └── regression and verification scripts
├── package.json
└── README.md
```

### Architectural principles

1. **Templates are separate from student progress.** Static roadmap, skill, and achievement definitions live under `data/`; student-specific completion and assessment records are persisted separately.
2. **Derived state is calculated.** Roadmap status and summary metrics are computed from the saved state and current definitions rather than relying on manually maintained UI status flags.
3. **Roadmap mutations are guarded in storage.** Starting or completing a milestone validates that the node exists in the active template and that its prerequisites are complete. The UI is not the only enforcement layer.
4. **Profile editing is non-destructive.** Editing personal or career details does not automatically erase existing roadmap, task, skill, evidence, or achievement records.
5. **Fresh profile is explicit.** The reset operation replaces CareerPilot's own LocalStorage key; it does not call `localStorage.clear()` or remove unrelated browser keys.
6. **Evidence stores references, not uploaded binaries.** Evidence entries associate links and descriptive records with skills instead of storing large file contents in LocalStorage.

---

## Data Model and Progression Rules

### Main persisted state

The application stores its versioned state under:

```text
careerpilot:v1:state
```

The state includes the student's profile and career goal, onboarding profile, roadmap progress, preparation tasks, skills, evidence records, activity history, progress snapshots, achievements, and preferences. The schema is currently version 1.

### Roadmap node states

A roadmap node is derived into one of four states:

- **Locked:** One or more declared prerequisites are not complete.
- **Available:** All prerequisites are complete and the node has not been started or completed.
- **In progress:** The node has been started and is not completed.
- **Completed:** The node ID is present in the completed-node collection.

The Software Engineer roadmap is a directed dependency graph, not a single linear list. A node depends on its declared prerequisites, not automatically on the card displayed directly above it.

### Important progression edge cases

- A node cannot be started or completed through the storage mutation functions if it does not exist in the active roadmap template.
- A node with unmet prerequisites is rejected by the start and completion mutation functions.
- Repeated start/completion operations are handled idempotently; they do not create duplicate IDs or overwrite an existing completion timestamp.
- Reopening a prerequisite does **not** automatically delete already-completed downstream milestones. Uncompleted dependent nodes are derived as locked while their prerequisite is incomplete. A completed downstream milestone remains completed until it is explicitly reopened.
- Completing a task or updating a skill assessment does not automatically mark a roadmap milestone completed.

### Profile lifecycle

- **Edit Profile & Goals:** Updates onboarding and career details while retaining existing preparation records.
- **Start a Fresh Profile:** After explicit confirmation, replaces `careerpilot:v1:state` with the canonical empty state. If the storage write fails, the error is surfaced and navigation does not proceed as though the reset succeeded.

---

## Application Routes

All application pages are statically generated by the production build; student-specific data is read client-side.

| Route | Purpose |
|---|---|
| `/` | Public landing page |
| `/onboarding` | Initial setup and profile editing |
| `/dashboard` | Preparation overview and priority actions |
| `/roadmap` | Learning milestones and prerequisite progression |
| `/tasks` | Preparation task management |
| `/skills` | Skill assessment and competency matrix |
| `/evidence` | Portfolio and certification evidence |
| `/readiness` | Readiness score and gate evaluation |
| `/progress` | Progress trends and activity history |
| `/achievements` | Achievement catalog and earned milestones |
| `/profile` | Personal, academic, and career settings |
| `/report` | Printable readiness dossier |

---

## Getting Started

### Prerequisites

- **Node.js:** 20.9.0 or later
- **npm:** compatible with the installed Node.js version

### 1. Clone the repository

```bash
git clone https://github.com/Harin-Rajaditya/CareerPilot.git
cd CareerPilot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Create and run a production build

```bash
npm run build
npm run start
```

The production server uses Next.js's standard start command. To use a specific port:

```bash
npm run start -- -p 3000
```

---

## Persistence and Privacy

CareerPilot currently uses **browser-local persistence**:

- No account or sign-in is required to use the application.
- Student application data is stored in the browser's LocalStorage under `careerpilot:v1:state`.
- Data is scoped to the browser profile and device where it was entered.
- Data does not automatically synchronize between browsers or devices.
- The application does not currently use a backend database or a cloud account-sync service for student records.
- Clearing browser site data can remove the locally stored workspace. Users should use the available export actions when they need an external copy of their records.
- The fresh-profile reset is limited to CareerPilot's own storage key and does not intentionally clear unrelated LocalStorage entries.

Because there is no authentication or multi-user profile switcher, people sharing the same browser profile also share the same CareerPilot state. Use separate browser profiles for separate students.

---

## Deployment

**CareerPilot is deployed on Vercel and connected to the GitHub repository.**

| Item | Value |
|---|---|
| Live production application | [https://career-pilot-dev.vercel.app](https://career-pilot-dev.vercel.app) |
| GitHub repository | [Harin-Rajaditya/CareerPilot](https://github.com/Harin-Rajaditya/CareerPilot) |
| Production branch | `main` |
| Framework | Next.js |
| Build command | `npm run build` |
| Output directory | Next.js default |
| Environment variables | None currently required |

Pushes to the connected production branch trigger Vercel's Git deployment workflow. The deployed application is a local-first client-side workspace; Vercel hosts the application but does not provide student-record synchronization.

### Deploy your own copy

1. Fork or import the [GitHub repository](https://github.com/Harin-Rajaditya/CareerPilot).
2. Open [Vercel](https://vercel.com/) and create a new project.
3. Import the repository.
4. Confirm that the framework is detected as **Next.js** and the root directory is the repository root.
5. Use `npm run build` as the build command.
6. Deploy. No application environment variables are currently required.

---

## Validation and Quality Assurance

### TypeScript check

```bash
npm run typecheck
```

This runs:

```bash
tsc --noEmit
```

### Production build

```bash
npm run build
```

The production build has completed successfully and generated the application's 12 user-facing routes, along with Next.js system routes.

### Regression coverage

The repository contains isolated regression scripts under `scratch/` covering:

- Roadmap prerequisite validation, mutation integrity, idempotency, and template resolution.
- Fresh-profile reset behavior, including LocalStorage write-failure handling.
- Dynamic placement timeline generation and graduation-year synchronization.
- Formatting, achievement definitions, and dashboard fallbacks after roadmap completion.

These scripts were used during development verification; they are not exposed as dedicated npm scripts.

### Linting note

The current `package.json` defines `npm run lint` as `next lint`. That command is not supported by the project's Next.js 16 CLI setup, and ESLint is not currently configured in the repository. Use `npm run typecheck` for TypeScript validation; it is not an ESLint replacement.

### Production browser verification

The deployed site was checked in a fresh Chrome Incognito context:

- All 12 application routes rendered.
- Stylesheet and JavaScript assets loaded successfully.
- No browser console errors were reported.
- The fresh browser context contained no CareerPilot LocalStorage data.
- Sampled mobile routes at 390px did not show horizontal page overflow.

---

## Known Limitations

- **Single local workspace:** One browser profile stores one CareerPilot state. There is no built-in multi-profile switcher.
- **No cross-device synchronization:** Student records remain in the browser where they were created unless exported and moved manually.
- **Self-assessed proficiency:** Skill levels are entered by the student and are not independently tested by an external assessment service.
- **Self-reported evidence:** CareerPilot stores evidence references and skill associations; it does not independently verify ownership, authenticity, or the contents of external links.
- **No backend authentication:** The application does not provide server-side accounts, roles, or remote access control for student records.
- **LocalStorage capacity:** Evidence is stored as references and metadata rather than large uploaded files. Browser storage limits still apply.
- **ESLint not configured:** TypeScript validation and production builds are available, but a functioning ESLint setup remains outstanding.

---

## Future Improvements

Potential extensions beyond the current local-first scope:

- [ ] Encrypted JSON export/import for transferring a workspace between devices.
- [ ] Multiple local student profiles with a profile switcher.
- [ ] Additional career roadmaps, such as Data Engineering, DevOps/Cloud, Mobile Development, and Cybersecurity.
- [ ] Progressive Web App support and offline asset caching.
- [ ] Optional, user-controlled encrypted backup or synchronization.
- [ ] ESLint configuration compatible with the current Next.js version.
- [ ] Add a maintained screenshot gallery to the repository.

---

## Project Information and Individual Contribution

**Project title:** CareerPilot — Career Preparation and Placement Readiness Workspace

**Project category:** Full-Stack Web Development / Student Productivity

**Individual contribution — Harin Rajaditya**

- Conceptualized the project and defined its problem statement, objectives, and user workflows.
- Led product planning and the application architecture, including the local-first state model and separation of templates from student progress.
- Directed and contributed to the onboarding, dashboard, roadmap, tasks, skills, evidence, readiness, progress, achievements, profile, and report modules.
- Defined and reviewed roadmap dependency rules, placement timeline behavior, and readiness/progress calculations.
- Reviewed integration behavior and addressed persistence, profile-reset, and progression edge cases.
- Validated the application with regression checks, TypeScript verification, production builds, and responsive browser testing.
- Prepared the project documentation, GitHub repository, source package, and Vercel deployment.

---

## License

CareerPilot is licensed under the MIT License. See the LICENSE file for details.
