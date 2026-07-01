import type { ReactNode } from 'react'
import styles from './LabSection.module.scss'

interface LabSectionProps {
  title: string
  children: ReactNode
  empty?: string
}

export function LabSection({ title, children, empty }: LabSectionProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{title}</h2>
      {empty ? <p className={styles.empty}>{empty}</p> : children}
    </section>
  )
}
