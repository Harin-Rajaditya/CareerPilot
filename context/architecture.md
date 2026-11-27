# Architecture

## Stack

| Layer | Tool | Purpose |
| --- | --- | --- |
| Framework | Next.js 16.3.8 App Router | Production-style React web application and routing |
| UI | React 19.3.0 | Component-based UI |
| Language | TypeScript 5.9.3 strict | Strongly typed application code |
| Styling | Tailwind CSS v4.3.3 | Consistent responsive styling |
| UI primitives | Native React UI | Custom accessible primitives and modals (zero external UI library) |
| Icons | Lucide React 1.52.0 | Consistent interface icons |
| Charts & Visuals | Custom SVG & CSS | Native progress bars, heatmaps, and trend charts (zero external chart library) |
| Date utilities | Custom `lib/date.ts` | Native date formatting, streak, and calendar calculations (zero external date library) |
| Persistence | Browser LocalStorage | Required application data storage (`careerpilot:v1:state`) |
| Build & Dev | Next.js Webpack + Native SWC | Webpack builds (`--webpack`) with Windows x64 native SWC compiler |
| Deployment | Vercel / Node.js | Production deployment target |
| Roadmap resources | roadmap.sh links | Optional external learning references |

> [!NOTE] Dependency Version Precision
> The exact versions documented in the table above represent the currently resolved package versions locked in `package-lock.json`.
> The project package manifest (`package.json`) declares semver ranges, specifically: `next: "^16.0.0"`, `react: "^19.0.0"`, `react-dom: "^19.0.0"`, `typescript: "^5.7.0"`, `tailwindcss: "^4.0.0"`, and `lucide-react: "^1.52.0"`. Real-world installation locks to the specific minor and patch releases audited above.

## Architecture principle

This project is intentionally **frontend-first and local-first**. The problem statement explicitly requires browser LocalStorage for user information, career goals, roadmap activities, completed tasks, history, streaks, achievements, readiness scores, preferences, and analytics data.

Do not introduce a server database just because the application looks like a SaaS product.

## Folder structure

```text
/
├── AGENTS.md
├── context/
│   ├── project-overview.md
│   ├── architecture.md
│   ├── ui-tokens.md
│   ├── ui-rules.md
│   ├── ui-registry.md
│   ├── code-standards.md
│   ├── library-docs.md
│   ├── build-plan.md
│   ├── progress-tracker.md
│   └── visual-reference.md
├── app/
│   ├── layout.tsx                   (Root Server Component layout, Inter & Manrope self-hosted font loading)
│   ├── globals.css                  (Tailwind v4 theme, editorial color tokens, typography utilities)
│   ├── icon.svg                     (Brand icon asset route)
│   ├── (public)/                    (Public route group: full-bleed layout with semantic main and Footer)
│   │   ├── layout.tsx
│   │   ├── page.tsx                 (Landing page)
│   │   └── onboarding/page.tsx      (First-time student profile & goal setup)
│   └── (workspace)/                 (Workspace route group: max-w-[1120px] layout with Navbar & Footer)
│       ├── layout.tsx
│       ├── dashboard/page.tsx       (Command Center & Next Best Action)
│       ├── roadmap/page.tsx         (Placement roadmap, stages & node drawer)
│       ├── tasks/page.tsx           (Task management, filters & drawer)
│       ├── skills/page.tsx          (Skill assessment, gaps & radar/bars)
│       ├── readiness/page.tsx       (Readiness score, dimensions & gate checks)
│       ├── progress/page.tsx        (Preparation analytics, trends & heatmap)
│       ├── achievements/page.tsx    (Achievement showcase & unlocked badges)
│       ├── report/page.tsx          (Printable student dossier & CSV/JSON export)
│       └── profile/page.tsx         (Profile preferences & in-place edit)
├── components/
│   ├── ui/                          (Native Badge, Button, Card, FormField, ProgressBar, SelectField)
│   ├── layout/                      (Navbar, MobileNavSheet, nav-config, Footer)
│   ├── homepage/                    (HeroSection, ProductValueSection, PreviewSections, FinalCtaSection)
│   ├── onboarding/                  (OnboardingWizard, StepIndicator, PreparationRating)
│   ├── roadmap/                     (RoadmapHeader, RoadmapStage, RoadmapNode, NodeDetailDrawer, etc.)
│   ├── tasks/                       (TaskHeader, TaskStats, TaskFilters, TaskCard, TaskDetailDrawer, TaskForm)
│   ├── skills/                      (SkillHeader, SkillStats, SkillFilters, SkillCard, SkillDetailDrawer)
│   ├── readiness/                   (ReadinessHero, Breakdown, Coverage, GateBlockers, Recommendations)
│   ├── progress/                    (ProgressHeader, Overview, ProgressTrend, CategoryProgress, Heatmap)
│   └── achievements/                (AchievementHeader, Stats, Grid, Card, Progress, LatestAchievement)
├── data/
│   ├── roadmap-templates.ts         (Software Engineer template & General Placement fallback)
│   ├── skill-templates.ts           (Software Engineer skills & General Placement fallback)
│   ├── achievement-definitions.ts   (23 deterministic achievement criteria across 6 categories)
│   └── seed-data.ts                 (Initial demo records for testing)
├── lib/
│   ├── storage.ts                   (LocalStorage persistence with migration & corruption safety)
│   ├── role-resolution.ts           (Canonical SDE alias classification & fallback resolver)
│   ├── readiness.ts                 (Pure mathematical readiness engine, 5 dimensions & gates)
│   ├── progress.ts                  (Preparation progress engine, 50/30/20 weights & trends)
│   ├── roadmap.ts                   (Derived roadmap calculation & prerequisite resolution)
│   ├── skills.ts                    (Skill derivation, gap analysis & level statistics)
│   ├── recommendations.ts           (Deterministic priority recommendation engine)
│   ├── achievements.ts              (Pure achievement evaluation & duplicate prevention)
│   ├── streaks.ts                   (Active day tracking & streak calculations)
│   ├── export.ts                    (JSON state & CSV summary file generation)
│   ├── date.ts                      (Lightweight native date formatting & calendar logic)
│   └── utils.ts                     (Classnames & formatting helpers)
├── types/
│   └── index.ts                     (Authoritative TypeScript domain types)
├── public/
│   └── assets/
└── package.json
```

