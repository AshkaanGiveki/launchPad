import type { Mission } from './types'
import { seedMissions } from './seed'

const MISSIONS_KEY = 'launchpad-missions'

function getMissions(): Mission[] {
  try {
    const raw = localStorage.getItem(MISSIONS_KEY)
    if (!raw) {
      localStorage.setItem(MISSIONS_KEY, JSON.stringify(seedMissions))
      return seedMissions
    }
    return JSON.parse(raw) as Mission[]
  } catch {
    return seedMissions
  }
}

function getMission(id: string): Mission | undefined {
  return getMissions().find((m) => m.id === id)
}

function upsertMission(mission: Mission): Mission[] {
  const missions = getMissions()
  const idx = missions.findIndex((m) => m.id === mission.id)
  const next =
    idx >= 0 ? missions.map((m, i) => (i === idx ? mission : m)) : [...missions, mission]
  localStorage.setItem(MISSIONS_KEY, JSON.stringify(next))
  return next
}

function deleteMission(id: string): Mission[] {
  const next = getMissions().filter((m) => m.id !== id)
  localStorage.setItem(MISSIONS_KEY, JSON.stringify(next))
  return next
}

export const storage = { getMissions, getMission, upsertMission, deleteMission }
