# CareerPilot — Month 2 Aenexz Project Context Pack

This pack is the source-of-truth context for the **Student Career Roadmap and Placement Readiness Tracking System**.

Product working name: **CareerPilot**

Tagline: **Plan. Prepare. Track. Get Placement Ready.**

The structure intentionally follows the same disciplined context-file approach used by the supplied JobPilot reference: product overview, architecture, build plan, code standards, library guidance, progress tracking, UI registry, UI rules, and UI tokens.

## Visual reference

The supplied JobPilot screenshots are included under `references/jobpilot/`. They are visual references only. CareerPilot must use its own product content, information architecture, roadmap model, readiness engine, and branding.

## Core constraints

- Individual / SOLO project.
- Frontend-first real-world web application.
- Persistent browser data through LocalStorage as required by the problem statement.
- No backend or authentication is required in the current scope.
- Professional SaaS/product UI; do not resemble a college ERP or timetable portal.
- Use a clean top-navbar layout inspired by the JobPilot reference; no permanent left sidebar.
- Roadmap.sh may be used as an external learning-resource reference/link source. Do not copy or redistribute roadmap.sh content.
- Build UI with mock data first, verify visually, then wire functionality one feature at a time.
- Architecture is locked; implementation agents must not redesign the architecture without an explicit review decision.

## Read order for implementation agents

1. `AGENTS.md`
2. `context/project-overview.md`
3. `context/architecture.md`
4. `context/build-plan.md`
5. `context/ui-rules.md`
6. `context/ui-tokens.md`
7. `context/code-standards.md`
8. `context/library-docs.md`
9. `context/ui-registry.md`
10. `context/progress-tracker.md`
