# Launchpad Mini

Launchpad Mini is a local-first frontend app for planning Claude Code coding sessions.

## Product Goal

Build a polished two-page React app that helps a developer choose the right Claude Code workflow before starting a coding task.

The app should help answer:
- Which model should be used?
- Should the task use normal mode, planning, subagents, agent teams, or git worktrees?
- Which MCPs, hooks, skills, and rules are relevant?
- How should context be managed?
- What verification steps should run before the task is considered done?

## Pages

### 1. Mission Dashboard

Route: `/`

Purpose:
Show a list of Claude Code task missions and recommended execution strategies.

Each mission card must show:
- Mission title
- Task type: build, refactor, debug, review, UI polish, docs, spec update
- Complexity: low, medium, high
- Risk: low, medium, high
- Recommended model: Haiku, Sonnet, or Opus
- Recommended workflow: single session, plan mode, subagent, agent team, git worktree
- Context strategy: continue, compact, clear, split, delegate
- Suggested MCPs
- Suggested hooks
- Suggested skills/slash commands
- Status: draft, ready, running, verified

Main interactions:
- Add a new mission
- Edit an existing mission
- Filter missions
- Select a mission to open Workflow Lab
- Mark mission as verified

### 2. Workflow Lab

Route: `/mission/:missionId`

Purpose:
Show a detailed execution plan for one mission.

The page must show:
- Mission brief
- Model decision explanation
- Parallel work recommendation
- OpenSpec checklist
- Applicable rule files
- Suggested subagents
- Suggested MCPs
- Suggested hooks
- Context-window plan
- Verification checklist
- Final ship checklist

Main interactions:
- Change mission fields
- Toggle checklist items
- Copy recommended Claude Code prompt
- Copy recommended verification prompt
- Save changes locally

## Data

Use local-first storage only.
No backend.
No auth.
No database server.
Use localStorage or IndexedDB.

Seed the app with realistic example missions.

## Design Quality

The app must feel like a compact AI coding cockpit:
- Modern, polished, responsive, mobile-first
- Excellent spacing, typography, empty states, loading states, and error states
- Dark and light theme support
- Accessible keyboard navigation
- Clear visual hierarchy
- No generic admin-dashboard look

## Tech Constraints

Use:
- Vite
- React
- TypeScript
- React Router
- SCSS Modules
- TanStack Query for mock async local workflows
- Zustand or another small state solution if needed
- Vitest
- React Testing Library
- Playwright

Do not use:
- Backend
- External database
- Tailwind
- Inline styling except rare dynamic CSS variables
- Over-engineered enterprise architecture

## Architecture Expectations

Keep code modular:
- `src/app` for app shell, routing, providers
- `src/pages` for route-level pages
- `src/features` for product features
- `src/components` for reusable UI
- `src/lib` for utilities
- `src/styles` for global styles and tokens
- `src/test` for test utilities

Prefer clear feature boundaries over giant files.

## Quality Gates

Before calling a task done, run:
- TypeScript check
- Unit tests
- Build
- Playwright smoke test

Fix all errors.

## Claude Code Working Rules

- Do not ask the human to write code manually.
- Make small safe changes.
- Explain the plan before large changes.
- Prefer Sonnet for normal work.
- Use Opus only for architecture, hard debugging, or multi-step reasoning.
- Use cheaper/focused subagents for simple review tasks.
- Keep CLAUDE.md under 200 lines.
- Put detailed instructions into `.claude/rules`, `.claude/skills`, OpenSpec, or hooks instead of bloating this file.

## Compact Instructions

When compacting, preserve:
- Current project structure
- Completed stages
- Failing commands and error output
- Architectural decisions
- OpenSpec change names
- Remaining tasks