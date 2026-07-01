---
name: ui-polish-verification
description: Use when improving UI screens and verifying the result with lint/build plus Playwright MCP. Best for React, Next.js, CSS Modules, SCSS Modules, Tailwind, and responsive UI work.
---

# UI Polish Verification

## Goal
Improve one UI surface with minimal, high-confidence changes and verify it through code checks and browser inspection.

## Workflow
1. Inspect the relevant component, styles, and routing.
2. Identify the smallest UI improvement with user-visible value.
3. Keep the existing design language.
4. Avoid new dependencies unless explicitly approved.
5. Make minimal edits.
6. Run available lint/build/typecheck commands.
7. Use Playwright MCP to inspect the changed screen.
8. Report:
   - Files changed
   - What improved
   - Verification commands
   - Remaining risks