import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { storage } from '@/lib/storage'
import type { Mission } from '@/lib/types'

export const MISSIONS_QUERY_KEY = ['missions'] as const

export function useMissions() {
  return useQuery({
    queryKey: MISSIONS_QUERY_KEY,
    queryFn: () => storage.getMissions(),
  })
}

export function useMission(id: string) {
  return useQuery({
    queryKey: [...MISSIONS_QUERY_KEY, id] as const,
    queryFn: () => storage.getMission(id) ?? null,
    enabled: !!id,
  })
}

export function useUpsertMission() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (mission: Mission) => Promise.resolve(storage.upsertMission(mission)),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: MISSIONS_QUERY_KEY })
    },
  })
}
