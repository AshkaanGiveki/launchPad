import { useState } from 'react'
import styles from './PromptBox.module.scss'

interface PromptBoxProps {
  label: string
  prompt: string
}

export function PromptBox({ label, prompt }: PromptBoxProps) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={styles.box}>
      <div className={styles.boxHeader}>
        <span className={styles.boxLabel}>{label}</span>
        <button
          type="button"
          className={styles.copyBtn}
          onClick={() => void copy()}
          data-copied={copied}
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre className={styles.pre}>{prompt}</pre>
    </div>
  )
}
