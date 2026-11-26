# Code Standards

## Engineering mindset

The implementation agent operates like a senior engineer.

- Think before implementing.
- Read context files before coding.
- Scope is sacred.
- One feature at a time.
- Every feature must be testable immediately.
- Prefer clear code over clever abstractions.
- Do not redesign architecture inside a feature task.
- Do not silently add dependencies.

## TypeScript

- Strict mode enabled.
- Never use `any`.
- Prefer `unknown` and explicit narrowing.
- Avoid unnecessary type assertions.
- Explicitly type shared function parameters and return values.
- Use `type` for object shapes and unions; use `interface` only when extension is useful.
- Use `const` by default.
- Keep domain types in `types/index.ts`.

## Next.js

- App Router only.
- React 19 APIs.
- Server Components by default.
- Use `"use client"` only when a component needs:
  - browser APIs
  - LocalStorage
  - state hooks
  - effects
  - event listeners
  - interactive chart libraries
- Never access LocalStorage from Server Components.
- Keep page files focused on composition.
- Keep domain logic in `lib/`.

## Components

One component per file.

Preferred order:

```typescript
"use client"; // only when necessary

// external imports
// internal imports
// type definitions
// component
```

Rules:

- named exports for components
- props type next to component
- no giant component files
- no inline styles
- use design tokens
- no duplicated markup when a reusable component clearly improves consistency

## Business logic

Business calculations must be pure whenever possible.

Examples:

- `calculateReadinessScore()`
- `getReadinessLevel()`
- `calculateRoadmapProgress()`
- `calculateStreak()`
- `getSkillGaps()`
- `getRecommendations()`
- `getUnlockedAchievements()`

Pure functions must not access the DOM or LocalStorage.

## LocalStorage

Never write LocalStorage logic directly inside arbitrary components.

Use:

```text
components
   ↓
state hook / event handler
   ↓
lib/storage.ts
   ↓
LocalStorage
```

Storage functions must:

- catch JSON parse errors
- catch write errors
- validate version
- return defaults when state is absent/corrupt
- avoid storing secrets

## State updates

Prefer immutable updates.

Do not mutate arrays or objects in-place when derived calculations rely on reference changes.

## Readiness logic

Readiness must be deterministic.

Never make the readiness score depend on:

- current clock randomness
- random values
- network calls
- model output

The same state must always produce the same score.

## Roadmap data

Roadmap definitions belong in `data/roadmap-templates.ts`.

Do not hardcode roadmap node arrays inside React components.

## Error handling

User-facing errors must be human-readable.

Bad:

```text
TypeError: Cannot read properties of undefined...
```

Good:

```text
We couldn't load your saved progress. Your previous data may be incomplete. You can continue with a clean state.
```

Console errors should include context:

```text
[storage/load]
[readiness/calculate]
[task/create]
```

## Accessibility

- Every input has a label.
- Icon-only controls require accessible names.
- Buttons must describe their action.
- Focus states must remain visible.
- Do not encode meaning using color alone.

## Testing expectations

Every feature must have manual test steps at minimum.

For pure domain functions, add focused unit tests when the project test setup is available.

## Dependency discipline

Before adding a dependency:

1. Check whether an existing package already solves the need.
2. Confirm it is in scope.
3. Confirm it does not duplicate a current library.
4. Update `library-docs.md` if the dependency becomes a project-standard library.
