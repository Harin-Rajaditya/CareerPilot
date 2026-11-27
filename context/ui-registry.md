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
- `SkillHeader` (`components/skills/SkillHeader.tsx`): Header showing target role, assessment coverage, and filter controls.
- `SkillStats` (`components/skills/SkillStats.tsx`): Metric cards for strong skills, on-track, needs improvement, and critical gaps.
- `SkillFilters` (`components/skills/SkillFilters.tsx`): Filter tabs for all, strong, on-track, needs improvement, and critical gaps.
- `SkillCard` (`components/skills/SkillCard.tsx`): Interactive skill card with 5-level proficiency selector, required level target, and gap badge.
- `SkillDetailDrawer` (`components/skills/SkillDetailDrawer.tsx`): Slide-over drawer showing skill description, level expectations, and linked roadmap nodes.
- `SkillStatusBadge` (`components/skills/SkillStatusBadge.tsx`): Semantic badge for skill gap status.
- `SkillEmptyState` (`components/skills/SkillEmptyState.tsx`): Empty state for filtered skill lists.

### Placement Readiness (`components/readiness/`)
- `ReadinessHeader` (`components/readiness/ReadinessHeader.tsx`): Page title, last calculated date, and refresh action.
- `ReadinessHero` (`components/readiness/ReadinessHero.tsx`): Large score gauge, readiness tier pill, provisional status indicator, and gate badge.
- `ReadinessBreakdown` (`components/readiness/ReadinessBreakdown.tsx`): 5-dimension score breakdown with earned vs. max points.
- `ReadinessCoverage` (`components/readiness/ReadinessCoverage.tsx`): Data coverage indicator explaining provisional scoring.
- `ReadinessGateBlockers` (`components/readiness/ReadinessGateBlockers.tsx`): Visual status of all 5 Interview Ready Gate requirements.
- `ReadinessBlockers` (`components/readiness/ReadinessBlockers.tsx`): Identified preparation blockers hindering advancement.
- `ReadinessStrengths` (`components/readiness/ReadinessStrengths.tsx`): Highlighted competencies where student exceeds targets.
- `ReadinessRecommendations` (`components/readiness/ReadinessRecommendations.tsx`): Priority recommendations with actionable links.
- `ReadinessTrend` (`components/readiness/ReadinessTrend.tsx`): Historical readiness trend chart.
- `ReadinessEmptyState` (`components/readiness/ReadinessEmptyState.tsx`): First-time guidance when data coverage is low.

### Progress & Analytics (`components/progress/`)
- `ProgressHeader` (`components/progress/ProgressHeader.tsx`): Progress page title, progress band pill, and explainability modal.
- `ProgressOverview` (`components/progress/ProgressOverview.tsx`): 3-component progress formula cards (Roadmap 50%, Tasks 30%, Skills 20%).
- `ProgressTrend` (`components/progress/ProgressTrend.tsx`): Historical progress trend line with time-window selector (7d, 30d, 90d, All Time).
- `CategoryProgress` (`components/progress/CategoryProgress.tsx`): Taxonomy-wide category completion bars across 8 domains.
- `ConsistencyHeatmap` (`components/progress/ConsistencyHeatmap.tsx`): 28-day activity heatmap grid, active-day count, and streak badges.
- `FocusAreas` (`components/progress/FocusAreas.tsx`): Deterministic focus cards highlighting lagging categories and unassessed skills.
- `ProgressInsights` (`components/progress/ProgressInsights.tsx`): Rule-based automated insights on progress acceleration, stagnation, and milestones.
- `ActivityHistory` (`components/progress/ActivityHistory.tsx`): Chronological log of student actions with category filtering.
- `ProgressEmptyState` (`components/progress/ProgressEmptyState.tsx`): Guidance for students with insufficient progress data.

### Achievements (`components/achievements/`)
- `AchievementHeader` (`components/achievements/AchievementHeader.tsx`): Header showing total earned milestones and completion percentage.
- `AchievementStats` (`components/achievements/AchievementStats.tsx`): Summary metrics by category (Roadmap, Tasks, Skills, Consistency, Readiness, Progress).
- `LatestAchievement` (`components/achievements/LatestAchievement.tsx`): Showcase banner highlighting the most recently unlocked milestone.
- `AchievementProgress` (`components/achievements/AchievementProgress.tsx`): Category-by-category unlock progress bars.
- `AchievementFilters` (`components/achievements/AchievementFilters.tsx`): Filter tabs for all, unlocked, locked, and category filters.
- `AchievementGrid` (`components/achievements/AchievementGrid.tsx`): Responsive grid of achievement cards.
- `AchievementCard` (`components/achievements/AchievementCard.tsx`): Individual achievement card with icon, title, description, criteria, and earned date.
- `AchievementEmptyState` (`components/achievements/AchievementEmptyState.tsx`): Empty state for achievement filters.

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
- `ReportDossierView` (`app/(workspace)/report/page.tsx`): Printable student career dossier with `@media print` styling, readiness breakdown, and CSV/JSON export actions.
- `ProfileManagerView` (`app/(workspace)/profile/page.tsx`): Profile overview with direct modal editing for personal and academic information.

## Planned Component Families (Future Scope)

- `MockInterviewRecorder`: Media recording interface for video mock interview playback.
- `PeerReviewCard`: Card component for peer feedback exchange.
- `OfferComparisonMatrix`: Side-by-side compensation and offer comparison table.
