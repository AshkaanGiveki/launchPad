import { Outlet, Link, useLocation } from 'react-router-dom'
import styles from './AppShell.module.scss'

export function AppShell() {
  const { pathname } = useLocation()

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon} aria-hidden="true">
            ⌘
          </span>
          <span>Launchpad Mini</span>
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          {pathname !== '/' && (
            <Link to="/" className={styles.navBack}>
              ← All Missions
            </Link>
          )}
        </nav>
        <div className={styles.headerEnd}>
          <ThemeToggle />
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}

function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    const isDark = root.getAttribute('data-theme') !== 'light'
    root.setAttribute('data-theme', isDark ? 'light' : 'dark')
  }

  return (
    <button
      type="button"
      className={styles.themeToggle}
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
    >
      ◑
    </button>
  )
}
