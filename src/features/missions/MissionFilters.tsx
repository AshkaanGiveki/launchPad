import type { MissionStatus, TaskType } from '@/lib/types'
import styles from './MissionFilters.module.scss'

export interface FilterState {
  status: MissionStatus | 'all'
  taskType: TaskType | 'all'
}

interface MissionFiltersProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  counts: { total: number; filtered: number }
}

const STATUS_OPTIONS: Array<{ value: MissionStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'Draft' },
  { value: 'ready', label: 'Ready' },
  { value: 'running', label: 'Running' },
  { value: 'verified', label: 'Verified' },
]

const TYPE_OPTIONS: Array<{ value: TaskType | 'all'; label: string }> = [
  { value: 'all', label: 'All types' },
  { value: 'build', label: 'Build' },
  { value: 'refactor', label: 'Refactor' },
  { value: 'debug', label: 'Debug' },
  { value: 'review', label: 'Review' },
  { value: 'ui-polish', label: 'UI Polish' },
  { value: 'docs', label: 'Docs' },
  { value: 'spec-update', label: 'Spec' },
]

export function MissionFilters({ filters, onChange, counts }: MissionFiltersProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.pills}>
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={styles.pill}
            data-active={filters.status === opt.value}
            onClick={() => onChange({ ...filters, status: opt.value })}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className={styles.right}>
        <select
          className={styles.select}
          value={filters.taskType}
          onChange={(e) => onChange({ ...filters, taskType: e.target.value as TaskType | 'all' })}
          aria-label="Filter by task type"
        >
          {TYPE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className={styles.count}>
          {counts.filtered === counts.total
            ? `${counts.total} missions`
            : `${counts.filtered} of ${counts.total}`}
        </span>
      </div>
    </div>
  )
}
