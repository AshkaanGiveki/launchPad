export type TaskType =
  | 'build'
  | 'refactor'
  | 'debug'
  | 'review'
  | 'ui-polish'
  | 'docs'
  | 'spec-update'

export type Complexity = 'low' | 'medium' | 'high'

export type Risk = 'low' | 'medium' | 'high'

export type Model = 'haiku' | 'sonnet' | 'opus'

export type Workflow =
  | 'single-session'
  | 'plan-mode'
  | 'subagent'
  | 'agent-team'
  | 'git-worktree'

export type ContextStrategy = 'continue' | 'compact' | 'clear' | 'split' | 'delegate'

export type MissionStatus = 'draft' | 'ready' | 'running' | 'verified'

export interface ChecklistItem {
  id: string
  label: string
  checked: boolean
}

export interface SubagentSuggestion {
  id: string
  name: string
  role: string
  prompt: string
}

export interface Mission {
  id: string
  title: string
  description: string
  taskType: TaskType
  complexity: Complexity
  risk: Risk
  model: Model
  workflow: Workflow
  contextStrategy: ContextStrategy
  mcps: string[]
  hooks: string[]
  skills: string[]
  status: MissionStatus
  createdAt: string
  updatedAt: string
  // Workflow Lab
  modelRationale?: string
  parallelWork?: string
  openSpecChecklist?: ChecklistItem[]
  ruleFiles?: string[]
  subagents?: SubagentSuggestion[]
  contextWindowPlan?: string
  verificationChecklist?: ChecklistItem[]
  shipChecklist?: ChecklistItem[]
}
