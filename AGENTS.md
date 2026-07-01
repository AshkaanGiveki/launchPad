# Repository Guidelines

## Project Structure & Module Organization

This is a Vite + React + TypeScript app. Main code lives in `src/`.

- `src/app`: app shell, routing, and providers.
- `src/pages`: route-level pages.
- `src/features`: feature-specific UI and hooks.
- `src/components`: reusable UI primitives such as `Button`, `Badge`, and `Modal`.
- `src/lib`: shared types, seed data, and storage utilities.
- `src/styles`: global SCSS and tokens.
- `src/test`: Vitest setup and test helpers.
- `e2e`: Playwright smoke tests.
- `public`: static assets.

The `@/` alias maps to `src`, for example `@/lib/types`.

## Build, Test, and Development Commands

- `npm run dev`: start the local Vite development server.
- `npm run build`: run TypeScript project checks and produce a production build.
- `npm run preview`: serve the production build locally.
- `npm run typecheck`: run TypeScript checks without building assets.
- `npm test`: run Vitest unit tests once.
- `npm run test:watch`: run Vitest in watch mode.
- `npm run e2e`: run Playwright tests.
- `npm run e2e:ui`: open the Playwright UI runner.

Oxlint is configured in `.oxlintrc.json`, but `package.json` has no lint script. TODO: Confirm the intended lint command before documenting it as required.

## Coding Style & Naming Conventions

Existing code uses TypeScript with React function components. Styles are SCSS Modules with filenames like `Component.module.scss`. Shared components use PascalCase directories and files, for example `src/components/Badge/Badge.tsx`.

Observed style: two-space JSON indentation, single quotes in TypeScript, and no semicolons. Global styles live in `src/styles`; component styles sit beside components.

TODO: Add a formatter or documented formatting command if these conventions should be enforced.

## Testing Guidelines

Unit tests use Vitest, jsdom, React Testing Library, and `@testing-library/jest-dom`. Existing colocated tests use `.test.tsx`, as in `src/components/Badge/Badge.test.tsx`. E2E tests live in `e2e`.

`.claude/CLAUDE.md` lists these quality gates before calling a task done: `npm run typecheck`, `npm test`, `npm run build`, and `npm run e2e`.

## Commit & Pull Request Guidelines

History only shows `Initial Commit`, so no commit message convention is proven. TODO: Define commit message conventions before requiring a specific style.

No pull request template or repository PR rules were found. TODO: Define PR expectations such as summary, tests run, linked issues, and screenshots for UI changes.

## Configuration & Agent Notes

The app uses `localStorage`; no backend, auth, or database server appears in this repo. Claude-specific guidance lives in `.claude/CLAUDE.md`. `dist` is listed in `.gitignore`, so generated build output should remain untracked.