## System boundaries

| Folder | Owns |
| --- | --- |
| `app/` | Routes, page composition, page-level metadata |
| `components/` | UI and interaction components |
| `data/` | Seed roadmap templates, achievement definitions, static reference data |
| `lib/` | Pure business logic, storage, calculations, exports |
| `types/` | Shared TypeScript types |
| `context/` | Product and engineering source of truth |

## Rules for boundaries

- Pages do not contain large business calculations.
- Components do not own the storage schema.
- Storage code does not import React.
- Readiness calculations are pure functions.
- Recommendation generation is pure logic over typed state.
- Roadmap templates are data, not JSX.
- Analytics calculations do not mutate state.
- Export code reads state and returns downloadable content; it does not mutate state.

## Data model

### Profile

```typescript
type StudentProfile = {
  id: string;
  fullName: string;
  email: string;
  college: string;
  degree: string;
  department: string;
  academicYear: string;
  graduationYear: number;
  cgpa?: number;
  targetCareerPath: string;
  targetRole: string;
  targetPlacementDate?: string;
  dailyTargetMinutes: number;
  weeklyTargetMinutes: number;
};
```

### Career goal

```typescript
type CareerGoal = {
  roleId: string;
  roleName: string;
  careerPath: string;
  targetDate?: string;
  createdAt: string;
  updatedAt: string;
};
```

### Roadmap node

```typescript
type RoadmapNode = {
  id: string;
  stageId: string;
  title: string;
  description: string;
  category: SkillCategory;
  order: number;
  estimatedMinutes: number;
  status: "locked" | "available" | "in-progress" | "completed";
  prerequisiteIds: string[];
  resourceUrl?: string;
  resourceLabel?: string;
};
```

### Task

```typescript
type PreparationTask = {
  id: string;
  title: string;
  description?: string;
  category: SkillCategory;
  roadmapNodeId?: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  dueDate?: string;
  estimatedMinutes?: number;
  createdAt: string;
  completedAt?: string;
};
```

### Skill

```typescript
type SkillProgress = {
  id: string;
  name: string;
  category: SkillCategory;
  progress: number;
  target: number;
  status: "not-started" | "learning" | "practice" | "strong";
  roadmapNodeIds: string[];
};
```

### Activity history

```typescript
type ActivityRecord = {
  id: string;
  type:
    | "task-created"
    | "task-completed"
    | "task-edited"
    | "milestone-completed"
    | "skill-updated"
    | "achievement-unlocked"
    | "readiness-updated";
  title: string;
  description?: string;
  createdAt: string;
};
```

