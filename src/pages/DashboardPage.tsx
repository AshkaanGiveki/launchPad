import { useState } from 'react'
import type { Mission } from '@/lib/types'
import { useMissions, useUpsertMission } from '@/features/missions/useMissions'
import { MissionCard } from '@/features/missions/MissionCard'
import { MissionFilters } from '@/features/missions/MissionFilters'
import type { FilterState } from '@/features/missions/MissionFilters'
import { MissionForm } from '@/features/missions/MissionForm'
import { Modal } from '@/components/Modal'
import { EmptyState } from '@/components/EmptyState'
import styles from './DashboardPage.module.scss'

export function DashboardPage() {
  const {
    data: missions = [],
    isError,
    isLoading,
    refetch,
  } = useMissions()
  const upsert = useUpsertMission()

  const [filters, setFilters] = useState<FilterState>({ status: 'all', taskType: 'all' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<Mission | undefined>()

  const filtered = missions.filter((m) => {
    if (filters.status !== 'all' && m.status !== filters.status) return false
    if (filters.taskType !== 'all' && m.taskType !== filters.taskType) return false
    return true
  })

  function openAdd() {
    setEditTarget(undefined)
    setModalOpen(true)
  }

  function openEdit(mission: Mission) {
    setEditTarget(mission)
    setModalOpen(true)
  }

  function handleVerify(mission: Mission) {
    upsert.mutate({ ...mission, status: 'verified', updatedAt: new Date().toISOString() })
  }

  function handleFormSubmit(data: Omit<Mission, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString()
    upsert.mutate(
      editTarget
        ? { ...editTarget, ...data, updatedAt: now }
        : { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now },
    )
    setModalOpen(false)
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Missions</h1>
          <p className={styles.subtitle}>Plan your Claude Code sessions</p>
        </div>
        <button type="button" className={styles.addButton} onClick={openAdd}>
          + New Mission
        </button>
      </div>

      {isLoading ? (
        <section
          className={styles.statePanel}
          role="status"
          aria-label="Mission list loading"
          aria-busy="true"
        >
          <div className={styles.stateHeader}>
            <span className={styles.stateKicker}>Loading missions</span>
            <span className={styles.stateText}>Fetching the latest launch plan.</span>
          </div>
          <div className={styles.loadingGrid}>
            <div className={styles.skeletonCard}>
              <span className={styles.skeletonLine} data-width="short" />
              <span className={styles.skeletonLine} />
              <span className={styles.skeletonLine} data-width="medium" />
            </div>
            <div className={styles.skeletonCard}>
              <span className={styles.skeletonLine} data-width="short" />
              <span className={styles.skeletonLine} />
              <span className={styles.skeletonLine} data-width="medium" />
            </div>
            <div className={styles.skeletonCard}>
              <span className={styles.skeletonLine} data-width="short" />
              <span className={styles.skeletonLine} />
              <span className={styles.skeletonLine} data-width="medium" />
            </div>
          </div>
        </section>
      ) : isError ? (
        <section className={styles.statePanel} role="alert" aria-labelledby="missions-error-title">
          <div className={styles.errorBadge} aria-hidden="true">
            !
          </div>
          <div className={styles.stateHeader}>
            <h2 id="missions-error-title" className={styles.stateTitle}>
              Missions could not load
            </h2>
            <p className={styles.stateText}>
              Your saved missions are still on this device. Try loading the list again.
            </p>
          </div>
          <button type="button" className={styles.secondaryButton} onClick={() => void refetch()}>
            Retry
          </button>
        </section>
      ) : (
        <>
          {missions.length > 0 && (
            <MissionFilters
              filters={filters}
              onChange={setFilters}
              counts={{ total: missions.length, filtered: filtered.length }}
            />
          )}

          {filtered.length === 0 ? (
            missions.length === 0 ? (
              <EmptyState
                title="No missions yet"
                description="Create a mission to capture the goal, model choice, workflow, and verification checklist before a session starts."
                action={
                  <button type="button" className={styles.addButton} onClick={openAdd}>
                    + New Mission
                  </button>
                }
              />
            ) : (
              <EmptyState
                title="No missions match"
                description="Widen the status or task-type filters to bring hidden missions back into view."
              />
            )
          ) : (
            <div className={styles.grid}>
              {filtered.map((mission) => (
                <MissionCard
                  key={mission.id}
                  mission={mission}
                  onEdit={openEdit}
                  onVerify={handleVerify}
                />
              ))}
            </div>
          )}
        </>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editTarget ? 'Edit Mission' : 'New Mission'}
        size="lg"
      >
        <MissionForm
          initial={editTarget}
          onSubmit={handleFormSubmit}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  )
}
