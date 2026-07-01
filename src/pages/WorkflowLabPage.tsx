import { Link } from 'react-router-dom'
import { useParams, useNavigate } from 'react-router-dom'
import type { ChecklistItem, Mission } from '@/lib/types'
import { useMission, useUpsertMission } from '@/features/missions/useMissions'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { LabSection } from '@/features/lab/LabSection'
import { LabChecklist } from '@/features/lab/LabChecklist'
import { PromptBox } from '@/features/lab/PromptBox'
import styles from './WorkflowLabPage.module.scss'

const TYPE_LABEL: Record<Mission['taskType'], string> = {
  build: 'Build', refactor: 'Refactor', debug: 'Debug',
  review: 'Review', 'ui-polish': 'UI Polish', docs: 'Docs', 'spec-update': 'Spec Update',
}

const COMPLEXITY_VARIANT = {
  low: 'success', medium: 'warning', high: 'danger',
} as const satisfies Record<Mission['complexity'], 'success' | 'warning' | 'danger'>

const RISK_VARIANT = {
  low: 'success', medium: 'warning', high: 'danger',
} as const satisfies Record<Mission['risk'], 'success' | 'warning' | 'danger'>

const MODEL_VARIANT = {
  haiku: 'success', sonnet: 'accent', opus: 'warning',
} as const satisfies Record<Mission['model'], 'success' | 'accent' | 'warning'>

const STATUS_VARIANT = {
  draft: 'muted', ready: 'accent', running: 'warning', verified: 'success',
} as const satisfies Record<Mission['status'], 'muted' | 'accent' | 'warning' | 'success'>

function buildPrompt(m: Mission): string {
  const lines: string[] = [`# ${m.title}`, '', '## Task', m.description, '']
  lines.push(`## Strategy`)
  lines.push(`- Model: ${m.model}`)
  lines.push(`- Workflow: ${m.workflow}`)
  lines.push(`- Context: ${m.contextStrategy}`)
  if (m.mcps.length > 0) lines.push(`- MCPs: ${m.mcps.join(', ')}`)
  if (m.hooks.length > 0) lines.push(`- Hooks: ${m.hooks.join(', ')}`)
  if (m.skills.length > 0) lines.push(`- Skills: ${m.skills.join(', ')}`)
  if (m.parallelWork) { lines.push('', '## Parallel Work', m.parallelWork) }
  if (m.contextWindowPlan) { lines.push('', '## Context Plan', m.contextWindowPlan) }
  if (m.modelRationale) { lines.push('', '## Model Rationale', m.modelRationale) }
  return lines.join('\n')
}

function buildVerificationPrompt(m: Mission): string {
  const lines: string[] = [`# Verify: ${m.title}`, '']
  const checks = m.verificationChecklist ?? []
  if (checks.length > 0) {
    lines.push('## Verification Checklist')
    checks.forEach((c) => lines.push(`- [${c.checked ? 'x' : ' '}] ${c.label}`))
    lines.push('')
  }
  const ship = m.shipChecklist ?? []
  if (ship.length > 0) {
    lines.push('## Ship Checklist')
    ship.forEach((c) => lines.push(`- [${c.checked ? 'x' : ' '}] ${c.label}`))
  }
  return lines.join('\n')
}

