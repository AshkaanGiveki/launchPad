import { useNavigate } from 'react-router-dom'
import type { Mission } from '@/lib/types'
import { Badge } from '@/components/Badge'
import styles from './MissionCard.module.scss'

interface MissionCardProps {
  mission: Mission
  onEdit: (mission: Mission) => void
  onVerify: (mission: Mission) => void
}

const TYPE_LABEL: Record<Mission['taskType'], string> = {
  build: 'Build',
  refactor: 'Refactor',
  debug: 'Debug',
  review: 'Review',
  'ui-polish': 'UI Polish',
  docs: 'Docs',
  'spec-update': 'Spec',
}

const WORKFLOW_LABEL: Record<Mission['workflow'], string> = {
  'single-session': 'Single',
  'plan-mode': 'Plan Mode',
  subagent: 'Subagent',
  'agent-team': 'Agent Team',
  'git-worktree': 'Worktree',
}

const STATUS_VARIANT = {
  draft: 'muted',
  ready: 'accent',
  running: 'warning',
  verified: 'success',
} as const satisfies Record<Mission['status'], 'muted' | 'accent' | 'warning' | 'success'>

const COMPLEXITY_VARIANT = {
  low: 'success',
  medium: 'warning',
  high: 'danger',
} as const satisfies Record<Mission['complexity'], 'success' | 'warning' | 'danger'>

const RISK_VARIANT = {
  low: 'success',
  medium: 'warning',
  high: 'danger',
} as const satisfies Record<Mission['risk'], 'success' | 'warning' | 'danger'>

export function MissionCard({ mission, onEdit, onVerify }: MissionCardProps) {
  const navigate = useNavigate()

  const toolTags = [...mission.mcps, ...mission.hooks, ...mission.skills]
  const visibleTags = toolTags.slice(0, 4)
  const extraCount = toolTags.length - visibleTags.length

  return (
    <article
      className={styles.card}
      data-status={mission.status}
      onClick={() => navigate(`/mission/${mission.id}`)}
      onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/mission/${mission.id}`) }}
      tabIndex={0}
      aria-label={`Open ${mission.title} workflow`}
    >
      <div className={styles.topRow}>
        <div className={styles.topBadges}>
          <Badge variant={STATUS_VARIANT[mission.status]}>{mission.status}</Badge>
          <Badge variant="default">{TYPE_LABEL[mission.taskType]}</Badge>
        </div>
        <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className={styles.actionBtn}
            onClick={() => onEdit(mission)}
          >
            Edit
          </button>
          {mission.status !== 'verified' && (
            <button
              type="button"
              className={styles.verifyBtn}
              onClick={() => onVerify(mission)}
              aria-label={`Mark ${mission.title} as verified`}
              title="Mark as verified"
            >
              ✓
            </button>
          )}
        </div>
      </div>

      <h3 className={styles.title}>{mission.title}</h3>
      <p className={styles.description}>{mission.description}</p>

      <div className={styles.metaRow}>
        <span className={styles.metaChip} data-model={mission.model}>
          {mission.model}
        </span>
        <span className={styles.metaChip}>
          {WORKFLOW_LABEL[mission.workflow]}
        </span>
        <span className={styles.metaChip}>
          {mission.contextStrategy}
        </span>
      </div>

      <div className={styles.footer}>
        <div className={styles.riskRow}>
          <Badge variant={COMPLEXITY_VARIANT[mission.complexity]} size="sm">
            {mission.complexity}
          </Badge>
          <Badge variant={RISK_VARIANT[mission.risk]} size="sm">
            risk {mission.risk}
          </Badge>
        </div>
        {toolTags.length > 0 && (
          <div className={styles.tags}>
            {visibleTags.map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
            {extraCount > 0 && (
              <span className={styles.tag}>+{extraCount}</span>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
