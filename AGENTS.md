# AGENTS.md — CareerPilot Engineering Contract

## Project identity

**CareerPilot** is the working product name for the Aenexz Month 2 problem statement:

> Student Career Roadmap and Placement Readiness Tracking System

This is a **solo project**. The product must feel like a real-world student career productivity application, not a classroom demo and not a college ERP.

## Team operating model

The human owner is the final decision maker and domain validator.

### Assistant / architecture layer

The architecture and product-review assistant is responsible for:

- system architecture
- product strategy
- USP and differentiation
- information architecture
- UI/UX direction
- implementation prompts
- scope control
- QA strategy
- code review strategy
- final consistency review

### Antigravity

Antigravity is the **primary implementation engineer**. It writes code, runs the application, tests browser behavior, fixes implementation errors, and reports exactly what changed.

### Copilot

Copilot is the **second coding opinion**. It reviews local implementation, catches bugs, suggests focused refactors, and helps with testing. It does not redesign the product.

### Team

The team validates domain assumptions, performs final browser testing, decides acceptance, and prepares the presentation/submission.

## Architecture lock

The following are controlled design decisions:

- product identity
- route structure
- data model
- LocalStorage schema
- readiness algorithm
- roadmap model
- design tokens
- top-navbar information architecture
- feature scope
- external roadmap-resource policy

A feature request must not silently change these decisions.

Required flow for an architectural change:

`request → impact analysis → owner review → approved decision → implementation → QA`

## Mandatory implementation behavior

1. Read the relevant context files before coding.
2. Verify current code before assuming a pattern exists.
3. Implement only the requested phase.
4. Build UI with mock data before connecting application logic unless the phase explicitly requires otherwise.
5. Make every completed feature immediately testable.
6. Do not introduce backend services because they are convenient.
7. Do not introduce authentication because a SaaS application "usually" has it.
8. Do not add a sidebar because the UI needs more navigation.
9. Do not copy UI text, roadmap content, or product logic from JobPilot or roadmap.sh.
10. Keep the application usable when LocalStorage is empty or corrupted.
11. Report files changed, behavior tested, known issues, and next phase after implementation.

## Product principle

The central product question is:

> **What should this student work on next, how much have they completed, what are their biggest skill gaps, and are they placement-ready?**

The application is not an attendance portal, timetable system, LMS clone, or job-board clone.

## Definition of done for a feature

A feature is not done until:

- the intended UI exists
- the interaction works
- refresh behavior is correct
- LocalStorage state is correct when applicable
- empty state exists
- invalid input has a human-readable response
- responsive behavior is checked
- browser console is free of new errors
- screenshots can be captured for documentation
- progress tracker is updated

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
