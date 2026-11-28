# UI Registry

Living document. Update after every component is built.

## How to use

Before building a component:

1. Check whether a similar component exists here.
2. If yes, follow the existing classes and interaction pattern.
3. If no, build it using `ui-rules.md` and `ui-tokens.md`.
4. Add the new component here immediately after it is accepted.

## Implemented Components

### Shared UI Primitives (`components/ui/`)
- `Button` (`components/ui/Button.tsx`): Semantic button with primary, secondary, outline, ghost, and danger variants.
- `Badge` (`components/ui/Badge.tsx`): Status badge with accent, success, warning, error, info, outline, and secondary variants.
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` (`components/ui/Card.tsx`): 16px radius surface cards with subtle border and shadow.
- `FormField` (`components/ui/FormField.tsx`): Accessible input with label, focus ring, and inline validation error text.
- `SelectField` (`components/ui/SelectField.tsx`): Custom select dropdown with chevron, label, and error state.
- `ProgressBar` (`components/ui/ProgressBar.tsx`): Semantic progress bar with size options and animated fill.

### Layout (`components/layout/`)
- `Navbar` (`components/layout/Navbar.tsx`): Editorial Career-Tech top navbar (56px, white surface, hairline border, no shadow, `max-w-[1120px]`, `print:hidden`). Features `C. CareerPilot` brand linking to `/dashboard`, 7 primary links with segment-aware active underline indicators, and adjacent native `<details>/<summary>` Progress dropdown exposing Achievements.
- `MobileNavSheet` (`components/layout/MobileNavSheet.tsx`): Accessible mobile slide-over sheet powered by native HTML `<dialog>` with `showModal()`, backdrop dismissal, focus containment/restoration, body scroll lock, and touch target >= 44px.
- `nav-config` (`components/layout/nav-config.ts`): Authoritative navigation route configuration and segment-aware active route matching utility.
- `Footer` (`components/layout/Footer.tsx`): Editorial footer with `C. CareerPilot` branding, local-first notice, primary navigation links, setup link, and external roadmap.sh reference.

### Homepage (`components/homepage/`)
- `HeroSection` (`components/homepage/HeroSection.tsx`): Value headline, supporting statements, dual CTA, and high-fidelity mock preview card.
- `ProductValueSection` (`components/homepage/ProductValueSection.tsx`): 4 value pillars (Roadmap, Tasks, Skill Gaps, Readiness).
- `RoadmapPreviewSection` (`components/homepage/RoadmapPreviewSection.tsx`): 6-stage placement roadmap preview with completion status and hours.
- `ReadinessPreviewSection` (`components/homepage/ReadinessPreviewSection.tsx`): Readiness score gauge preview with breakdown and recommendations.
- `FinalCtaSection` (`components/homepage/FinalCtaSection.tsx`): Bottom call-to-action banner for onboarding.

### Onboarding (`components/onboarding/`)
- `OnboardingWizard` (`components/onboarding/OnboardingWizard.tsx`): Multi-step setup wizard with LocalStorage persistence and validation.
- `StepIndicator` (`components/onboarding/StepIndicator.tsx`): 3-step progress indicator with checkmarks and active badge.
- `PreparationRating` (`components/onboarding/PreparationRating.tsx`): 9-category segmented level picker for student self-assessment.

### Roadmap (`components/roadmap/`)
- `RoadmapHeader` (`components/roadmap/RoadmapHeader.tsx`): Editorial role heading, overall completion, status counts, and estimated/completed hours.
- `RoadmapStage` (`components/roadmap/RoadmapStage.tsx`): Expandable numbered curriculum section with stage completion bar, milestone counts, and divided milestone rows.
- `RoadmapNode` (`components/roadmap/RoadmapNode.tsx`): Semantic milestone row showing status, effort, learning resources, topics, prerequisite count, and available start/complete/review actions.
- `RoadmapConnector` (`components/roadmap/RoadmapConnector.tsx`): Minimal vertical stage connector using completion state.
- `RoadmapFilters` (`components/roadmap/RoadmapFilters.tsx`): Underline status filters with counts for all, in-progress, available, completed, and locked nodes.
- `NodeDetailDrawer` (`components/roadmap/NodeDetailDrawer.tsx`): Slide-over milestone details preserving topic, resource, prerequisite, related skill/task, and start/complete/reopen interactions.
- `ResourceLink` (`components/roadmap/ResourceLink.tsx`): Editorial external resource row with semantic source-type treatment.
- `RoadmapEmptyState` (`components/roadmap/RoadmapEmptyState.tsx`): Editorial empty state for missing career target or filtered milestone results.

### Tasks (`components/tasks/`)
- `TaskHeader` (`components/tasks/TaskHeader.tsx`): Editorial preparation-workspace heading, target role, task count, and primary Add task action.
- `TaskStats` (`components/tasks/TaskStats.tsx`): Compact execution summary with a single completion bar, task totals, priority/overdue counts, effort and today's completion.
- `TaskFilters` (`components/tasks/TaskFilters.tsx`): Underline status tabs plus unified search, domain, priority, and sort controls.
- `TaskCard` (`components/tasks/TaskCard.tsx`): List-first task workbench row preserving status toggle, start/reopen, edit/delete, detail and roadmap association actions.
- `TaskDetailDrawer` (`components/tasks/TaskDetailDrawer.tsx`): Slide-over task details preserving status lifecycle, associated roadmap link, edit, delete and reopen controls.
- `TaskForm` (`components/tasks/TaskForm.tsx`): Editorial creation/edit form preserving validation, category, priority, due date, estimated effort and roadmap association.
- `TaskPriorityBadge` (`components/tasks/TaskPriorityBadge.tsx`): Restrained text status for high, medium and low priority.
- `TaskEmptyState` (`components/tasks/TaskEmptyState.tsx`): Contextual task/search/filter empty states with secondary actions.

### Skills (`components/skills/`)
- `SkillHeader` (`components/skills/SkillHeader.tsx`): Editorial role-specific heading with target, competency count, and five-level assessment context.
- `SkillStats` (`components/skills/SkillStats.tsx`): Compact average recorded proficiency and status distribution across strong, on-track, improvement, and critical-gap categories.
- `SkillFilters` (`components/skills/SkillFilters.tsx`): Underline status tabs plus unified search, preparation-domain, and sort controls.
- `SkillCard` (`components/skills/SkillCard.tsx`): Competency matrix row with current level, required benchmark, status, gap, roadmap links and assessment/detail actions.
- `SkillDetailDrawer` (`components/skills/SkillDetailDrawer.tsx`): Five-level self-assessment and notes form, benchmark comparison, related Roadmap milestones, connected Tasks, and save feedback.
- `SkillStatusBadge` (`components/skills/SkillStatusBadge.tsx`): Semantic sage/steel/neutral/terracotta status treatment for skill-gap classification.
- `SkillEmptyState` (`components/skills/SkillEmptyState.tsx`): Career-goal setup state plus contextual search/filter and unavailable competency states.

### Placement Readiness (`components/readiness/`)
- `ReadinessHeader` (`components/readiness/ReadinessHeader.tsx`): Editorial diagnostic heading with selected role, provisional/full coverage status, and calculation timestamp.
- `ReadinessHero` (`components/readiness/ReadinessHero.tsx`): Editorial score presentation with tier, provisional status, and explicit 80+ gate-blocked explanation.
- `ReadinessBreakdown` (`components/readiness/ReadinessBreakdown.tsx`): Five-dimension contribution ledger with weighted points, evidence details, and explicit unavailable dimensions.
- `ReadinessCoverage` (`components/readiness/ReadinessCoverage.tsx`): Active-dimension coverage and technical skill-record timestamp coverage, explicitly noting that a timestamp does not prove an explicit self-assessment.
- `ReadinessGateBlockers` (`components/readiness/ReadinessGateBlockers.tsx`): Numbered status rows for all five mandatory Interview Ready gate conditions and remaining blockers.
- `ReadinessBlockers` (`components/readiness/ReadinessBlockers.tsx`): Ordered preparation gaps with critical-gap emphasis and link to skill benchmarks.
- `ReadinessStrengths` (`components/readiness/ReadinessStrengths.tsx`): Current strengths signals returned by the canonical evaluation.
- `ReadinessRecommendations` (`components/readiness/ReadinessRecommendations.tsx`): Up to three deterministic recommendations with validated target links.
- `ReadinessTrend` (`components/readiness/ReadinessTrend.tsx`): Historical readiness snapshot table with current-to-previous comparison.
- `ReadinessEmptyState` (`components/readiness/ReadinessEmptyState.tsx`): Career-goal setup and insufficient-evidence guidance, including the 60% scoring threshold.

### Progress & Analytics (`components/progress/`)
- `ProgressHeader` (`components/progress/ProgressHeader.tsx`): Editorial preparation analytics heading with selected role, current evidence coverage, calculation timestamp, and direct Readiness/Roadmap navigation.
- `ProgressOverview` (`components/progress/ProgressOverview.tsx`): Preparation Progress score and weighted contribution ledger for Roadmap (50%), Tasks (30%), and Skill Assessment Coverage (20%), including provisional/missing-dimension explanations.
- `ProgressTrend` (`components/progress/ProgressTrend.tsx`): Historical daily snapshot comparison with 7/30/90-day and all-time selectors, baseline/change KPIs, and saved-score bars.
- `CategoryProgress` (`components/progress/CategoryProgress.tsx`): Eight curriculum-domain activity indicators, strongest/weakest summaries, and compact Roadmap/Task/Skill breakdowns.
- `ConsistencyHeatmap` (`components/progress/ConsistencyHeatmap.tsx`): Current/longest streaks and 7/28-day activity counts, plus the engine's up-to-14 recent active dates; does not imply a full 28-day date feed.
- `FocusAreas` (`components/progress/FocusAreas.tsx`): Ordered deterministic preparation priorities with existing module deep links.
- `ProgressInsights` (`components/progress/ProgressInsights.tsx`): Rule-based observations for trend, cadence, and dimension gaps with positive/attention/neutral semantics.
- `ActivityHistory` (`components/progress/ActivityHistory.tsx`): Chronological activity audit trail with All/Roadmap/Tasks/Skills/Achievements category filters and 7/30-day or all-time windows.
- `ProgressEmptyState` (`components/progress/ProgressEmptyState.tsx`): Career-goal setup and 60%-coverage guidance, explaining unavailable dimensions and valid preparation entry points.

### Achievements (`components/achievements/`)
- `AchievementHeader` (`components/achievements/AchievementHeader.tsx`): Editorial recognition heading, live earned/catalog count, and JSON export with success/failure feedback based on the download result.
- `AchievementStats` (`components/achievements/AchievementStats.tsx`): Compact catalog, earned, remaining, and attainment summary.
- `LatestAchievement` (`components/achievements/LatestAchievement.tsx`): Latest permanent recognition with category and earned date, or a first-milestone empty state.
- `AchievementProgress` (`components/achievements/AchievementProgress.tsx`): Six-domain attainment ledger using existing definitions and earned records.
- `AchievementFilters` (`components/achievements/AchievementFilters.tsx`): Accessible status tabs, category selector, catalog search and live result count.
- `AchievementGrid` (`components/achievements/AchievementGrid.tsx`): Responsive catalog grid preserving all 23 deterministic definitions.
- `AchievementCard` (`components/achievements/AchievementCard.tsx`): Neutral editorial milestone row/card with semantic earned/locked status, existing progress label/bar, and permanent earned date.
- `AchievementEmptyState` (`components/achievements/AchievementEmptyState.tsx`): Contextual no-match state with filter reset.

### Dashboard (`components/dashboard/`)
- `DashboardMetric` (`components/dashboard/DashboardSections.tsx`): Editorial metric link for Preparation Progress or Placement Readiness, with tabular values, semantic status text, coverage context, and a compact linear indicator.
- `PriorityActionsSection` (`components/dashboard/DashboardSections.tsx`): Displays up to three existing readiness-engine recommendations with validated deep links; shows career-goal setup guidance when no target role exists.
- `ActiveTasksSection` (`components/dashboard/DashboardSections.tsx`): Compact active-task list preserving the existing complete/reopen interaction, due-date context, and task/roadmap deep links.
- `RoadmapFocusSection` (`components/dashboard/DashboardSections.tsx`): Summarizes the derived roadmap and current stage, linking only to an in-progress or available, unlocked milestone.
- `SkillFocusSection` (`components/dashboard/DashboardSections.tsx`): Shows assessed skill gaps only; unassessed template defaults are not presented as student deficiencies.
- `RecentActivitySection` (`components/dashboard/DashboardSections.tsx`): Renders the latest meaningful activity records with relevant module links and timestamps.
- `DashboardLoadingState` (`components/dashboard/DashboardSections.tsx`): Presentation-only loading skeleton for the Dashboard.
- `DashboardPage` (`app/(workspace)/dashboard/page.tsx`): Client-side state orchestration that reads the existing `careerpilot:v1:state`, invokes canonical progress/readiness/consistency/skill/roadmap engines, adapts existing recommendations, and preserves task mutations. It does not implement new score formulas or write a new storage schema.

### Application Page Workspaces
- `ReportDossierView` (`app/(workspace)/report/page.tsx`): Printable preparation dossier with readiness breakdown and CSV/JSON exports; role-specific content is omitted when no target role is selected.
- `ProfileManagerView` (`app/(workspace)/profile/page.tsx`): Editorial profile overview with direct editing for personal, academic, career-goal, and baseline preparation details; keeps the existing local save behavior.

### Public Landing
- `HeroSection` (`components/homepage/HeroSection.tsx`): Product introduction and accurate workspace preview without synthetic student metrics.
- `ProductValueSection` (`components/homepage/ProductValueSection.tsx`): Links the core roadmap, task, skill and readiness workspaces to their purpose.
- `RoadmapPreviewSection` (`components/homepage/RoadmapPreviewSection.tsx`): Uses the actual Software Development Engineer roadmap template as an explicitly labeled example, not student progress.
- `ReadinessPreviewSection` (`components/homepage/ReadinessPreviewSection.tsx`): Explains the existing weighted readiness dimensions and evidence threshold from engine constants.
- `FinalCtaSection` (`components/homepage/FinalCtaSection.tsx`): Onboarding and roadmap entry points with local-storage context.

## Planned Component Families (Future Scope)

- `MockInterviewRecorder`: Media recording interface for video mock interview playback.
- `PeerReviewCard`: Card component for peer feedback exchange.
- `OfferComparisonMatrix`: Side-by-side compensation and offer comparison table.