export function WorkflowLabPage() {
  const { missionId } = useParams<{ missionId: string }>()
  const navigate = useNavigate()
  const { data: mission, isLoading } = useMission(missionId ?? '')
  const upsert = useUpsertMission()

  function patchChecklist(
    field: 'openSpecChecklist' | 'verificationChecklist' | 'shipChecklist',
    items: ChecklistItem[],
  ) {
    if (!mission) return
    upsert.mutate({ ...mission, [field]: items, updatedAt: new Date().toISOString() })
  }

  function markVerified() {
    if (!mission) return
    upsert.mutate({ ...mission, status: 'verified', updatedAt: new Date().toISOString() })
  }

  if (isLoading) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingGrid}>
          {[1, 2, 3, 4].map((n) => <div key={n} className={styles.skeleton} />)}
        </div>
      </div>
    )
  }

  if (!mission) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <p className={styles.notFoundText}>Mission not found.</p>
          <Button variant="secondary" onClick={() => navigate('/')}>← Back to missions</Button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <p className={styles.breadcrumb}>
          <Link to="/">Missions</Link>
          <span aria-hidden="true"> / </span>
          Workflow Lab
        </p>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{mission.title}</h1>
          <div className={styles.headerActions}>
            <Badge variant={STATUS_VARIANT[mission.status]} size="md">{mission.status}</Badge>
            {mission.status !== 'verified' && (
              <Button variant="primary" size="sm" onClick={markVerified}>
                ✓ Mark Verified
              </Button>
            )}
          </div>
        </div>
        <div className={styles.headerBadges}>
          <Badge variant="default">{TYPE_LABEL[mission.taskType]}</Badge>
          <Badge variant={COMPLEXITY_VARIANT[mission.complexity]}>{mission.complexity} complexity</Badge>
          <Badge variant={RISK_VARIANT[mission.risk]}>{mission.risk} risk</Badge>
          <Badge variant={MODEL_VARIANT[mission.model]}>{mission.model}</Badge>
        </div>
      </div>

      <div className={styles.grid}>
        {/* Mission Brief */}
        <LabSection title="Mission Brief">
          <p className={styles.brief}>{mission.description}</p>
        </LabSection>

        {/* Model Decision */}
        <LabSection title="Model Decision" empty={!mission.modelRationale ? 'No rationale added.' : undefined}>
          {mission.modelRationale && <p className={styles.prose}>{mission.modelRationale}</p>}
        </LabSection>

        {/* Parallel Work */}
        <LabSection title="Parallel Work Recommendation" empty={!mission.parallelWork ? 'No parallel plan added.' : undefined}>
          {mission.parallelWork && <p className={styles.prose}>{mission.parallelWork}</p>}
        </LabSection>

        {/* OpenSpec Checklist */}
        <LabSection title="OpenSpec Checklist" empty={!mission.openSpecChecklist?.length ? 'No spec items.' : undefined}>
          {mission.openSpecChecklist && mission.openSpecChecklist.length > 0 && (
            <LabChecklist
              items={mission.openSpecChecklist}
              onChange={(items) => patchChecklist('openSpecChecklist', items)}
            />
          )}
        </LabSection>

        {/* Rule Files */}
        <LabSection title="Applicable Rule Files" empty={!mission.ruleFiles?.length ? 'No rule files specified.' : undefined}>
          {mission.ruleFiles && (
            <ul className={styles.codeList}>
              {mission.ruleFiles.map((f) => <li key={f} className={styles.codeItem}>{f}</li>)}
            </ul>
          )}
        </LabSection>

        {/* Subagents */}
        <LabSection title="Suggested Subagents" empty={!mission.subagents?.length ? 'No subagents suggested.' : undefined}>
          {mission.subagents && (
            <div className={styles.subagentList}>
              {mission.subagents.map((sa) => (
                <div key={sa.id} className={styles.subagent}>
                  <div className={styles.subagentHeader}>
                    <span className={styles.subagentName}>{sa.name}</span>
                    <span className={styles.subagentRole}>{sa.role}</span>
                  </div>
                  <p className={styles.subagentPrompt}>{sa.prompt}</p>
                </div>
              ))}
            </div>
          )}
        </LabSection>

        {/* MCPs & Hooks */}
        <LabSection title="Suggested MCPs & Hooks">
          <div className={styles.toolsGrid}>
            <div>
              <p className={styles.toolsLabel}>MCPs</p>
              {mission.mcps.length > 0 ? (
                <div className={styles.tagRow}>
                  {mission.mcps.map((m) => <span key={m} className={styles.toolTag}>{m}</span>)}
                </div>
              ) : (
                <p className={styles.toolsEmpty}>None specified</p>
              )}
            </div>
            <div>
              <p className={styles.toolsLabel}>Hooks</p>
              {mission.hooks.length > 0 ? (
                <div className={styles.tagRow}>
                  {mission.hooks.map((h) => <span key={h} className={styles.toolTag}>{h}</span>)}
                </div>
              ) : (
                <p className={styles.toolsEmpty}>None specified</p>
              )}
            </div>
            <div>
              <p className={styles.toolsLabel}>Skills</p>
              {mission.skills.length > 0 ? (
                <div className={styles.tagRow}>
                  {mission.skills.map((s) => <span key={s} className={styles.toolTag}>{s}</span>)}
                </div>
              ) : (
                <p className={styles.toolsEmpty}>None specified</p>
              )}
            </div>
          </div>
        </LabSection>

        {/* Context Plan */}
        <LabSection title="Context Window Plan" empty={!mission.contextWindowPlan ? 'No context plan.' : undefined}>
          {mission.contextWindowPlan && <p className={styles.prose}>{mission.contextWindowPlan}</p>}
        </LabSection>

        {/* Verification Checklist */}
        <LabSection title="Verification Checklist" empty={!mission.verificationChecklist?.length ? 'No verification items.' : undefined}>
          {mission.verificationChecklist && mission.verificationChecklist.length > 0 && (
            <LabChecklist
              items={mission.verificationChecklist}
              onChange={(items) => patchChecklist('verificationChecklist', items)}
            />
          )}
        </LabSection>

        {/* Ship Checklist */}
        <LabSection title="Ship Checklist" empty={!mission.shipChecklist?.length ? 'No ship items.' : undefined}>
          {mission.shipChecklist && mission.shipChecklist.length > 0 && (
            <LabChecklist
              items={mission.shipChecklist}
              onChange={(items) => patchChecklist('shipChecklist', items)}
            />
          )}
        </LabSection>

        {/* Prompts */}
        <LabSection title="Generated Prompts">
          <div className={styles.promptStack}>
            <PromptBox label="Recommended Claude Code Prompt" prompt={buildPrompt(mission)} />
            <PromptBox label="Verification Prompt" prompt={buildVerificationPrompt(mission)} />
          </div>
        </LabSection>
      </div>
    </div>
  )
}
