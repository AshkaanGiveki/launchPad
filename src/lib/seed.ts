import type { Mission } from './types'

export const seedMissions: Mission[] = [
  {
    id: 'mission-1',
    title: 'Implement Mission Dashboard UI',
    description:
      'Build the main mission card grid with filtering, add/edit functionality, and status management.',
    taskType: 'build',
    complexity: 'high',
    risk: 'medium',
    model: 'sonnet',
    workflow: 'plan-mode',
    contextStrategy: 'split',
    mcps: ['filesystem', 'github'],
    hooks: ['pre-commit', 'post-tool-use'],
    skills: ['/build', '/test'],
    status: 'ready',
    createdAt: '2026-06-29T10:00:00Z',
    updatedAt: '2026-06-29T10:00:00Z',
    modelRationale:
      'Sonnet is optimal for UI implementation — complex enough to need reasoning but not requiring Opus-level architecture decisions.',
    parallelWork:
      'Split into: (1) component library pass, (2) data layer, (3) page assembly. Run component and data in parallel.',
    openSpecChecklist: [
      { id: 'os-1', label: 'MissionCard component matches design tokens', checked: false },
      {
        id: 'os-2',
        label: 'Filter bar supports all status/type combinations',
        checked: false,
      },
      { id: 'os-3', label: 'Add/Edit modal validates required fields', checked: false },
      {
        id: 'os-4',
        label: 'Empty state shown when no missions match filter',
        checked: false,
      },
    ],
    ruleFiles: ['.claude/rules/react.md', '.claude/rules/scss.md'],
    subagents: [
      {
        id: 'sa-1',
        name: 'Component Builder',
        role: 'Build MissionCard and Badge components',
        prompt:
          'Build the MissionCard component with all required fields displayed using SCSS modules.',
      },
      {
        id: 'sa-2',
        name: 'Test Writer',
        role: 'Write unit tests for new components',
        prompt:
          'Write Vitest tests for MissionCard covering all status and task-type combinations.',
      },
    ],
    contextWindowPlan:
      'Start fresh. Load types.ts and seed.ts first. Build components bottom-up. Compact after component phase, continue for page assembly.',
    verificationChecklist: [
      { id: 'v-1', label: 'TypeScript check passes', checked: false },
      { id: 'v-2', label: 'All unit tests green', checked: false },
      { id: 'v-3', label: 'Build succeeds', checked: false },
      { id: 'v-4', label: 'Playwright smoke test passes', checked: false },
    ],
    shipChecklist: [
      { id: 's-1', label: 'Filter behavior verified manually', checked: false },
      { id: 's-2', label: 'Dark/light theme tested', checked: false },
      { id: 's-3', label: 'Mobile layout checked at 375px', checked: false },
    ],
  },
  {
    id: 'mission-2',
    title: 'Fix Context Window Memory Leak',
    description:
      'Debug why context window fills up after 3-4 tool calls in long sessions. Investigate TanStack Query cache invalidation.',
    taskType: 'debug',
    complexity: 'high',
    risk: 'high',
    model: 'opus',
    workflow: 'single-session',
    contextStrategy: 'clear',
    mcps: ['filesystem'],
    hooks: ['post-tool-use'],
    skills: ['/debug', '/review'],
    status: 'draft',
    createdAt: '2026-06-28T14:00:00Z',
    updatedAt: '2026-06-29T09:00:00Z',
    modelRationale:
      'Opus required — multi-step debugging with hidden root cause. High risk of cascading failures if wrong fix applied.',
    contextWindowPlan:
      'Clear context before starting. Load only relevant files. Document findings before each compaction.',
    verificationChecklist: [
      { id: 'v-1', label: 'Reproduction steps documented', checked: false },
      { id: 'v-2', label: 'Root cause identified with evidence', checked: false },
      { id: 'v-3', label: 'Fix does not regress other query flows', checked: false },
    ],
    shipChecklist: [
      { id: 's-1', label: 'Manual test with 10+ tool call session', checked: false },
    ],
  },
  {
    id: 'mission-3',
    title: 'Refactor Storage Layer to IndexedDB',
    description:
      'Replace localStorage with IndexedDB using idb-keyval. Preserve existing data schema. Add migration path.',
    taskType: 'refactor',
    complexity: 'medium',
    risk: 'medium',
    model: 'sonnet',
    workflow: 'git-worktree',
    contextStrategy: 'split',
    mcps: ['filesystem'],
    hooks: ['pre-commit'],
    skills: ['/refactor', '/test'],
    status: 'draft',
    createdAt: '2026-06-27T11:00:00Z',
    updatedAt: '2026-06-27T11:00:00Z',
    modelRationale:
      'Sonnet handles well-scoped refactor. Git worktree isolates risky data-layer change from main branch.',
    contextWindowPlan:
      'Work in git worktree. Load storage.ts and types.ts. Complete migration, test, then merge.',
    verificationChecklist: [
      { id: 'v-1', label: 'Existing data migrates correctly', checked: false },
      { id: 'v-2', label: 'CRUD operations work with IndexedDB', checked: false },
      { id: 'v-3', label: 'Fallback to localStorage on IndexedDB failure', checked: false },
    ],
    shipChecklist: [
      { id: 's-1', label: 'Test with existing seed data', checked: false },
      { id: 's-2', label: 'Test fresh install with no prior data', checked: false },
    ],
  },
  {
    id: 'mission-4',
    title: 'Design Token Audit',
    description:
      'Review all SCSS token usage, check for inconsistencies, and update component styles to use only design tokens.',
    taskType: 'review',
    complexity: 'low',
    risk: 'low',
    model: 'haiku',
    workflow: 'subagent',
    contextStrategy: 'delegate',
    mcps: ['filesystem'],
    hooks: [],
    skills: ['/review'],
    status: 'draft',
    createdAt: '2026-06-26T09:00:00Z',
    updatedAt: '2026-06-26T09:00:00Z',
    modelRationale:
      'Haiku sufficient for token audit — pattern matching task, no complex reasoning needed.',
    contextWindowPlan:
      'Delegate to focused subagent. Pass only styles directory. Get structured findings back.',
    verificationChecklist: [
      { id: 'v-1', label: 'No hardcoded color values in components', checked: false },
      { id: 'v-2', label: 'Spacing uses only --space-* tokens', checked: false },
    ],
    shipChecklist: [
      { id: 's-1', label: 'Visual diff confirms no style regressions', checked: false },
    ],
  },
  {
    id: 'mission-5',
    title: 'Update OpenSpec for Workflow Lab',
    description:
      'Write the OpenSpec definition for Workflow Lab page including all section requirements and interaction specs.',
    taskType: 'spec-update',
    complexity: 'medium',
    risk: 'low',
    model: 'sonnet',
    workflow: 'single-session',
    contextStrategy: 'continue',
    mcps: [],
    hooks: [],
    skills: ['/spec'],
    status: 'verified',
    createdAt: '2026-06-25T16:00:00Z',
    updatedAt: '2026-06-25T18:00:00Z',
    modelRationale:
      'Sonnet for spec writing — needs domain understanding but not complex multi-step reasoning.',
    contextWindowPlan:
      'Continue from existing session context. Reference CLAUDE.md and existing page definitions.',
    verificationChecklist: [
      { id: 'v-1', label: 'All Workflow Lab sections defined', checked: true },
      { id: 'v-2', label: 'Interaction specs are unambiguous', checked: true },
    ],
    shipChecklist: [{ id: 's-1', label: 'Spec reviewed by human', checked: true }],
  },
]
