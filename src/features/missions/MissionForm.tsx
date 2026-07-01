import { useState } from 'react'
import type { Mission, TaskType, Complexity, Risk, Model, Workflow, ContextStrategy } from '@/lib/types'
import { Button } from '@/components/Button'
import styles from './MissionForm.module.scss'

interface MissionFormProps {
  initial?: Mission
  onSubmit: (data: Omit<Mission, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
}

interface FormData {
  title: string
  description: string
  taskType: TaskType
  complexity: Complexity
  risk: Risk
  model: Model
  workflow: Workflow
  contextStrategy: ContextStrategy
  mcps: string
  hooks: string
  skills: string
}

function missionToForm(m: Mission): FormData {
  return {
    title: m.title,
    description: m.description,
    taskType: m.taskType,
    complexity: m.complexity,
    risk: m.risk,
    model: m.model,
    workflow: m.workflow,
    contextStrategy: m.contextStrategy,
    mcps: m.mcps.join(', '),
    hooks: m.hooks.join(', '),
    skills: m.skills.join(', '),
  }
}

const DEFAULT_FORM: FormData = {
  title: '',
  description: '',
  taskType: 'build',
  complexity: 'medium',
  risk: 'medium',
  model: 'sonnet',
  workflow: 'single-session',
  contextStrategy: 'continue',
  mcps: '',
  hooks: '',
  skills: '',
}

function splitTags(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

export function MissionForm({ initial, onSubmit, onCancel }: MissionFormProps) {
  const [form, setForm] = useState<FormData>(initial ? missionToForm(initial) : DEFAULT_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(): boolean {
    const next: typeof errors = {}
    if (!form.title.trim()) next.title = 'Title is required'
    if (!form.description.trim()) next.description = 'Description is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      taskType: form.taskType,
      complexity: form.complexity,
      risk: form.risk,
      model: form.model,
      workflow: form.workflow,
      contextStrategy: form.contextStrategy,
      mcps: splitTags(form.mcps),
      hooks: splitTags(form.hooks),
      skills: splitTags(form.skills),
      status: initial?.status ?? 'draft',
    })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="mf-title">Title <span aria-hidden="true">*</span></label>
        <input
          id="mf-title"
          className={styles.input}
          data-error={!!errors.title}
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          placeholder="e.g. Implement auth flow"
          autoFocus
        />
        {errors.title && <span className={styles.error}>{errors.title}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="mf-desc">Description <span aria-hidden="true">*</span></label>
        <textarea
          id="mf-desc"
          className={styles.textarea}
          data-error={!!errors.description}
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          placeholder="What needs to be done and why?"
          rows={3}
        />
        {errors.description && <span className={styles.error}>{errors.description}</span>}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="mf-type">Task type</label>
          <select id="mf-type" className={styles.select} value={form.taskType}
            onChange={(e) => set('taskType', e.target.value as TaskType)}>
            <option value="build">Build</option>
            <option value="refactor">Refactor</option>
            <option value="debug">Debug</option>
            <option value="review">Review</option>
            <option value="ui-polish">UI Polish</option>
            <option value="docs">Docs</option>
            <option value="spec-update">Spec Update</option>
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="mf-complexity">Complexity</label>
          <select id="mf-complexity" className={styles.select} value={form.complexity}
            onChange={(e) => set('complexity', e.target.value as Complexity)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="mf-risk">Risk</label>
          <select id="mf-risk" className={styles.select} value={form.risk}
            onChange={(e) => set('risk', e.target.value as Risk)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="mf-model">Model</label>
          <select id="mf-model" className={styles.select} value={form.model}
            onChange={(e) => set('model', e.target.value as Model)}>
            <option value="haiku">Haiku</option>
            <option value="sonnet">Sonnet</option>
            <option value="opus">Opus</option>
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="mf-workflow">Workflow</label>
          <select id="mf-workflow" className={styles.select} value={form.workflow}
            onChange={(e) => set('workflow', e.target.value as Workflow)}>
            <option value="single-session">Single Session</option>
            <option value="plan-mode">Plan Mode</option>
            <option value="subagent">Subagent</option>
            <option value="agent-team">Agent Team</option>
            <option value="git-worktree">Git Worktree</option>
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="mf-ctx">Context strategy</label>
          <select id="mf-ctx" className={styles.select} value={form.contextStrategy}
            onChange={(e) => set('contextStrategy', e.target.value as ContextStrategy)}>
            <option value="continue">Continue</option>
            <option value="compact">Compact</option>
            <option value="clear">Clear</option>
            <option value="split">Split</option>
            <option value="delegate">Delegate</option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="mf-mcps">MCPs <span className={styles.hint}>(comma-separated)</span></label>
        <input id="mf-mcps" className={styles.input} value={form.mcps}
          onChange={(e) => set('mcps', e.target.value)} placeholder="filesystem, github" />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="mf-hooks">Hooks</label>
          <input id="mf-hooks" className={styles.input} value={form.hooks}
            onChange={(e) => set('hooks', e.target.value)} placeholder="pre-commit" />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="mf-skills">Skills</label>
          <input id="mf-skills" className={styles.input} value={form.skills}
            onChange={(e) => set('skills', e.target.value)} placeholder="/build, /test" />
        </div>
      </div>

      <div className={styles.formActions}>
        <Button variant="ghost" onClick={onCancel} type="button">Cancel</Button>
        <Button variant="primary" type="submit">
          {initial ? 'Save changes' : 'Create mission'}
        </Button>
      </div>
    </form>
  )
}
