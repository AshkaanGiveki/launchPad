import type { ChecklistItem } from '@/lib/types'
import styles from './LabChecklist.module.scss'

interface LabChecklistProps {
  items: ChecklistItem[]
  onChange: (items: ChecklistItem[]) => void
}

export function LabChecklist({ items, onChange }: LabChecklistProps) {
  function toggle(id: string) {
    onChange(items.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)))
  }

  const done = items.filter((i) => i.checked).length

  return (
    <div className={styles.list}>
      <div className={styles.progress}>
        <div
          className={styles.progressBar}
          style={{ width: items.length > 0 ? `${(done / items.length) * 100}%` : '0%' }}
        />
      </div>
      <p className={styles.progressLabel}>{done} / {items.length} complete</p>
      {items.map((item) => (
        <label key={item.id} className={styles.item} data-checked={item.checked}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={item.checked}
            onChange={() => toggle(item.id)}
          />
          <span className={styles.itemLabel}>{item.label}</span>
        </label>
      ))}
    </div>
  )
}