### Progress snapshot

```typescript
type ProgressSnapshot = {
  date: string;
  overallProgress: number;
  readinessScore: number;
  completedTasks: number;
  streak: number;
};
```

### Readiness result

```typescript
type ReadinessResult = {
  score: number;
  level: "beginner" | "developing" | "advanced" | "interview-ready";
  breakdown: ReadinessBreakdown[];
  criticalGaps: SkillGap[];
  recommendations: Recommendation[];
};
```

## Placement Readiness Model (Frozen Architecture)

Readiness evaluates student candidate suitability against rigorous campus recruitment standards. It is calculated via a pure mathematical function in `lib/readiness.ts`.

### Formula

`R = S + M + T + I + C`

| Dimension | Max Points | Description |
| --- | ---: | --- |
| Skill Competency (S) | 40 | Attainment across role-required skills with critical-gap penalties (0.75x multiplier) |
| Roadmap Coverage (M) | 20 | Stage completion across all 6 stages, with Stage 1 (10%) and Stage 6 (30%) weighting |
| Preparation Execution (T) | 15 | Task completion ratio with on-time due-date compliance weighting (75% ratio / 25% on-time) |
| Interview / Application (I) | 15 | Self-assessed interview readiness, behavioral prep, mock screens, and company drills |
| Consistency (C) | 10 | 28-day active-day consistency ratio (7 pts) and consecutive active-day streak ratio (3 pts) |
| **Total** | **100** | **Comprehensive placement readiness score** |

### Readiness Tiers

```text
0–39   Beginner
40–59  Developing
60–79  Advanced
80–100 Interview Ready (Requires passing all 5 Interview Ready Gates)
```

### Interview Ready Gate (Strict Benchmark)

To achieve the top tier ("Interview Ready"), a student must pass all five mandatory gate conditions:
1. **Readiness Score**: Total score $\ge 80 / 100$.
2. **Zero Critical Gaps**: Critical skill gaps $= 0$ (no required skill has gap $\ge 3$).
3. **Interview Dimension**: Interview / Application score $\ge 10.5 / 15$ ($70\%$).
4. **Placement Stage Completion**: Stage 6 (Campus Placement Preparation) roadmap completion $\ge 50\%$.
5. **Data Coverage**: Data coverage $= 100\%$ (all 5 dimensions actively evaluated).

*Gating Rule*: If a student achieves $\ge 80$ points but fails any gate condition, their tier is held at **Advanced** with clear, explainable feedback on the unmet blocker.

### Missing Data & Provisional Scores
- If data coverage is $< 100\%$, the score is marked as **Provisional**.
- If essential dimensions lack data, dimensions are gracefully withheld without causing `NaN` or application errors.

---

## Preparation Progress Model (Frozen Architecture)

Preparation Progress measures cumulative preparation effort and volume across the curriculum. It is calculated via pure functions in `lib/progress.ts`.

### Formula

`Progress = 50% Roadmap + 30% Task Completion + 20% Skill Assessment Coverage`

- **Roadmap (50%)**: `(completedNodes / totalNodes) * 50`
- **Task Completion (30%)**: `(completedActiveTasks / totalActiveTasks) * 30`
- **Skill Assessment Coverage (20%)**: `(assessedSkillsCount / totalRoleSkillsCount) * 20`

### Progress Bands

Preparation Progress uses four distinct bands, deliberately distinct from readiness tiers:
- **0–24**: Getting Started (`getting-started`)
- **25–49**: Building Momentum (`building-momentum`)
- **50–74**: Strong Progress (`strong-progress`)
- **75–100**: High Progress (`high-progress`)

### Data Coverage Rules
- **Below 60% Coverage**: Insufficient data; numeric score is withheld (`displayScore = 0`), band defaults to "Getting Started", and UI prompts for initial setup.
- **60%–99% Coverage**: Provisional score enabled; score is renormalized over available dimension weights `(earnedPoints / availableMax) * 100` and labeled "Provisional".
- **100% Coverage**: Full score calculated without renormalization; labeled "Complete Data".

### Core Product Distinction
- **Preparation Progress** answers: *"How much work have I finished across my roadmap, tasks, and skill assessments?"*
- **Placement Readiness** answers: *"Am I competent, consistent, and prepared enough to pass actual technical and behavioral placement interviews?"*

---

## Role Resolution & Canonical Fallback Model

