import { useEffect, useState } from 'react'
import { supabase, supabaseEnabled } from '../lib/supabaseClient'
import {
  stateMetrics as mockStateMetrics,
  districtMetrics as mockDistrictMetrics,
  approvalQueue as mockApprovalQueue,
  piaProjects as mockPiaProjects,
  landowners as mockLandowners,
  fieldQueue as mockFieldQueue,
  citizenParcels as mockCitizenParcels,
} from '../data/mockData'

function useFallback<T>(mock: T, table: string, select = '*') {
  const [data, setData] = useState<T>(mock)
  const [usingMock, setUsingMock] = useState(!supabaseEnabled)

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    supabase
      .from(table)
      .select(select)
      .then(({ data: rows, error }) => {
        if (cancelled) return
        if (error || !rows || rows.length === 0) {
          setUsingMock(true)
          return
        }
        setData(rows as T)
        setUsingMock(false)
      })
    return () => {
      cancelled = true
    }
  }, [table, select])

  return { data, usingMock }
}

export const useCentralStatePerformance = () => useFallback(mockStateMetrics, 'projects')
export const useStateDistrictPerformance = () => useFallback(mockDistrictMetrics, 'projects')
export const useCollectorApprovals = () => useFallback(mockApprovalQueue, 'approvals')
export const usePiaProjects = () => useFallback(mockPiaProjects, 'projects')
export const usePiaLandowners = () => useFallback(mockLandowners, 'landowners')
export const useFieldTasks = () => useFallback(mockFieldQueue, 'field_tasks')
export const useCitizenParcels = () => useFallback(mockCitizenParcels, 'parcels')