Role classification is strictly centralized in `lib/role-resolution.ts`:
- **Single Source of Truth**: Both `lib/roadmap.ts` and `lib/skills.ts` call `classifyRole(roleId, roleName)`.
- **Approved SDE Aliases**: Only explicit canonical Software Engineer / SDE aliases resolve to `SOFTWARE_ENGINEER_ROADMAP_TEMPLATE` and `SOFTWARE_ENGINEER_SKILL_TEMPLATE` (`isFallback: false`). Canonical aliases: `software-engineer`, `software engineer`, `software-development-engineer`, `software development engineer`, `software-development-engineer-sde`, `software development engineer (sde)`, `sde`.
- **Specialized & Unsupported Roles**: All specialized roles (Cloud Engineer, ML Engineer, Data Scientist, Frontend Developer, Backend Developer, Full Stack Developer, DevOps Engineer, etc.) resolve to the **General Placement Foundation** fallback template (`id: "general-placement-foundation"`, `isFallback: true`).
- **Display Name Preservation**: The student's chosen role name is strictly preserved in the UI display.
- **Node ID Invariance**: Both SDE and Fallback templates contain identical 6 stages and identical 42 node IDs (`se-found-prog` through `se-prep-company`). Student completed node progress is 100% preserved during role switches.
- **No Substring Matching**: Broad keyword substring checks (`includes("engineer")`, `includes("developer")`, etc.) are strictly prohibited.

---

## Roadmap Model

The roadmap consists of exactly **6 sequential stages** comprising **42 curated nodes** totaling **320 estimated hours**:
1. **Programming Foundations** (`stage-1-foundations`): 42h, 5 nodes: `se-found-prog` to `se-found-git`
2. **Core Computer Science** (`stage-2-core-cs`): 54h, 5 nodes: `se-cs-dbms` to `se-cs-sysarch`
3. **DSA & Problem Solving** (`stage-3-dsa`): 86h, 11 nodes: `se-dsa-arr` to `se-dsa-dp`
4. **Full Stack Development** (`stage-4-dev`): 68h, 8 nodes: `se-dev-html` to `se-dev-sysdesign`
5. **Projects & Portfolio** (`stage-5-projects`): 42h, 6 nodes: `se-proj-major` to `se-proj-resume-desc`
6. **Placement & Interview Preparation** (`stage-6-placement`): 28h, 7 nodes: `se-prep-aptitude` to `se-prep-company`

Nodes enforce explicit prerequisite relationships. A node is dynamically derived as `available` only when all prerequisite node IDs exist in `completedNodeIds`.

---

## LocalStorage Architecture

Single versioned root key:

```text
careerpilot:v1:state
```

The state schema strictly mirrors `types/index.ts`:

```typescript
type CareerPilotState = {
  version: 1;
  profile: StudentProfile | null;
  careerGoal: CareerGoal | null;
  onboardingProfile?: CareerPilotProfile | null;
  roadmap: RoadmapState | null;
  tasks: PreparationTask[];
  skills: (StudentSkill | SkillProgress)[];
  activityHistory: ActivityRecord[];
  progressSnapshots: (ReadinessSnapshot | ProgressSnapshot)[];
  achievements: AchievementRecord[];
  preferences: UserPreferences;
  updatedAt: string;
};
```

Derived readiness, preparation progress, recommendations, and unlocked achievement calculations are computed purely on-demand and are not persisted as separate redundant root state collections. All reads and writes pass exclusively through `lib/storage.ts`.

All persistence goes through `lib/storage.ts`.

Storage layer requirements:

- SSR-safe
- try/catch around parse and write
- typed default state
- schema version check
- graceful reset if data is corrupt
- no sensitive secrets
- no direct component-level LocalStorage access

## State update flow

```text
User interaction
      ↓
Client component handler
      ↓
Domain function in lib/
      ↓
New immutable application state
      ↓
Storage write
      ↓
UI state update
      ↓
Derived progress / readiness / recommendations
```

## Analytics flow

```text
Tasks + skill changes + milestones
              ↓
     progress snapshots
              ↓
         analytics
              ↓
     charts + trends + insights
```

Do not use product telemetry tools as a replacement for the user's required preparation analytics. All student analytics come from the student's own application state.

## Export flow

```text
Current CareerPilotState
        ↓
 JSON export
 CSV preparation export
 Printable report
```

No server is required.

## Deployment

Target:

`Vercel`

Deployment must not depend on secrets because the application is LocalStorage-based. Build and preview environments should work without backend credentials.
